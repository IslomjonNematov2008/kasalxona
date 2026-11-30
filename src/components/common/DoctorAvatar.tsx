import React, { useState } from 'react';
import { Doctor } from '../../types';
import { Stethoscope } from 'lucide-react';

interface DoctorAvatarProps {
  doctor: Doctor;
  className?: string;
}

export const DoctorAvatar: React.FC<DoctorAvatarProps> = ({ doctor, className = '' }) => {
  const [imgError, setImgError] = useState(false);

  if (doctor.portraitUrl && !imgError) {
    return (
      <div className={`relative overflow-hidden bg-[#121212] ${className}`}>
        <img
          src={doctor.portraitUrl}
          alt={doctor.name}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#191919] via-transparent to-transparent opacity-60"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex flex-col items-center justify-center overflow-hidden bg-[#121212] ${className}`}
      style={{
        backgroundImage: `radial-gradient(circle at 50% 35%, ${doctor.accentTone}24 0%, #121212 72%)`,
      }}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 240 280"
        className="absolute inset-0 h-full w-full opacity-20"
      >
        <circle cx="120" cy="110" r="76" stroke={doctor.accentTone} strokeWidth="0.75" fill="none" />
        <circle cx="120" cy="110" r="108" stroke="#FFFFFF" strokeOpacity="0.2" strokeWidth="0.5" fill="none" />
        <line x1="20" y1="220" x2="220" y2="220" stroke="#FFFFFF" strokeOpacity="0.15" strokeWidth="0.75" />
      </svg>

      <div
        className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full border border-white/15 bg-[#191919]/90"
        style={{ boxShadow: `0 0 32px ${doctor.accentTone}22` }}
      >
        <span className="font-display text-2xl font-semibold tracking-tight text-white">
          {doctor.initials}
        </span>
      </div>
      <div className="relative z-10 mt-3 flex items-center gap-1.5 text-xs text-[#A1A1A1]">
        <Stethoscope className="h-3.5 w-3.5" style={{ color: doctor.accentTone }} />
        <span>MEDICARE 3D</span>
      </div>
    </div>
  );
};
