import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { ShieldCheck, Link as LinkIcon, CheckCircle2, Circle, Copy, ExternalLink, Trophy, AlertCircle } from 'lucide-react';

const PRP_STEPS = [
    "Initial Setup & Architecture",
    "JD Parsing Engine",
    "Round Mapping Logic",
    "Interactive Readiness Scoring",
    "7-Day Study Plan Generator",
    "History Persistence",
    "Premium UI Implementation",
    "Pre-launch Testing"
];

export default function Proof() {
    const [links, setLinks] = useState(() => {
        const saved = localStorage.getItem('prp_final_submission');
        return saved ? JSON.parse(saved) : { lovable: '', github: '', deployed: '' };
    });

    const [steps, setSteps] = useState(() => {
        const saved = localStorage.getItem('prp_steps_completion');
        return saved ? JSON.parse(saved) : Array(8).fill(false);
    });

    const [checklistCount, setChecklistCount] = useState(0);
    const [copySuccess, setCopySuccess] = useState(false);

    useEffect(() => {
        const checkState = localStorage.getItem('prp_checklist');
        if (checkState) {
            const parsed = JSON.parse(checkState);
            setChecklistCount(Object.values(parsed).filter(Boolean).length);
        }
    }, []);

    useEffect(() => {
        localStorage.setItem('prp_final_submission', JSON.stringify(links));
    }, [links]);

    useEffect(() => {
        localStorage.setItem('prp_steps_completion', JSON.stringify(steps));
    }, [steps]);

    const handleLinkChange = (e) => {
        setLinks({ ...links, [e.target.name]: e.target.value });
    };

    const toggleStep = (index) => {
        const newSteps = [...steps];
        newSteps[index] = !newSteps[index];
        setSteps(newSteps);
    };

    const isValidUrl = (urlString) => {
        try {
            new URL(urlString);
            return true;
        } catch (e) {
            return false;
        }
    };

    const areStepsCompleted = steps.every(Boolean);
    const isChecklistPassed = checklistCount === 10;
    const areLinksValid = isValidUrl(links.lovable) && isValidUrl(links.github) && isValidUrl(links.deployed);

    const isShipped = areStepsCompleted && isChecklistPassed && areLinksValid;

    const handleCopy = () => {
        const text = `------------------------------------------
Placement Readiness Platform — Final Submission

Lovable Project: ${links.lovable}
GitHub Repository: ${links.github}
Live Deployment: ${links.deployed}

Core Capabilities:
- JD skill extraction (deterministic)
- Round mapping engine
- 7-day prep plan
- Interactive readiness scoring
- History persistence
------------------------------------------`;

        navigator.clipboard.writeText(text).then(() => {
            setCopySuccess(true);
            setTimeout(() => setCopySuccess(false), 2000);
        });
    };

    return (
        <div className="max-w-5xl mx-auto space-y-6 pb-12">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-gray-900">Proof of Work</h1>
                    <p className="text-gray-500 mt-2">Final verification and submission portal.</p>
                </div>

                <div className={`px-4 py-2 rounded-full border flex items-center gap-2 font-bold ${isShipped ? 'bg-green-100 border-green-300 text-green-800' : 'bg-amber-100 border-amber-300 text-amber-800'}`}>
                    {isShipped ? <Trophy className="w-5 h-5 text-green-600" /> : <AlertCircle className="w-5 h-5 text-amber-600" />}
                    Status: {isShipped ? "Shipped" : "In Progress"}
                </div>
            </div>

            {isShipped && (
                <div className="bg-gray-900 text-white p-8 rounded-xl shadow-lg border border-gray-800 animate-in fade-in slide-in-from-bottom-4 relative overflow-hidden">
                    <div className="absolute -right-10 -top-10 opacity-10">
                        <Trophy className="w-64 h-64" />
                    </div>
                    <h2 className="text-2xl font-bold mb-4 flex items-center gap-3">
                        <span className="bg-green-500 text-gray-900 px-3 py-1 text-sm rounded-md tracking-wider uppercase font-black">Success</span>
                    </h2>
                    <div className="space-y-2 text-lg text-gray-300 relative z-10 font-medium tracking-wide">
                        <p>You built a real product.</p>
                        <p>Not a tutorial. Not a clone.</p>
                        <p>A structured tool that solves a real problem.</p>
                        <p className="text-white font-bold mt-4 block">This is your proof of work.</p>
                    </div>
                </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* 8-Step Overview */}
                <Card className="border-gray-200 shadow-sm flex flex-col h-full">
                    <CardHeader className="border-b border-gray-100 bg-gray-50/50 pb-4">
                        <CardTitle className="text-lg flex items-center gap-2">
                            <CheckCircle2 className="w-5 h-5 text-primary" />
                            Step Completion Overview
                        </CardTitle>
                        <CardDescription>Track implementation of core platform features.</CardDescription>
                    </CardHeader>
                    <CardContent className="pt-4 flex-1">
                        <div className="space-y-3">
                            {PRP_STEPS.map((step, idx) => (
                                <div
                                    key={idx}
                                    className="flex items-center justify-between p-3 rounded-lg border border-gray-100 hover:border-gray-300 bg-white transition-colors cursor-pointer"
                                    onClick={() => toggleStep(idx)}
                                >
                                    <span className={`font-medium text-sm ${steps[idx] ? 'text-gray-900' : 'text-gray-600'}`}>
                                        {idx + 1}. {step}
                                    </span>
                                    {steps[idx] ? (
                                        <span className="flex items-center gap-1.5 text-xs font-bold text-green-700 bg-green-100 px-2 py-1 rounded">
                                            <CheckCircle2 className="w-3.5 h-3.5" /> Completed
                                        </span>
                                    ) : (
                                        <span className="flex items-center gap-1.5 text-xs font-bold text-amber-700 bg-amber-100 px-2 py-1 rounded">
                                            <Circle className="w-3.5 h-3.5" /> Pending
                                        </span>
                                    )}
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                <div className="space-y-6 flex flex-col h-full">
                    {/* Artifact Inputs */}
                    <Card className="border-gray-200 shadow-sm">
                        <CardHeader className="border-b border-gray-100 bg-gray-50/50 pb-4">
                            <CardTitle className="text-lg flex items-center gap-2">
                                <LinkIcon className="w-5 h-5 text-primary" />
                                Artifact Links
                            </CardTitle>
                            <CardDescription>Required to verify your final shipped product.</CardDescription>
                        </CardHeader>
                        <CardContent className="pt-6 space-y-5">
                            <div className="space-y-1.5">
                                <label className="text-sm font-semibold text-gray-700 flex justify-between">
                                    Lovable Project Link
                                    {links.lovable && !isValidUrl(links.lovable) && <span className="text-red-500 text-xs">Invalid URL format</span>}
                                </label>
                                <div className="flex rounded-md shadow-sm relative group">
                                    <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-gray-300 bg-gray-50 text-gray-500">
                                        <ExternalLink className="w-4 h-4" />
                                    </span>
                                    <input
                                        type="url"
                                        name="lovable"
                                        value={links.lovable}
                                        onChange={handleLinkChange}
                                        className={`flex-1 min-w-0 block w-full px-3 py-2 rounded-none rounded-r-md border sm:text-sm focus:ring-primary focus:border-primary ${links.lovable && !isValidUrl(links.lovable) ? 'border-red-300' : 'border-gray-300'}`}
                                        placeholder="https://lovable.dev/projects/..."
                                    />
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-sm font-semibold text-gray-700 flex justify-between">
                                    GitHub Repository Link
                                    {links.github && !isValidUrl(links.github) && <span className="text-red-500 text-xs">Invalid URL format</span>}
                                </label>
                                <div className="flex rounded-md shadow-sm relative group">
                                    <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-gray-300 bg-gray-50 text-gray-500">
                                        <ExternalLink className="w-4 h-4" />
                                    </span>
                                    <input
                                        type="url"
                                        name="github"
                                        value={links.github}
                                        onChange={handleLinkChange}
                                        className={`flex-1 min-w-0 block w-full px-3 py-2 rounded-none rounded-r-md border sm:text-sm focus:ring-primary focus:border-primary ${links.github && !isValidUrl(links.github) ? 'border-red-300' : 'border-gray-300'}`}
                                        placeholder="https://github.com/..."
                                    />
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-sm font-semibold text-gray-700 flex justify-between">
                                    Deployed URL
                                    {links.deployed && !isValidUrl(links.deployed) && <span className="text-red-500 text-xs">Invalid URL format</span>}
                                </label>
                                <div className="flex rounded-md shadow-sm relative group">
                                    <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-gray-300 bg-gray-50 text-gray-500">
                                        <ExternalLink className="w-4 h-4" />
                                    </span>
                                    <input
                                        type="url"
                                        name="deployed"
                                        value={links.deployed}
                                        onChange={handleLinkChange}
                                        className={`flex-1 min-w-0 block w-full px-3 py-2 rounded-none rounded-r-md border sm:text-sm focus:ring-primary focus:border-primary ${links.deployed && !isValidUrl(links.deployed) ? 'border-red-300' : 'border-gray-300'}`}
                                        placeholder="https://your-app.vercel.app"
                                    />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Pre-launch Checklist Metrics (Read-only) */}
                    <Card className="border-gray-200 shadow-sm flex-1">
                        <CardHeader className="border-b border-gray-100 bg-gray-50/50 pb-4">
                            <CardTitle className="text-lg flex items-center gap-2">
                                <ShieldCheck className="w-5 h-5 text-primary" />
                                Pre-Launch Testing
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="pt-6 flex flex-col justify-center items-center flex-1">
                            <div className="text-center">
                                <div className="text-4xl font-black text-gray-900 mb-2">
                                    {checklistCount} <span className="text-2xl text-gray-400">/ 10</span>
                                </div>
                                <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">Tests Passed</p>
                            </div>
                            {!isChecklistPassed && (
                                <p className="text-xs text-amber-600 mt-4 text-center max-w-xs font-medium">
                                    * Complete the testing checklist on the Test route to authorize shipment.
                                </p>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>

            {/* Export Action */}
            <div className="pt-4 flex justify-end">
                <button
                    onClick={handleCopy}
                    className="flex items-center gap-2 px-6 py-3 bg-primary text-white font-medium rounded-lg hover:bg-primary-dark transition-all shadow-md active:scale-95"
                >
                    {copySuccess ? <CheckCircle2 className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
                    {copySuccess ? "Copied to Clipboard!" : "Copy Final Submission"}
                </button>
            </div>
        </div>
    );
}
