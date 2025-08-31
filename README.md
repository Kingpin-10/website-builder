⚡ Visual Block-Based Page Builder
A modern, drag-and-drop website builder built with React and Tailwind CSS. This project provides an interface for constructing webpages by arranging and customizing pre-defined content blocks.

✨ Key Features
Drag & Drop Interface: Intuitively drag blocks from the palette and reorder them on the canvas.

Block-Based System: Build pages using a variety of pre-defined blocks like Sections, Headings, Text, Images, Buttons, and more.

Real-Time WYSIWYG Editor: The canvas shows a live, interactive preview of what your final page will look like.

Component Inspector: Click on any block to open a contextual panel where you can edit its properties (e.g., text content, colors, spacing, alignment).

Responsive Previews: Instantly switch the canvas view between Desktop, Tablet, and Mobile screen sizes to ensure your design is fully responsive.

Import / Export: Save your entire page layout as a JSON file and import it back into the builder at any time.

Extensible Block System: The application is built around a central "Block Registry," making it easy for developers to add new, custom block types with minimal effort.

🛠️ Tech Stack
This project is built with a modern, fast, and efficient set of tools:

Framework: React

Build Tool: Vite

Styling: Tailwind CSS

Drag & Drop: @dnd-kit

Unique IDs: uuid

🚀 Getting Started
Follow these instructions to get a local copy up and running for development and testing purposes.

Prerequisites
You need to have Node.js (version 18.x or higher) and npm installed on your machine.

Installation & Setup
Clone the repository:

git clone https://github.com/Kingpin-10/website-builder.git
cd website-builder

Install NPM packages:

npm install

Run the development server:

npm run dev

The application will now be running on http://localhost:5173 (or the next available port).

🏛️ How It Works (Architecture)
The application follows a clean, component-based architecture with a centralized state.

App.jsx: The root component that holds the primary state (the array of blocks) and orchestrates all interactions.

Canvas.jsx: The main workspace where blocks are rendered and sorted.

Palette.jsx: The sidebar displaying available blocks.

Inspector.jsx: The contextual sidebar for editing the properties of a selected block.

lib/blocks.jsx: The heart of the block system. This file contains a Block Registry, a declarative map of all available block types, their default properties, their editor fields, and their render functions. This pattern makes the entire application highly extensible.
