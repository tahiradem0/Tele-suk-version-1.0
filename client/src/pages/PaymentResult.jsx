import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Check, X, User } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import './PaymentResult.css';

const PaymentResult = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const { clearCart, addTransaction, cart, user } = useShop();
    const status = searchParams.get('status');
    const txRef = searchParams.get('tx_ref');

    // Guard clause to ensure we only process once
    const [processed, setProcessed] = useState(false);

    useEffect(() => {
        if (status === 'success' && !processed && cart.length > 0) {
            // Calculate total
            const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
            // Save transaction
            addTransaction(cart, total);
            // Clear cart
            clearCart();
            setProcessed(true);
        }
    }, [status, processed, cart, addTransaction, clearCart]);

    if (status === 'success') {
        return (
            <div className="page result-page success">
                <div className="result-content">
                    <div className="icon-circle success-icon">
                        <span className="emoji-anim">🎉</span>
                    </div>
                    <h1>Payment Successful!</h1>
                    <p className="sub-text">Your order has been placed.</p>

                    {txRef && <p className="tx-id">Transaction ID: {txRef}</p>}

                    <div className="order-preview">
                        <p>Your items are on the way!</p>
                    </div>

                    <button className="profile-btn" onClick={() => navigate('/profile')}>
                        <User size={18} />
                        Go to Profile
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="page result-page fail">
            <div className="result-content">
                <div className="icon-circle fail-icon">
                    <X size={40} color="white" />
                </div>
                <h1>Payment Failed</h1>
                <p className="sub-text">Something went wrong with the transaction.</p>

                <button className="retry-btn" onClick={() => navigate('/cart')}>
                    Try Again
                </button>
            </div>
        </div>
    );
};

export default PaymentResult;
