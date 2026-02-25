'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { surveysAPI } from '@/lib/api';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { AdminHeader } from '@/components/admin/admin-header';
import { toast } from 'sonner';
import {
  Plus,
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
  Activity,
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
    dotColor: 'bg-green-500',
  },
  CLOSED: {
    label: 'Fermé',
    color: 'bg-yellow-100 text-yellow-700 border-yellow-200',
    dotColor: 'bg-yellow-500',
  },
  ARCHIVED: {
    label: 'Archivé',
    color: 'bg-gray-100 text-gray-600 border-gray-200',
    dotColor: 'bg-gray-400',
  },
};

const FILTER_TABS: { key: FilterStatus; label: string }[] = [
  { key: 'all', label: 'Tous' },
  { key: 'ACTIVE', label: 'Actifs' },
  { key: 'CLOSED', label: 'Fermés' },
  { key: 'ARCHIVED', label: 'Archivés' },
];

export default function DashboardPage() {
  const router = useRouter();
  const [surveys, setSurveys] = useState<Survey[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<FilterStatus>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    loadSurveys();
  }, []);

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
  const activeSurveys = surveys.filter((s) => s.status === 'ACTIVE').length;
  const maxResponses = Math.max(...surveys.map((s) => s._count.responses), 1);

  // Filtered surveys
  const filteredSurveys =
    filter === 'all' ? surveys : surveys.filter((s) => s.status === filter);

  // Filter counts
  const filterCounts = {
    all: surveys.length,
    ACTIVE: surveys.filter((s) => s.status === 'ACTIVE').length,
    CLOSED: surveys.filter((s) => s.status === 'CLOSED').length,
    ARCHIVED: surveys.filter((s) => s.status === 'ARCHIVED').length,
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-32">
        <div className="text-center space-y-4">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            className="w-10 h-10 border-3 border-primary border-t-transparent rounded-full mx-auto"
          />
          <p className="text-gray-500 text-sm">Chargement...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <AdminHeader
        actions={
          <Link href="/admin/surveys/new">
            <Button className="shadow-md">
              <Plus className="w-4 h-4 mr-2" />
              Nouveau sondage
            </Button>
          </Link>
        }
      />

      {/* KPI Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="grid grid-cols-3 gap-3 md:gap-4"
      >
        <Card className="border-0 shadow-sm bg-white">
          <CardContent className="p-4 md:p-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                <FileText className="w-5 h-5 text-primary" />
              </div>
              <div className="min-w-0">
                <p className="text-2xl md:text-3xl font-bold text-gray-900">{totalSurveys}</p>
                <p className="text-xs text-gray-500 truncate">Sondage{totalSurveys > 1 ? 's' : ''}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm bg-white">
          <CardContent className="p-4 md:p-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
                <Users className="w-5 h-5 text-blue-600" />
              </div>
              <div className="min-w-0">
                <p className="text-2xl md:text-3xl font-bold text-gray-900">{totalResponses}</p>
                <p className="text-xs text-gray-500 truncate">Réponse{totalResponses > 1 ? 's' : ''}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm bg-white">
          <CardContent className="p-4 md:p-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center shrink-0">
                <Activity className="w-5 h-5 text-emerald-600" />
              </div>
              <div className="min-w-0">
                <p className="text-2xl md:text-3xl font-bold text-gray-900">{activeSurveys}</p>
                <p className="text-xs text-gray-500 truncate">Actif{activeSurveys > 1 ? 's' : ''}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Filter Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.3 }}
      >
        <div className="flex items-center gap-1 p-1 bg-white rounded-xl border shadow-sm w-fit">
          {FILTER_TABS.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setFilter(key)}
              className={`px-4 py-2 text-sm font-medium rounded-lg transition-all flex items-center gap-2 ${
                filter === key
                  ? 'bg-primary text-white shadow-sm'
                  : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              {label}
              <span
                className={`text-xs px-1.5 py-0.5 rounded-md ${
                  filter === key ? 'bg-white/20' : 'bg-gray-100 text-gray-400'
                }`}
              >
                {filterCounts[key]}
              </span>
            </button>
          ))}
        </div>
      </motion.div>

      {/* Surveys List */}
      {filteredSurveys.length === 0 ? (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
          <Card className="border-dashed border-2 bg-white">
            <CardContent className="py-16 text-center space-y-4">
              <div className="w-14 h-14 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto">
                <FileText className="w-7 h-7 text-gray-400" />
              </div>
              {filter === 'all' ? (
                <>
                  <p className="text-gray-600 font-medium">Aucun sondage pour le moment</p>
                  <p className="text-sm text-gray-500">
                    Créez votre premier sondage pour commencer
                  </p>
                  <Link href="/admin/surveys/new">
                    <Button className="mt-2">
                      <Plus className="w-4 h-4 mr-2" />
                      Créer un sondage
                    </Button>
                  </Link>
                </>
              ) : (
                <>
                  <p className="text-gray-600 font-medium">
                    Aucun sondage{' '}
                    {filter === 'ACTIVE' ? 'actif' : filter === 'CLOSED' ? 'fermé' : 'archivé'}
                  </p>
                  <Button variant="outline" onClick={() => setFilter('all')}>
                    Voir tous les sondages
                  </Button>
                </>
              )}
            </CardContent>
          </Card>
        </motion.div>
      ) : (
        <>
          {/* Desktop Table View */}
          <div className="hidden md:block">
            <Card className="border-0 shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b bg-gray-50/80">
                      <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3">
                        Sondage
                      </th>
                      <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3">
                        Statut
                      </th>
                      <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3">
                        Réponses
                      </th>
                      <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3">
                        Date
                      </th>
                      <th className="text-right text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    <AnimatePresence mode="popLayout">
                      {filteredSurveys.map((survey, index) => {
                        const statusConfig =
                          STATUS_CONFIG[survey.status as keyof typeof STATUS_CONFIG];
                        const progressWidth = (survey._count.responses / maxResponses) * 100;

                        return (
                          <motion.tr
                            key={survey.id}
                            layout
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ delay: index * 0.03 }}
                            className="group hover:bg-gray-50/50 transition-colors"
                          >
                            <td className="px-5 py-4">
                              <div className="min-w-0">
                                <div className="flex items-center gap-2 mb-0.5">
                                  <Link
                                    href={`/admin/surveys/${survey.id}`}
                                    className="font-semibold text-gray-900 hover:text-primary transition-colors truncate"
                                  >
                                    {survey.title}
                                  </Link>
                                  {survey.category && (
                                    <Badge variant="outline" className="text-[10px] shrink-0">
                                      {survey.category}
                                    </Badge>
                                  )}
                                </div>
                                {survey.description && (
                                  <p className="text-xs text-gray-500 line-clamp-1">
                                    {survey.description}
                                  </p>
                                )}
                              </div>
                            </td>
                            <td className="px-5 py-4">
                              <Badge className={`text-xs ${statusConfig.color}`}>
                                <span
                                  className={`w-1.5 h-1.5 rounded-full ${statusConfig.dotColor} mr-1.5`}
                                />
                                {statusConfig.label}
                              </Badge>
                            </td>
                            <td className="px-5 py-4">
                              <div className="flex items-center gap-3">
                                <span className="text-sm font-medium text-gray-900 w-8">
                                  {survey._count.responses}
                                </span>
                                <div className="w-20 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                                  <motion.div
                                    className="h-full bg-primary/50 rounded-full"
                                    initial={{ width: 0 }}
                                    animate={{ width: `${progressWidth}%` }}
                                    transition={{ delay: 0.2 + index * 0.03, duration: 0.5 }}
                                  />
                                </div>
                              </div>
                            </td>
                            <td className="px-5 py-4">
                              <span className="text-sm text-gray-500">
                                {getRelativeTime(survey.createdAt)}
                              </span>
                            </td>
                            <td className="px-5 py-4">
                              <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => copyLink(survey.id)}
                                  className="h-8 px-2 text-xs"
                                >
                                  {copiedId === survey.id ? (
                                    <CheckCircle className="w-3.5 h-3.5 text-green-600" />
                                  ) : (
                                    <Copy className="w-3.5 h-3.5" />
                                  )}
                                </Button>
                                <Link href={`/s/${survey.id}`} target="_blank">
                                  <Button variant="ghost" size="sm" className="h-8 px-2 text-xs">
                                    <ExternalLink className="w-3.5 h-3.5" />
                                  </Button>
                                </Link>
                                <Link href={`/admin/surveys/${survey.id}`}>
                                  <Button size="sm" className="h-8 px-3 text-xs">
                                    <BarChart3 className="w-3.5 h-3.5 mr-1" />
                                    Résultats
                                  </Button>
                                </Link>
                                {survey.status === 'ACTIVE' && (
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => updateStatus(survey.id, 'CLOSED')}
                                    className="h-8 px-2 text-xs text-yellow-700 hover:bg-yellow-50"
                                  >
                                    <XCircle className="w-3.5 h-3.5" />
                                  </Button>
                                )}
                                {survey.status === 'CLOSED' && (
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => updateStatus(survey.id, 'ACTIVE')}
                                    className="h-8 px-2 text-xs text-green-700 hover:bg-green-50"
                                  >
                                    <CheckCircle className="w-3.5 h-3.5" />
                                  </Button>
                                )}
                                {survey.status !== 'ARCHIVED' && (
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => updateStatus(survey.id, 'ARCHIVED')}
                                    className="h-8 px-2 text-xs text-gray-400 hover:bg-gray-100"
                                  >
                                    <Archive className="w-3.5 h-3.5" />
                                  </Button>
                                )}
                              </div>
                            </td>
                          </motion.tr>
                        );
                      })}
                    </AnimatePresence>
                  </tbody>
                </table>
              </div>
            </Card>
          </div>

          {/* Mobile Card View */}
          <div className="md:hidden space-y-3">
            <AnimatePresence mode="popLayout">
              {filteredSurveys.map((survey, index) => {
                const statusConfig =
                  STATUS_CONFIG[survey.status as keyof typeof STATUS_CONFIG];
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
                    <Card className="border-0 shadow-sm bg-white">
                      <CardContent className="p-4">
                        <div className="flex flex-col gap-3">
                          {/* Header */}
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              {survey.category && (
                                <Badge variant="outline" className="text-xs">
                                  {survey.category}
                                </Badge>
                              )}
                              <Badge className={`text-xs ${statusConfig.color}`}>
                                <span
                                  className={`w-1.5 h-1.5 rounded-full ${statusConfig.dotColor} mr-1.5`}
                                />
                                {statusConfig.label}
                              </Badge>
                            </div>
                            <h3 className="font-semibold text-gray-900">{survey.title}</h3>
                            {survey.description && (
                              <p className="text-sm text-gray-500 line-clamp-1 mt-0.5">
                                {survey.description}
                              </p>
                            )}
                          </div>

                          {/* Stats */}
                          <div className="flex items-center gap-4 text-sm">
                            <div className="flex items-center gap-1.5 text-gray-600">
                              <Users className="w-4 h-4" />
                              <span className="font-medium">{survey._count.responses}</span>
                            </div>
                            <div className="flex items-center gap-1.5 text-gray-400">
                              <Clock className="w-3.5 h-3.5" />
                              <span className="text-xs">{getRelativeTime(survey.createdAt)}</span>
                            </div>
                            <div className="flex-1">
                              <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                                <motion.div
                                  className="h-full bg-primary/50 rounded-full"
                                  initial={{ width: 0 }}
                                  animate={{ width: `${progressWidth}%` }}
                                  transition={{ delay: 0.3 + index * 0.05, duration: 0.5 }}
                                />
                              </div>
                            </div>
                          </div>

                          {/* Actions */}
                          <div className="flex items-center gap-2 pt-2 border-t">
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
                                  Fermer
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
        </>
      )}
    </div>
  );
}
