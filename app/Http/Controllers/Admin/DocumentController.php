<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Authorized\DocumentRequest;
use App\Http\Resources\Authorized\DocumentResource;
use App\Models\Document;
use App\Traits\FileUpload;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\DB;

class DocumentController extends Controller
{
    use FileUpload;

    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $documents = Document::latest()->get();
        return Inertia::render('admin/documents/index', ['documents' => DocumentResource::collection($documents)]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('admin/documents/upsert');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(DocumentRequest $request)
    {
        DB::transaction(function () use ($request) {
            // create new documents
            $document = Document::create([
                'type' => $request->type,
                'title' => $request->title,
                'description' => $request->description,
            ]);

            // store documents banner image
            $document->attachment()->create($this->fileUpload($request->file('document'), 'documents'));

        });
    }

    /**
     * Display the specified resource.
     */
    public function show(Document $document)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Document $document)
    {

        return Inertia::render('admin/documents/upsert', ['document' => new DocumentResource($document)]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(DocumentRequest $request, Document $document)
    {
        DB::transaction(function () use ($request, $document) {
            // update document
            $document->update([
                'type' => $request->type,
                'title' => $request->title,
                'description' => $request->description,
            ]);

            // handle thumbnail image upload
            if ($request->hasFile('document')) {
                // delete old image
                if ($document->file) {
                    $this->deleteFile($document->file);
                }
                $document->attachments()->updateOrCreate(['file_path' => $document->file], $this->fileUpload($request->file('document'), 'documents'));
            }
        });
    }

    /**
     * Update the specified resource in storage.
     */
    public function status(Document $document)
    {
        $document->update(['status' => !$document->status]);

        return back();
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Document $document)
    {
        $this->deleteFile($document->file);

        $document->delete();
    }
}
