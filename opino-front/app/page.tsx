'use client';

import Link from 'next/link';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  ArrowRight,
  ChevronDown,
  Shield,
  Zap,
  BarChart3,
  Link2,
  MousePointerClick,
  UserX,
  Activity,
  Lock,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardHeader, CardContent } from '@/components/ui/card';
import { AnimatedCounter } from '@/components/ui/animated-counter';

// --- Framer Motion variants (mobile: réduit pour perf) ---
const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0 },
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const staggerContainerSlow = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const defaultTransition = { duration: 0.4, ease: 'easeOut' as const };

// --- Data ---
const stats = [
  { value: 150, suffix: '+', label: 'Sondages créés' },
  { value: 1200, suffix: '+', label: 'Réponses collectées' },
  { value: 100, suffix: '%', label: 'Anonyme' },
];

const steps = [
  {
    num: 1,
    icon: Link2,
    title: 'Recevez un lien',
    desc: 'Un sondage vous est partagé via un simple lien',
  },
  {
    num: 2,
    icon: MousePointerClick,
    title: 'Répondez en un clic',
    desc: 'Sans inscription ni collecte de données',
  },
  {
    num: 3,
    icon: BarChart3,
    title: 'Consultez les résultats',
    desc: 'Visualisez les réponses en temps réel',
  },
];

const features = [
  {
    icon: Shield,
    title: 'Anonymat garanti',
    desc: 'Aucune donnée personnelle collectée',
  },
  {
    icon: UserX,
    title: 'Sans inscription',
    desc: 'Participez en un clic, sans créer de compte',
  },
  {
    icon: Activity,
    title: 'Résultats en temps réel',
    desc: 'Suivez les réponses au fur et à mesure',
  },
  {
    icon: Lock,
    title: 'Conforme RGPD',
    desc: 'Vos données restent privées et sécurisées',
  },
];

const trustIndicators = [
  { icon: Shield, label: 'Anonyme' },
  { icon: Zap, label: 'Instantané' },
  { icon: BarChart3, label: 'Temps réel' },
];

