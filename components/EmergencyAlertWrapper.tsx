"use client";

import React from 'react';
import EmergencyAlert from '@/components/EmergencyAlert';
import { useEmergency } from '@/context/EmergencyContext';

const EmergencyAlertWrapper: React.FC = () => {
  const { isEmergencyActive, deactivateEmergency } = useEmergency();
  return isEmergencyActive ? (
    <EmergencyAlert
      message="Health records sent, GPS location sent, etc."
      onClose={deactivateEmergency}
    />
  ) : null;
};

export default EmergencyAlertWrapper;
