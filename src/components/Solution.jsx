export default function Solution() {
  return (
    <section className="px-10 py-16 bg-white">
      <h2 className="text-xl font-semibold text-green-600">Our Solution</h2>
      <h3 className="text-2xl font-bold mt-2 text-gray-800">
        How It Works: Data-Driven Farming
      </h3>
      <p className="text-gray-600 mt-4">Key Features</p>

      {/* Features Grid */}
      <div className="mt-8 grid md:grid-cols-3 gap-8">
        <div className="bg-green-50 shadow rounded-xl p-6 text-center hover:shadow-lg transition">
          <img src="/icons/advisory.svg" alt="Advisory" className="mx-auto mb-4 w-12" />
          <h4 className="font-semibold text-green-700">Crop & Fertilizer Advisory</h4>
          <p className="text-gray-600 text-sm mt-2">
            Personalized crop planning & fertilizer suggestions.
          </p>
        </div>

        <div className="bg-green-50 shadow rounded-xl p-6 text-center hover:shadow-lg transition">
          <img src="/icons/market.svg" alt="Market" className="mx-auto mb-4 w-12" />
          <h4 className="font-semibold text-green-700">Market Price Intelligence</h4>
          <p className="text-gray-600 text-sm mt-2">
            Get real-time market trends for better decisions.
          </p>
        </div>

        <div className="bg-green-50 shadow rounded-xl p-6 text-center hover:shadow-lg transition">
          <img src="/icons/risk.svg" alt="Risk" className="mx-auto mb-4 w-12" />
          <h4 className="font-semibold text-green-700">Sustainability & Risk Alerts</h4>
          <p className="text-gray-600 text-sm mt-2">
            Alerts for climate risks and sustainability practices.
          </p>
        </div>
      </div>
    </section>
  );
}
