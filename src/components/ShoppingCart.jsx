import React from 'react';
import { X, ShoppingCart, Minus, Plus, Trash2 } from 'lucide-react';

const ShoppingCartSidebar = ({
    isOpen,
    onClose,
    cart,
    updateQuantity,
    updateMSI,
    removeFromCart,
    onCheckout
}) => {
    const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50" onClick={onClose}>
            <div
                className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="p-6">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-2xl font-bold">Carrito de Compras</h2>
                        <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full">
                            <X size={24} />
                        </button>
                    </div>

                    {cart.length === 0 ? (
                        <div className="text-center py-12">
                            <ShoppingCart size={64} className="mx-auto text-gray-300 mb-4" />
                            <p className="text-gray-500">Tu carrito está vacío</p>
                        </div>
                    ) : (
                        <>
                            <div className="space-y-4 mb-6">
                                {cart.map(item => (
                                    <div key={item.id} className="border rounded-lg p-4">
                                        <div className="flex gap-4">
                                            <img
                                                src={item.image}
                                                alt={item.name}
                                                className="w-20 h-20 object-cover rounded"
                                            />
                                            <div className="flex-1">
                                                <h3 className="font-semibold text-sm">{item.name}</h3>
                                                <p className="text-blue-600 font-bold">
                                                    ${item.price.toLocaleString('es-MX')}
                                                </p>

                                                <div className="mt-2">
                                                    <label className="text-xs text-gray-600">Meses sin intereses:</label>
                                                    <select
                                                        value={item.selectedMSI}
                                                        onChange={(e) => updateMSI(item.id, parseInt(e.target.value))}
                                                        className="w-full mt-1 text-sm border rounded px-2 py-1"
                                                    >
                                                        {item.msi.map(months => (
                                                            <option key={months} value={months}>
                                                                {months} MSI (${(item.price / months).toFixed(2)}/mes)
                                                            </option>
                                                        ))}
                                                    </select>
                                                </div>

                                                <div className="flex items-center justify-between mt-3">
                                                    <div className="flex items-center gap-2">
                                                        <button
                                                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                            className="p-1 bg-gray-200 rounded hover:bg-gray-300"
                                                        >
                                                            <Minus size={16} />
                                                        </button>
                                                        <span className="font-semibold w-8 text-center">{item.quantity}</span>
                                                        <button
                                                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                            className="p-1 bg-gray-200 rounded hover:bg-gray-300"
                                                            disabled={item.quantity >= item.stock}
                                                        >
                                                            <Plus size={16} />
                                                        </button>
                                                    </div>
                                                    <button
                                                        onClick={() => removeFromCart(item.id)}
                                                        className="text-red-500 hover:text-red-700"
                                                    >
                                                        <Trash2 size={20} />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="border-t pt-4">
                                <div className="flex justify-between items-center mb-4">
                                    <span className="text-lg font-semibold">Total:</span>
                                    <span className="text-2xl font-bold text-blue-600">
                                        ${cartTotal.toLocaleString('es-MX')}
                                    </span>
                                </div>
                                <button
                                    onClick={onCheckout}
                                    className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition font-semibold"
                                >
                                    Proceder al Pago
                                </button>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ShoppingCartSidebar;