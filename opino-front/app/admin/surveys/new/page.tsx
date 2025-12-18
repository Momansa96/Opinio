'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { surveysAPI } from '@/lib/api';

enum QuestionType {
  YES_NO = 'YES_NO',
  SINGLE_CHOICE = 'SINGLE_CHOICE',
  MULTIPLE_CHOICE = 'MULTIPLE_CHOICE',
  SCALE_1_5 = 'SCALE_1_5',
}

interface Question {
  text: string;
  type: QuestionType;
  options: string[];
  order: number;
}

export default function NewSurveyPage() {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [showResultsPublicly, setShowResultsPublicly] = useState(false);
  const [questions, setQuestions] = useState<Question[]>([
    { text: '', type: QuestionType.YES_NO, options: [], order: 0 },
  ]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/admin/login');
    }
  }, [router]);

  const addQuestion = () => {
    setQuestions([
      ...questions,
      { text: '', type: QuestionType.YES_NO, options: [], order: questions.length },
    ]);
  };

  const removeQuestion = (index: number) => {
    setQuestions(questions.filter((_, i) => i !== index));
  };

  const updateQuestion = (index: number, field: keyof Question, value: any) => {
    const updated = [...questions];
    updated[index] = { ...updated[index], [field]: value };
    setQuestions(updated);
  };

  const updateOptions = (index: number, optionsText: string) => {
    const options = optionsText.split('\n').filter((o) => o.trim());
    updateQuestion(index, 'options', options);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Validation
    if (!title.trim()) {
      setError('Le titre est requis');
      setLoading(false);
      return;
    }

    if (questions.some((q) => !q.text.trim())) {
      setError('Toutes les questions doivent avoir un texte');
      setLoading(false);
      return;
    }

    try {
      const data = {
        title,
        description,
        category,
        showResultsPublicly,
        questions: questions.map((q, idx) => ({
          ...q,
          order: idx,
        })),
      };

      await surveysAPI.create(data);
      router.push('/admin/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Erreur lors de la création');
    } finally {
      setLoading(false);
    }
  };

  const needsOptions = (type: QuestionType) => {
    return type === QuestionType.SINGLE_CHOICE || type === QuestionType.MULTIPLE_CHOICE;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="container mx-auto px-4 py-4">
          <h1 className="text-xl md:text-2xl font-bold text-primary-600">Créer un sondage</h1>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6 md:py-8 max-w-4xl">
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-6">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Informations générales */}
          <div className="bg-white rounded-lg shadow p-4 md:p-6">
            <h2 className="text-lg md:text-xl font-semibold mb-4">Informations générales</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Titre *
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                  rows={3}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Catégorie
                </label>
                <input
                  type="text"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                  placeholder="Ex: Satisfaction, Opinion, Enquête..."
                />
              </div>

              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="showResults"
                  checked={showResultsPublicly}
                  onChange={(e) => setShowResultsPublicly(e.target.checked)}
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                />
                <label htmlFor="showResults" className="ml-2 text-sm text-gray-700">
                  Afficher les résultats publiquement
                </label>
              </div>
            </div>
          </div>

          {/* Questions */}
          <div className="space-y-4">
            <h2 className="text-lg md:text-xl font-semibold">Questions</h2>

            {questions.map((question, index) => (
              <div key={index} className="bg-white rounded-lg shadow p-4 md:p-6">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-sm md:text-base font-semibold">Question {index + 1}</h3>
                  {questions.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeQuestion(index)}
                      className="text-xs md:text-sm text-red-600 hover:text-red-800"
                    >
                      Supprimer
                    </button>
                  )}
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Texte de la question *
                    </label>
                    <input
                      type="text"
                      value={question.text}
                      onChange={(e) => updateQuestion(index, 'text', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Type de question
                    </label>
                    <select
                      value={question.type}
                      onChange={(e) =>
                        updateQuestion(index, 'type', e.target.value as QuestionType)
                      }
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                    >
                      <option value={QuestionType.YES_NO}>Oui / Non</option>
                      <option value={QuestionType.SINGLE_CHOICE}>Choix unique</option>
                      <option value={QuestionType.MULTIPLE_CHOICE}>Choix multiple</option>
                      <option value={QuestionType.SCALE_1_5}>Échelle 1-5</option>
                    </select>
                  </div>

                  {needsOptions(question.type) && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Options (une par ligne)
                      </label>
                      <textarea
                        value={question.options.join('\n')}
                        onChange={(e) => updateOptions(index, e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                        rows={4}
                        placeholder="Option 1&#10;Option 2&#10;Option 3"
                      />
                    </div>
                  )}
                </div>
              </div>
            ))}

            <button
              type="button"
              onClick={addQuestion}
              className="w-full py-3 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-primary-500 hover:text-primary-600 transition"
            >
              + Ajouter une question
            </button>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
            <button
              type="button"
              onClick={() => router.back()}
              className="flex-1 py-3 text-sm md:text-base bg-gray-200 text-gray-800 rounded-lg font-semibold hover:bg-gray-300 transition"
            >
              Annuler
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 py-3 text-sm md:text-base bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition disabled:opacity-50"
            >
              {loading ? 'Création...' : 'Créer le sondage'}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}
