import { useState } from "react";

const EquipmentForm = ({
  initialData,
  onSubmit,
  submitText = "Add Equipment",
}) => {
  const [formData, setFormData] = useState({
    name: initialData?.name || "",
    type: initialData?.type || "",
    status: initialData?.status || "Available",
  });

  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    e.preventDefault();
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);

    try {
      await onSubmit({
        name: formData.name.trim(),
        type: formData.type.trim(),
        status: formData.status,
      });
    } finally {
    }
    setSubmitting(false);
  };

  const inputSection =
    "w-full border border-gray-300 rounded-lg px-4 py-2 outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="px-16">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Equipment Name
        </label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter equipment name"
          minLength={2}
          maxLength={100}
          required
          className={inputSection}
        />
      </div>

      <div className="px-16">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Equipment Type
        </label>
        <input
          type="text"
          name="type"
          value={formData.type}
          onChange={handleChange}
          placeholder="eg: ROV"
          minLength={2}
          maxLength={100}
          required
          className={inputSection}
        />
      </div>

      <div className="px-16">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Equipment Name
        </label>
        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
          className={inputSection}
        >
          <option value="In use">In use</option>
          <option value="Available">Available</option>
          <option value="Maintenance">Maintenance</option>
        </select>
      </div>
      <div className="pt-3 px-16 mb-2">
        <button
          type="submit"
          disabled={submitting}
          className="w-full bg-primary  text-white py-3 rounded-lg font-medium hover:opacity-60 transition"
        >
          {submitting ? "pleas wait." : submitText}
        </button>
      </div>
    </form>
  );
};

export default EquipmentForm;
