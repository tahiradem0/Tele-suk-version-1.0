import React, { useState } from 'react';
import { Truck } from 'lucide-react';

const MOCK_DELIVERIES = [
    { id: 'ORD-005', user: 'Dawit Mekonnen', address: 'Bole, near Friendship', status: 'On the way', driver: 'Kebede' },
    { id: 'ORD-006', user: 'Hana Ali', address: 'Kazanchis', status: 'Preparing', driver: '-' },
];

const DELIVERY_STATUSES = ['Preparing', 'On the way', 'Delivered'];

const DeliveryManager = () => {
    const [deliveries, setDeliveries] = useState(MOCK_DELIVERIES);

    const updateStatus = (id, newStatus) => {
        setDeliveries(deliveries.map(d => d.id === id ? { ...d, status: newStatus } : d));
    };

    return (
        <div style={{ padding: '1.5rem', maxWidth: '800px', margin: '0 auto' }}>
            <header style={{ marginBottom: '2rem' }}>
                <h1 style={{ fontSize: '1.8rem', fontWeight: '700' }}>Delivery</h1>
                <p style={{ color: '#868e96' }}>Manage active deliveries</p>
            </header>

            <div style={{ display: 'grid', gap: '1rem' }}>
                {deliveries.map(d => (
                    <div key={d.id} style={{ background: 'white', padding: '1.5rem', borderRadius: '16px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', alignItems: 'flex-start' }}>
                            <div>
                                <h3 style={{ fontWeight: '600', fontSize: '1.1rem' }}>{d.id}</h3>
                                <p style={{ color: '#868e96', fontSize: '0.9rem' }}>{d.user}</p>
                                <p style={{ fontSize: '0.9rem', marginTop: '4px' }}>📍 {d.address}</p>
                            </div>
                            <div style={{ padding: '8px', background: '#f8f9fc', borderRadius: '50%' }}>
                                <Truck size={24} color="#1a1b1e" />
                            </div>
                        </div>

                        <div style={{ borderTop: '1px solid #f1f3f5', paddingTop: '1rem', display: 'flex', gap: '1rem', alignItems: 'center' }}>
                            <div style={{ flex: 1 }}>
                                <label style={{ fontSize: '0.8rem', color: '#868e96', display: 'block', marginBottom: '4px' }}>Status</label>
                                <select
                                    value={d.status}
                                    onChange={(e) => updateStatus(d.id, e.target.value)}
                                    style={{
                                        width: '100%',
                                        padding: '8px',
                                        borderRadius: '8px',
                                        border: '1px solid #eee',
                                        outline: 'none',
                                        fontWeight: '500'
                                    }}
                                >
                                    {DELIVERY_STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                                </select>
                            </div>
                            <div>
                                <label style={{ fontSize: '0.8rem', color: '#868e96', display: 'block', marginBottom: '4px' }}>Driver</label>
                                <div style={{ fontWeight: '500' }}>{d.driver}</div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default DeliveryManager;
