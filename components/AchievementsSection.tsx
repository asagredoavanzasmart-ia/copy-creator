import React, { useState, useEffect, useRef } from 'react';
import { SectionContent, Achievement } from '../types';
import { EditableText } from './EditableText';
import { PencilSquareIcon, PlusCircleIcon, TrashIcon } from '@heroicons/react/24/outline';

interface AchievementsSectionProps {
    content: SectionContent;
    achievements: Achievement[];
}

// Hook to animate a counter from 0 to a target value
const useCounter = (target: number, duration: number = 2000, isVisible: boolean) => {
    const [count, setCount] = useState(0);
    const hasAnimated = useRef(false);

    useEffect(() => {
        if (!isVisible || hasAnimated.current) return;
        hasAnimated.current = true;

        const startTime = performance.now();
        const animate = (currentTime: number) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * target));
            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };
        requestAnimationFrame(animate);
    }, [isVisible, target, duration]);

    return count;
};

interface CounterCardProps {
    achievement: Achievement;
    isVisible: boolean;
    onAdd: () => void;
    onRemove: () => void;
    canAdd: boolean;
    canRemove: boolean;
}

const CounterCard: React.FC<CounterCardProps> = ({ achievement, isVisible, onAdd, onRemove, canAdd, canRemove }) => {
    const [prefix, setPrefix] = useState(achievement.prefix);
    const [value, setValue] = useState(achievement.value);
    const [suffix, setSuffix] = useState(achievement.suffix);

    const count = useCounter(value, 2000, isVisible);
    const [isEditingCounter, setIsEditingCounter] = useState(false);
    const [counterInput, setCounterInput] = useState('');

    const handleEditClick = () => {
        const combined = `${prefix || ''}${value}${suffix || ''}`;
        setCounterInput(combined);
        setIsEditingCounter(true);
    };

    const handleSaveCounter = () => {
        const match = counterInput.match(/^([^0-9]*)([0-9]+)(.*)$/);
        if (match) {
            setPrefix(match[1]);
            setValue(parseInt(match[2], 10));
            setSuffix(match[3]);
        }
        setIsEditingCounter(false);
    };

    return (
        <div className="flex flex-col items-center text-center py-8 px-4 group/card relative w-full h-full">
            {/* Hover Controls */}
            <div className="absolute top-2 right-2 opacity-0 group-hover/card:opacity-100 transition-opacity flex flex-col space-y-1 bg-white/90 p-1 rounded shadow-sm z-50">
                {canAdd && (
                    <button onClick={onAdd} className="p-1 bg-blue-100 text-blue-600 rounded-full hover:bg-blue-200">
                        <PlusCircleIcon className="h-4 w-4" />
                    </button>
                )}
                {canRemove && (
                    <button onClick={onRemove} className="p-1 bg-red-100 text-red-600 rounded-full hover:bg-red-200">
                        <TrashIcon className="h-4 w-4" />
                    </button>
                )}
            </div>

            {/* Counter Block */}
            {isEditingCounter ? (
                <div className="relative mb-2 w-full max-w-[200px]">
                    <input
                        type="text"
                        value={counterInput}
                        onChange={(e) => setCounterInput(e.target.value)}
                        className="w-full bg-white border-2 border-primary rounded px-2 py-1 outline-none shadow-lg text-xl font-bold text-center"
                        autoFocus
                        onKeyDown={(e) => { if (e.key === 'Enter') handleSaveCounter(); }}
                        onBlur={handleSaveCounter}
                    />
                </div>
            ) : (
                <div
                    onClick={handleEditClick}
                    className="flex items-baseline mb-2 relative group-hover/card:cursor-pointer p-2 rounded-lg hover:bg-gray-50 transition-colors border-2 border-transparent hover:border-dashed hover:border-gray-300"
                >
                    {prefix && <span className="text-3xl md:text-4xl font-bold text-primary">{prefix}</span>}
                    <span className="text-5xl md:text-6xl font-bold text-primary tabular-nums leading-none mx-1">{count}</span>
                    {suffix && <span className="text-2xl md:text-3xl font-bold text-primary self-end mb-1">{suffix}</span>}
                </div>
            )}

            {/* Description */}
            <div className="mt-2 w-full max-w-xs mx-auto">
                <EditableText
                    initialText={achievement.description}
                    className="text-gray-500 text-sm leading-relaxed"
                    tag="p"
                    multiline
                />
            </div>
        </div>
    );
};