export default function Home() {
  const heroRef = useRef(null);
  const heroInView = useInView(heroRef, { once: true });

  const stepsRef = useRef(null);
  const stepsInView = useInView(stepsRef, { once: true, margin: '-50px' });

  const featuresRef = useRef(null);
  const featuresInView = useInView(featuresRef, { once: true, margin: '-50px' });

  const ctaRef = useRef(null);
  const ctaInView = useInView(ctaRef, { once: true, margin: '-50px' });

  return (
    <div className="min-h-screen">
      {/* ===================== Section 1: Hero ===================== */}
      <section
        className="relative overflow-hidden"
        style={{
          backgroundImage:
            'radial-gradient(circle, hsl(var(--primary) / 0.07) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      >
        <div className="container mx-auto px-5 pt-6 pb-4 sm:px-6 sm:pt-10 sm:pb-8 md:pt-20 md:pb-16">
          <motion.div
            ref={heroRef}
            initial="hidden"
            animate={heroInView ? 'visible' : 'hidden'}
            variants={staggerContainer}
            className="flex flex-col gap-6 md:grid md:grid-cols-2 md:gap-16 md:items-center max-w-5xl mx-auto"
          >
            {/* Texte */}
            <div className="space-y-3.5 sm:space-y-5 md:space-y-6 text-center md:text-left">
              <motion.h1
                variants={fadeUp}
                transition={defaultTransition}
                className="text-[1.625rem] leading-[1.15] sm:text-[2rem] md:text-5xl font-bold text-gray-900"
              >
                Donnez votre avis,
                <br />
                <span className="text-primary">100% anonyme.</span>
              </motion.h1>

              <motion.p
                variants={fadeUp}
                transition={defaultTransition}
                className="text-[0.875rem] leading-relaxed sm:text-base md:text-lg text-muted-foreground max-w-md mx-auto md:mx-0"
              >
                Créez et participez à des sondages sans inscription ni collecte
                de données personnelles.
              </motion.p>

              {/* CTA — boutons pleine largeur sur mobile, bien espacés pour le pouce */}
              <motion.div
                variants={fadeUp}
                transition={defaultTransition}
                className="flex flex-col gap-2.5 sm:flex-row sm:gap-3 sm:justify-center md:justify-start"
              >
                <Link href="/sondages" className="block">
                  <Button
                    size="lg"
                    className="w-full sm:w-auto h-12 sm:h-11 text-[0.938rem] sm:text-base px-6 shadow-md"
                  >
                    Voir les sondages
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
                <a href="#comment-ca-marche" className="block">
                  <Button
                    variant="outline"
                    size="lg"
                    className="w-full sm:w-auto h-12 sm:h-11 text-[0.938rem] sm:text-base px-6"
                  >
                    Comment ça marche
                    <ChevronDown className="w-4 h-4 ml-2" />
                  </Button>
                </a>
              </motion.div>

              {/* Trust indicators — ligne compacte sur mobile */}
              <motion.div
                variants={fadeUp}
                transition={defaultTransition}
                className="flex justify-center md:justify-start gap-2 sm:gap-3"
              >
                {trustIndicators.map((item) => (
                  <Badge
                    key={item.label}
                    variant="outline"
                    className="px-2 py-1 sm:px-3 sm:py-1.5 text-[0.688rem] sm:text-sm gap-1 sm:gap-1.5 cursor-default transition-all duration-200 hover:scale-105 hover:shadow-md"
                  >
                    <item.icon className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-primary" />
                    {item.label}
                  </Badge>
                ))}
              </motion.div>
            </div>

            {/* Mockup sondage — version compacte mobile, complète desktop */}
            <motion.div
              variants={fadeUp}
              transition={{ ...defaultTransition, delay: 0.15 }}
              className="flex justify-center px-2 sm:px-0"
            >
              <div className="w-full max-w-[280px] sm:max-w-sm bg-white rounded-xl sm:rounded-2xl shadow-md sm:shadow-xl border p-3.5 sm:p-6 space-y-2.5 sm:space-y-4">
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-primary" />
                  <span className="text-[0.625rem] sm:text-xs text-muted-foreground font-medium">
                    Sondage en cours
                  </span>
                </div>
                <h3 className="font-semibold text-gray-900 text-[0.8125rem] sm:text-base leading-snug">
                  Préférez-vous le télétravail ?
                </h3>
                <div className="space-y-1.5 sm:space-y-3">
                  <div className="rounded-lg border-2 border-primary bg-primary/5 px-2.5 py-2 sm:p-3 flex items-center justify-between">
                    <span className="text-[0.75rem] sm:text-sm font-medium">
                      Oui, totalement
                    </span>
                    <span className="text-[0.625rem] sm:text-xs font-bold text-primary ml-2">
                      68%
                    </span>
                  </div>
                  <div className="rounded-lg border px-2.5 py-2 sm:p-3 flex items-center justify-between">
                    <span className="text-[0.75rem] sm:text-sm font-medium text-muted-foreground">
                      Non, je préfère le bureau
                    </span>
                    <span className="text-[0.625rem] sm:text-xs font-bold text-muted-foreground ml-2">
                      32%
                    </span>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="h-1.5 sm:h-2 rounded-full bg-gray-100 overflow-hidden">
                    <motion.div
                      className="h-full rounded-full bg-primary"
                      initial={{ width: 0 }}
                      animate={heroInView ? { width: '68%' } : { width: 0 }}
                      transition={{ duration: 1, delay: 0.6, ease: 'easeOut' }}
                    />
                  </div>
                  <p className="text-[0.563rem] sm:text-xs text-muted-foreground text-right">
                    47 réponses
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ===================== Section 2: Stats ===================== */}
      <section className="border-y bg-primary/5">
        <div className="container mx-auto px-5 sm:px-6 py-6 sm:py-10 md:py-14">
          <div className="flex justify-around sm:grid sm:grid-cols-3 sm:gap-8 max-w-3xl mx-auto text-center">
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className={`space-y-0.5 sm:space-y-1 ${
                  i > 0 ? 'border-l border-border/50 pl-4 sm:border-0 sm:pl-0' : ''
                }`}
              >
                <p className="text-xl sm:text-2xl md:text-3xl font-bold text-primary">
                  <AnimatedCounter value={stat.value} />
                  {stat.suffix}
                </p>
                <p className="text-[0.688rem] sm:text-sm text-muted-foreground">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== Section 3: Comment ça marche ===================== */}
      <section
        id="comment-ca-marche"
        className="container mx-auto px-5 sm:px-6 py-10 sm:py-16 md:py-24"
      >
        <motion.div
          ref={stepsRef}
          initial="hidden"
          animate={stepsInView ? 'visible' : 'hidden'}
          variants={staggerContainerSlow}
          className="max-w-4xl mx-auto"
        >
          <motion.h2
            variants={fadeUp}
            transition={defaultTransition}
            className="text-xl sm:text-2xl md:text-3xl font-bold text-center text-gray-900 mb-6 sm:mb-10 md:mb-12"
          >
            Comment ça marche ?
          </motion.h2>

          {/* Mobile: liste compacte horizontale avec icône + texte */}
          {/* Desktop: grille de cards */}
          <div className="hidden md:grid md:grid-cols-3 gap-6">
            {steps.map((step) => (
              <motion.div
                key={step.num}
                variants={fadeUp}
                transition={defaultTransition}
              >
                <Card className="relative h-full hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
                  <div className="absolute -top-3 -left-3 w-7 h-7 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center shadow-md">
                    {step.num}
                  </div>
                  <CardHeader className="pb-2">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                      <step.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="font-semibold text-gray-900">{step.title}</h3>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{step.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Mobile: étapes en ligne compacte avec connecteur */}
          <div className="flex flex-col gap-0 md:hidden">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                variants={fadeUp}
                transition={defaultTransition}
                className="flex gap-3.5 items-start"
              >
                {/* Ligne verticale + numéro */}
                <div className="flex flex-col items-center">
                  <div className="w-9 h-9 rounded-full bg-primary text-white text-sm font-bold flex items-center justify-center shrink-0 shadow-sm">
                    {step.num}
                  </div>
                  {i < steps.length - 1 && (
                    <div className="w-0.5 flex-1 min-h-[24px] bg-primary/20 my-1" />
                  )}
                </div>
                {/* Contenu */}
                <div className={`pt-1.5 ${i < steps.length - 1 ? 'pb-5' : 'pb-0'}`}>
                  <div className="flex items-center gap-2 mb-0.5">
                    <step.icon className="w-4 h-4 text-primary shrink-0" />
                    <h3 className="font-semibold text-gray-900 text-[0.875rem]">
                      {step.title}
                    </h3>
                  </div>
                  <p className="text-[0.8125rem] text-muted-foreground leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ===================== Section 4: Pourquoi Opino ===================== */}
      <section className="py-10 sm:py-16 md:py-24">
        <div className="container mx-auto px-5 sm:px-6">
          <motion.div
            ref={featuresRef}
            initial="hidden"
            animate={featuresInView ? 'visible' : 'hidden'}
            variants={staggerContainerSlow}
            className="max-w-4xl mx-auto"
          >
            <motion.h2
              variants={fadeUp}
              transition={defaultTransition}
              className="text-xl sm:text-2xl md:text-3xl font-bold text-center text-gray-900 mb-6 sm:mb-10 md:mb-12"
            >
              Pourquoi Opino ?
            </motion.h2>

            <div className="grid grid-cols-2 gap-3 sm:gap-4 md:gap-6">
              {features.map((feature) => (
                <motion.div
                  key={feature.title}
                  variants={fadeUp}
                  transition={defaultTransition}
                  className="group bg-white rounded-xl sm:rounded-2xl border p-4 sm:p-6 text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5"
                >
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-2.5 sm:mb-4 group-hover:bg-primary/15 transition-colors">
                    <feature.icon className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-gray-900 text-[0.8125rem] sm:text-base mb-1 sm:mb-1.5">
                    {feature.title}
                  </h3>
                  <p className="text-[0.75rem] sm:text-sm text-muted-foreground leading-relaxed">
                    {feature.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===================== Section 5: CTA final ===================== */}
      <section className="container mx-auto px-5 sm:px-6 py-10 sm:py-16 md:py-24">
        <motion.div
          ref={ctaRef}
          initial="hidden"
          animate={ctaInView ? 'visible' : 'hidden'}
          variants={staggerContainer}
          className="max-w-2xl mx-auto bg-gradient-to-br from-primary to-green-700 rounded-2xl px-5 py-8 sm:p-8 md:p-12 text-center"
        >
          <motion.h2
            variants={fadeUp}
            transition={defaultTransition}
            className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-2.5 sm:mb-4"
          >
            Prêt à donner votre avis ?
          </motion.h2>

          <motion.p
            variants={fadeUp}
            transition={defaultTransition}
            className="text-[0.875rem] sm:text-base text-white/80 mb-6 sm:mb-8 max-w-md mx-auto leading-relaxed"
          >
            Rejoignez des centaines de participants et partagez votre opinion en
            toute confidentialité.
          </motion.p>

          <motion.div variants={fadeUp} transition={defaultTransition}>
            <Link href="/sondages" className="block sm:inline-block">
              <Button
                size="lg"
                className="w-full sm:w-auto bg-white text-primary hover:bg-white/90 h-12 sm:h-11 text-[0.938rem] sm:text-base px-8 shadow-lg"
              >
                Découvrir les sondages
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </motion.div>

          <motion.div
            variants={fadeUp}
            transition={defaultTransition}
            className="flex items-center justify-center gap-1.5 sm:gap-2 mt-4 sm:mt-6 text-[0.75rem] sm:text-sm text-white/70"
          >
            <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-green-300 rounded-full" />
            <span>Conforme RGPD · Aucune donnée personnelle</span>
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
}
