<?php

namespace App\Models;

use App\Traits\TimeScopes;
use App\Traits\Uuid;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\MorphTo;

class Transaction extends Model
{
    use Uuid, TimeScopes;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = ['uuid', 'user_id', 'paymentable_type', 'paymentable_id', 'method', 'identifier', 'amount', 'status'];

    // protected $with = ['paymentable'];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'created_at' => 'datetime',
            'amount' => 'decimal:2',
        ];
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    /**
     * Get the parent paymentable model.
     */
    public function paymentable(): MorphTo
    {
        return $this->morphTo();
    }
}
