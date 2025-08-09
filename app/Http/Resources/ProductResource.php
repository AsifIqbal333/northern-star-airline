<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ProductResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        $firstColor = $this->colors()->first();
        return [
            'id' => $this->id,
            'slug' => $this->slug,
            'name' => $this->name,
            'excerpt' => $this->excerpt,
            'description' => $this->description,
            'measurement' => $this->measurement,
            'price' => $firstColor ? $firstColor->price : 0,
            'stock' => $firstColor ? $firstColor->stock : 0,
            'active' => $this->active,
            'reviewCount' => 11,
            'rating' => 5,
            'isNew' => true,
            'thumbnail' => $this->thumbnail_image ? asset($this->thumbnail_image) : null,
            'images' => $this->attachments->map(fn($item) => asset($item->file_path)),
            'categories' => $this->categories->map(fn($item) => $item->category->name),
            'colors' => $this->colors->map(fn($item) => [
                'id' => $item->id,
                'name' => $item->name,
                'stock' => $item->stock,
                'sku' => $item->sku,
                'price' => $item->price,
                'image' => $item->image ? asset($item->image) : null,
            ]),
        ];
    }
}
