import React from 'react';
import { useTranslation } from 'react-i18next';

export const LoadingScreen: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div className="flex min-h-[50vh] w-full flex-col items-center justify-center gap-4 bg-[#080808] px-4 py-16">
      <div className="relative h-10 w-10">
        <div className="h-10 w-10 rounded-full border-2 border-white/10 border-t-[#E52535] animate-spin" />
      </div>
      <p className="text-sm font-medium text-[#A1A1A1]">{t('common.loading')}</p>
    </div>
  );
};
