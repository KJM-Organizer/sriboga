import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { ADMIN_FEE, PAYMENT_METHODS, TICKET_CATEGORIES } from '../data/festivalData';
import { apiRequest } from '../services/api';
import { useAuth } from './AuthContext';

const TicketingContext = createContext(null);
const MAX_QTY_PER_CATEGORY = 5;

function createEmptyParticipant(category, slotIndex, isFirstOverall, user) {
  return {
    id: `P-${category.id}-${slotIndex + 1}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    categoryId: category.id,
    dbCategoryId: category.dbId || (category.id === '10k' ? 2 : 1),
    categoryName: category.name,
    distance: category.distance,
    categorySlotNumber: slotIndex + 1,
    fullName: isFirstOverall && user?.name ? user.name : '',
    email: isFirstOverall && user?.email ? user.email : '',
    phone: isFirstOverall && user?.phone ? user.phone : '',
    gender: 'male',
    dateOfBirth: '1998-01-01',
    identityNumber: '',
    jerseySize: 'M',
    emergencyContact: '',
    medicalNote: '',
  };
}

function buildSyncedParticipants(prevParticipants, nextQuantities, categories, user) {
  const groupedPrev = {};
  for (const cat of categories) {
    groupedPrev[cat.id] = prevParticipants.filter((p) => p.categoryId === cat.id);
  }

  const nextList = [];
  for (const cat of categories) {
    const qty = nextQuantities[cat.id] || 0;
    const existingForCat = groupedPrev[cat.id] || [];
    for (let i = 0; i < qty; i += 1) {
      const isFirstOverall = nextList.length === 0;
      if (existingForCat[i]) {
        nextList.push({
          ...existingForCat[i],
          dbCategoryId: cat.dbId || existingForCat[i].dbCategoryId,
          categorySlotNumber: i + 1,
        });
      } else {
        nextList.push(createEmptyParticipant(cat, i, isFirstOverall, user));
      }
    }
  }
  return nextList;
}

export function TicketingProvider({ children }) {
  const { user } = useAuth();

  const [categories, setCategories] = useState(() =>
    TICKET_CATEGORIES.map((c, idx) => ({ ...c, dbId: idx + 1 }))
  );
  const [step, setStep] = useState(1);
  const [ticketQuantities, setTicketQuantities] = useState({ '5k': 1, '10k': 0 });
  const [participants, setParticipants] = useState(() =>
    buildSyncedParticipants([], { '5k': 1, '10k': 0 }, TICKET_CATEGORIES, null)
  );
  const [agreedTerms, setAgreedTerms] = useState(false);
  const [selectedPaymentId, setSelectedPaymentId] = useState('qris');
  const [currentOrder, setCurrentOrder] = useState(null);
  const [purchasedTickets, setPurchasedTickets] = useState([]);

  const refreshCategories = useCallback(async () => {
    try {
      const data = await apiRequest('/ticket-categories');
      if (Array.isArray(data.categories) && data.categories.length > 0) {
        setCategories((prev) =>
          prev.map((localCat) => {
            const match = data.categories.find((dbCat) =>
              localCat.id === '10k'
                ? dbCat.name.toLowerCase().includes('10k')
                : dbCat.name.toLowerCase().includes('5k')
            );
            if (!match) return localCat;
            return {
              ...localCat,
              dbId: match.id,
              price: Number(match.price),
              totalQuota: match.quota,
              remainingQuota: match.available_quota,
              status: match.status === 'sold_out' ? 'Sold Out' : localCat.status,
            };
          })
        );
      }
    } catch {
      // Keep local fallback metadata if backend is offline
    }
  }, []);

  const refreshMyTickets = useCallback(async (activeUser) => {
    if (!activeUser?.id) {
      setPurchasedTickets([]);
      return;
    }
    try {
      const data = await apiRequest(`/my-tickets?user_id=${encodeURIComponent(activeUser.id)}`);
      setPurchasedTickets(Array.isArray(data.tickets) ? data.tickets : []);
    } catch {
      // ignore fetch error
    }
  }, []);

  useEffect(() => {
    refreshCategories();
  }, [refreshCategories]);

  useEffect(() => {
    refreshMyTickets(user);
  }, [user, refreshMyTickets]);

  const orderItems = useMemo(() => {
    return categories
      .map((category) => {
        const qty = ticketQuantities[category.id] || 0;
        return {
          category,
          qty,
          lineSubtotal: category.price * qty,
        };
      })
      .filter((item) => item.qty > 0);
  }, [categories, ticketQuantities]);

  const totalQuantity = useMemo(
    () => orderItems.reduce((sum, item) => sum + item.qty, 0),
    [orderItems]
  );

  const subtotal = useMemo(
    () => orderItems.reduce((sum, item) => sum + item.lineSubtotal, 0),
    [orderItems]
  );

  const effectiveAdminFee = totalQuantity > 0 ? ADMIN_FEE : 0;
  const totalAmount = subtotal + effectiveAdminFee;

  const selectedPaymentMethod =
    PAYMENT_METHODS.find((m) => m.id === selectedPaymentId) || PAYMENT_METHODS[0];

  const prefillFirstParticipant = (activeUser) => {
    if (!activeUser) return;
    setParticipants((prev) => {
      if (!prev.length) return prev;
      const first = prev[0];
      return [
        {
          ...first,
          fullName: first.fullName || activeUser.name || '',
          email: first.email || activeUser.email || '',
          phone: first.phone || activeUser.phone || '',
        },
        ...prev.slice(1),
      ];
    });
  };

  const updateParticipant = (index, field, value) => {
    setParticipants((prev) =>
      prev.map((item, idx) => (idx === index ? { ...item, [field]: value } : item))
    );
  };

  const setCategoryQuantity = (categoryId, nextQty, activeUser) => {
    const clamped = Math.max(0, Math.min(MAX_QTY_PER_CATEGORY, nextQty));
    setTicketQuantities((prev) => {
      const next = { ...prev, [categoryId]: clamped };
      setParticipants((prevP) => buildSyncedParticipants(prevP, next, categories, activeUser));
      return next;
    });
  };

  const startNewOrder = (initialCategoryId = '5k', activeUser = null) => {
    const initialQuantities = {
      '5k': initialCategoryId === '10k' ? 0 : 1,
      '10k': initialCategoryId === '10k' ? 1 : 0,
    };
    setTicketQuantities(initialQuantities);
    setParticipants(buildSyncedParticipants([], initialQuantities, categories, activeUser));
    setStep(1);
    setAgreedTerms(false);
    setSelectedPaymentId('qris');
    setCurrentOrder(null);
  };

  const completeSimulatedPayment = async (activeUser) => {
    const payload = {
      user_id: activeUser.id,
      payment_method: selectedPaymentId,
      items: orderItems.map((it) => ({
        ticket_category_id: it.category.dbId || (it.category.id === '10k' ? 2 : 1),
        quantity: it.qty,
      })),
      participants: participants.map((p) => {
        const matchedCat = categories.find((c) => c.id === p.categoryId);
        return {
          ticket_category_id: matchedCat?.dbId || p.dbCategoryId || (p.categoryId === '10k' ? 2 : 1),
          full_name: p.fullName.trim(),
          email: p.email.trim(),
          phone: p.phone.trim(),
          gender: p.gender,
          date_of_birth: p.dateOfBirth,
          identity_number: p.identityNumber.trim() || null,
          jersey_size: p.jerseySize,
          emergency_contact: p.emergencyContact.trim(),
        };
      }),
    };

    const res = await apiRequest('/orders/checkout-simulate', {
      method: 'POST',
      body: JSON.stringify(payload),
    });

    const orderSummary = {
      orderId: res.order_id,
      issuedAt: res.issued_at,
      items: orderItems,
      quantity: totalQuantity,
      subtotal: res.subtotal,
      adminFee: res.admin_fee,
      totalAmount: res.total_amount,
      paymentMethod: selectedPaymentMethod,
      tickets: res.tickets,
    };

    setPurchasedTickets((prev) => [...res.tickets, ...prev]);
    setCurrentOrder(orderSummary);
    setStep(5);
    refreshCategories();
    return orderSummary;
  };

  const getTicketsForUser = (activeUser) => {
    if (!activeUser) return [];
    return purchasedTickets;
  };

  const getTicketById = (ticketId) => {
    return purchasedTickets.find((t) => t.ticketId === ticketId) || null;
  };

  return (
    <TicketingContext.Provider
      value={{
        categories,
        refreshCategories,
        refreshMyTickets,
        step,
        setStep,
        ticketQuantities,
        setCategoryQuantity,
        maxQtyPerCategory: MAX_QTY_PER_CATEGORY,
        orderItems,
        quantity: totalQuantity,
        participants,
        updateParticipant,
        prefillFirstParticipant,
        agreedTerms,
        setAgreedTerms,
        selectedPaymentId,
        setSelectedPaymentId,
        selectedPaymentMethod,
        subtotal,
        adminFee: effectiveAdminFee,
        totalAmount,
        currentOrder,
        purchasedTickets,
        startNewOrder,
        completeSimulatedPayment,
        getTicketsForUser,
        getTicketById,
      }}
    >
      {children}
    </TicketingContext.Provider>
  );
}

export function useTicketing() {
  const ctx = useContext(TicketingContext);
  if (!ctx) throw new Error('useTicketing must be used inside TicketingProvider');
  return ctx;
}
