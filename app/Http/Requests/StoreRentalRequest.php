<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreRentalRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true; // Set this to false if user must be authenticated
    }

    public function rules(): array
    {
        return [
            'car_id' => ['required', 'string', 'exists:cars,uuid'],
            'full_name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email'],
            'phone' => ['required', 'string', 'max:20'],
            'identity_number' => ['required', 'string', 'max:50'],
            'driving_license' => ['required', 'string', 'max:50'],
            'driving_license_expiry' => ['required', 'date'],
            'address' => ['nullable', 'string', 'max:500'],

            'pick_up' => ['required', 'string'],
            'drop_off' => ['required', 'string'],
            'pick_up_time' => ['required', 'date'],
            'drop_off_time' => ['required', 'date'],

            'rental_purpose' => ['required', 'string'],
            'need_driver' => ['required', 'boolean'],
            'driver_language' => ['required_if:need_driver,true'],

            'identity_image' => ['required', 'image', 'mimes:png,jpg,jpeg', 'max:5120'], // max 5MB
            'driving_license_image' => ['required', 'image', 'mimes:png,jpg,jpeg', 'max:5120'],
            'avatar' => ['required', 'image', 'mimes:png,jpg,jpeg', 'max:5120'],

            'feul_return_policy' => ['required', 'string'],
            'feul_cost_responsible' => ['required', 'string'],
            'extra_charges' => ['accepted'],
            'info_correct' => ['accepted'],
        ];
    }

    public function messages(): array
    {
        return [
            'full_name.required' => 'Full name is required.',
            'email.required' => 'Email is required.',
            'email.email' => 'Please enter a valid email address.',
            'phone.required' => 'Phone number is required.',
            'identity_number.required' => 'Identity number is required.',
            'driving_license.required' => 'Driving license number is required.',
            'driving_license_expiry.required' => 'Driving license expiry date is required.',
            'driving_license_expiry.date' => 'Please enter a valid date for license expiry.',
            'address.max' => 'Address cannot exceed 500 characters.',

            'pick_up.required' => 'Pick-up location is required.',
            'drop_off.required' => 'Drop-off location is required.',
            'pick_up_time.required' => 'Pick-up time is required.',
            'pick_up_time.date' => 'Pick-up time must be a valid date and time.',
            'drop_off_time.required' => 'Drop-off time is required.',
            'drop_off_time.date' => 'Drop-off time must be a valid date and time.',

            'rental_purpose.required' => 'Rental purpose is required.',
            'need_driver.required' => 'Please specify if you need a driver.',
            'driver_language.required_if' => 'Driver language is required when a driver is needed.',

            'identity_image.required' => 'Identity image is required.',
            'identity_image.image' => 'Identity image must be a valid image file.',
            'identity_image.mimes' => 'Identity image must be a file of type: PNG, JPG, or JPEG.',
            'identity_image.max' => 'Identity image must not be larger than 5MB.',

            'driving_license_image.required' => 'Driving license image is required.',
            'driving_license_image.image' => 'Driving license image must be a valid image file.',
            'driving_license_image.mimes' => 'Driving license image must be a file of type: PNG, JPG, or JPEG.',
            'driving_license_image.max' => 'Driving license image must not be larger than 5MB.',

            'photo.required' => 'A personal photo is required.',
            'photo.image' => 'Photo must be a valid image file.',
            'photo.mimes' => 'Photo must be a file of type: PNG, JPG, or JPEG.',
            'photo.max' => 'Photo must not be larger than 5MB.',

            'feul_return_policy.required' => 'Fuel return policy is required.',
            'feul_cost_responsible.required' => 'Please specify who is responsible for fuel cost.',

            'extra_charges.accepted' => 'You must agree to be responsible for any extra charges due to damages or extra days.',
            'info_correct.accepted' => 'You must confirm that all information provided is correct.',
        ];
    }
}

