<?php

namespace App\Http\Requests\Authorized;

use App\Enums\PromotionType;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rules\Enum;

class PromotionRequest extends FormRequest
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
            'type' => ['required', 'string', new Enum(PromotionType::class)],
            'name.en' => ['required', 'string', 'max:255'],
            'name.ti' => ['required', 'string', 'max:255'],
            'description.en' => ['required', 'string'],
            'description.ti' => ['required', 'string'],
            'startDate' => ['required', 'date', 'before:endDate'],
            'endDate' => ['required', 'date', 'after:startDate'],
            'value' => ['required', 'numeric', 'min:0'],
        ];
    }
}
