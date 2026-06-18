export type * from './auth';
export type * from './navigation';
export type * from './ui';


export interface ProductListItem{
    id: number;
    name: string;
    slug: string;
    image: string;
    price: number;
    isDiscount?: boolean;
    discount?: number;
    description?: string;
    isFeatured?: boolean;
    isBestSeller?: boolean;
    isNewArrival?: boolean;
    categoryId?: number;
    categoryName?: string;
}