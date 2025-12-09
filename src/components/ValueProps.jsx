import React from 'react';
import { Shield, Truck, CreditCard, RotateCcw } from 'lucide-react';

const ValueProps = () => {
    const benefits = [
        {
            icon: Shield,
            title: '100% Original',
            description: 'Con garantía oficial'
        },
        {
            icon: Truck,
            title: 'Envío Rápido',
            description: '24-48 horas'
        },
        {
            icon: CreditCard,
            title: 'Hasta 12 MSI',
            description: 'Sin intereses'
        },
        {
            icon: RotateCcw,
            title: 'Devolución',
            description: '30 días gratis'
        }
    ];

    return (
        <div className="bg-white py-6 shadow-sm">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {benefits.map((benefit, index) => {
                        const Icon = benefit.icon;
                        return (
                            <div key={index} className="flex items-center gap-3">
                                <Icon className="text-blue-600 flex-shrink-0" size={32} />
                                <div>
                                    <p className="font-semibold text-sm">{benefit.title}</p>
                                    <p className="text-xs text-gray-600">{benefit.description}</p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default ValueProps;