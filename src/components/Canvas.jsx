// src/components/Canvas.jsx

import React from "react";
import { DndContext, closestCenter, useDroppable, DragOverlay } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy, arrayMove } from "@dnd-kit/sortable";
import BlockCard from "./BlockCard";
import { BLOCKS_REGISTRY } from "../lib/blocks";
import { v4 as uuid } from "uuid";

export default function Canvas({
  blocks,
  setBlocks,
  selectedId,
  setSelectedId,
  activeDrag,
  setActiveDrag,
  widthPreset,
}) {
  const { setNodeRef, isOver } = useDroppable({ id: "canvas" });

  function handleDragStart(event) {
    setActiveDrag(event.active);
  }

  function handleDragEnd(event) {
    const { active, over } = event;
    setActiveDrag(null);
    if (!over) return;

    if (active?.data?.current?.from === "palette") {
      const type = active.data.current.type;
      const def = BLOCKS_REGISTRY[type];
      const newBlock = { id: uuid(), type, props: { ...def.defaultProps } };
      const overIndex = over.id === "canvas" ? blocks.length : blocks.findIndex((b) => b.id === over.id);

      if (overIndex !== -1) {
        const next = [...blocks];
        next.splice(overIndex, 0, newBlock);
        setBlocks(next);
      } else {
        setBlocks([...blocks, newBlock]);
      }
      setSelectedId(newBlock.id);
      return;
    }

    if (active?.data?.current?.from === "canvas") {
      if (!over || active.id === over.id) return;
      const oldIndex = blocks.findIndex((b) => b.id === active.id);
      const newIndex = blocks.findIndex((b) => b.id === over.id);
      if (oldIndex !== -1 && newIndex !== -1) {
        setBlocks(arrayMove(blocks, oldIndex, newIndex));
      }
    }
  }

  return (
    <DndContext collisionDetection={closestCenter} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
      <div className="flex-1 p-4 sm:p-6 lg:p-8 overflow-auto">
        <div className="mx-auto transition-all duration-300 ease-in-out" style={{ width: widthPreset }}>
          <div
            ref={setNodeRef}
            id="canvas"
            className={`min-h-[400px] rounded-lg border-2 border-dashed bg-white/70 p-4 transition-colors ${
              isOver ? "border-blue-500 bg-blue-50" : "border-gray-300"
            }`}
          >
            {blocks.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-gray-500 text-center py-16">
                 <span className="text-4xl mb-4">✨</span>
                <p className="font-semibold text-lg">Start building your page</p>
                <p>Drag blocks from the left panel to get started.</p>
              </div>
            ) : (
              <SortableContext items={blocks.map((b) => b.id)} strategy={verticalListSortingStrategy}>
                <div className="space-y-4">
                  {blocks.map((block) => (
                    <BlockCard
                      key={block.id}
                      block={block}
                      selectedId={selectedId}
                      onSelect={setSelectedId}
                      onDelete={(id) => {
                        setBlocks(blocks.filter((b) => b.id !== id));
                        if (selectedId === id) setSelectedId(null);
                      }}
                      onUpdate={(updated) => setBlocks(blocks.map((b) => (b.id === updated.id ? updated : b)))}
                    />
                  ))}
                </div>
              </SortableContext>
            )}
          </div>
        </div>
      </div>

      {/* --- FIX IS HERE --- */}
      <DragOverlay dropAnimation={null}>
        {activeDrag ? (() => {
          // This logic now correctly finds the block 'type' whether dragging
          // from the PALETTE or an existing block on the CANVAS.
          const activeType = activeDrag.data.current?.type || activeDrag.data.current?.block?.type;

          // A safety check to prevent crashing if the type is still not found.
          if (!activeType || !BLOCKS_REGISTRY[activeType]) {
            return null;
          }

          // This logic correctly finds the props for the preview.
          const activeProps = activeDrag.data.current?.block?.props ?? BLOCKS_REGISTRY[activeType].defaultProps;

          return (
            <div className="bg-white p-5 rounded-xl shadow-lg opacity-80 pointer-events-none">
              {BLOCKS_REGISTRY[activeType].render(activeProps)}
            </div>
          );
        })() : null}
      </DragOverlay>
    </DndContext>
  );
}