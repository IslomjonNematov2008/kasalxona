import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Star, ArrowUpRight, Calendar } from 'lucide-react';
import { Doctor, LanguageCode } from '../../types';
import { DEPARTMENTS } from '../../data/departments';
import { DoctorAvatar } from './DoctorAvatar';

interface DoctorCardProps {
  doctor: Doctor;
}

export const DoctorCard: React.FC<DoctorCardProps> = ({ doctor }) => {
  const { t, i18n } = useTranslation();
  const lang = (i18n.language || 'uz').slice(0, 2) as LanguageCode;
  const dept = DEPARTMENTS.find((d) => d.slug === doctor.departmentSlug);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#191919] transition-colors duration-200 hover:border-white/25">
      <Link to={`/doctors/${doctor.slug}`} className="block aspect-[3/4] w-full overflow-hidden">
        <DoctorAvatar doctor={doctor} className="h-full w-full" />
      </Link>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-xs font-medium text-[#FF8A3D]">
          {dept ? dept.name[lang] : doctor.departmentSlug}
          <span className="mx-1.5 text-white/30" aria-hidden="true">·</span>
          <span className="text-[#A1A1A1] tabular-nums">
            {doctor.experienceYears} {t('doctors.experienceLabel')}
          </span>
        </p>

        <h3 className="mt-1.5 font-display text-lg font-semibold text-white">
          <Link to={`/doctors/${doctor.slug}`} className="hover:text-[#FF8A3D] transition-colors">
            {doctor.name}
          </Link>
        </h3>

        <p className="mt-1 text-xs text-[#A1A1A1] line-clamp-1">{doctor.specialty[lang]}</p>

        <p className="mt-3 text-sm text-[#A1A1A1] leading-relaxed line-clamp-2">
          {doctor.bio[lang]}
        </p>

        <div className="mt-4 space-y-1.5 border-t border-white/10 pt-3.5 text-xs text-[#A1A1A1]">
          <p className="truncate">
            <span className="text-white/70">{t('doctors.educationLabel')}: </span>
            {doctor.education[lang]}
          </p>
          <p className="truncate">
            <span className="text-white/70">{t('doctors.languagesLabel')}: </span>
            {doctor.languages.join(' · ')}
          </p>
          <p className="inline-flex items-center gap-1.5 tabular-nums text-white/85">
            <Star className="h-3.5 w-3.5 text-[#FF8A3D] fill-[#FF8A3D]" aria-hidden="true" />
            <span>{doctor.demoRating.toFixed(1)}</span>
            <span className="text-[#A1A1A1]">({t('doctors.demoRatingLabel')})</span>
          </p>
        </div>

        <div className="mt-5 flex items-center gap-2.5 pt-1">
          <Link
            to={`/doctors/${doctor.slug}`}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-white/12 bg-[#121212] px-3 py-2.5 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:border-white/30"
          >
            <span>{t('doctors.viewProfile')}</span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
          </Link>
          <Link
            to={`/appointments?doctor=${doctor.id}&department=${doctor.departmentSlug}`}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#E52535] px-3 py-2.5 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#c81e2d]"
          >
            <Calendar className="h-3.5 w-3.5 shrink-0" />
            <span>{t('doctors.bookDoctor')}</span>
          </Link>
        </div>
      </div>
    </article>
  );
};
