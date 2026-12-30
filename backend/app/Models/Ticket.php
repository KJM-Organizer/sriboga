<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Ticket extends Model
{
    protected $fillable = [
        'participant_id',
        'ticket_code',
        'qr_code',
        'bib_number',
        'status',
        'rpc_claimed_at',
        'checked_in_at',
    ];

    protected function casts(): array
    {
        return [
            'rpc_claimed_at' => 'datetime',
            'checked_in_at' => 'datetime',
        ];
    }

    public function participant(): BelongsTo
    {
        return $this->belongsTo(Participant::class);
    }

    public function scanLogs(): HasMany
    {
        return $this->hasMany(TicketScanLog::class);
    }
}
