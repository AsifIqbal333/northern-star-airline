<?php

namespace App\Http\Controllers\Website;

use App\Enums\UserRole;
use App\Http\Controllers\Controller;
use App\Http\Resources\CartResource;
use App\Http\Resources\PromotionResource;
use App\Models\Cart;
use App\Services\PromotionService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CartController extends Controller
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

        $promotionOffer = $promotionService->getActivePromotion();

        return Inertia::render('website/shop-tigari/cart', [
            'carts' => CartResource::collection($carts),
            'offer' => $promotionOffer ? new PromotionResource($promotionOffer) : null,
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        // check if item is already in cart or not
        $alreadyCartItem = Cart::query()
            ->where(function ($q) {
                if (auth()->check()) {
                    $q->where('session_id', session()->getId())
                        ->orWhere('user_id', auth()->id());
                } else {
                    $q->where('session_id', session()->getId());
                }
            })
            ->where('product_id', $request->product_id)
            ->where('color_id', $request->color_id)
            ->first();

        // item found in cart, update quantity
        if ($alreadyCartItem) {
            $alreadyCartItem->increment('quantity', $request->quantity);
        } else {
            // item not in cart, create new
            Cart::create([
                'session_id' => session()->getId(),
                'user_id' => $request->user()->role_id != UserRole::ADMIN->value ? auth()->id() : null,
                'product_id' => $request->product_id,
                'color_id' => $request->color_id,
                'quantity' => $request->quantity,
            ]);
        }

        return to_route('shop-tigari.cart')->with('success', 'Product added to cart successfully');
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Cart $cart)
    {
        $request->validate([
            'quantity' => ['required', 'integer', 'min:1'],
        ]);

        $cart->update(['quantity' => $request->quantity]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Cart $cart)
    {
        $cart->delete();
    }
}
