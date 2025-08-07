import React, { useState } from 'react';
import LandForm from './components/LandForm';

function App() {
  const [naksha, setNaksha] = useState(null);

  const handleGenerateNaksha = async (formData) => {
    try {
      const response = await fetch("http://localhost:5000/api/generate-naksha", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      const result = await response.json();
      console.log("Naksha:", result);
      setNaksha(result);
    } catch (error) {
      console.error("Error generating naksha:", error);
      alert("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <LandForm onSubmit={handleGenerateNaksha} />

      {naksha && (
        <div className="mt-6 max-w-xl mx-auto p-4 bg-green-100 rounded-xl shadow space-y-2">
          <h3 className="text-xl font-semibold">📐 Naksha Result</h3>
          <p>{naksha.message}</p>
          <p><strong>Facing:</strong> {naksha.plan.facing}</p>
          <p><strong>Dimensions:</strong> {naksha.plan.length} ft x {naksha.plan.width} ft</p>
          <p><strong>Floors:</strong> {naksha.plan.floors}</p>
          <p><strong>AI Suggestion:</strong> {naksha.suggestion}</p>
        </div>
      )}
    </div>
  );
}

export default App;
