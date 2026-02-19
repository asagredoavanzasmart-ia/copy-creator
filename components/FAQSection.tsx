import React, { useState } from 'react';
import { SectionContent, FAQItem } from '../types';
import { SectionHeader } from './SectionHeader';
import { ChevronDownIcon, ChevronUpIcon, PlusCircleIcon, TrashIcon } from '@heroicons/react/24/outline';
import { EditableText } from './EditableText';

interface FAQItemWithID extends FAQItem {
  id: string;
}

interface FAQSectionProps {
  content: SectionContent;
  faqs: FAQItem[];
}

export const FAQSection: React.FC<FAQSectionProps> = ({ content, faqs: initialFaqs }) => {
  const [faqs, setFaqs] = useState<FAQItemWithID[]>(initialFaqs.map((f, i) => ({ ...f, id: `faq-${i}` })));
  const [openIndex, setOpenIndex] = useState<string | null>(null);

  const toggleFAQ = (id: string) => {
    setOpenIndex(prevId => (prevId === id ? null : id));
  };

  const addFAQ = (index: number) => {
    const newFAQ: FAQItemWithID = {
      id: `faq-${Date.now()}`,
      question: 'Nueva Pregunta',
      answer: 'Nueva Respuesta'
    };
    const newFaqs = [...faqs];
    newFaqs.splice(index + 1, 0, newFAQ);
    setFaqs(newFaqs);
  };

  const removeFAQ = (index: number) => {
    if (faqs.length <= 1) return;
    const newFaqs = [...faqs];
    newFaqs.splice(index, 1);
    setFaqs(newFaqs);
  };

  return (
    <section id="faq" className="py-16 md:py-24 bg-gray-100 transition-colors duration-300">
      <SectionHeader
        preTitle={content.preTitle}
        title={content.title}
        postTitle={content.postTitle}
        id="seccion-preguntas-frecuentes"
      />
      <div className="max-w-4xl mx-auto px-4 mt-8 space-y-4">
        {faqs.map((faq, index) => (
          <div
            key={faq.id}
            className="group relative bg-white rounded-lg overflow-hidden border border-gray-200 transition-shadow hover:shadow-md"
          >
            <div className="w-full px-6 py-4 flex justify-between items-center text-left cursor-pointer" onClick={() => toggleFAQ(faq.id)}>
              <div className="flex-grow pr-4" onClick={(e) => e.stopPropagation()}>
                <EditableText
                  initialText={faq.question}
                  className="text-lg font-semibold text-darkText"
                  tag="h3"
                  multiline
                />
              </div>
              <button
                className="focus:outline-none"
                aria-expanded={openIndex === faq.id}
              >
                {openIndex === faq.id ? (
                  <ChevronUpIcon className="h-6 w-6 text-primary" />
                ) : (
                  <ChevronDownIcon className="h-6 w-6 text-gray-500" />
                )}
              </button>
            </div>

            {openIndex === faq.id && (
              <div id={`faq-answer-${faq.id}`} className="px-6 pb-4 pt-2 border-t border-gray-200 cursor-auto" onClick={(e) => e.stopPropagation()}>
                <div>
                  <EditableText
                    initialText={faq.answer}
                    className="text-gray-700 text-base"
                    tag="p"
                    multiline
                    enableCharLimit={false}
                  />
                </div>
              </div>
            )}

            {/* Hover Controls (Add / Remove) */}
            <div className="absolute top-2 right-12 opacity-0 group-hover:opacity-100 transition-opacity flex space-x-1 bg-white/80 p-1 rounded backdrop-blur-sm">
              <button
                onClick={(e) => { e.stopPropagation(); addFAQ(index); }}
                className="p-1 bg-blue-100 text-blue-600 rounded-full hover:bg-blue-200 transition-colors shadow-sm"
                title="Agregar pregunta debajo"
              >
                <PlusCircleIcon className="h-4 w-4" />
              </button>
              {faqs.length > 1 && (
                <button
                  onClick={(e) => { e.stopPropagation(); removeFAQ(index); }}
                  className="p-1 bg-red-100 text-red-600 rounded-full hover:bg-red-200 transition-colors shadow-sm"
                  title="Eliminar esta pregunta"
                >
                  <TrashIcon className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
