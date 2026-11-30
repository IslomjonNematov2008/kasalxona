import React, { Suspense, lazy, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Clock,
  Quote,
} from 'lucide-react';
import {
  CLINIC_IMAGES,
  DEMO_CLINIC_STATS,
  MODERN_EQUIPMENT,
} from '../../data/clinicInfo';
import { SERVICES } from '../../data/services';
import { FAQ_ITEMS, MEDICAL_ARTICLES, TESTIMONIALS } from '../../data/editorial';
import { useAppStore } from '../../store/useAppStore';
import { LanguageCode } from '../../types';
import { SectionHeader } from '../../components/common/SectionHeader';
import { DoctorCard } from '../../components/common/DoctorCard';
import { DepartmentIcon } from '../../components/common/DepartmentIcon';
import { Accordion } from '../../components/ui/Accordion';
import { formatCurrencyUzs } from '../../utils/cn';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const HeartSceneCanvas = lazy(() => import('../../components/3d/HeartSceneCanvas'));
const DiagnosticScanner3D = lazy(() => import('../../components/3d/DiagnosticScanner3D'));

export const HomePage: React.FC = () => {
  const { t, i18n } = useTranslation();
  const lang = (i18n.language || 'uz').slice(0, 2) as LanguageCode;
  const reducedMotion = useReducedMotion();

  const doctors = useAppStore((s) => s.doctors);
  const departments = useAppStore((s) => s.departments);

  const [testimonialIdx, setTestimonialIdx] = useState(0);

  useDocumentTitle(t('nav.home'), t('hero.subtitle'));

  const featuredDoctors = doctors.filter((d) => d.featured && d.isActive !== false).slice(0, 4);
  const popularServices = SERVICES.filter((s) => s.popular).slice(0, 6);
  const whyItems = t('home.whyItems', { returnObjects: true }) as Array<{
    title: string;
    desc: string;
  }>;

  const activeTestimonial = TESTIMONIALS[testimonialIdx % TESTIMONIALS.length];
  const activeTestimonialDept = departments.find(
    (d) => d.slug === activeTestimonial.departmentSlug
  );

  return (
    <div className="bg-[#080808] text-white">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 right-0 h-[540px] w-[540px] rounded-full opacity-25 blur-3xl"
          style={{
            background: 'radial-gradient(circle, #E52535 0%, #FF641F 45%, transparent 72%)',
          }}
        />

        <div className="mx-auto grid max-w-[1360px] grid-cols-1 items-center gap-8 px-4 pt-10 pb-14 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-16">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <p className="text-xs font-semibold tracking-wider text-[#FF8A3D] uppercase">
              {t('hero.kicker')}
            </p>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-bold leading-[1.08] tracking-tight text-white">
              {t('hero.headline')}
            </h1>

            <p className="max-w-xl text-base sm:text-lg text-[#A1A1A1] leading-relaxed">
              {t('hero.subtitle')}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link
                to="/appointments"
                className="inline-flex items-center justify-center gap-2 rounded-xl gradient-accent-bg px-6 py-3.5 text-sm font-semibold text-white whitespace-nowrap shadow-[0_0_28px_rgba(229,37,53,0.35)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A3D]"
              >
                <Calendar className="h-4 w-4" />
                <span>{t('hero.ctaPrimary')}</span>
              </Link>

              <Link
                to="/doctors"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#121212] px-6 py-3.5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:border-[#FF641F] hover:text-[#FF8A3D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF641F]"
              >
                <span>{t('hero.ctaSecondary')}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <p className="text-xs text-[#A1A1A1]">{t('hero.heartHint')}</p>
          </motion.div>

          <div className="lg:col-span-6">
            <Suspense
              fallback={
                <div className="flex h-[420px] lg:h-[540px] items-center justify-center rounded-2xl border border-white/10 bg-[#121212] text-sm text-[#A1A1A1]">
                  {t('common.loading')}
                </div>
              }
            >
              <HeartSceneCanvas />
            </Suspense>
          </div>
        </div>
      </section>

      {/* 2. MEDICAL STATISTICS (Full-width 4-column strip below Hero) */}
      <section className="border-b border-white/10 bg-[#121212]/60 py-10">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#FF8A3D]">
              {t('home.statsKicker')}
            </p>
            <p className="text-xs text-[#A1A1A1]">{t('home.statsDisclaimer')}</p>
          </div>
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            {DEMO_CLINIC_STATS.map((stat) => (
              <div
                key={stat.id}
                className="rounded-2xl border border-white/10 bg-[#191919] p-5 sm:p-6"
              >
                <p className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white tabular-nums">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm font-medium text-white">{stat.label[lang]}</p>
                <p className="mt-1 text-xs text-[#A1A1A1]">{stat.context[lang]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. CLINIC INTRODUCTION */}
      <section className="py-16 lg:py-24 border-b border-white/10">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 items-stretch gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
          <div className="lg:col-span-6 overflow-hidden rounded-2xl border border-white/10 bg-[#121212]">
            <img
              src={CLINIC_IMAGES.architectureHero}
              alt="MEDICARE 3D clinic exterior architecture"
              referrerPolicy="no-referrer"
              className="h-64 sm:h-80 lg:h-full w-full object-cover"
            />
          </div>

          <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#FF8A3D]">
              {t('home.introKicker')}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white">
              {t('home.introTitle')}
            </h2>
            <p className="text-base text-[#A1A1A1] leading-relaxed">
              {t('home.introDesc')}
            </p>
            <div className="pt-2">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#191919] px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-[#FF641F] hover:text-[#FF8A3D]"
              >
                <span>{t('home.introLink')}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FEATURED DOCTORS */}
      <section className="py-16 lg:py-24 border-b border-white/10 bg-[#121212]/40">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <SectionHeader
            kicker={t('home.doctorsKicker')}
            title={t('home.doctorsTitle')}
            actionLabel={t('home.doctorsAll')}
            actionTo="/doctors"
          />

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredDoctors.map((doc) => (
              <DoctorCard key={doc.id} doctor={doc} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. MEDICAL DEPARTMENTS (12 Centers) */}
      <section className="py-16 lg:py-24 border-b border-white/10">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <SectionHeader
            kicker={t('home.departmentsKicker')}
            title={t('home.departmentsTitle')}
            actionLabel={t('home.departmentsAll')}
            actionTo="/departments"
          />

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {departments
              .filter((d) => d.isActive)
              .map((dept) => (
                <Link
                  key={dept.id}
                  to={`/departments/${dept.slug}`}
                  className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#191919] p-5 transition-colors hover:border-white/25"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div
                        className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#121212]"
                        style={{ color: dept.accentColor }}
                      >
                        <DepartmentIcon name={dept.iconName} className="h-5 w-5" />
                      </div>
                      <ArrowRight className="h-4 w-4 text-[#A1A1A1] transition-transform group-hover:translate-x-0.5 group-hover:text-white" />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-semibold text-white">
                      {dept.name[lang]}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#A1A1A1] leading-relaxed line-clamp-2">
                      {dept.shortDesc[lang]}
                    </p>
                  </div>
                  <p className="mt-4 text-xs text-white/50">{dept.floorLocation}</p>
                </Link>
              ))}
          </div>
        </div>
      </section>

      {/* 6. POPULAR SERVICES */}
      <section className="py-16 lg:py-24 border-b border-white/10 bg-[#121212]/40">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <SectionHeader
            kicker={t('home.servicesKicker')}
            title={t('home.servicesTitle')}
            actionLabel={t('home.servicesAll')}
            actionTo="/services"
          />

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {popularServices.map((srv) => (
              <Link
                key={srv.id}
                to={`/services/${srv.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#191919] p-6 transition-colors hover:border-[#FF641F]/60"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-[#A1A1A1]">
                    <span>{t(`services.categories.${srv.category}`)}</span>
                    <span className="inline-flex items-center gap-1 tabular-nums">
                      <Clock className="h-3.5 w-3.5 text-[#FF8A3D]" />
                      {srv.durationMinutes} {t('services.minutes')}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-xl font-semibold text-white group-hover:text-[#FF8A3D] transition-colors">
                    {srv.name[lang]}
                  </h3>
                  <p className="mt-2 text-sm text-[#A1A1A1] leading-relaxed">
                    {srv.shortDesc[lang]}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                  <span className="font-mono-tabular text-sm font-semibold text-white">
                    {formatCurrencyUzs(srv.priceUzs, lang)}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#FF8A3D]">
                    <span>{t('services.viewDetails')}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. WHY CHOOSE MEDICARE 3D */}
      <section className="py-16 lg:py-24 border-b border-white/10">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <SectionHeader kicker={t('home.whyKicker')} title={t('home.whyTitle')} />

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {Array.isArray(whyItems) &&
              whyItems.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-[#191919] p-6 sm:p-7"
                >
                  <h3 className="font-display text-xl font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base text-[#A1A1A1] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
          </div>
        </div>
      </section>

      {/* 8. MODERN EQUIPMENT (Interactive 3D Diagnostic Scanner + Imaging Suite) */}
      <section className="py-16 lg:py-24 border-b border-white/10 bg-[#121212]/50">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <SectionHeader
            kicker={t('home.equipmentKicker')}
            title={t('home.equipmentTitle')}
            subtitle={t('home.equipmentDesc')}
          />

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
            <div className="lg:col-span-6 space-y-4">
              <Suspense
                fallback={
                  <div className="flex h-[360px] items-center justify-center rounded-xl border border-white/10 bg-[#121212] text-sm text-[#A1A1A1]">
                    {t('common.loading')}
                  </div>
                }
              >
                <DiagnosticScanner3D />
              </Suspense>

              <div className="overflow-hidden rounded-xl border border-white/10 bg-[#191919]">
                <img
                  src={CLINIC_IMAGES.mriSuite}
                  alt="3.0 Tesla MRI clinical suite"
                  referrerPolicy="no-referrer"
                  className="h-52 w-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4">
              {MODERN_EQUIPMENT.map((eq) => (
                <div
                  key={eq.id}
                  className="rounded-2xl border border-white/10 bg-[#191919] p-5 sm:p-6"
                >
                  <p className="text-xs font-medium text-[#FF8A3D]">{eq.category[lang]}</p>
                  <h3 className="mt-1 font-display text-lg font-semibold text-white">
                    {eq.name}
                  </h3>
                  <p className="mt-2 text-sm text-[#A1A1A1] leading-relaxed">
                    {eq.description[lang]}
                  </p>
                  <p className="mt-3 text-xs font-mono-tabular text-white/75">
                    {eq.specs.join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 9. PATIENT TESTIMONIALS CAROUSEL */}
      <section className="py-16 lg:py-24 border-b border-white/10">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <SectionHeader
            kicker={t('home.testimonialsKicker')}
            title={t('home.testimonialsTitle')}
          />

          <div className="mt-10 rounded-2xl border border-white/10 bg-[#191919] p-6 sm:p-10">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-3xl space-y-4">
                <Quote className="h-7 w-7 text-[#E52535]" aria-hidden="true" />
                <p className="font-display text-xl sm:text-2xl font-medium leading-relaxed text-white">
                  “{activeTestimonial.quote[lang]}”
                </p>
                <div className="text-sm text-[#A1A1A1]">
                  <span className="font-semibold text-white">
                    {activeTestimonial.patientName}
                  </span>
                  <span className="mx-2 text-white/30">·</span>
                  <span>{activeTestimonial.city}</span>
                  {activeTestimonialDept && (
                    <>
                      <span className="mx-2 text-white/30">·</span>
                      <span>{activeTestimonialDept.name[lang]}</span>
                    </>
                  )}
                  <span className="mx-2 text-white/30">·</span>
                  <span>{activeTestimonial.dateLabel}</span>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  aria-label="Previous testimonial"
                  onClick={() =>
                    setTestimonialIdx(
                      (i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
                    )
                  }
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-[#121212] text-white hover:border-[#FF641F]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next testimonial"
                  onClick={() => setTestimonialIdx((i) => (i + 1) % TESTIMONIALS.length)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-[#121212] text-white hover:border-[#FF641F]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. MEDICAL ARTICLES & FAQ */}
      <section className="py-16 lg:py-24 border-b border-white/10 bg-[#121212]/40">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 space-y-20">
          {/* Articles */}
          <div>
            <SectionHeader
              kicker={t('home.articlesKicker')}
              title={t('home.articlesTitle')}
            />
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {MEDICAL_ARTICLES.map((art) => {
                const dept = departments.find((d) => d.slug === art.departmentSlug);
                return (
                  <article
                    key={art.id}
                    className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#191919] p-6"
                  >
                    <div>
                      <p className="text-xs text-[#A1A1A1] tabular-nums">
                        <span className="text-[#FF8A3D] font-medium">
                          {dept ? dept.name[lang] : art.departmentSlug}
                        </span>
                        <span className="mx-1.5 text-white/30">·</span>
                        <span>
                          {art.readMinutes} {t('home.readMinutes')}
                        </span>
                      </p>
                      <h3 className="mt-3 font-display text-lg font-semibold text-white">
                        {art.title[lang]}
                      </h3>
                      <p className="mt-2 text-sm text-[#A1A1A1] leading-relaxed">
                        {art.excerpt[lang]}
                      </p>
                    </div>
                    <p className="mt-4 border-t border-white/10 pt-3 text-xs text-[#A1A1A1] leading-relaxed">
                      {art.content[lang]}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>

          {/* FAQ */}
          <div>
            <SectionHeader kicker={t('home.faqKicker')} title={t('home.faqTitle')} />
            <div className="mt-8">
              <Accordion
                items={FAQ_ITEMS.map((item) => ({
                  id: item.id,
                  question: item.question[lang],
                  answer: item.answer[lang],
                }))}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 11. APPOINTMENT CTA */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-2xl border border-white/12 bg-[#191919] px-6 py-12 sm:px-12 sm:py-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-25 blur-3xl"
              style={{
                background: 'radial-gradient(circle, #E52535 0%, #FF641F 60%, transparent 75%)',
              }}
            />
            <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <h2 className="font-display text-2xl sm:text-4xl font-semibold tracking-tight text-white">
                  {t('home.ctaTitle')}
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#A1A1A1]">
                  {t('home.ctaDesc')}
                </p>
              </div>
              <Link
                to="/appointments"
                className="inline-flex items-center justify-center gap-2 rounded-xl gradient-accent-bg px-6 py-3.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-opacity hover:opacity-90"
              >
                <Calendar className="h-4 w-4" />
                <span>{t('home.ctaButton')}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
