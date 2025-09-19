import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import providerService from '/src/services/providerService.js';
import { useAuth } from '/src/context/AuthContext.jsx';
import { AlertTriangle } from 'lucide-react';
import LoadingSpinner from '/src/components/common/LoadingSpinner.jsx';

const CreateProfilePage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const [isEditMode, setIsEditMode] = useState(false);
  const [pageLoading, setPageLoading] = useState(true);

  const [formData, setFormData] = useState({
    businessName: '',
    specialization: '',
    location: '',
    contactNumber: '',
    bio: '',
    websiteUrl: '',
    yearsOfExperience: '', 
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (user && user.role === 'PROVIDER') {
      providerService.getMyProfile()
        .then(response => {
          if (response.data) {
            setFormData({
                businessName: response.data.businessName || '',
                specialization: response.data.specialization || '',
                location: response.data.location || '',
                contactNumber: response.data.contactNumber || '',
                bio: response.data.bio || '',
                websiteUrl: response.data.websiteUrl || '',
                yearsOfExperience: response.data.yearsOfExperience || '',
            });
            setIsEditMode(true);
          }
        })
        .catch(err => {
          if (err.response && err.response.status !== 404) {
            setError("Could not load your profile data. Please try again.");
          }
        })
        .finally(() => {
          setPageLoading(false);
        });
    } else {
        setPageLoading(false);
    }
  }, [user]);

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'number' ? (value === '' ? '' : parseInt(value, 10)) : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await providerService.createOrUpdateProfile(formData);
      // Redirect to the dashboard with a success message
      navigate('/provider/dashboard?profile=updated'); 
    } catch (err) {
      setError(err.response?.data?.message || 'An error occurred. Please try again.');
      setLoading(false);
    }
  };
  
  if (pageLoading) {
      return <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center"><LoadingSpinner /></div>;
  }

  if (!user || user.role !== 'PROVIDER') {
    return (
        <div className="bg-slate-50 min-h-screen py-12 flex items-center justify-center">
            <div className="max-w-xl mx-auto bg-white p-8 rounded-xl shadow-lg text-center">
                <AlertTriangle className="mx-auto h-12 w-12 text-amber-500" />
                <h2 className="text-2xl font-bold text-slate-900 mt-4">Access Denied</h2>
                <p className="text-slate-600 mt-2">
                    Only users with a <span className="font-semibold">Provider</span> account can create or edit a profile.
                </p>
            </div>
        </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow-lg">
            <h1 className="text-3xl font-bold text-slate-800 mb-2">
            {isEditMode ? 'Edit Your Provider Profile' : 'Create Your Provider Profile'}
            </h1>
            <p className="text-slate-600 mb-8">This information will be displayed publicly to potential customers.</p>
            
            <form onSubmit={handleSubmit} className="space-y-6">
            {error && <div className="bg-red-100 text-red-700 p-3 rounded-md">{error}</div>}
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                <label htmlFor="businessName" className="block text-sm font-medium text-slate-700">Business Name</label>
                <input type="text" name="businessName" id="businessName" value={formData.businessName} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-sky-500 focus:border-sky-500 sm:text-sm" />
                </div>
                <div>
                <label htmlFor="specialization" className="block text-sm font-medium text-slate-700">Specialization</label>
                <input type="text" name="specialization" id="specialization" value={formData.specialization} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-sky-500 focus:border-sky-500 sm:text-sm" />
                </div>
            </div>

            <div>
                <label htmlFor="location" className="block text-sm font-medium text-slate-700">Location</label>
                <input type="text" name="location" id="location" value={formData.location} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-sky-500 focus:border-sky-500 sm:text-sm" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                <label htmlFor="contactNumber" className="block text-sm font-medium text-slate-700">Contact Number</label>
                <input type="tel" name="contactNumber" id="contactNumber" value={formData.contactNumber} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-sky-500 focus:border-sky-500 sm:text-sm" />
                </div>
                <div>
                <label htmlFor="yearsOfExperience" className="block text-sm font-medium text-slate-700">Years of Experience</label>
                <input type="number" name="yearsOfExperience" id="yearsOfExperience" value={formData.yearsOfExperience} onChange={handleChange} required min="0" className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-sky-500 focus:border-sky-500 sm:text-sm" />
                </div>
            </div>
            
            <div>
                <label htmlFor="websiteUrl" className="block text-sm font-medium text-slate-700">Website URL (Optional)</label>
                <input type="url" name="websiteUrl" id="websiteUrl" value={formData.websiteUrl} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-sky-500 focus:border-sky-500 sm:text-sm" />
            </div>

            <div>
                <label htmlFor="bio" className="block text-sm font-medium text-slate-700">About Your Business</label>
                {/* --- THIS IS THE FIX --- */}
                {/* I've increased the number of rows from 4 to 6 for a taller text area. */}
                <textarea name="bio" id="bio" rows="6" value={formData.bio} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-sky-500 focus:border-sky-500 sm:text-sm"></textarea>
            </div>

            <div className="text-right">
                <button
                type="submit"
                disabled={loading}
                className="inline-flex justify-center py-2 px-6 border border-transparent shadow-sm text-sm font-semibold rounded-lg text-white bg-slate-800 hover:bg-slate-900 disabled:bg-slate-400 transition-colors"
                >
                {loading ? 'Saving...' : (isEditMode ? 'Update Profile' : 'Save Profile')}
                </button>
            </div>
            </form>
        </div>
    </div>
  );
};

export default CreateProfilePage;
