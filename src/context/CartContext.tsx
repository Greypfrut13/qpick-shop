import React, {createContext, useState, useContext, useEffect, ReactNode} from "react";
import { Product,CartItem } from "../types";

interface CartContextType {
    cartItems: CartItem[];
    addToCart: (product: Product) => void;
    removeFromCart: (product: number) => void;
    upgradeQuantity: (productId: number, quantity: number) => void;
    clearCart: () => void;
    totalItems: number;
    totalPrice: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
}

interface CartProviderProps {
    children: ReactNode;
}

export const CartProvider: React.FC<CartProviderProps> = ({children }) => {
    const [cartItems, setCartItems] = useState<CartItem[]>(() => {
        const savedCart = sessionStorage.getItem('cart');
        return savedCart ? JSON.parse(savedCart) : [];
    });

    useEffect(() => {
        sessionStorage.setItem('cart', JSON.stringify(cartItems));
    }, [cartItems]);

    const addToCart = (product: Product) => {
        setCartItems(prevItems => {
            const existingItem = prevItems.find(item => item.id == product.id);

            if (existingItem)
            {
                return prevItems.map(item => 
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1}
                        : item
                );
            } else {
                return [...prevItems, {...product, quantity: 1}]
            }
        });
    };

    const removeFromCart = (productId: number) => {
        setCartItems(prevItems => prevItems.filter(item => item.id !== productId));
    };

    const upgradeQuantity = (productId: number, quantity: number) => {
        if (quantity < 1) {
            removeFromCart(productId);
            return;
        }

        setCartItems(prevItems => 
            prevItems.map(item => 
                item.id === productId ? { ...item, quantity} : item
            )
        );
    };

    const clearCart = () => {
        setCartItems([]);
    }

    const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

    const totalPrice = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    const value: CartContextType = {
        cartItems, 
        addToCart,
        removeFromCart,
        upgradeQuantity,
        clearCart,
        totalItems,
        totalPrice
    };

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}