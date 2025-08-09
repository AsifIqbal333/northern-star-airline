<?php

namespace App\Http\Requests\Authorized;

use Illuminate\Foundation\Http\FormRequest;

class ProcessReturnRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'actual_return_date' => 'required|date|after:' . $this->rental->start_date,
            'delay_charges' => 'nullable|numeric|min:0',
            'damage_charges' => 'nullable|numeric|min:0',
            'damage_notes' => 'nullable|string|max:1000',
            'damage_images' => 'nullable|array',
            'damage_images.*' => 'image|mimes:jpeg,png,jpg|max:5120',
        ];
    }

    public function messages(): array
    {
        return [
            'actual_return_date.after' => 'Return date must be after the rental start date.',
            'damage_images.*.max' => 'Each image must not exceed 5MB.',
        ];
    }
}
