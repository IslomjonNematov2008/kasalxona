import React, { Suspense, lazy } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowRight, Building2, CheckCircle2, ShieldCheck, Users } from 'lucide-react';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { CLINIC_IMAGES, DEMO_CLINIC_STATS, MODERN_EQUIPMENT } from '../../data/clinicInfo';
import { LanguageCode } from '../../types';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

const DiagnosticScanner3D = lazy(() => import('../../components/3d/DiagnosticScanner3D'));

export const AboutPage: React.FC = () => {
  const { t, i18n } = useTranslation();
  const lang = (i18n.language || 'uz').slice(0, 2) as LanguageCode;

  useDocumentTitle(t('nav.about'), t('about.subtitle'));

  const values = t('about.values', { returnObjects: true }) as Array<{
    title: string;
    desc: string;
  }>;

  return (
    <div className="bg-[#080808] py-10 sm:py-14">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <Breadcrumb items={[{ label: t('nav.about') }]} />

        {/* Header */}
        <div className="max-w-3xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#FF8A3D]">
            {t('about.kicker')}
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
            {t('about.title')}
          </h1>
          <p className="text-base sm:text-lg text-[#A1A1A1] leading-relaxed">
            {t('about.subtitle')}
          </p>
        </div>

        {/* Hero Image Composition */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-8 overflow-hidden rounded-2xl border border-white/10 bg-[#121212]">
            <img
              src={CLINIC_IMAGES.architectureHero}
              alt="MEDICARE 3D clinic exterior facility"
              referrerPolicy="no-referrer"
              className="h-64 sm:h-96 lg:h-full w-full object-cover"
            />
          </div>
          <div className="lg:col-span-4 flex flex-col justify-between gap-6 rounded-2xl border border-white/10 bg-[#191919] p-6 sm:p-8">
            <div>
              <Building2 className="h-6 w-6 text-[#FF641F]" />
              <h2 className="mt-4 font-display text-2xl font-semibold text-white">
                {t('about.overviewTitle')}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#A1A1A1] leading-relaxed">
                {t('about.overviewText')}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4 border-t border-white/10 pt-5">
              {DEMO_CLINIC_STATS.slice(0, 2).map((s) => (
                <div key={s.id}>
                  <p className="font-display text-2xl font-bold text-white tabular-nums">
                    {s.value}
                  </p>
                  <p className="mt-1 text-xs text-[#A1A1A1]">{s.label[lang]}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-[#191919] p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#E52535]">
              01
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-white">
              {t('about.missionTitle')}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#A1A1A1] leading-relaxed">
              {t('about.missionText')}
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#191919] p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#FF8A3D]">
              02
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-white">
              {t('about.visionTitle')}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#A1A1A1] leading-relaxed">
              {t('about.visionText')}
            </p>
          </div>
        </div>

        {/* Core Values */}
        <div className="mt-14">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white">
            {t('about.valuesTitle')}
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            {Array.isArray(values) &&
              values.map((val) => (
                <div
                  key={val.title}
                  className="rounded-2xl border border-white/10 bg-[#121212] p-6"
                >
                  <CheckCircle2 className="h-5 w-5 text-[#FF641F]" />
                  <h3 className="mt-3 font-display text-lg font-semibold text-white">
                    {val.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#A1A1A1] leading-relaxed">{val.desc}</p>
                </div>
              ))}
          </div>
        </div>

        {/* Medical Technology & 3D Equipment */}
        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          <div className="lg:col-span-6 space-y-4">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white">
              {t('home.equipmentTitle')}
            </h2>
            <p className="text-sm sm:text-base text-[#A1A1A1] leading-relaxed">
              {t('home.equipmentDesc')}
            </p>
            <Suspense
              fallback={
                <div className="flex h-[360px] items-center justify-center rounded-xl border border-white/10 bg-[#121212] text-sm text-[#A1A1A1]">
                  {t('common.loading')}
                </div>
              }
            >
              <DiagnosticScanner3D />
            </Suspense>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#191919]">
              <img
                src={CLINIC_IMAGES.mriSuite}
                alt="Diagnostic suite interior"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="h-56 w-full object-cover"
              />
              <div className="p-6">
                <h3 className="font-display text-xl font-semibold text-white">
                  {t('about.standardsTitle')}
                </h3>
                <p className="mt-2 text-sm text-[#A1A1A1] leading-relaxed">
                  {t('about.standardsDesc')}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {MODERN_EQUIPMENT.slice(0, 2).map((eq) => (
                <div
                  key={eq.id}
                  className="rounded-2xl border border-white/10 bg-[#191919] p-5"
                >
                  <ShieldCheck className="h-5 w-5 text-[#E52535]" />
                  <h4 className="mt-3 font-display text-base font-semibold text-white">
                    {eq.name}
                  </h4>
                  <p className="mt-1.5 text-xs text-[#A1A1A1] leading-relaxed">
                    {eq.description[lang]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Team Banner */}
        <div className="mt-16 flex flex-col gap-6 rounded-2xl border border-white/10 bg-[#191919] p-6 sm:p-10 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#FF8A3D] uppercase">
              <Users className="h-4 w-4" />
              <span>{t('nav.doctors')}</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white">
              {t('about.teamTitle')}
            </h2>
            <p className="text-sm sm:text-base text-[#A1A1A1]">{t('about.teamDesc')}</p>
          </div>
          <Link
            to="/doctors"
            className="inline-flex items-center justify-center gap-2 rounded-xl gradient-accent-bg px-6 py-3.5 text-sm font-semibold text-white whitespace-nowrap shrink-0"
          >
            <span>{t('hero.ctaSecondary')}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
