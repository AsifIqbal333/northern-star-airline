<?php

use App\Http\Controllers\CustomerRentalController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\LandingPageController;
use App\Http\Controllers\LocaleController;
use App\Http\Controllers\PaypalController;
use App\Http\Controllers\StripeController;
use App\Http\Controllers\StripeWebhookController;
use App\Http\Middleware\IsAdmin;
use App\Http\Middleware\IsCorporate;
use App\Http\Middleware\IsVendor;
use App\Http\Middleware\IsWakamile;
use Illuminate\Support\Facades\Route;

Route::get('/', LandingPageController::class)->name('home');
Route::post('/locale/update', LocaleController::class)->name('locale.update');

Route::post('/payment/intent', [StripeController::class, 'createPaymentIntent'])->name('payment.intent');
Route::post('/paypal/create-order', [PaypalController::class, 'createOrder'])->name('paypal.create-order');
Route::post('/paypal/capture-payment', [PaypalController::class, 'captureOrder'])->name('paypal.capture-payment');
Route::post('/get-order', [PayPalController::class, 'getOrder'])->name('paypal.get-order');
Route::post('/paypal/success', [PaypalController::class, 'success'])->name('paypal.success');
Route::post('/paypal/cancel', [PaypalController::class, 'cancel'])->name('paypal.cancel');

Route::get('/rental/payment/success/{rental:uuid}', CustomerRentalController::class)
    ->name('rental.payment.success');

Route::post('stripe/webhook', [StripeWebhookController::class, 'handle']);

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', DashboardController::class)->name('dashboard');

    Route::middleware([IsAdmin::class])->prefix('admin')->name('admin.')->group(function () {
        require __DIR__ . '/admin.php';
    });

    Route::middleware([IsVendor::class])->prefix('vendor')->name('vendor.')->group(function () {
        require __DIR__ . '/vendor.php';
    });

    Route::middleware([IsCorporate::class])->prefix('corporate')->name('corporate.')->group(function () {
        require __DIR__ . '/corporate.php';
    });

    Route::middleware([IsWakamile::class])->prefix('wakamile')->name('wakamile.')->group(function () {
        require __DIR__ . '/wakamile.php';
    });
});

require __DIR__ . '/settings.php';
require __DIR__ . '/auth.php';
require __DIR__ . '/website.php';
