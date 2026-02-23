import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import {
    Radar,
    RadarChart,
    PolarGrid,
    PolarAngleAxis,
    ResponsiveContainer
} from "recharts";
import { CheckCircle2, ChevronRight, Clock, Calendar, Code2 } from "lucide-react";

export default function Dashboard() {
    const navigate = useNavigate();
    const [weeklyActivity, setWeeklyActivity] = useState([true, true, false, true, false, false, false]);

    const toggleDay = (idx) => {
        const newActivity = [...weeklyActivity];
        newActivity[idx] = !newActivity[idx];
        setWeeklyActivity(newActivity);
    };

    const readinessScore = 72;
    const circumference = 2 * Math.PI * 45; // r=45
    const strokeDashoffset = circumference - (readinessScore / 100) * circumference;

    const skillData = [
        { subject: "DSA", score: 75, fullMark: 100 },
        { subject: "System Design", score: 60, fullMark: 100 },
        { subject: "Communication", score: 80, fullMark: 100 },
        { subject: "Resume", score: 85, fullMark: 100 },
        { subject: "Aptitude", score: 70, fullMark: 100 },
    ];

    return (
        <div className="space-y-6 max-w-6xl mx-auto pb-10">
            <div>
                <h1 className="text-3xl font-bold tracking-tight text-gray-900">Dashboard</h1>
                <p className="text-gray-500 mt-2">Welcome back! Here's your placement preparation overview.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                {/* Overall Readiness */}
                <Card className="flex flex-col">
                    <CardHeader>
                        <CardTitle>Overall Readiness</CardTitle>
                    </CardHeader>
                    <CardContent className="flex-1 flex flex-col items-center justify-center py-6">
                        <div className="relative w-48 h-48 flex items-center justify-center">
                            <svg className="w-full h-full transform -rotate-90">
                                <circle
                                    cx="96"
                                    cy="96"
                                    r="45"
                                    stroke="currentColor"
                                    strokeWidth="8"
                                    fill="transparent"
                                    className="text-gray-100"
                                />
                                <circle
                                    cx="96"
                                    cy="96"
                                    r="45"
                                    stroke="currentColor"
                                    strokeWidth="8"
                                    fill="transparent"
                                    strokeDasharray={circumference}
                                    strokeDashoffset={strokeDashoffset}
                                    className="text-primary transition-all duration-1000 ease-out"
                                    strokeLinecap="round"
                                />
                            </svg>
                            <div className="absolute flex flex-col items-center justify-center">
                                <span className="text-4xl font-bold text-gray-900">{readinessScore}<span className="text-xl text-gray-400">/100</span></span>
                            </div>
                        </div>
                        <p className="mt-4 text-sm font-medium text-gray-500 uppercase tracking-wider">Readiness Score</p>
                    </CardContent>
                </Card>

                {/* Skill Breakdown */}
                <Card className="flex flex-col">
                    <CardHeader>
                        <CardTitle>Skill Breakdown</CardTitle>
                    </CardHeader>
                    <CardContent className="flex-1 min-h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <RadarChart cx="50%" cy="50%" outerRadius="70%" data={skillData}>
                                <PolarGrid stroke="#e5e7eb" />
                                <PolarAngleAxis dataKey="subject" tick={{ fill: '#6b7280', fontSize: 12 }} />
                                <Radar
                                    name="Skills"
                                    dataKey="score"
                                    stroke="hsl(245, 58%, 51%)"
                                    fill="hsl(245, 58%, 51%)"
                                    fillOpacity={0.2}
                                />
                            </RadarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                {/* Continue Practice */}
                <Card>
                    <CardHeader>
                        <CardTitle>Continue Practice</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex items-center justify-between mb-4">
                            <div>
                                <h4 className="font-semibold text-gray-900">Dynamic Programming</h4>
                                <p className="text-sm text-gray-500">Algorithms & Data Structures</p>
                            </div>
                            <div className="h-10 w-10 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                                <Code2 className="h-5 w-5" />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-500">Progress</span>
                                <span className="font-medium">3/10 completed</span>
                            </div>
                            <div className="w-full bg-gray-100 rounded-full h-2">
                                <div className="bg-primary h-2 rounded-full" style={{ width: '30%' }}></div>
                            </div>
                        </div>

                        <button
                            onClick={() => navigate('/practice')}
                            className="w-full mt-6 flex items-center justify-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary-dark transition-colors"
                        >
                            Continue <ChevronRight className="ml-2 h-4 w-4" />
                        </button>
                    </CardContent>
                </Card>

                {/* Weekly Goals */}
                <Card>
                    <CardHeader>
                        <CardTitle>Weekly Goals</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="mb-6">
                            <div className="flex justify-between items-end mb-2">
                                <h4 className="font-medium text-gray-900">Problems Solved</h4>
                                <span className="text-sm text-gray-500">12/20 this week</span>
                            </div>
                            <div className="w-full bg-gray-100 rounded-full h-2 mt-2">
                                <div className="bg-primary h-2 rounded-full" style={{ width: '60%' }}></div>
                            </div>
                        </div>

                        <div>
                            <h4 className="text-sm font-medium text-gray-500 mb-3 uppercase tracking-wider">Activity</h4>
                            <div className="flex justify-between items-center">
                                {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, idx) => {
                                    const isActive = weeklyActivity[idx];
                                    return (
                                        <div key={idx} className="flex flex-col items-center space-y-2">
                                            <button
                                                onClick={() => toggleDay(idx)}
                                                className={`h-8 w-8 rounded-full flex items-center justify-center text-xs font-medium transition-colors cursor-pointer
                          ${isActive ? 'bg-primary text-white shadow-sm hover:bg-primary-dark' : 'bg-gray-100 text-gray-400 hover:bg-gray-200'}`}
                                            >
                                                {isActive ? <CheckCircle2 className="h-4 w-4" /> : null}
                                            </button>
                                            <span className="text-xs text-gray-500">{day}</span>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Upcoming Assessments */}
                <Card className="lg:col-span-2">
                    <CardHeader>
                        <CardTitle>Upcoming Assessments</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {[
                                { title: "DSA Mock Test", time: "Tomorrow, 10:00 AM", type: "Test", link: "/assessments" },
                                { title: "System Design Review", time: "Wed, 2:00 PM", type: "Peer Review", link: "/resources" },
                                { title: "HR Interview Prep", time: "Friday, 11:00 AM", type: "Session", link: "/profile" },
                            ].map((assessment, i) => (
                                <div key={i} className="flex items-center p-4 border border-gray-100 rounded-lg hover:bg-gray-50 transition-colors">
                                    <div className="h-10 w-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary mr-4 flex-shrink-0">
                                        <Calendar className="h-5 w-5" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h4 className="text-base font-semibold text-gray-900 truncate">{assessment.title}</h4>
                                        <div className="flex items-center mt-1 text-sm text-gray-500">
                                            <Clock className="h-3.5 w-3.5 mr-1" />
                                            {assessment.time}
                                        </div>
                                    </div>
                                    <div className="hidden sm:block ml-4">
                                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                                            {assessment.type}
                                        </span>
                                    </div>
                                    <Link to={assessment.link} className="ml-4 text-sm font-medium text-primary hover:text-primary-dark">
                                        View Data
                                    </Link>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
