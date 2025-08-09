<?php

namespace App\Models;

use App\Enums\PromotionType;
use Illuminate\Database\Eloquent\Model;
use Spatie\Translatable\HasTranslations;

class Promotion extends Model
{
    use HasTranslations;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = ['type', 'name', 'description', 'start_date', 'end_date', 'value', 'active'];

    public $translatable = ['name', 'description'];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'start_date' => 'datetime',
            'end_date' => 'datetime',
            'value' => 'float',
            'active' => 'boolean',
        ];
    }

    public function getFormattedCouponAttribute(): string
    {
        if ($this->type === PromotionType::AMOUNT->value) {
            return "{$this->name} (\${$this->value} off)";
        }

        return "{$this->name} ({$this->value}% off)";

        // return $this->name;
    }

    public function getFormattedDiscountAttribute(): string
    {
        if ($this->type === PromotionType::AMOUNT->value) {
            return "(\${$this->value} off)";
        }

        return "({$this->value}% off)";

        // if ($this->type === PromotionType::PERCENTAGE->value) {
        //     return "({$this->value}% off)";
        // }

        // return $this->value;
    }
}
