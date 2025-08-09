<?php

namespace App\Http\Controllers\Corporate;

use App\Enums\DocumentType;
use App\Http\Controllers\Controller;
use App\Http\Resources\Corporate\DocumentResource;
use App\Models\Document;
use Illuminate\Http\Request;
use Inertia\Inertia;

class GovernanceDocumentController extends Controller
{
    public function index()
    {
        $documents = Document::query()
            ->whereType(DocumentType::GOVERNANCE->value)
            ->whereStatus(true)
            ->latest()
            ->get();

        return Inertia::render('corporate/documents/index', [
            'documents' => DocumentResource::collection($documents),
        ]);
    }

}
