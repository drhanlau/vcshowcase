
import { BentoGrid } from './components/BentoGrid';
import { Command } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen p-8 md:p-12 lg:p-24 max-w-7xl mx-auto">
      <header className="mb-16 flex flex-col items-start gap-6">
        <div className="flex items-center gap-2 text-gray-900 dark:text-white">
          <div className="bg-black dark:bg-white text-white dark:text-black p-2 rounded-xl">
            <Command size={24} />
          </div>
          <span className="font-semibold text-xl tracking-tight">VibeCoded</span>
        </div>

        <div className="max-w-2xl">
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-gray-900 dark:text-white mb-6">
            Crafted with <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600">Intention.</span>
          </h1>
          <p className="text-xl text-gray-500 dark:text-gray-400 leading-relaxed">
            A collection of 12 micro-apps designed to enhance your digital well-being.
            Simple, beautiful, and built for the modern web.
          </p>
        </div>
      </header>

      <main>
        <BentoGrid />
      </main>

      <footer className="mt-24 pt-8 border-t border-gray-200 dark:border-gray-800 flex justify-between items-center text-sm text-gray-500 dark:text-gray-400">
        <p>&copy; 2024 VibeCoded. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-gray-900 dark:hover:text-white transition-colors">Twitter</a>
          <a href="#" className="hover:text-gray-900 dark:hover:text-white transition-colors">GitHub</a>
        </div>
      </footer>
    </div>
  );
}

export default App;
