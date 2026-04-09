"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import Image from "@tiptap/extension-image";
import Link from "@tiptap/extension-link";
import Placeholder from "@tiptap/extension-placeholder";
import TextAlign from "@tiptap/extension-text-align";
import { 
  Bold, 
  Italic, 
  Underline as UnderlineIcon, 
  List, 
  ListOrdered, 
  Quote, 
  Heading1, 
  Heading2, 
  AlignLeft, 
  AlignCenter, 
  AlignRight, 
  Link as LinkIcon, 
  Image as ImageIcon,
  Layout,
  Code
} from "lucide-react";

const TEMPLATES = {
  standard: `
    <h2>Introduction</h2>
    <p>Write a compelling intro here...</p>
    <h2>Key Insights</h2>
    <ul>
      <li>Point 1</li>
      <li>Point 2</li>
    </ul>
    <h2>Conclusion</h2>
    <p>Summarize the main points...</p>
  `,
  caseStudy: `
    <h2>Background</h2>
    <p>Describe the client and context...</p>
    <h2>The Challenge</h2>
    <p>What problem were we trying to solve?</p>
    <h2>Our Solution</h2>
    <p>How did we approach it?</p>
    <h2>Results & Impact</h2>
    <p>What were the outcomes?</p>
  `,
  productReview: `
    <h2>Overview</h2>
    <p>Brief description of the product...</p>
    <h2>Key Features</h2>
    <ul>
      <li>Feature 1</li>
      <li>Feature 2</li>
    </ul>
    <h2>Pros & Cons</h2>
    <p><strong>Pros:</strong> ...</p>
    <p><strong>Cons:</strong> ...</p>
    <h2>Final Verdict</h2>
    <p>Is it worth it?</p>
  `
};

