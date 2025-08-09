<?php

namespace App\Http\Resources\Authorized;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ArticleResource extends JsonResource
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
            'title' => $this->getTranslations('title'),
            'excerpt' => $this->getTranslations('excerpt'),
            'description' => $this->getTranslations('description'),
            'status' => $this->status,
            'roi' => $this->roi,
            'thumbnail' => asset($this->thumbnail_image),
            'featureImages' => $this->attachments->slice(1)->values()->map(fn($item) => asset($item->file_path)),
            'sections' => ArticleSectionResource::collection($this->whenLoaded('sections')),
        ];
    }
}
