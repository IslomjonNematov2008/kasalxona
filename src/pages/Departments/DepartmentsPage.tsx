import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowRight } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { LanguageCode } from '../../types';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { DepartmentIcon } from '../../components/common/DepartmentIcon';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

export const DepartmentsPage: React.FC = () => {
  const { t, i18n } = useTranslation();
  const lang = (i18n.language || 'uz').slice(0, 2) as LanguageCode;
  const departments = useAppStore((s) => s.departments);
  const doctors = useAppStore((s) => s.doctors);

  useDocumentTitle(t('departments.title'), t('departments.subtitle'));

  return (
    <div className="bg-[#080808] py-10 sm:py-14">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <Breadcrumb items={[{ label: t('nav.departments') }]} />

        <div className="max-w-3xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#FF8A3D]">
            {t('departments.kicker')}
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
            {t('departments.title')}
          </h1>
          <p className="text-sm sm:text-base text-[#A1A1A1] leading-relaxed">
            {t('departments.subtitle')}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {departments.map((dept) => {
            const deptDoctorsCount = doctors.filter(
              (d) => d.departmentSlug === dept.slug && d.isActive !== false
            ).length;

            return (
              <Link
                key={dept.id}
                to={`/departments/${dept.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#191919] p-6 transition-colors hover:border-white/25"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div
                      className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-[#121212]"
                      style={{ color: dept.accentColor }}
                    >
                      <DepartmentIcon name={dept.iconName} className="h-6 w-6" />
                    </div>
                    <span className="text-xs text-[#A1A1A1] tabular-nums">
                      {deptDoctorsCount} {t('nav.doctors')}
                    </span>
                  </div>

                  <h2 className="mt-5 font-display text-xl font-semibold text-white group-hover:text-[#FF8A3D] transition-colors">
                    {dept.name[lang]}
                  </h2>
                  <p className="mt-2 text-sm text-[#A1A1A1] leading-relaxed">
                    {dept.shortDesc[lang]}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs">
                  <span className="text-white/60">{dept.floorLocation}</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-[#FF8A3D]">
                    <span>{t('departments.exploreDepartment')}</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default DepartmentsPage;
