import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import AnalyzeForm from "../components/AnalyzeForm";
import ResultsView from "../components/ResultsView";
import { getHistoryById } from "../lib/analyzer";

export default function Practice() {
    const location = useLocation();
    const [currentResultId, setCurrentResultId] = useState(location.state?.resultId || null);
    const [resultData, setResultData] = useState(null);

    // Clear currentResultId if we navigate to practice directly without state
    useEffect(() => {
        if (!location.state?.resultId && currentResultId) {
            setCurrentResultId(null);
        }
    }, [location.state, currentResultId]); // Added currentResultId to dependency array for correctness

    useEffect(() => {
        if (currentResultId) {
            const data = getHistoryById(currentResultId);
            setResultData(data);
        } else {
            setResultData(null);
        }
    }, [currentResultId]);

    return (
        <div className="w-full h-full">
            {!currentResultId ? (
                <AnalyzeForm onAnalyzeComplete={(id) => setCurrentResultId(id)} />
            ) : (
                <ResultsView
                    result={resultData}
                    onBack={() => setCurrentResultId(null)}
                />
            )}
        </div>
    );
}
