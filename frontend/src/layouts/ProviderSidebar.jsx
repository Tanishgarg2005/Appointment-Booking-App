import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { LayoutDashboard, Calendar, CalendarClock, Briefcase, User, LogOut, CalendarDays } from 'lucide-react';

const ProviderSidebar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate(); // <-- STEP 1: Get the navigate function

    const navLinks = [
        { icon: LayoutDashboard, label: 'Dashboard', to: '/provider/dashboard' },
        { icon: Calendar, label: 'Appointments', to: '/provider/appointments' },
        { icon: CalendarClock, label: 'Availability', to: '/provider/availability' },
        { icon: Briefcase, label: 'Services', to: '/provider/services' },
        { icon: User, label: 'Profile', to: '/provider/profile' },
    ];

    const activeLinkClass = "bg-sky-100 text-sky-700";
    const inactiveLinkClass = "text-slate-600 hover:bg-slate-100";

    // --- STEP 2: Create a handler function for logout ---
    const handleLogout = () => {
        logout(); // Clear the user's session from context
        navigate('/'); // Redirect to the homepage
    };

    return (
        <aside className="w-64 flex-shrink-0 bg-white border-r border-slate-200 flex flex-col">
            <div className="h-16 flex items-center px-6 border-b border-slate-200">
                <Link to="/" className="flex items-center gap-2 text-slate-900">
                    <CalendarDays className="h-7 w-7 text-gray-900" />
                    <span className="font-bold text-xl tracking-tight">SABS</span>
                </Link>
            </div>
            <nav className="flex-1 px-4 py-6 space-y-2">
                {navLinks.map((link) => (
                    <NavLink
                        key={link.to}
                        to={link.to}
                        end
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-2.5 rounded-lg font-medium transition-colors ${isActive ? activeLinkClass : inactiveLinkClass}`
                        }
                    >
                        <link.icon size={20} />
                        <span>{link.label}</span>
                    </NavLink>
                ))}
            </nav>
            <div className="px-4 py-6 border-t border-slate-200">
                <div className="px-4 py-3 rounded-lg bg-slate-50">
                    <p className="text-sm font-semibold text-slate-800 truncate">{user?.fullName}</p>
                    <p className="text-xs text-slate-500">Provider Account</p>
                </div>
                <button
                    // --- STEP 3: Update the onClick handler ---
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 mt-3 px-4 py-2.5 rounded-lg text-slate-600 hover:bg-slate-100 font-medium transition-colors"
                >
                    <LogOut size={20} />
                    <span>Logout</span>
                </button>
            </div>
        </aside>
    );
};

export default ProviderSidebar;

