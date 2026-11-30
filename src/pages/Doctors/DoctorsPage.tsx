import React, { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Search } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { LanguageCode } from '../../types';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { DoctorCard } from '../../components/common/DoctorCard';
import { EmptyState } from '../../components/ui/EmptyState';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

type ExperienceFilter = 'all' | '10plus' | '15plus';
type SortOption = 'rating' | 'experience' | 'name';

export const DoctorsPage: React.FC = () => {
  const { t, i18n } = useTranslation();
  const lang = (i18n.language || 'uz').slice(0, 2) as LanguageCode;

  const doctors = useAppStore((s) => s.doctors);
  const departments = useAppStore((s) => s.departments);

  const [search, setSearch] = useState('');
  const [selectedDept, setSelectedDept] = useState<string>('all');
  const [expFilter, setExpFilter] = useState<ExperienceFilter>('all');
  const [sortBy, setSortBy] = useState<SortOption>('rating');

  useDocumentTitle(t('doctors.title'), t('doctors.subtitle'));

  const filteredDoctors = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = doctors.filter((doc) => {
      if (doc.isActive === false) return false;
      if (selectedDept !== 'all' && doc.departmentSlug !== selectedDept) return false;
      if (expFilter === '10plus' && doc.experienceYears < 10) return false;
      if (expFilter === '15plus' && doc.experienceYears < 15) return false;
      if (q) {
        const matchName = doc.name.toLowerCase().includes(q);
        const matchSpec = doc.specialty[lang].toLowerCase().includes(q);
        if (!matchName && !matchSpec) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'rating') return b.demoRating - a.demoRating;
      if (sortBy === 'experience') return b.experienceYears - a.experienceYears;
      return a.name.localeCompare(b.name);
    });
  }, [doctors, search, selectedDept, expFilter, sortBy, lang]);

  const resetFilters = () => {
    setSearch('');
    setSelectedDept('all');
    setExpFilter('all');
    setSortBy('rating');
  };

  return (
    <div className="bg-[#080808] py-10 sm:py-14">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <Breadcrumb items={[{ label: t('nav.doctors') }]} />

        <div className="max-w-3xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#FF8A3D]">
            {t('doctors.kicker')}
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
            {t('doctors.title')}
          </h1>
          <p className="text-sm sm:text-base text-[#A1A1A1] leading-relaxed">
            {t('doctors.subtitle')}
          </p>
        </div>

        {/* Search & Filters Bar */}
        <div className="mt-8 grid grid-cols-1 gap-3 rounded-2xl border border-white/10 bg-[#121212] p-4 md:grid-cols-12">
          <div className="relative md:col-span-4">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A1A1A1]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t('doctors.searchPlaceholder')}
              aria-label={t('doctors.searchPlaceholder')}
              className="h-11 w-full rounded-xl border border-white/12 bg-[#191919] pl-10 pr-4 text-sm text-white placeholder-[#A1A1A1] focus:border-[#FF641F] focus:outline-none"
            />
          </div>

          <div className="md:col-span-3">
            <select
              value={selectedDept}
              onChange={(e) => setSelectedDept(e.target.value)}
              aria-label={t('doctors.filterDepartment')}
              className="h-11 w-full rounded-xl border border-white/12 bg-[#191919] px-3.5 text-sm text-white focus:border-[#FF641F] focus:outline-none"
            >
              <option value="all">{t('doctors.allDepartments')}</option>
              {departments.map((dept) => (
                <option key={dept.id} value={dept.slug}>
                  {dept.name[lang]}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3">
            <select
              value={expFilter}
              onChange={(e) => setExpFilter(e.target.value as ExperienceFilter)}
              aria-label={t('doctors.filterExperience')}
              className="h-11 w-full rounded-xl border border-white/12 bg-[#191919] px-3.5 text-sm text-white focus:border-[#FF641F] focus:outline-none"
            >
              <option value="all">{t('doctors.expAll')}</option>
              <option value="10plus">{t('doctors.exp10Plus')}</option>
              <option value="15plus">{t('doctors.exp15Plus')}</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label={t('doctors.sortBy')}
              className="h-11 w-full rounded-xl border border-white/12 bg-[#191919] px-3.5 text-sm text-white focus:border-[#FF641F] focus:outline-none"
            >
              <option value="rating">{t('doctors.sortRating')}</option>
              <option value="experience">{t('doctors.sortExperience')}</option>
              <option value="name">{t('doctors.sortName')}</option>
            </select>
          </div>
        </div>

        {/* Directory Grid */}
        <div className="mt-8">
          {filteredDoctors.length === 0 ? (
            <EmptyState
              title={t('doctors.emptyTitle')}
              description={t('doctors.emptyDesc')}
              actionLabel={t('doctors.resetFilters')}
              onAction={resetFilters}
            />
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredDoctors.map((doc) => (
                <DoctorCard key={doc.id} doctor={doc} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DoctorsPage;
