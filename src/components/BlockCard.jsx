import React from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { BLOCKS_REGISTRY } from "../lib/blocks";

export default function BlockCard({ block, selectedId, onSelect, onDelete }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: block.id, data: { from: "canvas", blockId: block.id, block } });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const Comp = BLOCKS_REGISTRY[block.type];
  const isSelected = selectedId === block.id;

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`relative group ${isDragging ? "opacity-50" : ""}`}
    >
      <div
        className={`bg-white rounded-xl border transition-all duration-200
          ${isSelected ? "ring-2 ring-blue-500 border-transparent shadow-lg" : "hover:border-blue-400"}`}
        onClick={() => onSelect(block.id)}
      >
        <div className="p-5">
           <Comp.render {...block.props} />
        </div>
      </div>

      {/* --- FIX IS HERE --- */}
      {/* Added 'z-10' to ensure this toolbar is always on top of the block content */}
      <div
        className="absolute top-0 right-0 -mt-3 z-10 flex items-center gap-1
                  opacity-0 group-hover:opacity-100 transition-opacity duration-200
                  focus-within:opacity-100"
      >
        <span
          {...attributes}
          {...listeners}
          className="px-2 py-1 text-xs rounded-md border bg-white shadow cursor-grab hover:bg-gray-100 active:cursor-grabbing"
          title="Drag to reorder"
        >
          ⠿
        </span>
        <button
          className="px-2 py-1 text-xs rounded-md border bg-white shadow hover:bg-red-100 hover:text-red-700"
          onClick={(e) => { e.stopPropagation(); onDelete(block.id); }}
          title="Remove block"
        >
          🗑️
        </button>
      </div>
    </div>
  );
}