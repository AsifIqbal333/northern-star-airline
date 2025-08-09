<?php

namespace App\Http\Requests\Authorized;

use Illuminate\Foundation\Http\FormRequest;

class FaqRequest extends FormRequest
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
            'type.en' => 'required|string|max:255',
            'type.ti' => 'required|string|max:255',
            'question.en' => 'required|string',
            'question.ti' => 'required|string',
            'answer.en' => 'required|string',
            'answer.ti' => 'required|string',
        ];
    }

    /**
     * Get the error messages for the defined validation rules.
     *
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'type.en.required' => 'The type (English) field is required.',
            'type.en.string' => 'The type (English) must be a string.',
            'type.en.max' => 'The type (English) may not be greater than 255 characters.',

            'type.ti.required' => 'The type (Tigrinya) field is required.',
            'type.ti.string' => 'The type (Tigrinya) must be a string.',
            'type.ti.max' => 'The type (Tigrinya) may not be greater than 255 characters.',

            'question.en.required' => 'The question (English) field is required.',
            'question.en.string' => 'The question (English) must be a string.',

            'question.ti.required' => 'The question (Tigrinya) field is required.',
            'question.ti.string' => 'The question (Tigrinya) must be a string.',

            'answer.en.required' => 'The answer (English) field is required.',
            'answer.en.string' => 'The answer (English) must be a string.',

            'answer.ti.required' => 'The answer (Tigrinya) field is required.',
            'answer.ti.string' => 'The answer (Tigrinya) must be a string.',
        ];
    }
}
