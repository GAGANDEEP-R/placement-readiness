import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Rocket, ShieldAlert, ArrowLeft, Loader2, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function ShipPage() {
    const navigate = useNavigate();
    const [isLocked, setIsLocked] = useState(true);
    const [deploying, setDeploying] = useState(false);
    const [deployed, setDeployed] = useState(false);

    useEffect(() => {
        const checkState = localStorage.getItem('prp_checklist');
        if (checkState) {
            const parsed = JSON.parse(checkState);
            const passedCount = Object.values(parsed).filter(Boolean).length;
            if (passedCount === 10) {
                setIsLocked(false);
            }
        }
    }, []);

    const handleDeploy = () => {
        setDeploying(true);
        // Simulate a deployment duration
        setTimeout(() => {
            setDeploying(false);
            setDeployed(true);
        }, 2500);
    };

    if (isLocked) {
        return (
            <div className="max-w-3xl mx-auto py-12 text-center space-y-6">
                <div className="w-20 h-20 bg-amber-100 rounded-full flex items-center justify-center mx-auto text-amber-600 mb-6">
                    <ShieldAlert className="w-10 h-10" />
                </div>
                <h1 className="text-4xl font-extrabold text-gray-900">Shipment Locked</h1>
                <p className="text-lg text-gray-600 max-w-lg mx-auto">
                    You cannot ship this build until all 10 tests have passed on the verification checklist.
                </p>
                <div className="pt-8">
                    <button
                        onClick={() => navigate('/prp/07-test')}
                        className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white font-medium rounded-lg hover:bg-primary-dark transition-colors shadow-sm"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Return to Checklist
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto space-y-6 pb-12">
            <div className="text-center py-10">
                <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto text-green-600 mb-6 border-4 border-green-50 shadow-inner">
                    <Rocket className="w-12 h-12" />
                </div>
                <h1 className="text-5xl font-extrabold tracking-tight text-gray-900 mb-4">Ready for Launch</h1>
                <p className="text-xl text-gray-500 max-w-2xl mx-auto">
                    All 10 tests passed successfully. The Placement Readiness Platform is ready to be shipped to production.
                </p>
            </div>

            <Card className="border-green-200 bg-green-50/30 overflow-hidden shadow-md">
                <div className="h-2 w-full bg-green-500"></div>
                <CardHeader className="text-center pb-2">
                    <CardTitle className="text-2xl text-green-900">Production Build Verified</CardTitle>
                    <CardDescription className="text-green-700">Checklist completed perfectly.</CardDescription>
                </CardHeader>
                <CardContent className="pt-6 flex justify-center pb-10">
                    {deployed ? (
                        <div className="flex flex-col items-center animate-in fade-in zoom-in duration-500">
                            <CheckCircle2 className="w-16 h-16 text-green-500 mb-4" />
                            <h3 className="text-xl font-bold text-green-900">Deployment Successful!</h3>
                            <p className="text-green-700 mt-2">v1.0.0 is now live in production.</p>
                        </div>
                    ) : (
                        <button
                            className={`flex items-center gap-2 px-8 py-4 text-white font-bold rounded-xl transition-all shadow-lg text-lg ${deploying
                                    ? "bg-green-700 cursor-not-allowed opacity-90"
                                    : "bg-green-600 hover:bg-green-700 hover:shadow-xl transform hover:-translate-y-1"
                                }`}
                            onClick={handleDeploy}
                            disabled={deploying}
                        >
                            {deploying ? (
                                <>
                                    <Loader2 className="w-6 h-6 animate-spin" />
                                    Deploying App...
                                </>
                            ) : (
                                <>
                                    <Rocket className="w-6 h-6" />
                                    Deploy to Production
                                </>
                            )}
                        </button>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
