import { Terminal } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-cyber-dark py-8 border-t border-white/5 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-2 text-gray-400">
          <Terminal className="h-5 w-5 text-cyber-primary" />
          <span className="font-mono text-sm">
            © {currentYear} Larry Rimamsikwe Bulus
          </span>
        </div>
        
        <div className="text-sm font-mono text-gray-500 flex items-center justify-center">
          <span className="text-cyber-primary animate-pulse mr-2">●</span> System Online
        </div>
        
        <div className="text-gray-500 text-xs font-mono">
          Built with React & Tailwind CSS
        </div>
      </div>
    </footer>
  );
};

export default Footer;
