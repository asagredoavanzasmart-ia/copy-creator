import React, { useState } from 'react';
import { SectionContent, Bonus } from '../types';
import { SectionHeader } from './SectionHeader';
import { EditableText } from './EditableText';
import { PlusCircleIcon, TrashIcon, CheckCircleIcon } from '@heroicons/react/24/outline'; // Default icon for new items

interface BonusesGuaranteesSectionProps {
  content: SectionContent;
  bonuses: Bonus[];
}

export const BonusesGuaranteesSection: React.FC<BonusesGuaranteesSectionProps> = ({ content, bonuses: initialBonuses }) => {
  const [bonuses, setBonuses] = useState<Bonus[]>(initialBonuses);

  const addBonus = (index: number) => {
    // No explicit limit requested, but keeping 6 as a safe UI limit like others
    if (bonuses.length >= 6) return; // Max 6 Limit

    const newBonus: Bonus = {
      title: 'Nueva Característica',
      description: 'Descripción del beneficio o característica.',
      icon: <CheckCircleIcon className="h-8 w-8 text-primary" /> // Default icon
    };
    const newBonuses = [...bonuses];
    newBonuses.splice(index + 1, 0, newBonus);
    setBonuses(newBonuses);
  };

  const removeBonus = (index: number) => {
    if (bonuses.length <= 1) return;
    const newBonuses = [...bonuses];
    newBonuses.splice(index, 1);
    setBonuses(newBonuses);
  };

  // Custom Grid Logic Implementation (Same as Services)
  const renderGrid = () => {
    const count = bonuses.length;

    // Helper to render a single card
    const renderCard = (bonus: Bonus, index: number) => (
      <div
        key={index}
        className="group relative bg-white rounded-lg p-6 flex flex-col items-center text-center border border-gray-200 hover:shadow-md transition duration-200 h-full w-full"
      >
        <div className="mb-4 text-primary">
          {bonus.icon}
        </div>
        <div className="mb-2">
          <EditableText
            initialText={bonus.title}
            className="text-lg font-bold text-darkText"
            tag="h3"
          />
        </div>
        <div className="flex-grow">
          <EditableText
            initialText={bonus.description}
            className="text-gray-600 text-sm"
            tag="p"
            multiline
          />
        </div>

        {/* Hover Controls (Add / Remove) */}
        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col space-y-1 bg-white/90 p-1 rounded shadow-sm z-10">
          {bonuses.length < 6 && (
            <button onClick={(e) => { e.preventDefault(); addBonus(index); }} className="p-1 bg-blue-100 text-blue-600 rounded-full hover:bg-blue-200" title="Agregar característica">
              <PlusCircleIcon className="h-4 w-4" />
            </button>
          )}
          {bonuses.length > 1 && (
            <button onClick={(e) => { e.preventDefault(); removeBonus(index); }} className="p-1 bg-red-100 text-red-600 rounded-full hover:bg-red-200" title="Eliminar característica">
              <TrashIcon className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    );

    // 1 Item
    if (count === 1) {
      return (
        <div className="max-w-sm mx-auto">
          {renderCard(bonuses[0], 0)}
        </div>
      );
    }

    // 2 Items: Centered
    if (count === 2) {
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {bonuses.map((b, i) => renderCard(b, i))}
        </div>
      );
    }

    // 3 Items: Centered Horizontal
    if (count === 3) {
      return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {bonuses.map((b, i) => renderCard(b, i))}
        </div>
      );
    }

    // 4 Items: 2 rows of 2 columns
    if (count === 4) {
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {bonuses.map((b, i) => renderCard(b, i))}
        </div>
      );
    }

    // 5 Items: Top row 2 (centered), Bottom row 3
    if (count === 5) {
      return (
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Top Row: 2 items centered */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            {renderCard(bonuses[0], 0)}
            {renderCard(bonuses[1], 1)}
          </div>
          {/* Bottom Row: 3 items */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {renderCard(bonuses[2], 2)}
            {renderCard(bonuses[3], 3)}
            {renderCard(bonuses[4], 4)}
          </div>
        </div>
      );
    }

    // 6 Items: 2 rows of 3 columns
    if (count === 6) {
      return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {bonuses.map((b, i) => renderCard(b, i))}
        </div>
      );
    }

    return null;
  };

  return (
    <section id="bonos" className="py-16 md:py-24 bg-gray-100 transition-colors duration-300">
      <SectionHeader
        preTitle={content.preTitle}
        title={content.title}
        postTitle={content.postTitle}
        id="seccion-bonos-garantias"
      />
      <div className="mt-8 px-4">
        {renderGrid()}
      </div>
    </section>
  );
};
