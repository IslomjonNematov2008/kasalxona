import React, { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  AlertTriangle,
  Clock,
  Globe,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { CLINIC_CONTACT_PLACEHOLDER } from '../../data/clinicInfo';
import { LanguageCode } from '../../types';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { useAppStore } from '../../store/useAppStore';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

export const ContactPage: React.FC = () => {
  const { t, i18n } = useTranslation();
  const lang = (i18n.language || 'uz').slice(0, 2) as LanguageCode;
  const addToast = useAppStore((s) => s.addToast);
  const [submitted, setSubmitted] = useState(false);

  useDocumentTitle(t('contact.title'), t('contact.subtitle'));

  const schema = useMemo(
    () =>
      z.object({
        name: z.string().trim().min(2, t('appointments.validation.nameMin')),
        email: z.string().trim().email(t('appointments.validation.emailInvalid')),
        subject: z.string().trim().min(2, t('appointments.validation.nameMin')),
        message: z.string().trim().min(5, t('appointments.validation.nameMin')),
      }),
    [t]
  );

  type ContactForm = z.infer<typeof schema>;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactForm>({
    resolver: zodResolver(schema),
  });

  const onSubmit = () => {
    setSubmitted(true);
    addToast({ title: t('contact.formSuccess'), variant: 'success' });
    reset();
  };

  return (
    <div className="bg-[#080808] py-10 sm:py-14">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 space-y-12">
        <div>
          <Breadcrumb items={[{ label: t('nav.contact') }]} />

          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#FF8A3D]">
              {t('contact.kicker')}
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
              {t('contact.title')}
            </h1>
            <p className="text-sm sm:text-base text-[#A1A1A1] leading-relaxed">
              {t('contact.subtitle')}
            </p>
          </div>
        </div>

        {/* Contact Info Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-white/10 bg-[#191919] p-6 space-y-2">
            <MapPin className="h-5 w-5 text-[#E52535]" />
            <h2 className="font-display text-base font-semibold text-white">
              {t('contact.addressTitle')}
            </h2>
            <p className="text-sm text-[#A1A1A1] leading-relaxed">
              {CLINIC_CONTACT_PLACEHOLDER.address[lang]}
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#191919] p-6 space-y-2">
            <Phone className="h-5 w-5 text-[#FF641F]" />
            <h2 className="font-display text-base font-semibold text-white">
              {t('contact.phoneTitle')}
            </h2>
            <p className="font-mono-tabular text-sm text-white">
              {CLINIC_CONTACT_PLACEHOLDER.phonePrimary}
            </p>
            <p className="font-mono-tabular text-xs text-[#A1A1A1]">
              Urgent (Sample): {CLINIC_CONTACT_PLACEHOLDER.phoneEmergency}
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#191919] p-6 space-y-2">
            <Mail className="h-5 w-5 text-[#FF8A3D]" />
            <h2 className="font-display text-base font-semibold text-white">
              {t('contact.emailTitle')}
            </h2>
            <p className="text-sm text-white break-all">
              {CLINIC_CONTACT_PLACEHOLDER.email}
            </p>
            <div className="flex items-center gap-3 pt-1 text-xs text-[#A1A1A1]">
              <a href="#map" className="hover:text-white inline-flex items-center gap-1">
                <Globe className="h-3.5 w-3.5" /> Telegram
              </a>
              <a href="#map" className="hover:text-white">Instagram</a>
              <a href="#map" className="hover:text-white">YouTube</a>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#191919] p-6 space-y-2">
            <Clock className="h-5 w-5 text-[#FF641F]" />
            <h2 className="font-display text-base font-semibold text-white">
              {t('contact.hoursTitle')}
            </h2>
            <p className="font-mono-tabular text-sm text-white">{t('contact.hoursMonSat')}</p>
            <p className="font-mono-tabular text-sm text-[#A1A1A1]">{t('contact.hoursSun')}</p>
          </div>
        </div>

        {/* Emergency Notice */}
        <div className="flex items-start gap-3 rounded-2xl border border-[#E52535]/40 bg-[#191919] p-5">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#E52535]" />
          <div>
            <h2 className="font-display text-base font-semibold text-white">
              {t('contact.emergencyTitle')}
            </h2>
            <p className="mt-1 text-sm text-[#A1A1A1]">{t('contact.emergencyDesc')}</p>
          </div>
        </div>

        {/* Contact Form + Map Placeholder */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
          <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="lg:col-span-6 space-y-4 rounded-2xl border border-white/10 bg-[#191919] p-6 sm:p-8"
          >
            <h2 className="font-display text-2xl font-semibold text-white">
              {t('contact.formTitle')}
            </h2>

            {submitted && (
              <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300">
                {t('contact.formSuccess')}
              </div>
            )}

            <div>
              <label className="block text-xs text-[#A1A1A1] mb-1.5">
                {t('contact.formName')} *
              </label>
              <input
                type="text"
                {...register('name')}
                className="h-11 w-full rounded-xl border border-white/12 bg-[#121212] px-4 text-sm text-white focus:border-[#FF641F] focus:outline-none"
              />
              {errors.name && (
                <p className="mt-1 text-xs text-[#E52535]">{errors.name.message}</p>
              )}
            </div>

            <div>
              <label className="block text-xs text-[#A1A1A1] mb-1.5">
                {t('contact.formEmail')} *
              </label>
              <input
                type="email"
                {...register('email')}
                className="h-11 w-full rounded-xl border border-white/12 bg-[#121212] px-4 text-sm text-white focus:border-[#FF641F] focus:outline-none"
              />
              {errors.email && (
                <p className="mt-1 text-xs text-[#E52535]">{errors.email.message}</p>
              )}
            </div>

            <div>
              <label className="block text-xs text-[#A1A1A1] mb-1.5">
                {t('contact.formSubject')} *
              </label>
              <input
                type="text"
                {...register('subject')}
                className="h-11 w-full rounded-xl border border-white/12 bg-[#121212] px-4 text-sm text-white focus:border-[#FF641F] focus:outline-none"
              />
              {errors.subject && (
                <p className="mt-1 text-xs text-[#E52535]">{errors.subject.message}</p>
              )}
            </div>

            <div>
              <label className="block text-xs text-[#A1A1A1] mb-1.5">
                {t('contact.formMessage')} *
              </label>
              <textarea
                rows={4}
                {...register('message')}
                className="w-full rounded-xl border border-white/12 bg-[#121212] p-3.5 text-sm text-white focus:border-[#FF641F] focus:outline-none"
              />
              {errors.message && (
                <p className="mt-1 text-xs text-[#E52535]">{errors.message.message}</p>
              )}
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl gradient-accent-bg px-6 py-3.5 text-sm font-semibold text-white"
            >
              <Send className="h-4 w-4" />
              <span>{t('contact.formSubmit')}</span>
            </button>
          </form>

          {/* Architectural Map Schematic Placeholder */}
          <div
            id="map"
            className="lg:col-span-6 flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#121212] p-6 sm:p-8"
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#FF8A3D]">
                {t('contact.mapTitle')}
              </p>
              <p className="mt-1 font-mono-tabular text-xs text-[#A1A1A1]">
                {CLINIC_CONTACT_PLACEHOLDER.coordinates.lat} ·{' '}
                {CLINIC_CONTACT_PLACEHOLDER.coordinates.lng}
              </p>
            </div>

            <div className="my-6 flex flex-1 items-center justify-center rounded-xl border border-white/10 bg-[#080808] p-6">
              <svg
                viewBox="0 0 420 240"
                className="w-full max-w-md"
                aria-label="Schematic clinic campus map placeholder"
              >
                <defs>
                  <pattern id="gridMap" width="28" height="28" patternUnits="userSpaceOnUse">
                    <path
                      d="M 28 0 L 0 0 0 28"
                      fill="none"
                      stroke="rgba(255,255,255,0.06)"
                      strokeWidth="1"
                    />
                  </pattern>
                </defs>
                <rect width="420" height="240" fill="url(#gridMap)" />
                <path
                  d="M 20 170 Q 150 130 240 120 T 400 70"
                  fill="none"
                  stroke="rgba(255,255,255,0.22)"
                  strokeWidth="6"
                />
                <path
                  d="M 140 20 L 210 220"
                  fill="none"
                  stroke="rgba(255,255,255,0.16)"
                  strokeWidth="4"
                />
                <circle cx="210" cy="122" r="24" fill="rgba(229,37,53,0.18)" />
                <circle cx="210" cy="122" r="10" fill="#E52535" stroke="#FF8A3D" strokeWidth="2.5" />
                <text
                  x="210"
                  y="164"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="11"
                  fontWeight="600"
                >
                  MEDICARE 3D (Sample)
                </text>
              </svg>
            </div>

            <p className="text-xs text-[#A1A1A1]">
              {CLINIC_CONTACT_PLACEHOLDER.address[lang]}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
