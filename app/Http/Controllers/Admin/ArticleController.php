<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Authorized\ArticleRequest;
use App\Http\Resources\Authorized\ArticleResource;
use App\Models\Article;
use App\Models\ArticleSection;
use App\Models\Attachment;
use App\Traits\FileUpload;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class ArticleController extends Controller
{
    use FileUpload;

    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $articles = Article::with(['attachments', 'sections'])->latest()->get();
        return Inertia::render('admin/articles/index', ['articles' => ArticleResource::collection($articles)]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('admin/articles/upsert');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(ArticleRequest $request)
    {
        DB::transaction(function () use ($request) {
            // create new article
            $article = Article::create([
                'type' => $request->type,
                'title' => $request->title,
                'excerpt' => $request->excerpt,
                'description' => $request->description,
                'roi' => $request->roi,
                'status' => true,
            ]);

            // store article banner image
            if ($request->file('thumbnail')) {
                $article->attachments()->create($this->fileUpload($request->file('thumbnail'), 'articles'));
            }


            // store articles feature images
            if ($request->hasFile('featureImages')) {
                // $featureImages = $request->file('featureImages') ?? [];
                foreach ($request->file('featureImages') as $item) {
                    $article->attachments()->create($this->fileUpload($item, 'articles'));
                }
            }

            // create article sections
            foreach ($request->sections as $section) {
                $articleSection = $article->sections()->create([
                    // 'article_id' => $article->id,
                    'heading' => isset($section['heading']) ? $section['heading'] : null,
                    'content' => $section['content'],
                ]);

                // upload image if exist
                if (isset($section['image'])) {
                    $articleSection->attachment()->create($this->fileUpload($section['image'], 'articles'));
                }
            }
        });
    }

    /**
     * Display the specified resource.
     */
    public function show(Article $article)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Article $article)
    {
        $article->load(['attachments', 'sections']);

        return Inertia::render('admin/articles/upsert', ['article' => new ArticleResource($article)]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Article $article, Request $request)
    {
        DB::transaction(function () use ($request, $article) {
            // update article
            $article->update([
                'type' => $request->type,
                'title' => $request->title,
                'description' => $request->description,
                'excerpt' => $request->excerpt,
                'roi' => $request->roi,
            ]);

            // handle thumbnail image upload
            if ($request->hasFile('thumbnail')) {
                // delete old image
                if ($article->thumbnail_image) {
                    $this->deleteFile($article->thumbnail_image);
                }
                $article->attachments()->updateOrCreate(['file_path' => $article->thumbnail_image], $this->fileUpload($request->file('thumbnail'), 'articles'));
            }

            // delete old feature images that are deleted now
            $existingImagesUrls = $article->attachments->slice(1)->values()->map(fn($item) => $item->file_path)->toArray();
            $currentImagesUrls = collect($request->oldFeatureImages)->map(fn($item) => str_replace(config("app.url"), "", $item))->toArray();
            $imagesToDelete = array_diff($existingImagesUrls, $currentImagesUrls);
            foreach ($imagesToDelete as $item) {
                $this->deleteFile($item);
                Attachment::where('file_path', $item)->delete();
            }

            // handle articles feature images
            if ($request->hasFile('featureImages')) {
                foreach ($request->file('featureImages') as $item) {
                    $article->attachments()->create($this->fileUpload($item, 'articles'));
                }
            }

            // delete article sections that are deleted now
            // get existing sections ids and current sections ids
            // to find out which sections need to be deleted
            $existingSectionsIds = $article->sections()->pluck('id')->toArray();
            $currentSectionsIds = collect($request->sections)->map(fn($item) => $item['id'])->toArray();
            $sectionsToDelete = array_diff($existingSectionsIds, $currentSectionsIds);

            // delete sections
            foreach ($sectionsToDelete as $id) {
                $sectionItem = ArticleSection::with(['attachment'])->find($id);
                if ($sectionItem) {
                    if ($sectionItem->image) {
                        $this->deleteFile($sectionItem->image);
                    }
                    $sectionItem->delete();
                }
            }

            // update or create new sections
            foreach ($request->sections as $section) {
                $articleSection = $article->sections()->updateOrCreate(['id' => $section['id']], [
                    // 'article_id' => $article->id,
                    'heading' => isset($section['heading']) ? $section['heading'] : null,
                    'content' => $section['content'],
                ]);

                // section image has been deleted
                if (is_null($section['imageUrl']) && $articleSection->image) {
                    $this->deleteFile($articleSection->image);
                    // ->where('file_path', $articleSection->image)
                    $articleSection->attachment()->delete();
                }

                // upload image if exist
                if (isset($section['image'])) {
                    if ($articleSection->image) {
                        $this->deleteFile($articleSection->image);
                    }

                    $articleSection->attachment()->updateOrCreate([
                        'file_path' => $articleSection->image,
                    ], $this->fileUpload($section['image'], 'articles'));
                }
            }
        });
    }

    /**
     * Update the specified resource in storage.
     */
    public function status(Article $article)
    {
        $article->update(['status' => !$article->status]);

        return redirect()->route('admin.articles.index');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Article $article)
    {
        $article->load(['attachments', 'sections']);

        // delete attachements
        foreach ($article->attachments as $item) {
            $this->deleteFile($item->file_path);
            $item->delete();
        }

        // delete sections
        foreach ($article->sections as $section) {
            if ($section->image) {
                $this->deleteFile($section->image);
                $section->attachment()->delete();
            }
            $section->delete();
        }

        // delete
        $article->delete();
    }
}
