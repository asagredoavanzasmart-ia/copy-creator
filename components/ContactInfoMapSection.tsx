import React, { useState } from 'react';
import { SectionContent, ContactItem } from '../types';
import { CONTACT_INFO_DATA, CONTACT_INFO_SECTION_CONTENT } from '../constants';
import { EditableText } from './EditableText';
import { MapPinIcon, PhoneIcon, EnvelopeIcon, ClockIcon, PlusCircleIcon, TrashIcon } from '@heroicons/react/24/outline';
import { SectionHeader } from './SectionHeader';

interface ContactInfoMapSectionProps {
    content?: SectionContent;
}

export const ContactInfoMapSection: React.FC<ContactInfoMapSectionProps> = ({ content }) => {
    const sectionContent = content || CONTACT_INFO_SECTION_CONTENT;
    const [items, setItems] = useState<ContactItem[]>(CONTACT_INFO_DATA.items || []);

    const addItem = (index: number) => {
        const newItem: ContactItem = {
            id: `contact-${Date.now()}`,
            label: 'Nuevo Título',
            value: 'Nueva Información',
            iconType: 'address'
        };
        const newItems = [...items];
        newItems.splice(index + 1, 0, newItem);
        setItems(newItems);
    };

    const removeItem = (id: string) => {
        // Minimum phone and email check logic could be more complex, 
        // but for now let's just allow removing as long as there's more than 2 items
        if (items.length <= 2) return;
        setItems(items.filter(item => item.id !== id));
    };

    const getIcon = (type: string) => {
        switch (type) {
            case 'address': return <MapPinIcon className="h-6 w-6 text-primary mt-1 shrink-0" />;
            case 'phone': return <PhoneIcon className="h-6 w-6 text-primary mt-1 shrink-0" />;
            case 'email': return <EnvelopeIcon className="h-6 w-6 text-primary mt-1 shrink-0" />;
            case 'clock': return <ClockIcon className="h-6 w-6 text-primary mt-1 shrink-0" />;
            default: return <MapPinIcon className="h-6 w-6 text-primary mt-1 shrink-0" />;
        }
    };

    return (
        <section className="py-16 bg-white border-t border-gray-100">
            <div className="max-w-6xl mx-auto px-6 mb-12 text-center">
                <SectionHeader
                    preTitle={sectionContent.preTitle}
                    title={sectionContent.title}
                    postTitle={sectionContent.postTitle}
                    textAlign="center"
                    id="info-contacto-header"
                />
            </div>

            <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-stretch">

                {/* Contact Details */}
                <div className="space-y-8 flex flex-col justify-center">
                    {items.map((item, index) => (
                        <div key={item.id} className="group relative flex items-start space-x-4">
                            {getIcon(item.iconType)}
                            <div className="flex-grow">
                                <EditableText
                                    initialText={item.label}
                                    className="text-lg font-bold text-darkText mb-1 block"
                                    tag="h4"
                                    enableAI={false}
                                />
                                <EditableText
                                    initialText={item.value}
                                    className="text-gray-600 block"
                                    tag="p"
                                    multiline
                                    enableAI={false}
                                />
                            </div>

                            {/* Controls */}
                            <div className="absolute -right-8 top-0 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col space-y-1">
                                <button
                                    onClick={() => addItem(index)}
                                    className="p-1 bg-blue-100 text-blue-600 rounded-full hover:bg-blue-200"
                                    title="Agregar item"
                                >
                                    <PlusCircleIcon className="h-4 w-4" />
                                </button>
                                {items.length > 2 && (
                                    <button
                                        onClick={() => removeItem(item.id)}
                                        className="p-1 bg-red-100 text-red-600 rounded-full hover:bg-red-200"
                                        title="Eliminar item"
                                    >
                                        <TrashIcon className="h-4 w-4" />
                                    </button>
                                )}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Map */}
                <div className="w-full min-h-[320px] bg-gray-100 rounded-lg overflow-hidden shadow-sm border border-gray-200">
                    <iframe
                        src={CONTACT_INFO_DATA.mapEmbedUrl}
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="Mapa de Ubicación"
                    ></iframe>
                </div>

            </div>
        </section>
    );
};
