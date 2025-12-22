'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { surveysAPI, responsesAPI } from '@/lib/api';
import { generateFingerprint } from '@/lib/fingerprint';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import {
  Shield,
  Send,
  CheckCircle,
  AlertCircle,
  Share2,
  BarChart3,
  Home,
  Star,
  Copy,
  MessageCircle
} from 'lucide-react';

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

  // Trigger confetti on success
  useEffect(() => {
    if (success) {
      const duration = 2000;
      const end = Date.now() + duration;

      const frame = () => {
        confetti({
          particleCount: 3,
          angle: 60,
          spread: 55,
          origin: { x: 0, y: 0.6 },
          colors: ['#16a34a', '#22c55e', '#4ade80', '#fbbf24']
        });
        confetti({
          particleCount: 3,
          angle: 120,
          spread: 55,
          origin: { x: 1, y: 0.6 },
          colors: ['#16a34a', '#22c55e', '#4ade80', '#fbbf24']
        });

        if (Date.now() < end) {
          requestAnimationFrame(frame);
        }
      };
      frame();
    }
  }, [success]);

  const loadSurvey = async () => {
    try {
      const response = await surveysAPI.getOnePublic(params.id as string);
      setSurvey(response.data);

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

    const voted = localStorage.getItem(`voted_${params.id}`);
    if (voted) {
      toast.error('Vous avez déjà répondu à ce sondage');
      setSubmitting(false);
      return;
    }

    const unanswered = survey.questions.filter((q: Question) => {
      return !answers[q.id] || answers[q.id].length === 0;
    });

    if (unanswered.length > 0) {
      toast.error('Veuillez répondre à toutes les questions');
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
      localStorage.setItem(`voted_${params.id}`, 'true');
      setSuccess(true);

      if (survey.showResultsPublicly) {
        setTimeout(() => {
          router.push(`/s/${params.id}/results`);
        }, 3000);
      }
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Erreur lors de la soumission');
    } finally {
      setSubmitting(false);
    }
  };

  const copyLink = async () => {
    await navigator.clipboard.writeText(window.location.href);
    toast.success('Lien copié !');
  };

  // Calculate progress
  const answeredCount = survey?.questions?.filter((q: Question) =>
    answers[q.id] && answers[q.id].length > 0
  ).length || 0;
  const totalQuestions = survey?.questions?.length || 0;
  const progress = totalQuestions > 0 ? (answeredCount / totalQuestions) * 100 : 0;

  const renderQuestion = (question: Question, index: number) => {
    const isAnswered = answers[question.id]?.length > 0;

    return (
      <motion.div
        key={question.id}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.1, duration: 0.4 }}
      >
        <Card className={`transition-all duration-300 ${isAnswered ? 'border-primary/50 bg-primary/5' : ''}`}>
          <CardContent className="p-4 md:p-6">
            {/* Question header */}
            <div className="flex items-start gap-3 mb-4">
              <span className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${
                isAnswered ? 'bg-primary text-white' : 'bg-gray-100 text-gray-600'
              }`}>
                {index + 1}
              </span>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900 text-lg">
                  {question.text}
                </h3>
                <Badge variant="outline" className="mt-1 text-xs">
                  {question.type === QuestionType.YES_NO && 'Oui / Non'}
                  {question.type === QuestionType.SINGLE_CHOICE && 'Choix unique'}
                  {question.type === QuestionType.MULTIPLE_CHOICE && 'Choix multiple'}
                  {question.type === QuestionType.SCALE_1_5 && 'Échelle 1-5'}
                </Badge>
              </div>
              {isAnswered && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="flex-shrink-0"
                >
                  <CheckCircle className="w-5 h-5 text-primary" />
                </motion.div>
              )}
            </div>

            {/* Question content */}
            <div className="ml-11">
              {renderQuestionContent(question)}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    );
  };

  const renderQuestionContent = (question: Question) => {
    switch (question.type) {
      case QuestionType.YES_NO:
        return (
          <div className="grid grid-cols-2 gap-3">
            {['Oui', 'Non'].map((option) => {
              const isSelected = answers[question.id]?.includes(option);
              return (
                <motion.button
                  key={option}
                  type="button"
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleAnswer(question.id, option)}
                  className={`p-4 rounded-xl border-2 font-medium transition-all ${
                    isSelected
                      ? 'border-primary bg-primary text-white shadow-md'
                      : 'border-gray-200 hover:border-primary/50 hover:bg-gray-50'
                  }`}
                >
                  {option === 'Oui' ? '👍' : '👎'} {option}
                </motion.button>
              );
            })}
          </div>
        );

      case QuestionType.SINGLE_CHOICE:
        return (
          <div className="space-y-2">
            {question.options.map((option) => {
              const isSelected = answers[question.id]?.includes(option);
              return (
                <motion.button
                  key={option}
                  type="button"
                  whileTap={{ scale: 0.99 }}
                  onClick={() => handleAnswer(question.id, option)}
                  className={`w-full p-4 rounded-xl border-2 text-left transition-all flex items-center gap-3 ${
                    isSelected
                      ? 'border-primary bg-primary/10'
                      : 'border-gray-200 hover:border-primary/50 hover:bg-gray-50'
                  }`}
                >
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
                    isSelected ? 'border-primary bg-primary' : 'border-gray-300'
                  }`}>
                    {isSelected && <div className="w-2 h-2 rounded-full bg-white" />}
                  </div>
                  <span className={`flex-1 ${isSelected ? 'text-primary font-medium' : 'text-gray-700'}`}>
                    {option}
                  </span>
                </motion.button>
              );
            })}
          </div>
        );

      case QuestionType.MULTIPLE_CHOICE:
        return (
          <div className="space-y-2">
            <p className="text-xs text-gray-500 mb-3">Plusieurs réponses possibles</p>
            {question.options.map((option) => {
              const isSelected = answers[question.id]?.includes(option);
              return (
                <motion.button
                  key={option}
                  type="button"
                  whileTap={{ scale: 0.99 }}
                  onClick={() => handleAnswer(question.id, option, true)}
                  className={`w-full p-4 rounded-xl border-2 text-left transition-all flex items-center gap-3 ${
                    isSelected
                      ? 'border-primary bg-primary/10'
                      : 'border-gray-200 hover:border-primary/50 hover:bg-gray-50'
                  }`}
                >
                  <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-colors ${
                    isSelected ? 'border-primary bg-primary' : 'border-gray-300'
                  }`}>
                    {isSelected && (
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    )}
                  </div>
                  <span className={`flex-1 ${isSelected ? 'text-primary font-medium' : 'text-gray-700'}`}>
                    {option}
                  </span>
                </motion.button>
              );
            })}
          </div>
        );

      case QuestionType.SCALE_1_5:
        const selectedValue = answers[question.id]?.[0] ? parseInt(answers[question.id][0]) : 0;
        return (
          <div className="space-y-4">
            {/* Stars */}
            <div className="flex justify-center gap-2">
              {[1, 2, 3, 4, 5].map((num) => (
                <motion.button
                  key={num}
                  type="button"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleAnswer(question.id, num.toString())}
                  className="p-1 transition-colors"
                >
                  <Star
                    className={`w-10 h-10 md:w-12 md:h-12 transition-colors ${
                      num <= selectedValue
                        ? 'fill-yellow-400 text-yellow-400'
                        : 'fill-gray-200 text-gray-200 hover:fill-yellow-200 hover:text-yellow-200'
                    }`}
                  />
                </motion.button>
              ))}
            </div>
            {/* Labels */}
            <div className="flex justify-between text-xs text-gray-500 px-2">
              <span>Pas du tout</span>
              <span>Beaucoup</span>
            </div>
            {/* Number buttons as alternative */}
            <div className="flex justify-center gap-2">
              {[1, 2, 3, 4, 5].map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => handleAnswer(question.id, num.toString())}
                  className={`w-10 h-10 rounded-full font-semibold text-sm transition-all ${
                    selectedValue === num
                      ? 'bg-primary text-white shadow-md'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {num}
                </button>
              ))}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-green-50/50 to-white flex items-center justify-center">
        <div className="text-center space-y-4">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            className="w-12 h-12 border-3 border-primary border-t-transparent rounded-full mx-auto"
          />
          <p className="text-gray-600 font-medium">Chargement du sondage...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error && !survey) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-green-50/50 to-white flex items-center justify-center p-4">
        <Card className="max-w-md w-full">
          <CardContent className="p-8 text-center space-y-4">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto">
              <AlertCircle className="w-8 h-8 text-red-500" />
            </div>
            <h2 className="text-xl font-bold text-gray-900">Sondage non disponible</h2>
            <p className="text-gray-600">{error}</p>
            <Link href="/sondages">
              <Button variant="outline">
                <Home className="w-4 h-4 mr-2" />
                Voir les sondages
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Success state
  if (success) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-green-50/50 to-white flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Card className="max-w-md w-full">
            <CardContent className="p-8 text-center space-y-6">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto"
              >
                <CheckCircle className="w-10 h-10 text-green-600" />
              </motion.div>

              <div className="space-y-2">
                <h2 className="text-2xl font-bold text-gray-900">Merci !</h2>
                <p className="text-gray-600">
                  Votre réponse a été enregistrée de manière anonyme.
                </p>
              </div>

              {survey.showResultsPublicly ? (
                <div className="space-y-3">
                  <p className="text-sm text-gray-500">
                    Redirection vers les résultats...
                  </p>
                  <div className="w-full bg-gray-200 rounded-full h-1.5 overflow-hidden">
                    <motion.div
                      className="h-full bg-primary rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: '100%' }}
                      transition={{ duration: 3 }}
                    />
                  </div>
                  <Button
                    onClick={() => router.push(`/s/${params.id}/results`)}
                    className="w-full"
                  >
                    <BarChart3 className="w-4 h-4 mr-2" />
                    Voir les résultats maintenant
                  </Button>
                </div>
              ) : (
                <div className="space-y-3">
                  <p className="text-sm text-gray-500">
                    Les résultats seront disponibles prochainement.
                  </p>
                  <Link href="/sondages">
                    <Button variant="outline" className="w-full">
                      <Home className="w-4 h-4 mr-2" />
                      Voir d'autres sondages
                    </Button>
                  </Link>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    );
  }

  // Main survey form
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50/50 to-white">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-40">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <Link href="/" className="font-bold text-xl text-primary">
              Opino
            </Link>
            <Badge className="bg-green-100 text-green-700 border-green-200">
              <Shield className="w-3 h-3 mr-1" />
              100% anonyme
            </Badge>
          </div>
        </div>
      </header>

      {/* Progress bar */}
      <div className="sticky top-[57px] z-30 bg-white border-b">
        <div className="container mx-auto px-4 py-2">
          <div className="flex items-center justify-between text-sm text-gray-600 mb-1">
            <span>Question {answeredCount}/{totalQuestions}</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-primary rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>
      </div>

      <main className="container mx-auto px-4 py-6 md:py-10">
        <div className="max-w-2xl mx-auto space-y-6">

          {/* Survey header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center space-y-3"
          >
            {survey.category && (
              <Badge variant="secondary">{survey.category}</Badge>
            )}
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
              {survey.title}
            </h1>
            {survey.description && (
              <p className="text-gray-600">{survey.description}</p>
            )}
          </motion.div>

          {/* Questions */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {survey.questions.map((question: Question, index: number) =>
              renderQuestion(question, index)
            )}

            {/* Submit button */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="pt-4"
            >
              <Button
                type="submit"
                size="lg"
                className="w-full py-6 text-lg shadow-lg"
                disabled={submitting || progress < 100}
              >
                {submitting ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="w-5 h-5 border-2 border-white border-t-transparent rounded-full mr-2"
                    />
                    Envoi en cours...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5 mr-2" />
                    Envoyer ma réponse
                  </>
                )}
              </Button>

              {progress < 100 && (
                <p className="text-center text-sm text-gray-500 mt-2">
                  Répondez à toutes les questions pour soumettre
                </p>
              )}
            </motion.div>
          </form>

          {/* Share section */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <Card className="bg-gray-50 border-dashed">
              <CardContent className="p-4">
                <p className="text-sm text-gray-600 text-center mb-3">
                  Partagez ce sondage
                </p>
                <div className="flex flex-wrap justify-center gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={copyLink}
                  >
                    <Copy className="w-4 h-4 mr-1" />
                    Copier
                  </Button>
                  <a
                    href={`https://wa.me/?text=${encodeURIComponent(`${survey.title}\n${window.location.href}`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button type="button" size="sm" className="bg-green-500 hover:bg-green-600">
                      <MessageCircle className="w-4 h-4 mr-1" />
                      WhatsApp
                    </Button>
                  </a>
                  <a
                    href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(survey.title)}&url=${encodeURIComponent(window.location.href)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button type="button" size="sm" className="bg-black hover:bg-gray-800">
                      <svg viewBox="0 0 24 24" className="w-4 h-4 mr-1 fill-current">
                        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                      </svg>
                      X
                    </Button>
                  </a>
                </div>
              </CardContent>
            </Card>
          </motion.div>

        </div>
      </main>
    </div>
  );
}
