import React, { useState } from 'react';
import { SectionContent, ComparisonTableContent } from '../types';
import { CheckCircleIcon, XCircleIcon, PlusCircleIcon, TrashIcon } from '@heroicons/react/24/outline';
import { EditableText } from './EditableText';

interface ComparisonTableSectionProps {
    content: SectionContent;
    tableData: ComparisonTableContent;
}

export const ComparisonTableSection: React.FC<ComparisonTableSectionProps> = ({ content, tableData }) => {
    // Local state to manage row data (for toggling check/x AND adding/removing)
    const [rows, setRows] = useState(tableData.rows);

    const toggleRowValue = (index: number) => {
        const newRows = [...rows];
        const currentOurs = newRows[index].ours;

        newRows[index] = {
            ...newRows[index],
            ours: !currentOurs,
            theirs: !currentOurs
        };
        newRows[index].theirs = !newRows[index].ours;
        setRows(newRows);
    };

    const addRow = (index: number) => {
        const newRow = {
            feature: 'Nueva Característica',
            ours: true,
            theirs: false
        };
        const newRows = [...rows];
        newRows.splice(index + 1, 0, newRow);
        setRows(newRows);
    };

    const removeRow = (index: number) => {
        if (rows.length <= 1) return;
        const newRows = [...rows];
        newRows.splice(index, 1);
        setRows(newRows);
    };

    return (
        <section id="comparativa" className="py-20 md:py-28 bg-white text-darkText transition-colors duration-300">
            <div className="max-w-screen-xl mx-auto px-6 md:px-12">
                {/* Changed to flex-row on large screens to keep title centered vertically relative to table height */}
                <div className="flex flex-col lg:flex-row gap-16 items-center">

                    {/* Left Column: Headings - Not sticky anymore */}
                    <div className="flex flex-col space-y-2 p-4 lg:w-2/5 self-center">
                        {content.preTitle && (
                            <EditableText
                                initialText={content.preTitle}
                                className="text-primary font-bold text-sm mb-2"
                                tag="p"
                            />
                        )}
                        <EditableText
                            initialText={content.title}
                            className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-darkText leading-tight mb-4"
                            tag="h2"
                        />
                        {content.postTitle && (
                            <EditableText
                                initialText={content.postTitle}
                                className="text-lg md:text-xl text-gray-500 font-normal leading-relaxed"
                                tag="p"
                            />
                        )}
                    </div>

                    {/* Right Column: Comparison Table */}
                    <div className="rounded-lg overflow-hidden border border-gray-200 relative lg:w-3/5 w-full">
                        {/* Table Header: Reduced icon columns width to 80px and aligned them right */}
                        <div className="grid grid-cols-[1fr_80px_80px] bg-gray-100 border-b border-gray-200 pr-10">
                            <div className="py-4 px-6 text-sm font-medium text-gray-600 tracking-wide text-left">
                                Característica
                            </div>
                            <div className="py-4 px-2 text-center bg-primary/10">
                                <span className="text-[10px] font-bold text-primary uppercase block truncate">
                                    {tableData.ourLabel}
                                </span>
                            </div>
                            <div className="py-4 px-2 text-center">
                                <span className="text-[10px] font-semibold text-gray-500 uppercase block truncate">
                                    {tableData.theirLabel}
                                </span>
                            </div>
                        </div>

                        {/* Table Rows */}
                        {rows.map((row, index) => (
                            <div
                                key={index}
                                // Added pr-10 to create space for controls on the right
                                className="group relative grid grid-cols-[1fr_80px_80px] items-center border-b border-gray-100 last:border-0 bg-white hover:bg-gray-50/50 transition-colors pr-10"
                            >
                                <div className="py-4 px-6 text-sm text-left">
                                    <EditableText
                                        initialText={row.feature}
                                        className={!row.ours ? "text-gray-400 italic" : "text-gray-600"}
                                        tag="div"
                                        multiline
                                    />
                                </div>

                                <div
                                    className="py-4 px-2 flex justify-center items-center bg-gray-50/30 cursor-pointer hover:bg-gray-100 transition-colors"
                                    onClick={() => toggleRowValue(index)}
                                >
                                    {row.ours ? (
                                        <CheckCircleIcon className="h-5 w-5 text-green-500" />
                                    ) : (
                                        <XCircleIcon className="h-5 w-5 text-red-500" />
                                    )}
                                </div>

                                <div
                                    className="py-4 px-2 flex justify-center items-center cursor-pointer hover:bg-gray-50 transition-colors"
                                    onClick={() => toggleRowValue(index)}
                                >
                                    {row.theirs ? (
                                        <CheckCircleIcon className="h-5 w-5 text-green-500" />
                                    ) : (
                                        <XCircleIcon className="h-5 w-5 text-red-500" />
                                    )}
                                </div>

                                {/* Hover Controls (Add / Remove) - Positioned at right-2 inside the padding area */}
                                <div className="absolute top-1/2 -translate-y-1/2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col space-y-1 z-20">
                                    <button onClick={() => addRow(index)} className="p-1 bg-blue-100 text-blue-600 rounded-full hover:bg-blue-200 shadow-sm" title="Agregar característica">
                                        <PlusCircleIcon className="h-4 w-4" />
                                    </button>
                                    {rows.length > 1 && (
                                        <button onClick={() => removeRow(index)} className="p-1 bg-red-100 text-red-600 rounded-full hover:bg-red-200 shadow-sm" title="Eliminar característica">
                                            <TrashIcon className="h-4 w-4" />
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>

                </div>
            </div>
        </section>
    );
};
