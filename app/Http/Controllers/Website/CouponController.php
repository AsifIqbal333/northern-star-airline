<?php

namespace App\Http\Controllers\Website;

use App\Enums\PromotionType;
use App\Http\Controllers\Controller;
use App\Models\Promotion;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class CouponController extends Controller
{
    /**
     * Handle the incoming request.
     */
    public function __invoke(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'coupon_code' => 'required|string|max:255',
            'total_amount' => 'required|numeric',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Coupon code is required',
                'errors' => $validator->errors()
            ], 422);
        }

        $couponCode = $request->input('coupon_code');
        $currentDate = now();

        $promotion = Promotion::query()
            ->where(function ($query) use ($couponCode) {
                $query->where('name->en', $couponCode)
                    ->orWhere('name->ti', $couponCode);
            })
            ->where('active', true)
            ->where('start_date', '<=', $currentDate)
            ->where('end_date', '>=', $currentDate)
            ->first();

        if (!$promotion) {
            return response()->json([
                'success' => false,
                'message' => 'Invalid or expired coupon code'
            ], 422);
        }

        $discountAmount = $this->calculateDiscount($promotion, $request->input('total_amount', 0));

        return response()->json([
            'success' => true,
            'message' => 'Coupon applied successfully',
            'discount' => $discountAmount,
            'coupon' => $promotion->formatted_coupon,
            'promotion' => $promotion
        ]);
    }

    private function calculateDiscount($promotion, $totalAmount)
    {
        if ($promotion->type === PromotionType::COUPON->value) {
            return ($totalAmount * $promotion->value) / 100;
        } elseif ($promotion->type === 'amount') {
            return min($promotion->value, $totalAmount);
        }

        return 0;
    }
}
