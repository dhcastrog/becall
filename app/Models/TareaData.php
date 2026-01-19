<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasOne;

class TareaData extends Model
{
    use HasFactory;

    protected $table = 'tarea_data';

    protected $fillable = [
        'due_date',
        'status',
    ];

    protected $casts = [
        'due_date' => 'date',
        'status' => 'string',
    ];

    public function exten(): HasOne
    {
        return $this->hasOne(TareaDataExten::class, 'tarea_data_id');
    }
}