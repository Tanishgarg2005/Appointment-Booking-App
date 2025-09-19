import { Outlet } from 'react-router-dom';
import ProviderSidebar from './ProviderSidebar';

const ProviderLayout = () => {
    return (
        <div className="flex h-screen bg-slate-50">
            <ProviderSidebar />
            <main className="flex-1 overflow-y-auto">
                {/* The Outlet component renders the specific page (e.g., Dashboard, Appointments) */}
                <Outlet />
            </main>
        </div>
    );
};

export default ProviderLayout;