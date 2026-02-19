import React from 'react';
import { ContactInfo } from '../types';
import { MapPinIcon, ClockIcon } from '@heroicons/react/24/outline';
import { EditableText } from './EditableText';

interface HelloBarProps {
  contactInfo: ContactInfo;
}

export const HelloBar: React.FC<HelloBarProps> = ({ contactInfo }) => {
  return (
    <div className="bg-gray-900 text-white text-[13px] py-1.5 px-4 relative z-50">
      <div className="max-w-screen-xl mx-auto flex flex-col sm:flex-row justify-between items-center space-y-2 sm:space-y-0">
        {/* Address */}
        <div className="flex items-center space-x-2">
          <MapPinIcon className="h-4 w-4" />
          <EditableText
            initialText={contactInfo.address}
            className=""
            tag="span"
            enableAI={false}
            dark={true}
          />
        </div>

        {/* Hours */}
        <div className="flex items-center space-x-2">
          <ClockIcon className="h-4 w-4" />
          <EditableText
            initialText={contactInfo.hours[0]}
            className=""
            tag="span"
            enableAI={false}
            dark={true}
          />
        </div>
      </div>
    </div>
  );
};