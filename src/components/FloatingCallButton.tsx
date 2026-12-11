import { Phone } from 'lucide-react';
import { clinic } from '@/data/clinic';

/** Floating round call button, present on every page. */
export function FloatingCallButton() {
  return (
    <a
      href={clinic.phoneHref}
      aria-label={`Call ${clinic.name} on ${clinic.phoneDisplay}`}
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-primary-500 text-white shadow-lift transition-transform hover:scale-105 hover:bg-primary-600 active:scale-95 sm:h-16 sm:w-16"
    >
      <Phone className="h-6 w-6" aria-hidden="true" />
    </a>
  );
}
