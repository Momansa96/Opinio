import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Scale, Shield, Mail } from 'lucide-react';
import Link from 'next/link';

export default function MentionsLegalesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-50 py-8 md:py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header */}
        <div className="mb-8 animate-in fade-in slide-in-from-top duration-700">
          <Link href="/">
            <Button variant="ghost" className="mb-4">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Retour à l'accueil
            </Button>
          </Link>

          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <Scale className="w-16 h-16 text-primary" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              Mentions Légales
            </h1>
            <p className="text-gray-600">
              Informations légales conformes au RGPD
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="space-y-6">
          {/* Éditeur */}
          <Card className="border-2 hover:border-primary/30 transition-all">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-primary" />
                1. Éditeur de la plateforme
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-gray-700">
              <p>
                <strong>Nom de la société :</strong> [À COMPLÉTER] <br />
                <strong>Forme juridique :</strong> [À COMPLÉTER - ex: SAS, SARL, Auto-entrepreneur] <br />
                <strong>Capital social :</strong> [À COMPLÉTER] <br />
                <strong>SIRET :</strong> [À COMPLÉTER] <br />
                <strong>Siège social :</strong> [À COMPLÉTER - Adresse complète]
              </p>
              <p>
                <strong>Directeur de la publication :</strong> [À COMPLÉTER - Nom et Prénom] <br />
                <strong>Email de contact :</strong> <a href="mailto:contact@opino.com" className="text-primary hover:underline">contact@opino.com</a>
              </p>
            </CardContent>
          </Card>

          {/* Hébergement */}
          <Card className="border-2 hover:border-primary/30 transition-all">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Mail className="w-5 h-5 text-primary" />
                2. Hébergement
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-gray-700">
              <div>
                <p className="font-semibold mb-2">Hébergeur Frontend (Vercel) :</p>
                <p>
                  Vercel Inc. <br />
                  340 S Lemon Ave #4133 <br />
                  Walnut, CA 91789, USA <br />
                  Site web : <a href="https://vercel.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">vercel.com</a>
                </p>
              </div>

              <div>
                <p className="font-semibold mb-2">Hébergeur Backend (Render) :</p>
                <p>
                  Render Services, Inc. <br />
                  525 Brannan Street <br />
                  San Francisco, CA 94107, USA <br />
                  Site web : <a href="https://render.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">render.com</a>
                </p>
              </div>

              <div>
                <p className="font-semibold mb-2">Base de données (Neon) :</p>
                <p>
                  Neon, Inc. <br />
                  251 Kearny St, Suite 300 <br />
                  San Francisco, CA 94108, USA <br />
                  Site web : <a href="https://neon.tech" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">neon.tech</a>
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Propriété intellectuelle */}
          <Card className="border-2 hover:border-primary/30 transition-all">
            <CardHeader>
              <CardTitle>3. Propriété intellectuelle</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-gray-700">
              <p>
                L'ensemble des contenus présents sur la plateforme Opino (structure, textes, logos, graphismes, images, sons, vidéos, etc.) est protégé par le droit d'auteur, le droit des marques et/ou tout autre droit de propriété intellectuelle.
              </p>
              <p>
                Ces contenus sont la propriété exclusive de [VOTRE SOCIÉTÉ] ou de ses partenaires. Toute reproduction, représentation, modification, publication ou adaptation de tout ou partie des éléments du site, quel que soit le moyen ou le procédé utilisé, est interdite, sauf autorisation écrite préalable.
              </p>
              <p>
                <strong>Logo et marque :</strong> Le logo "Opino" et la marque associée sont des marques déposées ou en cours de dépôt.
              </p>
            </CardContent>
          </Card>

          {/* Données personnelles */}
          <Card className="border-2 border-primary/20 bg-primary/5">
            <CardHeader>
              <CardTitle className="text-primary">4. Protection des données personnelles (RGPD)</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-gray-700">
              <p className="font-semibold text-lg">
                ✅ Opino est une plateforme 100% anonyme
              </p>
              <p>
                <strong>Principe fondamental :</strong> Opino ne collecte AUCUNE donnée personnelle permettant d'identifier les utilisateurs.
              </p>

              <div className="bg-white rounded-lg p-4 space-y-2">
                <p className="font-semibold">Ce que nous NE collectons PAS :</p>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Nom, prénom, email, téléphone</li>
                  <li>Adresse IP (stockée uniquement sous forme de hash)</li>
                  <li>Localisation géographique précise</li>
                  <li>Cookies de tracking publicitaire</li>
                  <li>Toute autre donnée d'identification personnelle</li>
                </ul>
              </div>

              <div className="bg-white rounded-lg p-4 space-y-2">
                <p className="font-semibold">Système anti-fraude par empreinte numérique :</p>
                <p>
                  Pour empêcher les votes multiples, nous utilisons une <strong>empreinte numérique du navigateur (fingerprint)</strong> basée sur des données techniques non-personnelles :
                </p>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Type de navigateur et version</li>
                  <li>Système d'exploitation</li>
                  <li>Résolution d'écran</li>
                  <li>Langue du navigateur</li>
                  <li>Fuseau horaire</li>
                </ul>
                <p className="font-semibold text-primary mt-2">
                  ⚠️ Important : Cette empreinte est immédiatement <strong>hashée (SHA-256)</strong> et ne peut pas être inversée pour identifier un utilisateur.
                </p>
              </div>

              <p>
                <strong>Responsable du traitement :</strong> [VOTRE SOCIÉTÉ] <br />
                <strong>Délégué à la protection des données (DPO) :</strong> [À COMPLÉTER ou "Non applicable pour les petites structures"] <br />
                <strong>Contact RGPD :</strong> <a href="mailto:rgpd@opino.com" className="text-primary hover:underline">rgpd@opino.com</a>
              </p>

              <p>
                Pour plus d'informations, consultez notre{' '}
                <Link href="/politique-confidentialite" className="text-primary font-semibold hover:underline">
                  Politique de Confidentialité
                </Link>.
              </p>
            </CardContent>
          </Card>

          {/* Cookies */}
          <Card className="border-2 hover:border-primary/30 transition-all">
            <CardHeader>
              <CardTitle>5. Cookies et technologies similaires</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-gray-700">
              <p>
                Opino utilise uniquement des <strong>cookies techniques strictement nécessaires</strong> au fonctionnement de la plateforme :
              </p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li><strong>Cookie d'authentification admin :</strong> Stockage du token JWT pour les administrateurs (localStorage)</li>
                <li><strong>Cookie anti-fraude :</strong> Stockage temporaire du hash de fingerprint pour empêcher les votes multiples</li>
              </ul>
              <p className="font-semibold text-primary">
                ⚠️ Aucun cookie de tracking, publicité ou analytics n'est utilisé.
              </p>
              <p>
                Conformément à la directive ePrivacy, ces cookies techniques ne nécessitent pas de consentement préalable car ils sont strictement nécessaires au service.
              </p>
            </CardContent>
          </Card>

          {/* Responsabilité */}
          <Card className="border-2 hover:border-primary/30 transition-all">
            <CardHeader>
              <CardTitle>6. Limitation de responsabilité</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-gray-700">
              <p>
                Opino met en œuvre tous les moyens raisonnables pour assurer la sécurité et la disponibilité de la plateforme. Toutefois, la responsabilité d'Opino ne peut être engagée en cas de :
              </p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Interruption temporaire du service pour maintenance</li>
                <li>Dysfonctionnements techniques indépendants de notre volonté</li>
                <li>Utilisation frauduleuse par des tiers</li>
                <li>Contenus de sondages créés par les utilisateurs (l'éditeur du sondage est responsable de son contenu)</li>
              </ul>
            </CardContent>
          </Card>

          {/* Loi applicable */}
          <Card className="border-2 hover:border-primary/30 transition-all">
            <CardHeader>
              <CardTitle>7. Droit applicable et juridiction compétente</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-gray-700">
              <p>
                Les présentes mentions légales sont régies par le droit français.
              </p>
              <p>
                En cas de litige et à défaut d'accord amiable, le litige sera porté devant les tribunaux compétents de [VILLE DU SIÈGE SOCIAL], conformément aux règles de droit commun.
              </p>
            </CardContent>
          </Card>

          {/* Contact */}
          <Card className="border-2 border-primary/20 bg-primary/5">
            <CardHeader>
              <CardTitle className="text-primary">8. Nous contacter</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-gray-700">
              <p>
                Pour toute question concernant les mentions légales ou la protection de vos données :
              </p>
              <div className="bg-white rounded-lg p-4">
                <p>
                  <strong>Email général :</strong> <a href="mailto:contact@opino.com" className="text-primary hover:underline">contact@opino.com</a> <br />
                  <strong>Questions RGPD :</strong> <a href="mailto:rgpd@opino.com" className="text-primary hover:underline">rgpd@opino.com</a> <br />
                  <strong>Support technique :</strong> <a href="mailto:support@opino.com" className="text-primary hover:underline">support@opino.com</a>
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Footer */}
        <div className="mt-12 text-center text-sm text-gray-600">
          <p>Dernière mise à jour : {new Date().toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
        </div>
      </div>
    </div>
  );
}
