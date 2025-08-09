<?php

namespace App\Http\Controllers\Admin;

use App\Enums\OrderStatus;
use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\OrderLog;
use App\Notifications\OrderStatusUpdatedNotification;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class OrderController extends Controller
{
    /**
     * Display all orders with filtering and pagination.
     */
    public function index(Request $request): Response
    {
        $query = Order::query()
            ->with(['user', 'products'])
            ->withCount('products')
            ->orderBy('created_at', 'desc');

        // Apply filters
        if ($request->filled('status')) {
            $query->where('status', $request->status);
        }

        if ($request->filled('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('number', 'like', "%{$search}%")
                    ->orWhere('tracking_number', 'like', "%{$search}%")
                    ->orWhereHas('user', function ($userQuery) use ($search) {
                        $userQuery->where('name', 'like', "%{$search}%")
                            ->orWhere('email', 'like', "%{$search}%");
                    });
            });
        }

        if ($request->filled('date_from')) {
            $query->whereDate('created_at', '>=', $request->date_from);
        }

        if ($request->filled('date_to')) {
            $query->whereDate('created_at', '<=', $request->date_to);
        }

        $orders = $query->paginate(20)->withQueryString();

        return Inertia::render('admin/orders/index', [
            'orders' => $orders,
            'filters' => $request->only(['status', 'search', 'date_from', 'date_to']),
            'orderStatuses' => [
                'pending' => OrderStatus::PENDING->value,
                'processing' => OrderStatus::PROCESSING->value,
                'dispatched' => OrderStatus::DISPATCHED->value,
                'shipped' => OrderStatus::SHIPPED->value,
                'delivered' => OrderStatus::DELIVERED->value,
                'cancelled' => OrderStatus::CANCELLED->value,
            ],
        ]);
    }

    /**
     * Display the specified order details.
     */
    public function show(Order $order): Response
    {
        // Load all necessary relationships
        $order->load([
            'user',
            'products.product',
            'products.color',
            'shipping',
            'billing',
            'logs' => fn($q) => $q->oldest(),
            'promotions.promotion'
        ]);

        return Inertia::render('admin/orders/show', [
            'order' => $order,
            'locale' => app()->getLocale(),
        ]);
    }

    /**
     * Update the order status.
     */
    public function updateStatus(Request $request, Order $order)
    {
        $request->validate([
            'status' => 'required|in:pending,processing,dispatched,shipped,delivered,cancelled'
        ]);

        $order->update(['status' => $request->status]);

        $order->logs()->create(['status' => $request->status]);

        $order->load('user');
        $order->user->notify(new OrderStatusUpdatedNotification($order));

        return redirect()->back()->with('success', 'Order status updated successfully.');
    }

    /**
     * Display order invoice.
     */
    public function invoice(Order $order)
    {
        $order->load([
            'user',
            'products.product',
            'products.color',
            'shipping',
            'billing',
            'promotions.promotion'
        ]);

        return Inertia::render('admin/orders/invoice', [
            'order' => $order,
            'locale' => app()->getLocale(),
        ]);
    }

    /**
     * Get order analytics data.
     */
    public function analytics(Request $request)
    {
        $dateRange = $request->get('range', '30'); // Default 30 days

        $startDate = now()->subDays($dateRange);

        $data = [
            'total_orders' => Order::where('created_at', '>=', $startDate)->count(),
            'total_revenue' => Order::where('created_at', '>=', $startDate)
                ->where('status', '!=', 'cancelled')
                ->sum('total_price'),
            'average_order_value' => Order::where('created_at', '>=', $startDate)
                ->where('status', '!=', 'cancelled')
                ->avg('total_price'),
            'orders_by_status' => Order::where('created_at', '>=', $startDate)
                ->selectRaw('status, COUNT(*) as count')
                ->groupBy('status')
                ->pluck('count', 'status'),
            'daily_orders' => Order::where('created_at', '>=', $startDate)
                ->selectRaw('DATE(created_at) as date, COUNT(*) as orders, SUM(total_price) as revenue')
                ->groupBy('date')
                ->orderBy('date')
                ->get(),
        ];

        return response()->json($data);
    }

    /**
     * Export orders to CSV.
     */
    public function exportCsv(Request $request)
    {
        $query = Order::with(['user', 'products.product', 'products.color', 'shipping']);

        // Apply same filters as index
        if ($request->filled('status')) {
            $query->where('status', $request->status);
        }

        if ($request->filled('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('number', 'like', "%{$search}%")
                    ->orWhere('tracking_number', 'like', "%{$search}%")
                    ->orWhereHas('user', function ($userQuery) use ($search) {
                        $userQuery->where('name', 'like', "%{$search}%")
                            ->orWhere('email', 'like', "%{$search}%");
                    });
            });
        }

        $orders = $query->orderBy('created_at', 'desc')->get();

        $csvData = [];
        $csvData[] = [
            'Order Number',
            'Customer Name',
            'Customer Email',
            'Status',
            'Total Price',
            'Payment Method',
            'Shipping Method',
            'Created At'
        ];

        foreach ($orders as $order) {
            $csvData[] = [
                $order->number,
                $order->user->name,
                $order->user->email,
                ucfirst($order->status),
                $order->total_price,
                ucfirst(str_replace('-', ' ', $order->payment_method)),
                ucfirst($order->shipping_method),
                $order->created_at->format('Y-m-d H:i:s'),
            ];
        }

        $filename = 'orders_export_' . now()->format('Y_m_d_His') . '.csv';

        $headers = [
            'Content-Type' => 'text/csv',
            'Content-Disposition' => "attachment; filename=\"{$filename}\"",
        ];

        $callback = function () use ($csvData) {
            $file = fopen('php://output', 'w');
            foreach ($csvData as $row) {
                fputcsv($file, $row);
            }
            fclose($file);
        };

        return response()->stream($callback, 200, $headers);
    }

    /**
     * Bulk update order statuses.
     */
    public function bulkUpdateStatus(Request $request)
    {
        $request->validate([
            'order_ids' => 'required|array',
            'order_ids.*' => 'exists:orders,id',
            'status' => 'required|in:pending,processing,dispatched,shipped,delivered,cancelled'
        ]);

        Order::whereIn('id', $request->order_ids)
            ->update(['status' => $request->status]);

        foreach ($request->order_ids as $orderId) {
            OrderLog::create([
                'order_id' => $orderId,
                'status' => $request->status,
            ]);

            // firing events
            $order = Order::with(['user'])->find($orderId);
            $order->user->notify(new OrderStatusUpdatedNotification($order));
        }

        return redirect()->back()->with(
            'success',
            'Updated ' . count($request->order_ids) . ' orders successfully.'
        );
    }
}
