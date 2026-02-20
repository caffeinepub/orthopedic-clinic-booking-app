import { Activity, Cpu, Heart, Scissors, RefreshCw, Stethoscope } from 'lucide-react';

export function Specializations() {
  const specializations = [
    {
      icon: Heart,
      title: 'Minimally Invasive Hip and Knee Replacement',
      image: '/assets/generated/joint-icon.dim_128x128.png',
    },
    {
      icon: Cpu,
      title: 'Robotic Joint Replacement',
      image: '/assets/generated/joint-icon.dim_128x128.png',
    },
    {
      icon: Activity,
      title: 'Partial Knee Replacement',
      image: '/assets/generated/joint-icon.dim_128x128.png',
    },
    {
      icon: Stethoscope,
      title: 'Shoulder and Elbow Replacement',
      image: '/assets/generated/shoulder-icon.dim_64x64.png',
      useImage: true,
    },
    {
      icon: RefreshCw,
      title: 'Revision Hip and Knee Surgeries',
      image: '/assets/generated/joint-icon.dim_128x128.png',
    },
    {
      icon: Scissors,
      title: 'Arthroscopic Knee and Shoulder Surgeries',
      image: '/assets/generated/arthroscopy-icon.dim_128x128.png',
    },
  ];

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-4 font-heading">Specializations</h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Comprehensive orthopedic care with expertise in advanced surgical techniques and minimally invasive procedures
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {specializations.map((spec, index) => (
            <div
              key={index}
              className="bg-card p-6 rounded-lg shadow-medical border border-border hover:shadow-lg transition-all hover:-translate-y-1 group"
            >
              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-3 rounded-lg group-hover:bg-primary/20 transition-colors flex items-center justify-center">
                  {spec.useImage ? (
                    <img 
                      src={spec.image} 
                      alt={spec.title}
                      className="w-16 h-16 object-contain"
                    />
                  ) : (
                    <spec.icon className="h-6 w-6 text-primary" />
                  )}
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-lg mb-2">{spec.title}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
