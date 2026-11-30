import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, Calendar, Clock, Cpu, FileCheck2 } from 'lucide-react';
import { SERVICES } from '../../data/services';
import { useAppStore } from '../../store/useAppStore';
import { LanguageCode } from '../../types';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { formatCurrencyUzs } from '../../utils/cn';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

export const ServiceDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { t, i18n } = useTranslation();
  const lang = (i18n.language || 'uz').slice(0, 2) as LanguageCode;
  const departments = useAppStore((s) => s.departments);

  const service = SERVICES.find((s) => s.slug === slug);
  const dept = service
    ? departments.find((d) => d.slug === service.departmentSlug)
    : undefined;

  useDocumentTitle(
    service ? service.name[lang] : t('common.notFoundTitle'),
    service ? service.shortDesc[lang] : undefined
  );

  if (!service) {
    return (
      <div className="mx-auto max-w-[1360px] px-4 py-20 text-center">
        <h1 className="font-display text-3xl font-bold text-white">
          {t('common.notFoundTitle')}
        </h1>
        <Link
          to="/services"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#E52535] px-5 py-3 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{t('services.backToServices')}</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-[#080808] py-10 sm:py-14">
      <div className="mx-auto max-w-[1000px] px-4 sm:px-6 lg:px-8">
        <Breadcrumb
          items={[
            { label: t('nav.services'), to: '/services' },
            { label: service.name[lang] },
          ]}
        />

        <div className="rounded-2xl border border-white/10 bg-[#191919] p-6 sm:p-10 space-y-8">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#A1A1A1]">
              <span className="font-semibold text-[#FF8A3D]">
                {t(`services.categories.${service.category}`)}
              </span>
              {dept && (
                <>
                  <span className="text-white/30">·</span>
                  <Link to={`/departments/${dept.slug}`} className="hover:text-white">
                    {dept.name[lang]}
                  </Link>
                </>
              )}
            </div>

            <h1 className="mt-3 font-display text-3xl sm:text-4xl font-bold text-white">
              {service.name[lang]}
            </h1>
            <p className="mt-4 text-base text-[#A1A1A1] leading-relaxed">
              {service.fullDesc[lang]}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 border-t border-white/10 pt-6">
            <div className="rounded-xl border border-white/10 bg-[#121212] p-4">
              <p className="text-xs text-[#A1A1A1]">{t('services.priceLabel')}</p>
              <p className="mt-1.5 font-mono-tabular text-lg font-semibold text-white">
                {formatCurrencyUzs(service.priceUzs, lang)}
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-[#121212] p-4">
              <div className="flex items-center gap-1.5 text-xs text-[#A1A1A1]">
                <Clock className="h-3.5 w-3.5 text-[#FF8A3D]" />
                <span>{t('services.durationLabel')}</span>
              </div>
              <p className="mt-1.5 font-mono-tabular text-lg font-semibold text-white">
                {service.durationMinutes} {t('services.minutes')}
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-[#121212] p-4">
              <div className="flex items-center gap-1.5 text-xs text-[#A1A1A1]">
                <Cpu className="h-3.5 w-3.5 text-[#E52535]" />
                <span>{t('services.equipmentLabel')}</span>
              </div>
              <p className="mt-1.5 text-sm font-medium text-white">
                {service.equipmentUsed || 'Clinical Diagnostic Suite'}
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#121212] p-5 space-y-2">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#FF8A3D]">
              <FileCheck2 className="h-4 w-4" />
              <span>{t('services.preparationLabel')}</span>
            </div>
            <p className="text-sm text-[#A1A1A1] leading-relaxed">
              {service.preparation[lang]}
            </p>
          </div>

          <p className="text-xs text-[#A1A1A1]">{t('services.disclaimer')}</p>

          <div className="flex flex-wrap items-center gap-3 border-t border-white/10 pt-6">
            <Link
              to={`/appointments?department=${service.departmentSlug}`}
              className="inline-flex items-center justify-center gap-2 rounded-xl gradient-accent-bg px-6 py-3.5 text-sm font-semibold text-white"
            >
              <Calendar className="h-4 w-4" />
              <span>{t('services.bookService')}</span>
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#121212] px-5 py-3.5 text-sm font-semibold text-white hover:border-white/30"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>{t('services.backToServices')}</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceDetailPage;
