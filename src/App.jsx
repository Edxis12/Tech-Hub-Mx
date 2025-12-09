import React, { useState } from 'react';
import { Search } from 'lucide-react';
import Header from './components/Header';
import ValueProps from './components/ValueProps';
import ProductCard from './components/ProductCard';
import ShoppingCartSidebar from './components/ShoppingCart';
import Checkout from './components/Checkout';
import Footer from './components/Footer';
import { products, categories } from './data/products';

function App() {
    const [cart, setCart] = useState([]);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [showCheckout, setShowCheckout] = useState(false);

    // Agregar producto al carrito
    const addToCart = (product) => {
        const existingItem = cart.find(item => item.id === product.id);
        if (existingItem) {
            setCart(cart.map(item =>
                item.id === product.id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            ));
        } else {
            setCart([...cart, { ...product, quantity: 1, selectedMSI: product.msi[0] }]);
        }
        setIsCartOpen(true);
    };

    // Actualizar cantidad de producto
    const updateQuantity = (id, newQuantity) => {
        if (newQuantity === 0) {
            setCart(cart.filter(item => item.id !== id));
        } else {
            setCart(cart.map(item =>
                item.id === id ? { ...item, quantity: newQuantity } : item
            ));
        }
    };

    // Actualizar meses sin intereses
    const updateMSI = (id, msi) => {
        setCart(cart.map(item =>
            item.id === id ? { ...item, selectedMSI: msi } : item
        ));
    };

    // Remover producto del carrito
    const removeFromCart = (id) => {
        setCart(cart.filter(item => item.id !== id));
    };

    // Calcular total del carrito
    const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const cartItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);

    // Filtrar productos
    const filteredProducts = products.filter(product => {
        const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
        const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            product.brand.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    // Ir al checkout
    const handleCheckout = () => {
        setIsCartOpen(false);
        setShowCheckout(true);
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <Header
                cartItemsCount={cartItemsCount}
                onCartClick={() => setIsCartOpen(true)}
                isMobileMenuOpen={isMobileMenuOpen}
                setIsMobileMenuOpen={setIsMobileMenuOpen}
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
            />

            <ValueProps />

            <main className="container mx-auto px-4 py-8" id="products">
                {/* Mobile Search */}
                <div className="md:hidden mb-6">
                    <div className="relative">
                        <input
                            type="text"
                            placeholder="Buscar productos..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        <Search className="absolute left-3 top-2.5 text-gray-400" size={20} />
                    </div>
                </div>

                {/* Categories */}
                <div className="mb-8">
                    <h2 className="text-2xl font-bold mb-4">Nuestros Productos</h2>
                    <div className="flex gap-2 overflow-x-auto pb-2">
                        {categories.map(cat => (
                            <button
                                key={cat.id}
                                onClick={() => setSelectedCategory(cat.id)}
                                className={`px-4 py-2 rounded-full whitespace-nowrap transition ${selectedCategory === cat.id
                                        ? 'bg-blue-600 text-white'
                                        : 'bg-white text-gray-700 hover:bg-gray-100'
                                    }`}
                            >
                                {cat.name}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Products Grid */}
                {filteredProducts.length === 0 ? (
                    <div className="text-center py-12">
                        <p className="text-gray-500 text-lg">No se encontraron productos</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {filteredProducts.map(product => (
                            <ProductCard
                                key={product.id}
                                product={product}
                                onAddToCart={addToCart}
                            />
                        ))}
                    </div>
                )}
            </main>

            <ShoppingCartSidebar
                isOpen={isCartOpen}
                onClose={() => setIsCartOpen(false)}
                cart={cart}
                updateQuantity={updateQuantity}
                updateMSI={updateMSI}
                removeFromCart={removeFromCart}
                onCheckout={handleCheckout}
            />

            <Checkout
                isOpen={showCheckout}
                onClose={() => setShowCheckout(false)}
                cart={cart}
                cartTotal={cartTotal}
            />

            <Footer />
        </div>
    );
}

export default App;