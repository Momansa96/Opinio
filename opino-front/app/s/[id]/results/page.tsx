'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { surveysAPI } from '@/lib/api';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Cell } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Share2, ArrowLeft, TrendingUp, Users } from 'lucide-react';

const COLORS = ['#16a34a', '#22c55e', '#4ade80', '#86efac', '#bbf7d0', '#dcfce7'];

interface Result {
  questionId: string;
  questionText: string;
  questionType: string;
  totalResponses: number;
  results: Record<string, number>;
}

export default function PublicResultsPage() {
  const params = useParams();
  const router = useRouter();
  const [results, setResults] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [chartType, setChartType] = useState<'bar' | 'radar'>('bar');

  useEffect(() => {
    loadResults();
  }, [params.id]);

  const loadResults = async () => {
    try {
      const response = await surveysAPI.getResultsPublic(params.id as string);
      setResults(response.data);
    } catch (error: any) {
      setError(error.response?.data?.message || 'Résultats non disponibles');
    } finally {
      setLoading(false);
    }
  };

  const handleShare = async () => {
    const resultsUrl = window.location.origin + `/s/${params.id}/results`;
    try {
      await navigator.clipboard.writeText(resultsUrl);
      alert('Lien des résultats copié !');
    } catch (err) {
      alert('Impossible de copier le lien');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 via-white to-green-50">
        <div className="animate-pulse space-y-4 text-center">
          <div className="w-16 h-16 mx-auto bg-primary rounded-full flex items-center justify-center">
            <TrendingUp className="w-8 h-8 text-white animate-bounce" />
          </div>
          <p className="text-xl font-medium text-gray-700">Chargement des résultats...</p>
        </div>
      </div>
    );
  }

  if (error || !results) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 via-white to-green-50 p-4">
        <Card className="max-w-md w-full">
          <CardContent className="p-8 text-center">
            <div className="text-6xl mb-4">⚠️</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Résultats non disponibles</h2>
            <p className="text-gray-600 mb-6">{error}</p>
            <Button onClick={() => router.push('/sondages')} variant="outline">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Retour aux sondages
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-50 py-8 md:py-12">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Header with Stats */}
        <div className="mb-8 animate-in fade-in slide-in-from-top duration-700">
          <Button
            onClick={() => router.push('/sondages')}
            variant="ghost"
            className="mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Retour aux sondages
          </Button>

          <Card className="border-2 border-primary/20 shadow-xl">
            <CardHeader className="pb-4">
              <div className="flex items-start justify-between flex-wrap gap-4">
                <div className="flex-1 min-w-[200px]">
                  <CardTitle className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                    {results.survey.title}
                  </CardTitle>
                  {results.survey.description && (
                    <p className="text-gray-600 mt-2">{results.survey.description}</p>
                  )}
                </div>
                <Button onClick={handleShare} size="lg" className="shadow-md">
                  <Share2 className="w-4 h-4 mr-2" />
                  Partager
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-8 flex-wrap">
                <div className="flex items-center gap-3 bg-primary/10 rounded-lg px-4 py-3">
                  <Users className="w-8 h-8 text-primary" />
                  <div>
                    <p className="text-3xl font-bold text-primary">
                      {results.totalResponses}
                    </p>
                    <p className="text-sm text-gray-600">
                      Réponse{results.totalResponses > 1 ? 's' : ''}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 bg-green-100 rounded-lg px-4 py-3">
                  <TrendingUp className="w-8 h-8 text-green-700" />
                  <div>
                    <p className="text-3xl font-bold text-green-700">
                      {results.results.length}
                    </p>
                    <p className="text-sm text-gray-600">
                      Question{results.results.length > 1 ? 's' : ''}
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Chart Type Toggle */}
        <div className="mb-6 flex justify-center gap-2 animate-in fade-in delay-300">
          <Button
            onClick={() => setChartType('bar')}
            variant={chartType === 'bar' ? 'default' : 'outline'}
            size="sm"
          >
            Barres
          </Button>
          <Button
            onClick={() => setChartType('radar')}
            variant={chartType === 'radar' ? 'default' : 'outline'}
            size="sm"
          >
            Radar
          </Button>
        </div>

        {/* Results */}
        <div className="space-y-6">
          {results.results.map((result: Result, index: number) => {
            const chartData = Object.entries(result.results).map(([name, value]) => ({
              name,
              votes: value,
              percentage: result.totalResponses > 0
                ? Math.round((value / result.totalResponses) * 100)
                : 0
            }));

            return (
              <Card
                key={result.questionId}
                className="border-2 hover:border-primary/30 transition-all duration-300 shadow-lg animate-in fade-in slide-in-from-bottom-4"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <CardHeader>
                  <CardTitle className="text-xl md:text-2xl flex items-start gap-3">
                    <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-sm font-bold">
                      {index + 1}
                    </span>
                    <span className="flex-1">{result.questionText}</span>
                  </CardTitle>
                  <p className="text-sm text-gray-600 ml-11">
                    {result.totalResponses} réponse{result.totalResponses > 1 ? 's' : ''}
                  </p>
                </CardHeader>

                <CardContent className="space-y-6">
                  {chartData.length > 0 ? (
                    <>
                      {/* Chart Visualization */}
                      <div className="bg-gradient-to-br from-gray-50 to-white rounded-lg p-4 md:p-6">
                        <ResponsiveContainer width="100%" height={300}>
                          {chartType === 'bar' ? (
                            <BarChart data={chartData}>
                              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                              <XAxis
                                dataKey="name"
                                tick={{ fill: '#6b7280', fontSize: 12 }}
                                tickMargin={10}
                              />
                              <YAxis
                                tick={{ fill: '#6b7280', fontSize: 12 }}
                                tickMargin={10}
                              />
                              <Tooltip
                                contentStyle={{
                                  backgroundColor: '#fff',
                                  border: '2px solid #16a34a',
                                  borderRadius: '8px',
                                  boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                                }}
                                formatter={(value: number) => [`${value} vote${value > 1 ? 's' : ''}`, 'Votes']}
                              />
                              <Bar
                                dataKey="votes"
                                radius={[8, 8, 0, 0]}
                              >
                                {chartData.map((entry, idx) => (
                                  <Cell key={`cell-${idx}`} fill={COLORS[idx % COLORS.length]} />
                                ))}
                              </Bar>
                            </BarChart>
                          ) : (
                            <RadarChart data={chartData}>
                              <PolarGrid stroke="#e5e7eb" />
                              <PolarAngleAxis
                                dataKey="name"
                                tick={{ fill: '#6b7280', fontSize: 12 }}
                              />
                              <PolarRadiusAxis
                                angle={90}
                                tick={{ fill: '#6b7280', fontSize: 12 }}
                              />
                              <Radar
                                name="Votes"
                                dataKey="votes"
                                stroke="#16a34a"
                                fill="#16a34a"
                                fillOpacity={0.6}
                              />
                              <Tooltip
                                contentStyle={{
                                  backgroundColor: '#fff',
                                  border: '2px solid #16a34a',
                                  borderRadius: '8px',
                                  boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                                }}
                                formatter={(value: number) => [`${value} vote${value > 1 ? 's' : ''}`, 'Votes']}
                              />
                            </RadarChart>
                          )}
                        </ResponsiveContainer>
                      </div>

                      {/* Stats Breakdown */}
                      <div className="space-y-3">
                        {chartData.map((item, idx) => (
                          <div
                            key={idx}
                            className="group hover:bg-gray-50 p-3 rounded-lg transition-colors"
                          >
                            <div className="flex justify-between items-center mb-2">
                              <div className="flex items-center gap-2">
                                <div
                                  className="w-4 h-4 rounded-full flex-shrink-0"
                                  style={{ backgroundColor: COLORS[idx % COLORS.length] }}
                                />
                                <span className="font-semibold text-gray-900">{item.name}</span>
                              </div>
                              <span className="text-sm text-gray-600 font-medium">
                                {item.votes} vote{item.votes > 1 ? 's' : ''} ({item.percentage}%)
                              </span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                              <div
                                className="h-3 rounded-full transition-all duration-500 ease-out group-hover:opacity-90"
                                style={{
                                  width: `${item.percentage}%`,
                                  backgroundColor: COLORS[idx % COLORS.length]
                                }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </>
                  ) : (
                    <div className="text-center py-8 text-gray-500">
                      Aucune réponse pour cette question
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Footer */}
        <div className="mt-12 text-center animate-in fade-in delay-700">
          <Card className="inline-block border-2 border-primary/20">
            <CardContent className="p-6">
              <p className="text-gray-600 mb-4">Participez à ce sondage</p>
              <Button
                onClick={() => router.push(`/s/${params.id}`)}
                size="lg"
              >
                Répondre au sondage
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
