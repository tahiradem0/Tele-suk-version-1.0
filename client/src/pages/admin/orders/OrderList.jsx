import React, { useState } from 'react';
import { Search, Filter, Eye, ChevronDown } from 'lucide-react';

const MOCK_ORDERS = [
    { id: 'ORD-001', user: 'Abebe Bikila', phone: '0911223344', items: 3, total: 1250, status: 'Pending', date: '2025-10-24 10:30 AM' },
    { id: 'ORD-002', user: 'Sara Tadesse', phone: '0922334455', items: 1, total: 4500, status: 'Confirmed', date: '2025-10-24 09:15 AM' },
    { id: 'ORD-003', user: 'Kebede Alemu', phone: '0933445566', items: 5, total: 850, status: 'Delivered', date: '2025-10-23 04:45 PM' },
    { id: 'ORD-004', user: 'Tigist Haile', phone: '0944556677', items: 2, total: 1200, status: 'Cancelled', date: '2025-10-23 02:20 PM' },
    { id: 'ORD-005', user: 'Dawit Mekonnen', phone: '0955667788', items: 4, total: 3200, status: 'Out for Delivery', date: '2025-10-23 11:10 AM' },
];

const STATUS_COLORS = {
    'Pending': '#f59e0b',
    'Confirmed': '#3b82f6',
    'Out for Delivery': '#8b5cf6',
    'Delivered': '#10b981',
    'Cancelled': '#ef4444',
};

const OrderList = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [orders, setOrders] = useState(MOCK_ORDERS);

    const handleStatusChange = (id, newStatus) => {
        setOrders(orders.map(o => o.id === id ? { ...o, status: newStatus } : o));
    };

    const filteredOrders = orders.filter(o =>
        o.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        o.user.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div style={{ padding: '1.5rem', maxWidth: '1200px', margin: '0 auto' }}>
            <header style={{ marginBottom: '2rem' }}>
                <h1 style={{ fontSize: '1.8rem', fontWeight: '700' }}>Orders</h1>
                <p style={{ color: '#868e96' }}>Track and manage customer orders</p>
            </header>

            {/* Controls */}
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
                <div style={{ flex: 1, minWidth: '200px', position: 'relative', display: 'flex', alignItems: 'center' }}>
                    <Search size={20} style={{ position: 'absolute', left: '1rem', color: '#868e96' }} />
                    <input
                        type="text"
                        placeholder="Search orders..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        style={{ width: '100%', padding: '0.8rem 1rem 0.8rem 2.8rem', borderRadius: '12px', border: '1px solid #eee', outline: 'none' }}
                    />
                </div>
            </div>

            {/* Desktop Table */}
            <div className="desktop-table-container" style={{ background: 'white', borderRadius: '16px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)', overflow: 'hidden', display: 'none' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead style={{ background: '#f8f9fc', borderBottom: '1px solid #eee' }}>
                        <tr>
                            {['Order ID', 'Customer', 'Items', 'Total', 'Date', 'Status', 'Actions'].map(h => (
                                <th key={h} style={{ padding: '1rem', textAlign: 'left', fontSize: '0.85rem', color: '#868e96', fontWeight: '600' }}>{h}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {filteredOrders.map(order => (
                            <tr key={order.id} style={{ borderBottom: '1px solid #f1f3f5' }}>
                                <td style={{ padding: '1rem', fontWeight: '500' }}>{order.id}</td>
                                <td style={{ padding: '1rem' }}>
                                    <div style={{ fontWeight: '500' }}>{order.user}</div>
                                    <div style={{ fontSize: '0.8rem', color: '#868e96' }}>{order.phone}</div>
                                </td>
                                <td style={{ padding: '1rem' }}>{order.items} items</td>
                                <td style={{ padding: '1rem', fontWeight: '600' }}>ETB {order.total}</td>
                                <td style={{ padding: '1rem', color: '#868e96', fontSize: '0.9rem' }}>{order.date}</td>
                                <td style={{ padding: '1rem' }}>
                                    <span style={{
                                        background: `${STATUS_COLORS[order.status]}15`,
                                        color: STATUS_COLORS[order.status],
                                        padding: '4px 10px',
                                        borderRadius: '20px',
                                        fontSize: '0.85rem',
                                        fontWeight: '600',
                                        whiteSpace: 'nowrap'
                                    }}>
                                        {order.status}
                                    </span>
                                </td>
                                <td style={{ padding: '1rem' }}>
                                    <div style={{ position: 'relative', display: 'inline-block' }}>
                                        <select
                                            value=""
                                            onChange={(e) => handleStatusChange(order.id, e.target.value)}
                                            style={{
                                                padding: '6px',
                                                borderRadius: '8px',
                                                border: '1px solid #eee',
                                                outline: 'none',
                                                cursor: 'pointer',
                                                color: '#1a1b1e',
                                                fontSize: '0.85rem'
                                            }}
                                        >
                                            <option value="" disabled>Update Status</option>
                                            {Object.keys(STATUS_COLORS).map(s => (
                                                <option key={s} value={s}>{s}</option>
                                            ))}
                                        </select>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Mobile Cards */}
            <div className="mobile-grid" style={{ display: 'grid', gap: '1rem', gridTemplateColumns: '1fr' }}>
                {filteredOrders.map(order => (
                    <div key={order.id} style={{ background: 'white', padding: '1rem', borderRadius: '16px', boxShadow: '0 2px 4px rgba(0,0,0,0.03)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                            <span style={{ fontWeight: '600' }}>{order.id}</span>
                            <span style={{ fontSize: '0.85rem', color: '#868e96' }}>{order.date.split(' ')[0]}</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                            <span style={{
                                background: `${STATUS_COLORS[order.status]}15`,
                                color: STATUS_COLORS[order.status],
                                padding: '2px 8px',
                                borderRadius: '12px',
                                fontSize: '0.75rem',
                                fontWeight: '600'
                            }}>
                                {order.status}
                            </span>
                            <span style={{ fontSize: '0.85rem', color: '#868e96' }}>• ETB {order.total}</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div style={{ display: 'flex', flexDirection: 'column' }}>
                                <span style={{ fontSize: '0.9rem', fontWeight: '500' }}>{order.user}</span>
                                <span style={{ fontSize: '0.8rem', color: '#868e96' }}>{order.items} Items</span>
                            </div>
                            <select
                                value={order.status}
                                onChange={(e) => handleStatusChange(order.id, e.target.value)}
                                style={{
                                    padding: '8px',
                                    borderRadius: '8px',
                                    border: '1px solid #eee',
                                    background: '#f8f9fc',
                                    outline: 'none',
                                    fontSize: '0.85rem'
                                }}
                            >
                                {Object.keys(STATUS_COLORS).map(s => (
                                    <option key={s} value={s}>{s}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                ))}
            </div>

            <style>{`
        @media (min-width: 768px) {
            .desktop-table-container { display: block !important; }
            .mobile-grid { display: none !important; }
        }
      `}</style>
        </div>
    );
};

export default OrderList;
