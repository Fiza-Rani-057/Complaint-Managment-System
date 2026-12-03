import supabase from "../Pages/supabase.js";
import { useState } from "react";
const SubmitComplaintForm = () => {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [description, setDescription] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("");

    if (!title.trim() || !category || !description.trim()) {
      setMessage("Please fill all the required fields");
      return;
    }

    setLoading(true);

    try {
      const { data: userData, error: userError } =
        await supabase.auth.getUser();

      if (userError || !userData.user) {
        setMessage("Please login first");
        return;
      }

      const { error } = await supabase.from("complaints").insert([
        {
          user_id: userData.user.id,
          title: title.trim(),
          category,
          priority,
          description: description.trim(),
          status: "Pending",
        },
      ]);

      if (error) {
        setMessage(error.message);
      } else {
        setMessage("Complaint submitted successfully!");
        setTitle("");
        setCategory("");
        setPriority("Medium");
        setDescription("");
      }
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className="w-full max-w-3xl mt-5 mx-auto bg-white
    border border-gray-200 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.03)]
   shadow-md p-6 sm:p-8"
    >
      {/* Form Header */}
      <div className="mb-6">
        <h2 className="text-2xl  text-gray-900 font-bold">
          Submit a New Complaint
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          Fill out the details below so our team can review and resolve your
          issue.
        </p>
      </div>

      {/* Form Fields */}
      <form className="space-y-5" onSubmit={handleSubmit}>
        {/* 1. Complaint Title */}
        <div>
          <label
            htmlFor="title"
            className="block text-sm font-medium text-gray-700 mb-1.5"
          >
            Complaint Title
          </label>
          <input
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            type="text"
            placeholder="e.g., Wi-Fi not working in Lab 3"
            className="w-full px-4 py-2.5 text-sm text-gray-900 bg-white border border-gray-200 rounded-xl placeholder-gray-400 focus:outline-none focus:border-gray-400 transition-colors"
          />
        </div>

        {/* 2. Category & 3. Priority (2 Columns on Desktop) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {/* Category Dropdown */}
          <div>
            <label
              htmlFor="category"
              className="block text-sm font-medium text-gray-700 mb-1.5"
            >
              Category
            </label>
            <div className="relative">
              <select
                id="category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                defaultValue=""
                className="w-full appearance-none px-4 py-2.5 text-sm text-gray-900 bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-gray-400 transition-colors"
              >
                <option value="" disabled>
                  Select category
                </option>
                <option value="IT">IT</option>
                <option value="Electricity">Electricity</option>
                <option value="Water">Water</option>
                <option value="Other">Other</option>
              </select>
              {/* Custom Dropdown Arrow */}
              <span className="absolute inset-y-0 right-3.5 flex items-center pointer-events-none text-gray-400">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </span>
            </div>
          </div>

          {/* Priority Dropdown */}
          <div>
            <label
              htmlFor="priority"
              className="block text-sm font-medium text-gray-700 mb-1.5"
            >
              Priority
            </label>
            <div className="relative">
              <select
                id="priority"
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                defaultValue="Medium"
                className="w-full appearance-none px-4 py-2.5 text-sm text-gray-900 bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-gray-400 transition-colors"
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
              {/* Custom Dropdown Arrow */}
              <span className="absolute inset-y-0 right-3.5 flex items-center pointer-events-none text-gray-400">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </span>
            </div>
          </div>
        </div>

        {/* 4. Description */}
        <div>
          <label
            htmlFor="description"
            className="block text-sm font-medium text-gray-700 mb-1.5"
          >
            Description
          </label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows="4"
            placeholder="Describe the problem in detail, including location or room number..."
            className="w-full px-4 py-3 text-sm text-gray-900 bg-white border border-gray-200 rounded-xl placeholder-gray-400 focus:outline-none focus:border-gray-400 transition-colors resize-none"
          />
          {message && (
            <p
              className={`text-sm font-medium mt-2 ${
                message.includes("successfully")
                  ? "text-green-600"
                  : "text-red-500"
              }`}
            >
              {message}
            </p>
          )}
        </div>

        {/* 5. Submit Button */}
        <div className="pt-2 flex items-center justify-end">
          <button
            type="submit"
            disabled={loading}
            className="w-full sm:w-auto bg-[#E6FF2B] hover:bg-[#d8f21d] text-gray-900 font-semibold text-sm px-6 py-3 rounded-xl transition-colors cursor-pointer"
          >
            {loading ? "Submitting..." : "Submit Complaint"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default SubmitComplaintForm;
