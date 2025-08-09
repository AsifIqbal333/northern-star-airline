<?php

namespace App\Http\Controllers;

use App\Http\Resources\Authorized\RentalResource;
use App\Models\Rental;
use Inertia\Inertia;

class CustomerRentalController extends Controller
{
    /**
     * Handle the incoming request.
     */
    public function __invoke(Rental $rental)
    {
        if ($rental->payment_status == 'paid') {
            return Inertia::render('website/payment-success', [
                'rental' => new RentalResource($rental)
            ]);
            // return view('thanks-rental-payment', compact('rental'));
        }

        return redirect()->away($rental->stripe_payment_link);
    }
}
