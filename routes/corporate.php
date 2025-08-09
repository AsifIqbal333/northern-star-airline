<?php

use App\Http\Controllers\Corporate\BoardMemberController;
use App\Http\Controllers\Corporate\CommunicationController;
use App\Http\Controllers\Corporate\DashboardController;
use App\Http\Controllers\Corporate\GovernanceDocumentController;
use App\Http\Controllers\Corporate\InvestmentOpportunityController;
use App\Http\Controllers\Corporate\InvestorRelationController;
use App\Http\Controllers\Corporate\NewsEventController;
use App\Http\Controllers\SupportController;
use Illuminate\Support\Facades\Route;

Route::get('dashboard', DashboardController::class)->name('dashboard');
Route::get('governance-documents', [GovernanceDocumentController::class, 'index'])->name('documents.index');
Route::get('shareholder-communications/{slug}', CommunicationController::class)->name('communications.show');
Route::get('board-members', [BoardMemberController::class, 'index'])->name('board-members.index');
Route::get('investor-relations', InvestorRelationController::class)->name('investor-relations');
Route::get('investment-opportunities/{id}', InvestmentOpportunityController::class)->name('investment-opportunities.show');
Route::get('news-events', [NewsEventController::class, 'index'])->name('news-events');
Route::get('news-events/{id}', [NewsEventController::class, 'show'])->name('news-events.show');
Route::get('news-events/corporate-gatherings/{id}', [NewsEventController::class, 'showCorporate'])->name('news-events.corporate-gatherings.show');

Route::get('supports', SupportController::class)->name('supports.index');
