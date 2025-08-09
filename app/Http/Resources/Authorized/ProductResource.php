<?php

namespace App\Http\Resources\Authorized;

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
        return [
            'id' => $this->id,
            'slug' => $this->slug,
            'name' => $this->getTranslations('name'),
            'excerpt' => $this->getTranslations('excerpt'),
            'description' => $this->getTranslations('description'),
            'measurement' => $this->measurement,
            'active' => $this->active,
            'stock' => $this->colors->sum('stock'),
            'thumbnail' => $this->thumbnail_image ? asset($this->thumbnail_image) : null,
            'images' => $this->attachments->map(fn($item) => asset($item->file_path)),
            'categories' => ProductCategoryResource::collection($this->whenLoaded('categories')),
            'colors' => ProductColorResource::collection($this->whenLoaded('colors')),
        ];
    }
}
