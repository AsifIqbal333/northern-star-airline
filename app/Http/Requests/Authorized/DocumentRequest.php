<?php

namespace App\Http\Requests\Authorized;

use Illuminate\Foundation\Http\FormRequest;

class DocumentRequest extends FormRequest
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
        return $this->routeIs('admin.documents.store');
    }


    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'type' => ['required', 'string', 'max:255'],
            'title.en' => ['required', 'string'],
            'title.ti' => ['required', 'string'],
            'description.en' => ['nullable', 'string'],
            'description.ti' => ['nullable', 'string'],
            'document' => [$this->isStore() ? 'required' : 'nullable', 'file', 'mimes:pdf,doc,docx,xls,xlsx,txt'],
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
            // Type
            'type.required' => 'The type field is required.',
            'type.string' => 'The type must be a string.',
            'type.max' => 'The type may not be greater than 255 characters.',

            // Title
            'title.en.required' => 'The title (English) field is required.',
            'title.en.string' => 'The title (English) must be a string.',

            'title.ti.required' => 'The title (Tigrinya) field is required.',
            'title.ti.string' => 'The title (Tigrinya) must be a string.',

            // Description
            'description.en.required' => 'The description (English) field is required.',
            'description.en.string' => 'The description (English) must be a string.',

            'description.ti.required' => 'The description (Tigrinya) field is required.',
            'description.ti.string' => 'The description (Tigrinya) must be a string.',

            // Banner Image
            'document.required' => 'The document is required.',
            'document.image' => 'The document must be an image.',
            'document.mimes' => 'The document must be a file of type: pdf, doc, docx, xls, xlsx, txt',
        ];
    }
}
