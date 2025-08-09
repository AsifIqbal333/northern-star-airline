<?php

namespace App\Http\Controllers\Corporate;

use App\Enums\ArticleType;
use App\Http\Controllers\Controller;
use App\Http\Resources\Corporate\ArticleResource;
use App\Models\Article;
use Illuminate\Http\Request;
use Inertia\Inertia;

class InvestorRelationController extends Controller
{
    /**
     * Handle the incoming request.
     */
    public function __invoke(Request $request)
    {
        $communications = Article::with(['attachments'])->whereType(ArticleType::COMMUNICATIONS->value)->whereStatus(true)->get();
        $investments = Article::with(['attachments'])->whereType(ArticleType::INVESTMENT->value)->whereStatus(true)->get();

        return Inertia::render('corporate/investor-relations/index', [
            'investments' => ArticleResource::collection($investments),
            'communications' => ArticleResource::collection($communications),
        ]);
    }
}
