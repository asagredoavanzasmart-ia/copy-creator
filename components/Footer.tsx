
import React from 'react';
import { EditableText } from './EditableText';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-50 text-gray-600 py-8 text-center transition-colors duration-300 border-t border-gray-200">
      <div className="max-w-6xl mx-auto px-4">
        <EditableText
          initialText="© 2026 AvanzaSmart. Todos los derechos reservados."
          className="text-sm font-medium"
          tag="p"
          enableAI={false}
        />
      </div>
    </footer>
  );
};

