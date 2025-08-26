import Link from 'next/link';
import { motion } from 'framer-motion';

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-10 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Link href="/" className="text-2xl font-bold">
              My Atelier
            </Link>
          </motion.div>
          <div className="hidden md:flex space-x-4">
            <Link href="#about" className="hover:text-blue-500">About</Link>
            <Link href="#projects" className="hover:text-blue-500">Projects</Link>
            <Link href="#contact" className="hover:text-blue-500">Contact</Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
