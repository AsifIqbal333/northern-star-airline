<?php

namespace App\Http\Controllers\Admin;

use App\Enums\PlaceStatus;
use App\Http\Controllers\Controller;
use App\Http\Requests\Authorized\PlaceRequest;
use App\Http\Resources\Authorized\PlaceResource;
use App\Models\Attachment;
use App\Models\Place;
use App\Models\PlaceSection;
use App\Traits\FileUpload;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class PlaceController extends Controller
{
    use FileUpload;

    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $places = Place::with(['attachments', 'sections'])->latest()->get();
        return Inertia::render('admin/places/index', ['places' => PlaceResource::collection($places)]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('admin/places/upsert');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(PlaceRequest $request)
    {
        DB::transaction(function () use ($request) {
            // create new place
            $place = Place::create([
                'type' => $request->type,
                'title' => $request->title,
                'excerpt' => $request->excerpt,
                'description' => $request->description,
                'status' => PlaceStatus::PUBLISHED->value,
            ]);

            // store place banner image
            $place->attachments()->create($this->fileUpload($request->file('thumbnail'), 'places'));

            // store place banner image
            $place->attachments()->create($this->fileUpload($request->file('bannerImage'), 'places'));

            // store places feature images
            if ($request->hasFile('featureImages')) {
                // $featureImages = $request->file('featureImages') ?? [];
                foreach ($request->file('featureImages') as $item) {
                    $place->attachments()->create($this->fileUpload($item, 'places'));
                }
            }

            // create place sections
            foreach ($request->sections as $section) {
                $placeSection = PlaceSection::create([
                    'place_id' => $place->id,
                    'heading' => isset($section['heading']) ? $section['heading'] : null,
                    'content' => $section['content'],
                ]);
                // $placeSection = new PlaceSection();
                // $placeSection->place_id = $place->id;
                // $placeSection->heading = $section['heading'];
                // $placeSection->content = $section['content'];
                // $placeSection->save();

                // upload image if exist
                if (isset($section['image'])) {
                    $placeSection->attachment()->create($this->fileUpload($section['image'], 'places'));
                }
            }
        });
    }

    /**
     * Display the specified resource.
     */
    public function show(Place $place)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Place $place)
    {
        $place->load(['attachments', 'sections']);

        return Inertia::render('admin/places/upsert', ['place' => new PlaceResource($place)]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(PlaceRequest $request, Place $place)
    {
        DB::transaction(function () use ($request, $place) {
            // update place
            $place->update([
                'type' => $request->type,
                'title' => $request->title,
                'description' => $request->description,
                'excerpt' => $request->excerpt,
            ]);

            // handle thumbnail image upload
            if ($request->hasFile('thumbnail')) {
                // delete old image
                if ($place->thumbnail_image) {
                    $this->deleteFile($place->thumbnail_image);
                }
                $place->attachments()->where('file_path', $place->thumbnail_image)->update($this->fileUpload($request->file('thumbnail'), 'places'));
            }

            // handle hero image upload
            if ($request->hasFile('bannerImage')) {
                // delete old image
                if ($place->banner_image) {
                    $this->deleteFile($place->banner_image);
                }

                $place->attachments()->where('file_path', $place->banner_image)->update($this->fileUpload($request->file('bannerImage'), 'places'));
            }

            // delete old feature images that are deleted now
            $existingImagesUrls = $place->attachments->slice(2)->values()->map(fn($item) => $item->file_path)->toArray();
            $currentImagesUrls = collect($request->oldFeatureImages)->map(fn($item) => str_replace(config("app.url"), "", $item))->toArray();
            $imagesToDelete = array_diff($existingImagesUrls, $currentImagesUrls);
            foreach ($imagesToDelete as $item) {
                $this->deleteFile($item);
                Attachment::where('file_path', $item)->delete();
            }

            // handle places feature images
            if ($request->hasFile('featureImages')) {
                foreach ($request->file('featureImages') as $item) {
                    $place->attachments()->create($this->fileUpload($item, 'places'));
                }
            }

            // delete place sections that are deleted now
            // get existing sections ids and current sections ids
            // to find out which sections need to be deleted
            $existingSectionsIds = $place->sections()->pluck('id')->toArray();
            $currentSectionsIds = collect($request->sections)->map(fn($item) => $item['id'])->toArray();
            $sectionsToDelete = array_diff($existingSectionsIds, $currentSectionsIds);

            // delete sections
            foreach ($sectionsToDelete as $id) {
                $sectionItem = PlaceSection::with(['attachment'])->find($id);
                if ($sectionItem) {
                    if ($sectionItem->image) {
                        $this->deleteFile($sectionItem->image);
                    }
                    $sectionItem->delete();
                }
            }

            // update or create new sections
            foreach ($request->sections as $section) {
                $placeSection = PlaceSection::updateOrCreate(['id' => $section['id']], [
                    'place_id' => $place->id,
                    'heading' => isset($section['heading']) ? $section['heading'] : null,
                    'content' => $section['content'],
                ]);

                // section image has been deleted
                if (is_null($section['imageUrl']) && $placeSection->image) {
                    $this->deleteFile($placeSection->image);
                    // ->where('file_path', $placeSection->image)
                    $placeSection->attachment()->delete();
                }

                // upload image if exist
                if (isset($section['image'])) {
                    if ($placeSection->image) {
                        $this->deleteFile($placeSection->image);
                    }

                    $placeSection->attachment()->updateOrCreate([
                        'file_path' => $placeSection->image,
                    ], $this->fileUpload($section['image'], 'places'));
                }
            }
        });
    }

    /**
     * Update the specified resource in storage.
     */
    public function status(Place $place)
    {
        $status = $place->status === PlaceStatus::DRAFT->value ? PlaceStatus::PUBLISHED->value : PlaceStatus::DRAFT->value;
        $place->update(['status' => $status]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Place $place)
    {
        //
    }
}
