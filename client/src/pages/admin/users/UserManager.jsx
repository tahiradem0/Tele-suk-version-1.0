import React, { useState } from 'react';
import { Search, Ban, Unlock } from 'lucide-react';

const MOCK_USERS = [
    { id: 1, name: 'Abebe Bikila', phone: '0911223344', joined: '2024-05-12', orders: 15, status: 'Active' },
    { id: 2, name: 'Sara Tadesse', phone: '0922334455', joined: '2024-06-20', orders: 4, status: 'Active' },
    { id: 3, name: 'Bad Actor', phone: '0900000000', joined: '2025-01-01', orders: 0, status: 'Blocked' },
];

const UserManager = () => {
    const [users, setUsers] = useState(MOCK_USERS);
    const [searchTerm, setSearchTerm] = useState('');

    const toggleBlock = (id) => {
        setUsers(users.map(u => {
            if (u.id === id) {
                return { ...u, status: u.status === 'Active' ? 'Blocked' : 'Active' };
            }
            return u;
        }));
    };

    const filteredUsers = users.filter(u =>
        u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        u.phone.includes(searchTerm)
    );

    return (
        <div style={{ padding: '1.5rem', maxWidth: '1200px', margin: '0 auto' }}>
            <header style={{ marginBottom: '2rem' }}>
                <h1 style={{ fontSize: '1.8rem', fontWeight: '700' }}>Users</h1>
                <p style={{ color: '#868e96' }}>Manage detailed user profiles</p>
            </header>

            {/* Search */}
            <div style={{ marginBottom: '2rem', position: 'relative', maxWidth: '400px' }}>
                <Search size={20} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#868e96' }} />
                <input
                    type="text"
                    placeholder="Search by name or phone..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    style={{ width: '100%', padding: '0.8rem 1rem 0.8rem 2.8rem', borderRadius: '12px', border: '1px solid #eee', outline: 'none' }}
                />
            </div>

            {/* List */}
            <div style={{ background: 'white', borderRadius: '16px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)', overflow: 'hidden' }}>
                {filteredUsers.map((user, index) => (
                    <div key={user.id} style={{
                        padding: '1rem',
                        borderBottom: index < filteredUsers.length - 1 ? '1px solid #f1f3f5' : 'none',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        flexWrap: 'wrap',
                        gap: '1rem'
                    }}>
                        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                            <div style={{
                                width: '40px', height: '40px', borderRadius: '50%',
                                background: '#f1f3f5', display: 'flex', alignItems: 'center', justifyContent: 'center',
                                fontWeight: '600', color: '#1a1b1e'
                            }}>
                                {user.name.charAt(0)}
                            </div>
                            <div>
                                <div style={{ fontWeight: '600' }}>{user.name}</div>
                                <div style={{ fontSize: '0.85rem', color: '#868e96' }}>{user.phone} • {user.orders} Orders</div>
                            </div>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <span style={{
                                fontSize: '0.85rem',
                                padding: '4px 8px',
                                borderRadius: '8px',
                                background: user.status === 'Active' ? '#e6fcf5' : '#fff5f5',
                                color: user.status === 'Active' ? '#0ca678' : '#ff6b6b'
                            }}>
                                {user.status}
                            </span>
                            <button
                                onClick={() => toggleBlock(user.id)}
                                style={{
                                    padding: '8px',
                                    borderRadius: '8px',
                                    background: '#f8f9fc',
                                    color: user.status === 'Active' ? '#ff6b6b' : '#10b981'
                                }}
                                title={user.status === 'Active' ? 'Block User' : 'Unblock User'}
                            >
                                {user.status === 'Active' ? <Ban size={18} /> : <Unlock size={18} />}
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default UserManager;
