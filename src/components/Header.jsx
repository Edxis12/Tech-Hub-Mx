import React from 'react';
import { ShoppingCart, Menu, X, Search, MapPin, Phone } from 'lucide-react';

const Header = ({
    cartItemsCount,
    onCartClick,
    isMobileMenuOpen,
    setIsMobileMenuOpen,
    searchQuery,
    setSearchQuery
}) => {
    return (
        <header className="bg-gradient-to-r from-blue-600 to-blue-800 text-white sticky top-0 z-50 shadow-lg">
            <div className="container mx-auto px-4">
                {/* Top Bar */}
                <div className="py-2 text-sm border-b border-blue-500 flex justify-between items-center">
                    <div className="flex items-center gap-4">
                        <span className="flex items-center gap-1">
                            <MapPin size={14} />
                            Culiacán, Sinaloa
                        </span>
                        <span className="flex items-center gap-1">
                            <Phone size={14} />
                            667-123-4567
                        </span>
                    </div>
                    <div className="hidden md:flex items-center gap-2">
                        <span>Envío gratis en compras +$2,000</span>
                    </div>
                </div>

                {/* Main Header */}
                <div className="py-4 flex items-center justify-between">
                    <div className="flex items-center gap-8">
                        <h1 className="text-2xl font-bold cursor-pointer hover:text-blue-200 transition">
                            Tech Hub MX
                        </h1>
                        <nav className="hidden md:flex gap-6">
                            <a href="#" className="hover:text-blue-200 transition">Inicio</a>
                            <a href="#products" className="hover:text-blue-200 transition">Productos</a>
                            <a href="#" className="hover:text-blue-200 transition">Showroom</a>
                            <a href="#" className="hover:text-blue-200 transition">Soporte</a>
                        </nav>
                    </div>

                    <div className="flex items-center gap-4">
                        {/* Desktop Search */}
                        <div className="hidden md:block relative">
                            <input
                                type="text"
                                placeholder="Buscar productos..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="pl-10 pr-4 py-2 rounded-full text-gray-800 w-64 focus:outline-none focus:ring-2 focus:ring-blue-300"
                            />
                            <Search className="absolute left-3 top-2.5 text-gray-400" size={20} />
                        </div>

                        {/* Cart Button */}
                        <button
                            onClick={onCartClick}
                            className="relative p-2 hover:bg-blue-700 rounded-full transition"
                        >
                            <ShoppingCart size={24} />
                            {cartItemsCount > 0 && (
                                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                                    {cartItemsCount}
                                </span>
                            )}
                        </button>

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="md:hidden p-2"
                        >
                            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="md:hidden border-t border-blue-500">
                    <nav className="flex flex-col py-4 px-4 space-y-3">
                        <a href="#" className="hover:text-blue-200 transition">Inicio</a>
                        <a href="#products" className="hover:text-blue-200 transition">Productos</a>
                        <a href="#" className="hover:text-blue-200 transition">Showroom</a>
                        <a href="#" className="hover:text-blue-200 transition">Soporte</a>
                    </nav>
                </div>
            )}
        </header>
    );
};

export default Header;