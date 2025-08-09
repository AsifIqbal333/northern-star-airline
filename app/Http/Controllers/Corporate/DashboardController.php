<?php

namespace App\Http\Controllers\Corporate;

use App\Enums\ArticleType;
use App\Enums\DocumentType;
use App\Http\Controllers\Controller;
use App\Http\Resources\Corporate\ArticleResource;
use App\Http\Resources\Corporate\DocumentResource;
use App\Models\Article;
use App\Models\Document;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DashboardController extends Controller
{
    /**
     * Handle the incoming request.
     */
    public function __invoke(Request $request)
    {
        $governanceDocuments = Document::query()
            ->whereType(DocumentType::GOVERNANCE->value)
            ->whereStatus(true)
            ->latest()
            ->take(4)
            ->get();

        $communications = Article::with(['attachments'])->whereType(ArticleType::COMMUNICATIONS->value)->whereStatus(true)->get();

        return Inertia::render('corporate/dashboard', [
            'documents' => DocumentResource::collection($governanceDocuments),
            'communications' => ArticleResource::collection($communications),
        ]);
    }
}
