// "use client";

// import { useState } from "react";
// import dynamic from "next/dynamic";
// import "react-quill/dist/quill.snow.css";
// const ReactQuill = dynamic(() => import("react-quill"), {
//   ssr: false,
// });
// const modules = {
//   toolbar: [
//     [{ header: ["normal", 1, 2, false] }],
//     [{ list: "ordered" }, { list: "bullet" }],
//     [{ align: [] }],
//     ["bold", "italic", "underline", "strike"],
//     ["image", "link", "video"],
//     ["clean"],
//   ],
// };

// export default function DescriptionEditor() {
//   const [value, setValue] = useState("");

//   return (
//     <div className="bg-white border rounded-lg">
//       <label className="block text-sm font-semibold mb-2">
//         Description
//       </label>

//       <ReactQuill
//         theme="snow"
//         value={value}
//         onChange={setValue}
//         modules={modules}
//         placeholder="Enter description..."
//       />
//     </div>
//   );
// }


"use client";

import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";

export default function DescriptionEditor() {
  const editor = useEditor({
    extensions: [StarterKit],
    content: "",
    immediatelyRender: false,
  });

  return (
    <div className="border rounded-lg p-4 bg-white">
      <EditorContent editor={editor} />
    </div>
  );
}

