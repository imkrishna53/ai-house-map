import React, { useState } from 'react';

const LandForm = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    length: '',
    width: '',
    facing: 'North',
    floors: 1,
    bedrooms: 2,
    bathrooms: 1,
    kitchen: 1,
    poojaRoom: false,
    vastu: false,
  });

  const handleChange = (e) => {
    const { name, type, value, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-xl mx-auto p-6 bg-white rounded-xl shadow space-y-4">
      <h2 className="text-2xl font-bold text-center mb-4">🧱 Enter Land & Room Details</h2>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block">Length (ft)</label>
          <input type="number" name="length" value={formData.length} onChange={handleChange} className="w-full border p-2 rounded" required />
        </div>
        <div>
          <label className="block">Width (ft)</label>
          <input type="number" name="width" value={formData.width} onChange={handleChange} className="w-full border p-2 rounded" required />
        </div>
      </div>

      <div>
        <label className="block">Facing</label>
        <select name="facing" value={formData.facing} onChange={handleChange} className="w-full border p-2 rounded">
          <option>North</option>
          <option>East</option>
          <option>West</option>
          <option>South</option>
        </select>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block">Floors</label>
          <input type="number" name="floors" value={formData.floors} onChange={handleChange} className="w-full border p-2 rounded" required />
        </div>
        <div>
          <label className="block">Bedrooms</label>
          <input type="number" name="bedrooms" value={formData.bedrooms} onChange={handleChange} className="w-full border p-2 rounded" required />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block">Bathrooms</label>
          <input type="number" name="bathrooms" value={formData.bathrooms} onChange={handleChange} className="w-full border p-2 rounded" required />
        </div>
        <div>
          <label className="block">Kitchens</label>
          <input type="number" name="kitchen" value={formData.kitchen} onChange={handleChange} className="w-full border p-2 rounded" required />
        </div>
      </div>

      <div className="flex gap-4 items-center mt-2">
        <label className="inline-flex items-center">
          <input type="checkbox" name="poojaRoom" checked={formData.poojaRoom} onChange={handleChange} className="mr-2" />
          Include Pooja Room
        </label>
        <label className="inline-flex items-center">
          <input type="checkbox" name="vastu" checked={formData.vastu} onChange={handleChange} className="mr-2" />
          Follow Vastu
        </label>
      </div>

      <button type="submit" className="w-full bg-blue-600 text-white font-semibold py-2 rounded hover:bg-blue-700">
        🏗️ Generate Naksha
      </button>
    </form>
  );
};

export default LandForm;
