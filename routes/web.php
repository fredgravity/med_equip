<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\PostController;

// Route::get('/', function () {
//     return inertia('Home');
// });

// Route::inertia('/', 'Home');
Route::get('/', [PostController::class, 'index']);
Route::get('/posts/scanned/{id}', [PostController::class, 'scanned']);
Route::get('/posts/search/{id}', [PostController::class, 'search']);
Route::resource('/posts', PostController::class)->except('index');