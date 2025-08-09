<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CustomerController extends Controller
{
    public function show(User $user)
    {
        $orders = $user->orders()
            ->with(['products.product', 'products.color', 'shipping', 'billing'])
            ->orderBy('created_at', 'desc')
            ->get();

        $stats = [
            'total_orders' => $orders->count(),
            'total_spent' => $orders->sum('total_price'),
            'average_order_value' => $orders->count() > 0 ? $orders->avg('total_price') : 0,
            'orders_by_status' => [
                'pending' => $orders->where('status', 'pending')->count(),
                'processing' => $orders->where('status', 'processing')->count(),
                'dispatched' => $orders->where('status', 'dispatched')->count(),
                'shipped' => $orders->where('status', 'shipped')->count(),
                'delivered' => $orders->where('status', 'delivered')->count(),
                'cancelled' => $orders->where('status', 'cancelled')->count(),
            ]
        ];

        return Inertia::render('admin/customers/show', [
            'customer' => $user,
            'orders' => $orders,
            'stats' => $stats,
            'locale' => app()->getLocale(),
        ]);
    }
}
