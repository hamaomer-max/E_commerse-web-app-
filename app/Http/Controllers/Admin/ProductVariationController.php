<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\ProductVariationTypeRequest;
use App\Http\Requests\VariationStoreUpdateRequest;
use App\Models\Product;
use App\Services\ProductService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ProductVariationController extends Controller
{
    protected $productService; 

    public function __construct(ProductService $productService)
    {
        $this->productService = $productService;

    }

    public function index(Request $request, $product)
    {
        $product = Product::findOrFail($product);
        $variations = $product->variations()->get()->toArray();
        $variations = $this->productService->mergeCartesianWithExisting($product->variationTypes, $variations, $product);
        return Inertia::render('Admin/Products/Variations/Index', [
            'product' => $product,
            'variationsLists' => $variations,
        ]);
    }


    public function update(VariationStoreUpdateRequest $request, Product $product)
    {
        $data =  $this->productService->mutateFromDataBeforeSave($request->all(), $product);

        $updatedProduct = $this->productService->handleRecordUpdate($product,$data);
        return redirect()->back()->with('success', 'Product variations updated successfully.');
    }
}
