<?php

namespace App\Http\Controllers\Corporate;

use App\Http\Controllers\Controller;
use App\Http\Resources\Corporate\ArticleResource;
use App\Models\Article;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CommunicationController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function __invoke(string $slug)
    {
        $comunication = Article::with(['attachments', 'sections'])->whereSlug($slug)->firstOrFail();

        return Inertia::render('corporate/communications/show', [
            'item' => new ArticleResource($comunication),
        ]);
    }
}
