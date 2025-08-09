<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Authorized\CarRequest;
use App\Http\Resources\Authorized\CarResource;
use App\Models\Car;
use App\Traits\FileUpload;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\DB;

class CarController extends Controller
{
    use FileUpload;

    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $cars = Car::latest()->get();

        return Inertia::render('admin/cars/index', [
            'cars' => CarResource::collection($cars),
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('admin/cars/upsert');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(CarRequest $request)
    {
        DB::transaction(function () use ($request) {
            // create new product
            $car = Car::create([
                'name' => $request->name,
                'description' => $request->description,
                'number_of_seats' => $request->number_of_seats,
                'number_of_bags' => $request->number_of_bags,
                'class_type' => $request->class_type,
                'ac' => $request->ac,
                'recommended' => $request->recommended,
                'hourly_rate' => $request->hourly_rate,
                'status' => $request->status,
            ]);

            // create car images
            if ($request->hasFile('images')) {
                $images = $request->file('images') ?? [];
                foreach ($images as $item) {
                    $car->images()->create($this->fileUpload($item, 'cars'));
                }
            }
        });
    }

    /**
     * Display the specified resource.
     */
    public function show(Car $car)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Car $car)
    {
        return Inertia::render('admin/cars/upsert', ['car' => new CarResource($car)]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(CarRequest $request, Car $car)
    {
        DB::transaction(function () use ($request, $car) {
            // create new product
            $car->update([
                'name' => $request->name,
                'description' => $request->description,
                'number_of_seats' => $request->number_of_seats,
                'number_of_bags' => $request->number_of_bags,
                'class_type' => $request->class_type,
                'ac' => $request->ac,
                'recommended' => $request->recommended,
                'hourly_rate' => $request->hourly_rate,
                'status' => $request->status,
            ]);

            // delete old car images that are deleted now
            $existingImagesUrls = $car->images->map(fn($item) => $item->file_path)->toArray();
            $currentImagesUrls = collect($request->oldImages)->map(fn($item) => str_replace(config("app.url"), "", $item))->toArray();
            $imagesToDelete = array_diff($existingImagesUrls, $currentImagesUrls);
            foreach ($imagesToDelete as $item) {
                $this->deleteFile($item);
                Attachment::where('file_path', $item)->delete();
            }

            // create new car images if any
            if ($request->hasFile('images')) {
                $images = $request->file('images') ?? [];
                foreach ($images as $item) {
                    $car->images()->create($this->fileUpload($item, 'products'));
                }
            }
        });
    }

    /**
     * Update the specified resource in storage.
     */
    public function status(Car $car)
    {
        $car->update(['active' => !$car->active]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Car $car)
    {
        return to_route('admin.cars.index');
    }
}
