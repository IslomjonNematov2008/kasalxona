import React, { Suspense, lazy } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, ArrowRight, Calendar, CheckCircle2, Cpu, MapPin } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { SERVICES } from '../../data/services';
import { LanguageCode } from '../../types';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { DepartmentIcon } from '../../components/common/DepartmentIcon';
import { DoctorCard } from '../../components/common/DoctorCard';
import { formatCurrencyUzs } from '../../utils/cn';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

const DiagnosticScanner3D = lazy(() => import('../../components/3d/DiagnosticScanner3D'));

export const DepartmentDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { t, i18n } = useTranslation();
  const lang = (i18n.language || 'uz').slice(0, 2) as LanguageCode;

  const departments = useAppStore((s) => s.departments);
  const doctors = useAppStore((s) => s.doctors);

  const dept = departments.find((d) => d.slug === slug);

  useDocumentTitle(
    dept ? dept.name[lang] : t('common.notFoundTitle'),
    dept ? dept.shortDesc[lang] : undefined
  );

  if (!dept) {
    return (
      <div className="mx-auto max-w-[1360px] px-4 py-20 text-center">
        <h1 className="font-display text-3xl font-bold text-white">
          {t('common.notFoundTitle')}
        </h1>
        <Link
          to="/departments"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#E52535] px-5 py-3 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{t('departments.backToDepartments')}</span>
        </Link>
      </div>
    );
  }

  const deptDoctors = doctors.filter(
    (d) => d.departmentSlug === dept.slug && d.isActive !== false
  );
  const deptServices = SERVICES.filter((s) => s.departmentSlug === dept.slug);

  return (
    <div className="bg-[#080808] py-10 sm:py-14">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 space-y-14">
        <div>
          <Breadcrumb
            items={[
              { label: t('nav.departments'), to: '/departments' },
              { label: dept.name[lang] },
            ]}
          />

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center gap-3">
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-[#191919]"
                  style={{ color: dept.accentColor }}
                >
                  <DepartmentIcon name={dept.iconName} className="h-6 w-6" />
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs text-[#A1A1A1]">
                  <MapPin className="h-3.5 w-3.5 text-[#FF8A3D]" />
                  <span>{dept.floorLocation}</span>
                </span>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
                {dept.name[lang]}
              </h1>

              <p className="text-base sm:text-lg text-[#A1A1A1] leading-relaxed">
                {dept.overview[lang]}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  to={`/appointments?department=${dept.slug}`}
                  className="inline-flex items-center justify-center gap-2 rounded-xl gradient-accent-bg px-6 py-3.5 text-sm font-semibold text-white"
                >
                  <Calendar className="h-4 w-4" />
                  <span>{t('departments.bookDepartment')}</span>
                </Link>
                <Link
                  to="/departments"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#121212] px-5 py-3.5 text-sm font-semibold text-white hover:border-white/30"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>{t('departments.backToDepartments')}</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <Suspense
                fallback={
                  <div className="flex h-[340px] items-center justify-center rounded-xl border border-white/10 bg-[#121212] text-sm text-[#A1A1A1]">
                    {t('common.loading')}
                  </div>
                }
              >
                <DiagnosticScanner3D />
              </Suspense>
            </div>
          </div>
        </div>

        {/* Procedures & Equipment */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-[#191919] p-6 sm:p-8">
            <h2 className="font-display text-xl font-semibold text-white">
              {t('departments.proceduresTitle')}
            </h2>
            <ul className="mt-5 space-y-3">
              {dept.keyProcedures.map((proc, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-[#A1A1A1]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF641F]" />
                  <span>{proc[lang]}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#191919] p-6 sm:p-8">
            <h2 className="font-display text-xl font-semibold text-white">
              {t('departments.equipmentTitle')}
            </h2>
            <ul className="mt-5 space-y-3">
              {dept.equipmentHighlights.map((eq, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-[#A1A1A1]">
                  <Cpu className="mt-0.5 h-4 w-4 shrink-0 text-[#E52535]" />
                  <span>{eq[lang]}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Related Services */}
        {deptServices.length > 0 && (
          <div>
            <h2 className="font-display text-2xl font-semibold text-white">
              {t('departments.servicesTitle')}
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {deptServices.map((srv) => (
                <Link
                  key={srv.id}
                  to={`/services/${srv.slug}`}
                  className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#191919] p-5 hover:border-[#FF641F]/60"
                >
                  <div>
                    <h3 className="font-display text-lg font-semibold text-white group-hover:text-[#FF8A3D]">
                      {srv.name[lang]}
                    </h3>
                    <p className="mt-2 text-sm text-[#A1A1A1]">{srv.shortDesc[lang]}</p>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-xs">
                    <span className="font-mono-tabular font-semibold text-white">
                      {formatCurrencyUzs(srv.priceUzs, lang)}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[#FF8A3D]">
                      {t('services.viewDetails')}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Department Specialists */}
        <div>
          <h2 className="font-display text-2xl font-semibold text-white">
            {t('departments.specialistsTitle')}
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {deptDoctors.map((doc) => (
              <DoctorCard key={doc.id} doctor={doc} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DepartmentDetailPage;
