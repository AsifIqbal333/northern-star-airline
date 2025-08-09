<?php

namespace App\Services;

use App\Enums\RentalStatus;
use App\Models\Rental;
use App\Models\RentalRequest;
use App\Enums\CarStatus;
use App\Enums\CarRentalStatus;
use App\Notifications\PaymentLinkNotification;
use App\Notifications\RentalReturnNotification;
use Carbon\Carbon;
use Stripe\Stripe;
use Stripe\PaymentLink;
use Illuminate\Support\Facades\DB;

class RentalService
{
    public function __construct()
    {
        Stripe::setApiKey(config('services.stripe.client_secret'));
    }

    public function createRentalFromRequest(RentalRequest $request): Rental
    {
        return DB::transaction(function () use ($request) {
            // Calculate rental details
            $startDate = Carbon::parse($request->pick_up_time);
            $endDate = Carbon::parse($request->drop_off_time);
            $totalHours = $startDate->diffInHours($endDate);
            $baseAmount = $totalHours * $request->car->hourly_rate;

            // Create rental record
            $rental = Rental::create([
                'car_id' => $request->car_id,
                'user_id' => $request->user_id,
                'rental_request_id' => $request->id,
                'start_date' => $startDate,
                'end_date' => $endDate,
                'pick_up' => $request->pick_up,
                'drop_off' => $request->drop_off,
                'hourly_rate' => $request->car->hourly_rate,
                'total_hours' => $totalHours,
                'base_amount' => $baseAmount,
                'total_amount' => $baseAmount,
            ]);

            return $rental;
        });
    }

    public function createStripePaymentLink(Rental $rental): string
    {
        $paymentLink = PaymentLink::create([
            'line_items' => [
                [
                    'price_data' => [
                        'currency' => 'usd',
                        'product_data' => [
                            'name' => 'Car Rental - ' . $rental->car->name ?? 'Car',
                            'description' => "Rental from {$rental->start_date->format('Y-m-d H:i')} to {$rental->end_date->format('Y-m-d H:i')}",
                        ],
                        'unit_amount' => $rental->total_amount * 100, // Convert to cents
                    ],
                    'quantity' => 1,
                ],
            ],
            'metadata' => [
                'rental_id' => $rental->id,
                'customer_id' => $rental->user_id,
            ],
            'after_completion' => [
                'type' => 'redirect',
                'redirect' => [
                    'url' => route('rental.payment.success', $rental->uuid),
                ],
            ],
        ]);

        // Update rental with payment link
        $rental->update(['stripe_payment_link' => $paymentLink->url]);

        return $paymentLink->url;
    }

    public function processCarReturn(Rental $rental, array $returnData): Rental
    {
        return DB::transaction(function () use ($rental, $returnData) {
            $actualReturnDate = Carbon::parse($returnData['actual_return_date']);
            $delayCharges = $returnData['delay_charges'] ?? 0;
            $damageCharges = $returnData['damage_charges'] ?? 0;

            // Calculate delay charges if returned late
            // if ($actualReturnDate > $rental->end_date) {
            //     $delayHours = $rental->end_date->diffInHours($actualReturnDate);
            //     $delayCharges = $delayHours * ($rental->hourly_rate * 1.5); // 1.5x rate for delays
            // }

            // Update rental record
            $rental->update([
                'actual_return_date' => $actualReturnDate,
                'delay_charges' => $delayCharges,
                'damage_charges' => $damageCharges,
                'damage_notes' => $returnData['damage_notes'] ?? null,
                'status' => RentalStatus::COMPLETED->value,
            ]);

            // Recalculate total amount
            $rental->updateTotalAmount();

            // Update car status back to available
            $rental->car->update(['status' => CarStatus::AVAILABLE->value]);

            // Update rental request status
            $rental->rentalRequest->update(['status' => CarRentalStatus::COMPLETED->value]);

            // Send notification to user
            $rental->user->notify(new RentalReturnNotification($rental));

            return $rental;
        });
    }

    public function sendPaymentNotification(Rental $rental): void
    {
        // Send email with payment link
        $rental->user->notify(new PaymentLinkNotification($rental));
    }
}
