<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\MorphMany;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Spatie\Translatable\HasTranslations;
use Spatie\Sluggable\HasSlug;
use Spatie\Sluggable\SlugOptions;
use Illuminate\Support\Facades\Storage;

class Place extends Model
{
    use HasTranslations, HasSlug;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = ['slug', 'type', 'title', 'excerpt', 'description', 'status'];

    public $translatable = ['title', 'description', 'excerpt'];

    /**
     * Get the options for generating the slug.
     */
    public function getSlugOptions(): SlugOptions
    {
        return SlugOptions::create()
            ->generateSlugsFrom(fn($model) => $model->getTranslation('title', 'en'))
            ->saveSlugsTo('slug');
    }



    /**
     * Get the route key for the model.
     *
     * @return string
     */
    // public function getRouteKeyName()
    // {
    //     return 'slug';
    // }

    public function sections(): HasMany
    {
        return $this->hasMany(PlaceSection::class);
    }

    /**
     * Get all of the place's attachment.
     */
    public function attachments(): MorphMany
    {
        return $this->morphMany(Attachment::class, 'attachmentable');
    }

    public function getThumbnailImageAttribute()
    {
        $thumbnail = $this->attachments()->first();
        return $thumbnail ? $thumbnail->file_path : '';
    }

    public function getBannerImageAttribute()
    {
        $banner = $this->attachments()->skip(1)->first();
        return $banner ? $banner->file_path : '';
    }
}
