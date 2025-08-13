import Link from 'next/link';
import { Search } from 'lucide-react'; // Import Lucide Search icon

export default function Header() {
  return (
    <header className="flex justify-between items-center p-4 bg-white shadow-md">
      <div className="text-2xl font-bold">KKR</div>
      <nav className="space-x-4">
        <Link href="/about" className="text-blue-600 hover:underline">About</Link>
        <Link href="/approach" className="text-blue-600 hover:underline">Approach</Link>
        <Link href="/invest" className="text-blue-600 hover:underline">Invest</Link>
        <Link href="/insights" className="text-blue-600 hover:underline">Insights</Link>
        <Link href="/careers" className="text-blue-600 hover:underline">Careers</Link>
      </nav>
      <div className="flex space-x-4">
        <span className="text-blue-600 cursor-pointer">
          <Search size={20} className="text-purple-600 bg-purple-100 rounded-full p-1" />
        </span>
        <button className="bg-blue-100 text-blue-600 px-4 py-2 rounded-full">Contact us</button>
      </div>
    </header>
  );
}