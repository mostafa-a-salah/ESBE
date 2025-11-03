import { Link } from 'wouter';
import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook, Instagram, Youtube } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import type { SiteSettings } from '@shared/schema';

export function Footer() {
  const currentYear = new Date().getFullYear();
  
  const { data: settings } = useQuery<SiteSettings>({
    queryKey: ['/api/site-settings'],
  });

  return (
    <footer className="bg-card border-t mt-auto">
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {/* About */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              {settings?.logoSvg ? (
                <div
                  dangerouslySetInnerHTML={{ __html: settings.logoSvg }}
                  className="h-10 w-auto [&>svg]:h-10 [&>svg]:w-auto"
                />
              ) : settings?.logoUrl ? (
                <img src={settings.logoUrl} alt={settings.siteName} className="h-10 w-auto" />
              ) : (
                <>
                  <div className="w-10 h-10 rounded-md bg-primary flex items-center justify-center">
                    <span className="text-primary-foreground font-bold text-xl">ES</span>
                  </div>
                  <span className="font-bold text-lg">{settings?.siteName || 'ESBE'}</span>
                </>
              )}
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {settings?.footerTagline || 'Empowering leaders to transform organizations and shape the future of business through world-class education.'}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {[
                { href: '/programmes', label: 'Programmes' },
                { href: '/about', label: 'About Us' },
                { href: '/apply', label: 'Admissions' },
                { href: '/blog', label: 'Blog' },
                { href: '/faqs', label: 'FAQs' },
              ].map((link) => (
                <li key={link.href}>
                  <Link 
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors" 
                    data-testid={`footer-link-${link.label.toLowerCase().replace(' ', '-')}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Contact</h3>
            <ul className="space-y-3">
              {settings?.contactAddress && (
                <li className="flex items-start gap-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                  <span>{settings.contactAddress}</span>
                </li>
              )}
              {settings?.contactPhone && (
                <li className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Phone className="h-4 w-4 flex-shrink-0" />
                  <span>{settings.contactPhone}</span>
                </li>
              )}
              {settings?.contactEmail && (
                <li className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Mail className="h-4 w-4 flex-shrink-0" />
                  <span>{settings.contactEmail}</span>
                </li>
              )}
            </ul>
          </div>

          {/* Social & Newsletter */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Follow Us</h3>
            <div className="flex gap-2 mb-4">
              {settings?.linkedinUrl && (
                <a
                  href={settings.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-md bg-muted hover-elevate active-elevate-2 flex items-center justify-center transition-colors"
                  data-testid="social-linkedin"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
              )}
              {settings?.twitterUrl && (
                <a
                  href={settings.twitterUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-md bg-muted hover-elevate active-elevate-2 flex items-center justify-center transition-colors"
                  data-testid="social-twitter"
                >
                  <Twitter className="h-5 w-5" />
                </a>
              )}
              {settings?.facebookUrl && (
                <a
                  href={settings.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-md bg-muted hover-elevate active-elevate-2 flex items-center justify-center transition-colors"
                  data-testid="social-facebook"
                >
                  <Facebook className="h-5 w-5" />
                </a>
              )}
              {settings?.instagramUrl && (
                <a
                  href={settings.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-md bg-muted hover-elevate active-elevate-2 flex items-center justify-center transition-colors"
                  data-testid="social-instagram"
                >
                  <Instagram className="h-5 w-5" />
                </a>
              )}
              {settings?.youtubeUrl && (
                <a
                  href={settings.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-md bg-muted hover-elevate active-elevate-2 flex items-center justify-center transition-colors"
                  data-testid="social-youtube"
                >
                  <Youtube className="h-5 w-5" />
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            {settings?.copyrightText || `© ${currentYear} ESBE. All rights reserved.`}
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
