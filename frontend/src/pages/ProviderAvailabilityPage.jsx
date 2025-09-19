import AvailabilityManager from '../components/provider/AvailabilityManager';

const ProviderAvailabilityPage = () => {
    return (
        <div className="container mx-auto px-4 py-8">
            <div className="mb-6">
                <h1 className="text-3xl font-bold text-slate-800">Manage Availability</h1>
                <p className="text-slate-600 mt-1">Set your weekly working hours and manage your schedule.</p>
            </div>
            
            {/* The main content of this page is the AvailabilityManager component */}
            <AvailabilityManager />
        </div>
    );
};

export default ProviderAvailabilityPage;