import { useState, useEffect } from "react";
import { getHistory } from "../lib/analyzer";
import { Card, CardContent } from "../components/ui/card";
import { ChevronRight, Calendar, Building, Code, SearchX, AlertTriangle } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function HistoryPage() {
    const [history, setHistory] = useState([]);
    const [hasCorruption, setHasCorruption] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const { entries, hasCorrupted } = getHistory();
        setHistory(entries);
        setHasCorruption(hasCorrupted);
    }, []);

    const handleOpenResult = (id) => {
        navigate('/practice', { state: { resultId: id } });
    };

    const getActiveCategoriesCount = (extractedSkills) => {
        if (!extractedSkills) return 0;
        return Object.values(extractedSkills).filter(arr => arr && arr.length > 0).length;
    };

    return (
        <div className="max-w-4xl mx-auto space-y-6 pb-10">
            <div>
                <h1 className="text-3xl font-bold tracking-tight text-gray-900">Analysis History</h1>
                <p className="text-gray-500 mt-2">View your previously analyzed job descriptions and generated plans.</p>
            </div>

            {hasCorruption && (
                <div className="bg-amber-50 border border-amber-200 text-amber-800 px-4 py-3 rounded-lg flex items-start gap-3 mb-6">
                    <AlertTriangle className="h-5 w-5 text-amber-500 flex-shrink-0 mt-0.5" />
                    <p className="text-sm font-medium">One or more saved entries couldn't be loaded or were from an older incompatible version. Please create a new analysis if needed.</p>
                </div>
            )}

            {history.length === 0 ? (
                <div className="text-center py-20 bg-white border border-dashed border-gray-300 rounded-xl">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gray-100">
                        <SearchX className="h-6 w-6 text-gray-600" />
                    </div>
                    <h3 className="mt-4 text-sm font-semibold text-gray-900">No history found</h3>
                    <p className="mt-1 text-sm text-gray-500">You haven't analyzed any valid job descriptions yet.</p>
                    <button
                        onClick={() => navigate('/practice')}
                        className="mt-6 inline-flex items-center rounded-md bg-primary px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-primary-dark"
                    >
                        Start Analysis
                    </button>
                </div>
            ) : (
                <div className="space-y-4">
                    {history.map((entry) => (
                        <Card
                            key={entry.id}
                            className="hover:border-primary/50 hover:shadow-md transition-all cursor-pointer group"
                            onClick={() => handleOpenResult(entry.id)}
                        >
                            <CardContent className="p-5 flex items-center justify-between">
                                <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8">
                                    <div className="flex flex-col">
                                        <span className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1 flex items-center">
                                            <Calendar className="h-3.5 w-3.5 mr-1" />
                                            {new Date(entry.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                                        </span>
                                        <h3 className="text-lg font-bold text-gray-900 group-hover:text-primary transition-colors">
                                            {entry.company || "Unknown Company"}
                                        </h3>
                                    </div>

                                    <div className="hidden md:block h-10 w-px bg-gray-200"></div>

                                    <div className="flex flex-col">
                                        <span className="text-sm font-medium text-gray-600 flex items-center">
                                            <Code className="h-4 w-4 mr-1.5 text-gray-400" />
                                            {entry.role || "Role Not Specified"}
                                        </span>
                                        <span className="text-sm text-gray-500 mt-0.5 truncate max-w-[200px]">
                                            {getActiveCategoriesCount(entry.extractedSkills)} Categories Detected
                                        </span>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4">
                                    <div className="flex flex-col items-end">
                                        <span className="text-xs text-gray-500 font-medium">Score</span>
                                        <span className="text-xl font-bold text-primary">{entry.finalScore !== undefined ? entry.finalScore : entry.baseScore}</span>
                                    </div>
                                    <ChevronRight className="h-5 w-5 text-gray-300 group-hover:text-primary transition-colors" />
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
}
