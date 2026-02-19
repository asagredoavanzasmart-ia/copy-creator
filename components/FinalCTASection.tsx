import React from 'react';
import { SectionContent } from '../types';
import { SectionHeader } from './SectionHeader';
import { Button } from './Button';
import { EditableText } from './EditableText';

interface FinalCTASectionProps {
  content: SectionContent;
}

export const FinalCTASection: React.FC<FinalCTASectionProps> = ({ content }) => {
  return (
    <section id="final-cta" className="py-20 md:py-32 bg-gray-100 text-darkText flex items-center justify-center transition-colors duration-300">
      <div className="max-w-4xl mx-auto text-center px-4">
        <SectionHeader
          preTitle={content.preTitle}
          title={content.title}
          postTitle={content.postTitle}
          textAlign="center"
        />
        {content.ctaText && (
          <Button
            href={content.ctaLink || undefined}
            color={content.buttonColor || 'primary'}
            className="mt-10 shadow-none border-2"
          >
            <EditableText
              initialText={content.ctaText}
              tag="span"
              className="cursor-text"
              enableAI={false}
            />
          </Button>
        )}
      </div>
    </section>
  );
};
