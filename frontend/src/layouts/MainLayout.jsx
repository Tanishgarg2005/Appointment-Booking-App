import Header from '../components/common/Header';
import Footer from '../components/common/Footer';
import { Outlet } from 'react-router-dom'; // STEP 1: Import the Outlet component

const MainLayout = () => {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Header />
      <main className="flex-grow">
        {/* --- STEP 2: USE THE OUTLET COMPONENT --- */}
        {/* This Outlet is a placeholder that will be replaced by */}
        {/* the content of HomePage, ExplorePage, etc., based on the URL. */}
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default MainLayout;
