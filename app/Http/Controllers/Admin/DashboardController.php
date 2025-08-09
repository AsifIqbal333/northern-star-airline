<?php

namespace App\Http\Controllers\Admin;

use App\Enums\UserRole;
use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\Rental;
use App\Models\Transaction;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DashboardController extends Controller
{
    /**
     * Handle the incoming request.
     */
    public function __invoke(Request $request)
    {
        $fligtBookings = 0;
        $hotelBookings = 0;
        $carBookings = Rental::count();
        $corporats = User::where('role_id', UserRole::CORPORATE->value)->count();
        $vendors = User::where('role_id', UserRole::VENDOR->value)->count();
        $customers = User::where('role_id', UserRole::USER->value)->count();

        $dailyIncome = Transaction::daily()->sum('amount');
        $weeklyIncome = Transaction::weekly()->sum('amount');
        $monthlyIncome = Transaction::monthly()->sum('amount');

        return Inertia::render('admin/dashboard', [
            'fligtBookings' => $fligtBookings,
            'hotelBookings' => $hotelBookings,
            'carBookings' => $carBookings,
            'corporats' => $corporats,
            'vendors' => $vendors,
            'customers' => $customers,
            'dailyIncome' => $dailyIncome,
            'weeklyIncome' => $weeklyIncome,
            'monthlyIncome' => $monthlyIncome,
        ]);
    }
}
