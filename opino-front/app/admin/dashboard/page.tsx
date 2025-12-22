'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { surveysAPI } from '@/lib/api';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import {
  Plus,
  LogOut,
  BarChart3,
  Users,
  FileText,
  Eye,
  ExternalLink,
  Archive,
  XCircle,
  CheckCircle,
  Clock,
  TrendingUp,
  Copy,
  MoreVertical
} from 'lucide-react';

interface Survey {
  id: string;
  title: string;
  description?: string;
  category?: string;
  status: string;
  createdAt: string;
  _count: {
    responses: number;
  };
}

type FilterStatus = 'all' | 'ACTIVE' | 'CLOSED' | 'ARCHIVED';

const STATUS_CONFIG = {
  ACTIVE: {
    label: 'Actif',
    color: 'bg-green-100 text-green-700 border-green-200',
    icon: CheckCircle,
    dotColor: 'bg-green-500'
  },
  CLOSED: {
    label: 'Fermé',
    color: 'bg-yellow-100 text-yellow-700 border-yellow-200',
    icon: XCircle,
    dotColor: 'bg-yellow-500'
  },
  ARCHIVED: {
    label: 'Archivé',
    color: 'bg-gray-100 text-gray-600 border-gray-200',
    icon: Archive,
    dotColor: 'bg-gray-400'
  }
};

