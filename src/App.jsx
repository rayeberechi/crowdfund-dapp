import { useState } from "react";
import { ArrowRight } from "lucide-react";
import CreateCampaign from "./pages/CreateCampaign";
import CampaignDetails from "./pages/CampaignDetails";

export default function App() {
  const [page, setPage] = useState("home");

  return (
    <div className="min-h-screen bg-[#0b1220] text-white">
      {/* Sidebar (FIXED) */}
      <aside className="fixed left-0 top-0 h-screen w-64 bg-[#0f1724] border-r border-white/10 p-6 flex flex-col justify-between">
        <div>
          <h1 className="text-2xl font-bold mb-10">
            Nova<span className="text-blue-500">Fund</span>
          </h1>

          <nav className="space-y-2">
            <NavItem
              label="Home"
              active={page === "home"}
              onClick={() => setPage("home")}
            />
            <NavItem label="Dashboard" />
            <NavItem label="Explore" />
            <NavItem
              label="Create Campaign"
              active={page === "create"}
              onClick={() => setPage("create")}
            />
            <NavItem
              label="Campaign Details"
              active={page === "details"}
              onClick={() => setPage("details")}
            />
            <NavItem label="My Donations" />
          </nav>
        </div>

        <div>
          <button className="w-full bg-blue-600 hover:bg-blue-700 transition py-3 rounded-lg font-medium mb-3">
            Connect Wallet
          </button>
          <p className="text-xs text-gray-400 text-center">
            Connect your Web3 wallet to start funding
          </p>
        </div>
      </aside>

      {/* Main content (SCROLLS) */}
      <div className="ml-64">
        <header className="px-8 py-5 border-b border-white/10 sticky top-0 bg-[#0b1220] z-10">
          <h2 className="font-semibold text-lg">Welcome to NovaFund</h2>
        </header>

        <main className="p-8 space-y-14">
          {page === "home" && (
            <>
              <HeroSection />
              <StatsSection />
              <FeaturedCampaigns />
            </>
          )}

          {page === "create" && <CreateCampaign />}

          {page === "details" && <CampaignDetails />}
        </main>
      </div>
    </div>
  );
}

/* ---------- SIDEBAR ITEM ---------- */

function NavItem({ label, active, onClick }) {
  return (
    <div
      onClick={onClick}
      className={`px-4 py-3 rounded-lg cursor-pointer transition
      ${
        active
          ? "bg-blue-500/20 text-blue-400"
          : "text-gray-300 hover:bg-white/5"
      }`}
    >
      {label}
    </div>
  );
}

/* ---------- HERO ---------- */

function HeroSection() {
  return (
    <section className="bg-[#111827] border border-white/10 rounded-2xl p-10">
      <h1 className="text-4xl font-bold mb-4">
        Fund the Future with <span className="text-blue-500">Web3</span>
      </h1>

      <p className="text-gray-300 max-w-2xl">
        NovaFund is a decentralized crowdfunding platform where creators launch
        projects and backers fund innovation with crypto. No intermediaries,
        just pure decentralized collaboration.
      </p>

      <div className="mt-8 flex gap-4">
        <button className="bg-blue-600 hover:bg-blue-700 transition px-6 py-3 rounded-lg font-medium">
          Launch App
        </button>
        <button className="bg-white/10 hover:bg-white/20 transition px-6 py-3 rounded-lg font-medium">
          Explore Campaigns
        </button>
      </div>
    </section>
  );
}

/* ---------- STATS ---------- */

function StatsSection() {
  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <StatCard title="Total Raised" value="$4.2M" />
      <StatCard title="Active Campaigns" value="127" />
      <StatCard title="Total Backers" value="8,452" />
      <StatCard title="Success Rate" value="78%" />
    </section>
  );
}

function StatCard({ title, value }) {
  return (
    <div className="bg-[#111827] border border-white/10 rounded-xl p-6">
      <p className="text-gray-400 text-sm">{title}</p>
      <h3 className="text-2xl font-semibold mt-2">{value}</h3>
    </div>
  );
}

/* ---------- FEATURED CAMPAIGNS ---------- */

function FeaturedCampaigns() {
  return (
    <section>
      <h2 className="text-2xl font-bold mb-6">Featured Campaigns</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        <CampaignCard
          gradient="from-blue-700 to-blue-900"
          title="Eco-Friendly Crypto Mining"
          description="Green energy powered mining facilities for sustainable blockchain operations."
          raised={124850}
          goal={200000}
          daysLeft={42}
        />

        <CampaignCard
          gradient="from-purple-700 to-indigo-900"
          title="DeFi Education Platform"
          description="Learn DeFi strategies and yield farming through interactive courses and simulations."
          raised={89200}
          goal={100000}
          daysLeft={18}
        />

        <CampaignCard
          gradient="from-teal-700 to-cyan-900"
          title="Web3 Game Development"
          description="Building an immersive RPG with NFT characters and play-to-earn mechanics."
          raised={312450}
          goal={500000}
          daysLeft={65}
        />
      </div>
    </section>
  );
}

function CampaignCard({
  gradient,
  title,
  description,
  raised,
  goal,
  daysLeft,
}) {
  const progress = Math.min((raised / goal) * 100, 100);

  return (
    <div className="rounded-2xl bg-[#111827] border border-white/10 overflow-hidden">
      <div className={`h-40 bg-gradient-to-br ${gradient}`} />

      <div className="p-6 space-y-4">
        <h3 className="text-lg font-semibold">{title}</h3>
        <p className="text-sm text-gray-400">{description}</p>

        <div className="flex justify-between text-sm text-gray-300">
          <span>Raised: ${raised.toLocaleString()}</span>
          <span>Goal: ${goal.toLocaleString()}</span>
        </div>

        <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
          <div
            className="h-full bg-blue-500"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="flex items-center justify-between pt-2">
          <span className="text-sm text-gray-400">
            {daysLeft} days left
          </span>

          <button
            onClick={() => {}}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 transition px-4 py-2 rounded-lg text-sm font-medium"
          >
            View Details <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
