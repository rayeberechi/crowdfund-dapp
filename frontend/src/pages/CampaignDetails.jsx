import React, { useState, useEffect } from "react";
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { useWeb3 } from '../context/Web3Context';
import { Clock, Users, ArrowLeft, ShieldCheck, Wallet } from 'lucide-react';
import DonationModal from '../components/DonationModal';
import toast from 'react-hot-toast';

const CampaignDetails = () => {
  const { state } = useLocation(); 
  const navigate = useNavigate();
  const { donateToCampaign, account } = useWeb3();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDonating, setIsDonating] = useState(false);

  useEffect(() => {
    if (!state) navigate('/explore');
  }, [state, navigate]);

  if (!state) return null;
  const camp = state;

  // Handle Donation via Modal
  const handleDonateConfirm = async (amount) => {
    if (!account) return toast.error("Connect Wallet First");
    
    setIsDonating(true);
    const toastId = toast.loading("Processing transaction...");
    try {
      await donateToCampaign(camp.id, amount);
      toast.success("Donation Successful!", { id: toastId });
      setIsModalOpen(false);
      navigate('/dashboard');
    } catch (e) {
      console.error(e);
      const msg = e.reason || e.message || "Transaction Failed";
      toast.error(msg.slice(0, 60) + "...", { id: toastId });
    }
    setIsDonating(false);
  };

  const progress = Math.min((camp.raised / camp.goal) * 100, 100);
  const daysLeft = Math.max(0, Math.ceil((camp.deadline - Date.now()) / (1000 * 60 * 60 * 24)));

  return (
    <div className="fade-in pb-20">
      {/* Navbar Back Link */}
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-blue-400 hover:text-blue-300 mb-6 transition font-medium">
        <ArrowLeft size={18} /> Back
      </button>

      {/* Donation Modal */}
      <DonationModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        onDonate={handleDonateConfirm}
        campaignTitle={camp.title}
        isLoading={isDonating}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* LEFT COLUMN: Main Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Hero Image Card */}
          <div className="bg-[#1e293b] rounded-3xl overflow-hidden border border-slate-700 shadow-2xl">
             <div className="h-[350px] w-full relative">
                <img 
                  src={camp.image} 
                  alt={camp.title} 
                  className="w-full h-full object-cover" 
                  onError={(e) => e.target.src="https://placehold.co/800x400/1e293b/ffffff?text=Project+Image"}
                />
                <div className="absolute top-4 left-4 bg-blue-600 text-white px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider shadow-lg">
                  {camp.category}
                </div>
             </div>
             
             {/* Title & Progress Bar inside Card */}
             <div className="p-8">
                <h1 className="text-3xl font-bold text-white mb-6">{camp.title}</h1>
                
                <div className="bg-slate-900/50 rounded-xl p-6 border border-slate-700/50">
                   <div className="flex justify-between items-end mb-2">
                      <div>
                         <span className="text-sm text-slate-400 block mb-1">Raised so far</span>
                         <span className="text-3xl font-bold text-white">{camp.raised} <span className="text-lg text-slate-500">USDC</span></span>
                      </div>
                      <div className="text-right">
                         <span className="text-sm text-slate-400 block mb-1">Target Goal</span>
                         <span className="text-xl font-bold text-slate-300">{camp.goal} <span className="text-sm text-slate-500">USDC</span></span>
                      </div>
                   </div>
                   <div className="w-full bg-slate-800 h-4 rounded-full overflow-hidden">
                      <div className="bg-gradient-to-r from-blue-600 to-blue-400 h-full rounded-full shadow-[0_0_10px_rgba(59,130,246,0.5)]" style={{ width: `${progress}%` }}></div>
                   </div>
                   <div className="flex justify-between mt-2 text-xs text-slate-500 font-mono">
                      <span>{progress.toFixed(1)}% Funded</span>
                      <span>Target: {camp.goal} USDC</span>
                   </div>
                </div>
             </div>
          </div>

          {/* Description Section */}
          <div className="bg-[#0f172a] border border-slate-800 p-8 rounded-3xl">
            <h3 className="text-xl font-bold text-white mb-4">About This Project</h3>
            <p className="text-slate-400 leading-relaxed whitespace-pre-wrap text-lg">
              {camp.description}
            </p>
          </div>
        </div>

        {/* RIGHT COLUMN: Action Card */}
        <div className="space-y-6">
          <div className="bg-[#1e293b] border border-slate-700 rounded-3xl p-6 shadow-xl sticky top-6">
            
            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-slate-800/50 p-4 rounded-2xl text-center border border-slate-700/50">
                 <Users className="mx-auto text-blue-500 mb-2" size={24} />
                 <span className="block text-2xl font-bold text-white">--</span>
                 <span className="text-xs text-slate-500 uppercase font-bold tracking-wider">Backers</span>
              </div>
              <div className="bg-slate-800/50 p-4 rounded-2xl text-center border border-slate-700/50">
                 <Clock className="mx-auto text-blue-500 mb-2" size={24} />
                 <span className="block text-2xl font-bold text-white">{daysLeft}</span>
                 <span className="text-xs text-slate-500 uppercase font-bold tracking-wider">Days Left</span>
              </div>
            </div>

            {/* CTA Button */}
            <button 
              onClick={() => setIsModalOpen(true)}
              className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-xl transition-all shadow-lg hover:shadow-blue-500/25 flex items-center justify-center gap-2 text-lg"
            >
              <Wallet size={20} /> Donate Now
            </button>

            <p className="text-center text-xs text-slate-500 mt-4 px-4 leading-relaxed">
              <ShieldCheck size={12} className="inline text-green-500 mr-1"/>
              Funds are held in a smart contract and released only according to project milestones.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default CampaignDetails;