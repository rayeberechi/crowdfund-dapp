export default function CreateCampaign() {
  return (
    <div className="max-w-4xl">
      {/* Page title */}
      <h1 className="text-3xl font-bold mb-8">Create New Campaign</h1>

      {/* Card */}
      <div className="bg-[#111827] border border-white/10 rounded-2xl p-8 space-y-8">
        
        {/* Title + Goal */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Input
            label="Campaign Title"
            placeholder="Enter a compelling title"
          />
          <Input
            label="Funding Goal (ETH)"
            placeholder="e.g. 50"
            type="number"
          />
        </div>

        {/* Description */}
        <Textarea
          label="Description"
          placeholder="Describe your project, goals, and how funds will be used..."
        />

        {/* Category */}
        <div>
          <label className="block mb-2 text-sm text-gray-300">
            Category
          </label>
          <select className="w-full rounded-xl bg-[#020617] border border-white/10 px-4 py-3 text-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600">
            <option>Select a category</option>
            <option>DeFi</option>
            <option>Education</option>
            <option>Gaming</option>
            <option>Infrastructure</option>
            <option>Social Impact</option>
          </select>
        </div>

        {/* Campaign Image */}
        <div>
          <label className="block mb-2 text-sm text-gray-300">
            Campaign Image
          </label>
          <div className="border border-dashed border-white/20 rounded-xl p-10 text-center text-gray-400">
            <div className="text-3xl mb-2">☁️</div>
            <p>
              Drag & drop your image or{" "}
              <span className="text-blue-400 cursor-pointer">browse</span>
            </p>
            <p className="text-xs mt-2 text-gray-500">
              Recommended: 1200×600px, JPG/PNG, Max 5MB
            </p>
          </div>
        </div>

        {/* Duration */}
        <div>
          <label className="block mb-3 text-sm text-gray-300">
            Campaign Duration (Days)
          </label>

          <input
            type="range"
            min="7"
            max="90"
            defaultValue="30"
            className="w-full accent-blue-600"
          />

          <div className="flex justify-between text-xs text-gray-400 mt-2">
            <span>7 days</span>
            <span>30 days</span>
            <span>90 days</span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-4 pt-4">
          <button className="bg-white/10 hover:bg-white/20 transition px-6 py-3 rounded-xl font-medium">
            Save Draft
          </button>
          <button className="bg-blue-600 hover:bg-blue-700 transition px-6 py-3 rounded-xl font-medium">
            🚀 Launch Campaign
          </button>
        </div>
      </div>

      {/* Footer note */}
      <p className="text-xs text-gray-400 mt-6 max-w-3xl">
        Campaigns are deployed as smart contracts on the Ethereum blockchain.
        A 2.5% platform fee applies to successfully funded campaigns.
      </p>
    </div>
  );
}

/* ---------- Reusable Inputs ---------- */

function Input({ label, placeholder, type = "text" }) {
  return (
    <div>
      <label className="block mb-2 text-sm text-gray-300">
        {label}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        className="w-full rounded-xl bg-[#020617] border border-white/10 px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-600"
      />
    </div>
  );
}

function Textarea({ label, placeholder }) {
  return (
    <div>
      <label className="block mb-2 text-sm text-gray-300">
        {label}
      </label>
      <textarea
        rows="5"
        placeholder={placeholder}
        className="w-full rounded-xl bg-[#020617] border border-white/10 px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-600 resize-none"
      />
    </div>
  );
}
