import React, { useState } from 'react';
import { SectionContent, Service } from '../types';
import { SectionHeader } from './SectionHeader';
import { Button } from './Button';
import { EditableText } from './EditableText';
import { ArrowRightIcon, PlusCircleIcon, TrashIcon } from '@heroicons/react/24/outline';

interface ServicesSectionProps {
  content: SectionContent;
  services: Service[];
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ content, services: initialServices }) => {
  const [services, setServices] = useState<Service[]>(initialServices);

  const addService = (index: number) => {
    if (services.length >= 6) return; // Max 6 Limit
    const newService: Service = {
      id: Date.now().toString(),
      title: 'Nuevo Servicio',
      description: 'Descripción breve del servicio...',
      image: '',
      buttonText: 'Más Información',
      buttonLink: '#'
    };
    const newServices = [...services];
    newServices.splice(index + 1, 0, newService);
    setServices(newServices);
  };

  const removeService = (index: number) => {
    if (services.length <= 1) return; // Min 1 Limit (User said "when there is only one it is perfect", so allow 1)
    const newServices = [...services];
    newServices.splice(index, 1);
    setServices(newServices);
  };

  // Custom Grid Logic Implementation
  const renderGrid = () => {
    const count = services.length;

    // Helper to render a single card
    const renderCard = (service: Service, index: number) => (
      <div
        key={service.id}
        className="group relative bg-white rounded-lg overflow-hidden
                   flex flex-col hover:bg-white hover:shadow-md transition duration-200
                   border border-gray-200 h-full w-full"
      >
        {service.image ? (
          <img
            src={service.image}
            alt={service.title}
            className="w-full h-48 object-cover"
          />
        ) : (
          <div className="w-full h-48 bg-gray-800 flex items-center justify-center">
            {/* Optional: Add an icon or just leave it dark as requested */}
          </div>
        )}
        <div className="p-6 flex flex-col flex-grow text-center">
          <div className="mb-2">
            <EditableText
              initialText={service.title}
              className="text-xl font-bold text-darkText"
              tag="h3"
            />
          </div>
          <div className="mb-6 flex-grow">
            <EditableText
              initialText={service.description}
              className="text-gray-600 text-sm leading-relaxed"
              tag="p"
              multiline
            />
          </div>

          <div className="mt-auto flex justify-center">
            {/* Brochure Button Removed - Just standard button here */}
            <Button href={service.buttonLink} variant="outlined" color="primary" icon={ArrowRightIcon}>
              <EditableText
                initialText={service.buttonText || "Más Información"}
                tag="span"
                className="cursor-text"
              />
            </Button>
          </div>
        </div>

        {/* Hover Controls */}
        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col space-y-1 bg-white/90 p-1 rounded shadow-sm z-10">
          {services.length < 6 && (
            <button onClick={(e) => { e.preventDefault(); addService(index); }} className="p-1 bg-blue-100 text-blue-600 rounded-full hover:bg-blue-200" title="Agregar servicio">
              <PlusCircleIcon className="h-4 w-4" />
            </button>
          )}
          {services.length > 1 && (
            <button onClick={(e) => { e.preventDefault(); removeService(index); }} className="p-1 bg-red-100 text-red-600 rounded-full hover:bg-red-200" title="Eliminar servicio">
              <TrashIcon className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    );

    // 1 Item
    if (count === 1) {
      return (
        <div className="max-w-md mx-auto">
          {renderCard(services[0], 0)}
        </div>
      );
    }

    // 2 Items: Centered
    if (count === 2) {
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {services.map((s, i) => renderCard(s, i))}
        </div>
      );
    }

    // 3 Items: Centered Horizontal
    if (count === 3) {
      return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {services.map((s, i) => renderCard(s, i))}
        </div>
      );
    }

    // 4 Items: 2 rows of 2 columns
    if (count === 4) {
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {services.map((s, i) => renderCard(s, i))}
        </div>
      );
    }

    // 5 Items: Top row 2 (centered), Bottom row 3
    if (count === 5) {
      return (
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Top Row: 2 items centered */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {renderCard(services[0], 0)}
            {renderCard(services[1], 1)}
          </div>
          {/* Bottom Row: 3 items */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {renderCard(services[2], 2)}
            {renderCard(services[3], 3)}
            {renderCard(services[4], 4)}
          </div>
        </div>
      );
    }

    // 6 Items: 2 rows of 3 columns
    if (count === 6) {
      return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {services.map((s, i) => renderCard(s, i))}
        </div>
      );
    }

    return null;
  };

  return (
    <section id="servicios" className="py-16 md:py-24 bg-gray-100 transition-colors duration-300">
      <SectionHeader
        preTitle={content.preTitle}
        title={content.title}
        postTitle={content.postTitle}
        id="seccion-servicios"
      />
      <div className="mt-8 px-4">
        {renderGrid()}
      </div>
    </section>
  );
};
