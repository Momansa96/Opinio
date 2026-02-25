'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { surveysAPI } from '@/lib/api';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { AdminHeader } from '@/components/admin/admin-header';
import { toast } from 'sonner';
import {
  Plus,
  Trash2,
  HelpCircle,
  CheckSquare,
  List,
  Star,
  ThumbsUp,
  GripVertical,
  X,
  Eye,
  Save,
  ArrowLeft,
  Settings2,
} from 'lucide-react';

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

const QUESTION_TYPES = [
  {
    value: QuestionType.YES_NO,
    label: 'Oui / Non',
    icon: ThumbsUp,
    description: 'Question binaire',
    color: 'text-green-600 bg-green-50 border-green-200',
    activeColor: 'text-green-700 bg-green-100 border-green-400 ring-2 ring-green-200',
  },
  {
    value: QuestionType.SINGLE_CHOICE,
    label: 'Choix unique',
    icon: CheckSquare,
    description: 'Une réponse',
    color: 'text-blue-600 bg-blue-50 border-blue-200',
    activeColor: 'text-blue-700 bg-blue-100 border-blue-400 ring-2 ring-blue-200',
  },
  {
    value: QuestionType.MULTIPLE_CHOICE,
    label: 'Choix multiple',
    icon: List,
    description: 'Plusieurs réponses',
    color: 'text-purple-600 bg-purple-50 border-purple-200',
    activeColor: 'text-purple-700 bg-purple-100 border-purple-400 ring-2 ring-purple-200',
  },
  {
    value: QuestionType.SCALE_1_5,
    label: 'Échelle 1-5',
    icon: Star,
    description: 'Note étoiles',
    color: 'text-yellow-600 bg-yellow-50 border-yellow-200',
    activeColor: 'text-yellow-700 bg-yellow-100 border-yellow-400 ring-2 ring-yellow-200',
  },
];

