import { create } from 'zustand';
import {
  Appointment,
  AppointmentStatus,
  Department,
  Doctor,
  LanguageCode,
  NotificationItem,
  PatientProfile,
  ToastMessage,
} from '../types';
import { DOCTORS } from '../data/doctors';
import { DEPARTMENTS } from '../data/departments';

const STORAGE_KEYS = {
  appointments: 'medicare3d_appointments_v1',
  profile: 'medicare3d_patient_profile_v1',
  notifications: 'medicare3d_notifications_v1',
  demoAuth: 'medicare3d_demo_auth_v1',
  adminDoctors: 'medicare3d_admin_doctors_v1',
  adminDepartments: 'medicare3d_admin_departments_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeStorage<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore quota errors
  }
}

const DEFAULT_APPOINTMENTS: Appointment[] = [
  {
    id: 'apt-seed-1',
    referenceCode: 'MC3D-8421',
    patientName: 'Sardorbek Alimov (Demo)',
    phone: '+998 90 000 11 22',
    email: 'demo.patient@medicare3d.example',
    departmentSlug: 'cardiology',
    doctorId: 'doc-1',
    date: '2026-12-10',
    time: '10:30',
    notes: 'Annual ECG & echocardiography demo checkup.',
    status: 'confirmed',
    createdAt: '2026-11-28T09:00:00.000Z',
  },
  {
    id: 'apt-seed-2',
    referenceCode: 'MC3D-7194',
    patientName: 'Sardorbek Alimov (Demo)',
    phone: '+998 90 000 11 22',
    email: 'demo.patient@medicare3d.example',
    departmentSlug: 'diagnostics',
    doctorId: 'doc-10',
    date: '2026-12-15',
    time: '14:00',
    notes: '3.0T MRI preventive scan demo.',
    status: 'pending',
    createdAt: '2026-11-29T11:30:00.000Z',
  },
  {
    id: 'apt-seed-3',
    referenceCode: 'MC3D-5012',
    patientName: 'Sardorbek Alimov (Demo)',
    phone: '+998 90 000 11 22',
    email: 'demo.patient@medicare3d.example',
    departmentSlug: 'neurology',
    doctorId: 'doc-2',
    date: '2026-10-18',
    time: '11:30',
    notes: 'Migraine follow-up demo consultation.',
    status: 'completed',
    createdAt: '2026-10-12T10:00:00.000Z',
  },
];

const DEFAULT_PROFILE: PatientProfile = {
  id: 'pat-demo-1',
  fullName: 'Sardorbek Alimov',
  phone: '+998 90 000 11 22',
  email: 'demo.patient@medicare3d.example',
  birthDate: '1991-05-14',
  bloodGroup: 'A (II) Rh+',
  city: 'Tashkent',
  preferredLanguage: 'uz',
  emergencyContact: '+998 90 000 99 88',
};

const DEFAULT_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    title: {
      uz: 'Namuna qabul tasdiqlandi',
      ru: 'Демо-запись подтверждена',
      en: 'Demo Appointment Confirmed',
    },
    message: {
      uz: 'Dr. Timur Rakhimov qabuliga 2026-12-10, 10:30 uchun namuna bron saqlandi.',
      ru: 'Демо-запись к Dr. Timur Rakhimov на 2026-12-10 в 10:30 сохранена.',
      en: 'Demo booking with Dr. Timur Rakhimov for 2026-12-10 at 10:30 is saved.',
    },
    createdAt: '2026-11-28T09:05:00.000Z',
    read: false,
    type: 'appointment',
  },
  {
    id: 'notif-2',
    title: {
      uz: '3.0T MRT tayyorgarlik eslatmasi',
      ru: 'Напоминание о подготовке к МРТ 3.0Т',
      en: '3.0T MRI Preparation Reminder',
    },
    message: {
      uz: 'Tekshiruvdan oldin metall buyumlar va soatni yechib qo‘yishni unutmang.',
      ru: 'Перед исследованием не забудьте снять металлические предметы и украшения.',
      en: 'Please remember to remove metallic accessories prior to MRI imaging.',
    },
    createdAt: '2026-11-29T11:35:00.000Z',
    read: false,
    type: 'clinic',
  },
];

interface AppState {
  appointments: Appointment[];
  patientProfile: PatientProfile;
  notifications: NotificationItem[];
  isDemoSignedIn: boolean;
  doctors: Doctor[];
  departments: Department[];
  toasts: ToastMessage[];
  isSearchOpen: boolean;

  setSearchOpen: (open: boolean) => void;
  addToast: (toast: Omit<ToastMessage, 'id'>) => void;
  removeToast: (id: string) => void;

  createAppointment: (
    payload: Omit<Appointment, 'id' | 'referenceCode' | 'status' | 'createdAt'>
  ) => Appointment;
  updateAppointmentStatus: (id: string, status: AppointmentStatus) => void;
  cancelAppointment: (id: string) => void;

