export interface Product {
    id: number;
    name: string;
    price: number;
    oldPrice?: number;
    rating: number;
    imageUrl: string;
    category: 'headphones' | 'wireless-headphones';
}

export interface CartItem extends Product {
    quantity: number;
}

export type Category = 'all' | 'headphones' | 'wireless-headphones';