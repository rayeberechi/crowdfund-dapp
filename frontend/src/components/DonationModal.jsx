import { X, ShieldCheck } from 'lucide-react';

const DonationModal = ({ isOpen, onClose, onDonate, campaignTitle, isLoading }) => {
  const [amount, setAmount] = useState('');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm fade-in">
      <div className="bg-[#0f172a] border border-slate-700 rounded-3xl p-8 w-full max-w-md shadow-2xl relative transform transition-all scale-100">
        
        {/* Close Button */}
        <button 
          onClick={onClose} 
          disabled={isLoading}
          className="absolute top-4 right-4 text-slate-400 hover:text-white transition p-2 hover:bg-slate-800 rounded-full"
        >
          <X size={20} />
        </button>

        <div className="text-center mb-6">
          <h3 className="text-2xl font-bold text-white mb-2">Donate to Project</h3>
          <p className="text-slate-400 text-sm">You are supporting <span className="text-blue-400 font-semibold">"{campaignTitle}"</span></p>
        </div>

        <div className="space-y-4">
          <div className="relative">
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Enter Amount</label>
            <input 
              type="number" 
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.0"
              autoFocus
              className="w-full bg-slate-900 border border-slate-700 text-white text-3xl font-mono py-4 px-4 rounded-xl focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none text-center"
            />
            <span className="absolute right-4 top-[38px] text-slate-500 font-bold">USDC</span>
          </div>

          <div className="grid grid-cols-4 gap-2">
            {[10, 50, 100, 500].map((val) => (
              <button 
                key={val}
                onClick={() => setAmount(val.toString())}
                className="bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs py-2 rounded-lg transition"
              >
                {val} USDC
              </button>
            ))}
          </div>

          <button 
            onClick={() => onDonate(amount)}
            disabled={isLoading || !amount}
            className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-500/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed mt-4 flex justify-center items-center gap-2"
          >
            {isLoading ? (
              <>Processing...</>
            ) : (
              <>Confirm Donation</>
            )}
          </button>
        </div>

        <div className="mt-6 pt-4 border-t border-slate-800 flex justify-center items-center gap-2 text-[10px] text-slate-500">
          <ShieldCheck size={12} className="text-green-500" />
          Secure Blockchain Transaction
        </div>
      </div>
    </div>
  );
};

export default DonationModal;