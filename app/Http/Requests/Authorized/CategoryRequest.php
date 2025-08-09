<?php

namespace App\Http\Requests\Authorized;

use Illuminate\Foundation\Http\FormRequest;

class CategoryRequest extends FormRequest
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
        return $this->routeIs('admin.products.categories.store');
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        $rules = [];

        if ($this->isStore()) {
            $rules['name.en'] = ['required', 'string', 'max:255', "unique:categories,name"];
            $rules['name.ti'] = ['required', 'string', 'max:255', "unique:categories,name"];
        } else {
            $rules['name.en'] = ['required', 'string', 'max:255', "unique:categories,name,{$this->category->id}"];
            $rules['name.ti'] = ['required', 'string', 'max:255', "unique:product_categories,name,{$this->category->id}"];
        }

        return $rules;
    }

    /**
     * Get the error messages for the defined validation rules.
     *
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            // Title
            'name.en.required' => 'The name (English) field is required.',
            'name.en.string' => 'The name (English) must be a string.',
            'name.en.max' => 'The name (English) may not be greater than 255 characters.',
            'name.en.unique' => 'The name (English) already exist.',

            'name.ti.required' => 'The name (Tigrinya) field is required.',
            'name.ti.string' => 'The name (Tigrinya) must be a string.',
            'name.ti.max' => 'The name (English) may not be greater than 255 characters.',
            'name.ti.unique' => 'The name (Tigrinya) already exist.',
        ];
    }
}
