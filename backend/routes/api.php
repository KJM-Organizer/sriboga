<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\FestivalEntryController;
use App\Http\Controllers\Api\GateScanController;
use App\Http\Controllers\Api\OrderController;
use App\Http\Controllers\Api\TicketCategoryController;
use Illuminate\Support\Facades\Route;

Route::get('/health', fn () => response()->json(['status' => 'ok', 'app' => 'Sriboga Run 2027 API']));

Route::prefix('auth')->group(function () {
    $a = AuthController::class;
    Route::post('/register', [$a, 'register']);
    Route::post('/login', [$a, 'login']);
    Route::post('/quick-access', [$a, 'quickAccess']);
});

Route::get('/ticket-categories', [TicketCategoryController::class, 'index']);

Route::get('/my-tickets', [OrderController::class, 'myTickets']);
Route::post('/orders/checkout-simulate', [OrderController::class, 'checkoutSimulate']);
Route::post('/payments/midtrans/webhook', [OrderController::class, 'midtransWebhook']);

Route::get('/festival-entries', [FestivalEntryController::class, 'index']);
Route::post('/festival-entries', [FestivalEntryController::class, 'store']);

Route::post('/gate/scan', [GateScanController::class, 'scan']);