export default function DashboardPage() {
  const router = useRouter();
  const [surveys, setSurveys] = useState<Survey[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<FilterStatus>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/admin/login');
      return;
    }
    loadSurveys();
  }, [router]);

  const loadSurveys = async () => {
    try {
      const response = await surveysAPI.getAll();
      setSurveys(response.data);
    } catch (error) {
      console.error('Error loading surveys:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    router.push('/admin/login');
  };

  const updateStatus = async (id: string, status: string) => {
    try {
      await surveysAPI.update(id, { status });
      loadSurveys();
    } catch (error) {
      console.error('Error updating survey:', error);
    }
  };

  const copyLink = async (id: string) => {
    const url = `${window.location.origin}/s/${id}`;
    await navigator.clipboard.writeText(url);
    setCopiedId(id);
    toast.success('Lien du sondage copié !');
    setTimeout(() => setCopiedId(null), 2000);
  };

  const getRelativeTime = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffMinutes = Math.floor(diffMs / (1000 * 60));

    if (diffMinutes < 60) return `il y a ${diffMinutes} min`;
    if (diffHours < 24) return `il y a ${diffHours}h`;
    if (diffDays === 1) return 'hier';
    if (diffDays < 7) return `il y a ${diffDays} jours`;
    return date.toLocaleDateString('fr-FR');
  };

  // Stats
  const totalSurveys = surveys.length;
  const totalResponses = surveys.reduce((acc, s) => acc + s._count.responses, 0);
  const activeSurveys = surveys.filter(s => s.status === 'ACTIVE').length;
  const maxResponses = Math.max(...surveys.map(s => s._count.responses), 1);

  // Filtered surveys
  const filteredSurveys = filter === 'all'
    ? surveys
    : surveys.filter(s => s.status === filter);

  // Filter counts
  const filterCounts = {
    all: surveys.length,
    ACTIVE: surveys.filter(s => s.status === 'ACTIVE').length,
    CLOSED: surveys.filter(s => s.status === 'CLOSED').length,
    ARCHIVED: surveys.filter(s => s.status === 'ARCHIVED').length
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
          <p className="text-gray-600 font-medium">Chargement du dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50/50 to-white">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-40">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Link href="/admin/dashboard" className="font-bold text-xl text-primary">
                Opino
              </Link>
              <Badge variant="secondary">Admin</Badge>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLogout}
              className="text-gray-600"
            >
              <LogOut className="w-4 h-4 mr-2" />
              <span className="hidden sm:inline">Déconnexion</span>
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6 md:py-10">
        <div className="max-w-5xl mx-auto space-y-6">

          {/* Stats Overview */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-3 gap-3 md:gap-4"
          >
            <Card className="bg-gradient-to-br from-primary/10 to-green-50 border-primary/20">
              <CardContent className="p-4 md:p-6 text-center">
                <FileText className="w-6 h-6 md:w-8 md:h-8 text-primary mx-auto mb-2" />
                <p className="text-2xl md:text-4xl font-bold text-gray-900">{totalSurveys}</p>
                <p className="text-xs md:text-sm text-gray-600">Sondage{totalSurveys > 1 ? 's' : ''}</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200">
              <CardContent className="p-4 md:p-6 text-center">
                <Users className="w-6 h-6 md:w-8 md:h-8 text-blue-600 mx-auto mb-2" />
                <p className="text-2xl md:text-4xl font-bold text-gray-900">{totalResponses}</p>
                <p className="text-xs md:text-sm text-gray-600">Réponse{totalResponses > 1 ? 's' : ''}</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-emerald-50 to-teal-50 border-emerald-200">
              <CardContent className="p-4 md:p-6 text-center">
                <TrendingUp className="w-6 h-6 md:w-8 md:h-8 text-emerald-600 mx-auto mb-2" />
                <p className="text-2xl md:text-4xl font-bold text-gray-900">{activeSurveys}</p>
                <p className="text-xs md:text-sm text-gray-600">Actif{activeSurveys > 1 ? 's' : ''}</p>
              </CardContent>
            </Card>
          </motion.div>

          {/* Actions & Filters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
          >
            <div className="flex flex-wrap gap-2">
              {([
                { key: 'all', label: 'Tous' },
                { key: 'ACTIVE', label: 'Actifs' },
                { key: 'CLOSED', label: 'Fermés' },
                { key: 'ARCHIVED', label: 'Archivés' }
              ] as const).map(({ key, label }) => (
                <button
                  key={key}
                  onClick={() => setFilter(key)}
                  className={`px-3 py-1.5 text-sm rounded-full transition-all flex items-center gap-1.5 ${
                    filter === key
                      ? 'bg-primary text-white shadow-md'
                      : 'bg-white text-gray-600 hover:bg-gray-100 border'
                  }`}
                >
                  {label}
                  <span className={`text-xs px-1.5 py-0.5 rounded-full ${
                    filter === key
                      ? 'bg-white/20'
                      : 'bg-gray-100'
                  }`}>
                    {filterCounts[key]}
                  </span>
                </button>
              ))}
            </div>

            <Link href="/admin/surveys/new">
              <Button size="lg" className="w-full sm:w-auto shadow-md">
                <Plus className="w-4 h-4 mr-2" />
                Nouveau sondage
              </Button>
            </Link>
          </motion.div>

          {/* Surveys List */}
          {filteredSurveys.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <Card className="border-dashed border-2">
                <CardContent className="py-12 text-center space-y-4">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto">
                    <FileText className="w-8 h-8 text-gray-400" />
                  </div>
                  {filter === 'all' ? (
                    <>
                      <p className="text-gray-600 font-medium">Aucun sondage pour le moment</p>
                      <p className="text-sm text-gray-500">Créez votre premier sondage pour commencer</p>
                      <Link href="/admin/surveys/new">
                        <Button className="mt-2">
                          <Plus className="w-4 h-4 mr-2" />
                          Créer un sondage
                        </Button>
                      </Link>
                    </>
                  ) : (
                    <>
                      <p className="text-gray-600 font-medium">Aucun sondage {filter === 'ACTIVE' ? 'actif' : filter === 'CLOSED' ? 'fermé' : 'archivé'}</p>
                      <Button variant="outline" onClick={() => setFilter('all')}>
                        Voir tous les sondages
                      </Button>
                    </>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          ) : (
            <div className="space-y-3">
              <AnimatePresence mode="popLayout">
                {filteredSurveys.map((survey, index) => {
                  const statusConfig = STATUS_CONFIG[survey.status as keyof typeof STATUS_CONFIG];
                  const progressWidth = (survey._count.responses / maxResponses) * 100;

                  return (
                    <motion.div
                      key={survey.id}
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ delay: index * 0.05, duration: 0.3 }}
                    >
                      <Card className="hover:shadow-lg transition-all hover:border-primary/30 group">
                        <CardContent className="p-4 md:p-5">
                          <div className="flex flex-col gap-4">
                            {/* Header row */}
                            <div className="flex items-start justify-between gap-3">
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-1 flex-wrap">
                                  {survey.category && (
                                    <Badge variant="outline" className="text-xs">
                                      {survey.category}
                                    </Badge>
                                  )}
                                  <Badge className={`text-xs ${statusConfig.color}`}>
                                    <span className={`w-1.5 h-1.5 rounded-full ${statusConfig.dotColor} mr-1.5`} />
                                    {statusConfig.label}
                                  </Badge>
                                </div>
                                <h3 className="font-semibold text-gray-900 text-lg truncate group-hover:text-primary transition-colors">
                                  {survey.title}
                                </h3>
                                {survey.description && (
                                  <p className="text-sm text-gray-500 line-clamp-1 mt-0.5">
                                    {survey.description}
                                  </p>
                                )}
                              </div>

                              {/* Quick actions for desktop */}
                              <div className="hidden md:flex items-center gap-2">
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => copyLink(survey.id)}
                                  className="text-xs"
                                >
                                  {copiedId === survey.id ? (
                                    <>
                                      <CheckCircle className="w-3.5 h-3.5 mr-1 text-green-600" />
                                      Copié
                                    </>
                                  ) : (
                                    <>
                                      <Copy className="w-3.5 h-3.5 mr-1" />
                                      Lien
                                    </>
                                  )}
                                </Button>
                                <Link href={`/s/${survey.id}`} target="_blank">
                                  <Button variant="outline" size="sm" className="text-xs">
                                    <ExternalLink className="w-3.5 h-3.5 mr-1" />
                                    Voir
                                  </Button>
                                </Link>
                                <Link href={`/admin/surveys/${survey.id}`}>
                                  <Button size="sm" className="text-xs">
                                    <BarChart3 className="w-3.5 h-3.5 mr-1" />
                                    Résultats
                                  </Button>
                                </Link>
                              </div>
                            </div>

                            {/* Stats row */}
                            <div className="flex items-center gap-4 text-sm">
                              <div className="flex items-center gap-1.5 text-gray-600">
                                <Users className="w-4 h-4" />
                                <span className="font-medium">{survey._count.responses}</span>
                                <span className="text-gray-400">réponse{survey._count.responses > 1 ? 's' : ''}</span>
                              </div>
                              <div className="flex items-center gap-1.5 text-gray-500">
                                <Clock className="w-4 h-4" />
                                <span>{getRelativeTime(survey.createdAt)}</span>
                              </div>

                              {/* Progress bar */}
                              <div className="flex-1 hidden sm:block">
                                <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                                  <motion.div
                                    className="h-full bg-primary/60 rounded-full"
                                    initial={{ width: 0 }}
                                    animate={{ width: `${progressWidth}%` }}
                                    transition={{ delay: 0.3 + index * 0.05, duration: 0.5 }}
                                  />
                                </div>
                              </div>
                            </div>

                            {/* Actions row for mobile */}
                            <div className="flex md:hidden items-center gap-2 pt-2 border-t">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => copyLink(survey.id)}
                                className="flex-1 text-xs"
                              >
                                {copiedId === survey.id ? (
                                  <CheckCircle className="w-3.5 h-3.5 mr-1 text-green-600" />
                                ) : (
                                  <Copy className="w-3.5 h-3.5 mr-1" />
                                )}
                                {copiedId === survey.id ? 'Copié' : 'Copier'}
                              </Button>
                              <Link href={`/s/${survey.id}`} target="_blank" className="flex-1">
                                <Button variant="outline" size="sm" className="w-full text-xs">
                                  <Eye className="w-3.5 h-3.5 mr-1" />
                                  Voir
                                </Button>
                              </Link>
                              <Link href={`/admin/surveys/${survey.id}`} className="flex-1">
                                <Button size="sm" className="w-full text-xs">
                                  <BarChart3 className="w-3.5 h-3.5 mr-1" />
                                  Résultats
                                </Button>
                              </Link>
                            </div>

                            {/* Status actions */}
                            {survey.status !== 'ARCHIVED' && (
                              <div className="flex items-center gap-2 pt-2 border-t">
                                {survey.status === 'ACTIVE' && (
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => updateStatus(survey.id, 'CLOSED')}
                                    className="text-xs text-yellow-700 hover:text-yellow-800 hover:bg-yellow-50"
                                  >
                                    <XCircle className="w-3.5 h-3.5 mr-1" />
                                    Fermer le sondage
                                  </Button>
                                )}
                                {survey.status === 'CLOSED' && (
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => updateStatus(survey.id, 'ACTIVE')}
                                    className="text-xs text-green-700 hover:text-green-800 hover:bg-green-50"
                                  >
                                    <CheckCircle className="w-3.5 h-3.5 mr-1" />
                                    Réactiver
                                  </Button>
                                )}
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => updateStatus(survey.id, 'ARCHIVED')}
                                  className="text-xs text-gray-500 hover:text-gray-700 hover:bg-gray-100"
                                >
                                  <Archive className="w-3.5 h-3.5 mr-1" />
                                  Archiver
                                </Button>
                              </div>
                            )}
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          )}

          {/* Footer help */}
          {surveys.length > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-center py-6"
            >
              <p className="text-sm text-gray-500">
                💡 Astuce : Partagez le lien de votre sondage pour collecter des réponses
              </p>
            </motion.div>
          )}

        </div>
      </main>
    </div>
  );
}
