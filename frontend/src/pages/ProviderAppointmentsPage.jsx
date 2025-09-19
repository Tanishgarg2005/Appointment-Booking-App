import { useState, useEffect } from 'react';
import providerService from '/src/services/providerService.js';
import LoadingSpinner from '/src/components/common/LoadingSpinner.jsx';
import { Calendar, Clock, User, AlertCircle, Check, X } from 'lucide-react';

const getStatusBadge = (status) => {
    switch (status) {
        case 'PENDING': return 'bg-yellow-100 text-yellow-800';
        case 'CONFIRMED': return 'bg-green-100 text-green-800';
        case 'CANCELLED': return 'bg-red-100 text-red-800';
        case 'COMPLETED': return 'bg-blue-100 text-blue-800';
        default: return 'bg-gray-100 text-gray-800';
    }
};

const ProviderAppointmentsPage = () => {
    const [appointments, setAppointments] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        setIsLoading(true);
        providerService.getProviderAppointments()
            .then(response => {
                setAppointments(response.data);
            })
            .catch(err => {
                console.error("Error fetching appointments:", err);
                setError("Could not load your appointments. Please try again later.");
            })
            .finally(() => setIsLoading(false));
    }, []);

    const handleStatusUpdate = (appointmentId, newStatus) => {
        const originalAppointments = [...appointments];
        const updatedAppointments = appointments.map(app => 
            app.id === appointmentId ? { ...app, status: newStatus } : app
        );
        setAppointments(updatedAppointments);

        providerService.updateAppointmentStatus(appointmentId, newStatus)
            .catch(err => {
                console.error("Failed to update status:", err);
                alert("Failed to update appointment status. Please try again.");
                setAppointments(originalAppointments);
            });
    };

    if (isLoading) {
        return <div className="p-8 text-center"><LoadingSpinner /></div>;
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="mb-6">
                <h1 className="text-3xl font-bold text-slate-800">Manage Appointments</h1>
                <p className="text-slate-600 mt-1">Review, confirm, or cancel your upcoming and past bookings.</p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-lg">
                <h3 className="text-xl font-bold text-slate-900 mb-4">Your Appointments</h3>
                {error ? (
                    <div className="bg-red-50 text-red-700 p-4 rounded-lg text-center">{error}</div>
                ) : (
                    <div className="space-y-4">
                        {appointments.length > 0 ? (
                            appointments.map(app => (
                                <div key={app.id} className="p-4 border rounded-lg bg-slate-50 transition-shadow">
                                    <div className="flex flex-col sm:flex-row justify-between sm:items-center">
                                        <div>
                                            <p className="font-bold text-slate-800">{app.serviceName}</p>
                                            <div className="flex items-center gap-2 text-sm text-slate-600 mt-1">
                                                <User size={14} />
                                                <span>{app.customerFullName}</span>
                                            </div>
                                            <div className="flex items-center gap-2 text-sm text-slate-600">
                                                <Calendar size={14} />
                                                <span>{new Date(app.appointmentDateTime).toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                                            </div>
                                            <div className="flex items-center gap-2 text-sm text-slate-600">
                                                <Clock size={14} />
                                                <span>{new Date(app.appointmentDateTime).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true })}</span>
                                            </div>
                                        </div>
                                        <div className="flex flex-col items-start sm:items-end mt-4 sm:mt-0">
                                            <span className={`px-2.5 py-0.5 text-xs font-semibold rounded-full ${getStatusBadge(app.status)}`}>
                                                {app.status}
                                            </span>
                                            {app.status === 'PENDING' && (
                                                <div className="flex items-center gap-2 mt-3">
                                                    <button 
                                                        onClick={() => handleStatusUpdate(app.id, 'CANCELLED')}
                                                        className="flex items-center gap-1.5 text-sm font-semibold text-red-600 bg-red-100 hover:bg-red-200 px-3 py-1.5 rounded-md transition-colors"
                                                    >
                                                        <X size={14} /> Cancel
                                                    </button>
                                                    <button 
                                                        onClick={() => handleStatusUpdate(app.id, 'CONFIRMED')}
                                                        className="flex items-center gap-1.5 text-sm font-semibold text-white bg-green-600 hover:bg-green-700 px-3 py-1.5 rounded-md transition-colors"
                                                    >
                                                        <Check size={14} /> Confirm
                                                    </button>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="text-center text-slate-500 py-10 border-2 border-dashed rounded-lg">
                                <AlertCircle className="mx-auto h-8 w-8 text-slate-400" />
                                <p className="mt-2">You have no appointments yet.</p>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProviderAppointmentsPage;

