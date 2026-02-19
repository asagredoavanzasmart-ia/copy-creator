import React from 'react';
import { SectionContent } from '../types';
import { EditableText } from './EditableText';

interface RestPhraseSectionProps {
  content: SectionContent;
}

export const RestPhraseSection: React.FC<RestPhraseSectionProps> = ({ content }) => {
  return (
    <section id="frase-descanso" className="py-16 md:py-24 bg-white text-darkText flex items-center justify-center transition-colors duration-300">
      <div className="max-w-4xl mx-auto text-center px-4">
        <div className="mb-4">
          <EditableText
            initialText={`"${content.title}"`}
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-darkText leading-tight mb-4"
            tag="h2"
            multiline
          />
        </div>
        {content.postTitle && (
          <EditableText
            initialText={content.postTitle}
            className="text-lg md:text-xl text-gray-500 font-normal leading-relaxed"
            tag="p"
            multiline
          />
        )}
        {/* Brochure Suggestion Removed as requested */}
      </div>
    </section>
  );
};
