import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { SparklesIcon, CheckIcon } from '@heroicons/react/24/outline';
import { AIPopup } from './AIPopup';

interface EditableTextProps {
    initialText: string | undefined;
    className?: string;
    tag?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span' | 'div';
    multiline?: boolean;
    enableAI?: boolean;
    dark?: boolean;
    enableCharLimit?: boolean;
}

export const EditableText: React.FC<EditableTextProps> = ({
    initialText = '',
    className = '',
    tag: Tag = 'p',
    multiline = false,
    enableAI = true,
    dark = false,
    enableCharLimit = true,
}) => {
    const [text, setText] = useState(initialText);
    const [isEditing, setIsEditing] = useState(false);
    const [showAIPopup, setShowAIPopup] = useState(false);
    const [toolbarCoords, setToolbarCoords] = useState({ top: 0, left: 0, showAbove: true });
    const elementRef = useRef<HTMLElement>(null);
    const textRef = useRef(initialText);

    useEffect(() => {
        setText(initialText);
        textRef.current = initialText;
        if (elementRef.current) {
            elementRef.current.innerText = initialText;
        }
    }, [initialText]);

    useEffect(() => {
        const handleCloseAll = () => {
            setShowAIPopup(false);
            setIsEditing(false);
        };
        window.addEventListener('close-all-ai', handleCloseAll);
        return () => window.removeEventListener('close-all-ai', handleCloseAll);
    }, []);

    // Update toolbar position
    useEffect(() => {
        if (isEditing && elementRef.current) {
            const updatePosition = () => {
                if (!elementRef.current) return;
                const rect = elementRef.current.getBoundingClientRect();
                const showAbove = rect.top > 60;

                setToolbarCoords({
                    top: showAbove ? rect.top : rect.bottom,
                    left: rect.left,
                    showAbove
                });
            };

            updatePosition();
            window.addEventListener('scroll', updatePosition);
            window.addEventListener('resize', updatePosition);
            return () => {
                window.removeEventListener('scroll', updatePosition);
                window.removeEventListener('resize', updatePosition);
            };
        }
    }, [isEditing]);

    useEffect(() => {
        if (isEditing && elementRef.current) {
            elementRef.current.focus();
        }
    }, [isEditing]);

    const handleOpenAI = () => {
        window.dispatchEvent(new CustomEvent('close-all-ai'));
        setTimeout(() => {
            setShowAIPopup(true);
            setIsEditing(true);
        }, 10);
    };

    const handleInput = (e: React.FormEvent<HTMLElement>) => {
        textRef.current = e.currentTarget.innerText;
    };

    const handleApplyAI = (newText: string) => {
        setText(newText);
        textRef.current = newText;
        if (elementRef.current) {
            elementRef.current.innerText = newText;
        }
    };

    const handleSave = () => {
        setText(textRef.current);
        setIsEditing(false);
    };

    const toolbar = isEditing && createPortal(
        <div
            style={{
                position: 'fixed',
                top: toolbarCoords.showAbove ? (toolbarCoords.top - 8) : (toolbarCoords.top + 8),
                left: toolbarCoords.left,
                transform: toolbarCoords.showAbove ? 'translateY(-100%)' : 'none',
            }}
            className="z-[99998] flex items-center space-x-2 bg-white rounded-lg shadow-xl p-1.5 border border-gray-200 animate-fade-in cursor-default pointer-events-auto"
            onMouseDown={(e) => e.preventDefault()}
        >
            {enableAI && (
                <>
                    <button
                        onClick={handleOpenAI}
                        className="flex items-center space-x-1 px-3 py-1.5 bg-indigo-50 text-indigo-600 rounded-md hover:bg-indigo-100 transition-colors text-xs font-bold"
                    >
                        <SparklesIcon className="h-4 w-4" />
                        <span>IA</span>
                    </button>
                    <div className="w-px h-4 bg-gray-200"></div>
                </>
            )}
            <button
                onClick={handleSave}
                className="p-1.5 text-green-600 hover:bg-green-50 rounded-md transition-colors"
                title="Guardar"
            >
                <CheckIcon className="h-4 w-4" />
            </button>
        </div>,
        document.body
    );

    return (
        <div className={`relative group w-full ${className}`}>
            <Tag
                ref={elementRef}
                contentEditable={isEditing}
                suppressContentEditableWarning={true}
                onClick={(e: React.MouseEvent) => {
                    if (!isEditing) {
                        window.dispatchEvent(new CustomEvent('close-all-ai'));
                        setTimeout(() => setIsEditing(true), 10);
                    }
                }}
                onInput={handleInput}
                onBlur={(e: React.FocusEvent) => {
                    setTimeout(() => {
                        if (!showAIPopup) {
                            handleSave();
                        }
                    }, 200);
                }}
                onKeyDown={(e: React.KeyboardEvent) => {
                    if (e.key === 'Enter' && !multiline) {
                        e.preventDefault();
                        handleSave();
                        elementRef.current?.blur();
                    }
                }}
                className={`outline-none transition-all duration-200 border-2 border-transparent 
                    ${isEditing ? (dark ? 'border-gray-500 bg-gray-800/50' : 'border-primary/50 bg-blue-50/10') : 'hover:border-dashed hover:border-gray-300'}
                    ${dark ? 'text-white' : ''}
                    rounded px-1 -mx-1`}
                style={{ minHeight: '1.5em', display: 'block' }}
            >
                {text}
            </Tag>

            {toolbar}

            <AIPopup
                isOpen={showAIPopup}
                onClose={() => setShowAIPopup(false)}
                currentText={textRef.current}
                onApply={handleApplyAI}
                anchorRef={elementRef}
                enableCharLimit={enableCharLimit}
            />
        </div>
    );
};
