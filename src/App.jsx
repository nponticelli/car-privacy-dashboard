// src/App.jsx
import React, { useState } from "react";
import { Shield, MapPin, Car, Eye, Wifi } from "lucide-react";

function App() {
  const [locationTracking, setLocationTracking] = useState(true);
  const [cameraAccess, setCameraAccess] = useState(true);
  const [telemetrySharing, setTelemetrySharing] = useState(false);

  // Calculate summary state
  const sharingEnabled = locationTracking || cameraAccess || telemetrySharing;

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-gray-900">
      <div className="max-w-3xl w-full bg-gray-800 rounded-2xl shadow-2xl p-8 space-y-6 border border-gray-700 transition-all">

        {/* Header */}
        <div className="flex items-center gap-3 mb-2">
          <Car className="w-8 h-8 text-blue-400" />
          <h1 className="text-2xl font-bold">Car Privacy Dashboard</h1>
        </div>

        <p className="text-gray-300 mb-4">
          Control what data your connected car collects and shares.
        </p>

        {/* Toggle Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <PrivacyToggle
            icon={<MapPin className="w-6 h-6 text-green-400" />}
            title="Location Tracking"
            description="GPS and travel routes"
            enabled={locationTracking}
            setEnabled={setLocationTracking}
          />
          <PrivacyToggle
            icon={<Eye className="w-6 h-6 text-yellow-400" />}
            title="Camera Access"
            description="Interior & exterior feeds"
            enabled={cameraAccess}
            setEnabled={setCameraAccess}
          />
          <PrivacyToggle
            icon={<Wifi className="w-6 h-6 text-pink-400" />}
            title="Telemetry Sharing"
            description="Diagnostics & driver behavior"
            enabled={telemetrySharing}
            setEnabled={setTelemetrySharing}
          />
        </div>

        {/* Summary Section (fixed height to prevent resizing) */}
        <div className="border-t border-gray-700 pt-6 mt-6">
          <h2 className="text-lg font-semibold mb-2 flex items-center gap-2">
            <Shield className="w-5 h-5 text-blue-400" /> Privacy Summary
          </h2>

          <p className="text-gray-300 text-sm leading-relaxed min-h-[48px]">
            {sharingEnabled
              ? "Your car is currently sharing some data. Use the toggles above to disable any telemetry you are not comfortable with."
              : "Privacy mode is fully enabled. Your car is not sending any tracking or telemetry data."}
          </p>

          <div className="mt-4 flex gap-3">
            <button
              onClick={() => { setLocationTracking(false); setCameraAccess(false); setTelemetrySharing(false); }}
              className="px-4 py-2 rounded bg-green-600 hover:bg-green-700"
            >
              Enable Privacy Mode
            </button>
            <button
              onClick={() => { setLocationTracking(true); setCameraAccess(true); setTelemetrySharing(true); }}
              className="px-4 py-2 rounded bg-gray-700 hover:bg-gray-600"
            >
              Enable All Sharing
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function PrivacyToggle({ icon, title, description, enabled, setEnabled }) {
  return (
    <div className="bg-gray-700 rounded-xl p-4 border border-gray-600 hover:border-blue-500 transition h-full flex flex-col justify-between">
      <div className="flex items-start gap-3">
        {icon}
        <div>
          <h3 className="font-semibold text-gray-100">{title}</h3>
          <p className="text-sm text-gray-300 leading-tight">{description}</p>
        </div>
      </div>

      <div className="mt-4">
        <button
          onClick={() => setEnabled(!enabled)}
          aria-pressed={enabled}
          className={`relative inline-flex h-6 w-12 rounded-full transition-colors duration-200 ease-in-out ${
            enabled ? "bg-green-500" : "bg-gray-600"
          }`}
          style={{ flexShrink: 0 }}
        >
          <span
            aria-hidden="true"
            className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform duration-200 ease-in-out ${
              enabled ? "translate-x-6" : "translate-x-1"
            }`}
          />
        </button>
      </div>
    </div>
  );
}

export default App;
