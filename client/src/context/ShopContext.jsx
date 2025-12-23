import React, { createContext, useContext, useState, useEffect } from 'react';

const ShopContext = createContext();

export const useShop = () => useContext(ShopContext);

export const ShopProvider = ({ children }) => {
    const [cart, setCart] = useState([]);
    const [user, setUser] = useState(null); // { name, phone, history: [] }
    const [isFilterOpen, setIsFilterOpen] = useState(false);
    const [activeCategory, setActiveCategory] = useState("All");

    useEffect(() => {
        // Load auth/cart from local storage if needed in future
        const savedUser = localStorage.getItem('mockUser');
        if (savedUser) setUser(JSON.parse(savedUser));
    }, []);

    const addToCart = (item, quantity = 1) => {
        setCart((prev) => {
            const existing = prev.find((i) => i.id === item.id);
            if (existing) {
                return prev.map((i) =>
                    i.id === item.id ? { ...i, quantity: i.quantity + quantity } : i
                );
            }
            return [...prev, { ...item, quantity }];
        });
    };

    const removeFromCart = (itemId) => {
        setCart((prev) => prev.filter((i) => i.id !== itemId));
    };

    const updateQuantity = (itemId, delta) => {
        setCart((prev) =>
            prev.map((i) => {
                if (i.id === itemId) {
                    const newQty = Math.max(1, i.quantity + delta);
                    return { ...i, quantity: newQty };
                }
                return i;
            })
        );
    };

    const clearCart = () => setCart([]);

    const login = (userData) => {
        const newUser = { ...userData, history: [] };
        setUser(newUser);
        localStorage.setItem('mockUser', JSON.stringify(newUser));
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('mockUser');
    };

    const addTransaction = (items, total) => {
        if (!user) return;
        const newTransaction = {
            id: `TXN-${Date.now()}`,
            date: new Date().toLocaleDateString(),
            items,
            total,
            status: 'Pending' // Default for Tele Sul
        };
        const updatedUser = { ...user, history: [newTransaction, ...user.history] };
        setUser(updatedUser);
        localStorage.setItem('mockUser', JSON.stringify(updatedUser));
    };

    return (
        <ShopContext.Provider
            value={{
                cart,
                addToCart,
                removeFromCart,
                updateQuantity,
                clearCart,
                user,
                login,
                logout,
                addTransaction,
                isFilterOpen,
                setIsFilterOpen,
                activeCategory,
                setActiveCategory,
            }}
        >
            {children}
        </ShopContext.Provider>
    );
};