  updatePatientProfile: (profile: PatientProfile) => void;
  setDemoSignedIn: (signedIn: boolean) => void;
  markAllNotificationsRead: () => void;

  toggleDoctorActive: (id: string) => void;
  toggleDepartmentActive: (id: string) => void;
  updatePreferredLanguageInProfile: (lang: LanguageCode) => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  appointments: readStorage<Appointment[]>(STORAGE_KEYS.appointments, DEFAULT_APPOINTMENTS),
  patientProfile: readStorage<PatientProfile>(STORAGE_KEYS.profile, DEFAULT_PROFILE),
  notifications: readStorage<NotificationItem[]>(STORAGE_KEYS.notifications, DEFAULT_NOTIFICATIONS),
  isDemoSignedIn: readStorage<boolean>(STORAGE_KEYS.demoAuth, true),
  doctors: readStorage<Doctor[]>(STORAGE_KEYS.adminDoctors, DOCTORS),
  departments: readStorage<Department[]>(STORAGE_KEYS.adminDepartments, DEPARTMENTS),
  toasts: [],
  isSearchOpen: false,

  setSearchOpen: (open) => set({ isSearchOpen: open }),

  addToast: (toast) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    set((state) => ({ toasts: [...state.toasts, { ...toast, id }] }));
    setTimeout(() => {
      get().removeToast(id);
    }, 4200);
  },

  removeToast: (id) =>
    set((state) => ({
      toasts: state.toasts.filter((t) => t.id !== id),
    })),

  createAppointment: (payload) => {
    const refNum = Math.floor(1000 + Math.random() * 9000);
    const newApt: Appointment = {
      ...payload,
      id: `apt-${Date.now()}`,
      referenceCode: `MC3D-${refNum}`,
      status: 'confirmed',
      createdAt: new Date().toISOString(),
    };
    const nextAppointments = [newApt, ...get().appointments];
    writeStorage(STORAGE_KEYS.appointments, nextAppointments);

    const newNotif: NotificationItem = {
      id: `notif-${Date.now()}`,
      title: {
        uz: `Yangi ariza: ${newApt.referenceCode}`,
        ru: `Новая заявка: ${newApt.referenceCode}`,
        en: `New Booking: ${newApt.referenceCode}`,
      },
      message: {
        uz: `${newApt.date} · ${newApt.time} uchun namuna qabul saqlandi.`,
        ru: `Демо-запись на ${newApt.date} · ${newApt.time} сохранена.`,
        en: `Demo booking saved for ${newApt.date} at ${newApt.time}.`,
      },
      createdAt: new Date().toISOString(),
      read: false,
      type: 'appointment',
    };
    const nextNotifs = [newNotif, ...get().notifications];
    writeStorage(STORAGE_KEYS.notifications, nextNotifs);

    set({ appointments: nextAppointments, notifications: nextNotifs });
    return newApt;
  },

  updateAppointmentStatus: (id, status) => {
    const next = get().appointments.map((apt) =>
      apt.id === id ? { ...apt, status } : apt
    );
    writeStorage(STORAGE_KEYS.appointments, next);
    set({ appointments: next });
  },

  cancelAppointment: (id) => {
    const next = get().appointments.map((apt) =>
      apt.id === id ? { ...apt, status: 'cancelled' as AppointmentStatus } : apt
    );
    writeStorage(STORAGE_KEYS.appointments, next);
    set({ appointments: next });
  },

  updatePatientProfile: (profile) => {
    writeStorage(STORAGE_KEYS.profile, profile);
    set({ patientProfile: profile });
  },

  updatePreferredLanguageInProfile: (lang) => {
    const updated = { ...get().patientProfile, preferredLanguage: lang };
    writeStorage(STORAGE_KEYS.profile, updated);
    set({ patientProfile: updated });
  },

  setDemoSignedIn: (signedIn) => {
    writeStorage(STORAGE_KEYS.demoAuth, signedIn);
    set({ isDemoSignedIn: signedIn });
  },

  markAllNotificationsRead: () => {
    const next = get().notifications.map((n) => ({ ...n, read: true }));
    writeStorage(STORAGE_KEYS.notifications, next);
    set({ notifications: next });
  },

  toggleDoctorActive: (id) => {
    const next = get().doctors.map((d) =>
      d.id === id ? { ...d, isActive: d.isActive === false ? true : false } : d
    );
    writeStorage(STORAGE_KEYS.adminDoctors, next);
    set({ doctors: next });
  },

  toggleDepartmentActive: (id) => {
    const next = get().departments.map((d) =>
      d.id === id ? { ...d, isActive: !d.isActive } : d
    );
    writeStorage(STORAGE_KEYS.adminDepartments, next);
    set({ departments: next });
  },
}));
