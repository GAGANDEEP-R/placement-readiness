import { useState } from 'react';
import { User, Mail, Briefcase, MapPin, GraduationCap, Award, Settings, BookOpen, Save, X } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Link } from 'react-router-dom';

export default function Profile() {
    const [isEditing, setIsEditing] = useState(false);
    const [profileData, setProfileData] = useState({
        name: "John Doe",
        title: "Software Engineer",
        email: "john.doe@example.com",
        location: "San Francisco, CA"
    });

    const handleSave = () => {
        setIsEditing(false);
        // In a real app we'd save this to a backend/context here
    };

    const handleChange = (e) => {
        setProfileData({ ...profileData, [e.target.name]: e.target.value });
    };

    return (
        <div className="max-w-4xl mx-auto space-y-6 pb-12">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-gray-900">Profile</h1>
                    <p className="text-gray-500 mt-2">Manage your account settings and personal information.</p>
                </div>
                <div className="flex gap-3">
                    <Link to="/resources" className="flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 text-primary font-medium rounded-lg hover:bg-primary/20 transition-colors shadow-sm">
                        <BookOpen className="w-4 h-4" />
                        Learning Resources
                    </Link>
                    {isEditing ? (
                        <div className="flex gap-2">
                            <button onClick={handleSave} className="flex items-center gap-2 px-4 py-2 bg-primary text-white font-medium rounded-lg hover:bg-primary-dark transition-colors shadow-sm">
                                <Save className="w-4 h-4" />
                                Save
                            </button>
                            <button onClick={() => setIsEditing(false)} className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors shadow-sm">
                                <X className="w-4 h-4" />
                                Cancel
                            </button>
                        </div>
                    ) : (
                        <button onClick={() => setIsEditing(true)} className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors shadow-sm">
                            <Settings className="w-4 h-4" />
                            Edit Profile
                        </button>
                    )}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Profile Card */}
                <Card className="col-span-1 border-gray-200 shadow-sm">
                    <CardContent className="pt-8 text-center">
                        <div className="relative w-32 h-32 mx-auto mb-4">
                            <div className="w-full h-full rounded-full bg-primary/10 text-primary flex items-center justify-center text-5xl font-bold border-4 border-white shadow-lg">
                                JD
                            </div>
                            <div className="absolute bottom-1 right-1 w-6 h-6 bg-green-500 border-2 border-white rounded-full"></div>
                        </div>
                        {isEditing ? (
                            <div className="space-y-4 mb-6">
                                <div>
                                    <label className="text-xs font-semibold text-gray-500 uppercase">Full Name</label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={profileData.name}
                                        onChange={handleChange}
                                        className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary text-center font-bold text-gray-900"
                                    />
                                </div>
                                <div>
                                    <label className="text-xs font-semibold text-gray-500 uppercase">Job Title</label>
                                    <input
                                        type="text"
                                        name="title"
                                        value={profileData.title}
                                        onChange={handleChange}
                                        className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary text-center text-gray-500"
                                    />
                                </div>
                            </div>
                        ) : (
                            <>
                                <h2 className="text-xl font-bold text-gray-900">{profileData.name}</h2>
                                <p className="text-gray-500 font-medium mb-6">{profileData.title}</p>
                            </>
                        )}

                        <div className="space-y-4 text-left">
                            <div className="flex items-center text-sm text-gray-600 gap-3">
                                <Mail className="w-4 h-4 text-gray-400 flex-shrink-0" />
                                {isEditing ? (
                                    <input
                                        type="email"
                                        name="email"
                                        value={profileData.email}
                                        onChange={handleChange}
                                        className="w-full px-2 py-1 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                                    />
                                ) : (
                                    <span className="truncate">{profileData.email}</span>
                                )}
                            </div>
                            <div className="flex items-center text-sm text-gray-600 gap-3">
                                <Briefcase className="w-4 h-4 text-gray-400 flex-shrink-0" />
                                <span>Available for Opportunities</span>
                            </div>
                            <div className="flex items-center text-sm text-gray-600 gap-3">
                                <MapPin className="w-4 h-4 text-gray-400 flex-shrink-0" />
                                {isEditing ? (
                                    <input
                                        type="text"
                                        name="location"
                                        value={profileData.location}
                                        onChange={handleChange}
                                        className="w-full px-2 py-1 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                                    />
                                ) : (
                                    <span className="truncate">{profileData.location}</span>
                                )}
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Details Section */}
                <div className="col-span-1 md:col-span-2 space-y-6">
                    <Card className="border-gray-200 shadow-sm">
                        <CardHeader className="border-b border-gray-100 bg-gray-50/50">
                            <CardTitle className="text-lg flex items-center gap-2">
                                <GraduationCap className="h-5 w-5 text-primary" />
                                Education
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="pt-6">
                            <div className="space-y-6">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h3 className="font-semibold text-gray-900">B.S. in Computer Science</h3>
                                        <p className="text-sm text-gray-500 mt-1">University of Technology</p>
                                    </div>
                                    <span className="text-sm text-gray-500 font-medium bg-gray-100 px-3 py-1 rounded-full">2020 - 2024</span>
                                </div>
                                <p className="text-sm text-gray-600 leading-relaxed">
                                    Specialized in Software Engineering and Artificial Intelligence. Maintained a 3.8 GPA while leading the university coding club.
                                </p>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-gray-200 shadow-sm">
                        <CardHeader className="border-b border-gray-100 bg-gray-50/50">
                            <CardTitle className="text-lg flex items-center gap-2">
                                <Award className="h-5 w-5 text-primary" />
                                Key Achievements
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="pt-6">
                            <ul className="space-y-4 list-disc list-inside text-sm text-gray-600">
                                <li className="leading-relaxed">Winner, National Collegiate Hackathon 2023</li>
                                <li className="leading-relaxed">Completed 300+ advanced algorithm challenges on LeetCode</li>
                                <li className="leading-relaxed">Published open-source React component library with 1k+ stars</li>
                                <li className="leading-relaxed">AWS Certified Solutions Architect (Associate)</li>
                            </ul>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
