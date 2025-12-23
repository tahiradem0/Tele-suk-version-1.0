import React, { useState } from 'react';
import { Plus, Trash2, Image } from 'lucide-react';

const MOCK_BANNERS = [
    { id: 1, title: 'Summer Sale', subtitle: 'Up to 50% Off', image: 'https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?auto=format&fit=crop&w=800&q=80', active: true },
];

const BannerManager = () => {
    const [banners, setBanners] = useState(MOCK_BANNERS);

    return (
        <div style={{ padding: '1.5rem', maxWidth: '800px', margin: '0 auto' }}>
            <header style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1 style={{ fontSize: '1.8rem', fontWeight: '700' }}>Banners</h1>
                    <p style={{ color: '#868e96' }}>Manage app banners</p>
                </div>
                <button style={{ background: '#1a1b1e', color: 'white', padding: '0.8rem 1.5rem', borderRadius: '12px', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Plus size={20} />
                    <span>Add New</span>
                </button>
            </header>

            <div style={{ display: 'grid', gap: '1.5rem' }}>
                {banners.map(banner => (
                    <div key={banner.id} style={{ background: 'white', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
                        <div style={{ height: '200px', width: '100%', position: 'relative' }}>
                            <img src={banner.image} alt="Banner" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.6), transparent)', display: 'flex', alignItems: 'flex-end', padding: '1.5rem' }}>
                                <div style={{ color: 'white' }}>
                                    <h3 style={{ fontSize: '1.5rem', fontWeight: '700' }}>{banner.title}</h3>
                                    <p>{banner.subtitle}</p>
                                </div>
                            </div>
                        </div>
                        <div style={{ padding: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div style={{ display: 'flex', gap: '8px' }}>
                                <span style={{ padding: '4px 8px', background: banner.active ? '#e6fcf5' : '#f1f3f5', color: banner.active ? '#0ca678' : '#868e96', borderRadius: '6px', fontSize: '0.85rem', fontWeight: '600' }}>
                                    {banner.active ? 'Active' : 'Inactive'}
                                </span>
                            </div>
                            <button style={{ color: '#ff6b6b', padding: '8px' }} onClick={() => { if (window.confirm('Delete banner?')) setBanners(banners.filter(b => b.id !== banner.id)) }}>
                                <Trash2 size={20} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default BannerManager;
