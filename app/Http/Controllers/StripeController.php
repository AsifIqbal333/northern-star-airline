<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class StripeController extends Controller
{
    public function createPaymentIntent(Request $request)
    {
        $amount = $request->amount; // in cents

        \Stripe\Stripe::setApiKey(config('services.stripe.client_secret'));

        $intent = \Stripe\PaymentIntent::create([
            'amount' => $amount,
            'currency' => 'usd',
            'metadata' => ['integration_check' => 'accept_a_payment'],
        ]);

        return response()->json(['client_secret' => $intent->client_secret]);
    }
}
