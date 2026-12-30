<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\TicketCategory;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class TicketCategoryController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $eventType = $request->query('event_type');

        $categories = TicketCategory::query()
            ->when($eventType, fn ($q) => $q->where('event_type', $eventType))
            ->orderBy('id')
            ->get()
            ->map(fn (TicketCategory $cat) => [
                'id' => $cat->id,
                'event_type' => $cat->event_type,
                'name' => $cat->name,
                'description' => $cat->description,
                'event_date' => $cat->event_date?->format('Y-m-d'),
                'entry_deadline' => $cat->entry_deadline,
                'price' => (float) $cat->price,
                'quota' => $cat->quota,
                'sold' => $cat->sold,
                'available_quota' => $cat->availableQuota(),
                'status' => $cat->status,
                'editable_until' => $cat->editable_until?->toIso8601String(),
            ]);

        return response()->json(['categories' => $categories]);
    }
}
