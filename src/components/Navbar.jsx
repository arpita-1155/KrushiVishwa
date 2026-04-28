export default function Navbar() {
  return (
    <nav className="bg-green-600 text-white px-6 py-4 flex justify-between items-center shadow-md">
      <h1 className="text-2xl font-bold">🌱 KrushiVishwa</h1>
      <ul className="flex space-x-6 font-medium">
        <li className="hover:text-green-200 cursor-pointer">Home</li>
        <li className="hover:text-green-200 cursor-pointer">About</li>
        <li className="hover:text-green-200 cursor-pointer">Services</li>
        <li className="hover:text-green-200 cursor-pointer">Contact</li>
      </ul>
    </nav>
  );
}
