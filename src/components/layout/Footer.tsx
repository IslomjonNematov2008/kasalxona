import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Logo } from '../common/Logo';
import { CLINIC_CONTACT_PLACEHOLDER } from '../../data/clinicInfo';
import { DEPARTMENTS } from '../../data/departments';
import { LanguageCode } from '../../types';

export const Footer: React.FC = () => {
  const { t, i18n } = useTranslation();
  const lang = (i18n.language || 'uz').slice(0, 2) as LanguageCode;

  return (
    <footer className="border-t border-white/10 bg-[#080808] pt-14 pb-10">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand & Sample Contact */}
          <div className="space-y-4">
            <Logo />
            <p className="text-sm text-[#A1A1A1] leading-relaxed">
              {t('home.introDesc')}
            </p>
            <div className="space-y-1.5 text-xs text-[#A1A1A1]">
              <p>{CLINIC_CONTACT_PLACEHOLDER.address[lang]}</p>
              <p className="font-mono-tabular">{CLINIC_CONTACT_PLACEHOLDER.phonePrimary}</p>
              <p>{CLINIC_CONTACT_PLACEHOLDER.email}</p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-sm font-semibold text-white mb-4">
              {t('common.quickLinks')}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#A1A1A1]">
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  {t('nav.about')}
                </Link>
              </li>
              <li>
                <Link to="/doctors" className="hover:text-white transition-colors">
                  {t('nav.doctors')}
                </Link>
              </li>
              <li>
                <Link to="/departments" className="hover:text-white transition-colors">
                  {t('nav.departments')}
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-white transition-colors">
                  {t('nav.services')}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  {t('nav.contact')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Featured Departments */}
          <div>
            <h3 className="font-display text-sm font-semibold text-white mb-4">
              {t('common.departmentsCol')}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#A1A1A1]">
              {DEPARTMENTS.slice(0, 6).map((dept) => (
                <li key={dept.id}>
                  <Link
                    to={`/departments/${dept.slug}`}
                    className="hover:text-white transition-colors"
                  >
                    {dept.name[lang]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Patient & Prototype Tools */}
          <div>
            <h3 className="font-display text-sm font-semibold text-white mb-4">
              {t('common.patientTools')}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#A1A1A1]">
              <li>
                <Link to="/appointments" className="text-[#FF8A3D] hover:text-white transition-colors font-medium">
                  {t('nav.bookAppointment')}
                </Link>
              </li>
              <li>
                <Link to="/portal" className="hover:text-white transition-colors">
                  {t('nav.portal')}
                </Link>
              </li>
              <li>
                <Link to="/admin" className="hover:text-white transition-colors">
                  {t('nav.admin')}
                </Link>
              </li>
            </ul>
            <div className="mt-5 rounded-xl border border-white/10 bg-[#121212] p-3.5 text-xs text-[#A1A1A1]">
              <p className="font-medium text-white">{t('contact.hoursTitle')}</p>
              <p className="mt-1 font-mono-tabular">{t('contact.hoursMonSat')}</p>
              <p className="font-mono-tabular">{t('contact.hoursSun')}</p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-[#A1A1A1] sm:flex-row sm:items-center sm:justify-between">
          <p>{t('common.copyright')}</p>
          <p>{t('common.footerNote')}</p>
        </div>
      </div>
    </footer>
  );
};
