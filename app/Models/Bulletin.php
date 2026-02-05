<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Bulletin extends Model
{
    protected $fillable = [
        'title',
        'description',
        'width',
        'height',
        'background_color',
        'background_image',
        'canvas_data',
        'thumbnail',
        'user_id',
        'is_template',
    ];

    protected $casts = [
        'canvas_data' => 'array',
        'width' => 'integer',
        'height' => 'integer',
    ];

    public function elements(): HasMany
    {
        return $this->hasMany(BulletinElement::class);
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
