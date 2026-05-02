import { motion } from 'framer-motion';
import { ChevronRight, Phone, Terminal } from 'lucide-react';
import { GithubIcon } from './Icons';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative shadow-lg matrix-bg hacker-bg relative">
      <div className="absolute inset-0 bg-cyber-dark/80 z-0 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full pt-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-card border-cyber-primary/30 text-cyber-primary font-mono text-sm mb-6">
              <span className="w-2 h-2 rounded-full bg-cyber-primary animate-pulse" />
              System Activated
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white mb-4 tracking-tight">
              Larry<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-primary to-emerald-400">
                Rimamsikwe Bulus
              </span>
            </h1>
            
            <h2 className="text-xl sm:text-2xl text-gray-400 font-mono mb-6">
              &gt; Full Stack Developer & Cybersecurity Specialist<span className="animate-pulse inline-block w-3 h-6 bg-cyber-primary ml-1 align-middle" />
            </h2>
            
            <p className="text-gray-400 mb-8 max-w-lg leading-relaxed">
              Bridging the gap between robust software engineering and impenetrable system security. Building digital solutions that are both powerful and secure by design.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <a 
                href="#projects" 
                className="group relative inline-flex items-center justify-center px-8 py-3 text-base font-bold text-cyber-dark bg-cyber-primary transition-all duration-200 hover:bg-emerald-400 hover:shadow-[0_0_20px_rgba(0,255,65,0.4)] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyber-primary"
              >
                View Projects
                <ChevronRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </a>
              
              <a 
                href="#contact" 
                className="group relative inline-flex items-center justify-center px-8 py-3 text-base font-bold text-white glass-card hover:bg-white/10 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-white border-white/20"
              >
                Contact Me
              </a>
            </div>
            
            <div className="mt-10 flex items-center gap-6">
              <a href="https://github.com/BULUS595" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-white transition-colors">
                <GithubIcon className="h-6 w-6" />
                <span className="sr-only">GitHub</span>
              </a>
              <a href="https://twitter.com/Joker_Spades" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-white transition-colors group flex items-center justify-center">
                <span className="font-bold text-xl leading-none">𝕏</span>
                <span className="sr-only">X (Twitter)</span>
              </a>
              <a href="tel:09169598057" className="text-gray-500 hover:text-white transition-colors">
                <Phone className="h-6 w-6" />
                <span className="sr-only">Call</span>
              </a>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden lg:block relative"
          >
            <div className="glass-card p-1 rounded-xl overflow-hidden border-cyber-primary/20 shadow-[0_0_30px_rgba(0,255,65,0.1)] relative group">
              <div className="absolute inset-0 bg-gradient-to-tr from-cyber-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="bg-[#0D1117] rounded-lg p-6 font-mono text-sm shadow-inner relative overflow-hidden">
                <div className="flex items-center gap-2 mb-4 border-b border-gray-800 pb-2">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  <span className="ml-2 text-gray-500 text-xs">guest@bulus595: ~</span>
                </div>
                <div className="text-gray-300 space-y-2">
                  <p><span className="text-cyber-primary">➜</span> <span className="text-blue-400">~</span> whoami</p>
                  <p>larry_bulus</p>
                  <p className="mt-2"><span className="text-cyber-primary">➜</span> <span className="text-blue-400">~</span> cat skills.txt</p>
                  <p className="text-yellow-300">["React", "Node.js", "PenTesting", "Cryptography"]</p>
                  <p className="mt-2"><span className="text-cyber-primary">➜</span> <span className="text-blue-400">~</span> ./execute_mission.sh</p>
                  <p className="text-green-400">Initializing global dominance protocol... [OK]</p>
                  <p className="text-green-400">Securing endpoints... [OK]</p>
                  <p className="text-green-400">Deploying full-stack masterpiece... [IN PROGRESS]</p>
                  <p className="animate-pulse mt-2">_</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
