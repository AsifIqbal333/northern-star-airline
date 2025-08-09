<?php

namespace App\Http\Requests\Authorized;

use Illuminate\Foundation\Http\FormRequest;

class CarRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    public function isStore(): bool
    {
        return $this->routeIs('admin.cars.store');
    }


    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'name.en' => ['required', 'string', 'max:255'],
            'name.ti' => ['required', 'string', 'max:255'],
            'description.en' => ['required', 'string', 'max:160'],
            'description.ti' => ['required', 'string', 'max:160'],
            'number_of_seats' => ['required', 'integer', 'min:1'],
            'number_of_bags' => ['required', 'integer', 'min:0'],
            'class_type' => ['required', 'string', 'in:economy,compact,midsize,fullsize,luxury,suv,crossover,van,sports,convertible,pickup,electric,hybrid'],
            'ac' => ['required', 'boolean'],
            'recommended' => ['required', 'boolean'],
            'hourly_rate' => ['required', 'numeric', 'min:0'],
            'status' => ['required', 'string', 'in:available,unavailable,maintenance,rented'],
            // 'active' => ['required', 'boolean'],
            'images' => [$this->isStore() ? 'required' : 'nullable', 'array'],
            'images.*' => ['image', 'mimes:jpeg,jpg,png', 'max:5120'],
            'oldImages' => ['nullable', 'array'],
        ];
    }

    public function messages(): array
    {
        return [
            'name.en.required' => 'The name in English is required.',
            'name.en.string' => 'The name in English must be a string.',

            'name.ti.required' => 'The name in Tigrinya is required.',
            'name.ti.string' => 'The name in Tigrinya must be a string.',

            'description.en.required' => 'The description in English is required.',
            'description.en.string' => 'The description in English must be a string.',
            'description.en.max' => 'The description in English may not be greater than 160 characters.',

            'number_of_seats.required' => 'The number of seats is required.',
            'number_of_seats.integer' => 'The number of seats must be an integer.',
            'number_of_seats.min' => 'The number of seats must be at least 1.',

            'number_of_bags.required' => 'The number of bags is required.',
            'number_of_bags.integer' => 'The number of bags must be an integer.',
            'number_of_bags.min' => 'The number of bags must be at least 0.',

            'class_type.required' => 'The class type is required.',
            'class_type.string' => 'The class type must be a string.',
            'class_type.in' => 'The selected class type is invalid.',

            'ac.required' => 'The AC field is required.',
            'ac.boolean' => 'The AC field must be true or false.',

            'recommended.required' => 'The Recommended field is required.',
            'recommended.boolean' => 'The Recommended field must be true or false.',

            'hourly_rate.required' => 'The hourly rate is required.',
            'hourly_rate.numeric' => 'The hourly rate must be a number.',
            'hourly_rate.min' => 'The hourly rate must be at least 0.',

            'status.required' => 'The status is required.',
            'status.string' => 'The status must be a string.',
            'status.in' => 'The selected status is invalid.',

            'images.required' => 'At least one image is required.',
            'images.array' => 'The images must be an array.',

            'images.*.image' => 'Each uploaded file must be an image.',
            'images.*.mimes' => 'Each image must be a JPEG or PNG file.',
            'images.*.max' => 'Each image must not exceed 5MB in size.',

            'oldImages.array' => 'The old images must be an array.',
        ];
    }
}
