<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/dashboard', fn () => response()->json([
    'metrics' => ['completed' => 24, 'in_progress' => 7, 'members' => 5, 'productivity' => 82],
    'sprint' => ['name' => 'Website redesign', 'progress' => 68, 'remaining' => 4],
    'tasks' => [
        ['id' => 1, 'title' => 'Design onboarding flow', 'status' => 'review', 'assignee' => 'Maya'],
        ['id' => 2, 'title' => 'Ship billing webhooks', 'status' => 'in_progress', 'assignee' => 'Omid'],
    ],
]));

Route::post('/tasks', function (Request $request) {
    $task = $request->validate(['title' => ['required', 'string', 'max:120'], 'status' => ['required', 'in:todo,in_progress,review,done']]);
    return response()->json(['id' => 101, ...$task], 201);
});
