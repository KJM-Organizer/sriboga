<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class TicketCategory extends Model
{
    protected $fillable = [
        'event_type',
        'name',
        'description',
        'event_date',
        'entry_deadline',
        'price',
        'quota',
        'sold',
        'status',
        'editable_until',
    ];

    protected function casts(): array
    {
        return [
            'event_date' => 'date',
            'price' => 'decimal:2',
            'quota' => 'integer',
            'sold' => 'integer',
            'editable_until' => 'datetime',
        ];
    }

    public function availableQuota(): int
    {
        return max(0, $this->quota - $this->sold);
    }

    public function isRun(): bool
    {
        return $this->event_type === 'run';
    }

    public function isFestival(): bool
    {
        return $this->event_type === 'festival';
    }

    public function orderItems(): HasMany
    {
        return $this->hasMany(OrderItem::class);
    }
}
