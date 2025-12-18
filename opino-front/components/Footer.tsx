import Link from 'next/link';
import { Shield, Scale } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-gray-200 mt-auto">
      <div className="container mx-auto px-4 py-6 md:py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          {/* Left - Logo & Copyright */}
          <div className="text-center md:text-left">
            <p className="text-sm text-gray-600">
              © {currentYear} <span className="font-semibold text-primary">Opino</span> - Tous droits réservés
            </p>
            <p className="text-xs text-gray-500 mt-1">
              Plateforme de sondages 100% anonymes
            </p>
          </div>

          {/* Right - Legal Links */}
          <div className="flex flex-wrap justify-center items-center gap-4 md:gap-6 text-sm">
            <Link
              href="/mentions-legales"
              className="text-gray-600 hover:text-primary transition-colors flex items-center gap-1"
            >
              <Scale className="w-4 h-4" />
              <span>Mentions Légales</span>
            </Link>
            <Link
              href="/politique-confidentialite"
              className="text-gray-600 hover:text-primary transition-colors flex items-center gap-1"
            >
              <Shield className="w-4 h-4" />
              <span>Politique de Confidentialité</span>
            </Link>
            <a
              href="mailto:contact@opino.com"
              className="text-gray-600 hover:text-primary transition-colors"
            >
              Contact
            </a>
          </div>
        </div>

        {/* RGPD Badge */}
        <div className="mt-4 pt-4 border-t border-gray-100 text-center">
          <p className="text-xs text-gray-500 flex items-center justify-center gap-2">
            <Shield className="w-3 h-3 text-green-600" />
            <span>Conforme RGPD - Aucune donnée personnelle collectée</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
