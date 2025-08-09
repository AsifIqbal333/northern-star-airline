<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Authorized\ProductRequest;
use App\Http\Resources\Authorized\CategoryResource;
use App\Http\Resources\Authorized\ProductResource;
use App\Http\Resources\Authorized\PromotionResource;
use App\Models\Attachment;
use App\Models\Category;
use App\Models\Product;
use App\Models\Promotion;
use App\Traits\FileUpload;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\DB;

class ProductController extends Controller
{
    use FileUpload;

    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $locale = app()->getLocale();

        $categories = Category::orderByRaw(
            "JSON_UNQUOTE(JSON_EXTRACT(name, '$.\"{$locale}\"')) ASC"
        )->get();
        $promotions = Promotion::orderBy('start_date')->get();
        $products = Product::with(['categories.category', 'colors', 'attachments'])
            ->latest()
            ->get();

        return Inertia::render('admin/products/index', [
            'products' => ProductResource::collection($products),
            'categories' => CategoryResource::collection($categories),
            'promotions' => PromotionResource::collection($promotions),
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('admin/products/upsert', [
            'categories' => $this->getProductCatgories(),
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(ProductRequest $request)
    {
        DB::transaction(function () use ($request) {
            // create new product
            $product = Product::create([
                'name' => $request->name,
                'excerpt' => $request->excerpt,
                'description' => $request->description,
                'measurement' => $request->measurement,
            ]);

            // create product categories
            $categories = $request->categories ?? [];
            foreach ($categories as $categoryId) {
                $product->categories()->create(['category_id' => $categoryId]);
            }

            // create product images
            if ($request->hasFile('images')) {
                $images = $request->file('images') ?? [];
                foreach ($images as $item) {
                    $product->attachments()->create($this->fileUpload($item, 'products'));
                }
            }

            // create product colors
            $colors = $request->colors ?? [];
            foreach ($colors as $color) {
                $colorData = [
                    'name' => $color['name'],
                    'price' => $color['price'],
                    'stock' => $color['stock'],
                    'sku' => $color['sku'],
                ];
                if (isset($color['id'])) {
                    $colorData['id'] = $color['id'];
                }
                $productColor = $product->colors()->create($colorData);

                // upload color image if exists
                if (isset($color['image']) && $color['image']) {
                    $productColor->attachment()->create($this->fileUpload($color['image'], 'products'));
                }
            }
        });
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Product $product)
    {
        $product->load(['categories.category', 'colors', 'attachments']);

        return Inertia::render('admin/products/upsert', [
            'product' => new ProductResource($product),
            'categories' => $this->getProductCatgories(),
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(ProductRequest $request, Product $product)
    {
        DB::transaction(function () use ($request, $product) {
            // create new product
            $product->update([
                'name' => $request->name,
                'excerpt' => $request->excerpt,
                'description' => $request->description,
                'measurement' => $request->measurement,
            ]);

            // delete existing categories
            $product->categories()->delete();

            // create product categories
            $categories = $request->categories ?? [];
            foreach ($categories as $categoryId) {
                $product->categories()->create(['category_id' => $categoryId]);
            }

            // delete old feature images that are deleted now
            $existingImagesUrls = $product->attachments->map(fn($item) => $item->file_path)->toArray();
            $currentImagesUrls = collect($request->oldImages)->map(fn($item) => str_replace(config("app.url"), "", $item))->toArray();
            $imagesToDelete = array_diff($existingImagesUrls, $currentImagesUrls);
            foreach ($imagesToDelete as $item) {
                $this->deleteFile($item);
                Attachment::where('file_path', $item)->delete();
            }

            // create new product images
            if ($request->hasFile('images')) {
                $images = $request->file('images') ?? [];
                foreach ($images as $item) {
                    $product->attachments()->create($this->fileUpload($item, 'products'));
                }
            }

            // delete old colors that are deleted now
            $existingColorIds = $product->colors()->pluck('id')->toArray();
            $currentColorIds = collect($request->colors)->pluck('id')->filter()->toArray();
            $colorsToDelete = array_diff($existingColorIds, $currentColorIds);
            foreach ($colorsToDelete as $colorId) {
                // delete color image if exists
                $color = $product->colors()->find($colorId);
                if ($color && $color->image) {
                    $this->deleteFile($color->image);
                    $color->attachment()->delete();
                }

                // delete color from product
                $product->colors()->where('id', $colorId)->delete();
            }

            // update product colors
            $colors = $request->colors ?? [];
            foreach ($colors as $color) {
                $colorData = [
                    'name' => $color['name'],
                    'price' => $color['price'],
                    'stock' => $color['stock'],
                    'sku' => $color['sku'],
                ];
                if (isset($color['id'])) {
                    $colorData['id'] = $color['id'];
                }
                $productColor = $product->colors()->updateOrCreate(['id' => $color['id']], $colorData);

                // delete color image if exists
                if (is_null($color['imageUrl']) && $productColor->image) {
                    $this->deleteFile($productColor->image);
                    $productColor->attachment()->delete();
                }

                // upload color image if exists
                if (isset($color['image'])) {
                    if ($productColor->image) {
                        $this->deleteFile($productColor->image);
                        $productColor->attachment()->delete();
                    }

                    $productColor->attachment()->create($this->fileUpload($color['image'], 'products'));
                }
            }
        });
    }

    /**
     * Update the specified resource in storage.
     */
    public function status(Product $product)
    {
        $product->update(['active' => !$product->active]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }

    private function getProductCatgories()
    {
        return Category::whereActive(true)
            ->orderBy('name')
            ->get()->map(fn($category) => [
                'value' => $category->id,
                'label' => $category->getTranslation('name', app()->getLocale()),
            ]);
        ;
    }
}
