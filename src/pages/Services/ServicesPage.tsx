import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowRight, Calendar, Clock, Eye, Search } from 'lucide-react';
import { SERVICES } from '../../data/services';
import { LanguageCode, MedicalService, ServiceCategory } from '../../types';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { Modal } from '../../components/ui/Modal';
import { EmptyState } from '../../components/ui/EmptyState';
import { formatCurrencyUzs } from '../../utils/cn';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

const CATEGORIES: Array<'all' | ServiceCategory> = [
  'all',
  'examination',
  'laboratory',
  'imaging',
  'cardiac',
  'preventive',
  'rehabilitation',
  'consultation',
];

export const ServicesPage: React.FC = () => {
  const { t, i18n } = useTranslation();
  const lang = (i18n.language || 'uz').slice(0, 2) as LanguageCode;

  const [category, setCategory] = useState<'all' | ServiceCategory>('all');
  const [search, setSearch] = useState('');
  const [previewService, setPreviewService] = useState<MedicalService | null>(null);

  useDocumentTitle(t('services.title'), t('services.subtitle'));

  const filteredServices = useMemo(() => {
    const q = search.trim().toLowerCase();
    return SERVICES.filter((srv) => {
      if (category !== 'all' && srv.category !== category) return false;
      if (q) {
        return (
          srv.name[lang].toLowerCase().includes(q) ||
          srv.shortDesc[lang].toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [category, search, lang]);

  return (
    <div className="bg-[#080808] py-10 sm:py-14">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <Breadcrumb items={[{ label: t('nav.services') }]} />

        <div className="max-w-3xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#FF8A3D]">
            {t('services.kicker')}
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
            {t('services.title')}
          </h1>
          <p className="text-sm sm:text-base text-[#A1A1A1] leading-relaxed">
            {t('services.subtitle')}
          </p>
        </div>

        {/* Category Filter Tabs + Search */}
        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-white/10 bg-[#121212] p-1.5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  category === cat
                    ? 'bg-[#E52535] text-white'
                    : 'text-[#A1A1A1] hover:bg-white/5 hover:text-white'
                }`}
              >
                {t(`services.categories.${cat}`)}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72 shrink-0">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A1A1A1]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t('nav.searchPlaceholder')}
              aria-label={t('nav.searchPlaceholder')}
              className="h-11 w-full rounded-xl border border-white/12 bg-[#121212] pl-10 pr-4 text-sm text-white placeholder-[#A1A1A1] focus:border-[#FF641F] focus:outline-none"
            />
          </div>
        </div>

        {/* Services Grid */}
        <div className="mt-8">
          {filteredServices.length === 0 ? (
            <EmptyState
              title={t('doctors.emptyTitle')}
              actionLabel={t('doctors.resetFilters')}
              onAction={() => {
                setCategory('all');
                setSearch('');
              }}
            />
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredServices.map((srv) => (
                <article
                  key={srv.id}
                  className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#191919] p-6 transition-colors hover:border-white/25"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs text-[#A1A1A1]">
                      <span className="text-[#FF8A3D] font-medium">
                        {t(`services.categories.${srv.category}`)}
                      </span>
                      <span className="inline-flex items-center gap-1 tabular-nums">
                        <Clock className="h-3.5 w-3.5" />
                        {srv.durationMinutes} {t('services.minutes')}
                      </span>
                    </div>

                    <h2 className="mt-3 font-display text-xl font-semibold text-white">
                      <Link
                        to={`/services/${srv.slug}`}
                        className="hover:text-[#FF8A3D] transition-colors"
                      >
                        {srv.name[lang]}
                      </Link>
                    </h2>
                    <p className="mt-2 text-sm text-[#A1A1A1] leading-relaxed">
                      {srv.shortDesc[lang]}
                    </p>
                  </div>

                  <div className="mt-6 space-y-4 border-t border-white/10 pt-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-xs text-[#A1A1A1]">{t('services.priceLabel')}</span>
                      <span className="font-mono-tabular font-semibold text-white">
                        {formatCurrencyUzs(srv.priceUzs, lang)}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setPreviewService(srv)}
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/12 bg-[#121212] px-3 py-2.5 text-xs font-semibold text-white hover:border-white/30 whitespace-nowrap"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        <span>{t('services.quickView')}</span>
                      </button>

                      <Link
                        to={`/services/${srv.slug}`}
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#E52535] px-3 py-2.5 text-xs font-semibold text-white hover:bg-[#c81e2d] whitespace-nowrap"
                      >
                        <span>{t('services.viewDetails')}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>

        <p className="mt-10 rounded-xl border border-white/10 bg-[#121212] px-4 py-3 text-xs text-[#A1A1A1]">
          {t('services.disclaimer')}
        </p>

        {/* Quick View Modal */}
        <Modal
          isOpen={!!previewService}
          onClose={() => setPreviewService(null)}
          title={previewService ? previewService.name[lang] : ''}
        >
          {previewService && (
            <div className="space-y-4 text-sm">
              <p className="text-[#A1A1A1] leading-relaxed">
                {previewService.fullDesc[lang]}
              </p>
              <div className="rounded-xl border border-white/10 bg-[#191919] p-4 space-y-2">
                <p className="text-xs font-semibold text-[#FF8A3D]">
                  {t('services.preparationLabel')}
                </p>
                <p className="text-xs text-[#A1A1A1]">{previewService.preparation[lang]}</p>
              </div>
              <div className="flex items-center justify-between text-xs text-[#A1A1A1] border-t border-white/10 pt-4">
                <span>
                  {t('services.durationLabel')}:{' '}
                  <strong className="text-white tabular-nums">
                    {previewService.durationMinutes} {t('services.minutes')}
                  </strong>
                </span>
                <span className="font-mono-tabular text-base font-semibold text-white">
                  {formatCurrencyUzs(previewService.priceUzs, lang)}
                </span>
              </div>
              <div className="flex items-center gap-3 pt-2">
                <Link
                  to={`/appointments?department=${previewService.departmentSlug}`}
                  onClick={() => setPreviewService(null)}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl gradient-accent-bg px-5 py-3 text-sm font-semibold text-white"
                >
                  <Calendar className="h-4 w-4" />
                  <span>{t('services.bookService')}</span>
                </Link>
                <Link
                  to={`/services/${previewService.slug}`}
                  onClick={() => setPreviewService(null)}
                  className="inline-flex items-center justify-center rounded-xl border border-white/15 px-4 py-3 text-sm font-semibold text-white hover:border-white/30"
                >
                  {t('services.viewDetails')}
                </Link>
              </div>
            </div>
          )}
        </Modal>
      </div>
    </div>
  );
};

export default ServicesPage;
