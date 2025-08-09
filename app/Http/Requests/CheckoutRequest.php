<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class CheckoutRequest extends FormRequest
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
            'promotions' => ['nullable', 'array'],
            'carts' => ['required', 'array'],
            'carts*.id' => ['required', 'numeric', 'exists:carts,id'],
            'carts*.price' => ['required', 'numeric'],
            'total' => ['required', 'numeric'],
            'firstName' => ['required', 'string', 'max:255'],
            'lastName' => ['required', 'string', 'max:255'],
            'phone' => ['required', 'string', 'max:20'],
            'email' => ['required', 'email', 'max:255'],

            // Shipping Address
            'shippingStreetAddress' => ['required', 'string'],
            'shippingCountry' => ['required', 'string'],
            'shippingCity' => ['required', 'string'],
            'shippingState' => ['required', 'string'],
            'shippingZipCode' => ['required', 'string'],

            // Billing Address (conditionally required)
            'useDifferentBillingAddress' => ['required', 'boolean'],
            'billingStreetAddress' => [$this->useDifferentBillingAddress === true ? 'string' : 'nullable'],
            'billingCountry' => [$this->useDifferentBillingAddress === true ? 'string' : 'nullable'],
            'billingCity' => [$this->useDifferentBillingAddress === true ? 'string' : 'nullable'],
            'billingState' => [$this->useDifferentBillingAddress === true ? 'string' : 'nullable'],
            'billingZipCode' => [$this->useDifferentBillingAddress === true ? 'string' : 'nullable'],

            // Shipping & Payment
            'shippingMethod' => ['required', 'string'],
            'paymentMethod' => ['required', 'in:credit-card,paypal,cash-on-delivery'],
            'cardholderName' => [$this->paymentMethod === "credit-card" ? 'required' : 'nullable', 'string', 'max:255'],
            'paymentIdentifier' => ['nullable', 'string', 'max:255'],
        ];
    }

    public function messages(): array
    {
        return [
            'billingStreetAddress.required_if' => 'The billing street address is required when using a different billing address.',
        ];
    }

    public function prepareForValidation(): void
    {
        $this->merge([
            'useDifferentBillingAddress' => filter_var($this->input('useDifferentBillingAddress'), FILTER_VALIDATE_BOOLEAN),
        ]);
    }
}
