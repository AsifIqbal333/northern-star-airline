<?php

namespace App\Http\Resources\Website;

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
        $featureImages = $this->attachments->slice(2)->values();
        return [
            'id' => $this->id,
            'slug' => $this->slug,
            'type' => $this->type,
            'title' => $this->title,
            'excerpt' => $this->excerpt,
            'description' => $this->description,
            'status' => $this->status,
            'thumbnail_image' => asset($this->thumbnail_image),
            'banner_image' => asset($this->banner_image),
            'feature_images' => $featureImages->count() > 0 ? $featureImages->map(fn($item) => asset($item->file_path)) : [],
            'sections' => PlaceSectionResource::collection($this->sections),
        ];
    }
}
