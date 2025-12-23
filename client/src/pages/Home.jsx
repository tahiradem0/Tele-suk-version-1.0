import React, { useState } from 'react';
import SearchBar from '../components/ui/SearchBar';
import ItemCard from '../components/ui/ItemCard';
import FilterModal from '../components/ui/FilterModal';
import { PRODUCTS, CATEGORIES } from '../data/mockData';
import { useShop } from '../context/ShopContext';
import './Home.css';

const Home = () => {
    const { isFilterOpen, setIsFilterOpen, activeCategory, setActiveCategory } = useShop();
    const [searchTerm, setSearchTerm] = useState("");
    const [priceRange, setPriceRange] = useState(null);

    const filteredProducts = PRODUCTS.filter(product => {
        // Search
        const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());

        // Category (Case insensitive check)
        const productCat = product.category.toLowerCase();
        const activeCat = activeCategory.toLowerCase();
        const isCategoryMatch = activeCat === 'all' || productCat === activeCat;

        // Price
        let matchesPrice = true;
        if (priceRange) {
            const min = priceRange.min ? parseFloat(priceRange.min) : 0;
            const max = priceRange.max ? parseFloat(priceRange.max) : Infinity;
            matchesPrice = product.price >= min && product.price <= max;
        }

        return matchesSearch && isCategoryMatch && matchesPrice;
    });

    return (
        <div className="page home-page">
            <FilterModal
                isOpen={isFilterOpen}
                onClose={() => setIsFilterOpen(false)}
                onApply={setPriceRange}
            />

            <header className="home-header">
                <div className="brand">
                    <h1 className="brand-title">Future Store</h1>
                    <button className="menu-btn">
                        <span className="dot"></span>
                        <span className="dot"></span>
                    </button>
                </div>
            </header>

            <div className="content-container">
                <SearchBar onSearch={setSearchTerm} onFilterClick={() => setIsFilterOpen(!isFilterOpen)} />

                {/* Categories */}
                <div className="categories-scroll hide-scrollbar">
                    {CATEGORIES.map(cat => (
                        <button
                            key={cat.id}
                            className={`category-chip ${activeCategory === cat.name ? 'active' : ''}`}
                            onClick={() => setActiveCategory(cat.name)}
                        >
                            {cat.name}
                        </button>
                    ))}
                </div>

                {/* Featured Banner */}
                <div className="hero-banner">
                    <div className="banner-text">
                        <h2>About Us: Curating</h2>
                        <p>tomorrow's needs, today.</p>
                    </div>
                    <button className="banner-btn">Explore Collection</button>
                    <div className="banner-img-placeholder"></div>
                </div>

                {/* Product Grid */}
                <h3 className="section-title">New Arrivals</h3>
                <div className="product-grid">
                    {filteredProducts.length > 0 ? (
                        filteredProducts.map(product => (
                            <ItemCard key={product.id} item={product} />
                        ))
                    ) : (
                        <p style={{ gridColumn: '1/-1', textAlign: 'center', color: '#888', marginTop: '20px' }}>
                            No items found.
                        </p>
                    )}
                </div>
            </div>

            {/* Spacer for bottom nav */}
            <div style={{ height: '20px' }}></div>
        </div>
    );
};

export default Home;