export default function NewSurveyPage() {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [showResultsPublicly, setShowResultsPublicly] = useState(true);
  const [questions, setQuestions] = useState<Question[]>([
    { text: '', type: QuestionType.YES_NO, options: [], order: 0 },
  ]);
  const [loading, setLoading] = useState(false);
  const [newOption, setNewOption] = useState<Record<number, string>>({});

  const addQuestion = () => {
    setQuestions([
      ...questions,
      { text: '', type: QuestionType.YES_NO, options: [], order: questions.length },
    ]);
  };

  const removeQuestion = (index: number) => {
    if (questions.length === 1) {
      toast.error('Vous devez avoir au moins une question');
      return;
    }
    setQuestions(questions.filter((_, i) => i !== index));
    toast.success('Question supprimée');
  };

  const updateQuestion = (index: number, field: keyof Question, value: any) => {
    const updated = [...questions];
    updated[index] = { ...updated[index], [field]: value };
    if (field === 'type' && !needsOptions(value)) {
      updated[index].options = [];
    }
    setQuestions(updated);
  };

  const addOption = (questionIndex: number) => {
    const optionText = newOption[questionIndex]?.trim();
    if (!optionText) return;
    const updated = [...questions];
    if (!updated[questionIndex].options.includes(optionText)) {
      updated[questionIndex].options = [...updated[questionIndex].options, optionText];
      setQuestions(updated);
      setNewOption({ ...newOption, [questionIndex]: '' });
    } else {
      toast.error('Cette option existe déjà');
    }
  };

  const removeOption = (questionIndex: number, optionIndex: number) => {
    const updated = [...questions];
    updated[questionIndex].options = updated[questionIndex].options.filter(
      (_, i) => i !== optionIndex
    );
    setQuestions(updated);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    if (!title.trim()) {
      toast.error('Le titre est requis');
      setLoading(false);
      return;
    }
    if (questions.some((q) => !q.text.trim())) {
      toast.error('Toutes les questions doivent avoir un texte');
      setLoading(false);
      return;
    }
    const invalidChoiceQuestions = questions.filter(
      (q) => needsOptions(q.type) && q.options.length < 2
    );
    if (invalidChoiceQuestions.length > 0) {
      toast.error('Les questions à choix doivent avoir au moins 2 options');
      setLoading(false);
      return;
    }

    try {
      const data = {
        title,
        description,
        category,
        showResultsPublicly,
        questions: questions.map((q, idx) => ({ ...q, order: idx })),
      };
      await surveysAPI.create(data);
      toast.success('Sondage créé avec succès !');
      router.push('/admin/dashboard');
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Erreur lors de la création');
    } finally {
      setLoading(false);
    }
  };

  const needsOptions = (type: QuestionType) => {
    return type === QuestionType.SINGLE_CHOICE || type === QuestionType.MULTIPLE_CHOICE;
  };

  const getQuestionTypeConfig = (type: QuestionType) => {
    return QUESTION_TYPES.find((t) => t.value === type) || QUESTION_TYPES[0];
  };

  return (
    <div className="space-y-6">
      <AdminHeader />

      <form onSubmit={handleSubmit} className="space-y-6 max-w-3xl">
        {/* Step 1: General info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
        >
          <Card className="border-0 shadow-sm">
            <CardContent className="p-5 md:p-6 space-y-5">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Settings2 className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <h2 className="font-semibold text-gray-900">Informations générales</h2>
                  <p className="text-xs text-gray-500">Décrivez votre sondage</p>
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Titre *</Label>
                  <Input
                    id="title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Ex: Satisfaction utilisateur"
                    className="text-base"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Décrivez brièvement votre sondage..."
                    rows={3}
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="category">Catégorie</Label>
                    <Input
                      id="category"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      placeholder="Ex: Feedback, Tech..."
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Visibilité des résultats</Label>
                    <button
                      type="button"
                      onClick={() => setShowResultsPublicly(!showResultsPublicly)}
                      className={`w-full p-3 rounded-lg border-2 text-left flex items-center gap-3 transition-all ${
                        showResultsPublicly
                          ? 'border-primary bg-primary/5'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <Eye
                        className={`w-5 h-5 ${showResultsPublicly ? 'text-primary' : 'text-gray-400'}`}
                      />
                      <div className="flex-1">
                        <p
                          className={`text-sm font-medium ${showResultsPublicly ? 'text-primary' : 'text-gray-600'}`}
                        >
                          {showResultsPublicly ? 'Résultats publics' : 'Résultats privés'}
                        </p>
                      </div>
                      <div
                        className={`w-10 h-6 rounded-full transition-colors ${
                          showResultsPublicly ? 'bg-primary' : 'bg-gray-300'
                        }`}
                      >
                        <div
                          className={`w-4 h-4 bg-white rounded-full mt-1 transition-transform ${
                            showResultsPublicly ? 'translate-x-5' : 'translate-x-1'
                          }`}
                        />
                      </div>
                    </button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Step 2: Questions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="space-y-4"
        >
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <HelpCircle className="w-4 h-4 text-primary" />
            </div>
            <div>
              <h2 className="font-semibold text-gray-900">Questions ({questions.length})</h2>
              <p className="text-xs text-gray-500">Ajoutez vos questions au sondage</p>
            </div>
          </div>

          <AnimatePresence mode="popLayout">
            {questions.map((question, index) => {
              const typeConfig = getQuestionTypeConfig(question.type);
              const TypeIcon = typeConfig.icon;

              return (
                <motion.div
                  key={index}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Card className="border-0 shadow-sm overflow-hidden">
                    <CardContent className="p-0">
                      {/* Question header */}
                      <div className="bg-gray-50/80 px-4 py-3 border-b flex items-center gap-3">
                        <span className="w-7 h-7 rounded-full bg-primary text-white flex items-center justify-center text-xs font-bold shrink-0">
                          {index + 1}
                        </span>
                        <Badge className={`${typeConfig.color} border text-xs`}>
                          <TypeIcon className="w-3 h-3 mr-1" />
                          {typeConfig.label}
                        </Badge>
                        <div className="flex-1" />
                        {questions.length > 1 && (
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={() => removeQuestion(index)}
                            className="h-8 w-8 p-0 text-red-400 hover:text-red-600 hover:bg-red-50"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        )}
                      </div>

                      {/* Question content */}
                      <div className="p-4 md:p-5 space-y-4">
                        <div className="space-y-2">
                          <Label>Texte de la question *</Label>
                          <Input
                            value={question.text}
                            onChange={(e) => updateQuestion(index, 'text', e.target.value)}
                            placeholder="Ex: Êtes-vous satisfait de notre service ?"
                            className="text-base"
                            required
                          />
                        </div>

                        {/* Type selector */}
                        <div className="space-y-2">
                          <Label>Type de question</Label>
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                            {QUESTION_TYPES.map((type) => {
                              const Icon = type.icon;
                              const isSelected = question.type === type.value;
                              return (
                                <button
                                  key={type.value}
                                  type="button"
                                  onClick={() => updateQuestion(index, 'type', type.value)}
                                  className={`p-3 rounded-lg border text-center transition-all ${
                                    isSelected ? type.activeColor : type.color + ' hover:opacity-80'
                                  }`}
                                >
                                  <Icon className="w-5 h-5 mx-auto mb-1" />
                                  <p className="text-xs font-medium">{type.label}</p>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Options for choice questions */}
                        {needsOptions(question.type) && (
                          <div className="space-y-3">
                            <Label>Options de réponse</Label>
                            <div className="flex flex-wrap gap-2">
                              {question.options.map((option, optIndex) => (
                                <motion.div
                                  key={optIndex}
                                  initial={{ scale: 0 }}
                                  animate={{ scale: 1 }}
                                  exit={{ scale: 0 }}
                                  className="flex items-center gap-1.5 bg-gray-100 px-3 py-1.5 rounded-full"
                                >
                                  <span className="text-sm">{option}</span>
                                  <button
                                    type="button"
                                    onClick={() => removeOption(index, optIndex)}
                                    className="p-0.5 hover:bg-gray-200 rounded-full transition-colors"
                                  >
                                    <X className="w-3 h-3 text-gray-500" />
                                  </button>
                                </motion.div>
                              ))}
                            </div>
                            <div className="flex gap-2">
                              <Input
                                value={newOption[index] || ''}
                                onChange={(e) =>
                                  setNewOption({ ...newOption, [index]: e.target.value })
                                }
                                placeholder="Ajouter une option..."
                                onKeyPress={(e) => {
                                  if (e.key === 'Enter') {
                                    e.preventDefault();
                                    addOption(index);
                                  }
                                }}
                              />
                              <Button type="button" variant="outline" onClick={() => addOption(index)}>
                                <Plus className="w-4 h-4" />
                              </Button>
                            </div>
                            {question.options.length < 2 && (
                              <p className="text-xs text-amber-600">Ajoutez au moins 2 options</p>
                            )}
                          </div>
                        )}

                        {/* Preview for scale */}
                        {question.type === QuestionType.SCALE_1_5 && (
                          <div className="bg-gray-50 rounded-lg p-4">
                            <p className="text-xs text-gray-500 mb-2">Aperçu :</p>
                            <div className="flex justify-center gap-1">
                              {[1, 2, 3, 4, 5].map((num) => (
                                <Star
                                  key={num}
                                  className={`w-8 h-8 ${
                                    num <= 3
                                      ? 'fill-yellow-400 text-yellow-400'
                                      : 'fill-gray-200 text-gray-200'
                                  }`}
                                />
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Preview for yes/no */}
                        {question.type === QuestionType.YES_NO && (
                          <div className="bg-gray-50 rounded-lg p-4">
                            <p className="text-xs text-gray-500 mb-2">Aperçu :</p>
                            <div className="flex justify-center gap-3">
                              <div className="px-6 py-2 rounded-lg border-2 border-primary bg-primary text-white font-medium text-sm">
                                Oui
                              </div>
                              <div className="px-6 py-2 rounded-lg border-2 border-gray-200 text-gray-600 font-medium text-sm">
                                Non
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </AnimatePresence>

          {/* Add question */}
          <motion.button
            type="button"
            onClick={addQuestion}
            whileHover={{ scale: 1.005 }}
            whileTap={{ scale: 0.995 }}
            className="w-full py-4 border-2 border-dashed border-gray-300 rounded-xl text-gray-500 hover:border-primary hover:text-primary hover:bg-primary/5 transition-all flex items-center justify-center gap-2 bg-white"
          >
            <Plus className="w-5 h-5" />
            Ajouter une question
          </motion.button>
        </motion.div>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex flex-col sm:flex-row gap-3 pt-2 pb-4"
        >
          <Button
            type="button"
            variant="outline"
            size="lg"
            onClick={() => router.back()}
            className="flex-1"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Annuler
          </Button>
          <Button type="submit" size="lg" disabled={loading} className="flex-1">
            {loading ? (
              <>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  className="w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2"
                />
                Création...
              </>
            ) : (
              <>
                <Save className="w-4 h-4 mr-2" />
                Créer le sondage
              </>
            )}
          </Button>
        </motion.div>
      </form>
    </div>
  );
}
