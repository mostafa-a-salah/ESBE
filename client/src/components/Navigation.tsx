import { Link, useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Globe, Menu, X, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useQuery } from '@tanstack/react-query';
import type { SiteSettings } from '@shared/schema';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from '@/components/ui/navigation-menu';

export function Navigation() {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { language, setLanguage } = useLanguage();
  
  const { data: settings } = useQuery<SiteSettings>({
    queryKey: ['/api/site-settings'],
  });

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About Us' },
    { href: '/blog', label: 'Blog' },
    { href: '/faqs', label: 'FAQs' },
    { href: '/contact', label: 'Contact' },
  ];

  const executiveLines = [
    {
      title: 'Line A: Transformation Leadership',
      href: '/programmes/executive-education/transformation-leadership',
      description: 'Strategic leadership for organizational change',
    },
    {
      title: 'Line B: Sustainability Transition',
      href: '/programmes/executive-education/sustainability-transition',
      description: 'Leading sustainable business transformation',
    },
    {
      title: 'Line C: Healthcare & Medical Excellence',
      href: '/programmes/executive-education/healthcare-medical-excellence',
      description: 'Executive leadership in healthcare',
    },
    {
      title: 'Line D: Financial Risk Management',
      href: '/programmes/executive-education/financial-risk-management',
      description: 'Advanced financial strategy and risk',
    },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur-lg border-b">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 hover-elevate active-elevate-2 px-2 py-1 rounded-md transition-colors" data-testid="link-home">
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
                <span className="font-bold text-lg hidden sm:block text-foreground">{settings?.siteName || 'ESBE'}</span>
              </>
            )}
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center">
            <NavigationMenu>
              <NavigationMenuList>
                {/* Home */}
                <NavigationMenuItem>
                  <Link 
                    href="/"
                    className={navigationMenuTriggerStyle() + ` ${
                      location === '/'
                        ? 'bg-muted text-foreground'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                    data-testid="link-home-nav"
                  >
                    Home
                  </Link>
                </NavigationMenuItem>

                {/* Programmes Mega Menu */}
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="text-muted-foreground hover:text-foreground" data-testid="trigger-programmes">
                    Programmes
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className="grid gap-3 p-6 w-[800px] grid-cols-2">
                      {/* Left Column - Executive Education */}
                      <div className="space-y-3">
                        <div className="mb-2">
                          <Link href="/programmes/executive-education">
                            <h3 className="font-semibold text-foreground mb-1 hover:text-primary transition-colors" data-testid="link-executive-education">
                              Executive Education
                            </h3>
                          </Link>
                          <p className="text-sm text-muted-foreground">Four comprehensive leadership lines</p>
                        </div>
                        <div className="space-y-2">
                          {executiveLines.map((line) => (
                            <Link 
                              key={line.href} 
                              href={line.href}
                              className="block px-3 py-2 rounded-md hover-elevate active-elevate-2 transition-colors group"
                              data-testid={`link-${line.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                            >
                              <div className="font-medium text-sm text-foreground group-hover:text-primary transition-colors">
                                {line.title}
                              </div>
                              <p className="text-xs text-muted-foreground mt-0.5">{line.description}</p>
                            </Link>
                          ))}
                        </div>
                      </div>

                      {/* Right Column - Other Tracks */}
                      <div className="space-y-3">
                        <Link href="/programmes/micro-credentials" className="block px-3 py-3 rounded-md hover-elevate active-elevate-2 transition-colors" data-testid="link-micro-credentials">
                          <h3 className="font-semibold text-foreground mb-1 hover:text-primary transition-colors">
                            Micro-Credentials
                          </h3>
                          <p className="text-sm text-muted-foreground">Focused, modular programmes for specialized skills</p>
                        </Link>

                        <Link href="/programmes/corporate-development" className="block px-3 py-3 rounded-md hover-elevate active-elevate-2 transition-colors" data-testid="link-corporate-development">
                          <h3 className="font-semibold text-foreground mb-1 hover:text-primary transition-colors">
                            Corporate Development
                          </h3>
                          <p className="text-sm text-muted-foreground">Tailored solutions for organizational transformation</p>
                        </Link>

                        <Link href="/programmes" className="block px-3 py-3 rounded-md bg-muted hover-elevate active-elevate-2 transition-colors mt-4" data-testid="link-all-programmes">
                          <h3 className="font-semibold text-foreground hover:text-primary transition-colors">
                            View All Programmes →
                          </h3>
                        </Link>
                      </div>
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                {/* Other Nav Links */}
                {navLinks.filter(l => l.href !== '/').map((link) => (
                  <NavigationMenuItem key={link.href}>
                    <Link 
                      href={link.href}
                      className={navigationMenuTriggerStyle() + ` ${
                        location === link.href
                          ? 'bg-muted text-foreground'
                          : 'text-muted-foreground hover:text-foreground'
                      }`}
                      data-testid={`link-${link.label.toLowerCase().replace(' ', '-')}`}
                    >
                      {link.label}
                    </Link>
                  </NavigationMenuItem>
                ))}
              </NavigationMenuList>
            </NavigationMenu>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            {/* Language Selector */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" data-testid="button-language-toggle">
                  <Globe className="h-5 w-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem 
                  onClick={() => setLanguage('en')}
                  className={language === 'en' ? 'bg-muted' : ''}
                  data-testid="button-language-en"
                >
                  English (EN)
                </DropdownMenuItem>
                <DropdownMenuItem 
                  onClick={() => setLanguage('ar')}
                  className={language === 'ar' ? 'bg-muted' : ''}
                  data-testid="button-language-ar"
                >
                  العربية (AR)
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Apply Now CTA */}
            <Link href="/apply" asChild>
              <Button className="hidden md:flex" data-testid="button-apply-now">
                Apply Now
              </Button>
            </Link>

            {/* Mobile Menu Toggle */}
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t">
            <div className="flex flex-col gap-2">
              <Link 
                href="/" 
                className={`px-4 py-3 rounded-md text-sm font-medium transition-colors hover-elevate active-elevate-2 block ${
                  location === '/'
                    ? 'bg-muted text-foreground'
                    : 'text-muted-foreground'
                }`}
                onClick={() => setMobileMenuOpen(false)}
                data-testid="mobile-link-home"
              >
                Home
              </Link>

              {/* Mobile Programmes Accordion */}
              <div className="space-y-1">
                <Link 
                  href="/programmes"
                  className="px-4 py-3 rounded-md text-sm font-medium transition-colors hover-elevate active-elevate-2 block text-muted-foreground"
                  onClick={() => setMobileMenuOpen(false)}
                  data-testid="mobile-link-programmes"
                >
                  All Programmes
                </Link>
                
                <div className="pl-4 space-y-1">
                  <Link 
                    href="/programmes/executive-education"
                    className="px-4 py-2 rounded-md text-sm transition-colors hover-elevate active-elevate-2 block text-muted-foreground"
                    onClick={() => setMobileMenuOpen(false)}
                    data-testid="mobile-link-executive"
                  >
                    Executive Education
                  </Link>
                  {executiveLines.map((line) => (
                    <Link 
                      key={line.href}
                      href={line.href}
                      className="px-4 py-2 rounded-md text-xs transition-colors hover-elevate active-elevate-2 block text-muted-foreground pl-8"
                      onClick={() => setMobileMenuOpen(false)}
                      data-testid={`mobile-${line.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                    >
                      {line.title}
                    </Link>
                  ))}
                  <Link 
                    href="/programmes/micro-credentials"
                    className="px-4 py-2 rounded-md text-sm transition-colors hover-elevate active-elevate-2 block text-muted-foreground"
                    onClick={() => setMobileMenuOpen(false)}
                    data-testid="mobile-link-micro"
                  >
                    Micro-Credentials
                  </Link>
                  <Link 
                    href="/programmes/corporate-development"
                    className="px-4 py-2 rounded-md text-sm transition-colors hover-elevate active-elevate-2 block text-muted-foreground"
                    onClick={() => setMobileMenuOpen(false)}
                    data-testid="mobile-link-corporate"
                  >
                    Corporate Development
                  </Link>
                </div>
              </div>

              {navLinks.filter(l => l.href !== '/').map((link) => (
                <Link 
                  key={link.href} 
                  href={link.href}
                  className={`px-4 py-3 rounded-md text-sm font-medium transition-colors hover-elevate active-elevate-2 block ${
                    location === link.href
                      ? 'bg-muted text-foreground'
                      : 'text-muted-foreground'
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                  data-testid={`mobile-link-${link.label.toLowerCase().replace(' ', '-')}`}
                >
                  {link.label}
                </Link>
              ))}
              <Link href="/apply" asChild>
                <Button className="w-full mt-2" onClick={() => setMobileMenuOpen(false)} data-testid="mobile-button-apply">
                  Apply Now
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
