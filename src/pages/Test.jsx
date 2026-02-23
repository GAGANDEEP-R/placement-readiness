import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { CheckCircle2, Circle, RefreshCw, AlertTriangle, Ship } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const TESTS = [
    { id: 'jd-val', label: 'JD required validation works', hint: 'Submit an empty form.' },
    { id: 'jd-short', label: 'Short JD warning shows for <200 chars', hint: 'Submit 1-199 characters.' },
    { id: 'skills-group', label: 'Skills extraction groups correctly', hint: 'Check categories like "Languages", "Core CS".' },
    { id: 'round-map', label: 'Round mapping changes based on company + skills', hint: 'Try "Google" vs "Startup".' },
    { id: 'score-det', label: 'Score calculation is deterministic', hint: 'Same JD should yield same score.' },
    { id: 'skill-live', label: 'Skill toggles update score live', hint: 'Click skills on results page to toggle know/practice.' },
    { id: 'persist-ref', label: 'Changes persist after refresh', hint: 'Refresh the results page.' },
    { id: 'hist-save', label: 'History saves and loads correctly', hint: 'Go to Assessments tab History.' },
    { id: 'export-copy', label: 'Export buttons copy the correct content', hint: 'Click TXT download/copy.' },
    { id: 'no-errors', label: 'No console errors on core pages', hint: 'Open devtools F12 and browse.' },
];

export default function TestPage() {
    const navigate = useNavigate();
    const [checkedState, setCheckedState] = useState(() => {
        const saved = localStorage.getItem('prp_checklist');
        return saved ? JSON.parse(saved) : {};
    });

    useEffect(() => {
        localStorage.setItem('prp_checklist', JSON.stringify(checkedState));
    }, [checkedState]);

    const toggleCheck = (id) => {
        setCheckedState(prev => ({ ...prev, [id]: !prev[id] }));
    };

    const resetChecklist = () => {
        if (confirm("Reset the entire checklist?")) {
            setCheckedState({});
        }
    };

    const passedCount = Object.values(checkedState).filter(Boolean).length;
    const isComplete = passedCount === TESTS.length;

    return (
        <div className="max-w-4xl mx-auto space-y-6 pb-12">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-gray-900">Pre-launch Testing</h1>
                    <p className="text-gray-500 mt-2">Verify all core features before shipping.</p>
                </div>
                <div className="flex items-center gap-3">
                    <button
                        onClick={resetChecklist}
                        className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors shadow-sm"
                    >
                        <RefreshCw className="w-4 h-4" />
                        Reset checklist
                    </button>
                    <button
                        onClick={() => navigate('/prp/08-ship')}
                        disabled={!isComplete}
                        className={`flex items-center gap-2 px-6 py-2 font-medium rounded-lg transition-all shadow-sm ${isComplete
                                ? "bg-green-600 hover:bg-green-700 text-white cursor-pointer"
                                : "bg-gray-200 text-gray-500 cursor-not-allowed border border-gray-300"
                            }`}
                    >
                        <Ship className="w-4 h-4" />
                        Ship Project
                    </button>
                </div>
            </div>

            <Card className={isComplete ? "border-green-200 bg-green-50/30" : "border-gray-200"}>
                <CardHeader className="border-b border-gray-100 bg-gray-50/50 flex flex-row items-center justify-between">
                    <div>
                        <CardTitle className="text-xl">Tests Passed: {passedCount} / {TESTS.length}</CardTitle>
                        {!isComplete && (
                            <CardDescription className="flex items-center gap-1 mt-1 text-amber-600 font-medium">
                                <AlertTriangle className="w-4 h-4 inline" /> Fix issues before shipping.
                            </CardDescription>
                        )}
                        {isComplete && (
                            <CardDescription className="flex items-center gap-1 mt-1 text-green-600 font-medium">
                                <CheckCircle2 className="w-4 h-4 inline" /> Ready to ship!
                            </CardDescription>
                        )}
                    </div>
                </CardHeader>
                <CardContent className="pt-6">
                    <div className="space-y-3">
                        {TESTS.map((test) => {
                            const isChecked = !!checkedState[test.id];
                            return (
                                <div
                                    key={test.id}
                                    className={`flex items-start gap-3 p-3 rounded-lg border transition-colors cursor-pointer ${isChecked ? "bg-green-50/50 border-green-200" : "bg-white border-gray-200 hover:border-gray-300"
                                        }`}
                                    onClick={() => toggleCheck(test.id)}
                                >
                                    <div className="mt-0.5 flex-shrink-0">
                                        {isChecked ? (
                                            <CheckCircle2 className="w-5 h-5 text-green-500" />
                                        ) : (
                                            <Circle className="w-5 h-5 text-gray-300" />
                                        )}
                                    </div>
                                    <div>
                                        <p className={`font-medium ${isChecked ? "text-gray-900 line-through opacity-70" : "text-gray-900"}`}>
                                            {test.label}
                                        </p>
                                        <p className="text-xs text-gray-500 mt-1">
                                            <span className="font-semibold opacity-70">How to test:</span> {test.hint}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
