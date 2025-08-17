import React, { useState } from "react";

const NewAlertModal = ({ isOpen, onClose, onCreate }) => {
  const [formData, setFormData] = useState({
    instrument: "NIFTY 50",
    condition: "Last price",
    type: ">=",
    value: "",
    alertType: "Only alert",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCreate = () => {
    onCreate(formData);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 z-50 flex items-center justify-center" onClick={onClose}>
      <div className="bg-white rounded-lg p-6 w-[600px]" onClick={(e) => e.stopPropagation()}>
        <input
          className="w-full mb-4 p-2 border rounded"
          name="instrument"
          value={formData.instrument}
          onChange={handleChange}
        />

        <div className="flex gap-2 mb-4">
          <select name="condition" className="border p-2 rounded" onChange={handleChange}>
            <option>Last price</option>
            {/* Add more conditions if needed */}
          </select>
          <span className="flex items-center">of</span>
          <input
            type="text"
            value={`${formData.instrument} (INDICES)`}
            className="border p-2 rounded w-full"
            readOnly
          />
          <select name="type" className="border p-2 rounded" value={formData.type} onChange={handleChange}>
            <option value=">=">&ge;</option>
            <option value="<=">&le;</option>
            <option value="==">=</option>
          </select>
          <span className="flex items-center">than</span>
          <input
            name="value"
            type="number"
            className="border p-2 rounded w-28"
            placeholder="25461.00"
            value={formData.value}
            onChange={handleChange}
          />
        </div>

        <div className="mb-4">
          <label className="mr-4">
            <input
              type="radio"
              name="alertType"
              value="Only alert"
              checked={formData.alertType === "Only alert"}
              onChange={handleChange}
            />{" "}
            Only alert
          </label>
          <label>
            <input
              type="radio"
              name="alertType"
              value="Alert Triggers Order (ATO)"
              checked={formData.alertType === "Alert Triggers Order (ATO)"}
              onChange={handleChange}
            />{" "}
            Alert Triggers Order (ATO)
          </label>
        </div>

        <div className="flex justify-end gap-2">
          <button className="bg-blue-600 text-white px-4 py-2 rounded" onClick={handleCreate}>
            Create
          </button>
          <button className="border px-4 py-2 rounded" onClick={onClose}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default NewAlertModal;
