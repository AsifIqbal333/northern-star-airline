<?php

namespace App\Http\Controllers\Website;

use App\Enums\OrderStatus;
use App\Enums\PaymentStatus;
use App\Enums\UserRole;
use App\Http\Controllers\Controller;
use App\Http\Requests\CheckoutRequest;
use App\Http\Resources\CartResource;
use App\Http\Resources\PromotionResource;
use App\Models\Cart;
use App\Models\Order;
use App\Models\ProductColorVariant;
use App\Models\User;
use App\Notifications\OrderPlacedNotification;
use App\Notifications\WelcomeNotification;
use App\Services\OrderService;
use App\Services\PromotionService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Inertia\Inertia;
use Illuminate\Support\Facades\DB;

class CheckoutController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(PromotionService $promotionService)
    {
        $carts = Cart::query()
            ->where(function ($q) {
                if (auth()->check()) {
                    $q->where('session_id', session()->getId())
                        ->orWhere('user_id', auth()->id());
                } else {
                    $q->where('session_id', session()->getId());
                }
            })
            ->with(['product', 'color'])
            ->get();

        if ($carts->count() == 0) {
            return to_route('shop-tigari.cart');
        }

        $promotionOffer = $promotionService->getActivePromotion();
        return Inertia::render('website/shop-tigari/checkout', [
            'carts' => CartResource::collection($carts),
            'offer' => $promotionOffer ? new PromotionResource($promotionOffer) : null,
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(CheckoutRequest $request)
    {
        // dd($request->carts);
        try {
            DB::beginTransaction();

            $temporaryPassword = str()->random(16);
            // create or get user from email
            $user = User::firstOrCreate(
                ['email' => $request->email],
                [
                    'role_id' => UserRole::USER->value,
                    'name' => "$request->firstName $request->lastName",
                    'phone' => $request->phone,
                    'password' => Hash::make($temporaryPassword),
                ]
            );

            // send email to user with order details
            if ($user->wasRecentlyCreated) {
                $user->notify(new WelcomeNotification($temporaryPassword));
            }

            // create order
            $order = Order::create([
                'user_id' => $user->id,
                'number' => OrderService::generateOrderNumber(),
                'tracking_number' => OrderService::generateTrackingNumber(),
                'total_price' => $request->total,
                'status' => OrderStatus::PENDING->value,
                'payment_method' => $request->paymentMethod,
                'shipping_method' => $request->shippingMethod,
                // 'payment_identifier' => $request->paymentIdentifier,
            ]);

            // create order transaction
            $order->transaction()->create(['user_id' => $user->id, 'identifier' => $request->paymentIdentifier, 'amount' => $request->total, 'status' => PaymentStatus::PAID->value]);

            // create order products from carts
            foreach ($request->carts as $item) {
                $cart = Cart::findOrFail($item['id']);
                $order->products()->create([
                    'product_id' => $cart->product_id,
                    'color_id' => $cart->color_id,
                    'quantity' => $cart->quantity,
                    'price' => $item['price']
                ]);

                // delete cart
                $cart->delete();

                // update product stock
                ProductColorVariant::where('id', $cart->color_id)
                    ->decrement('stock', $cart->quantity);
            }

            // create order promotions if used any
            foreach ($request->promotions as $promotion) {
                $order->promotions()->create([
                    'promotion_id' => $promotion['id'],
                ]);
            }

            // create order shipping address
            $order->shipping()->create([
                'address' => $request->shippingStreetAddress,
                'country' => $request->shippingCountry,
                'city' => $request->shippingCity,
                'state' => $request->shippingState,
                'zip_code' => $request->shippingZipCode,
            ]);

            // create order billing address if different
            if ($request->useDifferentBillingAddress) {
                $order->billing()->create([
                    'address' => $request->billingStreetAddress,
                    'country' => $request->billingCountry,
                    'city' => $request->billingCity,
                    'state' => $request->billingState,
                    'zip_code' => $request->billingZipCode,
                ]);
            }
            DB::commit();

            // send order placed notification to admin
            foreach (User::where('role_id', UserRole::ADMIN->value)->get() as $admin) {
                $admin->notify(new OrderPlacedNotification($order));
            }

            return redirect()->route('shop-tigari.order-summary', ['order' => $order->uuid])
                ->with('success', 'Order placed successfully. Please check your email for details.');

        } catch (\Exception $e) {
            DB::rollBack();
            return redirect()->back()->withErrors($e->getMessage());
        }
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
