export default function Hero() {
  return (
    <section className="bg-green-100 h-[80vh] flex flex-col justify-center items-center text-center px-6">
      <h2 className="text-4xl md:text-6xl font-bold text-green-700 mb-4">
        Empowering Farmers with Smart Solutions
      </h2>
      <p className="text-lg md:text-xl text-gray-700 mb-6 max-w-2xl">
        Get personalized crop advice, real-time weather forecasts, and market insights — all in one platform.
      </p>
      <button className="px-6 py-3 bg-green-600 text-white rounded-lg shadow-md hover:bg-green-700 transition">
        Get Started
      </button>
    </section>
  );
}
