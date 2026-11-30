import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, ArrowRight, Stethoscope, Building2, Activity } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useAppStore } from '../../store/useAppStore';
import { SERVICES } from '../../data/services';
import { LanguageCode } from '../../types';

export const GlobalSearchModal: React.FC = () => {
  const { t, i18n } = useTranslation();
  const lang = (i18n.language || 'uz').slice(0, 2) as LanguageCode;
  const isOpen = useAppStore((s) => s.isSearchOpen);
  const setOpen = useAppStore((s) => s.setSearchOpen);
  const doctors = useAppStore((s) => s.doctors);
  const departments = useAppStore((s) => s.departments);

  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen(!isOpen);
      } else if (e.key === 'Escape' && isOpen) {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, setOpen]);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [isOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const matchedDoctors = doctors
      .filter((d) => {
        if (!q) return d.featured;
        return (
          d.name.toLowerCase().includes(q) ||
          d.specialty[lang].toLowerCase().includes(q)
        );
      })
      .slice(0, 4);

    const matchedDepts = departments
      .filter((dep) => {
        if (!q) return true;
        return (
          dep.name[lang].toLowerCase().includes(q) ||
          dep.shortDesc[lang].toLowerCase().includes(q)
        );
      })
      .slice(0, 4);

    const matchedServices = SERVICES.filter((srv) => {
      if (!q) return srv.popular;
      return (
        srv.name[lang].toLowerCase().includes(q) ||
        srv.shortDesc[lang].toLowerCase().includes(q)
      );
    }).slice(0, 4);

    return { matchedDoctors, matchedDepts, matchedServices };
  }, [query, doctors, departments, lang]);

  if (!isOpen) return null;

  const goTo = (path: string) => {
    setOpen(false);
    navigate(path);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t('nav.searchTrigger')}
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/80 px-4 pt-20 pb-8"
      onClick={() => setOpen(false)}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-white/15 bg-[#121212] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
          <Search className="h-4 w-4 text-[#FF8A3D] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('nav.searchPlaceholder')}
            className="w-full bg-transparent text-sm text-white placeholder-[#A1A1A1] focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label={t('common.close')}
            className="rounded-lg p-1 text-[#A1A1A1] hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto p-4 space-y-5">
          {results.matchedDoctors.length > 0 && (
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#A1A1A1]">
                {t('nav.doctors')}
              </p>
              <div className="space-y-1">
                {results.matchedDoctors.map((doc) => (
                  <button
                    key={doc.id}
                    type="button"
                    onClick={() => goTo(`/doctors/${doc.slug}`)}
                    className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-white/5"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Stethoscope className="h-4 w-4 text-[#E52535] shrink-0" />
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-white truncate">{doc.name}</p>
                        <p className="text-xs text-[#A1A1A1] truncate">{doc.specialty[lang]}</p>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-[#A1A1A1] shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {results.matchedDepts.length > 0 && (
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#A1A1A1]">
                {t('nav.departments')}
              </p>
              <div className="space-y-1">
                {results.matchedDepts.map((dep) => (
                  <button
                    key={dep.id}
                    type="button"
                    onClick={() => goTo(`/departments/${dep.slug}`)}
                    className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-white/5"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Building2 className="h-4 w-4 text-[#FF641F] shrink-0" />
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-white truncate">{dep.name[lang]}</p>
                        <p className="text-xs text-[#A1A1A1] truncate">{dep.shortDesc[lang]}</p>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-[#A1A1A1] shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {results.matchedServices.length > 0 && (
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#A1A1A1]">
                {t('nav.services')}
              </p>
              <div className="space-y-1">
                {results.matchedServices.map((srv) => (
                  <button
                    key={srv.id}
                    type="button"
                    onClick={() => goTo(`/services/${srv.slug}`)}
                    className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-white/5"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Activity className="h-4 w-4 text-[#FF8A3D] shrink-0" />
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-white truncate">{srv.name[lang]}</p>
                        <p className="text-xs text-[#A1A1A1] truncate">{srv.shortDesc[lang]}</p>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-[#A1A1A1] shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {results.matchedDoctors.length === 0 &&
            results.matchedDepts.length === 0 &&
            results.matchedServices.length === 0 && (
              <p className="py-8 text-center text-sm text-[#A1A1A1]">
                {t('doctors.emptyTitle')}
              </p>
            )}
        </div>
      </div>
    </div>
  );
};