export const AchievementsSection: React.FC<AchievementsSectionProps> = ({ content, achievements: initialAchievements }) => {
    const [achievements, setAchievements] = useState<Achievement[]>(initialAchievements);
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) setIsVisible(true);
        }, { threshold: 0.2 });
        if (sectionRef.current) observer.observe(sectionRef.current);
        return () => observer.disconnect();
    }, []);

    const addAchievement = (index: number) => {
        if (achievements.length >= 6) return; // Limit extended to 6
        const newAchievement: Achievement = {
            prefix: '+', value: 100, suffix: '%', description: 'Nuevo Logro'
        };
        const newAchievements = [...achievements];
        newAchievements.splice(index + 1, 0, newAchievement);
        setAchievements(newAchievements);
    };

    const removeAchievement = (index: number) => {
        if (achievements.length <= 1) return;
        const newAchievements = [...achievements];
        newAchievements.splice(index, 1);
        setAchievements(newAchievements);
    };

    const renderCard = (achievement: Achievement, index: number) => (
        <CounterCard
            key={index}
            achievement={achievement}
            isVisible={isVisible}
            onAdd={() => addAchievement(index)}
            onRemove={() => removeAchievement(index)}
            canAdd={achievements.length < 6}
            canRemove={achievements.length > 1}
        />
    );

    // Custom Grid Logic Implementation
    const renderGrid = () => {
        const count = achievements.length;

        // 1 Item: Special "Split" Layout
        if (count === 1) {
            return (
                <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <div className="text-left">
                        {content.preTitle && (
                            <EditableText initialText={content.preTitle} className="text-sm font-semibold uppercase tracking-widest text-primary mb-3" tag="p" />
                        )}
                        <EditableText initialText={content.title} className="text-4xl md:text-5xl font-extrabold text-darkText mb-4" tag="h2" />
                        {content.postTitle && (
                            <EditableText initialText={content.postTitle} className="text-lg text-gray-500" tag="p" multiline />
                        )}
                    </div>
                    <div className="flex justify-center">
                        {renderCard(achievements[0], 0)}
                    </div>
                </div>
            );
        }

        // Standard Grid Wrapper for 2+ items
        const GridWrapper = ({ children, className }: { children: React.ReactNode, className: string }) => (
            <div className="max-w-screen-xl mx-auto px-6 md:px-12">
                <div className="text-center mb-16 flex flex-col items-center">
                    {content.preTitle && (
                        <EditableText initialText={content.preTitle} className="text-sm font-semibold uppercase tracking-widest text-primary mb-3" tag="p" />
                    )}
                    <div className="mb-4">
                        <EditableText initialText={content.title} className="text-4xl md:text-5xl font-extrabold text-darkText" tag="h2" />
                    </div>
                    {content.postTitle && (
                        <div className="max-w-2xl mx-auto">
                            <EditableText initialText={content.postTitle} className="text-lg text-gray-500" tag="p" multiline />
                        </div>
                    )}
                </div>
                <div className={className}>
                    {children}
                </div>
            </div>
        );

        if (count === 2) {
            return (
                <GridWrapper className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    {achievements.map((a, i) => renderCard(a, i))}
                </GridWrapper>
            );
        }

        if (count === 3) {
            return (
                <GridWrapper className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {achievements.map((a, i) => renderCard(a, i))}
                </GridWrapper>
            );
        }

        if (count === 4) {
            return (
                <GridWrapper className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    {achievements.map((a, i) => renderCard(a, i))}
                </GridWrapper>
            );
        }

        if (count === 5) {
            return (
                <GridWrapper className="max-w-6xl mx-auto space-y-8">
                    {/* Top Row: 2 items centered */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                        {renderCard(achievements[0], 0)}
                        {renderCard(achievements[1], 1)}
                    </div>
                    {/* Bottom Row: 3 items */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {renderCard(achievements[2], 2)}
                        {renderCard(achievements[3], 3)}
                        {renderCard(achievements[4], 4)}
                    </div>
                </GridWrapper>
            );
        }

        if (count === 6) {
            return (
                <GridWrapper className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {achievements.map((a, i) => renderCard(a, i))}
                </GridWrapper>
            );
        }

        return null; // Should not happen with limits
    };

    return (
        <section id="logros" ref={sectionRef} className="py-20 md:py-28 bg-white">
            {renderGrid()}
        </section>
    );
};
