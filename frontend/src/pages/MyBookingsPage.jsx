import { useState, useEffect } from 'react';
import customerService from '../services/customerService.js';
import LoadingSpinner from '../components/common/LoadingSpinner.jsx';
import { Calendar, Clock, AlertCircle, Trash2 } from 'lucide-react'; // <-- Import the Trash2 icon

const getStatusBadge = (status) => {
    switch (status) {
        case 'PENDING': return 'bg-yellow-100 text-yellow-800';
        case 'CONFIRMED': return 'bg-green-100 text-green-800';
        case 'CANCELLED': return 'bg-red-100 text-red-800';
        case 'COMPLETED': return 'bg-blue-100 text-blue-800';
        default: return 'bg-gray-100 text-gray-800';
    }
};

const MyBookingsPage = () => {
    const [bookings, setBookings] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isClearing, setIsClearing] = useState(false); // <-- New loading state for the clear button
    const [error, setError] = useState('');

    useEffect(() => {
        setIsLoading(true);
        customerService.getMyBookings()
            .then(response => {
                const sortedBookings = response.data.sort((a, b) => new Date(b.appointmentDateTime) - new Date(a.appointmentDateTime));
                setBookings(sortedBookings);
            })
            .catch(err => {
                console.error("Error fetching bookings:", err);
                setError("Could not load your bookings. Please try again later.");
            })
            .finally(() => setIsLoading(false));
    }, []);

    // --- THIS IS THE NEW HANDLER FUNCTION ---
    const handleClearHistory = async () => {
        // Professional practice: always confirm a destructive action.
        if (window.confirm("Are you sure you want to permanently delete your entire booking history? This action cannot be undone.")) {
            setIsClearing(true);
            try {
                await customerService.clearMyHistory();
                // On success, clear the bookings from the state to instantly update the UI.
                setBookings([]); 
            } catch (err) {
                console.error("Failed to clear history:", err);
                alert("Could not clear your booking history. Please try again.");
            } finally {
                setIsClearing(false);
            }
        }
    };

    if (isLoading) {
        return <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center"><LoadingSpinner /></div>;
    }

    if (error) {
        return <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center text-red-600 p-4 text-center">{error}</div>;
    }

    return (
        <div className="bg-slate-50 min-h-[calc(100vh-14rem)]">
            <div className="container mx-auto px-4 py-12">
                <div className="max-w-4xl mx-auto">
                    <div className="flex justify-between items-center mb-8">
                        <div>
                            <h1 className="text-4xl font-extrabold text-slate-800">My Appointments</h1>
                            <p className="text-slate-600 mt-2">Here's a history of all your bookings and their current status.</p>
                        </div>
                        {/* --- THIS IS THE NEW BUTTON --- */}
                        {/* Only show the button if there are bookings to clear */}
                        {bookings.length > 0 && (
                            <button
                                onClick={handleClearHistory}
                                disabled={isClearing}
                                className="flex items-center gap-2 text-sm font-semibold text-red-600 bg-red-100 hover:bg-red-200 px-4 py-2 rounded-lg transition-colors disabled:opacity-50"
                            >
                                <Trash2 size={16} />
                                {isClearing ? 'Clearing...' : 'Clear History'}
                            </button>
                        )}
                    </div>

                    <div className="space-y-6">
                        {bookings.length > 0 ? (
                            bookings.map(booking => (
                                <div key={booking.id} className="bg-white p-6 rounded-xl shadow-md transition-shadow hover:shadow-lg">
                                    <div className="flex flex-col sm:flex-row justify-between">
                                        <div>
                                            <p className="text-lg font-bold text-slate-800">{booking.serviceName}</p>
                                            <div className="flex items-center gap-2 text-sm text-slate-600 mt-2">
                                                <Calendar size={14} />
                                                <span>{new Date(booking.appointmentDateTime).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                                            </div>
                                            <div className="flex items-center gap-2 text-sm text-slate-600">
                                                <Clock size={14} />
                                                <span>{new Date(booking.appointmentDateTime).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true })}</span>
                                            </div>
                                        </div>
                                        <div className="flex flex-col items-start sm:items-end mt-4 sm:mt-0">
                                            <span className={`px-3 py-1 text-sm font-semibold rounded-full ${getStatusBadge(booking.status)}`}>
                                                {booking.status}
                                            </span>
                                            <p className="font-bold text-xl text-slate-800 mt-2">₹{booking.priceAtBooking}</p>
                                        </div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="text-center text-slate-500 py-20 bg-white rounded-xl shadow-md">
                                <AlertCircle className="mx-auto h-12 w-12 text-slate-400" />
                                <h3 className="mt-4 text-lg font-semibold">You have no bookings yet</h3>
                                <p className="mt-1 text-sm">Find and book a service on the Explore page!</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MyBookingsPage;