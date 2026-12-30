<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Ticket;
use App\Models\TicketScanLog;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class GateScanController extends Controller
{
    public function scan(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'staff_user_id' => ['required', 'integer', 'exists:users,id'],
            'ticket_code' => ['required', 'string'],
            'scan_type' => ['required', 'in:rpc_claim,gate_entry'],
            'simulated_datetime' => ['nullable', 'date'],
        ]);

        $staff = User::findOrFail($validated['staff_user_id']);
        if (! in_array($staff->role, ['gate_staff', 'admin'], true)) {
            return response()->json(['message' => 'Hanya petugas gate atau admin yang dapat melakukan scan.'], 403);
        }

        $now = isset($validated['simulated_datetime'])
            ? Carbon::parse($validated['simulated_datetime'], 'Asia/Jakarta')
            : now('Asia/Jakarta');

        $response = DB::transaction(function () use ($validated, $staff, $now) {
            $ticket = Ticket::with(['participant.orderItem.ticketCategory'])
                ->where('ticket_code', $validated['ticket_code'])
                ->orWhere('qr_code', $validated['ticket_code'])
                ->lockForUpdate()
                ->first();

            if (! $ticket) {
                return [
                    'http_status' => 404,
                    'body' => ['valid' => false, 'result' => 'not_found', 'message' => 'QR / kode tiket tidak ditemukan.'],
                ];
            }

            $cat = $ticket->participant->orderItem->ticketCategory;

            if ($validated['scan_type'] === 'rpc_claim') {
                if (! $cat->isRun()) {
                    return [
                        'http_status' => 422,
                        'body' => ['valid' => false, 'result' => 'invalid_status', 'message' => 'Pengambilan Race Pack hanya untuk peserta Sriboga Run.'],
                    ];
                }
                if ($ticket->rpc_claimed_at !== null) {
                    $this->log($ticket->id, $staff->id, 'rpc_claim', 'already_used', 'Race Pack sudah pernah diambil sebelumnya.', $now);
                    return [
                        'http_status' => 422,
                        'body' => ['valid' => false, 'result' => 'already_used', 'message' => 'Race Pack sudah pernah diambil pada ' . $ticket->rpc_claimed_at->format('d M Y H:i') . '.'],
                    ];
                }

                $ticket->update(['rpc_claimed_at' => $now]);
                $this->log($ticket->id, $staff->id, 'rpc_claim', 'valid', 'Race Pack & BIB berhasil diserahkan.', $now);

                return [
                    'http_status' => 200,
                    'body' => [
                        'valid' => true,
                        'result' => 'valid',
                        'message' => 'Race Pack valid! Jersey ' . $ticket->participant->jersey_size . ' & BIB ' . $ticket->bib_number . '.',
                        'ticket' => $ticket->fresh(),
                    ],
                ];
            }

            // scan_type === 'gate_entry'
            if ($ticket->status === 'used') {
                $this->log($ticket->id, $staff->id, 'gate_entry', 'already_used', 'Tiket sudah pernah digunakan untuk masuk.', $now);
                return [
                    'http_status' => 422,
                    'body' => ['valid' => false, 'result' => 'already_used', 'message' => 'Tiket sudah pernah di-scan masuk pada ' . $ticket->checked_in_at?->format('d M Y H:i') . '.'],
                ];
            }

            if ($ticket->status !== 'active') {
                $this->log($ticket->id, $staff->id, 'gate_entry', 'invalid_status', "Status tiket: {$ticket->status}.", $now);
                return [
                    'http_status' => 422,
                    'body' => ['valid' => false, 'result' => 'invalid_status', 'message' => 'Tiket tidak aktif (dibatalkan).'],
                ];
            }

            if ($cat->event_date && $now->toDateString() !== $cat->event_date->format('Y-m-d')) {
                $this->log($ticket->id, $staff->id, 'gate_entry', 'wrong_date', 'Tanggal tiket tidak sesuai hari pelaksanaan.', $now);
                return [
                    'http_status' => 422,
                    'body' => [
                        'valid' => false,
                        'result' => 'wrong_date',
                        'message' => 'Tiket ini berlaku untuk tanggal ' . $cat->event_date->format('d M Y') . ', bukan hari ini.',
                    ],
                ];
            }

            if ($cat->entry_deadline && $now->format('H:i:s') >= $cat->entry_deadline) {
                $this->log($ticket->id, $staff->id, 'gate_entry', 'expired_early_entry', 'Melewati batas jam masuk Early Entry (' . $cat->entry_deadline . ').', $now);
                return [
                    'http_status' => 422,
                    'body' => [
                        'valid' => false,
                        'result' => 'expired_early_entry',
                        'message' => 'Tiket ini adalah Early Entry yang hanya valid sebelum pukul 16.00 WIB dan sudah hangus.',
                    ],
                ];
            }

            $ticket->update([
                'status' => 'used',
                'checked_in_at' => $now,
            ]);

            $this->log($ticket->id, $staff->id, 'gate_entry', 'valid', 'Check-in gate berhasil.', $now);

            return [
                'http_status' => 200,
                'body' => [
                    'valid' => true,
                    'result' => 'valid',
                    'message' => 'Tiket VALID! Selamat datang, ' . $ticket->participant->full_name . '.',
                    'ticket' => $ticket->fresh(),
                ],
            ];
        });

        return response()->json($response['body'], $response['http_status']);
    }

    private function log(int $ticketId, int $staffId, string $type, string $result, string $notes, Carbon $at): void
    {
        TicketScanLog::create([
            'ticket_id' => $ticketId,
            'scanned_by' => $staffId,
            'scan_type' => $type,
            'scan_result' => $result,
            'notes' => $notes,
            'scanned_at' => $at,
        ]);
    }
}
