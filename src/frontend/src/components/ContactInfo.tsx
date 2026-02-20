import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { Card, CardContent } from './ui/card';

export function ContactInfo() {
  return (
    <section id="contact-section" className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-primary mb-4">Get In Touch</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Contact us to schedule your appointment or for any inquiries
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="hover:shadow-lg transition-shadow">
            <CardContent className="pt-6">
              <div className="flex flex-col items-center text-center">
                <div className="bg-primary/10 p-3 rounded-full mb-4">
                  <Phone className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Phone</h3>
                <a 
                  href="tel:9878220893" 
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  +91 9878220893
                </a>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardContent className="pt-6">
              <div className="flex flex-col items-center text-center">
                <div className="bg-primary/10 p-3 rounded-full mb-4">
                  <Mail className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Email</h3>
                <a 
                  href="mailto:singlarahul407@gmail.com" 
                  className="text-muted-foreground hover:text-primary transition-colors break-all"
                >
                  singlarahul407@gmail.com
                </a>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardContent className="pt-6">
              <div className="flex flex-col items-center text-center">
                <div className="bg-primary/10 p-3 rounded-full mb-4">
                  <Clock className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Clinic Hours</h3>
                <p className="text-muted-foreground text-sm">Monday - Saturday</p>
                <p className="text-muted-foreground text-sm">9:00 AM - 3:00 PM</p>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardContent className="pt-6">
              <div className="flex flex-col items-center text-center">
                <div className="bg-primary/10 p-3 rounded-full mb-4">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Location</h3>
                <p className="text-muted-foreground text-sm">
                  Joint Restoration Centre
                </p>
                <p className="text-muted-foreground text-sm">Punjab, India</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mt-12 text-center">
          <Card className="max-w-2xl mx-auto bg-accent/30">
            <CardContent className="pt-6">
              <h3 className="font-semibold text-lg mb-3">Book Your Appointment</h3>
              <p className="text-muted-foreground mb-4">
                Call us directly to schedule your consultation with Dr. Rahul Singla
              </p>
              <a
                href="tel:9878220893"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg hover:opacity-90 transition-opacity font-semibold"
              >
                <Phone className="h-5 w-5" />
                Call Now: +91 9878220893
              </a>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
