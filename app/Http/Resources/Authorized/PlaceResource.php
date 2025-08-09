<?php

namespace App\Http\Resources\Authorized;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class PlaceResource extends JsonResource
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
            'type' => $this->type,
            // 'type' => $this->getTranslations('type'),
            'title' => $this->getTranslations('title'),
            'excerpt' => $this->getTranslations('excerpt'),
            'description' => $this->getTranslations('description'),
            'status' => $this->status,
            'thumbnail_image' => asset($this->thumbnail_image),
            'banner_image' => asset($this->banner_image),
            'feature_images' => $this->attachments->slice(2)->values()->map(fn($item) => asset($item->file_path)),
            'sections' => ArticleSectionResource::collection($this->whenLoaded('sections')),
        ];
    }
}
