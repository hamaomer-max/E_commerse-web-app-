<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Spatie\MediaLibrary\MediaCollections\Models\Media;

class ProductImageController extends Controller
{
    public function index(Request $request, $id)
    {
        $product = Product::findOrFail($id);
        $images = [];

        $product->getMedia('images')->each(function ($media) use (&$images) {
            $images[] = [
                'id' => $media->id,
                'url' => $media->getUrl(),
            ];
        });

        return Inertia::render('Admin/Products/Images/Index', [
            'images' => $images,
            'product' => $product,
        ]);
    }

    public function store(Request $request, $id)
    {
        $product = Product::findOrFail($id);

        $request->validate([
            'images' => 'required|array',
            'images.*' => 'required|file|mimes:jpeg,png,jpg,gif,webp|max:2048',
        ]);

        foreach ($request->file('images', []) as $image) {
           $product->addMedia($image)->toMediaCollection('images');
        }

        return redirect()->back()->with('success', 'Images uploaded successfully.');

    }

    public function destroy(Request $request, $ImageId){
        $media = Media::findOrFail($ImageId);
        $media->delete();
        return redirect()->back()->with('success', 'Image deleted successfully.');
    }
}
