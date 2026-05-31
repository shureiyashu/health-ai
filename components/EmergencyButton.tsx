"use client"
import React, { useState, useEffect, useRef } from 'react';
import { PhoneCall, X, Ambulance, Users, ArrowLeft } from 'lucide-react';

export function EmergencyButton() {
  const [tapCount, setTapCount] = useState(0);
  const [emergencyActive, setEmergencyActive] = useState(false);
  const [emergencyCountdownActive, setEmergencyCountdownActive] = useState(false);
  const [countdown, setCountdown] = useState(5); // Initial countdown value
  const [isVibrating, setIsVibrating] = useState(false);
  const [personalInfo, setPersonalInfo] = useState<any>(null); // Placeholder for personal info
  const [theme, setTheme] = useState('light'); // Placeholder for theme, assuming a context or hook will provide this
  const tapTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const countdownIntervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    // Simulate fetching personal info
    setPersonalInfo({
      name: "John Doe",
      age: 30,
      bloodGroup: "A+",
      phone: "123-456-7890",
      emergencyContacts: [
        { name: "Jane Doe", relation: "Wife", phone: "098-765-4321" },
        { name: "Richard Roe", relation: "Father", phone: "111-222-3333" },
      ],
    });
  }, []);

  useEffect(() => {
    if (tapCount >= 3 && !emergencyCountdownActive && !emergencyActive) {
      setEmergencyCountdownActive(true);
      setCountdown(5); // Reset countdown
    }

    if (tapCount > 0) {
      if (tapTimeoutRef.current) {
        clearTimeout(tapTimeoutRef.current);
      }
      tapTimeoutRef.current = setTimeout(() => {
        setTapCount(0);
      }, 500); // Reset tap count if no new tap within 500ms
    }

    return () => {
      if (tapTimeoutRef.current) {
        clearTimeout(tapTimeoutRef.current);
      }
    };
  }, [tapCount, emergencyCountdownActive, emergencyActive]);

  useEffect(() => {
    if (emergencyCountdownActive) {
      countdownIntervalRef.current = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(countdownIntervalRef.current!);
            activateEmergency();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (countdownIntervalRef.current) {
        clearInterval(countdownIntervalRef.current);
      }
    };
  }, [emergencyCountdownActive]);

  const handleTap = () => {
    setTapCount((prev) => prev + 1);
  };

  const activateEmergency = () => {
    setEmergencyActive(true);
    setEmergencyCountdownActive(false);
    setTapCount(0); // Reset tap count after activation
    if (navigator.vibrate) {
      navigator.vibrate([500, 100, 500, 100, 500]); // Vibrate pattern
      setIsVibrating(true);
    }
  };

  const cancelEmergency = () => {
    setTapCount(0);
    setEmergencyActive(false);
    setEmergencyCountdownActive(false);
    setCountdown(10);
    setIsVibrating(false);
    if (tapTimeoutRef.current) {
      clearTimeout(tapTimeoutRef.current);
    }
    if (countdownIntervalRef.current) {
      clearInterval(countdownIntervalRef.current);
    }
  };

  return (
    <>
      <button
        onClick={handleTap}
        className="fixed bottom-4 right-4 bg-red-500 text-white p-4 rounded-full shadow-lg z-50 w-20 h-20 flex items-center justify-center text-center text-sm font-bold"
        aria-label="Emergency Button"
      >
        <PhoneCall className="w-8 h-8" />
        {tapCount > 0 && (
          <span className="absolute top-0 right-0 bg-blue-500 text-white rounded-full h-6 w-6 flex items-center justify-center text-xs">
            {tapCount}
          </span>
        )}
      </button>

      {emergencyCountdownActive && (
        <div className="fixed inset-0 bg-black bg-opacity-75 z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 max-w-md w-full text-center shadow-2xl">
            <h2 className={`${theme === 'dark' ? 'text-gray-100' : 'text-gray-900'} mb-2 text-lg sm:text-xl`}>Emergency Activating</h2>
            <p className={`${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'} mb-6`}>
              Emergency services will be contacted in
            </p>
            <div className="text-4xl sm:text-5xl text-red-600 dark:text-red-400 mb-6">{countdown}</div>
            <button
              onClick={cancelEmergency}
              className={`w-full py-3 sm:py-4 ${theme === 'dark' ? 'bg-gray-700 text-gray-200 hover:bg-gray-600' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'} rounded-xl transition-colors flex items-center justify-center gap-2 touch-manipulation active:scale-95`}
            >
              <X className="w-5 h-5" />
              Cancel Emergency
            </button>
          </div>
        </div>
      )}

      {/* Active Emergency Modal */}
      {emergencyActive && (
        <div className="fixed inset-0 bg-red-600 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-4 max-w-2xl w-full overflow-y-auto">
            <div className="text-center mb-4">
              <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
                <Ambulance className="w-12 h-12 text-red-600" />
              </div>
              <h2 className="text-red-600 mb-2">🚨 EMERGENCY ACTIVE 🚨</h2>
              <p className="text-gray-700">Emergency services are being contacted</p>
              {isVibrating && (
                <p className="text-red-600 mt-2">📳 Device is vibrating continuously</p>
              )}
            </div>

            {/* Patient Info */}
            {personalInfo && (
              <div className="bg-gray-50 rounded-xl p-2 mb-4">
                <h3 className="text-gray-900 mb-3">Patient Information</h3>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="text-gray-600">Name:</span>
                    <p className="text-gray-900">{personalInfo.name || 'Not set'}</p>
                  </div>
                  <div>
                    <span className="text-gray-600">Age:</span>
                    <p className="text-gray-900">{personalInfo.age || 'Not set'}</p>
                  </div>
                  <div>
                    <span className="text-gray-600">Blood Group:</span>
                    <p className="text-red-600">{personalInfo.bloodGroup || 'Not set'}</p>
                  </div>
                  <div>
                    <span className="text-gray-600">Phone:</span>
                    <p className="text-gray-900">{personalInfo.phone || 'Not set'}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Emergency Actions */}
            <div className="space-y-3 mb-4">
              <div className="flex items-center gap-3 p-2 bg-green-50 rounded-lg">
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white">
                  ✓
                </div>
                <div className="flex-1">
                  <p className="text-gray-900">Emergency Services Contacted</p>
                  <p className="text-gray-600">102 has been alerted</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-2 bg-green-50 rounded-lg">
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white">
                  ✓
                </div>
                <div className="flex-1">
                  <p className="text-gray-900">Emergency Contacts Notified</p>
                  <p className="text-gray-600">
                    {personalInfo?.emergencyContacts?.length || 0} contact(s) alerted
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-2 bg-green-50 rounded-lg">
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white">
                  ✓
                </div>
                <div className="flex-1">
                  <p className="text-gray-900">Location Shared</p>
                  <p className="text-gray-600">GPS coordinates sent</p>
                </div>
              </div>
            </div>

            {/* Contacts Alerted */}
            {personalInfo?.emergencyContacts && personalInfo.emergencyContacts.length > 0 && (
              <div className="bg-blue-50 rounded-xl p-2 mb-4">
                <h3 className="text-gray-900 mb-2 flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  Contacts Alerted
                </h3>
                <div className="space-y-2">
                  {personalInfo.emergencyContacts.map((contact: any, index: number) => (
                    <div key={index} className="flex items-center justify-between text-sm">
                      <span className="text-gray-700">
                        {contact.name} ({contact.relation})
                      </span>
                      <span className="text-gray-600">{contact.phone}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <button
               onClick={cancelEmergency}
               className="w-full py-4 bg-gray-200 text-gray-700 rounded-xl hover:bg-gray-300 transition-colors flex items-center justify-center gap-2"
             >
               <X className="w-5 h-5" />
               Cancel Emergency
             </button>
             <button
               onClick={cancelEmergency}
               className="w-full py-4 bg-gray-200 text-gray-700 rounded-xl hover:bg-gray-300 transition-colors flex items-center justify-center gap-2 mt-2"
             >
               <ArrowLeft className="w-5 h-5" />
               Back
             </button>
          </div>
        </div>
      )}
    </>
  );
}
