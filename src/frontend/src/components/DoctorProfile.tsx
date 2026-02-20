import { Award, GraduationCap } from 'lucide-react';

export function DoctorProfile() {
  const credentials = [
    { icon: GraduationCap, text: 'MBBS' },
    { icon: GraduationCap, text: 'MS Orthopedics' },
    { icon: GraduationCap, text: 'FNB Arthroplasty' },
    { icon: Award, text: 'National Board Certified Joint Replacement Surgeon' },
  ];

  return (
    <section className="py-16 bg-accent/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 font-heading">Qualifications & Credentials</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {credentials.map((credential, index) => (
              <div
                key={index}
                className="bg-card p-6 rounded-lg shadow-medical border border-border flex items-start gap-4 hover:shadow-lg transition-shadow"
              >
                <div className="bg-primary/10 p-3 rounded-lg">
                  <credential.icon className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-lg font-semibold">{credential.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
