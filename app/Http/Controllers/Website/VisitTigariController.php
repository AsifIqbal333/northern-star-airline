<?php

namespace App\Http\Controllers\Website;

use App\Enums\PlaceStatus;
use App\Http\Controllers\Controller;
use App\Http\Resources\Website\PlaceResource;
use App\Models\Place;
use Illuminate\Http\Request;
use Inertia\Inertia;

class VisitTigariController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $places = Place::with(['attachments', 'sections'])->whereStatus(PlaceStatus::PUBLISHED->value)->get();
        return Inertia::render('website/visit-tigari/index', ['places' => PlaceResource::collection($places)]);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $slug)
    {
        $place = Place::whereSlug($slug)->whereStatus(PlaceStatus::PUBLISHED->value)->first();
        abort_if(!$place, 404);
        abort_if($place->status !== PlaceStatus::PUBLISHED->value, 403, 'This place is not available.');

        $place->load(['attachments', 'sections']);

        return Inertia::render('website/visit-tigari/show', ['place' => new PlaceResource($place)]);
    }


}
