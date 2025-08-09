<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\MorphOne;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Spatie\Translatable\HasTranslations;
use Illuminate\Support\Facades\Storage;

class PlaceSection extends Model
{
    use HasTranslations;

    protected $fillable = ['place_id', 'heading', 'content'];

    public $translatable = ['heading', 'content'];

    public function place(): BelongsTo
    {
        return $this->belongsTo(Place::class);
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
