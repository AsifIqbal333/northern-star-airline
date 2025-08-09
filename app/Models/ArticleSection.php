<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\MorphOne;
use Spatie\Translatable\HasTranslations;

class ArticleSection extends Model
{
    use HasTranslations;

    protected $fillable = ['article_id', 'heading', 'content'];

    public $translatable = ['heading', 'content'];

    protected $with = ['attachment'];

    public function article(): BelongsTo
    {
        return $this->belongsTo(Article::class);
    }

    /**
     * Get section's attachment.
     */
    public function attachment(): MorphOne
    {
        return $this->morphOne(Attachment::class, 'attachmentable');
    }

    public function getImageAttribute()
    {
        $image = $this->attachment()->first();
        return $image ? $image->file_path : '';
    }
}
