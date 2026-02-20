import { Phone, Mail, Shield } from 'lucide-react';
import { SiInstagram } from 'react-icons/si';
import { LoginButton } from './LoginButton';
import { useAuth } from '../hooks/useAuth';
import { Button } from './ui/button';

export function Layout({ children, onAdminClick }: { children: React.ReactNode; onAdminClick?: () => void }) {
  const { isAdmin } = useAuth();

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 py-3 md:py-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex-shrink min-w-0">
              <h1 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-primary font-heading leading-tight">
                Dr. Singla's Joint Restoration Centre
              </h1>
              <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
                Precision Surgery. Faster Recovery.
              </p>
            </div>
            <div className="flex items-center gap-2 md:gap-3 flex-shrink-0">
              {isAdmin && onAdminClick && (
                <Button
                  onClick={onAdminClick}
                  variant="outline"
                  size="sm"
                  className="gap-2 hidden sm:flex"
                >
                  <Shield className="h-4 w-4" />
                  <span className="hidden md:inline">Admin</span>
                </Button>
              )}
              <LoginButton />
              <a
                href="tel:9878220893"
                className="flex items-center gap-1.5 md:gap-2 bg-primary text-primary-foreground px-3 md:px-4 py-2 rounded-lg hover:opacity-90 transition-opacity text-sm md:text-base"
              >
                <Phone className="h-3.5 w-3.5 md:h-4 md:w-4" />
                <span className="font-semibold hidden sm:inline">+919878220893</span>
                <span className="font-semibold sm:hidden">Call</span>
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="bg-card border-t border-border mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-semibold text-lg mb-3">Contact Us</h3>
              <a href="tel:9878220893" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-2">
                <Phone className="h-4 w-4" />
                <span>9878220893</span>
              </a>
              <a href="mailto:singlarahul407@gmail.com" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                <Mail className="h-4 w-4" />
                <span>singlarahul407@gmail.com</span>
              </a>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-3">Follow Us</h3>
              <div className="flex gap-4">
                <a 
                  href="https://www.instagram.com/dr.rahul.singla.407?igsh=bDR5YWNvNnNmazQz" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  <SiInstagram className="h-5 w-5" />
                </a>
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-3">Clinic Hours</h3>
              <p className="text-muted-foreground text-sm">Monday - Saturday</p>
              <p className="text-muted-foreground text-sm">9:00 AM - 3:00 PM</p>
            </div>
          </div>
          <div className="mt-8 pt-6 border-t border-border text-center text-sm text-muted-foreground">
            <p>© {new Date().getFullYear()} Dr. Singla's Joint Restoration Centre. All rights reserved.</p>
            <p className="mt-2">
              Built with ❤️ using{' '}
              <a
                href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                  typeof window !== 'undefined' ? window.location.hostname : 'orthopedic-clinic'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
