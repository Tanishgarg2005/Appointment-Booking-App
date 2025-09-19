import { useState, useEffect, Fragment } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import apiClient from '/src/services/api.js';
import appointmentService from '/src/services/appointmentService.js';
import LoadingSpinner from '/src/components/common/LoadingSpinner.jsx';
import { useAuth } from '/src/context/AuthContext.jsx';
import { MapPin, Globe, Award, Star, Clock, ChevronRight, X } from 'lucide-react';
import publicService from '/src/services/publicService.js';

// A completely redesigned, professional Booking Modal
const BookingModal = ({ service, profile, onClose }) => {
    const navigate = useNavigate();
    const { user } = useAuth();
    const [selectedDate, setSelectedDate] = useState('');
    const [selectedTime, setSelectedTime] = useState('');
    
    const [availableSlots, setAvailableSlots] = useState([]);
    const [slotsLoading, setSlotsLoading] = useState(false);

    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (selectedDate) {
            setSlotsLoading(true);
            setAvailableSlots([]);
            setSelectedTime('');
            setError('');
            
            publicService.getAvailableSlots(profile.userId, service.id, new Date(selectedDate))
                .then(response => {
                    setAvailableSlots(response.data);
                })
                .catch(err => {
                    console.error("Error fetching slots:", err);
                    setError("Could not load available slots for this day. The provider may be fully booked or unavailable.");
                })
                .finally(() => {
                    setSlotsLoading(false);
                });
        }
    }, [selectedDate, profile.userId, service.id]);

    const handleBookingSubmit = async (e) => {
        e.preventDefault();
        if (!user) {
            setError("You must be logged in to book. Please log in or create an account.");
            return;
        }
        
        setLoading(true);
        setError('');
        
        try {
            const appointmentDateTime = `${selectedDate}T${selectedTime}`;
            const bookingData = {
                providerId: profile.userId,
                serviceId: service.id,
                appointmentDateTime: appointmentDateTime
            };

            await appointmentService.bookAppointment(bookingData);
            alert("Appointment requested successfully! The provider will confirm shortly.");
            navigate('/'); // Navigate on success

        } catch (err) {
            console.error("Booking failed:", err);
            setError(err.response?.data || "Could not book appointment. The selected slot may no longer be available.");
        } finally {
            setLoading(false); // This will run regardless of success or failure
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50 p-4">
            <div className="bg-white p-8 rounded-lg shadow-2xl w-full max-w-lg">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-2xl font-bold text-gray-900">Book Appointment</h2>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-800 transition-colors"><X size={24} /></button>
                </div>
                <div className="border-t pt-4">
                    <p className="font-semibold text-lg">{service.serviceName}</p>
                    <p className="text-sm text-gray-600">with {profile.businessName}</p>
                    <div className="flex justify-between items-center mt-2">
                        <span className="text-gray-700">{service.durationInMinutes} minutes</span>
                        <span className="font-bold text-xl">₹{service.price}</span>
                    </div>
                </div>
                <form onSubmit={handleBookingSubmit} className="space-y-6 mt-6">
                    {error && <div className="bg-red-100 text-red-700 p-3 rounded-md text-sm">{error}</div>}
                    {!user && <div className="bg-yellow-100 text-yellow-800 p-3 rounded-md text-sm">Please <Link to="/login" className="font-bold underline">log in</Link> to continue.</div>}
                    
                    <div>
                        <label htmlFor="appointmentDate" className="block text-sm font-medium text-gray-700 mb-1">1. Select a Date</label>
                        <input
                            type="date"
                            name="appointmentDate"
                            id="appointmentDate"
                            value={selectedDate}
                            onChange={(e) => setSelectedDate(e.target.value)}
                            required
                            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-[#111827] focus:border-[#111827]"
                            min={new Date().toISOString().split("T")[0]}
                        />
                    </div>

                    {selectedDate && (
                        <div>
                             <label className="block text-sm font-medium text-gray-700 mb-2">2. Select an Available Time</label>
                             {slotsLoading ? (
                                <div className="text-center p-4 text-gray-600">Loading slots...</div>
                             ) : availableSlots.length > 0 ? (
                                 <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                                    {availableSlots.map(time => (
                                        <button
                                            key={time}
                                            type="button"
                                            onClick={() => setSelectedTime(time)}
                                            className={`p-2 rounded-md text-center text-sm font-semibold transition-colors ${selectedTime === time ? 'bg-[#111827] text-white' : 'bg-gray-100 hover:bg-gray-200 text-gray-800'}`}
                                        >
                                            {new Date(`1970-01-01T${time}`).toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit', hour12: true })}
                                        </button>
                                    ))}
                                 </div>
                             ) : (
                                <div className="text-center text-gray-500 bg-gray-100 p-4 rounded-md">
                                    No available slots for this day.
                                </div>
                             )}
                        </div>
                    )}

                    <div className="flex justify-end pt-4 gap-3">
                         <button type="button" onClick={onClose} className="py-2 px-6 rounded-lg text-sm font-semibold bg-gray-200 hover:bg-gray-300 text-gray-800 transition-colors">Cancel</button>
                        <button type="submit" disabled={loading || !selectedDate || !selectedTime || !user} className="inline-flex justify-center py-2 px-6 border border-transparent shadow-sm text-sm font-semibold rounded-lg text-white bg-[#111827] hover:bg-[#1f2937] disabled:bg-gray-400 transition-colors">
                            {loading ? 'Confirming...' : 'Confirm Booking'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};


const ProviderDetailPage = () => {
    const { id } = useParams(); 
    const [providerData, setProviderData] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');
    const [bookingModal, setBookingModal] = useState({ isOpen: false, service: null });

    useEffect(() => {
        setIsLoading(true);
        apiClient.get(`/public/providers/${id}`)
            .then(response => {
                setProviderData(response.data);
            })
            .catch(err => {
                console.error("Error fetching provider details:", err);
                setError("Could not find the requested provider.");
            })
            .finally(() => {
                setIsLoading(false);
            });
    }, [id]);

    if (isLoading) {
        return <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center"><LoadingSpinner /></div>;
    }

    if (error) {
       return <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center text-red-600 p-4 text-center">{error}</div>;
    }

    if (!providerData) {
        return null; 
    }

    const { profile, services } = providerData;

    return (
        <Fragment>
            {bookingModal.isOpen && <BookingModal service={bookingModal.service} profile={profile} onClose={() => setBookingModal({ isOpen: false, service: null })} />}
            <div className="bg-gray-50 min-h-screen">
                <div className="h-48 md:h-64 bg-gray-800 relative">
                     <img 
                        src={`https://placehold.co/1200x400/1F2937/FFFFFF?text=`} 
                        alt={`${profile.businessName} cover`}
                        className="w-full h-full object-cover opacity-30"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-0 left-0 container mx-auto px-4 py-6">
                        <h1 className="text-3xl md:text-5xl font-extrabold text-white">{profile.businessName}</h1>
                        <p className="mt-1 text-lg font-semibold text-blue-300">{profile.specialization}</p>
                    </div>
                </div>

                <div className="container mx-auto px-4 py-8">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        <div className="lg:col-span-2 space-y-8">
                            <div className="bg-white rounded-xl shadow-md p-6">
                                <h2 className="text-2xl font-bold text-gray-800 mb-4">About</h2>
                                <p className="text-gray-600 whitespace-pre-wrap leading-relaxed">{profile.bio}</p>
                            </div>
                            <div id="services">
                                 <h2 className="text-2xl font-bold text-gray-800 mb-4">Services</h2>
                                 <div className="bg-white rounded-xl shadow-md">
                                    <div className="divide-y divide-gray-200">
                                        {services.length > 0 ? (
                                            services.map(service => (
                                                <div key={service.id} className="p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center">
                                                    <div className="mb-4 sm:mb-0">
                                                        <h3 className="text-lg font-semibold text-gray-900">{service.serviceName}</h3>
                                                        <p className="text-sm text-gray-600 max-w-md mt-1">{service.description}</p>
                                                        <p className="font-semibold text-gray-800 flex items-center gap-1.5 mt-2 text-sm"><Clock size={14}/> {service.durationInMinutes} minutes</p>
                                                    </div>
                                                    <div className="flex items-center gap-4 flex-shrink-0 w-full sm:w-auto justify-end">
                                                        <p className="font-bold text-xl text-gray-900">₹{service.price}</p>
                                                        <button 
                                                            onClick={() => setBookingModal({ isOpen: true, service: service })}
                                                            className="bg-[#111827] text-white font-semibold py-2 px-5 rounded-lg hover:bg-[#1f2937] transition-colors shadow-sm flex items-center gap-2"
                                                        >
                                                            Book <ChevronRight size={16} />
                                                        </button>
                                                    </div>
                                                </div>
                                            ))
                                        ) : (
                                            <p className="text-center text-gray-500 py-12">This provider has not listed any services yet.</p>
                                        )}
                                    </div>
                                 </div>
                            </div>
                        </div>

                        <div className="lg:col-span-1">
                            <div className="sticky top-24 space-y-6">
                                <div className="bg-white rounded-xl shadow-md p-6">
                                    <a href="#services" className="w-full text-center bg-blue-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors block text-lg">
                                        Book a Service
                                    </a>
                                    <div className="mt-6 flex flex-col gap-3 text-sm text-gray-700">
                                        <span className="flex items-center gap-3"><MapPin size={16} className="text-gray-500"/> {profile.location}</span>
                                        {profile.websiteUrl && <a href={profile.websiteUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-blue-600 hover:underline"><Globe size={16} className="text-gray-500"/> Visit Website</a>}
                                        <span className="flex items-center gap-3"><Award size={16} className="text-gray-500"/> {profile.yearsOfExperience} years of experience</span>
                                        <span className="flex items-center gap-3"><Star size={16} className="text-yellow-500"/> {profile.averageRating.toFixed(1)} Rating</span>
                                    </div>
                                </div>
                                 <div className="bg-white rounded-xl shadow-md h-48">
                                    <img src={`https://placehold.co/600x400/E2E8F0/475569?text=Map+Placeholder`} alt="Map" className="w-full h-full object-cover rounded-xl" />
                                 </div>
                            </div>
                        </div>
                    </div>
                </div>
                 <div className="py-8"></div>
            </div>
        </Fragment>
    );
};

export default ProviderDetailPage;

