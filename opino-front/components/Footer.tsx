import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-auto">
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-sm text-gray-600">
            © {currentYear} <span className="font-semibold text-primary">Opino Plateforme de sondages anonymes.</span>
          </p>

          <div className="flex items-center gap-1 text-xs text-gray-500">
            <span className="w-2 h-2 bg-green-500 rounded-full"></span>
            <span>Tous droits réservés</span>
          </div>

          <nav className="flex items-center gap-4 text-sm">
            <Link
              href="/mentions-legales"
              className="text-gray-500 hover:text-primary transition-colors"
            >
              Mentions légales
            </Link>
            <span className="text-gray-300">·</span>
            <Link
              href="/politique-confidentialite"
              className="text-gray-500 hover:text-primary transition-colors"
            >
              Confidentialité
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
