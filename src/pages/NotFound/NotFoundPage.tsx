import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowLeft } from 'lucide-react';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

export const NotFoundPage: React.FC = () => {
  const { t } = useTranslation();
  useDocumentTitle('404', t('common.notFoundTitle'));

  return (
    <div className="flex min-h-[65vh] flex-col items-center justify-center bg-[#080808] px-4 py-20 text-center">
      <p className="font-mono-tabular text-6xl font-bold text-[#E52535]">404</p>
      <h1 className="mt-4 font-display text-3xl font-bold text-white">
        {t('common.notFoundTitle')}
      </h1>
      <p className="mt-2 max-w-md text-sm text-[#A1A1A1]">
        {t('common.notFoundDesc')}
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex items-center gap-2 rounded-xl gradient-accent-bg px-6 py-3 text-sm font-semibold text-white"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>{t('common.backToHome')}</span>
      </Link>
    </div>
  );
};

export default NotFoundPage;
