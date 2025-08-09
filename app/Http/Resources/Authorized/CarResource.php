<?php

namespace App\Http\Resources\Authorized;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class CarResource extends JsonResource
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
            'name' => $this->getTranslations('name'),
            'description' => $this->getTranslations('description'),
            'number_of_seats' => $this->number_of_seats,
            'number_of_bags' => $this->number_of_bags,
            'class_type' => $this->class_type,
            'ac' => $this->ac,
            'recommended' => $this->recommended,
            'hourly_rate' => $this->hourly_rate,
            'status' => $this->status,
            'active' => $this->active,
            'created_at' => $this->created_at->toDateTimeString(),
            'thumbnail' => $this->thumbnail_image ? asset($this->thumbnail_image) : null,
            'images' => $this->images->map(fn($item) => asset($item->file_path)),
        ];
    }
}
