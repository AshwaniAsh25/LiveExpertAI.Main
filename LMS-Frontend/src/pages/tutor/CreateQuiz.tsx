import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
    LucideArrowLeft,
    LucidePlus,
    LucideTrash2,
    LucideGripVertical,
    LucideCheck,
    LucideX,
    LucideClock,
    LucideUsers,
    LucideEye
} from 'lucide-react';
import { Button } from '@/components/common/Button';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'react-hot-toast';

const quizSchema = z.object({
    title: z.string().min(5, 'Title must be at least 5 characters'),
    description: z.string().min(20, 'Description must be at least 20 characters'),
    subject: z.string().min(1, 'Please select a subject'),
    quizType: z.enum(['public', 'private']),
    targetUsername: z.string().optional(),
    duration: z.number().min(5, 'Minimum 5 minutes'),
    passingScore: z.number().min(1).max(100),
    randomizeQuestions: z.boolean(),
    showAnswers: z.boolean(),
    allowMultipleAttempts: z.boolean(),
});

type QuizForm = z.infer<typeof quizSchema>;

interface Question {
    id: string;
    type: 'multiple-choice' | 'true-false' | 'short-answer';
    question: string;
    options?: string[];
    correctAnswer: string | number;
    points: number;
    explanation?: string;
}

