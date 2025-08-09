<?php

namespace App\Http\Controllers\Website;

use App\Http\Controllers\Controller;
use App\Http\Resources\ProductResource;
use App\Models\Product;
use Inertia\Inertia;

class ShoppingController extends Controller
{
    public function __invoke()
    {
        $products = Product::query()
            ->with(['categories.category', 'colors.product', 'attachments'])
            ->whereActive(true)
            ->get();

        return Inertia::render('website/shop-tigari/index', [
            'products' => ProductResource::collection($products),
        ]);
    }
}
