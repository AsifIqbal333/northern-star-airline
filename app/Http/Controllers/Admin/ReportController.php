<?php

namespace App\Http\Controllers\Admin;

use App\Enums\OrderStatus;
use App\Http\Controllers\Controller;
use App\Models\Order;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\DB;

class ReportController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $topProducts = DB::table('order_products')
            ->join('products', 'order_products.product_id', '=', 'products.id')
            ->join('orders', 'order_products.order_id', '=', 'orders.id')
            ->where('orders.status', '!=', OrderStatus::CANCELLED->value)
            ->select(
                'products.name',
                DB::raw('COUNT(DISTINCT order_products.order_id) as totalOrders'),
                DB::raw('SUM(order_products.price * order_products.quantity) as totalRevenue')
            )
            ->groupBy('order_products.product_id', 'products.name')
            ->orderByDesc('totalRevenue')
            ->limit(5)
            ->get()
            ->map(function ($item) {
                $nameArray = json_decode($item->name, true);
                return [
                    'name' => 'Prod',
                    'type' => $nameArray['en'] ?? 'Unknown',
                    'orders' => (int) $item->totalOrders,
                    'value1' => round($item->totalRevenue, 2),
                ];
            })
            ->toArray();

        $topCars = DB::table('rentals')
            ->join('cars', 'rentals.car_id', '=', 'cars.id')
            ->where('rentals.status', '!=', 'cancelled') // Exclude cancelled rentals
            ->select(
                'cars.name',
                DB::raw('COUNT(rentals.id) as totalOrders'),
                DB::raw('SUM(rentals.total_amount) as totalRevenue')
            )
            ->groupBy('cars.id', 'cars.name')
            ->orderByDesc('totalOrders')
            ->limit(5)
            ->get()
            ->map(function ($item) {
                $nameArray = json_decode($item->name, true);
                return [
                    'name' => 'Car',
                    'type' => $nameArray['en'] ?? 'Unknown',
                    'orders' => (int) $item->totalOrders,
                    'value1' => round($item->totalRevenue, 2),
                ];
            })
            ->toArray();

        $topProducts = collect($topProducts)->map(fn($item) => $item + ['type' => 'Prod'])->toArray();
        $topCars = collect($topCars)->map(fn($item) => $item + ['type' => 'Car'])->toArray();
        $combined = array_merge($topProducts, $topCars);

        // Sort combined array by totalOrders descending
        usort($combined, fn($a, $b) => $b['value1'] <=> $a['value1']);

        // Get top 5 items
        $topCombined = collect(array_slice($combined, 0, 5))->map(fn($item) => $item + ['type' => $item['type']])->toArray();

        // dd($topCombined);

        return Inertia::render('admin/analytics', [
            'topCombined' => $topCombined,
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        //
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }
}
