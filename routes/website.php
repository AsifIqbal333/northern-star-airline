<?php

use App\Http\Controllers\Website\BookingController;
use App\Http\Controllers\Website\CarRentalController;
use App\Http\Controllers\Website\CartController;
use App\Http\Controllers\Website\CheckoutController;
use App\Http\Controllers\Website\CouponController;
use App\Http\Controllers\Website\FlightController;
use App\Http\Controllers\Website\OrderSummaryController;
use App\Http\Controllers\Website\ProductController;
use App\Http\Controllers\Website\SearchController;
use App\Http\Controllers\Website\ShoppingController;
use App\Http\Controllers\Website\VisitTigariController;
use App\Http\Controllers\Website\WakaMilesController;
use App\Http\Controllers\Website\WebsiteController;
use Illuminate\Support\Facades\Route;

Route::get('homepage', [WebsiteController::class, 'homepage'])->name('homepage');
Route::get('about-tigari', [WebsiteController::class, 'aboutTigari'])->name('about-tigari');
Route::get('visit-tigari', [VisitTigariController::class, 'index'])->name('visit-tigari');
Route::get('visit-tigari/{slug}', [VisitTigariController::class, 'show'])->name('visit-tigari.show');
Route::get('booking', [BookingController::class, 'index'])->name('booking');
Route::get('booking/flights', [FlightController::class, 'index'])->name('booking.flights');
Route::get('booking/car-rentals', [CarRentalController::class, 'index'])->name('booking.car-rentals');
Route::post('booking/car-rentals', [CarRentalController::class, 'store'])->name('booking.car-rentals.store');
Route::get('booking/hotels', [SearchController::class, 'hotels'])->name('booking.hotels');

// shop tigari
Route::prefix('shop-tigari')->group(function () {
    Route::get('/', ShoppingController::class)->name('shop-tigari');
    Route::resource('products', ProductController::class)->only(['index', 'show']);
    Route::get('cart', [CartController::class, 'index'])->name('shop-tigari.cart');
    Route::post('cart', [CartController::class, 'store'])->name('shop-tigari.cart.store');
    Route::post('cart/{cart}/update', [CartController::class, 'update'])->name('shop-tigari.cart.update');
    Route::post('cart/{cart}/destroy', [CartController::class, 'destroy'])->name('shop-tigari.cart.destroy');
    Route::get('checkout', [CheckoutController::class, 'index'])->name('shop-tigari.checkout');
    Route::post('checkout', [CheckoutController::class, 'store'])->name('shop-tigari.checkout.store');
    Route::get('order/{order}/summary', OrderSummaryController::class)->name('shop-tigari.order-summary');

    // apply coupon
    Route::post('apply-coupon', CouponController::class)->name('coupon.apply');
});

Route::get('wakamiles', [WakaMilesController::class, 'index'])->name('wakamiles');
Route::get('wakamiles/earn-miles', [WakaMilesController::class, 'earnMiles'])->name('wakamiles.earn-miles');
Route::get('wakamiles/login', [WakaMilesController::class, 'login'])->name('wakamiles.login');
Route::get('wakamiles/register', [WakaMilesController::class, 'register'])->name('wakamiles.register');
Route::get('wakamiles/account', [WakaMilesController::class, 'account'])->name('wakamiles.account');
Route::get('corporate', [WebsiteController::class, 'corporate'])->name('corporate');
Route::get('support', [WebsiteController::class, 'support'])->name('support');
Route::get('flights', [WebsiteController::class, 'homepage'])->name('flights');
Route::get('car-rentals', [WebsiteController::class, 'homepage'])->name('car-rentals');
Route::get('hotels', [WebsiteController::class, 'homepage'])->name('hotels');
Route::get('tours', [WebsiteController::class, 'homepage'])->name('tours');
