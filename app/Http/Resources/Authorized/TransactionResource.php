<?php

namespace App\Http\Resources\Authorized;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class TransactionResource extends JsonResource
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
            'method' => $this->method,
            'identifier' => $this->identifier,
            'amount' => $this->amount,
            'status' => $this->status,
            'created_at' => $this->created_at->format('d/m/Y, g:i A'),
            'paymentable' => $this->whenLoaded('paymentable'),
            'user' => $this->whenLoaded('user'),
            'type' => $this->whenLoaded('paymentable', function ($value) {
                if ($this->paymentable_type === 'App\Models\Rental') {
                    return "Car Rental - {$this->paymentable->car->name}";
                } else if ($this->paymentable_type === 'App\Models\Order') {
                    return "Product Order - {$this->paymentable->number}";
                }
            }),
        ];
    }
}
