'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { surveysAPI } from '@/lib/api';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Users, ArrowRight, TrendingUp, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Survey {
  id: string;
  title: string;
  description: string;
  category: string;
  createdAt: string;
  _count: {
    responses: number;
  };
}

export default function SondagesPage() {
  const router = useRouter();
  const [surveys, setSurveys] = useState<Survey[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState<string>('all');

  useEffect(() => {
    loadSurveys();
  }, []);

  const loadSurveys = async () => {
    try {
      const response = await surveysAPI.getAllPublic();
      setSurveys(response.data);
    } catch (error) {
      console.error('Error loading surveys:', error);
    } finally {
      setLoading(false);
    }
  };

  // Extraire les catégories uniques
  const categories = ['all', ...new Set(surveys.map(s => s.category).filter(Boolean))];

  // Filtrer les sondages
  const filteredSurveys = activeFilter === 'all'
    ? surveys
    : surveys.filter(s => s.category === activeFilter);

  // Sondage tendance (le plus de réponses)
  const trendingSurvey = surveys.length > 0
    ? surveys.reduce((prev, curr) => prev._count.responses > curr._count.responses ? prev : curr)
    : null;

  // Autres sondages (sans le tendance)
  const otherSurveys = filteredSurveys.filter(s => s.id !== trendingSurvey?.id);

  // Stats
  const totalResponses = surveys.reduce((acc, s) => acc + s._count.responses, 0);

  // Barre de progression
  const maxResponses = Math.max(...surveys.map(s => s._count.responses), 1);
  const getProgressWidth = (count: number) => Math.max((count / maxResponses) * 100, 5);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-green-50/50 to-white flex items-center justify-center">
        <div className="text-center space-y-3">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-sm text-gray-500">Chargement...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50/50 to-white">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <Link href="/" className="font-bold text-xl text-primary">
              Opino
            </Link>
            <Link href="/">
              <Button variant="ghost" size="sm">
                <Home className="w-4 h-4 mr-2" />
                Accueil
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6 md:py-10">
        <div className="max-w-4xl mx-auto space-y-6">

          {/* Hero */}
          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
              Explorez les sondages
            </h1>
            <p className="text-sm text-gray-500">
              {surveys.length} sondage{surveys.length > 1 ? 's' : ''} actif{surveys.length > 1 ? 's' : ''} · {totalResponses} participant{totalResponses > 1 ? 's' : ''}
            </p>
          </div>

          {/* Filtres */}
          {categories.length > 2 && (
            <div className="flex flex-wrap gap-2">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  className={`px-3 py-1.5 text-sm rounded-full transition-colors ${
                    activeFilter === cat
                      ? 'bg-primary text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {cat === 'all' ? 'Tous' : cat}
                </button>
              ))}
            </div>
          )}

          {/* État vide */}
          {surveys.length === 0 ? (
            <Card className="border-dashed border-2">
              <CardContent className="py-12 text-center space-y-3">
                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto">
                  <Users className="w-6 h-6 text-gray-400" />
                </div>
                <p className="text-gray-600 font-medium">Aucun sondage disponible</p>
                <p className="text-sm text-gray-500">Revenez bientôt !</p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-6">

              {/* Sondage Tendance */}
              {trendingSurvey && activeFilter === 'all' && (
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm font-medium text-orange-600">
                    <TrendingUp className="w-4 h-4" />
                    <span>Tendance</span>
                  </div>
                  <Card
                    className="border-2 border-orange-200 bg-orange-50/30 hover:border-orange-300 transition-colors cursor-pointer"
                    onClick={() => router.push(`/s/${trendingSurvey.id}`)}
                  >
                    <CardContent className="p-4 sm:p-6">
                      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                        <div className="flex-1 space-y-2">
                          {trendingSurvey.category && (
                            <Badge variant="secondary" className="text-xs">
                              {trendingSurvey.category}
                            </Badge>
                          )}
                          <h3 className="text-lg sm:text-xl font-semibold text-gray-900">
                            {trendingSurvey.title}
                          </h3>
                          {trendingSurvey.description && (
                            <p className="text-sm text-gray-600 line-clamp-2">
                              {trendingSurvey.description}
                            </p>
                          )}
                          <div className="flex items-center gap-3 pt-1">
                            <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-orange-500 rounded-full transition-all"
                                style={{ width: `${getProgressWidth(trendingSurvey._count.responses)}%` }}
                              />
                            </div>
                            <span className="text-sm font-medium text-gray-700 whitespace-nowrap">
                              {trendingSurvey._count.responses} réponses
                            </span>
                          </div>
                        </div>
                        <Button className="w-full sm:w-auto shrink-0">
                          Participer
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}

              {/* Autres sondages */}
              {otherSurveys.length > 0 && (
                <div className="space-y-3">
                  {activeFilter === 'all' && trendingSurvey && (
                    <p className="text-sm font-medium text-gray-500">Autres sondages</p>
                  )}
                  <div className="grid gap-3">
                    {otherSurveys.map((survey) => (
                      <Card
                        key={survey.id}
                        className="hover:border-primary/50 transition-colors cursor-pointer"
                        onClick={() => router.push(`/s/${survey.id}`)}
                      >
                        <CardContent className="p-4">
                          <div className="flex items-center gap-4">
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-1">
                                {survey.category && (
                                  <Badge variant="outline" className="text-xs shrink-0">
                                    {survey.category}
                                  </Badge>
                                )}
                                <h3 className="font-medium text-gray-900 truncate">
                                  {survey.title}
                                </h3>
                              </div>
                              <div className="flex items-center gap-3">
                                <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden max-w-[120px]">
                                  <div
                                    className="h-full bg-primary rounded-full"
                                    style={{ width: `${getProgressWidth(survey._count.responses)}%` }}
                                  />
                                </div>
                                <span className="text-xs text-gray-500">
                                  {survey._count.responses} réponse{survey._count.responses > 1 ? 's' : ''}
                                </span>
                              </div>
                            </div>
                            <ArrowRight className="w-4 h-4 text-gray-400 shrink-0" />
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}