import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardHeader, CardTitle, CardContent } from "../components/ui/card";
import { CheckCircle2, Target, CalendarDays, Key, Server, Hash, FileCode2, Copy, Download, ThumbsUp, AlertCircle, Building2, Users, Briefcase, Info } from "lucide-react";
import { saveToHistory } from "../lib/analyzer";

const CATEGORY_LABELS = {
    coreCS: "Core CS",
    languages: "Languages",
    web: "Web",
    data: "Data",
    cloud: "Cloud / DevOps",
    testing: "Testing",
    other: "Other Skills"
};

export default function ResultsView({ result: initialResult, onBack }) {
    const navigate = useNavigate();
    const [result, setResult] = useState(initialResult);
    const [skillConfidence, setSkillConfidence] = useState({});
    const [liveScore, setLiveScore] = useState(0);

    const handleStartDay1 = () => {
        alert("Day 1 Plan initiated! Head to Practice section to begin your tasks.");
        navigate("/dashboard");
    };

    // Initialize state from result
    useEffect(() => {
        if (initialResult) {
            setResult(initialResult);
            // Fallback for older entries just in case, though schema guarantees it
            const defaultMap = initialResult.skillConfidenceMap || {};

            setSkillConfidence(defaultMap);
            setLiveScore(initialResult.finalScore !== undefined ? initialResult.finalScore : initialResult.baseScore);
        }
    }, [initialResult]);

    // Recalculate score and save when confidence changes
    const toggleSkill = (skill) => {
        setSkillConfidence(prev => {
            const current = prev[skill];
            const next = current === "know" ? "practice" : "know";
            const newMap = { ...prev, [skill]: next };

            const base = result.baseScore;
            let adjustment = 0;

            Object.values(newMap).forEach(val => {
                if (val === "know") adjustment += 2;
                if (val === "practice") adjustment -= 2;
            });

            let updatedScore = base + adjustment;
            if (updatedScore > 100) updatedScore = 100;
            if (updatedScore < 0) updatedScore = 0;

            setLiveScore(updatedScore);

            // Save to localStorage immediately
            const updatedEntry = {
                ...result,
                skillConfidenceMap: newMap,
                finalScore: updatedScore
            };

            setResult(updatedEntry);
            saveToHistory(updatedEntry);

            return newMap;
        });
    };

    const copyToClipboard = (text, typeName) => {
        navigator.clipboard.writeText(text);
        alert(`${typeName} copied to clipboard!`);
    };

    const getPlanText = () => {
        if (!result.plan7Days) return "";
        return result.plan7Days.map(p => `${p.day} - ${p.focus}\nTasks:\n${p.tasks?.map(t => `- ${t}`).join('\n')}`).join("\n\n");
    };

    const getChecklistText = () => {
        if (!result.checklist) return "";
        let text = "";
        result.checklist.forEach(round => {
            text += `\n${round.roundTitle}\n`;
            round.items.forEach(item => text += `- ${item}\n`);
        });
        return text.trim();
    };

    const getQuestionsText = () => {
        if (!result.questions) return "";
        return result.questions.map((q, i) => `${i + 1}. ${q}`).join("\n");
    };

    const downloadAllTxt = () => {
        let skillText = "";
        Object.entries(result.extractedSkills || {}).forEach(([key, skills]) => {
            if (skills && skills.length > 0) {
                skillText += `${CATEGORY_LABELS[key] || key}: ${skills.join(", ")}\n`;
            }
        });

        const content = `
PLACEMENT PREPARATION PLAN
====================================
Company: ${result.company || "Unknown"}
Role: ${result.role || "Unknown"}
Readiness Score: ${liveScore}/100

SKILLS EXTRACTED:
${skillText}

7-DAY PREPARATION PLAN
------------------------------------
${getPlanText()}

ROUND-WISE CHECKLIST
------------------------------------
${getChecklistText()}

TOP 10 INTERVIEW QUESTIONS
------------------------------------
${getQuestionsText()}
    `.trim();

        const blob = new Blob([content], { type: "text/plain" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `Placement_Plan_${result.company || "General"}.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    if (!result) return null;

    const weakSkills = Object.entries(skillConfidence)
        .filter(([_, val]) => val === "practice")
        .map(([skill]) => skill)
        .slice(0, 3);

    // Filter empty skill categories
    const activeSkillCategories = Object.entries(result.extractedSkills || {})
        .filter(([_, skills]) => skills && skills.length > 0);

    return (
        <div className="max-w-6xl mx-auto space-y-6 pb-12">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <button
                        onClick={onBack}
                        className="text-sm text-gray-500 hover:text-primary mb-2 flex items-center"
                    >
                        ← Back to Analyzer
                    </button>
                    <h1 className="text-3xl font-bold tracking-tight text-gray-900">
                        Analysis Results
                    </h1>
                    <div className="flex items-center gap-2 mt-2">
                        <button onClick={downloadAllTxt} className="text-xs flex items-center bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1.5 rounded-md font-medium transition-colors">
                            <Download className="h-3.5 w-3.5 mr-1" /> Download as TXT
                        </button>
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <div className="flex flex-col items-end">
                        <span className="text-sm font-medium text-gray-500">Live Readiness Score</span>
                        <div className="flex items-baseline gap-1">
                            <span className="text-4xl font-extrabold text-primary transition-all">{liveScore}</span>
                            <span className="text-sm text-gray-500">/100</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Company Intel Block */}
            {result.companyIntel && result.company && (
                <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-100">
                    <CardHeader className="pb-3">
                        <CardTitle className="flex items-center gap-2 text-blue-900">
                            <Building2 className="h-5 w-5 text-blue-600" />
                            Company Intel: {result.company}
                            <span className="ml-auto text-xs font-normal text-blue-500 bg-blue-100 px-2 py-0.5 rounded-full">Heuristic Estimate</span>
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="flex items-start gap-3">
                                <Briefcase className="h-5 w-5 text-blue-400 mt-0.5" />
                                <div>
                                    <h4 className="text-sm font-semibold text-blue-900">Industry</h4>
                                    <p className="text-sm text-blue-700">{result.companyIntel.industry}</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <Users className="h-5 w-5 text-blue-400 mt-0.5" />
                                <div>
                                    <h4 className="text-sm font-semibold text-blue-900">Estimated Size</h4>
                                    <p className="text-sm text-blue-700">{result.companyIntel.sizeCategory}</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <Target className="h-5 w-5 text-blue-400 mt-0.5" />
                                <div>
                                    <h4 className="text-sm font-semibold text-blue-900">Hiring Focus</h4>
                                    <p className="text-sm text-blue-700 leading-relaxed">{result.companyIntel.hiringFocus}</p>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            )}

            {/* Extracted Skills Map */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Hash className="h-5 w-5 text-primary" />
                        Interactive Skill Self-Assessment
                    </CardTitle>
                    <p className="text-sm text-gray-500">Click on skills you already know well to update your live readiness score.</p>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {activeSkillCategories.map(([key, skills]) => (
                            <div key={key} className="space-y-3">
                                <h4 className="text-sm font-medium text-gray-900 border-b pb-1 flex items-center gap-2">
                                    {key === "other" && <Target className="h-4 w-4" />}
                                    {key === "languages" && <FileCode2 className="h-4 w-4" />}
                                    {key !== "other" && key !== "languages" && <Key className="h-4 w-4" />}
                                    {CATEGORY_LABELS[key] || key}
                                </h4>
                                <div className="flex flex-col gap-2">
                                    {skills.map(skill => (
                                        <button
                                            key={skill}
                                            onClick={() => toggleSkill(skill)}
                                            className={`flex items-center justify-between px-3 py-2 text-sm font-medium rounded-md border transition-all ${skillConfidence[skill] === "know"
                                                ? "bg-green-50 border-green-200 text-green-700 hover:bg-green-100"
                                                : "bg-red-50 border-red-200 text-red-700 hover:bg-red-100"
                                                }`}
                                        >
                                            <span>{skill}</span>
                                            {skillConfidence[skill] === "know" ? (
                                                <ThumbsUp className="h-4 w-4 text-green-600" />
                                            ) : (
                                                <AlertCircle className="h-4 w-4 text-red-500" />
                                            )}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Day Plan */}
                <Card className="flex flex-col">
                    <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle className="flex items-center gap-2">
                            <CalendarDays className="h-5 w-5 text-primary" />
                            Custom 7-Day Plan
                        </CardTitle>
                        <button onClick={() => copyToClipboard(getPlanText(), "7-Day Plan")} className="text-gray-400 hover:text-primary">
                            <Copy className="h-4 w-4" />
                        </button>
                    </CardHeader>
                    <CardContent className="flex-1">
                        <div className="relative border-l-2 border-gray-100 ml-3 space-y-6">
                            {result.plan7Days?.map((item, index) => (
                                <div key={index} className="relative pl-6">
                                    <div className="absolute -left-[9px] top-1 h-4 w-4 rounded-full bg-white border-2 border-primary"></div>
                                    <h4 className="text-sm font-bold text-gray-900">{item.day}: <span className="text-primary">{item.focus}</span></h4>
                                    <ul className="mt-2 space-y-1">
                                        {item.tasks.map((task, i) => (
                                            <li key={i} className="text-sm text-gray-600 flex items-start gap-2">
                                                <span className="text-primary/50 text-xs mt-0.5">•</span> {task}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                {/* Possible Questions */}
                <Card className="flex flex-col">
                    <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle className="flex items-center gap-2">
                            <Server className="h-5 w-5 text-primary" />
                            10 Likely Interview Questions
                        </CardTitle>
                        <button onClick={() => copyToClipboard(getQuestionsText(), "Questions")} className="text-gray-400 hover:text-primary">
                            <Copy className="h-4 w-4" />
                        </button>
                    </CardHeader>
                    <CardContent className="flex-1">
                        <ul className="space-y-3">
                            {result.questions?.map((q, index) => (
                                <li key={index} className="flex items-start gap-3">
                                    <span className="flex-shrink-0 h-6 w-6 rounded-full bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-500">
                                        {index + 1}
                                    </span>
                                    <span className="text-sm text-gray-800 leading-relaxed">{q}</span>
                                </li>
                            ))}
                        </ul>
                    </CardContent>
                </Card>
            </div>

            {/* Round Mapping Timeline */}
            {result.roundMapping && result.roundMapping.length > 0 && (
                <div className="mt-10">
                    <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                        <Server className="h-5 w-5 text-primary" />
                        Predicted Interview Pipeline
                    </h3>
                    <div className="relative border-l-2 border-indigo-200 ml-4 space-y-8 pb-4">
                        {result.roundMapping.map((round, idx) => (
                            <div key={idx} className="relative pl-8 pr-4">
                                <div className="absolute -left-[11px] top-1 h-5 w-5 rounded-full bg-indigo-100 border-4 border-white flex items-center justify-center shadow-sm">
                                    <div className="h-2 w-2 rounded-full bg-primary"></div>
                                </div>
                                <Card className="border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                                    <CardContent className="p-5">
                                        <h4 className="text-base font-bold text-gray-900">{round.roundTitle}</h4>
                                        <p className="text-sm text-gray-600 mt-2 font-medium">Focus Areas: {round.focusAreas.join(", ")}</p>
                                        <div className="mt-3 bg-indigo-50/50 p-3 rounded-md flex items-start gap-2 border border-indigo-50">
                                            <Info className="h-4 w-4 text-indigo-400 mt-0.5 flex-shrink-0" />
                                            <p className="text-xs text-indigo-800 leading-relaxed"><span className="font-semibold">Why this round matters:</span> {round.whyItMatters}</p>
                                        </div>
                                    </CardContent>
                                </Card>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Round-based Checklist */}
            <div className="flex items-center justify-between mt-10 mb-4">
                <h3 className="text-xl font-bold text-gray-900">Round-wise Preparation Checklist</h3>
                <button onClick={() => copyToClipboard(getChecklistText(), "Checklist")} className="text-sm text-primary hover:text-primary-dark font-medium flex items-center">
                    <Copy className="h-4 w-4 mr-1" /> Copy Checklist
                </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {result.checklist?.map((round, index) => (
                    <Card key={index}>
                        <CardHeader className="pb-3 border-b border-gray-50 mb-4 bg-gray-50/50 rounded-t-xl">
                            <CardTitle className="text-base">{round.roundTitle}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <ul className="space-y-3">
                                {round.items.map((item, idx) => (
                                    <li key={idx} className="flex items-start gap-3">
                                        <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                                        <span className="text-sm text-gray-600">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Next Action Box */}
            <Card className="bg-primary/5 border-primary/20 mt-10">
                <CardContent className="p-8 text-center">
                    <Target className="h-10 w-10 text-primary mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Ready to take action?</h3>
                    {weakSkills.length > 0 ? (
                        <p className="text-gray-600 mb-6 max-w-lg mx-auto">
                            Your priority areas are <strong className="text-gray-900">{weakSkills.join(", ")}</strong>. Start with the Day 1 plan right now to build momentum.
                        </p>
                    ) : (
                        <p className="text-gray-600 mb-6 max-w-lg mx-auto">
                            You're well prepared across the board! Start with a quick revision of the Day 1 plan just to keep your skills sharp.
                        </p>
                    )}
                    <button
                        onClick={handleStartDay1}
                        className="px-8 py-3 bg-primary text-white rounded-lg font-bold shadow-md hover:bg-primary-dark transition-colors border border-transparent hover:border-primary-dark"
                    >
                        Start Day 1 Plan Now
                    </button>
                </CardContent>
            </Card>
        </div>
    );
}
