'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { surveysAPI } from '@/lib/api';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Clock, Users, ArrowRight } from 'lucide-react';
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

  const getTimeAgo = (date: string) => {
    const now = new Date();
    const created = new Date(date);
    const diffInHours = Math.floor((now.getTime() - created.getTime()) / (1000 * 60 * 60));

    if (diffInHours < 1) return 'À l\'instant';
    if (diffInHours < 24) return `Il y a ${diffInHours}h`;
    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) return `Il y a ${diffInDays}j`;
    return new Date(date).toLocaleDateString('fr-FR');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-secondary/30 to-background">
        <div className="container mx-auto px-4 py-12">
          <div className="text-center space-y-4">
            <div className="relative w-32 h-32 mx-auto">
              <Image
                src="/opino.png"
                alt="Opino Logo"
                fill
                className="object-contain animate-pulse"
              />
            </div>
            <p className="text-muted-foreground">Chargement des sondages...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-secondary/30 to-background">
      {/* Header */}
      <header className="border-b bg-background/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => router.push('/')}
              className="flex items-center gap-2 hover:opacity-80 transition"
            >
              <div className="relative w-10 h-10">
                <Image
                  src="/opino.png"
                  alt="Opino"
                  fill
                  className="object-contain"
                />
              </div>
              <span className="font-bold text-xl text-foreground">Opino</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 md:py-12">
        <div className="max-w-5xl mx-auto space-y-8">
          {/* Title */}
          <div className="space-y-4 text-center md:text-left">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground">
              Sondages disponibles
            </h1>
            <p className="text-lg text-muted-foreground">
              Participez aux sondages en cours et découvrez les opinions en temps réel
            </p>
          </div>

          {/* Surveys Grid */}
          {surveys.length === 0 ? (
            <Card className="border-dashed">
              <CardContent className="py-12 text-center space-y-4">
                <div className="text-6xl mb-4">📊</div>
                <h3 className="text-xl font-semibold text-foreground">
                  Aucun sondage disponible pour le moment
                </h3>
                <p className="text-muted-foreground">
                  Revenez plus tard pour découvrir de nouveaux sondages
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
              {surveys.map((survey, index) => (
                <Card
                  key={survey.id}
                  className="group hover:shadow-lg transition-all duration-300 cursor-pointer border-2 hover:border-primary/50 animate-in fade-in slide-in-from-bottom-4"
                  style={{ animationDelay: `${index * 100}ms` }}
                  onClick={() => router.push(`/s/${survey.id}`)}
                >
                  <CardHeader>
                    <div className="flex items-start justify-between gap-4 mb-2">
                      {survey.category && (
                        <Badge variant="secondary" className="text-xs">
                          {survey.category}
                        </Badge>
                      )}
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Clock className="w-3 h-3" />
                        {getTimeAgo(survey.createdAt)}
                      </div>
                    </div>
                    <CardTitle className="text-2xl group-hover:text-primary transition-colors">
                      {survey.title}
                    </CardTitle>
                    {survey.description && (
                      <CardDescription className="line-clamp-2">
                        {survey.description}
                      </CardDescription>
                    )}
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Users className="w-4 h-4" />
                        <span>
                          {survey._count.responses} réponse{survey._count.responses > 1 ? 's' : ''}
                        </span>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
                      >
                        Participer
                        <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
