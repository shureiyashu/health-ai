"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';

interface EmergencyContextType {
  isEmergencyActive: boolean;
  activateEmergency: () => void;
  deactivateEmergency: () => void;
}

const EmergencyContext = createContext<EmergencyContextType | undefined>(undefined);

export const EmergencyProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isEmergencyActive, setIsEmergencyActive] = useState(false);

  const activateEmergency = () => setIsEmergencyActive(true);
  const deactivateEmergency = () => setIsEmergencyActive(false);

  return (
    <EmergencyContext.Provider value={{ isEmergencyActive, activateEmergency, deactivateEmergency }}>
      {children}
    </EmergencyContext.Provider>
  );
};

export const useEmergency = () => {
  const context = useContext(EmergencyContext);
  if (!context) {
    throw new Error('useEmergency must be used within an EmergencyProvider');
  }
  return context;
};
