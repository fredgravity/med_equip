<?php

namespace App\Http\Controllers;

use App\Models\Post;
use App\Http\Requests\StorePostRequest;
use App\Http\Requests\UpdatePostRequest;
use Illuminate\Http\Request;

class PostController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        // sleep(3);
        $posts = Post::latest()->paginate(10);
        return inertia('Home', ['posts' => $posts]);
    }

    public function scanned(Request $request,  $id)
    {
        // dd($id);
        
        return inertia('Scanned', ['device_id' => $id]);
    }

    public function search(Request $request,  $id)
    {
        // dd($id);
        $search = Post::where('device_id', 'LIKE', "%{$id}%")->latest()->paginate(10);
        // dd($search);
        
        return inertia('Home', ['posts' => $search]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $fields = $request->validate([
            'name' => ['required'],
            'device_id' => ['required'],
            'details' => ['required'],
            'save_code' => ['required', 'numeric:strict'],
        ]);

        try {
            if ($fields['save_code'] == '050105') {
                Post::create($fields);
            }else{
                return redirect('/')->with('error', 'The device code is wrong. Not added successfully!');
            }

        }catch(\Exception $e){
            return redirect('/')->with('message', 'The device was added successfully!');
        }
        
        return redirect('/')->with('message', 'The device was added successfully!');
    }

    /**
     * Display the specified resource.
     */
    public function show(Post $post)
    {
        // dd($post);
        return inertia('ScannedShow', ['details'=> $post]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Post $post)
    {
        // 
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdatePostRequest $request, Post $post)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Post $post)
    {
        //
    }
}
