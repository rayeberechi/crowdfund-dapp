import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { Layout } from './components/Sidebar'; 
import { useWeb3 } from './context/Web3Context';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Explore from './pages/Explore';
import CreateCampaign from './pages/CreateCampaign';
import CampaignDetails from './pages/CampaignDetails';
import MyDonations from './pages/MyDonations';

// Security Guard Component
const ProtectedRoute = ({ children }) => {
  const { account, isLoading } = useWeb3();
  if (isLoading) return <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">Loading...</div>;
  if (!account) return <Navigate to="/" replace />;
  return children;
};

function App() {
  const location = useLocation();
  const isHomePage = location.pathname === '/';
  
  return (
    <>
      <Toaster position="top-center" toastOptions={{
        style: { background: '#1e293b', color: '#fff' },
      }}/>

      {isHomePage ? (
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      ) : (
        <Layout>
          <Routes>
            <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            <Route path="/explore" element={<ProtectedRoute><Explore /></ProtectedRoute>} />
            <Route path="/create" element={<ProtectedRoute><CreateCampaign /></ProtectedRoute>} />
            <Route path="/donations" element={<ProtectedRoute><MyDonations /></ProtectedRoute>} />
            <Route path="/campaign/:id" element={<ProtectedRoute><CampaignDetails /></ProtectedRoute>} />
          </Routes>
        </Layout>
      )}
    </>
  );
}

export default App;