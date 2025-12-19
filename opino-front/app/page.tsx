import Link from 'next/link';
import { Shield, Zap, BarChart3, ArrowRight, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50/50 to-white">
      {/* Hero Section - Mobile First */}
      <section className="container mx-auto px-4 pt-12 pb-8 md:pt-20 md:pb-16">
        <div className="max-w-2xl mx-auto text-center space-y-6">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
            Donnez votre avis,
            <br />
            <span className="text-primary">100% anonyme.</span>
          </h1>

          <p className="text-base sm:text-lg text-gray-600 max-w-md mx-auto">
            Créez et participez à des sondages sans inscription ni collecte de données.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
            <Link href="/sondages">
              <Button size="lg" className="w-full sm:w-auto text-base px-6 py-5 shadow-md">
                Voir les sondages
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
            <a href="#comment-ca-marche">
              <Button variant="outline" size="lg" className="w-full sm:w-auto text-base px-6 py-5">
                Comment ça marche
                <ChevronDown className="w-4 h-4 ml-2" />
              </Button>
            </a>
          </div>

          {/* Trust indicators - Inline */}
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6 pt-4 text-sm text-gray-500">
            <div className="flex items-center gap-1.5">
              <Shield className="w-4 h-4 text-primary" />
              <span>Anonyme</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-primary" />
              <span>Instantané</span>
            </div>
            <div className="flex items-center gap-1.5">
              <BarChart3 className="w-4 h-4 text-primary" />
              <span>Temps réel</span>
            </div>
          </div>
        </div>
      </section>

      {/* Comment ça marche - Timeline */}
      <section id="comment-ca-marche" className="container mx-auto px-4 py-12 md:py-20">
        <h2 className="text-2xl sm:text-3xl font-bold text-center text-gray-900 mb-10">
          Comment ça marche ?
        </h2>

        {/* Timeline Mobile */}
        <div className="max-w-sm mx-auto md:hidden space-y-6">
          {[
            { num: 1, title: 'Recevez un lien', desc: 'Un sondage vous est partagé' },
            { num: 2, title: 'Répondez', desc: 'En quelques secondes, sans compte' },
            { num: 3, title: 'Résultats', desc: 'Consultez les résultats en direct' },
          ].map((step, i) => (
            <div key={step.num} className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold text-lg">
                  {step.num}
                </div>
                {i < 2 && <div className="w-0.5 h-full bg-primary/20 mt-2" />}
              </div>
              <div className="pb-6">
                <h3 className="font-semibold text-gray-900">{step.title}</h3>
                <p className="text-sm text-gray-500">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Timeline Desktop */}
        <div className="hidden md:block max-w-3xl mx-auto">
          <div className="flex items-start justify-between relative">
            {/* Connection line */}
            <div className="absolute top-5 left-[15%] right-[15%] h-0.5 bg-primary/20" />

            {[
              { num: 1, title: 'Recevez un lien', desc: 'Un sondage vous est partagé' },
              { num: 2, title: 'Répondez', desc: 'En quelques secondes, sans compte' },
              { num: 3, title: 'Résultats', desc: 'Consultez les résultats en direct' },
            ].map((step) => (
              <div key={step.num} className="flex flex-col items-center text-center flex-1 relative z-10">
                <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold text-lg mb-3">
                  {step.num}
                </div>
                <h3 className="font-semibold text-gray-900">{step.title}</h3>
                <p className="text-sm text-gray-500 mt-1">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="container mx-auto px-4 py-12 md:py-16">
        <div className="max-w-md mx-auto text-center space-y-4 bg-gray-50 rounded-2xl p-6 sm:p-8">
          <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
            <span className="w-2 h-2 bg-green-500 rounded-full" />
            <span>Conforme RGPD · Aucune donnée personnelle</span>
          </div>

          <p className="text-lg font-medium text-gray-900">
            Prêt à participer ?
          </p>

          <Link href="/sondages">
            <Button size="lg" className="w-full sm:w-auto text-base px-8 py-5">
              Découvrir les sondages
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}