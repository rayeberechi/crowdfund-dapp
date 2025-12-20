export default function Sidebar({ open }) {
  return (
    <aside
      className={`fixed z-30 md:static top-0 left-0 h-full w-64 bg-[#0f1724] border-r border-white/10 p-6
      transform transition-transform
      ${open ? "translate-x-0" : "-translate-x-full"}
      md:translate-x-0`}
    >
      <h1 className="text-2xl font-bold mb-10">
        Nova<span className="text-blue-500">Fund</span>
      </h1>

      <nav className="space-y-4">
        <NavItem label="Home" active />
        <NavItem label="Dashboard" />
        <NavItem label="Explore" />
        <NavItem label="Create Campaign" />
        <NavItem label="My Donations" />
      </nav>

      <button className="mt-10 w-full bg-blue-600 hover:bg-blue-700 transition py-3 rounded-lg font-medium">
        Connect Wallet
      </button>
    </aside>
  );
}

function NavItem({ label, active }) {
  return (
    <div
      className={`px-4 py-3 rounded-lg cursor-pointer
      ${active ? "bg-blue-500/20 text-blue-400" : "hover:bg-white/5"}`}
    >
      {label}
    </div>
  );
}
