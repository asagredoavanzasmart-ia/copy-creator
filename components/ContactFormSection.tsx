import React, { useState } from 'react';
import { SectionContent } from '../types';
import { Button } from './Button';
import { EditableText } from './EditableText';
import {
  CONTACT_FORM_SECTION_CONTENT, CONTACT_FORM_PROMPT_TEXT, CONTACT_INFO_DATA,
  CONTACT_BENEFITS_COLUMN_TITLE, CONTACT_BENEFITS_COLUMN_SUBTITLE, CONTACT_BENEFITS_LIST_DATA
} from '../constants';
import { CheckCircleIcon, ChevronDownIcon, PlusCircleIcon, TrashIcon } from '@heroicons/react/24/outline';

interface ContactFormSectionProps {
}

interface MockField {
  id: string;
  type: 'text' | 'tel' | 'email' | 'textarea';
  placeholder: string;
}

interface MockBenefit {
  id: string;
  text: string;
}

export const ContactFormSection: React.FC<ContactFormSectionProps> = () => {
  // Mock fields state for the "design tool" functionality
  const [fields, setFields] = useState<MockField[]>([
    { id: '1', type: 'text', placeholder: 'Nombre' },
    { id: '2', type: 'tel', placeholder: 'WhatsApp' },
    { id: '3', type: 'email', placeholder: 'Email' },
    { id: '4', type: 'textarea', placeholder: 'Mensaje' },
  ]);

  // Benefit list state
  const [benefits, setBenefits] = useState<MockBenefit[]>(
    CONTACT_BENEFITS_LIST_DATA.map((text, i) => ({ id: i.toString(), text }))
  );

  const addField = (index: number) => {
    const newField: MockField = {
      id: Date.now().toString(),
      type: 'text',
      placeholder: 'Nuevo Campo'
    };
    const newFields = [...fields];
    newFields.splice(index + 1, 0, newField);
    setFields(newFields);
  };

  const removeField = (index: number) => {
    if (fields.length <= 1) return; // Prevent removing the last field
    const newFields = [...fields];
    newFields.splice(index, 1);
    setFields(newFields);
  };

  const addBenefit = (index: number) => {
    const newBenefit: MockBenefit = {
      id: `benefit-${Date.now()}`,
      text: 'Nuevo Beneficio'
    };
    const newBenefits = [...benefits];
    newBenefits.splice(index + 1, 0, newBenefit);
    setBenefits(newBenefits);
  };

  const removeBenefit = (index: number) => {
    if (benefits.length <= 1) return;
    const newBenefits = [...benefits];
    newBenefits.splice(index, 1);
    setBenefits(newBenefits);
  };

  const inputClasses = `
    w-full px-4 py-3 border border-gray-200 rounded-lg shadow-sm
    bg-gray-50 text-gray-900
    cursor-text
    transition-colors duration-200
    text-base
    relative
  `;

  return (
    <section id="contact" className="pt-12 pb-20 md:pb-32 bg-gray-100 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16">

        {/* Columna Izquierda: Titular y Lista de Beneficios */}
        <div className="p-4 space-y-8 flex flex-col items-start justify-center h-full">
          {/* Restored Titles */}
          <div className="mb-4 w-full">
            <EditableText
              initialText="Contáctanos Hoy Mismo"
              className="text-primary font-bold text-sm mb-2"
              tag="p"
            />
            <EditableText
              initialText={CONTACT_BENEFITS_COLUMN_TITLE}
              className="text-3xl lg:text-4xl font-extrabold text-darkText leading-tight mb-4"
              tag="h2"
            />
          </div>

          <EditableText
            initialText={CONTACT_BENEFITS_COLUMN_SUBTITLE}
            className="text-lg text-gray-500 font-normal leading-relaxed"
            tag="p"
          />
          <ul className="space-y-4 w-full">
            {benefits.map((benefit, index) => (
              <li key={benefit.id} className="relative group/benefit flex items-start space-x-3 text-base text-gray-600">
                <CheckCircleIcon className="h-6 w-6 text-accent mt-0.5 flex-shrink-0" />
                <div className="flex-grow">
                  <EditableText
                    initialText={benefit.text}
                    className=""
                    tag="span"
                  />
                </div>

                {/* Hover Controls (Add / Remove) for Benefits */}
                <div className="absolute top-1/2 -translate-y-1/2 -right-8 opacity-0 group-hover/benefit:opacity-100 transition-opacity flex flex-col space-y-1">
                  <button
                    onClick={() => addBenefit(index)}
                    className="p-1 bg-blue-100 text-blue-600 rounded-full hover:bg-blue-200 transition-colors shadow-sm"
                    title="Agregar beneficio debajo"
                  >
                    <PlusCircleIcon className="h-4 w-4" />
                  </button>
                  {benefits.length > 1 && (
                    <button
                      onClick={() => removeBenefit(index)}
                      className="p-1 bg-red-100 text-red-600 rounded-full hover:bg-red-200 transition-colors shadow-sm"
                      title="Eliminar este beneficio"
                    >
                      <TrashIcon className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Columna Derecha: Formulario de Contacto (MOCKUP INTERACTIVO) */}
        <div className="bg-white p-8 md:p-10 rounded-lg text-center flex flex-col items-center justify-center space-y-6 h-full border border-gray-200">
          <div className="space-y-2 mt-12 w-full">
            <EditableText
              initialText={CONTACT_FORM_SECTION_CONTENT.title}
              className="text-2xl lg:text-3xl font-extrabold text-darkText leading-tight mb-2"
              tag="h3"
            />
            <EditableText
              initialText={CONTACT_FORM_SECTION_CONTENT.postTitle}
              className="text-base text-gray-500 font-normal"
              tag="p"
            />
          </div>

          <div className="w-full max-w-sm">
            <Button
              href={CONTACT_INFO_DATA.whatsappLink}
              color="whatsapp"
              className="w-full text-lg py-3 px-6 font-bold"
            >
              <EditableText
                initialText="Hablemos por WhatsApp"
                tag="span"
                className="cursor-text"
                enableAI={true}
              />
            </Button>
          </div>

          <div className="w-full max-w-sm pt-4">
            <EditableText
              initialText={CONTACT_FORM_PROMPT_TEXT}
              className="text-base text-gray-600 leading-relaxed mb-2"
              tag="p"
            />
            <div className="flex justify-center mb-6">
              <ChevronDownIcon className="h-6 w-6 text-gray-400 animate-bounce" />
            </div>

            {/* Lista Interactiva de Campos */}
            <div className="space-y-4 w-full text-left">
              {fields.map((field, index) => (
                <div key={field.id} className="relative group/field">
                  {/* Mock Input Container */}
                  <div className={`${inputClasses} ${field.type === 'textarea' ? 'h-32 items-start flex' : ''}`}>
                    <span className="text-gray-500 w-full block">
                      <EditableText
                        initialText={field.placeholder}
                        tag="span"
                        className="w-full block"
                      />
                    </span>
                  </div>

                  {/* Hover Controls (Add / Remove) */}
                  <div className="absolute top-1/2 -translate-y-1/2 -right-12 opacity-0 group-hover/field:opacity-100 transition-opacity flex flex-col space-y-2">
                    <button
                      onClick={() => addField(index)}
                      className="p-1.5 bg-blue-100 text-blue-600 rounded-full hover:bg-blue-200 transition-colors shadow-sm"
                      title="Agregar campo debajo"
                    >
                      <PlusCircleIcon className="h-5 w-5" />
                    </button>
                    {fields.length > 1 && (
                      <button
                        onClick={() => removeField(index)}
                        className="p-1.5 bg-red-100 text-red-600 rounded-full hover:bg-red-200 transition-colors shadow-sm"
                        title="Eliminar este campo"
                      >
                        <TrashIcon className="h-5 w-5" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6">
              {/* FIXED: variant 'solid' is invalid, changed to 'filled' which is correct */}
              <Button
                variant="filled"
                color="primary"
                className="w-full"
                onClick={(e) => e.preventDefault()}
              >
                <EditableText
                  initialText="Enviar Mensaje"
                  className="font-bold text-white"
                  tag="span"
                  enableAI={true}
                />
              </Button>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};