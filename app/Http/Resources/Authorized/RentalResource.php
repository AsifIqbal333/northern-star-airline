<?php

namespace App\Http\Resources\Authorized;

use App\Http\Resources\Website\CarResource;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class RentalResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        // dd($this->attachments);
        $firstTransaction = $this->transactions->first();

        return [
            'id' => $this->id,
            'uuid' => $this->uuid,
            'start_date' => $this->start_date->format('d/m/Y, h:i A'),
            'end_date' => $this->end_date->format('d/m/Y, h:i A'),
            'pick_up' => $this->pick_up,
            'drop_off' => $this->drop_off,
            'hourly_rate' => (float) $this->hourly_rate,
            'total_hours' => (float) $this->total_hours,
            'base_amount' => (float) $this->base_amount,
            'delay_charges' => (float) $this->delay_charges,
            'damage_charges' => (float) $this->damage_charges,
            'total_amount' => (float) $this->total_amount,
            'payment_status' => $this->payment_status,
            'stripe_payment_intent_id' => $this->stripe_payment_intent_id,
            'stripe_payment_link' => $this->stripe_payment_link,
            'status' => $this->status,
            'actual_return_date' => $this->actual_return_date?->format('d/m/Y, h:i A'),
            'damage_notes' => $this->damage_notes,
            'damage_images' => $this->attachments->map(fn($item) => asset($item->file_path)),
            'car' => new CarResource($this->car),
            'user' => $this->user,
            'rentalRequest' => new RentalRequestResource($this->rentalRequest),
            'created_at' => $this->created_at->format('d/m/Y, h:i A'),
        ];
    }
}
