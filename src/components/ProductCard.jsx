import React from 'react';

const ProductCard = ({ product, onAddToCart }) => {
    return (
        <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition overflow-hidden group">
            <div className="aspect-square overflow-hidden bg-gray-100">
                <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                />
            </div>
            <div className="p-4">
                <p className="text-sm text-gray-500 mb-1">{product.brand}</p>
                <h3 className="font-semibold text-lg mb-2 line-clamp-2">{product.name}</h3>
                <p className="text-xs text-gray-600 mb-3 line-clamp-2">{product.description}</p>
                <div className="mb-3">
                    <p className="text-2xl font-bold text-blue-600">
                        ${product.price.toLocaleString('es-MX')}
                    </p>
                    <p className="text-sm text-gray-600">
                        Hasta {product.msi[product.msi.length - 1]} meses sin intereses
                    </p>
                </div>
                <p className="text-xs text-green-600 mb-3">
                    ✓ {product.stock} disponibles
                </p>
                <button
                    onClick={() => onAddToCart(product)}
                    className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition font-semibold"
                >
                    Agregar al carrito
                </button>
            </div>
        </div>
    );
};

export default ProductCard;