import React from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-white mt-16">
            <div className="container mx-auto px-4 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div>
                        <h3 className="text-xl font-bold mb-4">Tech Hub MX</h3>
                        <p className="text-gray-400 text-sm">
                            Tu tienda de confianza para tecnología original con garantía oficial.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-semibold mb-4">Atención al Cliente</h4>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li className="hover:text-white transition cursor-pointer">Seguimiento de pedido</li>
                            <li className="hover:text-white transition cursor-pointer">Devoluciones</li>
                            <li className="hover:text-white transition cursor-pointer">Garantías</li>
                            <li className="hover:text-white transition cursor-pointer">Preguntas frecuentes</li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold mb-4">Nuestra Tienda</h4>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li className="flex items-start gap-2">
                                <MapPin size={16} className="mt-1 flex-shrink-0" />
                                <span>Culiacán, Sinaloa, México</span>
                            </li>
                            <li className="flex items-center gap-2 hover:text-white transition cursor-pointer">
                                <Phone size={16} />
                                <span>667-123-4567</span>
                            </li>
                            <li className="flex items-center gap-2 hover:text-white transition cursor-pointer">
                                <Mail size={16} />
                                <span>contacto@techhubmx.com</span>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold mb-4">Horarios</h4>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li>Lun - Vie: 10:00 - 20:00</li>
                            <li>Sábado: 10:00 - 18:00</li>
                            <li>Domingo: 11:00 - 15:00</li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
                    <p>&copy; 2024 Tech Hub MX. Todos los derechos reservados.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;