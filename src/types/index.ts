export type LanguageCode = 'uz' | 'ru' | 'en';

export type LocalizedString = Record<LanguageCode, string>;

export type DepartmentSlug =
  | 'cardiology'
  | 'neurology'
  | 'pediatrics'
  | 'dentistry'
  | 'ophthalmology'
  | 'dermatology'
  | 'traumatology'
  | 'general-surgery'
  | 'gynecology'
  | 'diagnostics'
  | 'urology'
  | 'endocrinology';

export interface Doctor {
  id: string;
  slug: string;
  name: string;
  departmentSlug: DepartmentSlug;
  specialty: LocalizedString;
  experienceYears: number;
  education: LocalizedString;
  languages: string[];
  bio: LocalizedString;
  demoRating: number;
  demoReviewsCount: number;
  consultationFeeUzs: number;
  availableDays: string[];
  portraitUrl?: string;
  initials: string;
  accentTone: string;
  featured?: boolean;
  isActive?: boolean;
}

export interface Department {
  id: string;
  slug: DepartmentSlug;
  name: LocalizedString;
  shortDesc: LocalizedString;
  overview: LocalizedString;
  iconName: string;
  accentColor: string;
  keyProcedures: LocalizedString[];
  equipmentHighlights: LocalizedString[];
  floorLocation: string;
  isActive: boolean;
}

export type ServiceCategory =
  | 'examination'
  | 'laboratory'
  | 'imaging'
  | 'cardiac'
  | 'preventive'
  | 'rehabilitation'
  | 'consultation';

export interface MedicalService {
  id: string;
  slug: string;
  category: ServiceCategory;
  departmentSlug: DepartmentSlug;
  name: LocalizedString;
  shortDesc: LocalizedString;
  fullDesc: LocalizedString;
  preparation: LocalizedString;
  durationMinutes: number;
  priceUzs: number;
  popular?: boolean;
  equipmentUsed?: string;
}

export type AppointmentStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled';

export interface Appointment {
  id: string;
  referenceCode: string;
  patientName: string;
  phone: string;
  email: string;
  departmentSlug: DepartmentSlug;
  doctorId: string;
  date: string;
  time: string;
  notes?: string;
  status: AppointmentStatus;
  createdAt: string;
}

export interface PatientProfile {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  birthDate: string;
  bloodGroup: string;
  city: string;
  preferredLanguage: LanguageCode;
  emergencyContact: string;
}

export interface NotificationItem {
  id: string;
  title: LocalizedString;
  message: LocalizedString;
  createdAt: string;
  read: boolean;
  type: 'appointment' | 'clinic' | 'system';
}

export interface Testimonial {
  id: string;
  patientName: string;
  city: string;
  departmentSlug: DepartmentSlug;
  quote: LocalizedString;
  dateLabel: string;
}

export interface MedicalArticle {
  id: string;
  slug: string;
  departmentSlug: DepartmentSlug;
  title: LocalizedString;
  excerpt: LocalizedString;
  content: LocalizedString;
  readMinutes: number;
  publishedAt: string;
  authorDoctorId: string;
}

export interface FaqItem {
  id: string;
  question: LocalizedString;
  answer: LocalizedString;
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  variant: 'success' | 'error' | 'info';
}
