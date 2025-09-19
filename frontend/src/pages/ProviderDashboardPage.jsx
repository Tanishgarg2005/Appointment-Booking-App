import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '/src/context/AuthContext.jsx';
import providerService from '/src/services/providerService.js';
import { Info, Users, CalendarCheck, Clock, Briefcase, BarChart2 } from 'lucide-react';
import LoadingSpinner from '/src/components/common/LoadingSpinner.jsx';
import StatCard from '../components/provider/StatCard.jsx';

const ProviderDashboardPage = () => {
    const { user, isAuthLoading } = useAuth();
    
    const [profile, setProfile] = useState(null);
    const [appointments, setAppointments] = useState([]);
    const [services, setServices] = useState([]); // <-- Add state for services
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        if (!isAuthLoading && user && user.role === 'PROVIDER') {
            setIsLoading(true);
            // Fetch profile, appointments, and services all at once
            Promise.all([
                providerService.getMyProfile(), 
                providerService.getProviderAppointments(),
                providerService.getMyServices() // <-- Fetch services
            ])
            .then(([profileResponse, appointmentsResponse, servicesResponse]) => {
                setProfile(profileResponse.data);
                setServices(servicesResponse.data); // <-- Set services
                const sortedAppointments = appointmentsResponse.data.sort((a, b) => 
                    new Date(b.appointmentDateTime) - new Date(a.appointmentDateTime)
                );
                setAppointments(sortedAppointments);
            }).catch(error => {
                if (error.response && error.response.status === 404) {
                    setProfile(null);
                }
                console.error("Error fetching provider data:", error);
            }).finally(() => setIsLoading(false));
        } else if (!isAuthLoading) {
            setIsLoading(false);
        }
    }, [user, isAuthLoading]);

    // --- NEW AND IMPROVED BUSINESS LOGIC FOR STATS ---
    const pendingAppointmentsCount = appointments.filter(app => app.status === 'PENDING').length;
    const today = new Date().toISOString().split('T')[0];
    const todaysAppointmentsCount = appointments.filter(app => app.appointmentDateTime.startsWith(today) && app.status === 'CONFIRMED').length;
    
    // New Stat: Total unique customers
    const uniqueCustomers = new Set(appointments.map(app => app.customerEmail)).size;
    
    // New Stat: Total services offered
    const servicesOfferedCount = services.length;
    
    // Placeholder for earnings
    const totalEarnings = "₹12,500";

    if (isAuthLoading || isLoading) {
        return <div className="min-h-screen flex items-center justify-center"><LoadingSpinner /></div>;
    }

    if (!user || user.role !== 'PROVIDER') {
        return (
             <div className="bg-slate-50 min-h-screen py-12 flex items-center justify-center">
                <div className="max-w-xl mx-auto bg-white p-8 rounded-xl shadow-lg text-center">
                    <h2 className="text-2xl font-bold text-slate-900">Access Denied</h2>
                    <p className="text-slate-600 mt-2">You must be logged in as a Provider to access this page.</p>
                </div>
             </div>
        );
    }
    
    if (!profile) {
        return (
            <div className="container mx-auto px-4 py-8">
                 <div className="p-6 bg-sky-50 border border-sky-200 rounded-lg shadow-sm">
                    <div className="flex items-start gap-4">
                        <Info className="h-6 w-6 text-sky-600 flex-shrink-0 mt-1" />
                        <div>
                            <h2 className="text-xl font-semibold text-sky-900">Welcome! Let's Get You Set Up.</h2>
                            <p className="text-sky-800 mt-2">Your professional profile is not yet created. Customers can't find or book you until you add your business details.</p>
                            <Link to="/provider/profile" className="mt-4 inline-block bg-[#111827] text-white font-semibold py-2 px-5 rounded-lg hover:bg-[#1f2937] transition-colors">
                                Create Your Profile Now
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-slate-800">Dashboard</h1>
                <p className="text-slate-600 mt-1">Welcome back, {user.fullName}! Here's a summary of your business.</p>
            </div>

            {/* --- Stat Cards Section (Now with two rows) --- */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <StatCard 
                    icon={CalendarCheck}
                    title="Today's Appointments"
                    value={todaysAppointmentsCount}
                    linkTo="/provider/appointments"
                    linkText="View all appointments"
                    colorClass="bg-green-500"
                />
                <StatCard 
                    icon={Clock}
                    title="Pending Requests"
                    value={pendingAppointmentsCount}
                    linkTo="/provider/appointments"
                    linkText="Review requests"
                    colorClass="bg-amber-500"
                />
                 <StatCard 
                    icon={BarChart2}
                    title="Total Earnings (This Month)"
                    value={totalEarnings}
                    linkText="View earnings report"
                    colorClass="bg-sky-500"
                />
                {/* --- NEW STAT CARDS --- */}
                 <StatCard 
                    icon={Users}
                    title="Total Customers"
                    value={uniqueCustomers}
                    linkText="View customer list"
                    colorClass="bg-indigo-500"
                />
                 <StatCard 
                    icon={Briefcase}
                    title="Services Offered"
                    value={servicesOfferedCount}
                    linkTo="/provider/services"
                    linkText="Manage services"
                    colorClass="bg-rose-500"
                />
            </div>

            {/* --- Recent Activity Section --- */}
            <div className="mt-10">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-bold text-slate-800">Recent Activity</h2>
                    <Link to="/provider/appointments" className="text-sm font-semibold text-sky-600 hover:text-sky-700">
                        View All Appointments &rarr;
                    </Link>
                </div>
                <div className="bg-white p-4 rounded-xl shadow-lg">
                    {appointments.slice(0, 5).map(app => (
                        <div key={app.id} className="flex items-center justify-between p-3 border-b last:border-b-0">
                            <div>
                                <p className="font-semibold text-slate-700">{app.serviceName}</p>
                                <p className="text-sm text-slate-500">with {app.customerFullName}</p>
                            </div>
                            <div className="text-right">
                                <p className="font-semibold text-slate-700">{new Date(app.appointmentDateTime).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })}</p>
                                <p className="text-sm text-slate-500">{new Date(app.appointmentDateTime).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}</p>
                            </div>
                        </div>
                    ))}
                    {appointments.length === 0 && (
                        <p className="text-center text-slate-500 py-8">No recent activity.</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProviderDashboardPage;

