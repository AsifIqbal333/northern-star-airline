<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Authorized\PromotionRequest;
use App\Http\Resources\Authorized\PromotionResource;
use App\Models\Promotion;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PromotionController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        //
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('admin/products/upsert-promotion');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(PromotionRequest $request)
    {
        Promotion::create([
            'type' => $request->type,
            'name' => $request->name,
            'description' => $request->description,
            'start_date' => $request->startDate,
            'end_date' => $request->endDate,
            'value' => $request->value,
        ]);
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
    public function edit(Promotion $promotion)
    {
        return Inertia::render('admin/products/upsert-promotion', ['promotion' => new PromotionResource($promotion)]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Promotion $promotion)
    {
        $promotion->update([
            'type' => $request->type,
            'name' => $request->name,
            'description' => $request->description,
            'start_date' => $request->startDate,
            'end_date' => $request->endDate,
            'value' => $request->value,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function status(Promotion $promotion)
    {
        $promotion->update(['active' => !$promotion->active]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Promotion $promotion)
    {
        try {
            $promotion->delete();
        } catch (\Exception $e) {
            return back()->with('error', 'This promotion cannot be deleted because it is associated with products.');
        }
    }
}
