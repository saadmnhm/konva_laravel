<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class BulletinElement extends Model
{
    protected $fillable = [
        'bulletin_id',
        'type',
        'properties',
        'content',
        'src',
        'z_index',
    ];

    protected $casts = [
        'properties' => 'array',
        'z_index' => 'integer',
    ];

    public function bulletin(): BelongsTo
    {
        return $this->belongsTo(Bulletin::class);
    }
}
