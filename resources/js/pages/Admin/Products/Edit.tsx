import DeleteDialog from '@/components/DeleteDialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { BreadcrumbItem } from '@/types';
import { router, useForm } from '@inertiajs/react';
import JoditEditor from 'jodit-react';
import { AlertCircle, Diamond, List, Save, TagIcon, Trash2 } from 'lucide-react';
import { useRef, useState } from 'react';
import ProductLayout from './ProductLayout';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: 'dashboard' },
    { title: 'Products', href: route('admin.products.index') },
    { title: 'Edit Product', href: '' },
];

const statusOptions = [
    { value: 'draft', label: 'Draft' },
    { value: 'published', label: 'Published' },
];

interface Product {
    id: number;
    name: string;
    slug: string;
    category_id: number | null; // ✅ allow null
    brand_id: number | null;     // ✅ allow null
    description: string;
    price: number;
    quantity: number;
    status: string;
    sku: string;
    barcode: string;
    created_at: string;
    updated_at: string;
}

interface Category {
    id: number;
    path: string;
    name: string;
    level: number;
}

interface Brand {
    id: number;
    name: string;
}

interface Props {
    product: Product;
    categories: Category[];
    brands: Brand[];
}

export default function Edit({ product, categories, brands }: Props) {
    const [showDeleteDialog, setShowDeleteDialog] = useState(false);

    const { data, setData, post, processing, errors } = useForm({
        _method: 'put',
        name: product.name || '',
        slug: product.slug || '',
        category_id: product.category_id?.toString() || '', // ✅ safe
        brand_id: product.brand_id?.toString() || '',        // ✅ safe
        description: product.description || '',
        price: product.price || 0,
        quantity: product.quantity || 0,
        status: product.status || 'draft',
        sku: product.sku || '',
        barcode: product.barcode || '',
    });

    const editor = useRef(null);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('admin.products.update', product.id), {
            preserveScroll: true,
        });
    };

    const handleDelete = (id: number) => {
        router.delete(route('admin.products.destroy', id), {
            preserveScroll: true,
        });
    };

    return (
        <ProductLayout
            title="Edit Product"
            description="Update your product details and settings"
            breadcrumbs={breadcrumbs}
            backUrl={route('admin.products.index')}
            icon={<Diamond size={20} className="text-primary dark:text-primary-light" />}
            productId={product.id}
        >
            <div className="p-4">
                <form onSubmit={handleSubmit}>
                    <div className="space-y-4">
                        {/* Name */}
                        <div className="space-y-2">
                            <Label htmlFor="name" className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-200">
                                <TagIcon size={14} className="text-primary" />
                                Name
                            </Label>
                            <div className="group relative">
                                <Input
                                    id="name"
                                    value={data.name}
                                    onChange={(e) => setData('name', e.target.value)}
                                    className="h-12 w-full rounded-lg border pl-10"
                                    placeholder="Enter name"
                                    required
                                    autoFocus
                                />
                                <TagIcon size={18} className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400" />
                            </div>
                            {errors.name && (
                                <div className="flex items-center gap-2 rounded-md bg-red-50 p-2 text-sm text-red-500">
                                    <AlertCircle size={14} />
                                    <span>{errors.name}</span>
                                </div>
                            )}
                        </div>

                        {/* Category and Brand */}
                        <div className="grid gap-6 md:grid-cols-2">
                            <div className="space-y-2">
                                <Label htmlFor="category_id" className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-200">
                                    <List size={14} className="text-primary" />
                                    Category
                                </Label>
                                <Select value={data.category_id} onValueChange={(value) => setData('category_id', value)}>
                                    <SelectTrigger className="h-12 w-full">
                                        <SelectValue placeholder="Select category" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {categories.map((category) => (
                                            <SelectItem key={category.id} value={category.id.toString()}>
                                                {category.path}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                {errors.category_id && (
                                    <div className="flex items-center gap-2 rounded-md bg-red-50 p-2 text-sm text-red-500">
                                        <AlertCircle size={14} />
                                        <span>{errors.category_id}</span>
                                    </div>
                                )}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="brand_id" className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-200">
                                    <TagIcon size={14} className="text-primary" />
                                    Brand
                                </Label>
                                <Select value={data.brand_id} onValueChange={(value) => setData('brand_id', value)}>
                                    <SelectTrigger className="h-12 w-full">
                                        <SelectValue placeholder="Select brand" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {brands.map((brand) => (
                                            <SelectItem key={brand.id} value={brand.id.toString()}>
                                                {brand.name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                {errors.brand_id && (
                                    <div className="flex items-center gap-2 rounded-md bg-red-50 p-2 text-sm text-red-500">
                                        <AlertCircle size={14} />
                                        <span>{errors.brand_id}</span>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Price, Quantity, Status */}
                        <div className="grid gap-6 md:grid-cols-3">
                            <div className="space-y-2">
                                <Label htmlFor="price">Price</Label>
                                <Input
                                    id="price"
                                    type="number"
                                    step="0.01"
                                    value={data.price}
                                    onChange={(e) => setData('price', e.target.value)}
                                    placeholder="0.00"
                                />
                                {errors.price && <p className="text-sm text-red-500">{errors.price}</p>}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="quantity">Quantity</Label>
                                <Input
                                    id="quantity"
                                    value={data.quantity}
                                    onChange={(e) => setData('quantity', e.target.value)}
                                    placeholder="Available quantity"
                                />
                                {errors.quantity && <p className="text-sm text-red-500">{errors.quantity}</p>}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="status">Status</Label>
                                <Select value={data.status} onValueChange={(value) => setData('status', value)}>
                                    <SelectTrigger className="h-12 w-full">
                                        <SelectValue placeholder="Select status" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {statusOptions.map((option) => (
                                            <SelectItem key={option.value} value={option.value}>
                                                {option.label}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                {errors.status && <p className="text-sm text-red-500">{errors.status}</p>}
                            </div>
                        </div>

                        {/* SKU and Barcode */}
                        <div className="grid gap-6 md:grid-cols-2">
                            <div className="space-y-2">
                                <Label htmlFor="sku">SKU</Label>
                                <Input
                                    id="sku"
                                    value={data.sku}
                                    onChange={(e) => setData('sku', e.target.value)}
                                    placeholder="Enter SKU"
                                />
                                {errors.sku && <p className="text-sm text-red-500">{errors.sku}</p>}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="barcode">Barcode</Label>
                                <Input
                                    id="barcode"
                                    value={data.barcode}
                                    onChange={(e) => setData('barcode', e.target.value)}
                                    placeholder="Enter barcode"
                                />
                                {errors.barcode && <p className="text-sm text-red-500">{errors.barcode}</p>}
                            </div>
                        </div>

                        {/* Description */}
                        <div className="space-y-2">
                            <Label htmlFor="description">Description</Label>
                            <JoditEditor
                                ref={editor}
                                value={data.description}
                                config={{
                                    readonly: false,
                                    placeholder: 'Enter product description...',
                                    height: 400,
                                    statusbar: false,
                                    showXPathInStatusbar: false,
                                    showCharsCounter: false,
                                    showWordsCounter: false,
                                }}
                                tabIndex={1}
                                onBlur={(newContent: any) => {
                                    if (newContent !== data.description) {
                                        setData('description', newContent);
                                    }
                                }}
                                onChange={() => {}}
                            />
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="mt-8 flex items-center justify-end gap-4 border-t pt-6">
                        <Button variant="destructive" onClick={() => setShowDeleteDialog(true)} type="button" className="flex items-center gap-2">
                            <Trash2 size={16} />
                            Delete Product
                        </Button>
                        <Button type="submit" className="flex items-center gap-2" disabled={processing}>
                            <Save size={16} />
                            {processing ? 'Saving...' : 'Save Changes'}
                        </Button>
                    </div>
                </form>

                <DeleteDialog
                    isOpen={showDeleteDialog}
                    onClose={() => setShowDeleteDialog(false)}
                    onConfirm={() => handleDelete(product.id)}
                    title="Delete Item"
                    message="Are you sure you want to delete this item? This action cannot be undone."
                    confirmButtonText="Delete"
                    cancelButtonText="Cancel"
                />
            </div>
        </ProductLayout>
    );
}