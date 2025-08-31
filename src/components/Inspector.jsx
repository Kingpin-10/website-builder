import React from "react";
import { BLOCKS_REGISTRY } from "../lib/blocks";

// The empty state no longer contains the large SVG icon.
function InspectorEmptyState() {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center p-6 text-slate-500">
      <h3 className="text-lg font-semibold text-slate-700">Select a Block</h3>
      <p className="text-sm">Click a block on the canvas to see and edit its properties here.</p>
    </div>
  );
}

// A generic field component with improved styling for all input types.
function Field({ field, value, onChange }) {
  const commonInputStyles = "mt-1 block w-full rounded-md bg-slate-50 border-slate-200 shadow-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 sm:text-sm transition";

  if (["text", "url", "number"].includes(field.type)) {
    return (
      <label className="block text-sm font-medium text-slate-600">
        {field.label}
        <input
          type={field.type}
          min={field.min} max={field.max} step={field.step}
          className={commonInputStyles}
          value={value}
          onChange={(e) => onChange(field.type === "number" ? Number(e.target.value) : e.target.value)}
        />
      </label>
    );
  }

  if (field.type === "textarea") {
    return (
      <label className="block text-sm font-medium text-slate-600">
        {field.label}
        <textarea
          rows={field.rows || 4}
          className={commonInputStyles}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      </label>
    );
  }

  if (field.type === "range") {
    return (
      <label className="block text-sm font-medium text-slate-600">
        <div className="flex justify-between">
          <span>{field.label}</span>
          <span className="text-slate-500">{value}</span>
        </div>
        <input
          type="range"
          min={field.min} max={field.max} step={field.step}
          className="w-full mt-2 h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
        />
      </label>
    );
  }

  if (field.type === "color") {
    return (
      <label className="block text-sm font-medium text-slate-600">
        <div className="flex justify-between items-center">
            <span>{field.label}</span>
            <span className="text-slate-500 uppercase font-mono text-xs">{value}</span>
        </div>
        <div className="relative mt-1 flex items-center h-10 rounded-md border border-slate-200 bg-slate-50 overflow-hidden shadow-sm">
           <div className="h-full aspect-square border-r border-slate-200" style={{ backgroundColor: value }} />
           <input
              type="text"
              className="w-full h-full bg-transparent border-none focus:ring-0 text-center font-mono text-sm text-slate-700"
              value={value}
              onChange={(e) => onChange(e.target.value)}
            />
            <input
              type="color"
              className="absolute top-0 left-0 w-full h-full opacity-0 cursor-pointer"
              value={value}
              onChange={(e) => onChange(e.target.value)}
            />
        </div>
      </label>
    );
  }

  if (field.type === "select") {
    return (
      <label className="block text-sm font-medium text-slate-600">
        {field.label}
        <select
          className={`${commonInputStyles} appearance-none bg-no-repeat bg-right pr-8`}
          style={{ backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")` }}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        >
          {field.options.map((o) => (
            <option key={o.toString()} value={o}>
              {o.toString().charAt(0).toUpperCase() + o.toString().slice(1)}
            </option>
          ))}
        </select>
      </label>
    );
  }

  return null;
}

export default function Inspector({ selected, onChange }) {
  if (!selected) {
    return <InspectorEmptyState />;
  }

  const def = BLOCKS_REGISTRY[selected.type];

  function updateProp(key, value) {
    onChange({ ...selected, props: { ...selected.props, [key]: value } });
  }

  return (
    <div className="p-6 space-y-6 h-full">
      {/* Redesigned Header */}
      <div className="flex items-center gap-4">
        <span className="text-3xl p-2 bg-slate-100 rounded-lg">{def.icon}</span>
        <div>
          <h2 className="font-bold text-lg text-slate-800">{def.label}</h2>
          <p className="text-sm text-slate-500">Properties</p>
        </div>
      </div>

      {/* Form Fields Section */}
      <div className="space-y-5 border-t border-slate-200 pt-6">
        {def.fields.map((f) => (
          <Field
            key={f.key}
            field={f}
            value={selected.props[f.key] ?? ""}
            onChange={(v) => updateProp(f.key, v)}
          />
        ))}
      </div>
    </div>
  );
}