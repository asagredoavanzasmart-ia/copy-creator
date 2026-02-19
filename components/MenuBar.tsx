import React, { useState, useEffect } from 'react';
import { ContactInfo, ThemeToggleProps } from '../types';
import { ChatBubbleOvalLeftEllipsisIcon, EnvelopeIcon, SunIcon, MoonIcon, Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';
import { EditableText } from './EditableText';
import { WhatsAppIcon } from './Button';

interface MenuBarProps {
    contactInfo: ContactInfo;
}

export const MenuBar: React.FC<MenuBarProps> = ({ contactInfo }) => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header
            className={`sticky top-0 z-40 transition-all duration-300 w-full border-b border-gray-200 ${isScrolled
                ? 'bg-white/95 backdrop-blur-sm py-2'
                : 'bg-white py-4'
                }`}
        >
            <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center">
                    {/* Left: Logo */}
                    <div className="flex-shrink-0 flex items-center space-x-3">
                        <div className="w-10 h-10 rounded-full bg-[#1a73e8] flex items-center justify-center shadow-sm">
                            <span className="text-white text-xs font-bold">L</span>
                        </div>
                        <EditableText
                            initialText="Logo"
                            className="text-xl font-bold text-gray-800 cursor-pointer"
                            tag="span"
                            enableAI={false}
                        />
                    </div>

                    {/* Right: Desktop Menu (WhatsApp, Email) */}
                    <div className="hidden md:flex items-center space-x-6">
                        <div className="flex items-center space-x-2 text-gray-700">
                            <WhatsAppIcon className="h-5 w-5 text-[#25D366]" />
                            <EditableText
                                initialText={contactInfo.whatsapp}
                                className="font-bold text-lg"
                                tag="span"
                                enableAI={false}
                            />
                        </div>

                        <div className="flex items-center space-x-2 text-gray-700">
                            <EnvelopeIcon className="h-5 w-5" />
                            <EditableText
                                initialText={contactInfo.email}
                                className="font-bold text-lg"
                                tag="span"
                                enableAI={false}
                            />
                        </div>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="text-gray-700 focus:outline-none"
                        >
                            {isMobileMenuOpen ? (
                                <XMarkIcon className="h-8 w-8" />
                            ) : (
                                <Bars3Icon className="h-8 w-8" />
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Dropdown */}
            {isMobileMenuOpen && (
                <div className="md:hidden bg-white shadow-lg border-t absolute w-full left-0">
                    <div className="px-4 pt-2 pb-6 space-y-4 flex flex-col items-center">
                        <a
                            href={contactInfo.whatsappLink}
                            className="flex items-center space-x-2 text-lg text-gray-800 py-2"
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            <ChatBubbleOvalLeftEllipsisIcon className="h-6 w-6" />
                            <span>{contactInfo.whatsapp}</span>
                        </a>
                        <a
                            href={contactInfo.emailLink}
                            className="flex items-center space-x-2 text-lg text-gray-800 py-2"
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            <EnvelopeIcon className="h-6 w-6" />
                            <span>{contactInfo.email}</span>
                        </a>
                    </div>
                </div>
            )}
        </header>
    );
};
