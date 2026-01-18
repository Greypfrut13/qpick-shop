import React from 'react';
import { ProductCard } from '../components/ProductCard';
import { products } from '../data/products';

export const HomePage: React.FC = () => {
    // Группируем товары по категориям как в вашем HTML
    const headphones = products.filter(p => p.category === 'headphones');
    const wirelessHeadphones = products.filter(p => p.category === 'wireless-headphones');

    return (
        <main style={{ padding: '20px 0', minHeight: 'calc(100vh - 160px)' }}>
            <div className="container">
                {/* Секция "Наушники" - как в вашем HTML */}
                <section className="catalog">
                    <h3 className="catalog__title">Наушники</h3>
                    <ul className="catalog__list">
                        {headphones.map((product) => (
                            <li key={product.id}>
                                <ProductCard product={product} />
                            </li>
                        ))}
                    </ul>
                </section>

                {/* Секция "Беспроводные наушники" - как в вашем HTML */}
                <section className="catalog">
                    <h3 className="catalog__title">Беспроводные наушники</h3>
                    <ul className="catalog__list">
                        {wirelessHeadphones.map((product) => (
                            <li key={product.id}>
                                <ProductCard product={product} />
                            </li>
                        ))}
                    </ul>
                </section>
            </div>
        </main>
    );
};