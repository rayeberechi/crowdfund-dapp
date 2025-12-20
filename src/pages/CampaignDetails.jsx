import { ArrowLeft, ShieldCheck } from "lucide-react";

export default function CampaignDetails() {
  return (
    <div className="space-y-8">
      {/* Back */}
      <button className="flex items-center gap-2 text-sm text-blue-400 hover:underline">
        <ArrowLeft size={16} />
        Back to Explore
      </button>

      {/* Title */}
      <h1 className="text-3xl font-bold">
        Eco-Friendly Crypto Mining Project
      </h1>

      {/* Layout */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* LEFT CONTENT */}
        <div className="xl:col-span-2 space-y-6">
          {/* Hero Image */}
          <div className="h-64 rounded-2xl bg-gradient-to-br from-blue-700 to-indigo-900 border border-white/10" />

          {/* About */}
          <Card title="About This Project">
            <p>
              This project aims to establish green energy powered mining
              facilities to support sustainable blockchain operations. By
              leveraging solar and wind energy, we can reduce the carbon
              footprint of crypto mining by over 80%.
            </p>
            <p className="mt-3">
              Funds raised will be allocated to equipment procurement (60%),
              facility setup (25%), renewable energy infrastructure (10%), and
              operational costs for the first 6 months (5%).
            </p>
          </Card>

          {/* Updates */}
          <Card title="Campaign Updates">
            <Update
              title="Prototype Testing Complete"
              time="2 weeks ago"
              text="Successfully tested our first solar-powered mining rig prototype. Achieved 40% higher efficiency than our initial projections."
            />
            <Update
              title="Partnership Announcement"
              time="1 month ago"
              text="Partnered with GreenEnergy Co. to secure land and permits for our first facility in Nevada."
            />
          </Card>
        </div>

        {/* RIGHT SIDEBAR */}
        <div className="space-y-6">
          {/* Progress */}
          <div className="bg-[#111827] border border-white/10 rounded-2xl p-6 space-y-4">
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Raised</span>
              <span className="font-medium">124.85 ETH</span>
            </div>

            <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
              <div className="h-full bg-blue-500 w-[62%]" />
            </div>

            <div className="flex justify-between text-xs text-gray-400">
              <span>Goal: 200 ETH</span>
              <span>62%</span>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-4">
              <MiniStat label="Backers" value="142" />
              <MiniStat label="Days Left" value="42" />
              <MiniStat label="Avg Donation" value="5.2" />
            </div>
          </div>

          {/* Donate */}
          <div className="bg-[#111827] border border-white/10 rounded-2xl p-6 space-y-4">
            <h3 className="font-semibold">Support This Project</h3>

            {["0.1 ETH", "0.5 ETH", "1 ETH", "5 ETH"].map((amt) => (
              <button
                key={amt}
                className="w-full bg-white/10 hover:bg-white/20 transition py-2 rounded-lg text-sm"
              >
                {amt}
              </button>
            ))}

            <div>
              <label className="text-xs text-gray-400">
                Custom Amount (ETH)
              </label>
              <div className="flex gap-2 mt-1">
                <input
                  type="number"
                  placeholder="0.0"
                  className="flex-1 bg-[#020617] border border-white/10 rounded-lg px-3 py-2 text-sm"
                />
                <button className="bg-blue-600 px-3 rounded-lg text-sm">
                  MAX
                </button>
              </div>
            </div>

            <button className="w-full bg-blue-600 hover:bg-blue-700 transition py-3 rounded-xl font-medium">
              Donate Now
            </button>

            <p className="flex items-center gap-2 text-xs text-gray-400 pt-2">
              <ShieldCheck size={14} />
              Funds are held in escrow until goals are met.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Reusable Components ---------- */

function Card({ title, children }) {
  return (
    <div className="bg-[#111827] border border-white/10 rounded-2xl p-6">
      <h2 className="font-semibold mb-3">{title}</h2>
      <div className="text-sm text-gray-300">{children}</div>
    </div>
  );
}

function Update({ title, time, text }) {
  return (
    <div className="border-l-2 border-blue-500 pl-4 mb-4">
      <h4 className="font-medium">{title}</h4>
      <p className="text-xs text-gray-400">{time}</p>
      <p className="text-sm text-gray-300 mt-1">{text}</p>
    </div>
  );
}

function MiniStat({ label, value }) {
  return (
    <div className="bg-[#020617] border border-white/10 rounded-lg p-3 text-center">
      <p className="text-xs text-gray-400">{label}</p>
      <p className="font-semibold">{value}</p>
    </div>
  );
}
