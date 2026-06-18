<?php

namespace App\Http\Controllers;

use App\Http\Resources\ProductListResource;
use App\Http\Resources\ProductResource;
use App\Models\Brand;
use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;

class HomeController extends Controller
{
    public function index(Request $request){
        $bestSeller = ProductListResource::collection(Product::query()->limit(4)->orderBy('sales', 'desc')->get())->resolve();
        $specialOffer = ProductListResource::collection(Product::query()->limit(4)->orderBy('is_special_offer', 'desc')->get())->resolve();
        $brands = Brand::query()->select('id', 'name', 'slug', 'image')->get()->map(function ($brand) {
            $brand->image = asset('storage/' . $brand->image);
            return $brand;
        });
        return Inertia::render('Ecommerce/Home', [
            'title' => 'Welcome to our store',
            'description' => 'Explore our wide range of product enjoy offers',
            'bestSeller' => $bestSeller,
            'specialOffer' => $specialOffer,
            'brands' => $brands
        ]);
    }

    public function productDetail(Request $request, $slug)
    {
        $product = Product::where('slug', $slug)->firstOrFail();
        $productResource = new ProductResource($product);
        $relatedProducts = ProductListResource::collection(
            Product::where('category_id', $product->category_id)
                ->where('id', '!=', $product->id)
                ->limit(4)
                ->get()
        );
        return Inertia::render('Ecommerce/ProductDetail', [
            'product' => $productResource->resolve(),
            'variationOptions' => request('options', []),
            'relatedProducts' => $relatedProducts->resolve(),
        ]);
    }
}
