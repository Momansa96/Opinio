import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Shield, Lock, Eye, Database, UserX, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

export default function PolitiqueConfidentialitePage() {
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
              <Shield className="w-16 h-16 text-primary" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              Politique de Confidentialité
            </h1>
            <p className="text-gray-600">
              Transparence totale sur vos données - Conformité RGPD
            </p>
          </div>

          {/* Banner anonymat */}
          <Card className="border-2 border-primary bg-primary/10 mb-6">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <UserX className="w-12 h-12 text-primary flex-shrink-0" />
                <div>
                  <h2 className="text-xl font-bold text-primary mb-2">
                    🎯 Opino : 100% Anonyme par Design
                  </h2>
                  <p className="text-gray-700">
                    Nous ne collectons <strong>AUCUNE donnée personnelle</strong> permettant de vous identifier.
                    Pas de nom, pas d'email, pas d'adresse IP en clair, pas de tracking.
                    Votre vie privée est notre priorité absolue.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Content */}
        <div className="space-y-6">
          {/* Introduction */}
          <Card className="border-2 hover:border-primary/30 transition-all">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Eye className="w-5 h-5 text-primary" />
                1. Introduction et engagement
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-gray-700">
              <p>
                La présente Politique de Confidentialité décrit comment Opino collecte, utilise et protège les données dans le cadre de l'utilisation de sa plateforme de sondages anonymes.
              </p>
              <p className="font-semibold text-lg">
                Notre engagement : Respect absolu de votre anonymat
              </p>
              <p>
                Opino a été conçu dès l'origine avec le principe de <strong>Privacy by Design</strong>.
                Cela signifie que la protection de votre vie privée n'est pas une option, mais le cœur même de notre architecture technique.
              </p>
              <div className="bg-primary/5 rounded-lg p-4 border-l-4 border-primary">
                <p className="font-semibold">Conformité RGPD</p>
                <p className="text-sm">
                  Cette politique est conforme au Règlement Général sur la Protection des Données (RGPD - UE 2016/679)
                  et à la loi Informatique et Libertés du 6 janvier 1978 modifiée.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Responsable du traitement */}
          <Card className="border-2 hover:border-primary/30 transition-all">
            <CardHeader>
              <CardTitle>2. Responsable du traitement des données</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-gray-700">
              <p>
                <strong>Identité :</strong> [NOM DE VOTRE SOCIÉTÉ] <br />
                <strong>Adresse :</strong> [ADRESSE COMPLÈTE] <br />
                <strong>Email :</strong> <a href="mailto:rgpd@opino.com" className="text-primary hover:underline">rgpd@opino.com</a> <br />
                <strong>DPO (si applicable) :</strong> [À COMPLÉTER ou "Non applicable"]
              </p>
            </CardContent>
          </Card>

          {/* Données collectées */}
          <Card className="border-2 border-primary/20 bg-gradient-to-br from-white to-primary/5">
            <CardHeader>
              <CardTitle className="text-primary flex items-center gap-2">
                <Database className="w-5 h-5" />
                3. Données collectées : transparence totale
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-gray-700">
              <div className="bg-white rounded-lg p-4 border-2 border-green-200">
                <h3 className="font-bold text-lg mb-3 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600" />
                  A. Pour les UTILISATEURS (participants aux sondages)
                </h3>

                <div className="space-y-3">
                  <div>
                    <p className="font-semibold text-red-600">✗ Données personnelles : AUCUNE</p>
                    <p className="text-sm">
                      Nous ne collectons ni nom, ni prénom, ni email, ni numéro de téléphone, ni adresse postale.
                    </p>
                  </div>

                  <div>
                    <p className="font-semibold text-green-600">✓ Empreinte numérique (fingerprint) - HASHÉE</p>
                    <p className="text-sm mb-2">
                      <strong>Finalité :</strong> Empêcher les votes multiples (anti-fraude) <br />
                      <strong>Base légale :</strong> Intérêt légitime (assurer l'intégrité des résultats) <br />
                      <strong>Durée de conservation :</strong> 90 jours après la fin du sondage
                    </p>
                    <div className="bg-gray-50 p-3 rounded">
                      <p className="font-semibold text-sm mb-1">Données techniques utilisées pour le fingerprint :</p>
                      <ul className="text-xs space-y-1 ml-4 list-disc">
                        <li>User-Agent (type et version du navigateur)</li>
                        <li>Langue du navigateur</li>
                        <li>Fuseau horaire</li>
                        <li>Résolution d'écran</li>
                        <li>Profondeur de couleur</li>
                        <li>Plugins installés (liste générique)</li>
                      </ul>
                      <p className="text-xs mt-2 font-semibold text-primary">
                        ⚠️ Ces données sont immédiatement combinées et hashées (SHA-256).
                        Le hash résultant ne permet PAS de vous identifier.
                      </p>
                    </div>
                  </div>

                  <div>
                    <p className="font-semibold text-green-600">✓ Adresse IP - HASHÉE uniquement</p>
                    <p className="text-sm mb-2">
                      <strong>Finalité :</strong> Anti-fraude (complément au fingerprint) <br />
                      <strong>Base légale :</strong> Intérêt légitime <br />
                      <strong>Traitement :</strong> Votre IP est immédiatement hashée (SHA-256) et jamais stockée en clair <br />
                      <strong>Durée de conservation :</strong> 90 jours après la fin du sondage
                    </p>
                  </div>

                  <div>
                    <p className="font-semibold text-green-600">✓ Réponses aux sondages</p>
                    <p className="text-sm">
                      <strong>Finalité :</strong> Affichage des résultats <br />
                      <strong>Base légale :</strong> Consentement (participation volontaire) <br />
                      <strong>Anonymisation :</strong> Aucune réponse n'est liée à une identité <br />
                      <strong>Durée de conservation :</strong> Tant que le sondage existe (suppression possible par l'admin)
                    </p>
                  </div>

                  <div>
                    <p className="font-semibold text-green-600">✓ Horodatage de participation</p>
                    <p className="text-sm">
                      <strong>Finalité :</strong> Statistiques temporelles (participation dans le temps) <br />
                      <strong>Base légale :</strong> Intérêt légitime <br />
                      <strong>Durée de conservation :</strong> Tant que le sondage existe
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg p-4 border-2 border-blue-200">
                <h3 className="font-bold text-lg mb-3 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-blue-600" />
                  B. Pour les ADMINISTRATEURS (créateurs de sondages)
                </h3>

                <div className="space-y-3">
                  <div>
                    <p className="font-semibold">✓ Email et mot de passe</p>
                    <p className="text-sm">
                      <strong>Finalité :</strong> Authentification et gestion du compte <br />
                      <strong>Base légale :</strong> Exécution du contrat (fourniture du service) <br />
                      <strong>Sécurité :</strong> Mot de passe hashé avec bcrypt (impossible à déchiffrer) <br />
                      <strong>Durée de conservation :</strong> Tant que le compte est actif
                    </p>
                  </div>

                  <div>
                    <p className="font-semibold">✓ Sondages créés</p>
                    <p className="text-sm">
                      <strong>Finalité :</strong> Gestion et affichage des sondages <br />
                      <strong>Base légale :</strong> Exécution du contrat <br />
                      <strong>Durée de conservation :</strong> Tant que le compte est actif (suppression possible à tout moment)
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Utilisation des données */}
          <Card className="border-2 hover:border-primary/30 transition-all">
            <CardHeader>
              <CardTitle>4. Utilisation des données</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-gray-700">
              <p className="font-semibold">Nous utilisons les données collectées uniquement pour :</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li><strong>Fonctionnement du service :</strong> Permettre la création, la participation et l'affichage des résultats de sondages</li>
                <li><strong>Anti-fraude :</strong> Empêcher les votes multiples via le système de fingerprint hashé</li>
                <li><strong>Sécurité :</strong> Protéger la plateforme contre les abus et les attaques</li>
                <li><strong>Authentification admin :</strong> Permettre aux créateurs de sondages de gérer leurs sondages</li>
              </ul>
              <div className="bg-red-50 border-l-4 border-red-500 p-4 mt-4">
                <p className="font-semibold text-red-700">❌ Nous n'utilisons JAMAIS vos données pour :</p>
                <ul className="list-disc list-inside space-y-1 ml-4 text-sm text-red-600">
                  <li>Publicité ciblée</li>
                  <li>Revente à des tiers</li>
                  <li>Profilage comportemental</li>
                  <li>Tracking cross-site</li>
                  <li>Envoi d'emails marketing (aucun email collecté côté public)</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Partage des données */}
          <Card className="border-2 hover:border-primary/30 transition-all">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lock className="w-5 h-5 text-primary" />
                5. Partage et transfert des données
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-gray-700">
              <p className="font-semibold">Principe : Aucune revente ou partage commercial</p>
              <p>
                Opino ne vend, ne loue et ne partage vos données avec aucun tiers à des fins commerciales ou marketing.
              </p>

              <div className="space-y-2">
                <p className="font-semibold">Seuls les sous-traitants techniques suivants ont accès aux données :</p>
                <ul className="list-disc list-inside space-y-2 ml-4 text-sm">
                  <li>
                    <strong>Vercel (USA) :</strong> Hébergement du frontend
                    <br />
                    <span className="text-xs text-gray-600">Conformité : Certifié Privacy Shield (Standard Contractual Clauses)</span>
                  </li>
                  <li>
                    <strong>Render (USA) :</strong> Hébergement du backend
                    <br />
                    <span className="text-xs text-gray-600">Conformité : SOC 2 Type II, GDPR-compliant</span>
                  </li>
                  <li>
                    <strong>Neon (USA) :</strong> Base de données PostgreSQL
                    <br />
                    <span className="text-xs text-gray-600">Conformité : SOC 2, GDPR-compliant, données chiffrées au repos</span>
                  </li>
                </ul>
              </div>

              <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4">
                <p className="font-semibold text-yellow-800">⚠️ Transferts hors UE</p>
                <p className="text-sm text-yellow-700">
                  Les données sont hébergées aux États-Unis. Tous nos sous-traitants sont conformes au RGPD et
                  utilisent des clauses contractuelles types (SCC) validées par la Commission Européenne pour
                  garantir un niveau de protection équivalent à celui de l'UE.
                </p>
              </div>

              <p className="font-semibold mt-4">Cas de divulgation légale :</p>
              <p className="text-sm">
                Nous pouvons être amenés à divulguer des données en réponse à une demande légale (ordonnance judiciaire,
                réquisition, obligation légale), mais uniquement les données strictement nécessaires et dans le respect du RGPD.
              </p>
            </CardContent>
          </Card>

          {/* Sécurité */}
          <Card className="border-2 hover:border-primary/30 transition-all">
            <CardHeader>
              <CardTitle>6. Sécurité des données</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-gray-700">
              <p>
                Nous mettons en œuvre des mesures de sécurité techniques et organisationnelles pour protéger vos données :
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4 text-sm">
                <li><strong>Chiffrement HTTPS :</strong> Toutes les communications sont chiffrées (TLS 1.3)</li>
                <li><strong>Hashage des données sensibles :</strong> Mots de passe (bcrypt), IP et fingerprints (SHA-256)</li>
                <li><strong>Base de données sécurisée :</strong> Chiffrement au repos, accès restreint</li>
                <li><strong>Authentification sécurisée :</strong> JWT avec expiration, pas de stockage côté serveur</li>
                <li><strong>Minimisation des données :</strong> Collecte uniquement du strict nécessaire</li>
                <li><strong>Pseudonymisation :</strong> Aucune donnée personnelle identifiante stockée</li>
                <li><strong>Sauvegardes régulières :</strong> Protection contre la perte de données</li>
              </ul>
            </CardContent>
          </Card>

          {/* Vos droits RGPD */}
          <Card className="border-2 border-primary/20 bg-primary/5">
            <CardHeader>
              <CardTitle className="text-primary">7. Vos droits RGPD</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-gray-700">
              <p className="font-semibold">
                Conformément au RGPD, vous disposez des droits suivants :
              </p>

              <div className="space-y-3">
                <div className="bg-white rounded-lg p-3">
                  <p className="font-semibold">✓ Droit d'accès (Art. 15 RGPD)</p>
                  <p className="text-sm">
                    Vous pouvez demander une copie des données que nous détenons sur vous.
                    <br />
                    <span className="text-xs text-gray-600">Note : Pour les utilisateurs publics, nous ne détenons aucune donnée personnelle identifiante.</span>
                  </p>
                </div>

                <div className="bg-white rounded-lg p-3">
                  <p className="font-semibold">✓ Droit de rectification (Art. 16 RGPD)</p>
                  <p className="text-sm">
                    Vous pouvez demander la correction de données inexactes (applicable uniquement aux comptes admin).
                  </p>
                </div>

                <div className="bg-white rounded-lg p-3">
                  <p className="font-semibold">✓ Droit à l'effacement / "droit à l'oubli" (Art. 17 RGPD)</p>
                  <p className="text-sm">
                    Vous pouvez demander la suppression de vos données (compte admin et sondages associés).
                    <br />
                    <span className="text-xs text-gray-600">Note : Les réponses anonymisées peuvent être conservées pour l'intégrité des résultats.</span>
                  </p>
                </div>

                <div className="bg-white rounded-lg p-3">
                  <p className="font-semibold">✓ Droit à la limitation du traitement (Art. 18 RGPD)</p>
                  <p className="text-sm">
                    Vous pouvez demander de limiter le traitement de vos données dans certains cas.
                  </p>
                </div>

                <div className="bg-white rounded-lg p-3">
                  <p className="font-semibold">✓ Droit à la portabilité (Art. 20 RGPD)</p>
                  <p className="text-sm">
                    Vous pouvez récupérer vos données dans un format structuré (export CSV disponible dans l'interface admin).
                  </p>
                </div>

                <div className="bg-white rounded-lg p-3">
                  <p className="font-semibold">✓ Droit d'opposition (Art. 21 RGPD)</p>
                  <p className="text-sm">
                    Vous pouvez vous opposer au traitement de vos données pour motifs légitimes.
                  </p>
                </div>

                <div className="bg-white rounded-lg p-3">
                  <p className="font-semibold">✓ Droit de retirer votre consentement</p>
                  <p className="text-sm">
                    Pour les traitements basés sur le consentement, vous pouvez le retirer à tout moment.
                  </p>
                </div>

                <div className="bg-white rounded-lg p-3">
                  <p className="font-semibold">✓ Droit d'introduire une réclamation</p>
                  <p className="text-sm">
                    Vous pouvez déposer une plainte auprès de la CNIL (Commission Nationale de l'Informatique et des Libertés) :
                    <a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline ml-1">
                      www.cnil.fr
                    </a>
                  </p>
                </div>
              </div>

              <div className="bg-primary/10 rounded-lg p-4 border-l-4 border-primary mt-4">
                <p className="font-semibold">📧 Exercer vos droits :</p>
                <p className="text-sm">
                  Pour toute demande concernant vos données personnelles, contactez-nous à : <br />
                  <a href="mailto:rgpd@opino.com" className="text-primary hover:underline font-semibold">
                    rgpd@opino.com
                  </a>
                  <br />
                  <span className="text-xs text-gray-600">Délai de réponse : 1 mois maximum (conformément au RGPD)</span>
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Cookies */}
          <Card className="border-2 hover:border-primary/30 transition-all">
            <CardHeader>
              <CardTitle>8. Cookies et technologies similaires</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-gray-700">
              <p>
                Opino utilise uniquement des <strong>cookies techniques strictement nécessaires</strong> :
              </p>
              <table className="w-full text-sm border mt-2">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="border p-2 text-left">Cookie</th>
                    <th className="border p-2 text-left">Finalité</th>
                    <th className="border p-2 text-left">Durée</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border p-2"><code>token</code></td>
                    <td className="border p-2">Authentification admin (JWT)</td>
                    <td className="border p-2">7 jours</td>
                  </tr>
                  <tr>
                    <td className="border p-2"><code>fingerprint_hash</code></td>
                    <td className="border p-2">Anti-fraude (hash du fingerprint)</td>
                    <td className="border p-2">Session</td>
                  </tr>
                </tbody>
              </table>
              <p className="text-sm mt-3">
                <strong>⚠️ Aucun cookie de tracking ou publicité.</strong> Conformément à la directive ePrivacy,
                ces cookies techniques ne nécessitent pas de consentement préalable.
              </p>
            </CardContent>
          </Card>

          {/* Conservation des données */}
          <Card className="border-2 hover:border-primary/30 transition-all">
            <CardHeader>
              <CardTitle>9. Durée de conservation des données</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-gray-700">
              <table className="w-full text-sm border">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="border p-2 text-left">Type de données</th>
                    <th className="border p-2 text-left">Durée de conservation</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border p-2">Hash de fingerprint</td>
                    <td className="border p-2">90 jours après la fin du sondage</td>
                  </tr>
                  <tr>
                    <td className="border p-2">Hash d'adresse IP</td>
                    <td className="border p-2">90 jours après la fin du sondage</td>
                  </tr>
                  <tr>
                    <td className="border p-2">Réponses anonymisées</td>
                    <td className="border p-2">Tant que le sondage existe</td>
                  </tr>
                  <tr>
                    <td className="border p-2">Compte admin (email, mot de passe hashé)</td>
                    <td className="border p-2">Tant que le compte est actif</td>
                  </tr>
                  <tr>
                    <td className="border p-2">Sondages créés</td>
                    <td className="border p-2">Tant que l'admin ne les supprime pas</td>
                  </tr>
                </tbody>
              </table>
              <p className="text-sm mt-3">
                <strong>Suppression automatique :</strong> Les sondages expirés et leurs données anti-fraude associées
                sont automatiquement supprimés après 90 jours.
              </p>
            </CardContent>
          </Card>

          {/* Modifications */}
          <Card className="border-2 hover:border-primary/30 transition-all">
            <CardHeader>
              <CardTitle>10. Modifications de la politique</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-gray-700">
              <p>
                Nous nous réservons le droit de modifier cette Politique de Confidentialité à tout moment.
                Toute modification sera publiée sur cette page avec une nouvelle date de mise à jour.
              </p>
              <p>
                En cas de modification substantielle, nous afficherons une notification sur la plateforme pendant 30 jours.
              </p>
            </CardContent>
          </Card>

          {/* Contact */}
          <Card className="border-2 border-primary/20 bg-primary/5">
            <CardHeader>
              <CardTitle className="text-primary">11. Nous contacter</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-gray-700">
              <p>
                Pour toute question concernant cette politique ou vos données personnelles :
              </p>
              <div className="bg-white rounded-lg p-4">
                <p>
                  <strong>Email RGPD :</strong> <a href="mailto:rgpd@opino.com" className="text-primary hover:underline">rgpd@opino.com</a> <br />
                  <strong>Email général :</strong> <a href="mailto:contact@opino.com" className="text-primary hover:underline">contact@opino.com</a> <br />
                  <strong>Adresse postale :</strong> [VOTRE ADRESSE COMPLÈTE]
                </p>
              </div>
              <p className="text-sm text-gray-600">
                Délai de réponse garanti : <strong>1 mois maximum</strong> (conformément à l'article 12.3 du RGPD)
              </p>
            </CardContent>
          </Card>

          {/* CNIL */}
          <Card className="border-2 hover:border-primary/30 transition-all">
            <CardHeader>
              <CardTitle>12. Autorité de contrôle</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-gray-700">
              <p>
                En cas de désaccord sur le traitement de vos données, vous pouvez introduire une réclamation auprès de la CNIL :
              </p>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="font-semibold">Commission Nationale de l'Informatique et des Libertés (CNIL)</p>
                <p className="text-sm">
                  3 Place de Fontenoy <br />
                  TSA 80715 <br />
                  75334 PARIS CEDEX 07 <br />
                  Téléphone : 01 53 73 22 22 <br />
                  Site web : <a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">www.cnil.fr</a>
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Footer */}
        <div className="mt-12 text-center">
          <div className="text-sm text-gray-600 mb-4">
            <p>Dernière mise à jour : {new Date().toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
            <p className="mt-2">Version 1.0</p>
          </div>
          <div className="flex justify-center gap-4 text-sm">
            <Link href="/mentions-legales" className="text-primary hover:underline">
              Mentions Légales
            </Link>
            <span className="text-gray-400">•</span>
            <Link href="/" className="text-primary hover:underline">
              Accueil
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
