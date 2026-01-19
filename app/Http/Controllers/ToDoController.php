<?php

namespace App\Http\Controllers;

use App\Models\TareaData;
use App\Models\TareaDataExten;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class ToDoController extends Controller
{
    public function index()
    {
        $todos = TareaData::with('exten')->get()->map(function ($todo) {
            return [
                'id' => $todo->id,
                'title' => $todo->exten?->title ?? '',
                'description' => $todo->exten?->description ?? '',
                'created_at' => $todo->created_at,
                'due_date' => $todo->due_date,
                'status' => $todo->status,
            ];
        });

        return Inertia::render('ToDo/Index', [
            'todos' => $todos,
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'due_date' => 'nullable|date',
            'status' => 'required|in:pendiente,en progreso,completada',
        ]);

        DB::transaction(function () use ($request) {
            $data = TareaData::create([
                'due_date' => $request->due_date,
                'status' => $request->status,
            ]);

            TareaDataExten::create([
                'tarea_data_id' => $data->id,
                'title' => $request->title,
                'description' => $request->description,
            ]);
        });

        return redirect()->back()->with('success', 'ToDo created successfully.');
    }

    public function update(Request $request, TareaData $todo)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'due_date' => 'nullable|date',
            'status' => 'required|in:pendiente,en progreso,completada',
        ]);

        DB::transaction(function () use ($request, $todo) {
            $todo->update([
                'due_date' => $request->due_date,
                'status' => $request->status,
            ]);

            $todo->exten()->updateOrCreate(
                ['tarea_data_id' => $todo->id],
                [
                    'title' => $request->title,
                    'description' => $request->description,
                ]
            );
        });

        return redirect()->back()->with('success', 'ToDo updated successfully.');
    }

    public function destroy(TareaData $todo)
    {
        $todo->exten()->delete();
        $todo->delete();

        return redirect()->back()->with('success', 'ToDo deleted successfully.');
    }
}