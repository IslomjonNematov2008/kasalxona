import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { CalendarCheck2, Info, Clock } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { Appointment, DepartmentSlug, LanguageCode } from '../../types';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { StatusLabel } from '../../components/common/StatusLabel';
import { formatCurrencyUzs } from '../../utils/cn';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

const DEMO_TIME_SLOTS = [
  '09:00',
  '09:45',
  '10:30',
  '11:15',
  '13:30',
  '14:15',
  '15:00',
  '16:30',
  '17:15',
];

function getTomorrowDateString(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split('T')[0];
}

export const AppointmentsPage: React.FC = () => {
  const { t, i18n } = useTranslation();
  const lang = (i18n.language || 'uz').slice(0, 2) as LanguageCode;
  const [searchParams] = useSearchParams();

  const doctors = useAppStore((s) => s.doctors);
  const departments = useAppStore((s) => s.departments);
  const appointments = useAppStore((s) => s.appointments);
  const createAppointment = useAppStore((s) => s.createAppointment);
  const addToast = useAppStore((s) => s.addToast);

  const [confirmedBooking, setConfirmedBooking] = useState<Appointment | null>(null);

  useDocumentTitle(t('appointments.title'), t('appointments.subtitle'));

  const schema = useMemo(
    () =>
      z.object({
        patientName: z.string().trim().min(3, t('appointments.validation.nameMin')),
        phone: z
          .string()
          .trim()
          .refine(
            (val) => val.replace(/\D/g, '').length >= 9,
            t('appointments.validation.phoneInvalid')
          ),
        email: z.string().trim().email(t('appointments.validation.emailInvalid')),
        departmentSlug: z.string().min(1, t('appointments.validation.departmentRequired')),
        doctorId: z.string().min(1, t('appointments.validation.doctorRequired')),
        date: z.string().min(1, t('appointments.validation.dateRequired')),
        time: z.string().min(1, t('appointments.validation.timeRequired')),
        notes: z.string().optional(),
      }),
    [t]
  );

  type FormValues = z.infer<typeof schema>;

  const initialDept = searchParams.get('department') || 'cardiology';
  const initialDoctorParam = searchParams.get('doctor') || '';

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      patientName: '',
      phone: '+998 ',
      email: '',
      departmentSlug: initialDept,
      doctorId: initialDoctorParam,
      date: getTomorrowDateString(),
      time: '10:30',
      notes: '',
    },
  });

  const selectedDeptSlug = watch('departmentSlug');
  const selectedDoctorId = watch('doctorId');
  const selectedDate = watch('date');
  const selectedTime = watch('time');

  const filteredDoctors = useMemo(
    () =>
      doctors.filter(
        (d) => d.isActive !== false && (!selectedDeptSlug || d.departmentSlug === selectedDeptSlug)
      ),
    [doctors, selectedDeptSlug]
  );

  // Keep doctor selection synchronized with chosen department
  useEffect(() => {
    if (filteredDoctors.length > 0) {
      const stillValid = filteredDoctors.some((d) => d.id === selectedDoctorId);
      if (!stillValid) {
        setValue('doctorId', filteredDoctors[0].id);
      }
    } else {
      setValue('doctorId', '');
    }
  }, [filteredDoctors, selectedDoctorId, setValue]);

  const activeDoctor = doctors.find((d) => d.id === selectedDoctorId);
  const activeDept = departments.find((d) => d.slug === selectedDeptSlug);

  const onSubmit = (data: FormValues) => {
    const created = createAppointment({
      patientName: data.patientName,
      phone: data.phone,
      email: data.email,
      departmentSlug: data.departmentSlug as DepartmentSlug,
      doctorId: data.doctorId,
      date: data.date,
      time: data.time,
      notes: data.notes,
    });
    setConfirmedBooking(created);
    addToast({
      title: t('appointments.confirmedTitle'),
      description: `${created.referenceCode} · ${created.date} ${created.time}`,
      variant: 'success',
    });
  };

  return (
    <div className="bg-[#080808] py-10 sm:py-14">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 space-y-12">
        <div>
          <Breadcrumb items={[{ label: t('nav.bookAppointment') }]} />

          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#FF8A3D]">
              {t('appointments.kicker')}
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
              {t('appointments.title')}
            </h1>
            <p className="text-sm sm:text-base text-[#A1A1A1] leading-relaxed">
              {t('appointments.subtitle')}
            </p>
          </div>

          <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#FF641F]/40 bg-[#191919] px-4 py-3.5 text-xs sm:text-sm text-[#A1A1A1]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#FF8A3D]" />
            <span>{t('appointments.demoBanner')}</span>
          </div>
        </div>

        {/* Main Form or Confirmation Screen */}
        {confirmedBooking ? (
          <div className="rounded-2xl border border-emerald-500/30 bg-[#191919] p-6 sm:p-10 max-w-2xl">
            <div className="flex items-center gap-3 text-emerald-400">
              <CalendarCheck2 className="h-7 w-7" />
              <h2 className="font-display text-2xl font-semibold text-white">
                {t('appointments.confirmedTitle')}
              </h2>
            </div>
            <p className="mt-3 text-sm text-[#A1A1A1] leading-relaxed">
              {t('appointments.confirmedDesc')}
            </p>

            <div className="mt-6 space-y-3 rounded-xl border border-white/10 bg-[#121212] p-5 text-sm">
              <div className="flex justify-between">
                <span className="text-[#A1A1A1]">{t('appointments.referenceLabel')}</span>
                <span className="font-mono-tabular font-semibold text-[#FF8A3D]">
                  {confirmedBooking.referenceCode}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#A1A1A1]">{t('appointments.fields.patientName')}</span>
                <span className="text-white">{confirmedBooking.patientName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#A1A1A1]">{t('appointments.fields.date')}</span>
                <span className="font-mono-tabular text-white">
                  {confirmedBooking.date} · {confirmedBooking.time}
                </span>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => {
                  setConfirmedBooking(null);
                  reset({
                    patientName: '',
                    phone: '+998 ',
                    email: '',
                    departmentSlug: selectedDeptSlug,
                    doctorId: selectedDoctorId,
                    date: getTomorrowDateString(),
                    time: '10:30',
                    notes: '',
                  });
                }}
                className="rounded-xl gradient-accent-bg px-5 py-3 text-sm font-semibold text-white"
              >
                {t('appointments.newBooking')}
              </button>
              <Link
                to="/portal"
                className="rounded-xl border border-white/15 bg-[#121212] px-5 py-3 text-sm font-semibold text-white hover:border-white/30"
              >
                {t('appointments.goToPortal')}
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
            {/* Booking Form */}
            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="lg:col-span-8 space-y-5 rounded-2xl border border-white/10 bg-[#191919] p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="patientName" className="block text-xs font-medium text-[#A1A1A1] mb-1.5">
                    {t('appointments.fields.patientName')} *
                  </label>
                  <input
                    id="patientName"
                    type="text"
                    placeholder={t('appointments.fields.patientNamePlaceholder')}
                    {...register('patientName')}
                    className="h-11 w-full rounded-xl border border-white/12 bg-[#121212] px-4 text-sm text-white placeholder-[#A1A1A1]/60 focus:border-[#FF641F] focus:outline-none"
                  />
                  {errors.patientName && (
                    <p className="mt-1 text-xs text-[#E52535]">{errors.patientName.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="phone" className="block text-xs font-medium text-[#A1A1A1] mb-1.5">
                    {t('appointments.fields.phone')} *
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    placeholder={t('appointments.fields.phonePlaceholder')}
                    {...register('phone')}
                    className="h-11 w-full rounded-xl border border-white/12 bg-[#121212] px-4 text-sm font-mono-tabular text-white placeholder-[#A1A1A1]/60 focus:border-[#FF641F] focus:outline-none"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs text-[#E52535]">{errors.phone.message}</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-xs font-medium text-[#A1A1A1] mb-1.5">
                  {t('appointments.fields.email')} *
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder={t('appointments.fields.emailPlaceholder')}
                  {...register('email')}
                  className="h-11 w-full rounded-xl border border-white/12 bg-[#121212] px-4 text-sm text-white placeholder-[#A1A1A1]/60 focus:border-[#FF641F] focus:outline-none"
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-[#E52535]">{errors.email.message}</p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="departmentSlug" className="block text-xs font-medium text-[#A1A1A1] mb-1.5">
                    {t('appointments.fields.department')} *
                  </label>
                  <select
                    id="departmentSlug"
                    {...register('departmentSlug')}
                    className="h-11 w-full rounded-xl border border-white/12 bg-[#121212] px-3.5 text-sm text-white focus:border-[#FF641F] focus:outline-none"
                  >
                    <option value="">{t('appointments.fields.selectDepartment')}</option>
                    {departments
                      .filter((d) => d.isActive)
                      .map((dept) => (
                        <option key={dept.id} value={dept.slug}>
                          {dept.name[lang]}
                        </option>
                      ))}
                  </select>
                  {errors.departmentSlug && (
                    <p className="mt-1 text-xs text-[#E52535]">
                      {errors.departmentSlug.message}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="doctorId" className="block text-xs font-medium text-[#A1A1A1] mb-1.5">
                    {t('appointments.fields.doctor')} *
                  </label>
                  <select
                    id="doctorId"
                    {...register('doctorId')}
                    className="h-11 w-full rounded-xl border border-white/12 bg-[#121212] px-3.5 text-sm text-white focus:border-[#FF641F] focus:outline-none"
                  >
                    <option value="">{t('appointments.fields.selectDoctor')}</option>
                    {filteredDoctors.map((doc) => (
                      <option key={doc.id} value={doc.id}>
                        {doc.name}
                      </option>
                    ))}
                  </select>
                  {errors.doctorId && (
                    <p className="mt-1 text-xs text-[#E52535]">{errors.doctorId.message}</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="date" className="block text-xs font-medium text-[#A1A1A1] mb-1.5">
                  {t('appointments.fields.date')} *
                </label>
                <input
                  id="date"
                  type="date"
                  min={new Date().toISOString().split('T')[0]}
                  {...register('date')}
                  className="h-11 w-full sm:w-64 rounded-xl border border-white/12 bg-[#121212] px-4 text-sm font-mono-tabular text-white focus:border-[#FF641F] focus:outline-none"
                />
                {errors.date && (
                  <p className="mt-1 text-xs text-[#E52535]">{errors.date.message}</p>
                )}
              </div>

              <div>
                <p className="block text-xs font-medium text-[#A1A1A1] mb-2">
                  {t('appointments.fields.time')} *
                </p>
                <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
                  {DEMO_TIME_SLOTS.map((slot) => {
                    const active = selectedTime === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setValue('time', slot, { shouldValidate: true })}
                        className={`flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-mono-tabular font-medium transition-colors ${
                          active
                            ? 'border-[#E52535] bg-[#E52535] text-white'
                            : 'border-white/12 bg-[#121212] text-[#A1A1A1] hover:border-white/30 hover:text-white'
                        }`}
                      >
                        <Clock className="h-3 w-3" />
                        <span>{slot}</span>
                      </button>
                    );
                  })}
                </div>
                {errors.time && (
                  <p className="mt-1 text-xs text-[#E52535]">{errors.time.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="notes" className="block text-xs font-medium text-[#A1A1A1] mb-1.5">
                  {t('appointments.fields.notes')}
                </label>
                <textarea
                  id="notes"
                  rows={3}
                  placeholder={t('appointments.fields.notesPlaceholder')}
                  {...register('notes')}
                  className="w-full rounded-xl border border-white/12 bg-[#121212] p-3.5 text-sm text-white placeholder-[#A1A1A1]/60 focus:border-[#FF641F] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto rounded-xl gradient-accent-bg px-7 py-3.5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(229,37,53,0.3)] hover:opacity-90"
              >
                {t('appointments.submitButton')}
              </button>
            </form>

            {/* Booking Summary Panel */}
            <aside className="lg:col-span-4 rounded-2xl border border-white/10 bg-[#191919] p-6 space-y-5">
              <h2 className="font-display text-xl font-semibold text-white border-b border-white/10 pb-3">
                {t('appointments.summaryTitle')}
              </h2>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between gap-4">
                  <span className="text-[#A1A1A1]">{t('appointments.fields.department')}</span>
                  <span className="text-right font-medium text-white">
                    {activeDept ? activeDept.name[lang] : '—'}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#A1A1A1]">{t('appointments.fields.doctor')}</span>
                  <span className="text-right font-medium text-white">
                    {activeDoctor ? activeDoctor.name : '—'}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#A1A1A1]">{t('appointments.fields.date')}</span>
                  <span className="font-mono-tabular text-white">{selectedDate || '—'}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#A1A1A1]">{t('appointments.fields.time')}</span>
                  <span className="font-mono-tabular text-white">{selectedTime || '—'}</span>
                </div>
                {activeDoctor && (
                  <div className="flex justify-between gap-4 border-t border-white/10 pt-3">
                    <span className="text-[#A1A1A1]">{t('doctors.feeLabel')}</span>
                    <span className="font-mono-tabular font-semibold text-[#FF8A3D]">
                      {formatCurrencyUzs(activeDoctor.consultationFeeUzs, lang)}
                    </span>
                  </div>
                )}
              </div>
            </aside>
          </div>
        )}

        {/* Saved Demonstration Bookings History */}
        <section className="space-y-4">
          <h2 className="font-display text-2xl font-semibold text-white">
            {t('appointments.historyTitle')}
          </h2>

          {appointments.length === 0 ? (
            <p className="rounded-xl border border-white/10 bg-[#121212] p-6 text-sm text-[#A1A1A1]">
              {t('appointments.historyEmpty')}
            </p>
          ) : (
            <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#191919]">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-white/10 bg-[#121212] text-xs uppercase text-[#A1A1A1]">
                  <tr>
                    <th className="px-4 py-3.5">{t('appointments.referenceLabel')}</th>
                    <th className="px-4 py-3.5">{t('appointments.fields.patientName')}</th>
                    <th className="px-4 py-3.5">{t('appointments.fields.department')}</th>
                    <th className="px-4 py-3.5">{t('appointments.fields.doctor')}</th>
                    <th className="px-4 py-3.5">{t('appointments.fields.date')}</th>
                    <th className="px-4 py-3.5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {appointments.map((apt) => {
                    const dept = departments.find((d) => d.slug === apt.departmentSlug);
                    const doc = doctors.find((d) => d.id === apt.doctorId);
                    return (
                      <tr key={apt.id} className="hover:bg-white/[0.02]">
                        <td className="px-4 py-3.5 font-mono-tabular font-medium text-[#FF8A3D] whitespace-nowrap">
                          {apt.referenceCode}
                        </td>
                        <td className="px-4 py-3.5 text-white whitespace-nowrap">
                          {apt.patientName}
                        </td>
                        <td className="px-4 py-3.5 text-[#A1A1A1] whitespace-nowrap">
                          {dept ? dept.name[lang] : apt.departmentSlug}
                        </td>
                        <td className="px-4 py-3.5 text-[#A1A1A1] whitespace-nowrap">
                          {doc ? doc.name : apt.doctorId}
                        </td>
                        <td className="px-4 py-3.5 font-mono-tabular text-white whitespace-nowrap">
                          {apt.date} · {apt.time}
                        </td>
                        <td className="px-4 py-3.5 whitespace-nowrap">
                          <StatusLabel status={apt.status} />
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default AppointmentsPage;
