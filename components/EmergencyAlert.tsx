"use client";

import React from 'react';

interface EmergencyAlertProps {
  message: string;
  onClose: () => void;
}

const EmergencyAlert: React.FC<EmergencyAlertProps> = ({ message, onClose }) => {
  return (
    <div className="fixed inset-0 bg-red-700 bg-opacity-95 flex items-center justify-center z-[100] p-4">
      <div className="text-white text-center text-2xl font-bold space-y-4">
        <p>{message}</p>
        <button
          onClick={onClose}
          className="mt-8 px-6 py-3 bg-white text-red-700 rounded-lg shadow-lg hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50"
        >
          Dismiss
        </button>
      </div>
    </div>
  );
};

export default EmergencyAlert;
