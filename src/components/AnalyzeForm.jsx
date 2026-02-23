import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "../components/ui/card";
import { analyzeJobDescription, saveToHistory } from "../lib/analyzer";
import { FileText, Building, Code, Search, Loader2, AlertTriangle } from "lucide-react";

export default function AnalyzeForm({ onAnalyzeComplete }) {
    const [company, setCompany] = useState("");
    const [role, setRole] = useState("");
    const [jdText, setJdText] = useState("");
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [warning, setWarning] = useState("");

    const handleAnalyze = (e) => {
        e.preventDefault();
        if (!jdText.trim()) return;

        if (jdText.trim().length < 200) {
            setWarning("This JD is too short to analyze deeply. Paste full JD for better output.");
            return;
        }
        setWarning("");

        setIsAnalyzing(true);

        // Simulate slight processing delay for effect
        setTimeout(() => {
            const result = analyzeJobDescription(company, role, jdText);
            saveToHistory(result);
            onAnalyzeComplete(result.id);
            setIsAnalyzing(false);
        }, 800);
    };

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight text-gray-900">Analyze Job Description</h1>
                <p className="text-gray-500 mt-2">Paste a job description to extract required skills and generate a personalized preparation plan.</p>
            </div>

            {warning && (
                <div className="bg-amber-50 border border-amber-200 text-amber-800 px-4 py-3 rounded-lg flex items-start gap-3">
                    <AlertTriangle className="h-5 w-5 text-amber-500 flex-shrink-0 mt-0.5" />
                    <p className="text-sm font-medium">{warning}</p>
                </div>
            )}

            <Card>
                <CardHeader>
                    <CardTitle>Job Details</CardTitle>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleAnalyze} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700 flex items-center">
                                    <Building className="h-4 w-4 mr-2 text-primary" />
                                    Company Name (Optional)
                                </label>
                                <input
                                    type="text"
                                    placeholder="e.g. Google, Amazon, Startup Inc"
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                                    value={company}
                                    onChange={(e) => setCompany(e.target.value)}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700 flex items-center">
                                    <Code className="h-4 w-4 mr-2 text-primary" />
                                    Role / Position (Optional)
                                </label>
                                <input
                                    type="text"
                                    placeholder="e.g. Frontend Engineer, Data Scientist"
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                                    value={role}
                                    onChange={(e) => setRole(e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700 flex items-center">
                                <FileText className="h-4 w-4 mr-2 text-primary" />
                                Job Description <span className="text-red-500 ml-1">*</span>
                            </label>
                            <textarea
                                required
                                rows={10}
                                placeholder="Paste the full job description text here..."
                                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all resize-y ${warning ? "border-amber-400 focus:ring-amber-400 focus:border-amber-400" : "border-gray-300"
                                    }`}
                                value={jdText}
                                onChange={(e) => {
                                    setJdText(e.target.value);
                                    if (warning) setWarning("");
                                }}
                            />
                            <p className="text-xs text-gray-500 mt-1">We'll scan this text for technical keywords and requirements. Minimum 200 characters.</p>
                        </div>

                        <div className="pt-2 flex justify-end">
                            <button
                                type="submit"
                                disabled={!jdText.trim() || isAnalyzing}
                                className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-sm font-medium rounded-lg text-white bg-primary hover:bg-primary-dark transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
                            >
                                {isAnalyzing ? (
                                    <>
                                        <Loader2 className="animate-spin -ml-1 mr-2 h-5 w-5" />
                                        Analyzing...
                                    </>
                                ) : (
                                    <>
                                        <Search className="-ml-1 mr-2 h-5 w-5" />
                                        Analyze Requirements
                                    </>
                                )}
                            </button>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}
