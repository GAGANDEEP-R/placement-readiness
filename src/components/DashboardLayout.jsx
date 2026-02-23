import { NavLink, Outlet } from "react-router-dom";
import { LayoutDashboard, Code2, Video, Library, User, Bell, ShieldCheck, Rocket } from "lucide-react";

export default function DashboardLayout() {
    const navItems = [
        { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
        { name: "Practice", path: "/practice", icon: Code2 },
        { name: "Assessments", path: "/assessments", icon: Video },
        { name: "Resources", path: "/resources", icon: Library },
        { name: "Proof", path: "/proof", icon: ShieldCheck },
        { name: "Profile", path: "/profile", icon: User },
        { name: "Test Checklist", path: "/prp/07-test", icon: LayoutDashboard },
        { name: "Ship", path: "/prp/08-ship", icon: Rocket },
    ];

    return (
        <div className="flex h-screen bg-gray-50">
            {/* Sidebar */}
            <aside className="w-64 bg-white border-r border-gray-200 hidden md:flex flex-col">
                <div className="h-16 flex items-center px-6 border-b border-gray-200">
                    <span className="text-xl font-bold text-primary">Placement Prep</span>
                </div>
                <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        return (
                            <NavLink
                                key={item.name}
                                to={item.path}
                                className={({ isActive }) =>
                                    `flex items-center px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${isActive
                                        ? "bg-primary/10 text-primary"
                                        : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                                    }`
                                }
                            >
                                <Icon className="mr-3 h-5 w-5 flex-shrink-0" />
                                {item.name}
                            </NavLink>
                        );
                    })}
                </nav>
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col overflow-hidden">
                {/* Header */}
                <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 sm:px-6 lg:px-8">
                    <div className="flex lg:hidden">
                        <span className="text-xl font-bold text-primary">Placement Prep</span>
                    </div>
                    <div className="flex-1 flex justify-end items-center space-x-4">
                        <button className="p-2 text-gray-400 hover:text-gray-500 rounded-full hover:bg-gray-100">
                            <span className="sr-only">View notifications</span>
                            <Bell className="h-6 w-6" />
                        </button>
                        <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold overflow-hidden">
                            U
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}
