import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import apiClient from '/src/services/api.js';
import LoadingSpinner from '/src/components/common/LoadingSpinner.jsx';
import { MapPin, Star, Search } from 'lucide-react';

// ProviderCard component remains the same
const ProviderCard = ({ profile }) => {
    return (
        <Link to={`/provider/${profile.id}`} className="block bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden">
            <div className="h-40 bg-gray-200">
                <img 
                    src={`https://placehold.co/600x400/E2E8F0/475569?text=${encodeURIComponent(profile.businessName)}`} 
                    alt={`${profile.businessName} cover`}
                    className="w-full h-full object-cover"
                />
            </div>
            <div className="p-4">
                <div className="flex justify-between items-start">
                    <h3 className="font-bold text-lg text-gray-900 truncate">{profile.businessName}</h3>
                    <div className="flex-shrink-0 flex items-center gap-1 text-sm bg-yellow-100 text-yellow-800 font-semibold px-2 py-0.5 rounded-full">
                        <Star size={12} className="text-yellow-600" />
                        <span>{profile.averageRating.toFixed(1)}</span>
                    </div>
                </div>
                <p className="font-semibold text-blue-600 text-sm truncate">{profile.specialization}</p>
                <div className="flex items-center gap-2 text-sm text-gray-500 mt-2">
                    <MapPin size={14} />
                    <span className="truncate">{profile.location}</span>
                </div>
            </div>
        </Link>
    );
};


const ExplorePage = () => {
    const [providers, setProviders] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');
    const [searchTerm, setSearchTerm] = useState(''); // State for the search input

    // This effect now re-runs whenever the 'searchTerm' changes
    useEffect(() => {
        setIsLoading(true);
        // We construct the URL with the searchTerm query parameter
        apiClient.get(`/public/providers?searchTerm=${searchTerm}`)
            .then(response => {
                setProviders(response.data);
            })
            .catch(err => {
                console.error("Error fetching providers:", err);
                setError("Could not load providers. Please try again later.");
            })
            .finally(() => {
                setIsLoading(false);
            });
    }, [searchTerm]); // The effect's dependency array now includes searchTerm

    return (
        <div className="bg-gray-50 min-h-[calc(100vh-4rem)]">
            <div className="container mx-auto px-4 py-12">
                <div className="max-w-2xl mx-auto text-center">
                    <h1 className="text-4xl font-extrabold text-gray-900">Find & Book Top-Rated Providers</h1>
                    <p className="mt-2 text-lg text-gray-600">
                        Search for a specific service, specialist, or location.
                    </p>
                    
                    {/* --- This is the new Search Bar --- */}
                    <div className="mt-6 relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Search className="h-5 w-5 text-gray-400" />
                        </div>
                        <input
                            type="text"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-[#111827] focus:border-[#111827] sm:text-sm"
                            placeholder="Search for 'dental', 'fitness', 'Patiala'..."
                        />
                    </div>
                </div>

                <div className="mt-12">
                    {isLoading ? (
                        <div className="flex justify-center"><LoadingSpinner /></div>
                    ) : error ? (
                        <p className="text-center text-red-600">{error}</p>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                            {providers.length > 0 ? (
                                providers.map(profile => (
                                    <ProviderCard key={profile.id} profile={profile} />
                                ))
                            ) : (
                                <p className="col-span-full text-center text-gray-500 py-10">No providers found matching your search.</p>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ExplorePage;

