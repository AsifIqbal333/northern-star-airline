<?php

namespace App\Http\Requests\Authorized;

use Illuminate\Foundation\Http\FormRequest;

class PlaceRequest extends FormRequest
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
        return $this->routeIs('admin.places.store');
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
            'excerpt.en' => ['required', 'string'],
            'excerpt.ti' => ['required', 'string'],
            'description.en' => ['required', 'string', 'max:160'],
            'description.ti' => ['required', 'string', 'max:160'],
            'thumbnail' => [$this->isStore() ? 'required' : 'nullable', 'image', 'mimes:jpeg,jpg,png', 'max:5120'],
            'bannerImage' => [$this->isStore() ? 'required' : 'nullable', 'image', 'mimes:jpeg,jpg,png', 'max:5120'],
            'featureImages' => ['nullable', 'array'],
            'featureImages.*' => ['image', 'mimes:jpeg,jpg,png', 'max:5120'],
            'sections' => ['required', 'array'],
            'sections.*.image' => ['nullable', 'image', 'mimes:jpeg,jpg,png', 'max:5120'],
            'sections.*.heading.en' => ['nullable', 'string'],
            'sections.*.heading.ti' => ['nullable', 'string'],
            'sections.*.content.en' => ['required', 'string'],
            'sections.*.content.ti' => ['required', 'string'],
            'sections.*.id' => ['nullable'],
            'oldFeatureImages' => ['nullable', 'array'],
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
            // 'type.en.required' => 'The type (English) field is required.',
            // 'type.en.string' => 'The type (English) must be a string.',
            // 'type.en.max' => 'The type (English) may not be greater than 255 characters.',

            // 'type.ti.required' => 'The type (Tigrinya) field is required.',
            // 'type.ti.string' => 'The type (Tigrinya) must be a string.',
            // 'type.ti.max' => 'The type (Tigrinya) may not be greater than 255 characters.',

            // Title
            'title.en.required' => 'The title (English) field is required.',
            'title.en.string' => 'The title (English) must be a string.',

            'title.ti.required' => 'The title (Tigrinya) field is required.',
            'title.ti.string' => 'The title (Tigrinya) must be a string.',

            // excerpt
            'excerpt.en.required' => 'The excerpt (English) field is required.',
            'excerpt.en.string' => 'The excerpt (English) must be a string.',

            'excerpt.ti.required' => 'The excerpt (Tigrinya) field is required.',
            'excerpt.ti.string' => 'The excerpt (Tigrinya) must be a string.',

            // Description
            'description.en.required' => 'The description (English) field is required.',
            'description.en.string' => 'The description (English) must be a string.',
            'description.en.max' => 'The description (English) may not be greater than 160 characters.',

            'description.ti.required' => 'The description (Tigrinya) field is required.',
            'description.ti.string' => 'The description (Tigrinya) must be a string.',
            'description.ti.max' => 'The description (English) may not be greater than 160 characters.',

            // Banner Image
            'bannerImage.required' => 'The banner image is required.',
            'bannerImage.image' => 'The banner image must be an image.',
            'bannerImage.mimes' => 'The banner image must be a file of type: jpeg, jpg, png.',
            'bannerImage.max' => 'The banner image may not be greater than 5MB.',

            // Feature Images
            'featureImages.array' => 'The feature images must be an array.',
            'featureImages.*.image' => 'Each feature image must be an image.',
            'featureImages.*.mimes' => 'Each feature image must be a file of type: jpeg, jpg, png.',
            'featureImages.*.max' => 'Each feature image may not be greater than 5MB.',

            // Sections
            'sections.required' => 'The sections field is required.',
            'sections.array' => 'The sections field must be an array.',

            'sections.*.image.image' => 'Each section image must be an image.',
            'sections.*.image.mimes' => 'Each section image must be a file of type: jpeg, jpg, png.',
            'sections.*.image.max' => 'Each section image may not be greater than 5MB.',

            'sections.*.heading.en.required' => 'Each section heading (English) is required.',
            'sections.*.heading.en.string' => 'Each section heading (English) must be a string.',

            'sections.*.heading.ti.required' => 'Each section heading (Tigrinya) is required.',
            'sections.*.heading.ti.string' => 'Each section heading (Tigrinya) must be a string.',

            'sections.*.content.en.required' => 'Each section content (English) is required.',
            'sections.*.content.en.string' => 'Each section content (English) must be a string.',

            'sections.*.content.ti.required' => 'Each section content (Tigrinya) is required.',
            'sections.*.content.ti.string' => 'Each section content (Tigrinya) must be a string.',
        ];
    }
}
