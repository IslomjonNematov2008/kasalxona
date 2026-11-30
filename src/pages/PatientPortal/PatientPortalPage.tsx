import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Bell, Calendar, History, LogIn, LogOut, ShieldAlert, User } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { Appointment, LanguageCode } from '../../types';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { StatusLabel } from '../../components/common/StatusLabel';
import { Modal } from '../../components/ui/Modal';
import { LanguageSwitcher } from '../../components/common/LanguageSwitcher';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

type PortalTab = 'upcoming' | 'history' | 'profile' | 'notifications';

export const PatientPortalPage: React.FC = () => {
  const { t, i18n } = useTranslation();
  const lang = (i18n.language || 'uz').slice(0, 2) as LanguageCode;

  const appointments = useAppStore((s) => s.appointments);
  const doctors = useAppStore((s) => s.doctors);
  const departments = useAppStore((s) => s.departments);
  const patientProfile = useAppStore((s) => s.patientProfile);
  const notifications = useAppStore((s) => s.notifications);
  const isDemoSignedIn = useAppStore((s) => s.isDemoSignedIn);

  const setDemoSignedIn = useAppStore((s) => s.setDemoSignedIn);
  const cancelAppointment = useAppStore((s) => s.cancelAppointment);
  const updatePatientProfile = useAppStore((s) => s.updatePatientProfile);
  const markAllNotificationsRead = useAppStore((s) => s.markAllNotificationsRead);
  const addToast = useAppStore((s) => s.addToast);

  const [tab, setTab] = useState<PortalTab>('upcoming');
  const [detailModalApt, setDetailModalApt] = useState<Appointment | null>(null);
  const [profileForm, setProfileForm] = useState(patientProfile);

  useDocumentTitle(t('portal.title'), t('portal.demoAuthBanner'));

  const upcomingApts = appointments.filter(
    (a) => a.status === 'confirmed' || a.status === 'pending'
  );
  const historyApts = appointments.filter(
    (a) => a.status === 'completed' || a.status === 'cancelled'
  );
  const unreadCount = notifications.filter((n) => !n.read).length;

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updatePatientProfile(profileForm);
    addToast({ title: t('portal.profileSaved'), variant: 'success' });
  };

  return (
    <div className="bg-[#080808] py-10 sm:py-14">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 space-y-8">
        <Breadcrumb items={[{ label: t('nav.portal') }]} />

        {/* Demo Auth Banner */}
        <div className="flex items-start gap-3 rounded-xl border border-[#FF641F]/40 bg-[#191919] px-4 py-3.5 text-xs sm:text-sm text-[#A1A1A1]">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#FF8A3D]" />
          <span>{t('portal.demoAuthBanner')}</span>
        </div>

        {/* Portal Header */}
        <div className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-[#191919] p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#FF8A3D]">
              {t('portal.kicker')}
            </p>
            <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-white">
              {t('portal.title')}
            </h1>
            {isDemoSignedIn && (
              <p className="mt-1 text-sm text-[#A1A1A1]">
                {t('portal.signedInAs')}:{' '}
                <span className="text-white font-medium">{patientProfile.fullName}</span>
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <LanguageSwitcher />
            {isDemoSignedIn ? (
              <button
                type="button"
                onClick={() => setDemoSignedIn(false)}
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#121212] px-4 py-2.5 text-xs font-semibold text-white hover:border-white/30"
              >
                <LogOut className="h-4 w-4" />
                <span>{t('portal.signOut')}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setDemoSignedIn(true)}
                className="inline-flex items-center gap-2 rounded-xl gradient-accent-bg px-5 py-2.5 text-xs font-semibold text-white"
              >
                <LogIn className="h-4 w-4" />
                <span>{t('portal.signIn')}</span>
              </button>
            )}
          </div>
        </div>

        {!isDemoSignedIn ? (
          <div className="rounded-2xl border border-white/10 bg-[#121212] p-10 text-center space-y-4">
            <User className="mx-auto h-10 w-10 text-[#FF8A3D]" />
            <h2 className="font-display text-xl font-semibold text-white">
              {t('portal.title')}
            </h2>
            <p className="mx-auto max-w-md text-sm text-[#A1A1A1]">
              {t('portal.demoAuthBanner')}
            </p>
            <button
              type="button"
              onClick={() => setDemoSignedIn(true)}
              className="inline-flex items-center gap-2 rounded-xl gradient-accent-bg px-6 py-3 text-sm font-semibold text-white"
            >
              <LogIn className="h-4 w-4" />
              <span>{t('portal.signIn')}</span>
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Portal Navigation Tabs */}
            <div className="flex flex-wrap gap-2 border-b border-white/10 pb-3">
              {[
                { id: 'upcoming' as PortalTab, icon: Calendar, label: `${t('portal.tabs.upcoming')} (${upcomingApts.length})` },
                { id: 'history' as PortalTab, icon: History, label: `${t('portal.tabs.history')} (${historyApts.length})` },
                { id: 'profile' as PortalTab, icon: User, label: t('portal.tabs.profile') },
                { id: 'notifications' as PortalTab, icon: Bell, label: `${t('portal.tabs.notifications')} (${unreadCount})` },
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

            {/* Upcoming Tab */}
            {tab === 'upcoming' && (
              <div className="space-y-4">
                {upcomingApts.length === 0 ? (
                  <div className="rounded-2xl border border-white/10 bg-[#121212] p-8 text-center space-y-3">
                    <p className="text-sm text-[#A1A1A1]">{t('portal.emptyUpcoming')}</p>
                    <Link
                      to="/appointments"
                      className="inline-flex items-center gap-2 rounded-xl gradient-accent-bg px-5 py-2.5 text-xs font-semibold text-white"
                    >
                      {t('nav.bookAppointment')}
                    </Link>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    {upcomingApts.map((apt) => {
                      const doc = doctors.find((d) => d.id === apt.doctorId);
                      const dept = departments.find((d) => d.slug === apt.departmentSlug);
                      return (
                        <div
                          key={apt.id}
                          className="rounded-2xl border border-white/10 bg-[#191919] p-6 space-y-4"
                        >
                          <div className="flex items-start justify-between gap-4">
                            <div>
                              <p className="font-mono-tabular text-xs font-semibold text-[#FF8A3D]">
                                {apt.referenceCode}
                              </p>
                              <h3 className="mt-1 font-display text-lg font-semibold text-white">
                                {doc ? doc.name : apt.doctorId}
                              </h3>
                              <p className="text-xs text-[#A1A1A1]">
                                {dept ? dept.name[lang] : apt.departmentSlug}
                              </p>
                            </div>
                            <StatusLabel status={apt.status} />
                          </div>

                          <p className="font-mono-tabular text-sm text-white">
                            {apt.date} · {apt.time}
                          </p>

                          <div className="flex items-center gap-2.5 border-t border-white/10 pt-4">
                            <button
                              type="button"
                              onClick={() => setDetailModalApt(apt)}
                              className="rounded-xl border border-white/12 bg-[#121212] px-4 py-2 text-xs font-semibold text-white hover:border-white/30"
                            >
                              {t('portal.viewDetails')}
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                cancelAppointment(apt.id);
                                addToast({
                                  title: t('portal.cancelledToast'),
                                  description: apt.referenceCode,
                                  variant: 'info',
                                });
                              }}
                              className="rounded-xl border border-[#E52535]/40 bg-[#E52535]/10 px-4 py-2 text-xs font-semibold text-[#E52535] hover:bg-[#E52535] hover:text-white transition-colors"
                            >
                              {t('portal.cancelAppointment')}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* History Tab */}
            {tab === 'history' && (
              <div className="space-y-4">
                {historyApts.length === 0 ? (
                  <p className="rounded-2xl border border-white/10 bg-[#121212] p-8 text-center text-sm text-[#A1A1A1]">
                    {t('portal.emptyHistory')}
                  </p>
                ) : (
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    {historyApts.map((apt) => {
                      const doc = doctors.find((d) => d.id === apt.doctorId);
                      const dept = departments.find((d) => d.slug === apt.departmentSlug);
                      return (
                        <div
                          key={apt.id}
                          className="rounded-2xl border border-white/10 bg-[#191919] p-6 space-y-3"
                        >
                          <div className="flex items-start justify-between gap-4">
                            <div>
                              <p className="font-mono-tabular text-xs text-[#A1A1A1]">
                                {apt.referenceCode}
                              </p>
                              <h3 className="mt-1 font-display text-lg font-semibold text-white">
                                {doc ? doc.name : apt.doctorId}
                              </h3>
                              <p className="text-xs text-[#A1A1A1]">
                                {dept ? dept.name[lang] : apt.departmentSlug}
                              </p>
                            </div>
                            <StatusLabel status={apt.status} />
                          </div>
                          <p className="font-mono-tabular text-sm text-[#A1A1A1]">
                            {apt.date} · {apt.time}
                          </p>
                          <button
                            type="button"
                            onClick={() => setDetailModalApt(apt)}
                            className="rounded-xl border border-white/12 bg-[#121212] px-4 py-2 text-xs font-semibold text-white hover:border-white/30"
                          >
                            {t('portal.viewDetails')}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* Profile Tab */}
            {tab === 'profile' && (
              <form
                onSubmit={handleSaveProfile}
                className="max-w-2xl rounded-2xl border border-white/10 bg-[#191919] p-6 sm:p-8 space-y-4"
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs text-[#A1A1A1] mb-1">
                      {t('portal.profileFields.fullName')}
                    </label>
                    <input
                      type="text"
                      value={profileForm.fullName}
                      onChange={(e) =>
                        setProfileForm({ ...profileForm, fullName: e.target.value })
                      }
                      className="h-11 w-full rounded-xl border border-white/12 bg-[#121212] px-3.5 text-sm text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[#A1A1A1] mb-1">
                      {t('portal.profileFields.phone')}
                    </label>
                    <input
                      type="text"
                      value={profileForm.phone}
                      onChange={(e) =>
                        setProfileForm({ ...profileForm, phone: e.target.value })
                      }
                      className="h-11 w-full rounded-xl border border-white/12 bg-[#121212] px-3.5 text-sm font-mono-tabular text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[#A1A1A1] mb-1">
                      {t('portal.profileFields.email')}
                    </label>
                    <input
                      type="email"
                      value={profileForm.email}
                      onChange={(e) =>
                        setProfileForm({ ...profileForm, email: e.target.value })
                      }
                      className="h-11 w-full rounded-xl border border-white/12 bg-[#121212] px-3.5 text-sm text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[#A1A1A1] mb-1">
                      {t('portal.profileFields.birthDate')}
                    </label>
                    <input
                      type="date"
                      value={profileForm.birthDate}
                      onChange={(e) =>
                        setProfileForm({ ...profileForm, birthDate: e.target.value })
                      }
                      className="h-11 w-full rounded-xl border border-white/12 bg-[#121212] px-3.5 text-sm font-mono-tabular text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[#A1A1A1] mb-1">
                      {t('portal.profileFields.bloodGroup')}
                    </label>
                    <input
                      type="text"
                      value={profileForm.bloodGroup}
                      onChange={(e) =>
                        setProfileForm({ ...profileForm, bloodGroup: e.target.value })
                      }
                      className="h-11 w-full rounded-xl border border-white/12 bg-[#121212] px-3.5 text-sm text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[#A1A1A1] mb-1">
                      {t('portal.profileFields.city')}
                    </label>
                    <input
                      type="text"
                      value={profileForm.city}
                      onChange={(e) =>
                        setProfileForm({ ...profileForm, city: e.target.value })
                      }
                      className="h-11 w-full rounded-xl border border-white/12 bg-[#121212] px-3.5 text-sm text-white"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs text-[#A1A1A1] mb-1">
                    {t('portal.profileFields.emergencyContact')}
                  </label>
                  <input
                    type="text"
                    value={profileForm.emergencyContact}
                    onChange={(e) =>
                      setProfileForm({ ...profileForm, emergencyContact: e.target.value })
                    }
                    className="h-11 w-full rounded-xl border border-white/12 bg-[#121212] px-3.5 text-sm font-mono-tabular text-white"
                  />
                </div>
                <button
                  type="submit"
                  className="rounded-xl gradient-accent-bg px-6 py-3 text-sm font-semibold text-white"
                >
                  {t('portal.saveProfile')}
                </button>
              </form>
            )}

            {/* Notifications Tab */}
            {tab === 'notifications' && (
              <div className="space-y-4">
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={markAllNotificationsRead}
                    className="rounded-xl border border-white/15 bg-[#121212] px-4 py-2 text-xs font-semibold text-white hover:border-white/30"
                  >
                    {t('portal.markAllRead')}
                  </button>
                </div>
                <div className="space-y-3">
                  {notifications.map((n) => (
                    <div
                      key={n.id}
                      className={`rounded-2xl border p-5 ${
                        n.read
                          ? 'border-white/10 bg-[#121212]'
                          : 'border-[#FF641F]/40 bg-[#191919]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-display text-base font-semibold text-white">
                          {n.title[lang]}
                        </h3>
                        <span className="font-mono-tabular text-xs text-[#A1A1A1]">
                          {n.createdAt.slice(0, 10)}
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm text-[#A1A1A1]">{n.message[lang]}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Appointment Detail Modal */}
        <Modal
          isOpen={!!detailModalApt}
          onClose={() => setDetailModalApt(null)}
          title={detailModalApt ? detailModalApt.referenceCode : ''}
        >
          {detailModalApt && (
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-[#A1A1A1]">{t('appointments.fields.patientName')}</span>
                <span className="text-white">{detailModalApt.patientName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#A1A1A1]">{t('appointments.fields.date')}</span>
                <span className="font-mono-tabular text-white">
                  {detailModalApt.date} · {detailModalApt.time}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#A1A1A1]">Status</span>
                <StatusLabel status={detailModalApt.status} />
              </div>
              {detailModalApt.notes && (
                <div className="border-t border-white/10 pt-3">
                  <p className="text-xs text-[#A1A1A1]">{t('appointments.fields.notes')}</p>
                  <p className="mt-1 text-white">{detailModalApt.notes}</p>
                </div>
              )}
            </div>
          )}
        </Modal>
      </div>
    </div>
  );
};

export default PatientPortalPage;
