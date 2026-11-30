import React, { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Building2,
  Calendar,
  LayoutDashboard,
  Search,
  ShieldAlert,
  Stethoscope,
  Users,
} from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { AppointmentStatus, LanguageCode } from '../../types';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { StatusLabel } from '../../components/common/StatusLabel';
import { formatCurrencyUzs } from '../../utils/cn';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

type AdminTab = 'overview' | 'appointments' | 'doctors' | 'departments' | 'patients';

export const AdminDashboardPage: React.FC = () => {
  const { t, i18n } = useTranslation();
  const lang = (i18n.language || 'uz').slice(0, 2) as LanguageCode;

  const appointments = useAppStore((s) => s.appointments);
  const doctors = useAppStore((s) => s.doctors);
  const departments = useAppStore((s) => s.departments);
  const patientProfile = useAppStore((s) => s.patientProfile);

  const updateAppointmentStatus = useAppStore((s) => s.updateAppointmentStatus);
  const toggleDoctorActive = useAppStore((s) => s.toggleDoctorActive);
  const toggleDepartmentActive = useAppStore((s) => s.toggleDepartmentActive);

  const [tab, setTab] = useState<AdminTab>('overview');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | AppointmentStatus>('all');

  useDocumentTitle(t('admin.title'), t('admin.disclaimer'));

  const pendingCount = appointments.filter((a) => a.status === 'pending').length;
  const activeDoctorsCount = doctors.filter((d) => d.isActive !== false).length;
  const activeDeptsCount = departments.filter((d) => d.isActive).length;

  const filteredAppointments = useMemo(() => {
    const q = search.trim().toLowerCase();
    return appointments.filter((apt) => {
      if (statusFilter !== 'all' && apt.status !== statusFilter) return false;
      if (q) {
        return (
          apt.patientName.toLowerCase().includes(q) ||
          apt.referenceCode.toLowerCase().includes(q) ||
          apt.departmentSlug.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [appointments, statusFilter, search]);

  const demoPatients = useMemo(() => {
    const map = new Map<
      string,
      { name: string; email: string; phone: string; bookings: number }
    >();
    map.set(patientProfile.email, {
      name: patientProfile.fullName,
      email: patientProfile.email,
      phone: patientProfile.phone,
      bookings: appointments.filter((a) => a.email === patientProfile.email).length,
    });
    appointments.forEach((a) => {
      if (!map.has(a.email)) {
        map.set(a.email, {
          name: a.patientName,
          email: a.email,
          phone: a.phone,
          bookings: appointments.filter((x) => x.email === a.email).length,
        });
      }
    });
    return Array.from(map.values());
  }, [appointments, patientProfile]);

  return (
    <div className="bg-[#080808] py-10 sm:py-14">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 space-y-8">
        <Breadcrumb items={[{ label: t('nav.admin') }]} />

        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#FF8A3D]">
            {t('admin.kicker')}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            {t('admin.title')}
          </h1>
        </div>

        <div className="flex items-start gap-3 rounded-xl border border-[#FF641F]/40 bg-[#191919] px-4 py-3.5 text-xs sm:text-sm text-[#A1A1A1]">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#FF8A3D]" />
          <span>{t('admin.disclaimer')}</span>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div className="rounded-2xl border border-white/10 bg-[#191919] p-5">
            <p className="text-xs text-[#A1A1A1]">{t('admin.stats.totalAppointments')}</p>
            <p className="mt-2 font-display text-3xl font-bold text-white tabular-nums">
              {appointments.length}
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#191919] p-5">
            <p className="text-xs text-[#A1A1A1]">{t('admin.stats.pendingCount')}</p>
            <p className="mt-2 font-display text-3xl font-bold text-[#FF8A3D] tabular-nums">
              {pendingCount}
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#191919] p-5">
            <p className="text-xs text-[#A1A1A1]">{t('admin.stats.activeDoctors')}</p>
            <p className="mt-2 font-display text-3xl font-bold text-white tabular-nums">
              {activeDoctorsCount} / {doctors.length}
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#191919] p-5">
            <p className="text-xs text-[#A1A1A1]">{t('admin.stats.activeDepartments')}</p>
            <p className="mt-2 font-display text-3xl font-bold text-white tabular-nums">
              {activeDeptsCount} / {departments.length}
            </p>
          </div>
        </div>

        {/* Admin Navigation Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-white/10 pb-3">
          {[
            { id: 'overview' as AdminTab, icon: LayoutDashboard, label: t('admin.tabs.overview') },
            { id: 'appointments' as AdminTab, icon: Calendar, label: t('admin.tabs.appointments') },
            { id: 'doctors' as AdminTab, icon: Stethoscope, label: t('admin.tabs.doctors') },
            { id: 'departments' as AdminTab, icon: Building2, label: t('admin.tabs.departments') },
            { id: 'patients' as AdminTab, icon: Users, label: t('admin.tabs.patients') },
          ].map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors ${
                  active
                    ? 'bg-[#E52535] text-white'
                    : 'bg-[#121212] text-[#A1A1A1] hover:text-white'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Overview & Appointments Table */}
        {(tab === 'overview' || tab === 'appointments') && (
          <div className="space-y-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative w-full sm:w-80">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A1A1A1]" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder={t('admin.searchPlaceholder')}
                  className="h-10 w-full rounded-xl border border-white/12 bg-[#121212] pl-10 pr-4 text-sm text-white placeholder-[#A1A1A1]"
                />
              </div>

              <select
                value={statusFilter}
                onChange={(e) =>
                  setStatusFilter(e.target.value as 'all' | AppointmentStatus)
                }
                aria-label={t('admin.filterStatus')}
                className="h-10 rounded-xl border border-white/12 bg-[#121212] px-3.5 text-sm text-white"
              >
                <option value="all">{t('admin.allStatuses')}</option>
                <option value="pending">{t('appointments.statusLabels.pending')}</option>
                <option value="confirmed">{t('appointments.statusLabels.confirmed')}</option>
                <option value="completed">{t('appointments.statusLabels.completed')}</option>
                <option value="cancelled">{t('appointments.statusLabels.cancelled')}</option>
              </select>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#191919]">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-white/10 bg-[#121212] text-xs uppercase text-[#A1A1A1]">
                  <tr>
                    <th className="px-4 py-3.5">{t('appointments.referenceLabel')}</th>
                    <th className="px-4 py-3.5">{t('appointments.fields.patientName')}</th>
                    <th className="px-4 py-3.5">{t('appointments.fields.department')}</th>
                    <th className="px-4 py-3.5">{t('appointments.fields.date')}</th>
                    <th className="px-4 py-3.5">Status</th>
                    <th className="px-4 py-3.5 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {filteredAppointments.map((apt) => {
                    const dept = departments.find((d) => d.slug === apt.departmentSlug);
                    return (
                      <tr key={apt.id} className="hover:bg-white/[0.02]">
                        <td className="px-4 py-3.5 font-mono-tabular font-semibold text-[#FF8A3D] whitespace-nowrap">
                          {apt.referenceCode}
                        </td>
                        <td className="px-4 py-3.5 text-white whitespace-nowrap">
                          {apt.patientName}
                        </td>
                        <td className="px-4 py-3.5 text-[#A1A1A1] whitespace-nowrap">
                          {dept ? dept.name[lang] : apt.departmentSlug}
                        </td>
                        <td className="px-4 py-3.5 font-mono-tabular text-white whitespace-nowrap">
                          {apt.date} · {apt.time}
                        </td>
                        <td className="px-4 py-3.5 whitespace-nowrap">
                          <StatusLabel status={apt.status} />
                        </td>
                        <td className="px-4 py-3.5 text-right whitespace-nowrap">
                          <select
                            value={apt.status}
                            onChange={(e) =>
                              updateAppointmentStatus(
                                apt.id,
                                e.target.value as AppointmentStatus
                              )
                            }
                            aria-label={`Change status for ${apt.referenceCode}`}
                            className="rounded-lg border border-white/12 bg-[#121212] px-2.5 py-1 text-xs text-white"
                          >
                            <option value="pending">{t('appointments.statusLabels.pending')}</option>
                            <option value="confirmed">{t('appointments.statusLabels.confirmed')}</option>
                            <option value="completed">{t('appointments.statusLabels.completed')}</option>
                            <option value="cancelled">{t('appointments.statusLabels.cancelled')}</option>
                          </select>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Doctors Management Tab */}
        {tab === 'doctors' && (
          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#191919]">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-white/10 bg-[#121212] text-xs uppercase text-[#A1A1A1]">
                <tr>
                  <th className="px-4 py-3.5">{t('appointments.fields.doctor')}</th>
                  <th className="px-4 py-3.5">{t('appointments.fields.department')}</th>
                  <th className="px-4 py-3.5">{t('doctors.feeLabel')}</th>
                  <th className="px-4 py-3.5">Status</th>
                  <th className="px-4 py-3.5 text-right">{t('admin.toggleActive')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {doctors.map((doc) => {
                  const dept = departments.find((d) => d.slug === doc.departmentSlug);
                  const active = doc.isActive !== false;
                  return (
                    <tr key={doc.id} className="hover:bg-white/[0.02]">
                      <td className="px-4 py-3.5 font-medium text-white whitespace-nowrap">
                        {doc.name}
                      </td>
                      <td className="px-4 py-3.5 text-[#A1A1A1] whitespace-nowrap">
                        {dept ? dept.name[lang] : doc.departmentSlug}
                      </td>
                      <td className="px-4 py-3.5 font-mono-tabular text-white whitespace-nowrap">
                        {formatCurrencyUzs(doc.consultationFeeUzs, lang)}
                      </td>
                      <td className="px-4 py-3.5 whitespace-nowrap">
                        <span className={active ? 'text-emerald-400' : 'text-[#E52535]'}>
                          {active ? t('admin.active') : t('admin.inactive')}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => toggleDoctorActive(doc.id)}
                          className="rounded-lg border border-white/15 bg-[#121212] px-3 py-1.5 text-xs font-medium text-white hover:border-[#FF641F]"
                        >
                          {t('admin.toggleActive')}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* Departments Management Tab */}
        {tab === 'departments' && (
          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#191919]">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-white/10 bg-[#121212] text-xs uppercase text-[#A1A1A1]">
                <tr>
                  <th className="px-4 py-3.5">{t('appointments.fields.department')}</th>
                  <th className="px-4 py-3.5">{t('departments.locationLabel')}</th>
                  <th className="px-4 py-3.5">Status</th>
                  <th className="px-4 py-3.5 text-right">{t('admin.toggleActive')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {departments.map((dept) => (
                  <tr key={dept.id} className="hover:bg-white/[0.02]">
                    <td className="px-4 py-3.5 font-medium text-white whitespace-nowrap">
                      {dept.name[lang]}
                    </td>
                    <td className="px-4 py-3.5 text-[#A1A1A1] whitespace-nowrap">
                      {dept.floorLocation}
                    </td>
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <span className={dept.isActive ? 'text-emerald-400' : 'text-[#E52535]'}>
                        {dept.isActive ? t('admin.active') : t('admin.inactive')}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => toggleDepartmentActive(dept.id)}
                        className="rounded-lg border border-white/15 bg-[#121212] px-3 py-1.5 text-xs font-medium text-white hover:border-[#FF641F]"
                      >
                        {t('admin.toggleActive')}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Demo Patients Tab */}
        {tab === 'patients' && (
          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#191919]">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-white/10 bg-[#121212] text-xs uppercase text-[#A1A1A1]">
                <tr>
                  <th className="px-4 py-3.5">{t('portal.profileFields.fullName')}</th>
                  <th className="px-4 py-3.5">{t('portal.profileFields.phone')}</th>
                  <th className="px-4 py-3.5">{t('portal.profileFields.email')}</th>
                  <th className="px-4 py-3.5 text-right">Bookings</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {demoPatients.map((p) => (
                  <tr key={p.email} className="hover:bg-white/[0.02]">
                    <td className="px-4 py-3.5 font-medium text-white whitespace-nowrap">
                      {p.name}
                    </td>
                    <td className="px-4 py-3.5 font-mono-tabular text-[#A1A1A1] whitespace-nowrap">
                      {p.phone}
                    </td>
                    <td className="px-4 py-3.5 text-[#A1A1A1] whitespace-nowrap">
                      {p.email}
                    </td>
                    <td className="px-4 py-3.5 text-right font-mono-tabular text-white whitespace-nowrap">
                      {p.bookings}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboardPage;
