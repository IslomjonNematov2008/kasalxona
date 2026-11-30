import React from 'react';
import { CheckCircle2, Clock, XCircle, CalendarCheck2 } from 'lucide-react';
import { AppointmentStatus } from '../../types';
import { useTranslation } from 'react-i18next';

interface StatusLabelProps {
  status: AppointmentStatus;
}

export const StatusLabel: React.FC<StatusLabelProps> = ({ status }) => {
  const { t } = useTranslation();

  const config = {
    confirmed: {
      icon: CalendarCheck2,
      colorClass: 'text-emerald-400',
      label: t('appointments.statusLabels.confirmed'),
    },
    pending: {
      icon: Clock,
      colorClass: 'text-[#FF8A3D]',
      label: t('appointments.statusLabels.pending'),
    },
    completed: {
      icon: CheckCircle2,
      colorClass: 'text-sky-400',
      label: t('appointments.statusLabels.completed'),
    },
    cancelled: {
      icon: XCircle,
      colorClass: 'text-[#E52535]',
      label: t('appointments.statusLabels.cancelled'),
    },
  }[status];

  const Icon = config.icon;

  return (
    <span className={`inline-flex items-center gap-1.5 text-xs font-medium whitespace-nowrap ${config.colorClass}`}>
      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{config.label}</span>
    </span>
  );
};
