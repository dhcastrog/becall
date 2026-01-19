<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class TareaDataExten extends Model
{
    use HasFactory;

    protected $table = 'tarea_dataexten';

    protected $fillable = [
        'tarea_data_id',
        'title',
        'description',
    ];

    public function data(): BelongsTo
    {
        return $this->belongsTo(TareaData::class, 'tarea_data_id');
    }
}