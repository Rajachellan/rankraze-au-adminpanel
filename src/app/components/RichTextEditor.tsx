// "use client";
// import dynamic from "next/dynamic";
// import { useMemo } from "react";
// import "react-quill/dist/quill.snow.css";

// const ReactQuill = dynamic(() => import("react-quill"), {
//   ssr: false,
// });

// export default function RichTextEditor({
//   value,
//   onChange,
// }: {
//   value: string;
//   onChange: (value: string) => void;
// }) {
//   const modules = useMemo(
//     () => ({
//       toolbar: [
//         [{ header: [1, 2, 3, false] }],
//         [{ list: "ordered" }, { list: "bullet" }],
//         [{ align: [] }],
//         ["bold", "italic", "underline", "strike"],
//         ["image", "link", "code-block"],
//         ["clean"],
//       ],
//     }),
//     []
//   );

//   return (
//     <ReactQuill
//       theme="snow"
//       value={value}
//       onChange={onChange}
//       modules={modules}
//       placeholder="Enter description..."
//     />
//   );
// }



"use client";

import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";

export default function RichTextEditor({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  const editor = useEditor({
    extensions: [StarterKit],
    content: value,
    onUpdate({ editor }) {
      onChange(editor.getHTML());
    },
  });

  if (!editor) return null;

  return (
    <div className="border rounded-lg p-3">
      <EditorContent editor={editor} />
    </div>
  );
}

