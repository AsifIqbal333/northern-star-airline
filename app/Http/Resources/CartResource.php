<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class CartResource extends JsonResource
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
            'product' => $this->product?->name,
            'thumbnail' => $this->product?->thumbnail_image,
            'quantity' => $this->quantity,
            'color' => [
                'id' => $this->color->id,
                'name' => $this->color->name,
                'price' => $this->color->price,
                'stock' => $this->color->stock,
            ],
        ];
    }
}
