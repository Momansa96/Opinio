'use client';

import { useEffect, useState, useCallback } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { surveysAPI } from '@/lib/api';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { AnimatedCounter } from '@/components/ui/animated-counter';
import { CircularGauge } from '@/components/ui/circular-gauge';
import { ProgressBar } from '@/components/ui/progress-bar';
import { DonutChart } from '@/components/ui/donut-chart';
import { ShareModal } from '@/components/ui/share-modal';
import { toast } from 'sonner';
import {
  ArrowLeft,
  Users,
  Share2,
  Download,
  Eye,
  TrendingUp,
  Clock,
  BarChart3,
  LogOut,
  LayoutDashboard
} from 'lucide-react';

const COLORS = ['#16a34a', '#22c55e', '#4ade80', '#86efac', '#a3e635', '#84cc16'];

interface Result {
  questionId: string;
  questionText: string;
  questionType: string;
  totalResponses: number;
  results: Record<string, number>;
}

interface ChartData {
  name: string;
  votes: number;
  percentage: number;
}

export default function AdminSurveyResultsPage() {
  const params = useParams();
  const router = useRouter();
  const [results, setResults] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [shareModalOpen, setShareModalOpen] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/admin/login');
      return;
    }
    loadResults();
  }, [params.id, router]);

  const loadResults = async () => {
    try {
      const response = await surveysAPI.getResults(params.id as string);
      setResults(response.data);
    } catch (error) {
      console.error('Error loading results:', error);
    } finally {
      setLoading(false);
    }
  };

  const exportCSV = () => {
    if (!results) return;

    const csv: string[] = [];
    csv.push(`Sondage: ${results.survey.title}`);
    csv.push(`Total de réponses: ${results.totalResponses}\n`);

    results.results.forEach((result: Result) => {
      csv.push(`\n${result.questionText}`);
      csv.push('Réponse,Nombre,Pourcentage');
      const total = result.totalResponses;
      Object.entries(result.results).forEach(([key, value]) => {
        const percentage = total > 0 ? Math.round((value / total) * 100) : 0;
        csv.push(`"${key}",${value},${percentage}%`);
      });
    });

    const blob = new Blob([csv.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `resultats-${results.survey.title.replace(/\s+/g, '-').toLowerCase()}-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    router.push('/admin/login');
  };

  // Generate insights from results
  const generateInsights = useCallback(() => {
    if (!results?.results) return [];

    const insights: { icon: string; text: string }[] = [];

    results.results.forEach((result: Result) => {
      const sortedResults = Object.entries(result.results)
        .sort(([, a], [, b]) => b - a);

      if (sortedResults.length === 0) return;

      const [topOption, topVotes] = sortedResults[0];
      const percentage = result.totalResponses > 0
        ? Math.round((topVotes / result.totalResponses) * 100)
        : 0;

      if (result.questionType === 'yes_no') {
        const yesVotes = result.results['Oui'] || 0;
        const yesPercentage = result.totalResponses > 0
          ? Math.round((yesVotes / result.totalResponses) * 100)
          : 0;
        if (yesPercentage >= 50) {
          insights.push({ icon: '✓', text: `${yesPercentage}% ont répondu Oui` });
        } else {
          insights.push({ icon: '✗', text: `${100 - yesPercentage}% ont répondu Non` });
        }
      } else if (result.questionType === 'scale') {
        let total = 0;
        let count = 0;
        Object.entries(result.results).forEach(([value, votes]) => {
          total += parseInt(value) * votes;
          count += votes;
        });
        const average = count > 0 ? (total / count).toFixed(1) : '0';
        insights.push({ icon: '⭐', text: `Moyenne de ${average}/5` });
      } else {
        insights.push({ icon: '🏆', text: `"${topOption}" en tête avec ${percentage}%` });
      }
    });

    return insights.slice(0, 4);
  }, [results]);

  // Determine visualization based on question type
  const getQuestionVisualization = (result: Result, index: number) => {
    const chartData: ChartData[] = Object.entries(result.results)
      .map(([name, value]) => ({
        name,
        votes: value,
        percentage: result.totalResponses > 0
          ? Math.round((value / result.totalResponses) * 100)
          : 0
      }))
      .sort((a, b) => b.votes - a.votes);

    // Yes/No questions - Donut chart
    if (result.questionType === 'yes_no') {
      const yesVotes = result.results['Oui'] || 0;
      const yesPercentage = result.totalResponses > 0
        ? Math.round((yesVotes / result.totalResponses) * 100)
        : 0;

      return (
        <div className="flex flex-col items-center py-4">
          <DonutChart yesPercentage={yesPercentage} />
        </div>
      );
    }

    // Scale questions (1-5) - Circular gauge
    if (result.questionType === 'scale') {
      let total = 0;
      let count = 0;
      Object.entries(result.results).forEach(([value, votes]) => {
        total += parseInt(value) * votes;
        count += votes;
      });
      const average = count > 0 ? total / count : 0;

      return (
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 py-4">
          <CircularGauge
            value={average}
            max={5}
            size={140}
            label={`${count} réponse${count > 1 ? 's' : ''}`}
          />

          {/* Distribution */}
          <div className="flex-1 max-w-xs space-y-2">
            {[5, 4, 3, 2, 1].map((value) => {
              const votes = result.results[value.toString()] || 0;
              const pct = result.totalResponses > 0
                ? Math.round((votes / result.totalResponses) * 100)
                : 0;
              return (
                <div key={value} className="flex items-center gap-2 text-sm">
                  <span className="w-4 text-gray-600">{value}</span>
                  <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-primary rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ delay: index * 0.2 + 0.5, duration: 0.5 }}
                    />
                  </div>
                  <span className="w-10 text-right text-gray-500">{pct}%</span>
                </div>
              );
            })}
          </div>
        </div>
      );
    }

    // Multiple choice / Single choice - Progress bars with winner highlight
    return (
      <div className="space-y-2">
        {chartData.map((item, idx) => (
          <ProgressBar
            key={item.name}
            label={item.name}
            percentage={item.percentage}
            votes={item.votes}
            isWinner={idx === 0 && item.votes > 0}
            color={COLORS[idx % COLORS.length]}
            delay={index * 0.15 + idx * 0.1}
          />
        ))}
      </div>
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-green-50/50 to-white flex items-center justify-center">
        <div className="text-center space-y-4">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            className="w-12 h-12 border-3 border-primary border-t-transparent rounded-full mx-auto"
          />
          <p className="text-gray-600 font-medium">Chargement des résultats...</p>
        </div>
      </div>
    );
  }

  if (!results) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-green-50/50 to-white flex items-center justify-center p-4">
        <Card className="max-w-md w-full">
          <CardContent className="p-8 text-center space-y-4">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto">
              <span className="text-3xl">😕</span>
            </div>
            <h2 className="text-xl font-bold text-gray-900">Sondage introuvable</h2>
            <p className="text-gray-600">Ce sondage n'existe pas ou a été supprimé.</p>
            <Button onClick={() => router.push('/admin/dashboard')} variant="outline">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Retour au dashboard
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const insights = generateInsights();
  const publicResultsUrl = typeof window !== 'undefined'
    ? `${window.location.origin}/s/${params.id}/results`
    : '';
  const surveyUrl = typeof window !== 'undefined'
    ? `${window.location.origin}/s/${params.id}`
    : '';

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50/50 to-white">
      {/* Admin Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-40">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/admin/dashboard" className="font-bold text-xl text-primary">
                Opino
              </Link>
              <Badge variant="secondary" className="hidden sm:inline-flex">
                Admin
              </Badge>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => router.push('/admin/dashboard')}
              >
                <LayoutDashboard className="w-4 h-4 mr-2" />
                <span className="hidden sm:inline">Dashboard</span>
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleLogout}
              >
                <LogOut className="w-4 h-4 mr-2" />
                <span className="hidden sm:inline">Déconnexion</span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6 md:py-10">
        <div className="max-w-4xl mx-auto space-y-6">

          {/* Hero Stats Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Card className="overflow-hidden">
              <div className="bg-gradient-to-r from-primary to-green-500 p-6 text-white">
                <div className="flex flex-col gap-4">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                    <div className="space-y-2">
                      {results.survey.category && (
                        <Badge variant="secondary" className="bg-white/20 text-white border-0">
                          {results.survey.category}
                        </Badge>
                      )}
                      <h1 className="text-2xl md:text-3xl font-bold">
                        {results.survey.title}
                      </h1>
                      {results.survey.description && (
                        <p className="text-white/80 text-sm md:text-base">
                          {results.survey.description}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Admin Actions */}
                  <div className="flex flex-wrap gap-2 pt-2 border-t border-white/20">
                    <Button
                      onClick={() => setShareModalOpen(true)}
                      variant="secondary"
                      size="sm"
                      className="bg-white/20 hover:bg-white/30 text-white border-0"
                    >
                      <Share2 className="w-4 h-4 mr-2" />
                      Partager
                    </Button>
                    <Button
                      onClick={exportCSV}
                      variant="secondary"
                      size="sm"
                      className="bg-white/20 hover:bg-white/30 text-white border-0"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Export CSV
                    </Button>
                    <Button
                      onClick={() => window.open(`/s/${params.id}/results`, '_blank')}
                      variant="secondary"
                      size="sm"
                      className="bg-white/20 hover:bg-white/30 text-white border-0"
                    >
                      <Eye className="w-4 h-4 mr-2" />
                      Vue publique
                    </Button>
                  </div>
                </div>
              </div>

              <CardContent className="p-6">
                <div className="flex flex-wrap items-center justify-center gap-6 md:gap-12">
                  {/* Total participants */}
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-2 mb-1">
                      <Users className="w-5 h-5 text-primary" />
                      <span className="text-4xl md:text-5xl font-bold text-gray-900">
                        <AnimatedCounter value={results.totalResponses} />
                      </span>
                    </div>
                    <p className="text-sm text-gray-500">
                      participant{results.totalResponses > 1 ? 's' : ''}
                    </p>
                  </div>

                  {/* Divider */}
                  <div className="hidden md:block w-px h-12 bg-gray-200" />

                  {/* Questions count */}
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-2 mb-1">
                      <BarChart3 className="w-5 h-5 text-green-600" />
                      <span className="text-4xl md:text-5xl font-bold text-gray-900">
                        {results.results.length}
                      </span>
                    </div>
                    <p className="text-sm text-gray-500">
                      question{results.results.length > 1 ? 's' : ''}
                    </p>
                  </div>

                  {/* Divider */}
                  <div className="hidden md:block w-px h-12 bg-gray-200" />

                  {/* Status indicator */}
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-2 mb-1">
                      <span className="relative flex h-3 w-3">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                      </span>
                      <span className="text-lg font-semibold text-green-600">Actif</span>
                    </div>
                    <p className="text-sm text-gray-500">
                      Sondage en cours
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Quick Links for Admin */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="grid grid-cols-2 gap-3"
          >
            <Card
              className="cursor-pointer hover:border-primary/50 transition-colors"
              onClick={() => {
                navigator.clipboard.writeText(surveyUrl);
                toast.success('Lien du sondage copié !');
              }}
            >
              <CardContent className="p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                  <Share2 className="w-5 h-5 text-blue-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-900 text-sm">Lien du sondage</p>
                  <p className="text-xs text-gray-500 truncate">{surveyUrl}</p>
                </div>
              </CardContent>
            </Card>
            <Card
              className="cursor-pointer hover:border-primary/50 transition-colors"
              onClick={() => {
                navigator.clipboard.writeText(publicResultsUrl);
                toast.success('Lien des résultats copié !');
              }}
            >
              <CardContent className="p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
                  <BarChart3 className="w-5 h-5 text-purple-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-900 text-sm">Lien des résultats</p>
                  <p className="text-xs text-gray-500 truncate">{publicResultsUrl}</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Insights Section */}
          {insights.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <Card className="border-2 border-dashed border-primary/30 bg-primary/5">
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <TrendingUp className="w-4 h-4 text-primary" />
                    <h3 className="font-semibold text-gray-900">
                      Résumé des tendances
                    </h3>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-2">
                    {insights.map((insight, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 + idx * 0.1 }}
                        className="flex items-center gap-2 bg-white rounded-lg px-3 py-2"
                      >
                        <span className="text-lg">{insight.icon}</span>
                        <span className="text-sm text-gray-700">{insight.text}</span>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {/* Questions Results */}
          <div className="space-y-4">
            {results.results.map((result: Result, index: number) => (
              <motion.div
                key={result.questionId}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.15, duration: 0.5 }}
              >
                <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                  <CardContent className="p-0">
                    {/* Question header */}
                    <div className="bg-gray-50 px-4 py-3 border-b">
                      <div className="flex items-start gap-3">
                        <span className="flex-shrink-0 w-7 h-7 rounded-full bg-primary text-white flex items-center justify-center text-sm font-bold">
                          {index + 1}
                        </span>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-gray-900">
                            {result.questionText}
                          </h3>
                          <div className="flex items-center gap-2 mt-0.5">
                            <p className="text-xs text-gray-500">
                              {result.totalResponses} réponse{result.totalResponses > 1 ? 's' : ''}
                            </p>
                            <Badge variant="outline" className="text-xs">
                              {result.questionType === 'single_choice' && 'Choix unique'}
                              {result.questionType === 'multiple_choice' && 'Choix multiple'}
                              {result.questionType === 'yes_no' && 'Oui/Non'}
                              {result.questionType === 'scale' && 'Échelle'}
                            </Badge>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Question visualization */}
                    <div className="p-4">
                      {result.totalResponses > 0 ? (
                        getQuestionVisualization(result, index)
                      ) : (
                        <div className="text-center py-8 text-gray-500">
                          <Clock className="w-8 h-8 mx-auto mb-2 opacity-50" />
                          <p>En attente de réponses</p>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Admin Footer Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.5 }}
            className="flex flex-col sm:flex-row justify-center gap-3 py-6"
          >
            <Button
              onClick={() => router.push('/admin/dashboard')}
              variant="outline"
              size="lg"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Retour au dashboard
            </Button>
            <Button
              onClick={exportCSV}
              size="lg"
            >
              <Download className="w-4 h-4 mr-2" />
              Exporter les résultats
            </Button>
          </motion.div>

        </div>
      </main>

      {/* Share Modal */}
      <ShareModal
        isOpen={shareModalOpen}
        onClose={() => setShareModalOpen(false)}
        url={publicResultsUrl}
        title={`Résultats : ${results?.survey?.title || 'Sondage'}`}
      />
    </div>
  );
}
