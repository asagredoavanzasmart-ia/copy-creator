import React from 'react';
import { EditableText } from './EditableText';

interface SectionHeaderProps {
  preTitle?: string;
  title: string;
  postTitle?: string;
  id?: string;
  textAlign?: 'left' | 'center' | 'right';
  titleTag?: 'h1' | 'h2' | 'h3';
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  preTitle,
  title,
  postTitle,
  id,
  textAlign = 'center',
  titleTag = 'h2',
}) => {
  const alignmentClass = {
    left: 'text-left items-start',
    center: 'text-center items-center',
    right: 'text-right items-end',
  };

  const titleClasses = titleTag === 'h1'
    ? "text-4xl sm:text-5xl md:text-6xl font-extrabold text-darkText leading-tight mb-6"
    : "text-3xl sm:text-4xl md:text-5xl font-extrabold text-darkText leading-tight mb-4";

  return (
    <div id={id} className={`flex flex-col ${alignmentClass[textAlign]} ${textAlign === 'left' ? 'max-w-none' : 'max-w-3xl mx-auto'} px-4 py-8 md:py-12`}>
      {preTitle && (
        <EditableText
          initialText={preTitle}
          className="text-primary font-bold text-sm mb-2 animate-fade-in-down"
          tag="p"
        />
      )}
      <EditableText
        initialText={title}
        className={`${titleClasses} animate-fade-in-down`}
        tag={titleTag}
      />
      {postTitle && (
        <EditableText
          initialText={postTitle}
          className="text-lg md:text-xl text-gray-500 font-normal leading-relaxed animate-fade-in-down"
          tag="p"
        />
      )}
    </div>
  );
};
