import React, { useState, useEffect } from 'react';
import { SectionContent, Testimonial } from '../types';
import { SectionHeader } from './SectionHeader';
import { StarIcon, ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/solid';
import { PlusCircleIcon, TrashIcon } from '@heroicons/react/24/outline';
import { EditableText } from './EditableText';

interface TestimonialsSectionProps {
  content: SectionContent;
  testimonials: Testimonial[];
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({ content, testimonials: initialTestimonials }) => {
  const [testimonials, setTestimonials] = useState<Testimonial[]>(initialTestimonials);
  const [currentIndex, setCurrentIndex] = useState(0); // For carousel

  // Reset carousel index if list shrinks
  useEffect(() => {
    if (currentIndex >= testimonials.length) {
      setCurrentIndex(0);
    }
  }, [testimonials.length]);

  const addTestimonial = (index: number) => {
    if (testimonials.length >= 6) return;
    const newTestimonial: Testimonial = {
      name: 'Nuevo Cliente',
      title: 'Cargo / Empresa',
      quote: 'Escribe aquí el nuevo testimonio...',
      image: '/user-avatar.png',
    };
    const newTestimonials = [...testimonials];
    newTestimonials.splice(index + 1, 0, newTestimonial);
    setTestimonials(newTestimonials);
  };

  const removeTestimonial = (index: number) => {
    if (testimonials.length <= 2) return;
    const newTestimonials = [...testimonials];
    newTestimonials.splice(index, 1);
    setTestimonials(newTestimonials);
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  // Determine Layout Mode
  const isCarousel = testimonials.length > 4;
  const isCentered = testimonials.length === 2;
  const isTier3 = testimonials.length === 3;

  const renderCard = (testimonial: Testimonial, index: number) => (
    <div
      key={index}
      className={`relative group bg-white rounded-lg p-6 flex flex-col items-center text-center hover:shadow-md transition duration-200 border border-gray-200 h-full ${isCarousel ? 'mx-4' : ''}`}
    >
      {/* Review Number Indicator */}
      <div className="absolute top-2 left-2 bg-gray-100 text-gray-500 text-xs font-bold px-2 py-1 rounded">
        #{index + 1}
      </div>

      <img
        src={testimonial.image}
        alt={`Foto de ${testimonial.name}`}
        className="w-20 h-20 rounded-full object-cover mb-4 border border-gray-200"
      />
      <div className="text-gray-600 italic mb-4 text-sm leading-relaxed w-full flex-grow">
        <EditableText
          initialText={`"${testimonial.quote}"`}
          className=""
          tag="p"
          multiline
        />
      </div>
      <div className="flex space-x-1 mb-3">
        {[...Array(5)].map((_, i) => (
          <StarIcon key={i} className="h-5 w-5 text-yellow-400" />
        ))}
      </div>
      <div className="mb-1">
        <EditableText
          initialText={testimonial.name}
          className="text-base font-bold text-darkText"
          tag="h3"
          enableAI={false}
        />
      </div>
      <div>
        <EditableText
          initialText={testimonial.title}
          className="text-sm text-primary font-medium"
          tag="p"
          enableAI={false}
        />
      </div>

      {/* Hover Controls (Add / Remove) */}
      <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col space-y-1 bg-white/90 p-1 rounded shadow-sm z-10">
        {testimonials.length < 6 && (
          <button
            onClick={() => addTestimonial(index)}
            className="p-1 bg-blue-100 text-blue-600 rounded-full hover:bg-blue-200 transition-colors"
            title="Agregar testimonio"
          >
            <PlusCircleIcon className="h-4 w-4" />
          </button>
        )}
        {testimonials.length > 2 && (
          <button
            onClick={() => removeTestimonial(index)}
            className="p-1 bg-red-100 text-red-600 rounded-full hover:bg-red-200 transition-colors"
            title="Eliminar testimonio"
          >
            <TrashIcon className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );

  return (
    <section id="testimonios" className="py-16 md:py-24 bg-white transition-colors duration-300">
      <SectionHeader
        preTitle={content.preTitle}
        title={content.title}
        postTitle={content.postTitle}
        id="seccion-testimonios"
      />

      <div className="max-w-7xl mx-auto px-4 mt-12 w-full">
        {isCarousel ? (
          <div className="relative flex flex-col items-center justify-center space-y-8">
            {/* Carousel Content */}
            <div className="w-full relative flex items-center justify-center">
              <button
                onClick={prevSlide}
                className="absolute -left-4 md:-left-12 z-10 p-2 bg-white rounded-full shadow-md hover:bg-gray-100 border border-gray-200 text-gray-600 hover:text-primary transition-colors"
              >
                <ChevronLeftIcon className="h-6 w-6" />
              </button>

              <div className="w-full overflow-hidden px-4 md:px-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {[0, 1, 2].map(offset => {
                    const index = (currentIndex + offset) % testimonials.length;
                    return renderCard(testimonials[index], index);
                  })}
                </div>
              </div>

              <button
                onClick={nextSlide}
                className="absolute -right-4 md:-right-12 z-10 p-2 bg-white rounded-full shadow-md hover:bg-gray-100 border border-gray-200 text-gray-600 hover:text-primary transition-colors"
              >
                <ChevronRightIcon className="h-6 w-6" />
              </button>
            </div>

            {/* Dots & Counter */}
            <div className="flex flex-col items-center space-y-2">
              <div className="flex space-x-2">
                {testimonials.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => goToSlide(idx)}
                    className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${idx === currentIndex
                      ? 'bg-primary scale-110'
                      : 'bg-gray-300 hover:bg-gray-400'
                      }`}
                  />
                ))}
              </div>
              <div className="text-xs text-gray-400 font-medium">
                {currentIndex + 1} / {testimonials.length}
              </div>
            </div>

          </div>
        ) : (
          <div className={`grid gap-8 ${isCentered ? 'grid-cols-1 md:grid-cols-2 max-w-4xl mx-auto' :
            isTier3 ? 'grid-cols-1 md:grid-cols-3 max-w-6xl mx-auto' :
              'grid-cols-1 md:grid-cols-2 lg:grid-cols-4'
            }`}
          >
            {testimonials.map((testimonial, index) => renderCard(testimonial, index))}
          </div>
        )}
      </div>
    </section>
  );
};
