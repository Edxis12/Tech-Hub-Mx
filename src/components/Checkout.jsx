import React, { useState } from 'react';
import { X, CreditCard, Store, Building2, Landmark } from 'lucide-react';

const Checkout = ({ isOpen, onClose, cart, cartTotal }) => {
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phone: '',
        zipCode: '',
        address: '',
        city: '',
        state: '',
        paymentMethod: 'card',
        // Datos de tarjeta
        cardNumber: '',
        cardName: '',
        cardExpiry: '',
        cardCVV: '',
        installments: '1',
        // Datos de PayPal
        paypalEmail: '',
        // Datos de transferencia
        transferBank: '',
        transferReference: '',
        // Datos de pago en tienda
        storeLocation: '',
        preferredDate: ''
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const formatCardNumber = (value) => {
        const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
        const matches = v.match(/\d{4,16}/g);
        const match = (matches && matches[0]) || '';
        const parts = [];

        for (let i = 0, len = match.length; i < len; i += 4) {
            parts.push(match.substring(i, i + 4));
        }

        if (parts.length) {
            return parts.join(' ');
        } else {
            return value;
        }
    };

    const formatExpiry = (value) => {
        const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
        if (v.length >= 2) {
            return v.slice(0, 2) + '/' + v.slice(2, 4);
        }
        return v;
    };

    const handleCardNumberChange = (e) => {
        const formatted = formatCardNumber(e.target.value);
        setFormData(prev => ({ ...prev, cardNumber: formatted }));
    };

    const handleExpiryChange = (e) => {
        const formatted = formatExpiry(e.target.value);
        setFormData(prev => ({ ...prev, cardExpiry: formatted }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Validación básica según método de pago
        if (formData.paymentMethod === 'card') {
            if (!formData.cardNumber || !formData.cardName || !formData.cardExpiry || !formData.cardCVV) {
                alert('Por favor completa todos los datos de la tarjeta');
                return;
            }
        } else if (formData.paymentMethod === 'paypal') {
            if (!formData.paypalEmail) {
                alert('Por favor ingresa tu correo de PayPal');
                return;
            }
        } else if (formData.paymentMethod === 'transfer') {
            if (!formData.transferBank) {
                alert('Por favor selecciona tu banco');
                return;
            }
        } else if (formData.paymentMethod === 'store') {
            if (!formData.storeLocation) {
                alert('Por favor selecciona la sucursal');
                return;
            }
        }

        alert('¡Pedido confirmado! Recibirás un correo con los detalles de tu compra.');
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div
            className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
            onClick={onClose}
        >
            <div
                className="bg-white rounded-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="p-6">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-2xl font-bold">Finalizar Compra</h2>
                        <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full">
                            <X size={24} />
                        </button>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Shipping Info */}
                        <div>
                            <h3 className="font-semibold text-lg mb-3">Información de Envío</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <input
                                    type="text"
                                    name="fullName"
                                    placeholder="Nombre completo"
                                    value={formData.fullName}
                                    onChange={handleInputChange}
                                    className="border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    required
                                />
                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Correo electrónico"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    className="border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    required
                                />
                                <input
                                    type="tel"
                                    name="phone"
                                    placeholder="Teléfono"
                                    value={formData.phone}
                                    onChange={handleInputChange}
                                    className="border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    required
                                />
                                <input
                                    type="text"
                                    name="zipCode"
                                    placeholder="Código postal"
                                    value={formData.zipCode}
                                    onChange={handleInputChange}
                                    className="border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    required
                                />
                                <input
                                    type="text"
                                    name="address"
                                    placeholder="Dirección completa"
                                    value={formData.address}
                                    onChange={handleInputChange}
                                    className="border rounded-lg px-4 py-2 md:col-span-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    required
                                />
                                <input
                                    type="text"
                                    name="city"
                                    placeholder="Ciudad"
                                    value={formData.city}
                                    onChange={handleInputChange}
                                    className="border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    required
                                />
                                <input
                                    type="text"
                                    name="state"
                                    placeholder="Estado"
                                    value={formData.state}
                                    onChange={handleInputChange}
                                    className="border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    required
                                />
                            </div>
                        </div>

                        {/* Payment Method */}
                        <div>
                            <h3 className="font-semibold text-lg mb-3">Método de Pago</h3>
                            <div className="space-y-3">
                                <label className="flex items-center gap-3 p-4 border-2 rounded-lg cursor-pointer hover:bg-gray-50 transition">
                                    <input
                                        type="radio"
                                        name="paymentMethod"
                                        value="card"
                                        checked={formData.paymentMethod === 'card'}
                                        onChange={handleInputChange}
                                        className="w-4 h-4"
                                    />
                                    <CreditCard className="text-blue-600" />
                                    <span className="font-medium">Tarjeta de Crédito/Débito (MSI disponibles)</span>
                                </label>

                                {/* Formulario de Tarjeta */}
                                {formData.paymentMethod === 'card' && (
                                    <div className="ml-11 p-4 bg-blue-50 rounded-lg space-y-3">
                                        <div className="grid grid-cols-1 gap-3">
                                            <input
                                                type="text"
                                                name="cardNumber"
                                                placeholder="Número de tarjeta"
                                                value={formData.cardNumber}
                                                onChange={handleCardNumberChange}
                                                maxLength="19"
                                                className="border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                required
                                            />
                                            <input
                                                type="text"
                                                name="cardName"
                                                placeholder="Nombre en la tarjeta"
                                                value={formData.cardName}
                                                onChange={handleInputChange}
                                                className="border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                required
                                            />
                                            <div className="grid grid-cols-2 gap-3">
                                                <input
                                                    type="text"
                                                    name="cardExpiry"
                                                    placeholder="MM/AA"
                                                    value={formData.cardExpiry}
                                                    onChange={handleExpiryChange}
                                                    maxLength="5"
                                                    className="border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                    required
                                                />
                                                <input
                                                    type="text"
                                                    name="cardCVV"
                                                    placeholder="CVV"
                                                    value={formData.cardCVV}
                                                    onChange={handleInputChange}
                                                    maxLength="4"
                                                    className="border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                    required
                                                />
                                            </div>
                                            <select
                                                name="installments"
                                                value={formData.installments}
                                                onChange={handleInputChange}
                                                className="border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            >
                                                <option value="1">1 pago - ${cartTotal.toLocaleString('es-MX')}</option>
                                                <option value="3">3 MSI - ${(cartTotal / 3).toFixed(2)}/mes</option>
                                                <option value="6">6 MSI - ${(cartTotal / 6).toFixed(2)}/mes</option>
                                                <option value="9">9 MSI - ${(cartTotal / 9).toFixed(2)}/mes</option>
                                                <option value="12">12 MSI - ${(cartTotal / 12).toFixed(2)}/mes</option>
                                            </select>
                                        </div>
                                    </div>
                                )}

                                <label className="flex items-center gap-3 p-4 border-2 rounded-lg cursor-pointer hover:bg-gray-50 transition">
                                    <input
                                        type="radio"
                                        name="paymentMethod"
                                        value="paypal"
                                        checked={formData.paymentMethod === 'paypal'}
                                        onChange={handleInputChange}
                                        className="w-4 h-4"
                                    />
                                    <Store className="text-blue-600" />
                                    <span className="font-medium">PayPal</span>
                                </label>

                                {/* Formulario de PayPal */}
                                {formData.paymentMethod === 'paypal' && (
                                    <div className="ml-11 p-4 bg-blue-50 rounded-lg space-y-3">
                                        <input
                                            type="email"
                                            name="paypalEmail"
                                            placeholder="Correo electrónico de PayPal"
                                            value={formData.paypalEmail}
                                            onChange={handleInputChange}
                                            className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            required
                                        />
                                        <p className="text-sm text-gray-600">
                                            Serás redirigido a PayPal para completar el pago de forma segura.
                                        </p>
                                    </div>
                                )}

                                <label className="flex items-center gap-3 p-4 border-2 rounded-lg cursor-pointer hover:bg-gray-50 transition">
                                    <input
                                        type="radio"
                                        name="paymentMethod"
                                        value="transfer"
                                        checked={formData.paymentMethod === 'transfer'}
                                        onChange={handleInputChange}
                                        className="w-4 h-4"
                                    />
                                    <Landmark className="text-blue-600" />
                                    <span className="font-medium">Transferencia/Depósito Bancario</span>
                                </label>

                                {/* Formulario de Transferencia */}
                                {formData.paymentMethod === 'transfer' && (
                                    <div className="ml-11 p-4 bg-blue-50 rounded-lg space-y-3">
                                        <select
                                            name="transferBank"
                                            value={formData.transferBank}
                                            onChange={handleInputChange}
                                            className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            required
                                        >
                                            <option value="">Selecciona tu banco</option>
                                            <option value="bbva">BBVA</option>
                                            <option value="santander">Santander</option>
                                            <option value="banorte">Banorte</option>
                                            <option value="hsbc">HSBC</option>
                                            <option value="banamex">Banamex</option>
                                            <option value="scotiabank">Scotiabank</option>
                                        </select>
                                        <div className="bg-white border border-blue-200 rounded-lg p-3 text-sm">
                                            <p className="font-semibold mb-2">Datos para transferencia:</p>
                                            <p><strong>Banco:</strong> BBVA</p>
                                            <p><strong>Cuenta:</strong> 0123456789</p>
                                            <p><strong>CLABE:</strong> 012345678901234567</p>
                                            <p><strong>Beneficiario:</strong> Tech Hub MX SA de CV</p>
                                            <p className="text-blue-600 mt-2">
                                                * Envía tu comprobante al correo: pagos@techhubmx.com
                                            </p>
                                        </div>
                                        <input
                                            type="text"
                                            name="transferReference"
                                            placeholder="Referencia/Número de confirmación (opcional)"
                                            value={formData.transferReference}
                                            onChange={handleInputChange}
                                            className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        />
                                    </div>
                                )}

                                <label className="flex items-center gap-3 p-4 border-2 rounded-lg cursor-pointer hover:bg-gray-50 transition">
                                    <input
                                        type="radio"
                                        name="paymentMethod"
                                        value="store"
                                        checked={formData.paymentMethod === 'store'}
                                        onChange={handleInputChange}
                                        className="w-4 h-4"
                                    />
                                    <Building2 className="text-blue-600" />
                                    <span className="font-medium">Pagar en Tienda Física</span>
                                </label>

                                {/* Formulario de Pago en Tienda */}
                                {formData.paymentMethod === 'store' && (
                                    <div className="ml-11 p-4 bg-blue-50 rounded-lg space-y-3">
                                        <select
                                            name="storeLocation"
                                            value={formData.storeLocation}
                                            onChange={handleInputChange}
                                            className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            required
                                        >
                                            <option value="">Selecciona sucursal</option>
                                            <option value="culiacan-centro">Culiacán - Centro</option>
                                            <option value="culiacan-forum">Culiacán - Forum</option>
                                            <option value="culiacan-altama">Culiacán - Altama</option>
                                        </select>
                                        <input
                                            type="date"
                                            name="preferredDate"
                                            value={formData.preferredDate}
                                            onChange={handleInputChange}
                                            min={new Date().toISOString().split('T')[0]}
                                            className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        />
                                        <div className="bg-white border border-blue-200 rounded-lg p-3 text-sm">
                                            <p className="font-semibold mb-2">Información importante:</p>
                                            <p>• Reservaremos tu pedido por 48 horas</p>
                                            <p>• Trae tu número de orden al momento de pagar</p>
                                            <p>• Acepta efectivo y tarjetas</p>
                                            <p>• Puedes probar el producto en nuestro showroom</p>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Order Summary */}
                        <div className="bg-gray-50 p-4 rounded-lg">
                            <h3 className="font-semibold text-lg mb-3">Resumen del Pedido</h3>
                            <div className="space-y-2">
                                {cart.map(item => (
                                    <div key={item.id} className="flex justify-between text-sm">
                                        <span>{item.name} x{item.quantity}</span>
                                        <span>${(item.price * item.quantity).toLocaleString('es-MX')}</span>
                                    </div>
                                ))}
                                <div className="border-t pt-2 mt-2">
                                    <div className="flex justify-between text-sm">
                                        <span>Subtotal</span>
                                        <span>${cartTotal.toLocaleString('es-MX')}</span>
                                    </div>
                                    <div className="flex justify-between text-sm text-green-600">
                                        <span>Envío</span>
                                        <span>GRATIS</span>
                                    </div>
                                    {formData.paymentMethod === 'card' && formData.installments !== '1' && (
                                        <div className="flex justify-between text-sm text-blue-600">
                                            <span>{formData.installments} meses sin intereses</span>
                                            <span>${(cartTotal / parseInt(formData.installments)).toFixed(2)}/mes</span>
                                        </div>
                                    )}
                                    <div className="flex justify-between font-bold text-lg mt-2">
                                        <span>Total</span>
                                        <span className="text-blue-600">${cartTotal.toLocaleString('es-MX')}</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition font-semibold text-lg"
                        >
                            Confirmar Pedido
                        </button>

                        <p className="text-xs text-gray-500 text-center">
                            Al confirmar tu pedido aceptas nuestros términos y condiciones. Todos los productos incluyen garantía oficial y derecho a devolución gratuita durante 30 días.
                        </p>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Checkout;