import React from "react";

const ExportIcon = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>;
const ImportIcon = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="17 8 12 3 7 8" /><line x1="12" y1="3" x2="12" y2="15" /></svg>;
const ClearIcon = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6" /><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /><line x1="10" y1="11" x2="10" y2="17" /><line x1="14" y1="11" x2="14" y2="17" /></svg>;

export default function Toolbar({
  previewSize,
  setPreviewSize,
  onExport,
  onImport,
  onClear,
  setShowPalette,
  setShowInspector,
}) {
  const btnBase = "inline-flex items-center justify-center gap-2 rounded-lg border px-3 py-1.5 text-sm font-semibold shadow-sm transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2";
  const btnSecondary = `${btnBase} bg-white text-gray-700 border-gray-300 hover:bg-gray-50 focus-visible:ring-gray-400`;

  return (
    <header className="w-full border-b bg-white p-2 flex flex-wrap items-center justify-between gap-3 shadow-sm z-10">
      <div className="flex items-center gap-4">
        <strong className="text-blue-600 font-bold text-lg whitespace-nowrap">⚡ Builder</strong>
        <div className="flex items-center gap-1 bg-gray-100 p-1 rounded-lg">
          <button className={chip(previewSize === "100%")} onClick={() => setPreviewSize("100%")} title="Desktop">🖥</button>
          <button className={chip(previewSize === "1024px")} onClick={() => setPreviewSize("1024px")} title="Tablet">📟</button>
          <button className={chip(previewSize === "390px")} onClick={() => setPreviewSize("390px")} title="Mobile">📱</button>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button className={btnSecondary} onClick={onExport}><ExportIcon /><span>Export</span></button>
        <label className={`${btnSecondary} cursor-pointer`}><ImportIcon /><span>Import</span>
          <input type="file" accept="application/json" className="hidden" onChange={onImport} />
        </label>
        <button className={btnSecondary} onClick={onClear}><ClearIcon /><span className="hidden sm:inline">Clear</span></button>
        <div className="flex items-center gap-2 md:hidden">
          <button className={`${btnSecondary} px-2`} onClick={() => setShowPalette((v) => !v)}>📚</button>
          <button className={`${btnSecondary} px-2`} onClick={() => setShowInspector((v) => !v)}>🛠️</button>
        </div>
      </div>
    </header>
  );
}

function chip(active) {
  return `px-2.5 py-1 rounded-md text-xl transition ${
    active ? "bg-white shadow-sm" : "bg-transparent hover:bg-white/60"
  }`;
}