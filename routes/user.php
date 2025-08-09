<?php

use App\Http\Controllers\Admin\ArticleController;
use App\Http\Controllers\Admin\BookingController;
use App\Http\Controllers\Admin\CarController;
use App\Http\Controllers\Admin\CustomerController;
use App\Http\Controllers\Admin\DocumentController;
use App\Http\Controllers\Admin\FaqsController;
use App\Http\Controllers\Admin\FinanceController;
use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\OrderController;
use App\Http\Controllers\Admin\PlaceController;
use App\Http\Controllers\Admin\CategoryController;
use App\Http\Controllers\Admin\ProductController;
use App\Http\Controllers\Admin\PromotionController;
use App\Http\Controllers\Admin\RentalController;
use App\Http\Controllers\Admin\RentalRequestController;
use App\Http\Controllers\Admin\ReportController;
use App\Http\Controllers\SupportController;
use App\Http\Controllers\Admin\UserController;
use App\Http\Controllers\Admin\VendorController;
use Illuminate\Support\Facades\Route;

Route::get('dashboard', DashboardController::class)->name('dashboard');

// users
// Customer management routes
Route::get('customers/{user}', [CustomerController::class, 'show'])->name('customers.show');
Route::resource('users', UserController::class);
// Route::resource('vendors', VendorController::class);

// bookings
Route::get('bookings', [BookingController::class, 'index'])->name('bookings.index');
Route::post('bookings/{booking}/confirm', [BookingController::class, 'confirm'])->name('bookings.confirm');

// finance
Route::get('finances', [FinanceController::class, 'index'])->name('finances.index');

// Analytics & Reporting
Route::get('analytics', [ReportController::class, 'index'])->name('analytics.index');

// supports
Route::prefix('supports')->group(function () {
    Route::get('/', SupportController::class)->name('supports.index');

    // faqs
    Route::resource('faqs', FaqsController::class);
});

// places
Route::post('places/{place}/status', [PlaceController::class, 'status'])->name('places.status');
Route::post('places/{place}/update', [PlaceController::class, 'update'])->name('places.update');
Route::resource('places', PlaceController::class)->except(['update']);

// articles
Route::post('articles/{article}/status', [ArticleController::class, 'status'])->name('articles.status');
Route::post('articles/{article}/update', [ArticleController::class, 'update'])->name('articles.update');
Route::resource('articles', ArticleController::class)->except(['update']);

// documents
Route::post('documents/{document}/status', [DocumentController::class, 'status'])->name('documents.status');
Route::post('documents/{document}/update', [DocumentController::class, 'update'])->name('documents.update');
Route::resource('documents', DocumentController::class)->except(['update']);

// products & services
Route::get('products/categories/create', [CategoryController::class, 'create'])->name('products.categories.create');
Route::post('products/categories', [CategoryController::class, 'store'])->name('products.categories.store');
Route::get('products/categories/{category}/edit', [CategoryController::class, 'edit'])->name('products.categories.edit');
Route::post('products/categories/{category}/update', [CategoryController::class, 'update'])->name('products.categories.update');
Route::delete('products/categories/{category}/destroy', [CategoryController::class, 'destroy'])->name('products.categories.destroy');
Route::post('products/categories/{category}/status', [CategoryController::class, 'status'])->name('products.categories.status');
Route::post('products/{product}/update', [ProductController::class, 'update'])->name('products.update');
Route::post('products/{product}/status', [ProductController::class, 'status'])->name('products.status');
Route::resource('products', ProductController::class)->except(['show', 'update']);
Route::post('promotions/{promotion}/status', [PromotionController::class, 'status'])->name('promotions.status');
Route::resource('promotions', PromotionController::class);

// Order management routes
Route::prefix('orders')->name('orders.')->group(function () {
    // List all orders
    Route::get('/', [OrderController::class, 'index'])->name('index');

    // Show specific order details
    Route::get('/{order}', [OrderController::class, 'show'])->name('show');

    // Update order status
    Route::patch('/{order}/status', [OrderController::class, 'updateStatus'])->name('update-status');

    // View order invoice
    Route::get('/{order}/invoice', [OrderController::class, 'invoice'])->name('invoice');

    // Export orders (optional)
    Route::get('/export/csv', [OrderController::class, 'exportCsv'])->name('export.csv');
    Route::get('/export/pdf', [OrderController::class, 'exportPdf'])->name('export.pdf');
});

// cars
Route::post('cars/{car}/status', [CarController::class, 'status'])->name('cars.status');
Route::post('cars/{car}/update', [CarController::class, 'update'])->name('cars.update');
Route::resource('cars', CarController::class)->except(['update']);

Route::resource('rental-requests', RentalRequestController::class)->except(['create', 'store', 'edit']);


Route::post('/rentals/{rental}/return', [RentalController::class, 'processReturn'])
    ->name('rentals.return');
Route::resource('rentals', RentalController::class);
