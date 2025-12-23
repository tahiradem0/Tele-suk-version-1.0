import React, { useState } from 'react';
import { Minus, Plus, X, Truck, CreditCard } from 'lucide-react'; // Using icons for UI
import { useNavigate } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import './Cart.css';

const Cart = () => {
    const { cart, updateQuantity, removeFromCart, user } = useShop();
    const navigate = useNavigate();
    const [isProcessing, setIsProcessing] = useState(false);

    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const deliveryFee = subtotal > 0 ? 5.00 : 0; // Flat fee
    const total = subtotal + deliveryFee;

    const handleCheckout = () => {
        if (cart.length === 0) return;

        if (!user) {
            // Redirect to auth, preserving return location (conceptually)
            // For simplified flow, we just go to /auth
            navigate('/auth?redirect=cart');
            return;
        }

        // Start Payment Flow
        setIsProcessing(true);

        // Simulate Chapa initialization delay
        setTimeout(() => {
            // Here we would call the backend to get the Chapa payment link.
            // For frontend-only, we simulate 80% success rate
            const success = Math.random() > 0.2;
            if (success) {
                navigate('/payment-result?status=success&tx_ref=TX-' + Date.now());
            } else {
                navigate('/payment-result?status=fail');
            }
            setIsProcessing(false);
        }, 2000); // 2 seconds processing
    };

    if (cart.length === 0) {
        return (
            <div className="page cart-page empty-state">
                <div className="empty-content">
                    <h2>Your Cart is Empty</h2>
                    <p>Looks like you haven't added anything yet.</p>
                    <button className="browse-btn" onClick={() => navigate('/')}>Start Shopping</button>
                </div>
            </div>
        );
    }

    return (
        <div className="page cart-page">
            <header className="cart-header">
                <h1>Your Cart</h1>
                <span className="item-count">{cart.length} items</span>
            </header>

            <div className="cart-items">
                {cart.map((item) => (
                    <div key={item.id} className="cart-item">
                        <div className="item-img">
                            <img src={item.image} alt={item.name} />
                        </div>
                        <div className="item-details">
                            <h3>{item.name}</h3>
                            <p className="item-price">${item.price.toFixed(2)}</p>
                            <div className="qty-actions">
                                <button onClick={() => updateQuantity(item.id, -1)} disabled={item.quantity <= 1}>
                                    <Minus size={16} />
                                </button>
                                <span>{item.quantity}</span>
                                <button onClick={() => updateQuantity(item.id, 1)}>
                                    <Plus size={16} />
                                </button>
                            </div>
                        </div>
                        <button className="remove-btn" onClick={() => removeFromCart(item.id)}>
                            <X size={20} />
                        </button>
                    </div>
                ))}
            </div>

            <div className="delivery-section">
                <div className="truck-icon">
                    <Truck size={24} />
                </div>
                <div className="delivery-info">
                    <p className="delivery-title">Estimated Delivery</p>
                    <p className="delivery-time">30 - 45 mins</p>
                    <div className="progress-bar">
                        <div className="progress-fill"></div>
                    </div>
                </div>
            </div>

            <div className="cart-summary">
                <div className="summary-row">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="summary-row">
                    <span>Delivery</span>
                    <span>${deliveryFee.toFixed(2)}</span>
                </div>
                <div className="summary-total">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                </div>

                <button
                    className={`checkout-btn ${isProcessing ? 'scanning' : ''}`}
                    onClick={handleCheckout}
                    disabled={isProcessing}
                >
                    {isProcessing ? 'Processing...' : (
                        <>
                            <span>Pay with Chapa</span>
                            <div className="btn-icon">
                                <CreditCard size={18} />
                            </div>
                        </>
                    )}
                </button>
            </div>
        </div>
    );
};

export default Cart;
