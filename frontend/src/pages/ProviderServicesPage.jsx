import { useState, useEffect, Fragment } from 'react';
import providerService from '../services/providerService.js';
import { Briefcase, PlusCircle, Edit, Trash2, X } from 'lucide-react';
import LoadingSpinner from '../components/common/LoadingSpinner.jsx';

// We are moving the ServiceModal directly into this file to keep it self-contained.
const ServiceModal = ({ mode, service, onClose, onServiceAdded, onServiceUpdated }) => {
    const [serviceData, setServiceData] = useState({
        serviceName: service?.serviceName || '',
        description: service?.description || '',
        price: service?.price || '',
        durationInMinutes: service?.durationInMinutes || ''
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setServiceData({ ...serviceData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            if (mode === 'add') {
                const response = await providerService.addService(serviceData);
                onServiceAdded(response.data);
            } else {
                const response = await providerService.updateService(service.id, serviceData);
                onServiceUpdated(response.data);
            }
            onClose();
        } catch (err) {
            setError(err.response?.data?.message || `Failed to ${mode} service.`);
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50 p-4">
            <div className="bg-white p-8 rounded-lg shadow-2xl w-full max-w-lg">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-slate-900">{mode === 'add' ? 'Add New Service' : 'Edit Service'}</h2>
                    <button onClick={onClose} className="text-slate-500 hover:text-slate-800 transition-colors"><X size={24} /></button>
                </div>
                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Form fields remain the same as before */}
                    {error && <div className="bg-red-100 text-red-700 p-3 rounded-md text-sm">{error}</div>}
                    <div>
                        <label htmlFor="serviceName" className="block text-sm font-medium text-slate-700">Service Name</label>
                        <input type="text" name="serviceName" value={serviceData.serviceName} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-sky-500 focus:border-sky-500 sm:text-sm" />
                    </div>
                    <div>
                        <label htmlFor="description" className="block text-sm font-medium text-slate-700">Description</label>
                        <textarea name="description" value={serviceData.description} onChange={handleChange} rows="3" required className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-sky-500 focus:border-sky-500 sm:text-sm"></textarea>
                    </div>
                    <div className="flex gap-4">
                        <div className="w-1/2">
                            <label htmlFor="price" className="block text-sm font-medium text-slate-700">Price (₹)</label>
                            <input type="number" name="price" value={serviceData.price} onChange={handleChange} required min="0" className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-sky-500 focus:border-sky-500 sm:text-sm" />
                        </div>
                        <div className="w-1/2">
                            <label htmlFor="durationInMinutes" className="block text-sm font-medium text-slate-700">Duration (minutes)</label>
                            <input type="number" name="durationInMinutes" value={serviceData.durationInMinutes} onChange={handleChange} required min="1" className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-sky-500 focus:border-sky-500 sm:text-sm" />
                        </div>
                    </div>
                    <div className="flex justify-end pt-4 gap-3">
                         <button type="button" onClick={onClose} className="py-2 px-6 rounded-lg text-sm font-semibold bg-slate-200 hover:bg-slate-300 text-slate-800 transition-colors">Cancel</button>
                        <button type="submit" disabled={loading} className="inline-flex justify-center py-2 px-6 border border-transparent shadow-sm text-sm font-semibold rounded-lg text-white bg-slate-800 hover:bg-slate-900 disabled:bg-slate-400 transition-colors">
                            {loading ? 'Saving...' : 'Save Changes'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};


const ProviderServicesPage = () => {
    const [services, setServices] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [modalConfig, setModalConfig] = useState({ isOpen: false, mode: 'add', service: null });

    useEffect(() => {
        providerService.getMyServices()
            .then(response => setServices(response.data))
            .catch(err => console.error("Error fetching services:", err))
            .finally(() => setIsLoading(false));
    }, []);

    const handleServiceAdded = (newService) => {
        setServices(current => [...current, newService]);
    };

    const handleServiceUpdated = (updatedService) => {
        setServices(current => current.map(s => s.id === updatedService.id ? updatedService : s));
    };

    const handleDeleteService = async (serviceId) => {
        if (window.confirm("Are you sure you want to delete this service? This action cannot be undone.")) {
            try {
                await providerService.deleteService(serviceId);
                setServices(current => current.filter(s => s.id !== serviceId));
            } catch (error) {
                console.error("Failed to delete service:", error);
                alert("Could not delete service. Please try again.");
            }
        }
    };
    
    return (
        <Fragment>
            {modalConfig.isOpen && <ServiceModal {...modalConfig} onClose={() => setModalConfig({ isOpen: false })} onServiceAdded={handleServiceAdded} onServiceUpdated={handleServiceUpdated} />}

            <div className="container mx-auto px-4 py-8">
                <div className="flex justify-between items-center mb-6">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-800">Manage Your Services</h1>
                        <p className="text-slate-600 mt-1">Add, edit, or delete the services you offer to customers.</p>
                    </div>
                    <button 
                        onClick={() => setModalConfig({ isOpen: true, mode: 'add', service: null })}
                        className="flex items-center gap-2 text-sm font-semibold text-white bg-slate-800 hover:bg-slate-900 py-2.5 px-5 rounded-lg transition-colors shadow-sm"
                    >
                        <PlusCircle size={16} /> Add New Service
                    </button>
                </div>

                <div className="bg-white p-4 rounded-xl shadow-lg">
                    {isLoading ? (
                        <div className="text-center py-12"><LoadingSpinner /></div>
                    ) : services.length > 0 ? (
                        <div className="divide-y divide-slate-200">
                            {services.map(service => (
                                <div key={service.id} className="p-4 flex justify-between items-center">
                                    <div>
                                        <p className="font-semibold text-slate-800">{service.serviceName}</p>
                                        <p className="text-sm text-slate-500">{service.durationInMinutes} min &bull; ₹{service.price}</p>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <button onClick={() => setModalConfig({ isOpen: true, mode: 'edit', service: service })} className="text-slate-500 hover:text-sky-600 p-2"><Edit size={18} /></button>
                                        <button onClick={() => handleDeleteService(service.id)} className="text-slate-500 hover:text-red-600 p-2"><Trash2 size={18} /></button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                         <div className="text-center text-slate-500 py-16">
                            <Briefcase className="mx-auto h-12 w-12 text-slate-400" />
                            <h3 className="mt-2 text-lg font-semibold">No services found</h3>
                            <p className="mt-1 text-sm">Get started by adding your first service.</p>
                        </div>
                    )}
                </div>
            </div>
        </Fragment>
    );
};

export default ProviderServicesPage;