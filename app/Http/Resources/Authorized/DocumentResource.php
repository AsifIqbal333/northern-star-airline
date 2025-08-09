<?php

namespace App\Http\Resources\Authorized;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class DocumentResource extends JsonResource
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
            'description' => $this->getTranslations('description'),
            'status' => $this->status,
            'file' => asset($this->file),
        ];
    }
}
