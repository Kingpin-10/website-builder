import React from "react";
import { useDraggable } from "@dnd-kit/core";
import { PALETTE, BLOCKS_REGISTRY } from "../lib/blocks";

function DraggableChip({ type, onAddClick }) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `palette:${type}`,
    data: { from: "palette", type },
  });

  const def = BLOCKS_REGISTRY[type];

  return (
    <button
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      onClick={() => onAddClick(type)}
      className={`w-full flex items-center gap-3 text-left border rounded-lg px-3 py-2 bg-white shadow-sm hover:bg-gray-50 hover:shadow-md transition-all cursor-grab active:cursor-grabbing ${
        isDragging ? "opacity-50 shadow-lg" : ""
      }`}
    >
      <span className="text-lg">{def.icon}</span>
      <span className="font-medium">{def.label}</span>
    </button>
  );
}

export default function Palette({ onAddClick }) {
  return (
    <div className="p-4 h-full">
      <h2 className="font-semibold mb-3 text-gray-700 text-lg">Blocks</h2>
      <div className="space-y-3">
        {PALETTE.map((type) => (
          <DraggableChip key={type} type={type} onAddClick={onAddClick} />
        ))}
      </div>
    </div>
  );
}