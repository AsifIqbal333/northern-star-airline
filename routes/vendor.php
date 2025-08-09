<?php

use App\Http\Controllers\Vendor\BookingController;
use App\Http\Controllers\Vendor\DashboardController;
use App\Http\Controllers\Vendor\FinanceController;
use App\Http\Controllers\Vendor\ProductController;
use App\Http\Controllers\Vendor\ProfileController;
use App\Http\Controllers\Vendor\PromotionController;
use App\Http\Controllers\Vendor\ReportController;
use App\Http\Controllers\SupportController;
use Illuminate\Support\Facades\Route;

Route::get('dashboard', DashboardController::class)->name('dashboard');
Route::get('profile-management', [ProfileController::class, 'index'])->name('profile.index');
Route::get('profile-management/edit', [ProfileController::class, 'edit'])->name('profile.edit');
Route::post('profile-management/edit', [ProfileController::class, 'update'])->name('profile.update');

// products & services
Route::resource('products', ProductController::class);
Route::resource('promotions', PromotionController::class);

// bookings
Route::get('bookings', [BookingController::class, 'index'])->name('bookings.index');
Route::post('bookings/{booking}/confirm', [BookingController::class, 'confirm'])->name('bookings.confirm');

// finance
Route::get('finances', [FinanceController::class, 'index'])->name('finances.index');

// Analytics & Reporting
Route::get('analytics', [ReportController::class, 'index'])->name('analytics.index');

// supports
Route::get('supports', SupportController::class)->name('supports.index');
