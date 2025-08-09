<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Resources\Authorized\RentalResource;
use App\Models\RentalRequest;
use App\Models\Rental;
use App\Services\RentalService;
use App\Enums\CarRentalStatus;
use App\Traits\FileUpload;
use Illuminate\Http\Request;
use Inertia\Inertia;

class RentalController extends Controller
{
    use FileUpload;

    protected $rentalService;

    public function __construct(RentalService $rentalService)
    {
        $this->rentalService = $rentalService;
    }

    public function approveRequest(RentalRequest $rentalRequest)
    {
        try {
            // Create rental record
            $rental = $this->rentalService->createRentalFromRequest($rentalRequest);

            // Create Stripe payment link
            $paymentLink = $this->rentalService->createStripePaymentLink($rental);

            // Send payment notification to customer
            $this->rentalService->sendPaymentNotification($rental);

            return back()->with('success', 'Rental request approved and payment link sent to customer.');
        } catch (\Exception $e) {
            return back()->with('error', 'Failed to approve request: ' . $e->getMessage());
        }
    }

    public function index()
    {
        $rentals = Rental::with(['car', 'user', 'rentalRequest'])
            ->latest()
            ->get();

        return Inertia::render('admin/rentals/index', [
            'rentals' => RentalResource::collection($rentals)
        ]);
    }

    public function show(Rental $rental)
    {
        $rental->load(['rentalRequest']);

        return Inertia::render('admin/rentals/show', [
            'rental' => new RentalResource($rental)
        ]);
    }

    public function processReturn(Request $request, Rental $rental)
    {
        $request->validate([
            'actual_return_date' => 'required|date',
            'delay_charges' => 'nullable|numeric|min:0',
            'damage_charges' => 'nullable|numeric|min:0',
            'damage_notes' => 'nullable|string',
            'damage_images' => 'nullable|array',
            'damage_images.*' => 'image|max:2048'
        ]);

        try {
            $returnData = $request->only([
                'actual_return_date',
                'delay_charges',
                'damage_charges',
                'damage_notes'
            ]);

            // Handle damage images upload
            if ($request->hasFile('damage_images')) {
                foreach ($request->file('damage_images') as $image) {
                    $rental->attachments()->create($this->fileUpload($image, 'damage-images'));
                }
            }

            $rental = $this->rentalService->processCarReturn($rental, $returnData);

            return back()->with('success', 'Car return processed successfully.');
        } catch (\Exception $e) {
            return back()->with('error', 'Failed to process return: ' . $e->getMessage());
        }
    }
}
