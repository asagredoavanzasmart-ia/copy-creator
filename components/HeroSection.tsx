import React from 'react';
import { SectionContent } from '../types';
import { Button } from './Button';
import { SectionHeader } from './SectionHeader';
import { EditableText } from './EditableText';
import { PlayIcon } from '@heroicons/react/24/solid';

interface HeroSectionProps {
  content: SectionContent;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ content }) => {
  return (
    <section id="hero" className="relative py-24 md:py-32 bg-white flex items-center min-h-[700px]">
      <div className="max-w-screen-xl mx-auto px-6 md:px-16 w-full grid grid-cols-1 lg:grid-cols-[1.75fr_1fr] gap-20 items-center">
        {/* Left Column: Text Content */}
        <div className="flex flex-col items-start text-left">
          <SectionHeader
            preTitle={content.preTitle}
            title={content.title}
            postTitle={content.postTitle}
            textAlign="left"
            titleTag="h1"
          />
          {/* Note: Hero description might be part of SectionHeader postTitle, but if there was extra text here, we'd wrap it. 
              In this case, SectionHeader handles the main texts. */}
          {content.ctaText && (
            <div className="mt-2 ml-0 pl-4">
              <Button href={content.ctaLink || undefined} color="primary">
                <EditableText
                  initialText={content.ctaText}
                  tag="span"
                  className="cursor-text"
                  enableAI={true}
                />
              </Button>
            </div>
          )}
        </div>

        {/* Right Column: Video Placeholder */}
        <div className="flex justify-center items-center h-full">
          {/* Reduced size by ~20% (w-80 -> w-64, h-550 -> h-440) and removed hover effects */}
          <div className="relative w-64 h-[440px] bg-gray-50 rounded-[2.5rem] flex items-center justify-center border border-gray-200">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-sm border border-gray-100">
                <PlayIcon className="h-10 w-10 text-gray-400 ml-1" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};