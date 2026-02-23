import { Link } from "react-router-dom";
import { Code2, Video, BarChart2 } from "lucide-react";

export default function Landing() {
    const features = [
        {
            title: "Practice Problems",
            description: "Hone your coding skills with our curated list of algorithmic challenges.",
            icon: Code2,
        },
        {
            title: "Mock Interviews",
            description: "Simulate real-world tech interviews with peer and AI-assisted sessions.",
            icon: Video,
        },
        {
            title: "Track Progress",
            description: "Monitor your growth with detailed analytics and personalized insights.",
            icon: BarChart2,
        },
    ];

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            {/* Navigation */}
            <nav className="bg-white border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                    <div className="flex items-center">
                        <span className="text-2xl font-bold text-primary">Placement Prep</span>
                    </div>
                    <div>
                        <Link
                            to="/dashboard"
                            className="text-gray-600 hover:text-gray-900 font-medium mr-4"
                        >
                            Login
                        </Link>
                        <Link
                            to="/dashboard"
                            className="inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-primary hover:bg-primary-dark transition-colors"
                        >
                            Get Started
                        </Link>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <main className="flex-1">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
                    <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-gray-900 mb-6">
                        Ace Your <span className="text-primary">Placement</span>
                    </h1>
                    <p className="mt-4 text-xl text-gray-600 max-w-2xl mx-auto mb-10">
                        Practice, assess, and prepare for your dream job with our comprehensive technical interview platform.
                    </p>
                    <div className="flex justify-center">
                        <Link
                            to="/dashboard"
                            className="inline-flex items-center justify-center px-8 py-4 border border-transparent text-lg font-medium rounded-md text-white bg-primary hover:bg-primary-dark transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                        >
                            Get Started
                        </Link>
                    </div>
                </div>

                {/* Features Section */}
                <div className="bg-white py-24">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                            {features.map((feature, index) => {
                                const Icon = feature.icon;
                                return (
                                    <div
                                        key={index}
                                        className="flex flex-col items-center text-center p-6 rounded-2xl bg-gray-50 border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
                                    >
                                        <div className="h-14 w-14 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-6">
                                            <Icon className="h-7 w-7" />
                                        </div>
                                        <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                                        <p className="text-gray-600 leading-relaxed">
                                            {feature.description}
                                        </p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </main>

            {/* Footer */}
            <footer className="bg-gray-900 text-gray-400 py-12 text-center">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <p className="text-base">&copy; {new Date().getFullYear()} Placement Readiness Platform. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
}
