<?php

namespace App\Http\Controllers;

use App\Enums\PaymentStatus;
use App\Models\Rental;
use Illuminate\Http\Request;
use Stripe\Webhook;
use Illuminate\Support\Facades\Log;

class StripeWebhookController extends Controller
{
    public function handle(Request $request)
    {
        $payload = $request->getContent();
        $sigHeader = $request->header('Stripe-Signature');
        $endpointSecret = config('services.stripe.webhook_secret');

        try {
            $event = Webhook::constructEvent($payload, $sigHeader, $endpointSecret);
        } catch (\Exception $e) {
            Log::error('Stripe webhook signature verification failed: ' . $e->getMessage());
            return response('Webhook signature verification failed', 400);
        }

        if ($event['type'] === 'checkout.session.completed') {
            $session = $event['data']['object'];
            $rentalId = $session['metadata']['rental_id'] ?? null;

            if ($rentalId) {
                $rental = Rental::find($rentalId);
                if ($rental) {
                    // $rental->update([
                    //     'payment_status' => 'paid',
                    //     'stripe_payment_intent_id' => $session['payment_intent']
                    // ]);

                    // create order transaction
                    $rental->transactions()->create([
                        'user_id' => $rental->user_id,
                        'amount' => $rental->total_amount,
                        'identifier' => $session['payment_intent'],
                        'status' => PaymentStatus::PAID->value
                    ]);
                }
            }
        }

        return response('Webhook handled', 200);
    }
}
