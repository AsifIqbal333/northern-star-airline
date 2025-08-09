<?php

namespace App\Http\Resources\Authorized;

use App\Http\Resources\Website\CarResource;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class RentalRequestResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'uuid' => $this->uuid,
            'full_name' => $this->full_name,
            'email' => $this->email,
            'phone' => $this->phone,
            'identity_number' => $this->identity_number,
            'driving_license' => $this->driving_license,
            'driving_license_expiry' => $this->driving_license_expiry->toDateString(),
            'address' => $this->address,
            'pick_up' => $this->pick_up,
            'drop_off' => $this->drop_off,
            'pick_up_time' => $this->pick_up_time->format('d/m/Y, h:i A'),
            'drop_off_time' => $this->drop_off_time->format('d/m/Y, h:i A'),
            'rental_purpose' => $this->rental_purpose,
            'need_driver' => $this->need_driver,
            'driver_language' => $this->driver_language,
            'identity_image' => asset($this->identity_image),
            'driving_license_image' => asset($this->driving_license_image),
            'avatar' => asset($this->avatar),
            'feul_return_policy' => $this->feul_return_policy,
            'feul_cost_responsible' => $this->feul_cost_responsible,
            'extra_charges' => $this->extra_charges,
            'info_correct' => $this->info_correct,
            'status' => $this->status,
            'created_at' => $this->created_at->format('d/m/Y, h:i A'),
            'car' => new CarResource($this->car),
        ];
    }
}
