<?php

namespace App\Http\Controllers\Admin;

use App\Enums\CarRentalStatus;
use App\Enums\CarStatus;
use App\Enums\RentalStatus;
use App\Http\Controllers\Controller;
use App\Http\Resources\Authorized\RentalRequestResource;
use App\Models\Car;
use App\Models\Rental;
use App\Models\RentalRequest;
use App\Notifications\RentalStatusUpdated;
use App\Services\RentalService;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\DB;

class RentalRequestController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $rentalRequests = RentalRequest::latest()->get();

        return Inertia::render('admin/rental-requests/index', [
            'requests' => RentalRequestResource::collection($rentalRequests),
        ]);
    }

    /**
     * Display the specified resource.
     */
    public function show(RentalRequest $rentalRequest)
    {
        return Inertia::render('admin/rental-requests/show', [
            'request' => new RentalRequestResource($rentalRequest),
        ]);
    }


    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, RentalRequest $rentalRequest)
    {
        $request->validate(['status' => 'required|in:pending,accepted,rejected,completed,cancelled']);

        try {
            DB::beginTransaction();
            $rentalRequest->load(['user']);

            $rentalRequest->update(['status' => $request->status]);

            // create rental record if record is accepted
            if ($request->status === 'accepted') {
                $rentalService = new RentalService();

                // Create rental record
                $rental = $rentalService->createRentalFromRequest($rentalRequest);

                // Create Stripe payment link
                $paymentLink = $rentalService->createStripePaymentLink($rental);

                // Send payment notification to customer
                $rentalService->sendPaymentNotification($rental);
            }

            // if cancelled or rejected, delete rental record
            if ($request->status === 'pending' || $request->status === 'cancelled' || $request->status === 'rejected') {
                $rental = Rental::where([
                    'car_id' => $rentalRequest->car_id,
                    'user_id' => $rentalRequest->user_id,
                    'rental_request_id' => $rentalRequest->id,
                    'status' => RentalStatus::ACTIVE->value
                ])->first();
                $rental?->attachments()?->delete();
                $rental?->delete();

            }

            // update car status if accepted or completed
            Car::where('id', $rentalRequest->car_id)->update(['status' => $request->status === 'accepted' ? CarStatus::RENTED->value : CarStatus::AVAILABLE->value]);

            // send notification to user
            $rentalRequest->user->notify(new RentalStatusUpdated(CarRentalStatus::from($request->status)));

            DB::commit();
        } catch (\Exception $e) {
            DB::rollBack();
            return redirect()->back()->withErrors($e->getMessage());
        }

    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(RentalRequest $rentalRequest)
    {
        $rentalRequest->delete();
    }
}
