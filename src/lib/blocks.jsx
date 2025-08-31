import React from "react";

export const BLOCKS_REGISTRY = {
  Heading: {
    label: "Heading",
    icon: "H",
    defaultProps: { text: "Welcome to your Website", align: "center", level: 2 },
    fields: [
      { key: "text", label: "Text", type: "text" },
      { key: "level", label: "Level (1–6)", type: "number", min: 1, max: 6, step: 1 },
      { key: "align", label: "Align", type: "select", options: ["left", "center", "right"] },
    ],
    render: (p) => {
      const H = `h${Math.min(Math.max(p.level ?? 2, 1), 6)}`;
      return (
        <div className={alignToClass(p.align)}>
          {React.createElement(H, { className: "font-bold text-3xl md:text-4xl tracking-tight" }, p.text)}
        </div>
      );
    },
  },
  Text: {
    label: "Text",
    icon: "¶",
    defaultProps: { text: "This is a paragraph. Drag, drop, and fine-tune via the forms on the right.", align: "left" },
    fields: [
      { key: "text", label: "Text", type: "textarea", rows: 4 },
      { key: "align", label: "Align", type: "select", options: ["left", "center", "right"] },
    ],
    render: (p) => (
      <div className={alignToClass(p.align)}>
        <p className="text-gray-700 leading-relaxed max-w-2xl whitespace-pre-wrap">{p.text}</p>
      </div>
    ),
  },
  Image: {
    label: "Image",
    icon: "🖼️",
    defaultProps: {
      src: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?q=80&w=1200",
      alt: "Hero Image", width: 100, radius: 12, align: "center",
    },
    fields: [
      { key: "src", label: "Image URL", type: "url" },
      { key: "alt", label: "Alt text", type: "text" },
      { key: "width", label: "Width (%)", type: "range", min: 10, max: 100, step: 5 },
      { key: "radius", label: "Radius (px)", type: "range", min: 0, max: 32, step: 2 },
      { key: "align", label: "Align", type: "select", options: ["left", "center", "right"] },
    ],
    render: (p) => (
      <div className={alignToClass(p.align)}>
        <img
          src={p.src} alt={p.alt || ""}
          style={{ width: `${p.width || 100}%`, borderRadius: `${p.radius ?? 0}px` }}
          className="block max-w-full h-auto"
        />
      </div>
    ),
  },
  Button: {
    label: "Button",
    icon: "🔘",
    defaultProps: { label: "Get Started", href: "#", variant: "primary", align: "center" },
    fields: [
      { key: "label", label: "Label", type: "text" },
      { key: "href", label: "Link (href)", type: "url" },
      { key: "variant", label: "Variant", type: "select", options: ["primary", "outline", "ghost"] },
      { key: "align", label: "Align", type: "select", options: ["left", "center", "right"] },
    ],
    render: (p) => <div className={alignToClass(p.align)}><a href={p.href} className={btnClass(p.variant)}>{p.label}</a></div>,
  },
  Divider: {
    label: "Divider",
    icon: "—",
    defaultProps: { thickness: 1, color: "#e5e7eb" },
    fields: [
      { key: "thickness", label: "Thickness (px)", type: "range", min: 1, max: 8, step: 1 },
      { key: "color", label: "Color", type: "color" },
    ],
    render: (p) => <div style={{ height: `${p.thickness || 1}px`, background: p.color || "#e5e7eb" }} className="w-full" />,
  },
  Spacer: {
    label: "Spacer",
    icon: "⇕",
    defaultProps: { height: 24 },
    fields: [{ key: "height", label: "Height (px)", type: "range", min: 8, max: 128, step: 4 }],
    render: (p) => <div style={{ height: `${p.height ?? 24}px` }} />,
  },
  Section: {
    label: "Section",
    icon: "▭",
    defaultProps: {
      bg: "#ffffff",
      paddingY: 48,
      container: true,
      // New text properties
      title: "Section Title",
      subtitle: "This is a subtitle for your section. Describe the content here.",
    },
    fields: [
      // New text fields for the Inspector
      { key: "title", label: "Title", type: "text" },
      { key: "subtitle", label: "Subtitle", type: "textarea", rows: 3 },
      { key: "bg", label: "Background", type: "color" },
      { key: "paddingY", label: "Vertical padding (px)", type: "range", min: 0, max: 120, step: 8 },
      { key: "container", label: "Max width", type: "select", options: [true, false] },
    ],
    render: (p) => (
      // Updated render function to display the title and subtitle
      <div style={{ background: p.bg }}>
        <div
          className={`${p.container === true || p.container === "true" ? "mx-auto max-w-5xl" : ""} px-4 text-center`}
          style={{ paddingTop: `${p.paddingY ?? 40}px`, paddingBottom: `${p.paddingY ?? 40}px` }}
        >
          {p.title && (
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-800">
              {p.title}
            </h2>
          )}
          {p.subtitle && (
            <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
              {p.subtitle}
            </p>
          )}
        </div>
      </div>
    ),
  },
};

export const PALETTE = ["Section", "Heading", "Text", "Image", "Button", "Divider", "Spacer"];

export function alignToClass(a) {
  if (a === "center") return "flex justify-center";
  if (a === "right") return "flex justify-end";
  return "flex justify-start";
}

export function btnClass(variant) {
  const base = "inline-flex items-center justify-center rounded-lg px-5 py-2.5 text-sm font-semibold shadow-sm transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2";
  switch (variant) {
    case "outline": return `${base} border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 focus-visible:ring-gray-400`;
    case "ghost": return `${base} bg-transparent text-gray-700 hover:bg-gray-100 focus-visible:ring-gray-400`;
    default: return `${base} bg-blue-600 text-white border-transparent hover:bg-blue-700 focus-visible:ring-blue-500`;
  }
}