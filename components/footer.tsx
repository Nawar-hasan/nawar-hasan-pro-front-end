'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useLanguage } from '@/lib/language-context';
import { Facebook, Twitter, Instagram, Linkedin, Mail } from 'lucide-react';

export function Footer() {
  const { t } = useLanguage();

  const footerLinks = {
    about: [
      { label: t('aboutUs'), href: '/about' },
      { label: t('termsOfService'), href: '/terms' },
      { label: t('privacyPolicy'), href: '/privacy' },
      { label: t('refundPolicy'), href: '/refund' },
    ],
    support: [
      { label: t('contactUs'), href: '/contact' },
      { label: t('support'), href: '/support' },
      { label: t('customProjectRequest'), href: '/custom-request' },
    ],
    categories: [
      { label: t('books'), href: '/books' },
      { label: t('codes'), href: '/codes' },
      { label: t('apps'), href: '/apps' },
      { label: t('profitProjects'), href: '/profit-projects' },
    ],
  };

  return (
    <footer className="glass border-t border-white/10 mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Image
                src="/logo.png"
                alt="NAWAR_HASAN PRO"
                width={40}
                height={40}
                className="w-10 h-10"
              />
              <span className="text-gold font-bold text-lg">NAWAR_HASAN PRO</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {t('heroSubtitle')}
            </p>
            <div className="flex gap-3">
              <Link
                href="#"
                className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors glow-blue-hover"
              >
                <Facebook className="w-4 h-4" />
              </Link>
              <Link
                href="#"
                className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors glow-blue-hover"
              >
                <Twitter className="w-4 h-4" />
              </Link>
              <Link
                href="#"
                className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors glow-blue-hover"
              >
                <Instagram className="w-4 h-4" />
              </Link>
              <Link
                href="#"
                className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors glow-blue-hover"
              >
                <Linkedin className="w-4 h-4" />
              </Link>
              <Link
                href="mailto:info@nawarhasan.pro"
                className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors glow-blue-hover"
              >
                <Mail className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* About Links */}
          <div>
            <h3 className="text-gold font-semibold mb-4">{t('aboutUs')}</h3>
            <ul className="space-y-2">
              {footerLinks.about.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h3 className="text-gold font-semibold mb-4">{t('support')}</h3>
            <ul className="space-y-2">
              {footerLinks.support.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-gold font-semibold mb-4">{t('products')}</h3>
            <ul className="space-y-2">
              {footerLinks.categories.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-6 text-center">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} NAWAR_HASAN PRO. {t('allRightsReserved')}
          </p>
        </div>
      </div>
    </footer>
  );
}
