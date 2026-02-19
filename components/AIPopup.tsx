import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { SparklesIcon, ArrowUturnLeftIcon, ArrowUturnRightIcon, XMarkIcon, SparklesIcon as SparklesSolidIcon } from '@heroicons/react/24/outline';

interface AIPopupProps {
    isOpen: boolean;
    onClose: () => void;
    currentText: string;
    onApply: (newText: string) => void;
    anchorRef: React.RefObject<HTMLElement>;
    enableCharLimit?: boolean;
}

const ArrowPathIcon = ({ className }: { className?: string }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
    </svg>
);

export const AIPopup: React.FC<AIPopupProps> = ({ isOpen, onClose, currentText, onApply, anchorRef, enableCharLimit = true }) => {
    const [prompt, setPrompt] = useState('');
    const [isGenerating, setIsGenerating] = useState(false);
    const [history, setHistory] = useState<string[]>([currentText]);
    const [historyIndex, setHistoryIndex] = useState(0);
    const [coords, setCoords] = useState({ top: 0, left: 0, showAbove: false });
    const [charLimitEnabled, setCharLimitEnabled] = useState(enableCharLimit);
    const [charLimit, setCharLimit] = useState(Math.min(300, currentText.length));

    const popupRef = useRef<HTMLDivElement>(null);

    // Update position based on anchor's screen coordinates
    useEffect(() => {
        if (isOpen && anchorRef.current) {
            const updatePosition = () => {
                if (!anchorRef.current) return;
                const rect = anchorRef.current.getBoundingClientRect();
                const showAbove = window.innerHeight - rect.bottom < 320;

                setCoords({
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
    }, [isOpen, anchorRef]);

    useEffect(() => {
        if (isOpen) {
            setHistory([currentText]);
            setHistoryIndex(0);
            setCharLimit(Math.min(300, currentText.length));
            setCharLimitEnabled(enableCharLimit);
        }
    }, [isOpen, currentText, enableCharLimit]);

    if (!isOpen) return null;

    const addToHistory = (text: string) => {
        const newHistory = history.slice(0, historyIndex + 1);
        newHistory.push(text);
        setHistory(newHistory);
        setHistoryIndex(newHistory.length - 1);
    };

    const handleUndo = () => {
        if (historyIndex > 0) {
            const newIndex = historyIndex - 1;
            setHistoryIndex(newIndex);
            onApply(history[newIndex]);
        }
    };

    const handleRedo = () => {
        if (historyIndex < history.length - 1) {
            const newIndex = historyIndex + 1;
            setHistoryIndex(newIndex);
            onApply(history[newIndex]);
        }
    };

    const handleGenerate = () => {
        if (!prompt) return;
        setIsGenerating(true);
        setTimeout(() => {
            let result = `${currentText} (IA: ${prompt})`;
            if (charLimitEnabled && result.length > charLimit) {
                result = result.substring(0, charLimit);
            }
            addToHistory(result);
            onApply(result);
            setIsGenerating(false);
            setPrompt('');
        }, 800);
    };

    const content = (
        <div
            ref={popupRef}
            style={{
                position: 'fixed',
                top: coords.showAbove ? (coords.top - 12) : (coords.top + 12),
                left: Math.max(12, Math.min(coords.left, window.innerWidth - 332)), // Basic boundary check
                transform: coords.showAbove ? 'translateY(-100%)' : 'none',
            }}
            className="z-[99999] w-80 animate-fade-in pointer-events-auto"
        >
            <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden flex flex-col transition-all">
                {/* Header - Strong presence */}
                <div className="bg-gray-900 px-5 py-3.5 flex justify-between items-center border-b border-gray-800">
                    <div className="flex items-center space-x-2.5 text-indigo-400">
                        <SparklesIcon className="h-5 w-5" />
                        <span className="text-[15px] font-semibold text-white tracking-tight">Asistente de Redacción IA</span>
                    </div>
                    <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
                        <XMarkIcon className="h-5 w-5" />
                    </button>
                </div>

                {/* Body */}
                <div className="p-4 space-y-4">
                    {/* Character Limit Controller */}
                    <div className="space-y-2 border-b border-gray-50 pb-3">
                        <div className="flex items-center justify-between">
                            <span className="text-[13px] text-gray-500 font-normal">Límite de caracteres</span>
                            <div className="flex items-center space-x-2">
                                <span className="text-[11px] text-gray-400 font-normal">
                                    {charLimitEnabled ? 'Limitado' : 'Libre'}
                                </span>
                                <button
                                    onClick={() => setCharLimitEnabled(!charLimitEnabled)}
                                    className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors focus:outline-none ${charLimitEnabled ? 'bg-green-500' : 'bg-gray-200'
                                        }`}
                                >
                                    <span
                                        className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-sm transition-transform duration-200 ease-in-out ${charLimitEnabled ? 'translate-x-4' : 'translate-x-1'
                                            }`}
                                    />
                                </button>
                            </div>
                        </div>
                        {charLimitEnabled && (
                            <div className="flex items-center space-x-3 mt-1">
                                <input
                                    type="range"
                                    min="5"
                                    max="300"
                                    value={charLimit}
                                    onChange={(e) => setCharLimit(parseInt(e.target.value))}
                                    className="flex-grow h-1 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                                />
                                <span className="text-[13px] text-gray-400 font-normal w-6 text-right">{charLimit}</span>
                            </div>
                        )}
                    </div>

                    {/* Simplified Undo / Redo */}
                    <div className="flex items-center justify-end">
                        <div className="flex items-center space-x-2">
                            <button
                                onClick={handleUndo}
                                disabled={historyIndex === 0}
                                className={`flex items-center space-x-1 px-2 py-1 rounded text-[13px] transition-all ${historyIndex === 0 ? 'text-gray-200 cursor-not-allowed' : 'text-indigo-600 hover:bg-indigo-50 font-normal'
                                    }`}
                                title="Deshacer"
                            >
                                <ArrowUturnLeftIcon className="h-3 w-3" />
                                <span>Deshacer</span>
                            </button>
                            <button
                                onClick={handleRedo}
                                disabled={historyIndex === history.length - 1}
                                className={`flex items-center space-x-1 px-2 py-1 rounded text-[13px] transition-all ${historyIndex === history.length - 1 ? 'text-gray-200 cursor-not-allowed' : 'text-indigo-600 hover:bg-indigo-50 font-normal'
                                    }`}
                                title="Rehacer"
                            >
                                <span>Rehacer</span>
                                <ArrowUturnRightIcon className="h-3 w-3" />
                            </button>
                        </div>
                    </div>

                    {/* Simple Prompt Input */}
                    <div className="space-y-3">
                        <textarea
                            value={prompt}
                            onChange={(e) => setPrompt(e.target.value)}
                            placeholder="Describe cómo mejorar el texto..."
                            className="w-full p-3 bg-gray-50 border border-gray-100 rounded-lg text-[13px] focus:bg-white focus:border-indigo-300 outline-none resize-none h-20 transition-all text-gray-700 font-normal"
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' && !e.shiftKey) {
                                    e.preventDefault();
                                    handleGenerate();
                                }
                            }}
                        />

                        <button
                            onClick={handleGenerate}
                            disabled={!prompt || isGenerating}
                            className={`w-full flex items-center justify-center space-x-2 py-2 rounded-lg text-[13px] transition-all font-normal ${(!prompt || isGenerating)
                                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                    : 'bg-indigo-600 text-white shadow-md hover:bg-indigo-700 active:scale-[0.98]'
                                }`}
                        >
                            {isGenerating ? (
                                <ArrowPathIcon className="h-4 w-4 animate-spin" />
                            ) : (
                                <SparklesSolidIcon className="h-4 w-4" />
                            )}
                            <span>{isGenerating ? 'Generando...' : 'Generar Sugerencia'}</span>
                        </button>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                        {['Corto', 'Formal', 'Persuasivo'].map(label => (
                            <button
                                key={label}
                                onClick={() => setPrompt(label)}
                                className="text-[13px] px-2 py-0.5 bg-gray-50 text-gray-500 rounded border border-gray-100 hover:border-indigo-200 hover:text-indigo-600 transition-all font-normal"
                            >
                                {label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Footer bar */}
                <div className="bg-gray-50 px-5 py-3 border-t border-gray-100 flex items-center justify-center text-[13px]">
                    <span className="text-gray-400 font-normal">Versión {historyIndex + 1} de {history.length}</span>
                </div>
            </div>
        </div>
    );

    return createPortal(content, document.body);
};
