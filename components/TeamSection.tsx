import React, { useState } from 'react';
import { SectionContent, TeamMember } from '../types';
import { SectionHeader } from './SectionHeader';
import { EditableText } from './EditableText';
import { PlusCircleIcon, TrashIcon } from '@heroicons/react/24/outline';

interface TeamSectionProps {
  content: SectionContent;
  teamMembers: TeamMember[];
}

export const TeamSection: React.FC<TeamSectionProps> = ({ content, teamMembers: initialMembers }) => {
  const [members, setMembers] = useState<TeamMember[]>(initialMembers);

  const addMember = (index: number) => {
    if (members.length >= 6) return; // Max 6 Limit

    const newMember: TeamMember = {
      name: 'Nuevo Miembro',
      role: 'Cargo / Especialidad',
      image: '/user-avatar.png',
      description: 'Breve descripción de su experiencia y rol en el equipo.',
    };
    const newMembers = [...members];
    newMembers.splice(index + 1, 0, newMember);
    setMembers(newMembers);
  };

  const removeMember = (index: number) => {
    if (members.length <= 1) return;
    const newMembers = [...members];
    newMembers.splice(index, 1);
    setMembers(newMembers);
  };

  const renderMemberCard = (member: TeamMember, index: number, isSingle: boolean = false) => (
    <div
      key={index}
      className={`relative group bg-white rounded-lg p-6 flex flex-col items-center text-center hover:shadow-md transition duration-200 border border-gray-200 w-full h-full ${isSingle ? 'border-none shadow-none md:flex-row md:text-left md:items-start md:space-x-12' : ''}`}
    >
      <img
        src={member.image}
        alt={`Foto de ${member.name}`}
        className={`${isSingle ? 'w-48 h-48 md:w-64 md:h-64' : 'w-28 h-28'} rounded-full object-cover mb-4 ${isSingle ? 'md:mb-0' : ''} border border-gray-200 flex-shrink-0`}
      />

      <div className={`flex flex-col ${isSingle ? 'md:justify-center w-full' : ''}`}>
        <div className="mb-1">
          <EditableText
            initialText={member.name}
            className={`font-bold text-darkText ${isSingle ? 'text-3xl' : 'text-lg'}`}
            tag="h3"
            enableAI={false}
          />
        </div>
        <div className="mb-2">
          <EditableText
            initialText={member.role}
            className={`text-primary font-bold uppercase tracking-wider ${isSingle ? 'text-lg' : 'text-sm'}`}
            tag="h4"
            enableAI={false}
          />
        </div>
        <div className={`w-full ${isSingle ? 'text-lg text-gray-600 mt-4' : 'text-center mt-2'}`}>
          <EditableText
            initialText={member.description}
            className="text-gray-600 text-sm whitespace-pre-line"
            tag="p"
            multiline
          />
        </div>
      </div>

      {/* Hover Controls */}
      <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col space-y-1 bg-white/90 p-1 rounded shadow-sm z-10">
        {members.length < 6 && (
          <button onClick={() => addMember(index)} className="p-1 bg-blue-100 text-blue-600 rounded-full hover:bg-blue-200">
            <PlusCircleIcon className="h-4 w-4" />
          </button>
        )}
        {members.length > 1 && (
          <button onClick={() => removeMember(index)} className="p-1 bg-red-100 text-red-600 rounded-full hover:bg-red-200">
            <TrashIcon className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );

  // Custom Grid Logic Implementation
  const renderGrid = () => {
    const count = members.length;

    // 1 Item: Personal Brand Layout
    if (count === 1) {
      return (
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-12">
            <EditableText
              initialText={content.title}
              className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-darkText leading-tight mb-4"
              tag="h2"
            />
          </div>
          {renderMemberCard(members[0], 0, true)}
        </div>
      );
    }

    // 2 Items: Centered
    if (count === 2) {
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {members.map((m, i) => (
            <div key={i} className="max-w-xs mx-auto w-full">
              {renderMemberCard(m, i)}
            </div>
          ))}
        </div>
      );
    }

    // 3 Items: Centered Horizontal
    if (count === 3) {
      return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {members.map((m, i) => (
            <div key={i} className="max-w-xs mx-auto w-full">
              {renderMemberCard(m, i)}
            </div>
          ))}
        </div>
      );
    }

    // 4 Items: 2 rows of 2 columns
    if (count === 4) {
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {members.map((m, i) => (
            <div key={i} className="max-w-xs mx-auto w-full">
              {renderMemberCard(m, i)}
            </div>
          ))}
        </div>
      );
    }

    // 5 Items: Top row 2 (centered), Bottom row 3
    if (count === 5) {
      return (
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Top Row: 2 items centered */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            <div className="max-w-xs mx-auto w-full">{renderMemberCard(members[0], 0)}</div>
            <div className="max-w-xs mx-auto w-full">{renderMemberCard(members[1], 1)}</div>
          </div>
          {/* Bottom Row: 3 items */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="max-w-xs mx-auto w-full">{renderMemberCard(members[2], 2)}</div>
            <div className="max-w-xs mx-auto w-full">{renderMemberCard(members[3], 3)}</div>
            <div className="max-w-xs mx-auto w-full">{renderMemberCard(members[4], 4)}</div>
          </div>
        </div>
      );
    }

    // 6 Items: 2 rows of 3 columns
    if (count === 6) {
      return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {members.map((m, i) => (
            <div key={i} className="max-w-xs mx-auto w-full">
              {renderMemberCard(m, i)}
            </div>
          ))}
        </div>
      );
    }

    return null;
  };

  // If count is 1, header is different loop inside renderGrid
  if (members.length === 1) {
    return (
      <section id="equipo" className="py-16 md:py-24 bg-gray-100 transition-colors duration-300">
        {renderGrid()}
      </section>
    );
  }

  return (
    <section id="equipo" className="py-16 md:py-24 bg-gray-100 transition-colors duration-300">
      <SectionHeader
        preTitle={content.preTitle}
        title={content.title}
        postTitle={content.postTitle}
        id="seccion-equipo-tecnico"
      />
      <div className="mt-8 px-4">
        {renderGrid()}
      </div>
    </section>
  );
};
