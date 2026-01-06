"use client";
import DescriptionEditor from "../../components/DescriptionEditor";
import { useState } from "react";
import RichTextEditor from "../../components/RichTextEditor";
export default function BlogsPage() {
    const [description, setDescription] = useState("");
  return (
    <>
    <div>
      <h1 className="text-3xl font-bold mb-6">Blogs</h1>
      {/* <DescriptionEditor/> */}
       {/* <div className="min-h-screen p-6 bg-gray-50">
      <h1 className="text-2xl font-bold mb-4">Description</h1>

      <RichTextEditor
        value={description}
        onChange={setDescription}
      />
      <div className="mt-6 p-4 bg-white border rounded">
        <h2 className="font-bold mb-2">Preview:</h2>
        <div dangerouslySetInnerHTML={{ __html: description }} />
      </div>
    </div> */}
      </div>
        </>
  );
}
