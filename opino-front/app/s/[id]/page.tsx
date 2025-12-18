'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { surveysAPI, responsesAPI } from '@/lib/api';
import { generateFingerprint } from '@/lib/fingerprint';

enum QuestionType {
  YES_NO = 'YES_NO',
  SINGLE_CHOICE = 'SINGLE_CHOICE',
  MULTIPLE_CHOICE = 'MULTIPLE_CHOICE',
  SCALE_1_5 = 'SCALE_1_5',
}

interface Question {
  id: string;
  text: string;
  type: QuestionType;
  options: string[];
}

export default function PublicSurveyPage() {
  const params = useParams();
  const router = useRouter();
  const [survey, setSurvey] = useState<any>(null);
  const [answers, setAnswers] = useState<Record<string, string[]>>({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    loadSurvey();
  }, [params.id]);

  const loadSurvey = async () => {
    try {
      const response = await surveysAPI.getOnePublic(params.id as string);
      setSurvey(response.data);

      // Initialize answers
      const initialAnswers: Record<string, string[]> = {};
      response.data.questions.forEach((q: Question) => {
        initialAnswers[q.id] = [];
      });
      setAnswers(initialAnswers);
    } catch (error: any) {
      setError(error.response?.data?.message || 'Sondage non disponible');
    } finally {
      setLoading(false);
    }
  };

  const handleAnswer = (questionId: string, value: string, isMultiple = false) => {
    if (isMultiple) {
      const current = answers[questionId] || [];
      if (current.includes(value)) {
        setAnswers({
          ...answers,
          [questionId]: current.filter((v) => v !== value),
        });
      } else {
        setAnswers({
          ...answers,
          [questionId]: [...current, value],
        });
      }
    } else {
      setAnswers({
        ...answers,
        [questionId]: [value],
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    // Check if already voted
    const voted = localStorage.getItem(`voted_${params.id}`);
    if (voted) {
      setError('Vous avez déjà répondu à ce sondage');
      setSubmitting(false);
      return;
    }

    // Validation
    const unanswered = survey.questions.filter((q: Question) => {
      return !answers[q.id] || answers[q.id].length === 0;
    });

    if (unanswered.length > 0) {
      setError('Veuillez répondre à toutes les questions');
      setSubmitting(false);
      return;
    }

    try {
      const fingerprint = generateFingerprint();

      const data = {
        surveyId: params.id,
        fingerprint,
        answers: Object.entries(answers).map(([questionId, value]) => ({
          questionId,
          value,
        })),
      };

      await responsesAPI.submit(data);

      // Mark as voted
      localStorage.setItem(`voted_${params.id}`, 'true');
      setSuccess(true);

      // Redirect to results if public
      if (survey.showResultsPublicly) {
        setTimeout(() => {
          router.push(`/s/${params.id}/results`);
        }, 2000);
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Erreur lors de la soumission');
    } finally {
      setSubmitting(false);
    }
  };

  const renderQuestion = (question: Question) => {
    switch (question.type) {
      case QuestionType.YES_NO:
        return (
          <div className="space-y-2">
            {['Oui', 'Non'].map((option) => (
              <label key={option} className="flex items-center space-x-3 p-3 border rounded-lg cursor-pointer hover:bg-gray-50 min-h-[48px]">
                <input
                  type="radio"
                  name={question.id}
                  value={option}
                  checked={answers[question.id]?.includes(option)}
                  onChange={() => handleAnswer(question.id, option)}
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 flex-shrink-0"
                />
                <span className="break-words flex-1">{option}</span>
              </label>
            ))}
          </div>
        );

      case QuestionType.SINGLE_CHOICE:
        return (
          <div className="space-y-2">
            {question.options.map((option) => (
              <label key={option} className="flex items-center space-x-3 p-3 border rounded-lg cursor-pointer hover:bg-gray-50 min-h-[48px]">
                <input
                  type="radio"
                  name={question.id}
                  value={option}
                  checked={answers[question.id]?.includes(option)}
                  onChange={() => handleAnswer(question.id, option)}
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 flex-shrink-0"
                />
                <span className="break-words flex-1">{option}</span>
              </label>
            ))}
          </div>
        );

      case QuestionType.MULTIPLE_CHOICE:
        return (
          <div className="space-y-2">
            {question.options.map((option) => (
              <label key={option} className="flex items-center space-x-3 p-3 border rounded-lg cursor-pointer hover:bg-gray-50 min-h-[48px]">
                <input
                  type="checkbox"
                  value={option}
                  checked={answers[question.id]?.includes(option)}
                  onChange={() => handleAnswer(question.id, option, true)}
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 rounded flex-shrink-0"
                />
                <span className="break-words flex-1">{option}</span>
              </label>
            ))}
          </div>
        );

      case QuestionType.SCALE_1_5:
        return (
          <div className="flex justify-between gap-2 md:gap-4">
            {[1, 2, 3, 4, 5].map((num) => (
              <button
                key={num}
                type="button"
                onClick={() => handleAnswer(question.id, num.toString())}
                className={`flex-1 py-3 md:py-4 border-2 rounded-lg font-semibold text-sm md:text-base transition ${
                  answers[question.id]?.includes(num.toString())
                    ? 'border-primary-600 bg-primary-50 text-primary-700'
                    : 'border-gray-300 hover:border-primary-400'
                }`}
              >
                {num}
              </button>
            ))}
          </div>
        );

      default:
        return null;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-primary-50 to-white">
        <div className="text-xl">Chargement...</div>
      </div>
    );
  }

  if (error && !survey) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-primary-50 to-white">
        <div className="max-w-md w-full bg-white rounded-lg shadow-xl p-8 text-center">
          <div className="text-6xl mb-4">⚠️</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Sondage non disponible</h2>
          <p className="text-gray-600">{error}</p>
        </div>
      </div>
    );
  }

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-primary-50 to-white">
        <div className="max-w-md w-full bg-white rounded-lg shadow-xl p-8 text-center">
          <div className="text-6xl mb-4">✅</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Merci !</h2>
          <p className="text-gray-600 mb-4">
            Votre réponse a été enregistrée de manière anonyme.
          </p>
          {survey.showResultsPublicly && (
            <p className="text-sm text-primary-600">
              Redirection vers les résultats...
            </p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary-50 to-white py-12">
      <div className="container mx-auto px-4 max-w-3xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-primary-600 mb-2">Opino</h1>
          <div className="inline-block bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-medium">
            🔒 Votre réponse est totalement anonyme
          </div>
        </div>

        {/* Survey */}
        <div className="bg-white rounded-lg shadow-xl p-4 md:p-8">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">{survey.title}</h2>
          {survey.description && (
            <p className="text-gray-600 mb-8">{survey.description}</p>
          )}

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-6">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-8">
            {survey.questions.map((question: Question, index: number) => (
              <div key={question.id} className="pb-6 border-b last:border-0">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">
                  {index + 1}. {question.text}
                </h3>
                {renderQuestion(question)}
              </div>
            ))}

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-4 bg-primary-600 text-white rounded-lg font-semibold text-lg hover:bg-primary-700 transition disabled:opacity-50"
            >
              {submitting ? 'Envoi en cours...' : 'Envoyer ma réponse'}
            </button>
          </form>
        </div>

        {/* Share buttons */}
        <div className="mt-8 text-center">
          <p className="text-sm text-gray-600 mb-4">Partagez ce sondage :</p>
          <div className="flex flex-wrap justify-center gap-2 md:gap-4">
            <button
              onClick={() => navigator.clipboard.writeText(window.location.href)}
              className="px-3 md:px-4 py-2 text-sm md:text-base bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition"
            >
              📋 Copier
            </button>
            <a
              href={`https://wa.me/?text=${encodeURIComponent(window.location.href)}`}
              target="_blank"
              className="px-3 md:px-4 py-2 text-sm md:text-base bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
            >
              WhatsApp
            </a>
            <a
              href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`}
              target="_blank"
              className="px-3 md:px-4 py-2 text-sm md:text-base bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              Facebook
            </a>
            <a
              href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(window.location.href)}`}
              target="_blank"
              className="px-3 md:px-4 py-2 text-sm md:text-base bg-sky-500 text-white rounded-lg hover:bg-sky-600 transition"
            >
              X (Twitter)
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
