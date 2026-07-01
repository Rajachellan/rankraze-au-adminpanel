"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import RichTextEditor from "../../components/RichTextEditor";
import { Upload, X, Plus, Info, Trash2, Loader2 } from "lucide-react";
import { api, getApiBaseUrl } from "@/lib/api";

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
  images?: string;
  metaTitle: string;
  content?: string;
  metaDesc?: string;
  tags?: string[];
  keywords?: string[];
  focusKeyword?: string[];
  userName?: string;
  userEmail?: string;
  userImage?: string;
  userAbout?: string;
  userLinkedin?: string;
}

export default function BlogsPage() {
  const [formData, setFormData] = useState({
    title: "",
    category: CATEGORIES[0],
    metaTitle: "",
    metaDesc: "",
    status: "publish",
    userName: "",
    userEmail: "",
    userAbout: "",
    userImage: "", // preview only (base64 or existing URL)
    userLinkedin: ""
  });

  const [content, setContent] = useState("");
  const [tags, setTags] = useState<string[]>([]);
  const [keywords, setKeywords] = useState<string[]>([]);
  const [focusKeywords, setFocusKeywords] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState("");
  const [keywordInput, setKeywordInput] = useState("");
  const [focusKeywordInput, setFocusKeywordInput] = useState("");

  // Featured blog image
  const [image, setImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  // Author/user image (separate file from featured image)
  const [userImageFile, setUserImageFile] = useState<File | null>(null);

  const [loading, setLoading] = useState(false);
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [fetching, setFetching] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [message, setMessage] = useState({ type: "", text: "" });
  const [activeTab, setActiveTab] = useState<"edit" | "preview">("edit");

  // Delete state
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  // Search & Pagination States
  const [searchInput, setSearchInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalBlogsCount, setTotalBlogsCount] = useState(0);
  const blogsPerPage = 10;

  const TEMPLATES = {
    standard: {
      name: "Standard Blog",
      content: `<h2 class="text-2xl font-bold mb-4">Introduction</h2><p class="mb-6">Start with a hook that grabs the reader's attention and explains why this topic matters today...</p><h2 class="text-2xl font-bold mb-4">The Core Insight</h2><p class="mb-6">Deep dive into your main topic here. Use images to break up text and bold important keywords.</p><h2 class="text-2xl font-bold mb-4">Conclusion</h2><p class="mb-6">Summarize your findings and add a clear Call to Action (CTA) for the reader.</p>`
    },
    listicle: {
      name: "Listicle (Top 5)",
      content: `<p class="mb-6">In this post, we'll look at the top 5 ways to improve your strategy and achieve better results...</p><h2 class="text-2xl font-bold mb-4">1. Focus on Quality Content</h2><p class="mb-6">Quality always beats quantity in the long run. Focus on value...</p><h2 class="text-2xl font-bold mb-4">2. Consistency is Key</h2><p class="mb-6">Set a schedule and stick to it to build trust with your audience.</p><h2 class="text-2xl font-bold mb-4">3. Analyze Your Data</h2><p class="mb-6">Use analytics to understand what works and what doesn't.</p><h2 class="text-2xl font-bold mb-4">Conclusion</h2><p class="mb-6">Which one of these strategies will you try first?</p>`
    },
    caseStudy: {
      name: "Case Study",
      content: `<h2 class="text-2xl font-bold mb-4">The Client</h2><p class="mb-6">Background of the client, their industry, and their initial market position.</p><h2 class="text-2xl font-bold mb-4">The Challenge</h2><p class="mb-6">What specific problem were they trying to solve? Describe the pain points.</p><h2 class="text-2xl font-bold mb-4">Our Solution</h2><p class="mb-6">A step-by-step breakdown of how we helped them achieve their goals.</p><h2 class="text-2xl font-bold mb-4">Results & ROI</h2><p class="mb-6">The measurable impact of our work. Include percentages, growth metrics, and customer satisfaction.</p>`
    },
    faq: {
      name: "FAQ Guide",
      content: `<h2 class="text-2xl font-bold mb-4">Frequently Asked Questions</h2><h3 class="text-xl font-bold mb-2">What is [Subject]?</h3><p class="mb-6">A clear, concise definition of the subject at hand.</p><h3 class="text-xl font-bold mb-2">How does it work?</h3><p class="mb-6">A step-by-step explanation of the process or product.</p><h3 class="text-xl font-bold mb-2">Why choose our services?</h3><p class="mb-6">Explain your unique value proposition and advantages.</p>`
    }
  };

  const applyTemplate = (templateHtml: string) => {
    if (content.trim() && content !== "<p></p>") {
      if (!window.confirm("This will replace your current content. Continue?")) return;
    }
    setContent(templateHtml);
    setActiveTab("edit");
  };

  const API_BASE_URL = getApiBaseUrl();

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const fetchBlogs = useCallback(async (page = 1, search = "") => {
    setFetching(true);
    try {
      const data = await api.get(`/blogs?page=${page}&limit=${blogsPerPage}&search=${encodeURIComponent(search)}`);
      const blogsData = Array.isArray(data) ? data : (data.blogs || []);
      setBlogs(blogsData);
      setTotalPages(data.totalPages || 1);
      setTotalBlogsCount(data.totalBlogs || 0);
    } catch (error) {
      console.error("Failed to fetch blogs", error);
      setMessage({ type: "error", text: "Failed to load blogs" });
    } finally {
      setFetching(false);
    }
  }, []);

  // Debounce search input -> searchQuery
  useEffect(() => {
    const handle = setTimeout(() => {
      setSearchQuery(searchInput);
      setCurrentPage(1);
    }, 400);
    return () => clearTimeout(handle);
  }, [searchInput]);

  useEffect(() => {
    fetchBlogs(currentPage, searchQuery);
  }, [currentPage, searchQuery, fetchBlogs]);

  // Auto-dismiss success/error banners
  useEffect(() => {
    if (!message.text) return;
    const t = setTimeout(() => setMessage({ type: "", text: "" }), 4000);
    return () => clearTimeout(t);
  }, [message]);

  const handleAddTag = (type: "tags" | "keywords" | "focusKeywords") => {
    const value = type === "tags" ? tagInput : type === "keywords" ? keywordInput : focusKeywordInput;
    const setter = type === "tags" ? setTags : type === "keywords" ? setKeywords : setFocusKeywords;
    const inputSetter = type === "tags" ? setTagInput : type === "keywords" ? setKeywordInput : setFocusKeywordInput;

    const trimmed = value.trim();
    if (trimmed) {
      setter((prev: string[]) => (prev.includes(trimmed) ? prev : [...prev, trimmed]));
      inputSetter("");
    }
  };

  const handleRemoveTag = (type: "tags" | "keywords" | "focusKeywords", index: number) => {
    const setter = type === "tags" ? setTags : type === "keywords" ? setKeywords : setFocusKeywords;
    setter((prev: string[]) => prev.filter((_, i) => i !== index));
  };

  // Featured blog image
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const allowedTypes = ["image/webp", "image/jpeg", "image/jpg", "image/png"];
      if (!allowedTypes.includes(file.type)) {
        setMessage({ type: "error", text: "Only WebP, JPEG, and PNG images are allowed" });
        return;
      }
      const maxSizeMB = 5;
      if (file.size > maxSizeMB * 1024 * 1024) {
        setMessage({ type: "error", text: `Image must be smaller than ${maxSizeMB}MB` });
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

  // Author/user image - mirrors the featured image handling, stored as a separate File
  const handleUserImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const allowedTypes = ["image/webp", "image/jpeg", "image/jpg", "image/png"];
      if (!allowedTypes.includes(file.type)) {
        setMessage({ type: "error", text: "Only WebP, JPEG, and PNG images are allowed" });
        return;
      }
      const maxSizeMB = 5;
      if (file.size > maxSizeMB * 1024 * 1024) {
        setMessage({ type: "error", text: `Image must be smaller than ${maxSizeMB}MB` });
        return;
      }
      setUserImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        // base64 used ONLY for preview, not sent directly as the upload payload
        setFormData((prev) => ({
          ...prev,
          userImage: reader.result as string,
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const removeUserImage = () => {
    setFormData((prev) => ({ ...prev, userImage: "" }));
    setUserImageFile(null);
  };

  const handleEdit = async (blog: Blog) => {
    setEditingId(blog._id);
    setMessage({ type: "", text: "" });
    setActiveTab("edit");
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Fetch full blog data (including content) by ID
    try {
      const data = await api.get(`/blogs/id/${blog._id}`);
      const fullBlog = data.blog || data;

      setFormData({
        title: fullBlog.title || "",
        category: fullBlog.category || CATEGORIES[0],
        metaTitle: fullBlog.metaTitle || "",
        metaDesc: fullBlog.metaDesc || "",
        status: fullBlog.status || "publish",
        userName: fullBlog.userName || "",
        userEmail: fullBlog.userEmail || "",
        userAbout: fullBlog.userAbout || "",
        userLinkedin: fullBlog.userLinkedin || "",
        userImage: fullBlog.userImage
          ? (fullBlog.userImage.startsWith('http') || fullBlog.userImage.startsWith('data:')
              ? fullBlog.userImage
              : `${API_BASE_URL}${fullBlog.userImage}`)
          : ""
      });
      setContent(fullBlog.content || "");
      setTags(fullBlog.tags || []);
      setKeywords(fullBlog.keywords || []);
      setFocusKeywords(fullBlog.focusKeyword || []);
      const imgUrl = fullBlog.images;
      setImagePreview(imgUrl ? (imgUrl.startsWith('http') ? imgUrl : `${API_BASE_URL}${imgUrl}`) : null);
      setImage(null);
      setUserImageFile(null);
    } catch (error) {
      console.error("Failed to fetch full blog for editing", error);
      setMessage({ type: "error", text: "Failed to load blog content for editing" });
      // Fallback to whatever data we have from the list
      setFormData({
        title: blog.title || "",
        category: blog.category || CATEGORIES[0],
        metaTitle: blog.metaTitle || "",
        metaDesc: blog.metaDesc || "",
        status: blog.status || "publish",
        userName: blog.userName || "",
        userEmail: blog.userEmail || "",
        userAbout: blog.userAbout || "",
        userLinkedin: blog.userLinkedin || "",
        userImage: blog.userImage
          ? (blog.userImage.startsWith('http') || blog.userImage.startsWith('data:')
              ? blog.userImage
              : `${API_BASE_URL}${blog.userImage}`)
          : ""
      });
      setContent(blog.content || "");
      setTags(blog.tags || []);
      setKeywords(blog.keywords || []);
      setFocusKeywords(blog.focusKeyword || []);
      const imgUrl = blog.images;
      setImagePreview(imgUrl ? (imgUrl.startsWith('http') ? imgUrl : `${API_BASE_URL}${imgUrl}`) : null);
      setImage(null);
      setUserImageFile(null);
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setFormData({
      title: "",
      category: CATEGORIES[0],
      metaTitle: "",
      metaDesc: "",
      status: "publish",
      userName: "",
      userEmail: "",
      userAbout: "",
      userImage: "",
      userLinkedin: ""
    });
    setContent("");
    setTags([]);
    setKeywords([]);
    setFocusKeywords([]);
    setImagePreview(null);
    setImage(null);
    setUserImageFile(null);
    setActiveTab("edit");
    setMessage({ type: "", text: "" });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      setMessage({ type: "error", text: "Title is required" });
      return;
    }
    if (!content.trim() || content === "<p></p>") {
      setMessage({ type: "error", text: "Blog content cannot be empty" });
      return;
    }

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
      data.append("userName", formData.userName);
      data.append("userEmail", formData.userEmail);
      data.append("userAbout", formData.userAbout);
      data.append("userLinkedin", formData.userLinkedin);

      tags.forEach(tag => data.append("tags[]", tag));
      keywords.forEach(kw => data.append("keywords[]", kw));
      focusKeywords.forEach(fkw => data.append("focusKeyword[]", fkw));

      // Featured blog image (file field: "image")
      if (image) {
        data.append("image", image);
      }

      // Author/user image (file field: "userImage")
      if (userImageFile) {
        data.append("userImage", userImageFile);
      } else if (editingId && formData.userImage && !formData.userImage.startsWith("data:")) {
        // Editing existing blog, no new file chosen -> keep old URL string
        data.append("userImage", formData.userImage);
      } else if (!editingId === false && formData.userImage === "") {
        // user explicitly removed the image
        data.append("userImage", "");
      }

      const endpoint = editingId ? `/blogs/${editingId}` : "/blogs";
      const result = await (editingId ? api.put(endpoint, data) : api.post(endpoint, data));

      if (result.success || result.blog || result.data) {
        setMessage({ type: "success", text: `Blog ${editingId ? 'updated' : 'created'} successfully!` });
        if (!editingId) handleCancel();
        fetchBlogs(currentPage, searchQuery);
      } else {
        setMessage({ type: "error", text: result.message || "Something went wrong" });
      }
    } catch (error: any) {
      setMessage({ type: "error", text: error.message || "Failed to connect to the server" });
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteClick = (id: string) => {
    setConfirmDeleteId(id);
  };

  const cancelDelete = () => setConfirmDeleteId(null);

  const confirmDelete = async (id: string) => {
    setDeletingId(id);
    try {
      const result = await api.delete(`/blogs/${id}`);
      if (result.success !== false) {
        setMessage({ type: "success", text: "Blog deleted successfully" });
        if (editingId === id) handleCancel();

        const isLastItemOnPage = blogs.length === 1 && currentPage > 1;
        const nextPage = isLastItemOnPage ? currentPage - 1 : currentPage;
        setCurrentPage(nextPage);
        fetchBlogs(nextPage, searchQuery);
      } else {
        setMessage({ type: "error", text: result.message || "Failed to delete blog" });
      }
    } catch (error: any) {
      setMessage({ type: "error", text: error.message || "Failed to delete blog" });
    } finally {
      setDeletingId(null);
      setConfirmDeleteId(null);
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
            className="px-6 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-all shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
            {loading ? "Saving..." : (editingId ? "Update Blog" : "Publish Blog")}
          </button>
        </div>
      </div>

      {message.text && (
        <div className={`mb-6 p-4 rounded-lg flex items-center gap-3 ${message.type === 'success' ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-700 border border-red-200'}`}>
          <Info className="w-5 h-5 flex-shrink-0" />
          <p className="text-sm font-medium">{message.text}</p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {/* Templates Selection */}
          <div className="bg-blue-50/50 border border-blue-100 p-4 rounded-xl">
             <div className="flex items-center gap-2 mb-3">
                <Plus className="w-4 h-4 text-blue-600" />
                <span className="text-xs font-bold text-blue-800 uppercase tracking-wider">Quick Templates</span>
             </div>
             <div className="flex flex-wrap gap-2">
                {Object.entries(TEMPLATES).map(([key, template]) => (
                  <button
                    key={key}
                    onClick={() => applyTemplate(template.content)}
                    className="px-4 py-2 bg-white border border-blue-200 text-blue-700 text-xs font-bold rounded-lg hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all shadow-sm"
                  >
                    {template.name}
                  </button>
                ))}
             </div>
          </div>

          <div className="flex gap-1 p-1 bg-gray-100 rounded-xl w-fit">
            <button
              onClick={() => setActiveTab("edit")}
              className={`px-6 py-2 text-sm font-bold rounded-lg transition-all ${activeTab === "edit" ? "bg-white text-blue-600 shadow-sm" : "text-gray-500 hover:text-gray-700"}`}
            >
              Edit Content
            </button>
            <button
              onClick={() => setActiveTab("preview")}
              className={`px-6 py-2 text-sm font-bold rounded-lg transition-all ${activeTab === "preview" ? "bg-white text-blue-600 shadow-sm" : "text-gray-500 hover:text-gray-700"}`}
            >
              Live Preview
            </button>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 min-h-[500px]">
            {activeTab === "edit" ? (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Blog Title</label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    placeholder="Enter a catchy title..."
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-lg font-medium text-gray-900"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Content</label>
                  <RichTextEditor
                    value={content}
                    onChange={setContent}
                  />
                </div>
              </div>
            ) : (
              <div className="animate-fadeIn">
                <div className="mb-6 space-y-4">
                   <div className="flex items-center gap-2">
                      <span className="px-3 py-1 bg-blue-50 text-blue-600 text-xs font-bold rounded-full uppercase tracking-wider border border-blue-100">
                        {formData.category}
                      </span>
                      <span className="text-gray-300">•</span>
                      <span className="text-xs text-gray-400 font-medium lowercase">
                        {formData.status}
                      </span>
                   </div>
                   <h1 className="text-4xl font-extrabold text-gray-900 leading-tight">
                     {formData.title || "Blog Title Preview"}
                   </h1>
                </div>

                {imagePreview && (
                  <div className="relative h-64 w-full rounded-2xl overflow-hidden mb-8 shadow-sm">
                    <img src={imagePreview} alt="Blog Cover" className="w-full h-full object-cover" />
                  </div>
                )}

                <article
                  className="prose prose-slate prose-lg max-w-none
                  prose-headings:text-gray-900 prose-headings:font-extrabold
                  prose-p:text-gray-600 prose-p:leading-relaxed
                  prose-a:text-blue-600 prose-a:font-bold prose-a:no-underline hover:prose-a:underline
                  prose-img:rounded-2xl prose-img:shadow-lg
                  prose-blockquote:border-l-4 prose-blockquote:border-blue-500 prose-blockquote:bg-blue-50 prose-blockquote:p-4 prose-blockquote:rounded-r-xl prose-blockquote:text-blue-800 prose-blockquote:italic"
                  dangerouslySetInnerHTML={{ __html: content || "<p class='text-gray-400 italic'>No content written yet...</p>" }}
                />

                {(formData.userName || formData.userImage) && (
                  <div className="mt-10 pt-6 border-t border-gray-100 flex items-center gap-4">
                    {formData.userImage && (
                      <img src={formData.userImage} alt={formData.userName} className="w-12 h-12 rounded-full object-cover border" />
                    )}
                    <div>
                      <p className="text-sm font-bold text-gray-900">{formData.userName || "Author Name"}</p>
                      {formData.userAbout && <p className="text-xs text-gray-500 max-w-md">{formData.userAbout}</p>}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 space-y-6">
            <h2 className="text-lg font-bold text-gray-800 border-b pb-3">SEO Configuration</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="block text-sm font-semibold text-gray-700">Meta Title</label>
                  <span className={`text-xs font-medium ${formData.metaTitle.length > 60 ? 'text-red-500' : 'text-gray-400'}`}>
                    {formData.metaTitle.length}/60
                  </span>
                </div>
                <input
                  type="text"
                  name="metaTitle"
                  value={formData.metaTitle}
                  onChange={handleInputChange}
                  placeholder="SEO Title (Google results)"
                  maxLength={70}
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all text-gray-900"
                />
              </div>
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="block text-sm font-semibold text-gray-700">Meta Description</label>
                  <span className={`text-xs font-medium ${formData.metaDesc.length > 160 ? 'text-red-500' : 'text-gray-400'}`}>
                    {formData.metaDesc.length}/160
                  </span>
                </div>
                <textarea
                  name="metaDesc"
                  value={formData.metaDesc}
                  onChange={handleInputChange}
                  rows={2}
                  placeholder="Short summary for search engines..."
                  maxLength={200}
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none resize-none transition-all text-gray-900"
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

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 space-y-4">
            <h2 className="text-lg font-bold text-gray-800 border-b pb-3">
              Author Details
            </h2>

            {/* Name */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                User Name
              </label>
              <input
                type="text"
                name="userName"
                value={formData.userName}
                onChange={handleInputChange}
                className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="Enter author name"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                User Email
              </label>
              <input
                type="email"
                name="userEmail"
                value={formData.userEmail}
                onChange={handleInputChange}
                className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="Enter email"
              />
            </div>

            {/* About */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                About User
              </label>
              <textarea
                name="userAbout"
                value={formData.userAbout}
                onChange={handleInputChange}
                rows={3}
                className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none resize-none"
                placeholder="Short bio..."
              />
            </div>

            {/* LinkedIn */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                User LinkedIn
              </label>
              <input
                type="url"
                name="userLinkedin"
                value={formData.userLinkedin}
                onChange={handleInputChange}
                className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="Enter LinkedIn profile URL"
              />
            </div>

            {/* Image Upload (separate file field: userImage) */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                User Image
              </label>

              <input
                type="file"
                accept="image/webp,image/jpeg,image/png"
                onChange={handleUserImageChange}
                className="w-full text-sm"
              />

              {formData.userImage && (
                <div className="flex items-center gap-3 mt-3">
                  <img
                    src={formData.userImage}
                    alt="Author"
                    className="w-20 h-20 rounded-full object-cover border"
                  />
                  {userImageFile && (
                    <span className="text-xs text-gray-500 truncate max-w-[150px]">{userImageFile.name}</span>
                  )}
                  <button
                    type="button"
                    onClick={removeUserImage}
                    className="text-xs font-semibold text-red-500 hover:text-red-700"
                  >
                    Remove
                  </button>
                </div>
              )}
            </div>
          </div>

        </div>

        <div className="space-y-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 space-y-6">
            <h2 className="text-lg font-bold text-gray-800 border-b pb-3">Publishing</h2>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Category</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none appearance-none bg-no-repeat bg-[right_1rem_center] transition-all text-gray-900"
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
                  <p className="text-xs text-gray-500 font-medium">Upload image (WebP, JPEG, PNG)</p>
                  <p className="text-[10px] text-gray-400 mt-1">Recommended size 1200x630</p>
                </>
              )}
            </div>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleImageChange}
              accept="image/webp,image/jpeg,image/png"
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

      <div className="mt-12 bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4">
           <div>
             <h2 className="text-xl font-extrabold text-gray-900">All Blogs</h2>
             <span className="text-sm text-gray-500">{totalBlogsCount} entries total</span>
           </div>

           <div className="relative w-full md:w-64">
             <input
               type="text"
               value={searchInput}
               onChange={(e) => setSearchInput(e.target.value)}
               placeholder="Search blogs by title..."
               className="w-full pl-10 pr-4 py-2 text-sm rounded-lg border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
             />
             <svg
               className="absolute left-3 top-2.5 h-4 w-4 text-gray-400"
               fill="none"
               stroke="currentColor"
               viewBox="0 0 24 24"
             >
               <path
                 strokeLinecap="round"
                 strokeLinejoin="round"
                 strokeWidth={2}
                 d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
               />
             </svg>
           </div>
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
                      <div className="flex justify-end items-center gap-4">
                        <button
                          onClick={() => handleEdit(blog)}
                          className="text-blue-600 hover:text-blue-800 font-medium text-sm"
                        >
                          Edit
                        </button>

                        {confirmDeleteId === blog._id ? (
                          <div className="flex items-center gap-2">
                            <span className="text-xs text-gray-500">Delete?</span>
                            <button
                              onClick={() => confirmDelete(blog._id)}
                              disabled={deletingId === blog._id}
                              className="text-xs font-bold text-red-600 hover:text-red-800 disabled:opacity-50"
                            >
                              {deletingId === blog._id ? "..." : "Yes"}
                            </button>
                            <button
                              onClick={cancelDelete}
                              className="text-xs font-bold text-gray-500 hover:text-gray-700"
                            >
                              No
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => handleDeleteClick(blog._id)}
                            className="text-gray-400 hover:text-red-600 transition-colors"
                            title="Delete blog"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="mt-6 flex justify-center items-center gap-2">
          <button
            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Previous
          </button>

          <div className="flex gap-1 overflow-x-auto pb-1 max-w-[200px] sm:max-w-none">
            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i + 1}
                onClick={() => setCurrentPage(i + 1)}
                className={`flex-shrink-0 w-10 h-10 text-sm font-bold rounded-lg transition-all ${
                  currentPage === i + 1
                  ? "bg-blue-600 text-white shadow-md scale-105"
                  : "bg-white text-gray-600 hover:bg-gray-50 border border-gray-200"
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>

          <button
            onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Next
          </button>
        </div>
      )}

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
          className="flex-1 px-3 py-2 text-sm rounded-lg border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all text-gray-900"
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