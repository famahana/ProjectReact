import React, { createContext, useContext, useEffect, useState } from 'react';
import {
    addToCart,
    changeCartQuantity,
    createOrder,
    getCartItems,
    getOrders,
    initDatabase,
    resetStoreData,
} from '../db/database';
import { CartItem, Order } from '../types';

interface ShopContextValue {
    isReady: boolean;
    cartItems: CartItem[];
    orders: Order[];
    totalPrice: number;
    totalCount: number;
    addItem: (productId: number) => void;
    updateQty: (productId: number, delta: number) => void;
    placeOrder: () => void;
    resetAll: () => void;
}

const ShopContext = createContext<ShopContextValue | undefined>(undefined);

export const ShopProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [isReady, setIsReady] = useState(false);
    const [cartItems, setCartItems] = useState<CartItem[]>([]);
    const [orders, setOrders] = useState<Order[]>([]);

    const syncState = () => {
        setCartItems(getCartItems());
        setOrders(getOrders());
    };

    useEffect(() => {
        initDatabase();
        syncState();
        setIsReady(true);
    }, []);

    const addItem = (productId: number) => {
        addToCart(productId);
        syncState();
    };

    const updateQty = (productId: number, delta: number) => {
        changeCartQuantity(productId, delta);
        syncState();
    };

    const totalPrice = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

    const placeOrder = () => {
        if (cartItems.length === 0) return;
        createOrder(totalPrice, totalCount);
        syncState();
    };

    const resetAll = () => {
        resetStoreData();
        syncState();
    };

    return (
        <ShopContext.Provider
            value={{
                isReady,
                cartItems,
                orders,
                totalPrice,
                totalCount,
                addItem,
                updateQty,
                placeOrder,
                resetAll,
            }}
        >
            {children}
        </ShopContext.Provider>
    );
};

export function useShop(): ShopContextValue {
    const ctx = useContext(ShopContext);
    if (!ctx) throw new Error('useShop must be used inside ShopProvider');
    return ctx;
}