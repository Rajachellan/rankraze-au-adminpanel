"use client";

import { useState, useRef } from "react";
import RichTextEditor from "../../components/RichTextEditor";
import { Upload, X, Plus, Info } from "lucide-react";

const CATEGORIES = [
  "Digital Marketing",
  "Digital Marketing Service",
  "Web Services",
  "Branding",
  "Video Productions",
  "Extended Reality",
  "AI Services",
  "Software Development",
  "React JS Development Company",
];

const STATUS_OPTIONS = ["draft", "publish", "private"];

interface Blog {
  _id: string;
  title: string;
  category: string;
  status: string;
  createdAt: string;
  image?: string;
  metaTitle: string;
  content?: string;
  metaDesc?: string;
  tags?: string[];
  keywords?: string[];
  focusKeywords?: string[];
}



export default function BlogsPage() {
  const [formData, setFormData] = useState({
    title: "",
    category: CATEGORIES[0],
    metaTitle: "",
    metaDesc: "",
    status: "publish",
  });

  const [content, setContent] = useState("");
  const [tags, setTags] = useState<string[]>([]);
  const [keywords, setKeywords] = useState<string[]>([]);
  const [focusKeywords, setFocusKeywords] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState("");
  const [keywordInput, setKeywordInput] = useState("");
  const [focusKeywordInput, setFocusKeywordInput] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [fetching, setFetching] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [message, setMessage] = useState({ type: "", text: "" });



  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const fetchBlogs = async () => {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000'}/api/blogs`);
      if (response.ok) {
        const data = await response.json();
        const blogsData = Array.isArray(data) ? data : (data.blogs || []);
        setBlogs(blogsData);
      }
    } catch (error) {
      console.error("Failed to fetch blogs", error);
    } finally {
      setFetching(false);
    }
  };

  useState(() => {
    fetchBlogs();
  });


  const handleAddTag = (type: "tags" | "keywords" | "focusKeywords") => {
    const value = type === "tags" ? tagInput : type === "keywords" ? keywordInput : focusKeywordInput;
    const setter = type === "tags" ? setTags : type === "keywords" ? setKeywords : setFocusKeywords;
    const inputSetter = type === "tags" ? setTagInput : type === "keywords" ? setKeywordInput : setFocusKeywordInput;

    if (value.trim()) {
      setter((prev) => [...prev, value.trim()]);
      inputSetter("");
    }
  };

  const handleRemoveTag = (type: "tags" | "keywords" | "focusKeywords", index: number) => {
    const setter = type === "tags" ? setTags : type === "keywords" ? setKeywords : setFocusKeywords;
    setter((prev) => prev.filter((_, i) => i !== index));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.type !== "image/webp") {
        setMessage({ type: "error", text: "Only WebP images are allowed" });
        return;
      }
      setImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleEdit = (blog: Blog) => {
    setEditingId(blog._id);
    setFormData({
      title: blog.title || "",
      category: blog.category || CATEGORIES[0],
      metaTitle: blog.metaTitle || "",
      metaDesc: blog.metaDesc || "",
      status: blog.status || "publish",
    });
    setContent(blog.content || "");
    setTags(blog.tags || []);
    setKeywords(blog.keywords || []);
    setFocusKeywords(blog.focusKeywords || []);
    setImagePreview(blog.image ? `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000'}${blog.image}` : null);
    setImage(null); // Reset file input
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancel = () => {
    setEditingId(null);
    setFormData({
      title: "",
      category: CATEGORIES[0],
      metaTitle: "",
      metaDesc: "",
      status: "publish",
    });
    setContent("");
    setTags([]);
    setKeywords([]);
    setFocusKeywords([]);
    setImagePreview(null);
    setImage(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {

    e.preventDefault();
    setLoading(true);
    setMessage({ type: "", text: "" });

    try {
      const data = new FormData();
      data.append("title", formData.title);
      data.append("category", formData.category);
      data.append("content", content);
      data.append("metaTitle", formData.metaTitle);
      data.append("metaDesc", formData.metaDesc);
      data.append("status", formData.status);
      
      tags.forEach(tag => data.append("tags[]", tag));
      keywords.forEach(kw => data.append("keywords[]", kw));
      focusKeywords.forEach(fkw => data.append("focusKeyword[]", fkw));

      if (image) {
        data.append("image", image);
      }



      const url = editingId 
        ? `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000'}/api/blogs/${editingId}`
        : `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000'}/api/blogs`;

      const response = await fetch(url, {
        method: editingId ? "PUT" : "POST",
        body: data,
      });

      const result = await response.json();

      if (response.ok) {
        setMessage({ type: "success", text: `Blog ${editingId ? 'updated' : 'created'} successfully!` });
        if (!editingId) handleCancel(); // Reset form if creating
        fetchBlogs(); // Refresh list


      } else {
        setMessage({ type: "error", text: result.message || "Something went wrong" });
      }
    } catch (error) {
      setMessage({ type: "error", text: "Failed to connect to the server" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto pb-12">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
          {editingId ? "Edit Blog" : "Create New Blog"}
        </h1>
        <div className="flex gap-3">
          <button 
             onClick={handleCancel}
             className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>

          <button 
            onClick={handleSubmit}
            disabled={loading}
            className="px-6 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-all shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Saving..." : (editingId ? "Update Blog" : "Publish Blog")}
          </button>


        </div>
      </div>

      {message.text && (
        <div className={`mb-6 p-4 rounded-lg flex items-center gap-3 ${message.type === 'success' ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-700 border border-red-200'}`}>
          <Info className="w-5 h-5" />
          <p className="text-sm font-medium">{message.text}</p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Main Content Card */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Blog Title</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                placeholder="Enter a catchy title..."
                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-lg font-medium"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Content</label>
              <div className="prose prose-sm max-w-none">
                <RichTextEditor
                  value={content}
                  onChange={setContent}
                />
              </div>
            </div>
          </div>

          {/* SEO Metadata Card */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 space-y-6">
            <h2 className="text-lg font-bold text-gray-800 border-b pb-3">SEO Configuration</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Meta Title</label>
                <input
                  type="text"
                  name="metaTitle"
                  value={formData.metaTitle}
                  onChange={handleInputChange}
                  placeholder="SEO Title (Google results)"
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Meta Description</label>
                <textarea
                  name="metaDesc"
                  value={formData.metaDesc}
                  onChange={handleInputChange}
                  rows={2}
                  placeholder="Short summary for search engines..."
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none resize-none transition-all"
                />
              </div>
            </div>

            <div className="space-y-4">
              <TagInputSection 
                label="Keywords" 
                items={keywords} 
                inputValue={keywordInput}
                setInputValue={setKeywordInput}
                onAdd={() => handleAddTag("keywords")}
                onRemove={(i) => handleRemoveTag("keywords", i)}
                placeholder="Add focus keywords..."
              />
              
              <TagInputSection 
                label="Focus Keywords" 
                items={focusKeywords} 
                inputValue={focusKeywordInput}
                setInputValue={setFocusKeywordInput}
                onAdd={() => handleAddTag("focusKeywords")}
                onRemove={(i) => handleRemoveTag("focusKeywords", i)}
                placeholder="Target specific keywords..."
              />

              <TagInputSection 
                label="Tags" 
                items={tags} 
                inputValue={tagInput}
                setInputValue={setTagInput}
                onAdd={() => handleAddTag("tags")}
                onRemove={(i) => handleRemoveTag("tags", i)}
                placeholder="General blog tags..."
              />
            </div>
          </div>
        </div>

        {/* Sidebar Settings */}
        <div className="space-y-8">
          {/* Publishing Info */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 space-y-6">
            <h2 className="text-lg font-bold text-gray-800 border-b pb-3">Publishing</h2>
            
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Category</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none appearance-none bg-no-repeat bg-[right_1rem_center] transition-all"
                style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%236B7280'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`, backgroundSize: '1.25rem' }}
              >
                {CATEGORIES.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Status</label>
              <div className="flex gap-2 p-1 bg-gray-50 rounded-lg">
                {STATUS_OPTIONS.map(opt => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, status: opt }))}
                    className={`flex-1 py-1.5 text-xs font-bold rounded-md transition-all capitalize ${formData.status === opt ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Featured Image */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 space-y-4">
            <h2 className="text-lg font-bold text-gray-800 border-b pb-3">Featured Image</h2>
            
            <div 
              onClick={() => fileInputRef.current?.click()}
              className={`relative h-48 rounded-lg border-2 border-dashed border-gray-200 flex flex-col items-center justify-center cursor-pointer hover:bg-gray-50 transition-colors overflow-hidden ${imagePreview ? 'border-solid' : ''}`}
            >
              {imagePreview ? (
                <>
                  <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center">
                    <p className="text-white text-sm font-medium">Change Image</p>
                  </div>
                </>
              ) : (
                <>
                  <Upload className="w-10 h-10 text-gray-300 mb-2" />
                  <p className="text-xs text-gray-500 font-medium">Upload WebP image</p>
                  <p className="text-[10px] text-gray-400 mt-1">Recommended size 1200x630</p>
                </>
              )}
            </div>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleImageChange}
              accept="image/webp"
              className="hidden"
            />
            {image && (
              <div className="flex items-center justify-between text-xs py-2 px-3 bg-blue-50 text-blue-700 rounded-md">
                <span className="truncate max-w-[150px]">{image.name}</span>
                <button onClick={() => {setImage(null); setImagePreview(null);}} className="hover:text-red-500">
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Blog List Section */}
      <div className="mt-12 bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
           <h2 className="text-xl font-extrabold text-gray-900">All Blogs</h2>
           <span className="text-sm text-gray-500">{blogs.length} entries</span>
        </div>
        
        {fetching ? (
           <div className="p-8 text-center text-gray-500">Loading blogs...</div>
        ) : blogs.length === 0 ? (
           <div className="p-8 text-center text-gray-500">No blogs found. Create one above!</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 text-gray-600 font-semibold text-xs uppercase tracking-wider">
                <tr>
                   <th className="px-6 py-4">Title</th>
                   <th className="px-6 py-4">Category</th>
                   <th className="px-6 py-4">Status</th>
                   <th className="px-6 py-4">Date</th>
                   <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {blogs.map((blog) => (
                  <tr key={blog._id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-medium text-gray-900 line-clamp-1 max-w-xs" title={blog.title}>{blog.title}</div>
                      <div className="text-xs text-gray-400 mt-0.5 max-w-xs truncate">{blog.metaTitle}</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-2.5 py-1 text-xs font-semibold bg-blue-50 text-blue-700 rounded-full border border-blue-100">
                        {blog.category}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 text-xs font-semibold rounded-full border ${
                        blog.status === 'publish' ? 'bg-green-50 text-green-700 border-green-100' : 
                        blog.status === 'draft' ? 'bg-yellow-50 text-yellow-700 border-yellow-100' :
                        'bg-gray-50 text-gray-600 border-gray-100'
                      }`}>
                        {blog.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">
                      {new Date(blog.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-right">

                       <button 
                         onClick={() => handleEdit(blog)}
                         className="text-blue-600 hover:text-blue-800 font-medium text-sm"
                       >
                         Edit
                       </button>
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

function TagInputSection({ 
  label, 
  items, 
  inputValue, 
  setInputValue, 
  onAdd, 
  onRemove, 
  placeholder 
}: { 
  label: string, 
  items: string[], 
  inputValue: string, 
  setInputValue: (v: string) => void,
  onAdd: () => void,
  onRemove: (i: number) => void,
  placeholder: string
}) {
  return (
    <div>
      <label className="block text-sm font-semibold text-gray-700 mb-2">{label}</label>
      <div className="flex flex-wrap gap-2 mb-2">
        {items.map((item, idx) => (
          <span key={idx} className="inline-flex items-center gap-1 px-2.5 py-1 bg-blue-50 text-blue-700 text-xs font-bold rounded-full border border-blue-100">
            {item}
            <button onClick={() => onRemove(idx)} className="hover:text-red-500">
              <X className="w-3 h-3" />
            </button>
          </span>
        ))}
      </div>
      <div className="flex gap-2">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), onAdd())}
          placeholder={placeholder}
          className="flex-1 px-3 py-2 text-sm rounded-lg border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
        />
        <button
          type="button"
          onClick={onAdd}
          className="p-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
