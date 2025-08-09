<?php

namespace App\Http\Resources\Authorized;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class PromotionResource extends JsonResource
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
            'type' => $this->type,
            'name' => $this->getTranslations('name'),
            'description' => $this->getTranslations('description'),
            'active' => $this->active,
            'start_date' => $this->start_date,
            'end_date' => $this->end_date,
            'value' => $this->value,
        ];
    }
}