const CreateQuiz = () => {
    const navigate = useNavigate();
    const [questions, setQuestions] = useState<Question[]>([]);
    const [showQuestionModal, setShowQuestionModal] = useState(false);
    const [editingQuestion, setEditingQuestion] = useState<Question | null>(null);

    const {
        register,
        handleSubmit,
        watch,
        formState: { errors },
    } = useForm<QuizForm>({
        resolver: zodResolver(quizSchema),
        defaultValues: {
            quizType: 'public',
            duration: 30,
            passingScore: 70,
            randomizeQuestions: false,
            showAnswers: true,
            allowMultipleAttempts: true,
        },
    });

    const quizType = watch('quizType');

    const onSubmit = async (data: QuizForm) => {
        if (questions.length === 0) {
            toast.error('Please add at least one question');
            return;
        }

        try {
            // TODO: API call
            await new Promise(resolve => setTimeout(resolve, 1500));

            console.log('Quiz Data:', { ...data, questions });
            toast.success('Quiz created successfully!');
            navigate('/tutor/quizzes');
        } catch (error) {
            toast.error('Failed to create quiz');
        }
    };

    const saveDraft = () => {
        toast.success('Draft saved!');
    };

    const addQuestion = (question: Question) => {
        if (editingQuestion) {
            setQuestions(questions.map(q => q.id === editingQuestion.id ? question : q));
            toast.success('Question updated!');
        } else {
            setQuestions([...questions, { ...question, id: Date.now().toString() }]);
            toast.success('Question added!');
        }
        setShowQuestionModal(false);
        setEditingQuestion(null);
    };

    const deleteQuestion = (id: string) => {
        setQuestions(questions.filter(q => q.id !== id));
        toast.success('Question deleted');
    };

    const editQuestion = (question: Question) => {
        setEditingQuestion(question);
        setShowQuestionModal(true);
    };

    const totalPoints = questions.reduce((sum, q) => sum + q.points, 0);

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <button
                        onClick={() => navigate('/tutor/quizzes')}
                        className="p-2 hover:bg-muted rounded-xl transition-colors"
                    >
                        <LucideArrowLeft className="w-5 h-5" />
                    </button>
                    <div>
                        <h1 className="text-3xl font-bold">Create New Quiz</h1>
                        <p className="text-muted-foreground text-sm mt-1">
                            Test your students' knowledge
                        </p>
                    </div>
                </div>
                <Button
                    onClick={saveDraft}
                    variant="outline"
                    className="rounded-2xl px-6"
                >
                    Save Draft
                </Button>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {/* Quiz Information */}
                <div className="bg-card border rounded-[32px] p-8 space-y-6">
                    <h2 className="text-xl font-bold">Quiz Information</h2>

                    {/* Title */}
                    <div>
                        <label className="block text-sm font-bold mb-2">Quiz Title *</label>
                        <input
                            {...register('title')}
                            placeholder="e.g., React Fundamentals Quiz"
                            className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 outline-none focus:border-primary transition-all"
                        />
                        {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title.message}</p>}
                    </div>

                    {/* Description */}
                    <div>
                        <label className="block text-sm font-bold mb-2">Description *</label>
                        <textarea
                            {...register('description')}
                            rows={3}
                            placeholder="Describe what this quiz covers..."
                            className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 outline-none focus:border-primary transition-all resize-none"
                        />
                        {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description.message}</p>}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Subject */}
                        <div>
                            <label className="block text-sm font-bold mb-2">Subject *</label>
                            <select
                                {...register('subject')}
                                className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 outline-none focus:border-primary transition-all"
                            >
                                <option value="">Select Subject</option>
                                <option value="programming">Programming</option>
                                <option value="design">Design</option>
                                <option value="business">Business</option>
                                <option value="mathematics">Mathematics</option>
                                <option value="science">Science</option>
                            </select>
                            {errors.subject && <p className="text-red-500 text-xs mt-1">{errors.subject.message}</p>}
                        </div>

                        {/* Quiz Type */}
                        <div>
                            <label className="block text-sm font-bold mb-2">Quiz Type *</label>
                            <select
                                {...register('quizType')}
                                className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 outline-none focus:border-primary transition-all"
                            >
                                <option value="public">Public (All Students)</option>
                                <option value="private">Private (Specific Student)</option>
                            </select>
                        </div>

                        {/* Target Username (if private) */}
                        {quizType === 'private' && (
                            <div className="md:col-span-2">
                                <label className="block text-sm font-bold mb-2">Target Student Username</label>
                                <input
                                    {...register('targetUsername')}
                                    placeholder="@username"
                                    className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 outline-none focus:border-primary transition-all"
                                />
                            </div>
                        )}

                        {/* Duration */}
                        <div>
                            <label className="block text-sm font-bold mb-2">Duration (minutes) *</label>
                            <input
                                {...register('duration', { valueAsNumber: true })}
                                type="number"
                                min="5"
                                placeholder="30"
                                className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 outline-none focus:border-primary transition-all"
                            />
                            {errors.duration && <p className="text-red-500 text-xs mt-1">{errors.duration.message}</p>}
                        </div>

                        {/* Passing Score */}
                        <div>
                            <label className="block text-sm font-bold mb-2">Passing Score (%) *</label>
                            <input
                                {...register('passingScore', { valueAsNumber: true })}
                                type="number"
                                min="1"
                                max="100"
                                placeholder="70"
                                className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 outline-none focus:border-primary transition-all"
                            />
                            {errors.passingScore && <p className="text-red-500 text-xs mt-1">{errors.passingScore.message}</p>}
                        </div>
                    </div>
                </div>

                {/* Questions Builder */}
                <div className="bg-card border rounded-[32px] p-8 space-y-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <h2 className="text-xl font-bold">Questions</h2>
                            <p className="text-sm text-muted-foreground mt-1">
                                {questions.length} questions • {totalPoints} total points
                            </p>
                        </div>
                        <Button
                            type="button"
                            onClick={() => {
                                setEditingQuestion(null);
                                setShowQuestionModal(true);
                            }}
                            className="rounded-2xl"
                        >
                            <LucidePlus className="w-4 h-4 mr-2" /> Add Question
                        </Button>
                    </div>

                    {questions.length > 0 ? (
                        <div className="space-y-3">
                            {questions.map((question, index) => (
                                <QuestionCard
                                    key={question.id}
                                    question={question}
                                    index={index}
                                    onEdit={() => editQuestion(question)}
                                    onDelete={() => deleteQuestion(question.id)}
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="py-12 text-center bg-muted/20 rounded-2xl border-dashed border-2">
                            <LucidePlus className="w-12 h-12 text-muted-foreground/30 mx-auto mb-3" />
                            <p className="text-sm text-muted-foreground">No questions added yet</p>
                        </div>
                    )}
                </div>

                {/* Settings */}
                <div className="bg-card border rounded-[32px] p-8 space-y-6">
                    <h2 className="text-xl font-bold">Quiz Settings</h2>

                    <div className="space-y-4">
                        <label className="flex items-center gap-3 cursor-pointer">
                            <input
                                {...register('randomizeQuestions')}
                                type="checkbox"
                                className="w-5 h-5 rounded border-gray-300 text-primary focus:ring-primary"
                            />
                            <div>
                                <span className="text-sm font-bold">Randomize Questions</span>
                                <p className="text-xs text-muted-foreground">Questions will appear in random order</p>
                            </div>
                        </label>

                        <label className="flex items-center gap-3 cursor-pointer">
                            <input
                                {...register('showAnswers')}
                                type="checkbox"
                                className="w-5 h-5 rounded border-gray-300 text-primary focus:ring-primary"
                            />
                            <div>
                                <span className="text-sm font-bold">Show Correct Answers</span>
                                <p className="text-xs text-muted-foreground">Display correct answers after submission</p>
                            </div>
                        </label>

                        <label className="flex items-center gap-3 cursor-pointer">
                            <input
                                {...register('allowMultipleAttempts')}
                                type="checkbox"
                                className="w-5 h-5 rounded border-gray-300 text-primary focus:ring-primary"
                            />
                            <div>
                                <span className="text-sm font-bold">Allow Multiple Attempts</span>
                                <p className="text-xs text-muted-foreground">Students can retake the quiz</p>
                            </div>
                        </label>
                    </div>
                </div>

                {/* Submit Buttons */}
                <div className="flex gap-4">
                    <Button
                        type="button"
                        variant="outline"
                        onClick={() => navigate('/tutor/quizzes')}
                        className="flex-1 rounded-2xl py-6"
                    >
                        Cancel
                    </Button>
                    <Button
                        type="submit"
                        className="flex-1 rounded-2xl py-6 font-bold shadow-lg shadow-primary/20"
                    >
                        <LucideCheck className="w-5 h-5 mr-2" /> Publish Quiz
                    </Button>
                </div>
            </form>

            {/* Question Modal */}
            {showQuestionModal && (
                <QuestionModal
                    question={editingQuestion}
                    onClose={() => {
                        setShowQuestionModal(false);
                        setEditingQuestion(null);
                    }}
                    onSave={addQuestion}
                />
            )}
        </div>
    );
};

// Question Card Component
const QuestionCard = ({ question, index, onEdit, onDelete }: any) => {
    return (
        <div className="bg-muted/30 border rounded-2xl p-6 group hover:border-primary transition-all">
            <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center shrink-0 font-bold text-sm">
                    {index + 1}
                </div>

                <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4 mb-3">
                        <h3 className="font-bold">{question.question}</h3>
                        <div className="flex items-center gap-2 shrink-0">
                            <button
                                onClick={onEdit}
                                className="p-2 hover:bg-white rounded-xl transition-colors"
                            >
                                <LucideEye className="w-4 h-4" />
                            </button>
                            <button
                                onClick={onDelete}
                                className="p-2 hover:bg-red-50 rounded-xl transition-colors"
                            >
                                <LucideTrash2 className="w-4 h-4 text-red-600" />
                            </button>
                        </div>
                    </div>

                    {question.type === 'multiple-choice' && question.options && (
                        <div className="space-y-2 mb-3">
                            {question.options.map((option: string, i: number) => (
                                <div
                                    key={i}
                                    className={`px-3 py-2 rounded-xl text-sm ${i === question.correctAnswer
                                            ? 'bg-green-100 text-green-900 font-bold'
                                            : 'bg-white'
                                        }`}
                                >
                                    {String.fromCharCode(65 + i)}. {option}
                                </div>
                            ))}
                        </div>
                    )}

                    {question.type === 'true-false' && (
                        <div className="flex gap-2 mb-3">
                            <span className={`px-4 py-2 rounded-xl text-sm ${question.correctAnswer === 'true'
                                    ? 'bg-green-100 text-green-900 font-bold'
                                    : 'bg-white'
                                }`}>
                                True
                            </span>
                            <span className={`px-4 py-2 rounded-xl text-sm ${question.correctAnswer === 'false'
                                    ? 'bg-green-100 text-green-900 font-bold'
                                    : 'bg-white'
                                }`}>
                                False
                            </span>
                        </div>
                    )}

                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <span className="px-3 py-1 bg-primary/10 text-primary rounded-full font-bold">
                            {question.type.replace('-', ' ').toUpperCase()}
                        </span>
                        <span>{question.points} points</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

// Question Modal Component
const QuestionModal = ({ question, onClose, onSave }: any) => {
    const [type, setType] = useState<'multiple-choice' | 'true-false' | 'short-answer'>(
        question?.type || 'multiple-choice'
    );
    const [questionText, setQuestionText] = useState(question?.question || '');
    const [options, setOptions] = useState<string[]>(question?.options || ['', '', '', '']);
    const [correctAnswer, setCorrectAnswer] = useState<string | number>(question?.correctAnswer ?? 0);
    const [points, setPoints] = useState(question?.points || 10);
    const [explanation, setExplanation] = useState(question?.explanation || '');

    const handleSave = () => {
        if (!questionText.trim()) {
            toast.error('Please enter a question');
            return;
        }

        if (type === 'multiple-choice' && options.some(opt => !opt.trim())) {
            toast.error('Please fill all options');
            return;
        }

        onSave({
            id: question?.id || Date.now().toString(),
            type,
            question: questionText,
            options: type === 'multiple-choice' ? options : undefined,
            correctAnswer,
            points,
            explanation,
        });
    };

    return (
        <>
            <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40" onClick={onClose} />
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="fixed inset-0 flex items-center justify-center z-50 p-6"
            >
                <div className="bg-white rounded-[40px] p-10 max-w-2xl w-full shadow-2xl max-h-[90vh] overflow-y-auto">
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-2xl font-bold">{question ? 'Edit' : 'Add'} Question</h2>
                        <button onClick={onClose} className="p-2 hover:bg-muted rounded-full">
                            <LucideX className="w-5 h-5" />
                        </button>
                    </div>

                    <div className="space-y-6">
                        {/* Question Type */}
                        <div>
                            <label className="block text-sm font-bold mb-2">Question Type</label>
                            <div className="grid grid-cols-3 gap-3">
                                {(['multiple-choice', 'true-false', 'short-answer'] as const).map((t) => (
                                    <button
                                        key={t}
                                        type="button"
                                        onClick={() => setType(t)}
                                        className={`p-3 rounded-2xl border-2 transition-all text-sm font-bold ${type === t
                                                ? 'border-primary bg-primary/5'
                                                : 'border-gray-200 hover:border-gray-300'
                                            }`}
                                    >
                                        {t.replace('-', ' ').split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Question Text */}
                        <div>
                            <label className="block text-sm font-bold mb-2">Question *</label>
                            <textarea
                                value={questionText}
                                onChange={(e) => setQuestionText(e.target.value)}
                                rows={3}
                                placeholder="Enter your question..."
                                className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 outline-none focus:border-primary transition-all resize-none"
                            />
                        </div>

                        {/* Options (Multiple Choice) */}
                        {type === 'multiple-choice' && (
                            <div>
                                <label className="block text-sm font-bold mb-2">Options *</label>
                                <div className="space-y-3">
                                    {options.map((option, i) => (
                                        <div key={i} className="flex items-center gap-3">
                                            <input
                                                type="radio"
                                                checked={correctAnswer === i}
                                                onChange={() => setCorrectAnswer(i)}
                                                className="w-5 h-5 text-primary"
                                            />
                                            <input
                                                value={option}
                                                onChange={(e) => {
                                                    const newOptions = [...options];
                                                    newOptions[i] = e.target.value;
                                                    setOptions(newOptions);
                                                }}
                                                placeholder={`Option ${String.fromCharCode(65 + i)}`}
                                                className="flex-1 px-4 py-3 rounded-2xl border-2 border-gray-200 outline-none focus:border-primary transition-all"
                                            />
                                        </div>
                                    ))}
                                </div>
                                <p className="text-xs text-muted-foreground mt-2">Select the correct answer</p>
                            </div>
                        )}

                        {/* True/False */}
                        {type === 'true-false' && (
                            <div>
                                <label className="block text-sm font-bold mb-2">Correct Answer *</label>
                                <div className="flex gap-3">
                                    <button
                                        type="button"
                                        onClick={() => setCorrectAnswer('true')}
                                        className={`flex-1 p-4 rounded-2xl border-2 transition-all font-bold ${correctAnswer === 'true'
                                                ? 'border-primary bg-primary/5'
                                                : 'border-gray-200 hover:border-gray-300'
                                            }`}
                                    >
                                        True
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setCorrectAnswer('false')}
                                        className={`flex-1 p-4 rounded-2xl border-2 transition-all font-bold ${correctAnswer === 'false'
                                                ? 'border-primary bg-primary/5'
                                                : 'border-gray-200 hover:border-gray-300'
                                            }`}
                                    >
                                        False
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* Short Answer */}
                        {type === 'short-answer' && (
                            <div>
                                <label className="block text-sm font-bold mb-2">Expected Answer *</label>
                                <input
                                    value={correctAnswer as string}
                                    onChange={(e) => setCorrectAnswer(e.target.value)}
                                    placeholder="Enter the expected answer..."
                                    className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 outline-none focus:border-primary transition-all"
                                />
                            </div>
                        )}

                        {/* Points */}
                        <div>
                            <label className="block text-sm font-bold mb-2">Points *</label>
                            <input
                                type="number"
                                value={points}
                                onChange={(e) => setPoints(Number(e.target.value))}
                                min="1"
                                className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 outline-none focus:border-primary transition-all"
                            />
                        </div>

                        {/* Explanation */}
                        <div>
                            <label className="block text-sm font-bold mb-2">Explanation (Optional)</label>
                            <textarea
                                value={explanation}
                                onChange={(e) => setExplanation(e.target.value)}
                                rows={2}
                                placeholder="Explain the correct answer..."
                                className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 outline-none focus:border-primary transition-all resize-none"
                            />
                        </div>

                        {/* Buttons */}
                        <div className="flex gap-3 pt-6 border-t">
                            <Button type="button" variant="outline" onClick={onClose} className="flex-1 rounded-2xl">
                                Cancel
                            </Button>
                            <Button type="button" onClick={handleSave} className="flex-1 rounded-2xl">
                                {question ? 'Update' : 'Add'} Question
                            </Button>
                        </div>
                    </div>
                </div>
            </motion.div>
        </>
    );
};

export default CreateQuiz;
