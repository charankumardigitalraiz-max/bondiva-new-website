import React from 'react';
import { HostDirectory } from '../components/HostDirectory';
import { HOSTS } from '../data/mockData';
import type { CallMode, HostProfile } from '../types';

interface DiscoverPageProps {
  onStartCall: (host: HostProfile, mode: CallMode) => void;
}

export const DiscoverPage: React.FC<DiscoverPageProps> = ({ onStartCall }) => {
  return (
    <div className="bg-[#FFF8F8] py-6">
      <HostDirectory hosts={HOSTS} onStartCall={onStartCall} />
    </div>
  );
};
