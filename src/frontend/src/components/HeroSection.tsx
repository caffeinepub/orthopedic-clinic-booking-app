import { Calendar } from 'lucide-react';

export function HeroSection({ onBookNow }: { onBookNow: () => void }) {
  return (
    <section className="relative h-[400px] sm:h-[500px] md:h-[600px] overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="/assets/generated/hero-banner.dim_1200x600.png"
          alt="Modern orthopedic clinic"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 hero-overlay" />
      </div>
      <div className="relative container mx-auto px-4 h-full flex items-center">
        <div className="max-w-2xl text-white animate-fade-in">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-3 md:mb-4 font-heading leading-tight">
            Precision Surgery.<br />Faster Recovery.
          </h2>
          <p className="text-lg sm:text-xl md:text-2xl mb-4 md:mb-6 text-white/90">
            National Board Certified Joint Replacement Surgeon
          </p>
          <button
            onClick={onBookNow}
            className="bg-white text-primary px-6 md:px-8 py-2.5 md:py-3 rounded-lg font-semibold text-base md:text-lg hover:bg-white/90 transition-colors shadow-medical flex items-center gap-2"
          >
            <Calendar className="h-4 w-4 md:h-5 md:w-5" />
            Book Appointment
          </button>
        </div>
      </div>
    </section>
  );
}