const MenuBar = ({ editor }: { editor: any }) => {
  if (!editor) return null;

  const addLink = () => {
    const url = window.prompt("Enter URL");
    if (url) {
      editor.chain().focus().setLink({ href: url }).run();
    }
  };

  const addImage = () => {
    const url = window.prompt("Enter Image URL");
    if (url) {
      editor.chain().focus().setImage({ src: url }).run();
    }
  };

  const insertTemplate = (type: keyof typeof TEMPLATES) => {
    editor.commands.setContent(TEMPLATES[type]);
  };

  return (
    <div className="flex flex-wrap items-center gap-1 pb-3 mb-4 border-b border-gray-100">
      <div className="flex items-center gap-1 pr-2 border-r border-gray-200 mr-1">
        <button
          onClick={() => editor.chain().focus().toggleBold().run()}
          className={`p-2 rounded-md transition-all ${editor.isActive("bold") ? "bg-blue-100 text-blue-600" : "hover:bg-gray-100 text-gray-600"}`}
          title="Bold"
        >
          <Bold size={18} />
        </button>
        <button
          onClick={() => editor.chain().focus().toggleItalic().run()}
          className={`p-2 rounded-md transition-all ${editor.isActive("italic") ? "bg-blue-100 text-blue-600" : "hover:bg-gray-100 text-gray-600"}`}
          title="Italic"
        >
          <Italic size={18} />
        </button>
        <button
          onClick={() => editor.chain().focus().toggleUnderline().run()}
          className={`p-2 rounded-md transition-all ${editor.isActive("underline") ? "bg-blue-100 text-blue-600" : "hover:bg-gray-100 text-gray-600"}`}
          title="Underline"
        >
          <UnderlineIcon size={18} />
        </button>
      </div>

      <div className="flex items-center gap-1 pr-2 border-r border-gray-200 mr-1">
        <button
          onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
          className={`p-2 rounded-md transition-all ${editor.isActive("heading", { level: 1 }) ? "bg-blue-100 text-blue-600" : "hover:bg-gray-100 text-gray-600"}`}
          title="Heading 1"
        >
          <Heading1 size={18} />
        </button>
        <button
          onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
          className={`p-2 rounded-md transition-all ${editor.isActive("heading", { level: 2 }) ? "bg-blue-100 text-blue-600" : "hover:bg-gray-100 text-gray-600"}`}
          title="Heading 2"
        >
          <Heading2 size={18} />
        </button>
      </div>

      <div className="flex items-center gap-1 pr-2 border-r border-gray-200 mr-1">
        <button
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          className={`p-2 rounded-md transition-all ${editor.isActive("bulletList") ? "bg-blue-100 text-blue-600" : "hover:bg-gray-100 text-gray-600"}`}
          title="Bullet List"
        >
          <List size={18} />
        </button>
        <button
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          className={`p-2 rounded-md transition-all ${editor.isActive("orderedList") ? "bg-blue-100 text-blue-600" : "hover:bg-gray-100 text-gray-600"}`}
          title="Ordered List"
        >
          <ListOrdered size={18} />
        </button>
        <button
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
          className={`p-2 rounded-md transition-all ${editor.isActive("blockquote") ? "bg-blue-100 text-blue-600" : "hover:bg-gray-100 text-gray-600"}`}
          title="Quote"
        >
          <Quote size={18} />
        </button>
      </div>

      <div className="flex items-center gap-1 pr-2 border-r border-gray-200 mr-1">
        <button
          onClick={() => editor.chain().focus().setTextAlign("left").run()}
          className={`p-2 rounded-md transition-all ${editor.isActive({ textAlign: "left" }) ? "bg-blue-100 text-blue-600" : "hover:bg-gray-100 text-gray-600"}`}
          title="Align Left"
        >
          <AlignLeft size={18} />
        </button>
        <button
          onClick={() => editor.chain().focus().setTextAlign("center").run()}
          className={`p-2 rounded-md transition-all ${editor.isActive({ textAlign: "center" }) ? "bg-blue-100 text-blue-600" : "hover:bg-gray-100 text-gray-600"}`}
          title="Align Center"
        >
          <AlignCenter size={18} />
        </button>
        <button
          onClick={() => editor.chain().focus().setTextAlign("right").run()}
          className={`p-2 rounded-md transition-all ${editor.isActive({ textAlign: "right" }) ? "bg-blue-100 text-blue-600" : "hover:bg-gray-100 text-gray-600"}`}
          title="Align Right"
        >
          <AlignRight size={18} />
        </button>
      </div>

      <div className="flex items-center gap-1">
        <button
          onClick={addLink}
          className={`p-2 rounded-md transition-all ${editor.isActive("link") ? "bg-blue-100 text-blue-600" : "hover:bg-gray-100 text-gray-600"}`}
          title="Add Link"
        >
          <LinkIcon size={18} />
        </button>
        <button
          onClick={addImage}
          className="p-2 rounded-md hover:bg-gray-100 text-gray-600 transition-all"
          title="Add Image"
        >
          <ImageIcon size={18} />
        </button>
      </div>

      <div className="ml-auto relative group">
        <button className="flex items-center gap-2 px-3 py-1.5 bg-gray-50 border border-gray-200 rounded-lg text-xs font-bold text-gray-700 hover:bg-gray-100 transition-all">
          <Layout size={14} />
          Templates
        </button>
        <div className="absolute right-0 top-full mt-1 w-48 bg-white border border-gray-200 rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50 pointer-events-none group-hover:pointer-events-auto">
          <div className="p-1">
            <button 
              onClick={() => insertTemplate("standard")}
              className="w-full text-left px-3 py-2 text-[13px] font-medium text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-colors"
            >
              Standard Blog
            </button>
            <button 
              onClick={() => insertTemplate("caseStudy")}
              className="w-full text-left px-3 py-2 text-[13px] font-medium text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-colors"
            >
              Case Study
            </button>
            <button 
              onClick={() => insertTemplate("productReview")}
              className="w-full text-left px-3 py-2 text-[13px] font-medium text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-colors"
            >
              Product Review
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function DescriptionEditor() {
  const editor = useEditor({
    extensions: [
      StarterKit,
      Underline,
      Image,
      Link.configure({
        openOnClick: false,
      }),
      TextAlign.configure({
        types: ["heading", "paragraph"],
      }),
      Placeholder.configure({
        placeholder: "Start writing your blog content...",
      }),
    ],
    content: "",
    immediatelyRender: false,
    editorProps: {
      attributes: {
        class: "prose prose-sm sm:prose-base lg:prose-lg xl:prose-xl focus:outline-none min-h-[300px] max-w-none p-2",
      },
    },
  });

  return (
    <div className="w-full bg-white border border-gray-200 rounded-2xl p-6 shadow-sm ring-1 ring-gray-950/5 transition-all focus-within:ring-4 focus-within:ring-blue-500/5 focus-within:border-blue-500/50">
      <MenuBar editor={editor} />
      <div className="relative">
        <EditorContent editor={editor} />
      </div>
      <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-gray-400">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-500"></div>
          Editor Ready
        </div>
        <div className="flex items-center gap-2">
          <Code size={12} />
          Tiptap Advanced Editor
        </div>
      </div>
    </div>
  );
}
