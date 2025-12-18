import Image from 'next/image';
import Link from 'next/link';
import { Shield, Zap, BarChart3, Lock, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-secondary/30 via-background to-background">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-12 md:py-20">
        <div className="flex flex-col items-center text-center space-y-8 max-w-4xl mx-auto">
          {/* Logo */}
          <div className="relative w-48 h-48 md:w-64 md:h-64 animate-in fade-in zoom-in duration-700">
            <Image
              src="/opino.png"
              alt="Opino Logo"
              fill
              className="object-contain"
              priority
            />
          </div>

          {/* Headline */}
          <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-150">
            <h1 className="text-4xl md:text-6xl font-bold text-foreground tracking-tight">
              Donnez votre avis,<br />
              <span className="text-primary">100% anonyme</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              La plateforme la plus simple pour créer et partager des sondages
              sans inscription ni collecte de données personnelles.
            </p>
          </div>

          {/* Trust Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary border border-primary/20 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
            <Lock className="w-4 h-4" />
            <span className="text-sm font-medium">Anonymat garanti</span>
          </div>

          {/* CTA Button */}
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 delay-500">
            <Link href="/sondages">
              <Button size="lg" className="text-lg px-8 py-6 shadow-lg hover:shadow-xl transition-all group">
                Découvrir les sondages
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {/* Feature 1 */}
          <div className="group relative overflow-hidden rounded-2xl border bg-card p-6 hover:shadow-lg transition-all duration-300 animate-in fade-in slide-in-from-bottom-8 delay-700">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative space-y-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Shield className="w-6 h-6 text-primary" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-semibold text-foreground">
                  Totalement anonyme
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Aucune inscription requise. Aucune donnée personnelle collectée.
                  Privacy by design.
                </p>
              </div>
            </div>
          </div>

          {/* Feature 2 */}
          <div className="group relative overflow-hidden rounded-2xl border bg-card p-6 hover:shadow-lg transition-all duration-300 animate-in fade-in slide-in-from-bottom-8 delay-[850ms]">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative space-y-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Zap className="w-6 h-6 text-primary" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-semibold text-foreground">
                  Rapide et simple
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Répondez en quelques secondes. Interface intuitive optimisée
                  pour mobile.
                </p>
              </div>
            </div>
          </div>

          {/* Feature 3 */}
          <div className="group relative overflow-hidden rounded-2xl border bg-card p-6 hover:shadow-lg transition-all duration-300 animate-in fade-in slide-in-from-bottom-8 delay-1000">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative space-y-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                <BarChart3 className="w-6 h-6 text-primary" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-semibold text-foreground">
                  Résultats instantanés
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Visualisez les résultats en temps réel avec des graphiques
                  clairs et détaillés.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="container mx-auto px-4 py-12 md:py-16">
        <div className="max-w-3xl mx-auto space-y-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-foreground">
            Comment ça marche ?
          </h2>

          <div className="space-y-6">
            <div className="flex gap-4 items-start">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                1
              </div>
              <div className="space-y-1 flex-1">
                <h3 className="font-semibold text-lg text-foreground">Recevez un lien</h3>
                <p className="text-muted-foreground">
                  Quelqu'un vous partage un lien de sondage Opino
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                2
              </div>
              <div className="space-y-1 flex-1">
                <h3 className="font-semibold text-lg text-foreground">Répondez</h3>
                <p className="text-muted-foreground">
                  Répondez aux questions en toute confidentialité. Une seule réponse par personne.
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                3
              </div>
              <div className="space-y-1 flex-1">
                <h3 className="font-semibold text-lg text-foreground">Consultez les résultats</h3>
                <p className="text-muted-foreground">
                  Découvrez instantanément ce que pensent les autres (si le sondage est public)
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Security Note */}
      <section className="container mx-auto px-4 py-12 md:py-16">
        <div className="max-w-3xl mx-auto">
          <div className="rounded-2xl border bg-secondary/50 p-8 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <Lock className="w-5 h-5 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">
                Votre vie privée, notre priorité
              </h3>
            </div>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">✓</span>
                <span>Aucun compte utilisateur, aucun email requis</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">✓</span>
                <span>Système anti-fraude intelligent sans traçage personnel</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">✓</span>
                <span>Données stockées de manière chiffrée et anonymisée</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="container mx-auto px-4 py-8 mt-12 border-t">
        <div className="text-center text-sm text-muted-foreground">
          <p>© 2024 Opino. Plateforme de sondages anonymes.</p>
        </div>
      </footer>
    </div>
  );
}
