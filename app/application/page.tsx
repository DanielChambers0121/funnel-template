'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/Button';
import { Input } from '@/components/Input';
import { useRouter } from 'next/navigation';
import { Check, ChevronRight } from 'lucide-react';

export default function Application() {
    const [step, setStep] = useState(0);
    const [answers, setAnswers] = useState<Record<string, string>>({});
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleOptionSelect = (key: string, value: string) => {
        setAnswers((prev) => ({ ...prev, [key]: value }));
        setTimeout(() => setStep(step + 1), 300);
    };

    const handleInputCheck = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setAnswers((prev) => ({ ...prev, [name]: value }));
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await fetch('/api/application', {
                method: 'POST',
                body: JSON.stringify(answers),
                headers: { 'Content-Type': 'application/json' }
            });
            if (res.ok) {
                router.push('/booking');
            } else {
                alert('Something went wrong. Please try again.');
            }
        } catch (err) {
            alert('Error submitting application');
        } finally {
            setLoading(false);
        }
    };

    const questions = [
        {
            id: 'goal',
            question: 'What is your primary goal with property investing?',
            options: ['Replace my 9-5 income', 'Build long-term wealth', 'Just looking for a side hustle', 'I already have a portfolio']
        },
        {
            id: 'experience',
            question: 'Do you currently have any property experience?',
            options: ['None at all', 'I own my own home', 'I have 1-2 investment properties', 'I am an experienced investor']
        },
        {
            id: 'commitment',
            question: 'Are you ready to invest time and capital into your education?',
            options: ['Yes, I am ready to start now', 'I am researching', 'No, I am not ready']
        }
    ];

    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-background text-foreground bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-secondary to-background">
            <div className="w-full max-w-lg">
                <div className="mb-8 text-center">
                    <h1 className="text-2xl font-bold uppercase tracking-widest text-primary mb-2">Application</h1>
                    <div className="h-1 w-24 bg-primary mx-auto"></div>
                    <p className="mt-4 text-muted text-sm">Step {step + 1} of {questions.length + 1}</p>
                </div>

                <div className="bg-secondary/50 border border-border p-8 rounded-xl shadow-2xl backdrop-blur-sm min-h-[400px] flex flex-col justify-center">
                    <AnimatePresence mode="wait">
                        {step < questions.length ? (
                            <motion.div
                                key={step}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.3 }}
                                className="space-y-6"
                            >
                                <h2 className="text-xl md:text-2xl font-semibold text-center leading-relaxed">
                                    {questions[step].question}
                                </h2>
                                <div className="space-y-3">
                                    {questions[step].options.map((opt) => (
                                        <button
                                            key={opt}
                                            onClick={() => handleOptionSelect(questions[step].id, opt)}
                                            className="w-full p-4 text-left rounded-lg border border-border bg-background hover:border-primary hover:bg-primary/5 transition-all duration-200 flex items-center justify-between group"
                                        >
                                            <span className="text-muted group-hover:text-foreground transition-colors">{opt}</span>
                                            <ChevronRight className="w-4 h-4 text-muted group-hover:text-primary opacity-0 group-hover:opacity-100 transition-all" />
                                        </button>
                                    ))}
                                </div>
                            </motion.div>
                        ) : (
                            <motion.div
                                key="contact"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="space-y-6"
                            >
                                <h2 className="text-2xl font-semibold text-center mb-6">Where should we send your results?</h2>
                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <Input
                                        name="name"
                                        placeholder="Full Name"
                                        required
                                        onChange={handleInputCheck}
                                    />
                                    <Input
                                        name="email"
                                        type="email"
                                        placeholder="Email Address"
                                        required
                                        onChange={handleInputCheck}
                                    />
                                    <Input
                                        name="phone"
                                        type="tel"
                                        placeholder="Phone Number"
                                        required
                                        onChange={handleInputCheck}
                                    />
                                    <Button type="submit" fullWidth disabled={loading}>
                                        {loading ? 'Submitting...' : 'Submit Application'}
                                    </Button>
                                </form>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
}
