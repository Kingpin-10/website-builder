import React, { useEffect, useMemo, useState } from "react";
import Palette from "./components/Palette";
import Canvas from "./components/Canvas";
import Inspector from "./components/Inspector";
import Toolbar from "./components/Toolbar";
import { BLOCKS_REGISTRY } from "./lib/blocks";
import { v4 as uuid } from "uuid";

const STORAGE_KEY = "websites_dnd_blocks_v1";

export default function App() {
  const [blocks, setBlocks] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try { return JSON.parse(saved); } catch { /* ignore */ }
    }
    return [
      { id: uuid(), type: "Section", props: { ...BLOCKS_REGISTRY.Section.defaultProps, bg: "#f8fafc" } },
      { id: uuid(), type: "Heading", props: { ...BLOCKS_REGISTRY.Heading.defaultProps, text: "Grow your business online" } },
      { id: uuid(), type: "Text", props: { ...BLOCKS_REGISTRY.Text.defaultProps, text: "Drag blocks from the left. Click a block to edit it on the right." } },
      { id: uuid(), type: "Button", props: { ...BLOCKS_REGISTRY.Button.defaultProps, label: "Get Started" } },
    ];
  });

  const [selectedId, setSelectedId] = useState(null);
  const selected = useMemo(() => blocks.find((b) => b.id === selectedId), [blocks, selectedId]);
  const [activeDrag, setActiveDrag] = useState(null);
  const [previewSize, setPreviewSize] = useState("1024px");
  const [showPalette, setShowPalette] = useState(true);
  const [showInspector, setShowInspector] = useState(true);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(blocks));
  }, [blocks]);

  function addBlock(type) {
    const def = BLOCKS_REGISTRY[type];
    const newBlock = { id: uuid(), type, props: { ...def.defaultProps } };
    setBlocks((prev) => [...prev, newBlock]);
    setSelectedId(newBlock.id);
  }

  function updateBlock(updated) {
    setBlocks((prev) => prev.map((b) => (b.id === updated.id ? updated : b)));
  }

  function exportJSON() {
    const blob = new Blob([JSON.stringify(blocks, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "site.json";
    a.click();
    URL.revokeObjectURL(url);
  }

  function importJSON(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (Array.isArray(parsed)) setBlocks(parsed);
      } catch {}
    };
    reader.readAsText(file);
  }

  function clearAll() {
    if (window.confirm("Are you sure you want to clear the canvas?")) {
      setBlocks([]);
      setSelectedId(null);
      localStorage.removeItem(STORAGE_KEY);
    }
  }

  return (
    <div className="flex flex-col h-screen bg-white">
      <Toolbar
        previewSize={previewSize}
        setPreviewSize={setPreviewSize}
        onExport={exportJSON}
        onImport={importJSON}
        onClear={clearAll}
        showPalette={showPalette}
        setShowPalette={setShowPalette}
        showInspector={showInspector}
        setShowInspector={setShowInspector}
      />

      <div className="flex-1 flex flex-col md:flex-row min-h-0">
        <aside className={`${showPalette ? "block" : "hidden"} md:block md:w-64 shrink-0 border-r bg-white min-h-[160px] overflow-y-auto`}>
          <Palette onAddClick={addBlock} />
        </aside>

        <main className="flex-1 flex flex-col min-h-0 bg-slate-100">
           <Canvas
            blocks={blocks}
            setBlocks={setBlocks}
            selectedId={selectedId}
            setSelectedId={setSelectedId}
            activeDrag={activeDrag}
            setActiveDrag={setActiveDrag}
            widthPreset={previewSize}
          />
        </main>

        <aside className={`${showInspector ? "block" : "hidden"} md:block md:w-80 shrink-0 border-l bg-white overflow-y-auto`}>
          <Inspector key={selected?.id} selected={selected} onChange={updateBlock} />
        </aside>
      </div>
    </div>
  );
}