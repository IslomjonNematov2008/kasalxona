import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, Calendar, GraduationCap, Languages, Star, Clock } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { LanguageCode } from '../../types';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { DoctorAvatar } from '../../components/common/DoctorAvatar';
import { formatCurrencyUzs } from '../../utils/cn';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

export const DoctorDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { t, i18n } = useTranslation();
  const lang = (i18n.language || 'uz').slice(0, 2) as LanguageCode;

  const doctors = useAppStore((s) => s.doctors);
  const departments = useAppStore((s) => s.departments);

  const doctor = doctors.find((d) => d.slug === slug);
  const department = doctor
    ? departments.find((d) => d.slug === doctor.departmentSlug)
    : undefined;

  useDocumentTitle(
    doctor ? doctor.name : t('common.notFoundTitle'),
    doctor ? doctor.specialty[lang] : undefined
  );

  if (!doctor) {
    return (
      <div className="mx-auto max-w-[1360px] px-4 py-20 text-center">
        <h1 className="font-display text-3xl font-bold text-white">
          {t('common.notFoundTitle')}
        </h1>
        <Link
          to="/doctors"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#E52535] px-5 py-3 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{t('doctors.backToDoctors')}</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-[#080808] py-10 sm:py-14">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <Breadcrumb
          items={[
            { label: t('nav.doctors'), to: '/doctors' },
            { label: doctor.name },
          ]}
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Portrait */}
          <div className="lg:col-span-4 overflow-hidden rounded-2xl border border-white/10 bg-[#191919]">
            <div className="aspect-[3/4] w-full">
              <DoctorAvatar doctor={doctor} className="h-full w-full" />
            </div>
          </div>

          {/* Profile Body */}
          <div className="lg:col-span-8 space-y-6 rounded-2xl border border-white/10 bg-[#191919] p-6 sm:p-10">
            <div>
              {department && (
                <Link
                  to={`/departments/${department.slug}`}
                  className="text-xs font-semibold uppercase tracking-wider text-[#FF8A3D] hover:underline"
                >
                  {department.name[lang]}
                </Link>
              )}
              <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-white">
                {doctor.name}
              </h1>
              <p className="mt-2 text-base text-[#A1A1A1]">{doctor.specialty[lang]}</p>

              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-white/90">
                <span className="inline-flex items-center gap-1.5 tabular-nums">
                  <Star className="h-4 w-4 text-[#FF8A3D] fill-[#FF8A3D]" />
                  <span>{doctor.demoRating.toFixed(1)}</span>
                  <span className="text-[#A1A1A1]">
                    ({doctor.demoReviewsCount} · {t('doctors.demoRatingLabel')})
                  </span>
                </span>
                <span className="text-white/30">·</span>
                <span className="tabular-nums">
                  {doctor.experienceYears} {t('doctors.experienceLabel')}
                </span>
              </div>
            </div>

            <div className="border-t border-white/10 pt-6">
              <p className="text-base text-[#A1A1A1] leading-relaxed">{doctor.bio[lang]}</p>
            </div>

            <div className="grid grid-cols-1 gap-4 border-t border-white/10 pt-6 sm:grid-cols-2">
              <div className="rounded-xl border border-white/10 bg-[#121212] p-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#FF8A3D]">
                  <GraduationCap className="h-4 w-4" />
                  <span>{t('doctors.educationLabel')}</span>
                </div>
                <p className="mt-2 text-sm text-white">{doctor.education[lang]}</p>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#121212] p-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#FF8A3D]">
                  <Languages className="h-4 w-4" />
                  <span>{t('doctors.languagesLabel')}</span>
                </div>
                <p className="mt-2 text-sm text-white">{doctor.languages.join(' · ')}</p>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#121212] p-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#FF8A3D]">
                  <Clock className="h-4 w-4" />
                  <span>{t('doctors.availableDaysLabel')}</span>
                </div>
                <p className="mt-2 text-sm font-mono-tabular text-white">
                  {doctor.availableDays.join(' · ')}
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#121212] p-4">
                <p className="text-xs font-semibold text-[#FF8A3D]">
                  {t('doctors.feeLabel')}
                </p>
                <p className="mt-2 text-lg font-mono-tabular font-semibold text-white">
                  {formatCurrencyUzs(doctor.consultationFeeUzs, lang)}
                </p>
              </div>
            </div>

            <p className="rounded-xl border border-white/10 bg-[#121212] px-4 py-3 text-xs text-[#A1A1A1]">
              {t('doctors.demoNotice')}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                to={`/appointments?doctor=${doctor.id}&department=${doctor.departmentSlug}`}
                className="inline-flex items-center justify-center gap-2 rounded-xl gradient-accent-bg px-6 py-3.5 text-sm font-semibold text-white"
              >
                <Calendar className="h-4 w-4" />
                <span>{t('doctors.bookDoctor')}</span>
              </Link>
              <Link
                to="/doctors"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#121212] px-5 py-3.5 text-sm font-semibold text-white hover:border-white/30"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>{t('doctors.backToDoctors')}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorDetailPage;
