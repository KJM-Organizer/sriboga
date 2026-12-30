<?php

namespace App\Console\Commands;

use App\Models\Order;
use App\Models\TicketCategory;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;

class ExpirePendingOrders extends Command
{
    protected $signature = 'orders:expire-pending';

    protected $description = 'Expire overdue pending orders and release locked ticket category quotas';

    public function handle(): int
    {
        $overdueIds = Order::where('status', 'pending')
            ->whereNotNull('expires_at')
            ->where('expires_at', '<', now())
            ->pluck('id');

        $expiredCount = 0;

        foreach ($overdueIds as $orderId) {
            DB::transaction(function () use ($orderId, &$expiredCount) {
                $order = Order::with('orderItems')->whereKey($orderId)->lockForUpdate()->first();
                if (! $order || $order->status !== 'pending') {
                    return;
                }

                $order->update(['status' => 'expired']);

                foreach ($order->orderItems as $item) {
                    $category = TicketCategory::whereKey($item->ticket_category_id)->lockForUpdate()->first();
                    if (! $category) {
                        continue;
                    }

                    $newSold = max(0, $category->sold - $item->quantity);
                    $updates = ['sold' => $newSold];
                    if ($category->status === 'sold_out' && $newSold < $category->quota) {
                        $updates['status'] = 'active';
                    }
                    $category->update($updates);
                }

                $expiredCount++;
            });
        }

        $this->info("Expired {$expiredCount} overdue pending order(s).");

        return self::SUCCESS;
    }
}
