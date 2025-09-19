import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import apiClient from '/src/services/api.js';
import LoadingSpinner from '/src/components/common/LoadingSpinner.jsx';
import { MapPin, Phone, Globe, Award, Star, Clock } from 'lucide-react';

const ProviderDetailPage = () => {
    const { id } = useParams(); 
    
    const [providerData, setProviderData] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        setIsLoading(true);
        apiClient.get(`/public/providers/${id}`)
            .then(response => {
                setProviderData(response.data);
            })
            .catch(err => {
                console.error("Error fetching provider details:", err);
                setError("Could not find the requested provider. They may no longer be on the platform.");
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
        <div className="bg-gray-50 min-h-screen">
            <div className="h-60 bg-gray-800 relative">
                 <img 
                    src={`https://placehold.co/1200x400/1F2937/FFFFFF?text=${encodeURIComponent(profile.businessName)}`} 
                    alt={`${profile.businessName} cover`}
                    className="w-full h-full object-cover opacity-50"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            </div>

            <div className="container mx-auto px-4 -mt-24 relative z-10">
                <div className="bg-white rounded-xl shadow-xl p-6 md:p-8">
                    <div className="flex flex-col md:flex-row md:items-end gap-6">
                        <div className="flex-grow">
                            <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900">{profile.businessName}</h1>
                            <p className="mt-1 text-lg font-semibold text-blue-600">{profile.specialization}</p>
                            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-gray-600">
                                <span className="flex items-center gap-2"><MapPin size={14} /> {profile.location}</span>
                                <span className="flex items-center gap-2"><Phone size={14} /> {profile.contactNumber}</span>
                                {profile.websiteUrl && <a href={profile.websiteUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-blue-600 hover:underline"><Globe size={14} /> Visit Website</a>}
                                <span className="flex items-center gap-2"><Award size={14} /> {profile.yearsOfExperience} years of experience</span>
                            </div>
                        </div>
                        <div className="flex-shrink-0 flex items-center gap-1 text-lg bg-yellow-100 text-yellow-800 font-bold px-4 py-1.5 rounded-full">
                            <Star size={16} className="text-yellow-600" />
                            <span>{profile.averageRating.toFixed(1)}</span>
                        </div>
                    </div>
                     <div className="border-t my-8"></div>
                     <div>
                        <h2 className="text-xl font-bold text-gray-800 mb-3">About {profile.businessName}</h2>
                        <p className="text-gray-600 whitespace-pre-wrap leading-relaxed">{profile.bio}</p>
                     </div>
                </div>

                <div className="mt-8">
                     <h2 className="text-2xl font-bold text-gray-800 mb-4 px-2">Services Offered</h2>
                     <div className="bg-white rounded-xl shadow-xl">
                        <div className="divide-y divide-gray-200">
                            {services.length > 0 ? (
                                services.map(service => (
                                    <div key={service.id} className="p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center">
                                        <div className="mb-4 sm:mb-0">
                                            <h3 className="text-lg font-semibold text-gray-900">{service.serviceName}</h3>
                                            <p className="text-sm text-gray-600 max-w-xl mt-1">{service.description}</p>
                                        </div>
                                        <div className="flex items-center gap-6 flex-shrink-0 w-full sm:w-auto justify-between">
                                            <div className="text-center">
                                                <p className="text-sm text-gray-500">Duration</p>
                                                <p className="font-semibold text-gray-800 flex items-center gap-1"><Clock size={14}/> {service.durationInMinutes} min</p>
                                            </div>
                                            <div className="text-center">
                                                <p className="text-sm text-gray-500">Price</p>
                                                <p className="font-bold text-xl text-gray-900">₹{service.price}</p>
                                            </div>
                                            <button className="bg-[#111827] text-white font-semibold py-2 px-5 rounded-lg hover:bg-[#1f2937] transition-colors shadow-sm">
                                                Book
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
             <div className="py-8"></div>
        </div>
    );
};

export default ProviderDetailPage;

