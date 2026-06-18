<?php

namespace App\Http\Controllers\Admin;

use App\Helpers\ImageUploader;
use App\Http\Controllers\Controller;
use App\Http\Requests\CategoryStoreUpdateRequest;
use App\Models\category;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class CategoryController extends Controller
{
    public function index(Request $request): Response
    {
        $perPage = $request->input('perPage', 10);
        $search = $request->input('search', '');
        $sort = $request->input('sort', 'id');
        $direction = $request->input('direction', 'asc');

        $categories = category::select('id', 'name', 'slug', 'image', 'parent_id', 'created_at')
            ->when($search, function ($query, $search) {
                $query->where('name', 'like', '%' . $search . '%');
            })
            ->orderBy($sort, $direction)
            ->paginate($perPage)
            ->withQueryString();

        $categories->getCollection()->transform(function ($category) {
            $category->image = asset('storage/' . $category->image);
            if($category->parent_id){
                $category->parent_name = $category->parent->name;
            }
            return $category;
        });

        return Inertia::render('Admin/Categoris/Index', [
            'categories' => $categories,
            'filters' => [
                'search' => $search,
                'perPage' => $perPage,
                'sort' => $sort,
                'direction' => $direction,
                'page' => $request->input('page', 1),
            ],
            'can' => [
                'create' => true,
                'edit' => true,
                'delete' => true,
            ]
        ]);
    }

    public function create(Request $request): Response
    {
        $categories = Category::select('id', 'name')->with("descendants")->isParent()->get();
        $flattenedCategories = $this->flattenCategories($categories);

        return Inertia::render('Admin/Categoris/Create', [
            'categories' => $flattenedCategories,
        ]);
    }

    public function store(CategoryStoreUpdateRequest $request)
    {
        $data = $request->only('name', 'discription', 'parent_id');

        if ($request->hasFile('image')) {
            $data['image'] = ImageUploader::uploadImage($request->file('image'), 'categories');
        }

        category::create($data);

        return redirect()->route('admin.categories.index')->with('success', 'Category created successfully');
    }

    public function edit($id): Response
    {
        $category = Category::findOrFail($id);
        $category->image = asset('storage/' . $category->image);
        $categories = Category::select('id', 'name')->with("descendants")->isParent()->get();
        $flattenedCategories = $this->flattenCategories($categories);
        return Inertia::render('Admin/Categoris/Edit', [
            'category' => $category,
            'categories' => $flattenedCategories,
        ]);
    }

    public function update(CategoryStoreUpdateRequest $request, category $category): RedirectResponse
    {
        // $category = category::findOrFail($id);
        $data = $request->only('name');

        if ($request->hasFile('image')) {
            ImageUploader::deleteImage($category->image);
            $data['image'] = ImageUploader::uploadImage($request->file('image'), 'categories');
        }

        $category->update($data);
        return redirect()->route('admin.categories.index')->with('success', 'Category updated successfully.');
    }


    public function destroy($id): RedirectResponse
    {
        $category = category::findOrFail($id);
        ImageUploader::deleteImage($category->avatar);
        $category->delete();
        return redirect()->route('admin.categories.index')->with('success', 'Category deleted successfully.');

    }

    public function flattenCategories($categories, $prefix = '', $result = [])
    {
        foreach ($categories as $category) {
            $path = $prefix ? "$prefix > $category->name" : $category->name;

            $result[] = [
                'id' => $category->id,
                'name' => $category->name,
                'path' => $path,
                'level' => substr_count($path, '>'),
            ];

            if ($category->descendants && $category->descendants->count() > 0) {
                $result = $this->flattenCategories($category->descendants, $path, $result);
            }
        }
        return $result;
    }
}
