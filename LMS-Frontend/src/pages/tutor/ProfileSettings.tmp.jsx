// Temporary stub for Tutor Profile Settings (restoring build)

import React from "react";
import { useNavigate } from "react-router-dom";

export default function TutorProfileSettings() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="p-8 bg-white border rounded-lg shadow text-center">
        <h2 className="text-lg font-semibold mb-2">Profile Settings (temporary stub)</h2>
        <p className="text-sm text-gray-600 mb-4">Original settings UI is being restored. Account tab scrolling preserved.</p>
        <div className="flex gap-2 justify-center">
          <button onClick={() => navigate('/tutor/profile-settings')} className="px-4 py-2 rounded bg-indigo-600 text-white">Reload</button>
        </div>
      </div>
    </div>
  );
}
