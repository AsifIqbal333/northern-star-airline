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

class NewsEventController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $topStories = Document::query()
            ->whereType(DocumentType::TOPSTORIES->value)
            ->whereStatus(true)
            ->latest()
            ->get();

        $news = Article::with(['attachments'])->whereType(ArticleType::NEWS->value)->whereStatus(true)->get();
        $gatherings = Article::with(['attachments'])->whereType(ArticleType::EVENT->value)->whereStatus(true)->get();

        return Inertia::render('corporate/news-events/index', [
            'topStories' => DocumentResource::collection($topStories),
            'news' => ArticleResource::collection($news),
            'gatherings' => ArticleResource::collection($gatherings),
        ]);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $item = Article::with(['attachments', 'sections'])->whereSlug($id)->firstOrFail();

        return Inertia::render('corporate/news-events/show', [
            'item' => new ArticleResource($item),
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function showCorporate(string $id)
    {
        $item = Article::with(['attachments', 'sections'])->whereSlug($id)->firstOrFail();

        return Inertia::render('corporate/news-events/show-corporate', [
            'item' => new ArticleResource($item),
        ]);
    }


}
