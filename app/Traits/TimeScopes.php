<?php

namespace App\Traits;

trait TimeScopes
{
    public function scopeDaily($query)
    {
        return $query->whereBetween('created_at', [
            now()->startOfDay(),
            now()->endOfDay()
        ]);
    }

    public function scopeWeekly($query)
    {
        return $query->whereBetween('created_at', [
            now()->startOfWeek(),
            now()->endOfWeek()
        ]);
    }

    public function scopeMonthly($query)
    {
        return $query->whereBetween('created_at', [
            now()->startOfMonth(),
            now()->endOfMonth()
        ]);
    }
}
