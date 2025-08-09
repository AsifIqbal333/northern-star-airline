<?php

namespace App\Http\Requests\Authorized;

use Illuminate\Foundation\Http\FormRequest;

class ProductRequest extends FormRequest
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
        return $this->routeIs('admin.products.store');
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'name.en' => ['required', 'string'],
            'name.ti' => ['required', 'string'],
            'excerpt.en' => ['required', 'string'],
            'excerpt.ti' => ['required', 'string'],
            'description.en' => ['required', 'string', 'max:160'],
            'description.ti' => ['required', 'string', 'max:160'],
            'measurement' => ['required', 'string', 'max:255'],
            'images' => ['nullable', 'array'],
            'images.*' => ['image', 'mimes:jpeg,jpg,png', 'max:5120'],
            'oldImages' => ['nullable', 'array'],
            'categories' => ['required', 'array'],
            'colors' => ['required', 'array'],
            'colors.*.id' => ['nullable', 'integer'],
            'colors.*.image' => ['nullable', 'image', 'mimes:jpeg,jpg,png', 'max:5120'],
            'colors.*.name.en' => ['nullable', 'string'],
            'colors.*.name.ti' => ['nullable', 'string'],
            'colors.*.price' => ['required', 'numeric', 'min:0'],
            'colors.*.stock' => ['required', 'numeric', 'min:0'],
            'colors.*.sku' => [
                'required',
                'string',
                function ($attribute, $value, $fail) {
                    $index = explode('.', $attribute)[1]; // get the array index from attribute like 'colors.0.sku'
                    $colorId = request("colors.$index.id");

                    $exists = \App\Models\ProductColorVariant::where('sku', $value)
                        ->when($colorId, function ($query) use ($colorId) {
                            $query->where('id', '!=', $colorId); // ignore current color on update
                        })
                        ->exists();

                    if ($exists) {
                        $fail("The SKU \"$value\" is already taken.");
                    }
                }
            ],
        ];
    }

    public function messages(): array
    {
        return [
            'name.en.required' => 'The name in English is required.',
            'name.en.string' => 'The name in English must be a string.',

            'name.ti.required' => 'The name in Tigrinya is required.',
            'name.ti.string' => 'The name in Tigrinya must be a string.',

            'excerpt.en.required' => 'The excerpt in English is required.',
            'excerpt.en.string' => 'The excerpt in English must be a string.',

            'excerpt.ti.required' => 'The excerpt in Tigrinya is required.',
            'excerpt.ti.string' => 'The excerpt in Tigrinya must be a string.',

            'description.en.required' => 'The description in English is required.',
            'description.en.string' => 'The description in English must be a string.',
            'description.en.max' => 'The description in English may not be greater than 160 characters.',

            'description.ti.required' => 'The description in Tigrinya is required.',
            'description.ti.string' => 'The description in Tigrinya must be a string.',
            'description.ti.max' => 'The description in Tigrinya may not be greater than 160 characters.',

            'measurement.required' => 'The measurement is required.',
            'measurement.string' => 'The measurement must be a string.',
            'measurement.max' => 'The measurement may not be greater than 255 characters.',

            'categories.required' => 'The categories are required.',
            'categories.array' => 'The categories must be a array.',

            'images.array' => 'Images must be an array.',
            'images.*.image' => 'Each uploaded file must be an image.',
            'images.*.mimes' => 'Each image must be of type jpeg, jpg, or png.',
            'images.*.max' => 'Each image must not exceed 5MB.',

            'oldImages.array' => 'Old images must be an array.',

            'colors.required' => 'At least one color is required.',
            'colors.array' => 'Colors must be an array.',

            'colors.*.image.image' => 'The color image must be an image.',
            'colors.*.image.mimes' => 'The color image must be a jpeg, jpg, or png file.',
            'colors.*.image.max' => 'The color image must not exceed 5MB.',

            'colors.*.name.en.string' => 'The English name for the color must be a string.',
            'colors.*.name.ti.string' => 'The Tigrinya name for the color must be a string.',

            'colors.*.price.required' => 'The price for each color is required.',
            'colors.*.price.numeric' => 'The price for each color must be a number.',
            'colors.*.price.min' => 'The price for each color must be at least 0.',

            'colors.*.stock.required' => 'The stock for each color is required.',
            'colors.*.stock.numeric' => 'The stock for each color must be a number.',
            'colors.*.stock.min' => 'The stock for each color must be at least 0.',

            'colors.*.sku.required' => 'The SKU for each color is required.',
            'colors.*.sku.string' => 'The SKU for each color must be a string.',
            'colors.*.sku.unique' => 'The SKU ":input" has already been taken. Please choose a unique one.',

            'colors.*.id.integer' => 'The color ID must be an integer.',
        ];
    }
}
