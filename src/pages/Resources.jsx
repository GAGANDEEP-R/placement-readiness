import { BookOpen, Video, FileText, ExternalLink, Code2, Users, Download } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';

export default function Resources() {
    const resourceCategories = [
        {
            title: "Data Structures & Algorithms",
            icon: Code2,
            items: [
                { name: "Top 50 Array Problems", type: "PDF Guide", time: "2 hours read", link: "https://en.wikipedia.org/wiki/Array_data_structure" },
                { name: "Dynamic Programming Masterclass", type: "Video Course", time: "12 hours", link: "https://en.wikipedia.org/wiki/Dynamic_programming" },
                { name: "Graph Traversal Cheat Sheet", type: "Reference", time: "15 min review", link: "https://en.wikipedia.org/wiki/Graph_traversal" },
            ]
        },
        {
            title: "System Design",
            icon: BookOpen,
            items: [
                { name: "Grokking the System Design Interview", type: "E-Book", time: "Comprehensive", link: "https://en.wikipedia.org/wiki/Systems_design" },
                { name: "Microservices Architecture Breakdown", type: "Article", time: "45 min read", link: "https://en.wikipedia.org/wiki/Microservices" },
                { name: "Database Sharding Explained", type: "Video", time: "30 min", link: "https://en.wikipedia.org/wiki/Shard_(database_architecture)" },
            ]
        },
        {
            title: "Behavioral & HR",
            icon: Users,
            items: [
                { name: "The STAR Method Framework", type: "Template", time: "Downloadable", link: "https://en.wikipedia.org/wiki/Situation,_task,_action,_result" },
                { name: "Answering 'Tell me about yourself'", type: "Workshop", time: "1 hour", link: "https://en.wikipedia.org/wiki/Job_interview" },
                { name: "Salary Negotiation Tactics", type: "Article", time: "20 min read", link: "https://en.wikipedia.org/wiki/Negotiation" },
            ]
        }
    ];

    return (
        <div className="max-w-6xl mx-auto space-y-8 pb-12">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-gray-900">Learning Resources</h1>
                    <p className="text-gray-500 mt-2">Curated materials to accelerate your placement preparation.</p>
                </div>
                <div className="flex items-center gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors shadow-sm">
                        <Download className="w-4 h-4" />
                        Download All Cheatsheets
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {resourceCategories.map((category, idx) => {
                    const Icon = category.icon;
                    return (
                        <Card key={idx} className="border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                            <CardHeader className="border-b border-gray-100 bg-gray-50/50 pb-4">
                                <div className="flex items-center gap-3 mb-1">
                                    <div className="p-2 bg-primary/10 rounded-lg text-primary">
                                        <Icon className="w-5 h-5" />
                                    </div>
                                    <CardTitle className="text-lg">{category.title}</CardTitle>
                                </div>
                                <CardDescription>Essential study guides and materials.</CardDescription>
                            </CardHeader>
                            <CardContent className="pt-6">
                                <ul className="space-y-4">
                                    {category.items.map((item, i) => (
                                        <li key={i} className="flex items-start justify-between group">
                                            <div className="flex items-start gap-3">
                                                {item.type.includes("Video") ? (
                                                    <Video className="w-4 h-4 text-gray-400 mt-1" />
                                                ) : item.type.includes("PDF") || item.type.includes("Template") ? (
                                                    <FileText className="w-4 h-4 text-gray-400 mt-1" />
                                                ) : (
                                                    <BookOpen className="w-4 h-4 text-gray-400 mt-1" />
                                                )}
                                                <div
                                                    className="cursor-pointer"
                                                    onClick={() => window.open(item.link || '#', '_blank')}
                                                >
                                                    <h4 className="text-sm font-medium text-gray-900 group-hover:text-primary transition-colors">
                                                        {item.name}
                                                    </h4>
                                                    <div className="flex items-center gap-2 mt-1">
                                                        <span className="text-xs font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                                                            {item.type}
                                                        </span>
                                                        <span className="text-xs text-gray-500">{item.time}</span>
                                                    </div>
                                                </div>
                                            </div>
                                            <button
                                                onClick={() => window.open(item.link || '#', '_blank')}
                                                className="opacity-0 group-hover:opacity-100 transition-opacity p-1.5 text-gray-400 hover:text-primary rounded-md hover:bg-primary/5 cursor-pointer z-10"
                                            >
                                                <ExternalLink className="w-4 h-4" />
                                            </button>
                                        </li>
                                    ))}
                                </ul>
                            </CardContent>
                        </Card>
                    );
                })}
            </div>
        </div>
    );
}
