'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { surveysAPI } from '@/lib/api';

interface Survey {
  id: string;
  title: string;
  status: string;
  createdAt: string;
  _count: {
    responses: number;
  };
}

export default function DashboardPage() {
  const router = useRouter();
  const [surveys, setSurveys] = useState<Survey[]>([]);
  const [loading, setLoading] = useState(true);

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

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ACTIVE':
        return 'bg-green-100 text-green-800';
      case 'CLOSED':
        return 'bg-yellow-100 text-yellow-800';
      case 'ARCHIVED':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Chargement...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-xl md:text-2xl font-bold text-primary-600">Opino Admin</h1>
          <button
            onClick={handleLogout}
            className="text-sm md:text-base text-gray-600 hover:text-gray-800"
          >
            Déconnexion
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800">Mes Sondages</h2>
          <Link
            href="/admin/surveys/new"
            className="bg-primary-600 text-white px-4 md:px-6 py-2 md:py-3 rounded-lg text-sm md:text-base font-semibold hover:bg-primary-700 transition whitespace-nowrap"
          >
            + Nouveau sondage
          </Link>
        </div>

        {/* Surveys List */}
        {surveys.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-12 text-center">
            <p className="text-gray-600 mb-4">Aucun sondage pour le moment</p>
            <Link
              href="/admin/surveys/new"
              className="text-primary-600 hover:underline"
            >
              Créer votre premier sondage
            </Link>
          </div>
        ) : (
          <div className="grid gap-4">
            {surveys.map((survey) => (
              <div
                key={survey.id}
                className="bg-white rounded-lg shadow p-4 md:p-6 hover:shadow-lg transition"
              >
                <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-4">
                  <div className="flex-1">
                    <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-2">
                      {survey.title}
                    </h3>
                    <div className="flex flex-wrap items-center gap-2 md:gap-4 text-xs md:text-sm text-gray-600">
                      <span className={`px-3 py-1 rounded-full ${getStatusColor(survey.status)}`}>
                        {survey.status}
                      </span>
                      <span>{survey._count.responses} réponse(s)</span>
                      <span className="hidden sm:inline">
                        Créé le {new Date(survey.createdAt).toLocaleDateString('fr-FR')}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <Link
                      href={`/admin/surveys/${survey.id}`}
                      className="px-3 md:px-4 py-2 text-xs md:text-sm bg-primary-100 text-primary-700 rounded-lg hover:bg-primary-200 transition"
                    >
                      Résultats
                    </Link>
                    <Link
                      href={`/s/${survey.id}`}
                      target="_blank"
                      className="px-3 md:px-4 py-2 text-xs md:text-sm bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition"
                    >
                      Voir
                    </Link>
                    {survey.status === 'ACTIVE' && (
                      <button
                        onClick={() => updateStatus(survey.id, 'CLOSED')}
                        className="px-3 md:px-4 py-2 text-xs md:text-sm bg-yellow-100 text-yellow-700 rounded-lg hover:bg-yellow-200 transition"
                      >
                        Fermer
                      </button>
                    )}
                    {survey.status !== 'ARCHIVED' && (
                      <button
                        onClick={() => updateStatus(survey.id, 'ARCHIVED')}
                        className="px-3 md:px-4 py-2 text-xs md:text-sm bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition"
                      >
                        Archiver
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
