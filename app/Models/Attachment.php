<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\MorphTo;

class Attachment extends Model
{
    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = ['attachmentable_type', 'attachmentable_id', 'filename', 'original_name', 'file_path', 'file_type', 'mime_type', 'file_size'];

    /**
     * Get the parent attachmentable model.
     */
    public function attachmentable(): MorphTo
    {
        return $this->morphTo();
    }
}
