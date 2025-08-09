<?php

namespace App\Http\Controllers\Website;

use App\Enums\PromotionType;
use App\Http\Controllers\Controller;
use App\Http\Resources\ProductResource;
use App\Http\Resources\PromotionResource;
use App\Models\Category;
use App\Models\Product;
use App\Models\Promotion;
use App\Services\PromotionService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ProductController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $locale = app()->getLocale();
        $products = Product::query()
            ->with(['categories.category', 'colors', 'attachments'])
            ->whereActive(true)
            ->get();
        $categories = Category::query()
            ->whereActive(true)
            ->orderByRaw(
                "JSON_UNQUOTE(JSON_EXTRACT(name, '$.\"{$locale}\"')) ASC"
            )
            ->get()->map(fn($category) => $category->name);

        return Inertia::render('website/shop-tigari/products', [
            'products' => ProductResource::collection($products),
            'categories' => $categories
        ]);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $product, PromotionService $promotionService)
    {
        $product = Product::query()
            ->with(['categories.category', 'colors', 'attachments'])
            ->where('slug', $product)
            ->whereActive(true)
            ->firstOrFail();
        $promotionOffer = $promotionService->getActivePromotion();

        return Inertia::render('website/shop-tigari/show', [
            'product' => new ProductResource($product),
            'offer' => $promotionOffer ? new PromotionResource($promotionOffer) : null,
        ]);
    }

}
