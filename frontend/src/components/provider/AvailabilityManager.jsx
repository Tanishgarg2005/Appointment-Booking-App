import { useState, useEffect } from 'react';
import providerService from '../../services/providerService.js';
import { Clock, ChevronLeft, ChevronRight } from 'lucide-react';

const dayNames = ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'];

const AvailabilityManager = () => {
    const [weekDates, setWeekDates] = useState([]);
    const [availability, setAvailability] = useState({});
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [initialLoad, setInitialLoad] = useState(true);
    const [currentWeekOffset, setCurrentWeekOffset] = useState(0);

    const getWeekDays = (offset) => {
        const today = new Date();
        today.setDate(today.getDate() + (offset * 7));
        const firstDayOfWeek = today.getDate() - today.getDay() + (today.getDay() === 0 ? -6 : 1);
        const startDate = new Date(today.setDate(firstDayOfWeek));
        
        const dates = [];
        for (let i = 0; i < 7; i++) {
            const date = new Date(startDate);
            date.setDate(startDate.getDate() + i);
            dates.push(date);
        }
        return dates;
    };

    useEffect(() => {
        const dates = getWeekDays(currentWeekOffset);
        setWeekDates(dates);

        providerService.getMyAvailability()
            .then(response => {
                const fetchedAvailability = response.data.reduce((acc, curr) => {
                    acc[curr.dayOfWeek] = curr;
                    return acc;
                }, {});
                
                // --- THIS IS THE ROBUST INITIALIZATION ---
                // Ensure every day of the week has a defined state.
                const fullWeekState = {};
                dayNames.forEach(day => {
                    fullWeekState[day] = fetchedAvailability[day] || { 
                        dayOfWeek: day,
                        startTime: '09:00', 
                        endTime: '17:00', 
                        isAvailable: true 
                    };
                });
                setAvailability(fullWeekState);
            })
            .catch(err => {
                console.error("Could not fetch availability", err);
            })
            .finally(() => setInitialLoad(false));
    }, [currentWeekOffset]);

    const handleTimeChange = (day, field, value) => {
        setAvailability(prev => ({
            ...prev,
            [day]: { ...prev[day], [field]: value }
        }));
    };

    const handleToggleAvailable = (day) => {
        setAvailability(prev => ({
            ...prev,
            [day]: { ...prev[day], isAvailable: !prev[day].isAvailable }
        }));
    };
    
    const handleSave = async () => {
        setLoading(true);
        setError('');
        // Convert the state object back into an array for the payload
        const payload = Object.values(availability);

        try {
            await providerService.saveMyAvailability(payload);
            alert('Availability updated successfully!');
        } catch (err) {
            console.error("Failed to save availability:", err); 
            setError('Failed to save availability. Please try again.');
        } finally {
            setLoading(false);
        }
    };
    
    if (initialLoad) {
        return <div className="text-center p-8">Loading availability...</div>;
    }

    return (
        <div className="bg-white p-6 rounded-xl shadow-lg">
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold text-gray-900">Set Your Weekly Availability</h3>
                <div className="flex items-center gap-2">
                    <button onClick={() => setCurrentWeekOffset(currentWeekOffset - 1)} className="p-1.5 rounded-md hover:bg-gray-100"><ChevronLeft size={20} /></button>
                    <span className="font-semibold text-gray-700 text-sm">
                        {weekDates.length > 0 && `${weekDates[0].toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })} - ${weekDates[6].toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}`}
                    </span>
                    <button onClick={() => setCurrentWeekOffset(currentWeekOffset + 1)} className="p-1.5 rounded-md hover:bg-gray-100"><ChevronRight size={20} /></button>
                </div>
            </div>
            {error && <div className="bg-red-100 text-red-700 p-3 rounded-md mb-4">{error}</div>}
            <div className="space-y-4">
                {weekDates.map(date => {
                    const dayOfWeek = date.toLocaleDateString('en-US', { weekday: 'long' }).toUpperCase();
                    const dayAvailability = availability[dayOfWeek];
                    
                    if (!dayAvailability) return null; // Render nothing until state is ready

                    return (
                        <div key={date.toISOString()} className={`grid grid-cols-1 md:grid-cols-3 items-center gap-4 p-3 border rounded-lg ${!dayAvailability.isAvailable ? 'bg-gray-50' : ''}`}>
                            <div className="flex items-center gap-3">
                                <input 
                                    type="checkbox" 
                                    className="h-5 w-5 rounded text-blue-600 focus:ring-blue-500 border-gray-300"
                                    checked={dayAvailability.isAvailable}
                                    onChange={() => handleToggleAvailable(dayOfWeek)}
                                />
                                <div className="flex flex-col">
                                    <span className="font-semibold text-gray-800">{date.toLocaleDateString('en-US', { weekday: 'long' })}</span>
                                    <span className="text-xs text-gray-500">{date.toLocaleDateString('en-IN', { day: 'numeric', month: 'long' })}</span>
                                </div>
                            </div>
                            {dayAvailability.isAvailable ? (
                                <div className="md:col-span-2 flex items-center gap-2">
                                    <input 
                                        type="time" 
                                        value={dayAvailability.startTime} 
                                        onChange={(e) => handleTimeChange(dayOfWeek, 'startTime', e.target.value)}
                                        className="w-full px-2 py-1.5 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-[#111827] focus:border-[#111827] sm:text-sm"
                                    />
                                    <span className="text-gray-500">-</span>
                                    <input 
                                        type="time" 
                                        value={dayAvailability.endTime} 
                                        onChange={(e) => handleTimeChange(dayOfWeek, 'endTime', e.target.value)}
                                        className="w-full px-2 py-1.5 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-[#111827] focus:border-[#111827] sm:text-sm"
                                    />
                                </div>
                            ) : (
                                <div className="md:col-span-2 text-center text-gray-500 font-medium bg-gray-100 p-2 rounded-md">
                                    Unavailable
                                </div>
                            )}
                        </div>
                    )
                })}
            </div>
             <div className="text-right mt-6">
                <button
                    onClick={handleSave}
                    disabled={loading}
                    className="inline-flex items-center gap-2 justify-center py-2 px-6 border border-transparent shadow-sm text-sm font-semibold rounded-lg text-white bg-[#111827] hover:bg-[#1f2937] disabled:bg-gray-400 transition-colors"
                >
                    <Clock size={16} /> {loading ? 'Saving...' : 'Save Changes'}
                </button>
            </div>
        </div>
    );
};

export default AvailabilityManager;