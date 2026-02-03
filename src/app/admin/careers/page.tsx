"use client";

import { useState } from "react";
import RichTextEditor from "../../components/RichTextEditor";
import { X, Plus, Info, Briefcase, MapPin, Search } from "lucide-react";

const JOB_TYPES = ["Full-time", "Part-time", "Internship"];

export default function CareersPage() {
  const [formData, setFormData] = useState({
    jobTitle: "",
    jobType: JOB_TYPES[0],
    workExpierience: "",
    city: "Chennai",
    state: "TamilNadu",
    country: "India",
    location: "Anna Nagar",
    isActive: true,
  });

  const [jobDescription, setJobDescription] = useState("");
  const [responsibilities, setResponsibilities] = useState<string[]>([]);
  const [skills, setSkills] = useState<string[]>([]);
  
  const [responsibilityInput, setResponsibilityInput] = useState("");
  const [skillInput, setSkillInput] = useState("");
  
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    const val = type === "checkbox" ? (e.target as HTMLInputElement).checked : value;
    setFormData((prev) => ({ ...prev, [name]: val }));
  };

  const handleAddListItem = (type: "responsibilities" | "skills") => {
    const value = type === "responsibilities" ? responsibilityInput : skillInput;
    const setter = type === "responsibilities" ? setResponsibilities : setSkills;
    const inputSetter = type === "responsibilities" ? setResponsibilityInput : setSkillInput;

    if (value.trim()) {
      setter((prev) => [...prev, value.trim()]);
      inputSetter("");
    }
  };

  const handleRemoveListItem = (type: "responsibilities" | "skills", index: number) => {
    const setter = type === "responsibilities" ? setResponsibilities : setSkills;
    setter((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: "", text: "" });

    try {
      const payload = {
        ...formData,
        jobDescription,
        responsibilities,
        skills,
      };

      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000'}/api/jobs`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (response.ok) {
        setMessage({ type: "success", text: "Job post created successfully!" });
      } else {
        setMessage({ type: "error", text: result.error || result.message || "Something went wrong" });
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
        <div>
           <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Post a New Job</h1>
           <p className="text-gray-500 mt-1">Hire the best talent for Rankraze</p>
        </div>
        <div className="flex gap-3">
          <button 
             className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button 
            onClick={handleSubmit}
            disabled={loading}
            className="px-6 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-all shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Posting..." : "Post Job"}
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
          {/* Main Job Info */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 space-y-6">
            <div className="flex items-center gap-2 text-indigo-600 mb-2">
              <Briefcase className="w-5 h-5" />
              <h2 className="text-lg font-bold">Job Details</h2>
            </div>
            
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Job Title</label>
              <input
                type="text"
                name="jobTitle"
                value={formData.jobTitle}
                onChange={handleInputChange}
                placeholder="e.g. Senior Frontend Developer"
                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-lg font-medium"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Job Type</label>
                <select
                  name="jobType"
                  value={formData.jobType}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none appearance-none bg-no-repeat bg-[right_1rem_center]"
                  style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%236B7280'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`, backgroundSize: '1.25rem' }}
                >
                  {JOB_TYPES.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Experience Required</label>
                <input
                  type="text"
                  name="workExpierience"
                  value={formData.workExpierience}
                  onChange={handleInputChange}
                  placeholder="e.g. 2-4 years"
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Job Description</label>
              <RichTextEditor
                value={jobDescription}
                onChange={setJobDescription}
              />
            </div>
          </div>

          {/* List Items (Responsibilities & Skills) */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 space-y-8">
            <ListItemSection 
              label="Responsibilities" 
              items={responsibilities} 
              inputValue={responsibilityInput}
              setInputValue={setResponsibilityInput}
              onAdd={() => handleAddListItem("responsibilities")}
              onRemove={(i) => handleRemoveListItem("responsibilities", i)}
              placeholder="Add a responsibility..."
            />

            <hr className="border-gray-100" />

            <ListItemSection 
              label="Required Skills" 
              items={skills} 
              inputValue={skillInput}
              setInputValue={setSkillInput}
              onAdd={() => handleAddListItem("skills")}
              onRemove={(i) => handleRemoveListItem("skills", i)}
              placeholder="Add a required skill..."
            />
          </div>
        </div>

        {/* Location & Status Sidebar */}
        <div className="space-y-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 space-y-6">
            <div className="flex items-center gap-2 text-indigo-600 mb-2">
              <MapPin className="w-5 h-5" />
              <h2 className="text-lg font-bold">Location Info</h2>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Office Location</label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none text-sm transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">City</label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none text-sm transition-all"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">State</label>
                  <input
                    type="text"
                    name="state"
                    value={formData.state}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none text-sm transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Country</label>
                  <input
                    type="text"
                    name="country"
                    value={formData.country}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none text-sm transition-all"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-bold text-gray-900">Active Status</h3>
                <p className="text-xs text-gray-500">Show this job on careers page</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input 
                  type="checkbox" 
                  name="isActive"
                  checked={formData.isActive}
                  onChange={handleInputChange}
                  className="sr-only peer" 
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:width-5 after:transition-all peer-checked:bg-indigo-600"></div>
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ListItemSection({ 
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
      <label className="block text-sm font-semibold text-gray-800 mb-3">{label}</label>
      <div className="space-y-2 mb-4">
        {items.map((item, idx) => (
          <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-100 group">
            <span className="text-sm text-gray-700">{item}</span>
            <button onClick={() => onRemove(idx)} className="text-gray-400 hover:text-red-500 transition-colors">
              <X className="w-4 h-4" />
            </button>
          </div>
        ))}
        {items.length === 0 && (
          <p className="text-xs text-gray-400 italic">No {label.toLowerCase()} added yet.</p>
        )}
      </div>
      <div className="flex gap-2">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), onAdd())}
          placeholder={placeholder}
          className="flex-1 px-4 py-2 text-sm rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
        />
        <button
          type="button"
          onClick={onAdd}
          className="px-4 py-2 bg-indigo-50 text-indigo-600 font-bold rounded-lg hover:bg-indigo-100 transition-colors flex items-center gap-1 text-sm"
        >
          <Plus className="w-4 h-4" />
          Add
        </button>
      </div>
    </div>
  );
}
