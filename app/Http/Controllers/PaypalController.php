<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use PayPalCheckoutSdk\Core\PayPalHttpClient;
use PayPalCheckoutSdk\Core\SandboxEnvironment;
use PayPalCheckoutSdk\Core\ProductionEnvironment;
use PayPalCheckoutSdk\Orders\OrdersCreateRequest;
use PayPalCheckoutSdk\Orders\OrdersCaptureRequest;
use PayPalCheckoutSdk\Orders\OrdersGetRequest;
use Illuminate\Support\Facades\Log;

class PaypalController extends Controller
{
    private PayPalHttpClient $client;

    public function __construct()
    {
        $environment = config('app.env') === 'production'
            ? new ProductionEnvironment(
                config('services.paypal.client_id'),
                config('services.paypal.client_secret')
            )
            : new SandboxEnvironment(
                config('services.paypal.client_id'),
                config('services.paypal.client_secret')
            );

        $this->client = new PayPalHttpClient($environment);
    }

    /**
     * Create PayPal order
     */
    public function createOrder(Request $request): JsonResponse
    {
        try {
            $validated = $request->validate([
                'amount' => 'required|numeric|min:0.01|max:10000',
                'currency' => 'required|string|in:USD,EUR,GBP,CAD,AUD',
            ]);

            $orderRequest = new OrdersCreateRequest();
            $orderRequest->prefer('return=representation');
            $orderRequest->body = [
                'intent' => 'CAPTURE',
                'purchase_units' => [
                    [
                        'reference_id' => 'default',
                        'amount' => [
                            'currency_code' => $validated['currency'],
                            'value' => number_format($validated['amount'], 2, '.', '')
                        ],
                        'description' => 'Payment for order #' . uniqid(),
                    ]
                ],
                'application_context' => [
                    'brand_name' => config('app.name'),
                    'locale' => 'en-US',
                    'landing_page' => 'BILLING',
                    'shipping_preference' => 'NO_SHIPPING',
                    'user_action' => 'PAY_NOW',
                    'return_url' => route('paypal.success'),
                    'cancel_url' => route('paypal.cancel'),
                ]
            ];

            $response = $this->client->execute($orderRequest);

            Log::info('PayPal order created', [
                'order_id' => $response->result->id,
                'status' => $response->result->status,
                'amount' => $validated['amount'],
                'currency' => $validated['currency']
            ]);

            return response()->json([
                'success' => true,
                'id' => $response->result->id,
                'status' => $response->result->status,
                'links' => $response->result->links ?? [],
            ]);

        } catch (\Illuminate\Validation\ValidationException $e) {
            return response()->json([
                'success' => false,
                'error' => 'Validation failed',
                'details' => $e->errors()
            ], 422);
        } catch (\Exception $e) {
            Log::error('PayPal order creation failed', [
                'error' => $e->getMessage(),
                'trace' => $e->getTraceAsString()
            ]);

            return response()->json([
                'success' => false,
                'error' => 'Failed to create PayPal order',
                'message' => config('app.debug') ? $e->getMessage() : 'An error occurred'
            ], 500);
        }
    }

    /**
     * Capture PayPal order
     */
    public function captureOrder(Request $request): JsonResponse
    {
        try {
            $validated = $request->validate([
                'orderID' => 'required|string|max:255',
            ]);

            // First, get the order details to verify it exists
            $getRequest = new OrdersGetRequest($validated['orderID']);
            $getResponse = $this->client->execute($getRequest);

            if ($getResponse->result->status !== 'APPROVED') {
                return response()->json([
                    'success' => false,
                    'error' => 'Order is not approved for capture',
                    'status' => $getResponse->result->status
                ], 400);
            }

            // Capture the order
            $captureRequest = new OrdersCaptureRequest($validated['orderID']);
            $captureRequest->prefer('return=representation');

            $response = $this->client->execute($captureRequest);

            Log::info('PayPal order captured', [
                'order_id' => $validated['orderID'],
                'capture_id' => $response->result->purchase_units[0]->payments->captures[0]->id ?? null,
                'status' => $response->result->status,
                'amount' => $response->result->purchase_units[0]->payments->captures[0]->amount ?? null
            ]);

            return response()->json([
                'success' => true,
                'id' => $response->result->id,
                'status' => $response->result->status,
                'purchase_units' => $response->result->purchase_units,
                'payer' => $response->result->payer ?? null,
                'create_time' => $response->result->create_time ?? null,
                'update_time' => $response->result->update_time ?? null,
            ]);

        } catch (\Illuminate\Validation\ValidationException $e) {
            return response()->json([
                'success' => false,
                'error' => 'Validation failed',
                'details' => $e->errors()
            ], 422);
        } catch (\Exception $e) {
            Log::error('PayPal order capture failed', [
                'order_id' => $validated['orderID'] ?? 'unknown',
                'error' => $e->getMessage(),
                'trace' => $e->getTraceAsString()
            ]);

            return response()->json([
                'success' => false,
                'error' => 'Failed to capture PayPal payment',
                'message' => config('app.debug') ? $e->getMessage() : 'An error occurred'
            ], 500);
        }
    }

    /**
     * Get order details
     */
    public function getOrder(Request $request): JsonResponse
    {
        try {
            $validated = $request->validate([
                'orderID' => 'required|string|max:255',
            ]);

            $getRequest = new OrdersGetRequest($validated['orderID']);
            $response = $this->client->execute($getRequest);

            return response()->json([
                'success' => true,
                'order' => $response->result,
            ]);

        } catch (\Exception $e) {
            Log::error('PayPal get order failed', [
                'order_id' => $validated['orderID'] ?? 'unknown',
                'error' => $e->getMessage()
            ]);

            return response()->json([
                'success' => false,
                'error' => 'Failed to get PayPal order',
                'message' => config('app.debug') ? $e->getMessage() : 'An error occurred'
            ], 500);
        }
    }

    /**
     * Handle successful PayPal payment
     */
    public function success(Request $request)
    {
        dd('Payment successful!');
    }

    /**
     * Handle PayPal payment cancellation
     */
    public function cancel(Request $request)
    {
        dd('Payment cancel!');
    }


}

