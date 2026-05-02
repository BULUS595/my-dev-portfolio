import { motion } from 'framer-motion';
import { Phone, Send, AtSign, User, MessageSquare } from 'lucide-react';
import { GithubIcon } from './Icons';

const Contact = () => {
  const contactMethods = [
    {
      name: "Call Me",
      value: "09169598057",
      icon: <Phone className="h-6 w-6 text-cyber-primary" />,
      action: "tel:09169598057",
      btnText: "Call Now"
    },
    {
      name: "GitHub",
      value: "BULUS595",
      icon: <GithubIcon className="h-6 w-6 text-white" />,
      action: "https://github.com/BULUS595",
      btnText: "Open GitHub"
    },
    {
      name: "X (Twitter)",
      value: "Joker♠️",
      icon: <span className="font-bold text-xl text-white">𝕏</span>,
      action: "https://twitter.com/Joker_Spades", 
      btnText: "Open X"
    }
  ];

  return (
    <section id="contact" className="py-24 relative bg-[#050914] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-white mb-4 font-mono"
          >
            <span className="text-cyber-primary">&lt;</span> Initiate Connection <span className="text-cyber-primary">/&gt;</span>
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-24 h-1 bg-cyber-primary mx-auto rounded-full"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Contact Methods */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6 lg:pr-8"
          >
            <h3 className="text-2xl font-bold text-white mb-6">Connect & Secure</h3>
            <p className="text-gray-400 mb-8 max-w-lg leading-relaxed">
              Available for full-stack development, application security audits, and innovative tech collaborations. Establish a secure channel through any of the methods below.
            </p>
            
            <div className="space-y-4">
              {contactMethods.map((method, index) => (
                <div key={index} className="glass-card p-4 flex items-center justify-between group hover:border-cyber-primary/50 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="bg-gray-800 p-3 rounded-lg group-hover:bg-gray-700 transition-colors">
                      {method.icon}
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 uppercase tracking-wider">{method.name}</p>
                      <p className="text-white font-medium">{method.value}</p>
                    </div>
                  </div>
                  <a 
                    href={method.action}
                    target={method.name !== "Call Me" ? "_blank" : undefined}
                    rel={method.name !== "Call Me" ? "noopener noreferrer" : undefined}
                    className="text-xs font-bold text-cyber-dark bg-cyber-primary px-3 py-1.5 rounded hover:bg-emerald-400 transition-colors"
                  >
                    {method.btnText}
                  </a>
                </div>
              ))}
            </div>
          </motion.div>

          {/* User Photo */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative flex justify-center lg:justify-end"
          >
            <div className="relative group">
              {/* Cyber stylistic elements behind photo */}
              <div className="absolute -inset-1 bg-gradient-to-r from-cyber-primary to-emerald-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
              <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-cyber-primary/10 rounded-full blur-xl"></div>
              <div className="absolute bottom-0 left-0 -mb-4 -ml-4 w-32 h-32 bg-emerald-500/10 rounded-full blur-xl"></div>
              
              {/* Main Photo Container */}
              <div className="relative glass-card p-2 rounded-2xl border border-cyber-primary/20 shadow-[0_0_30px_rgba(0,255,65,0.05)] overflow-hidden w-full max-w-md">
                {/* 
                  IMPORTANT: The image source points to /profile.jpg which expects 
                  the file to be stored inside the 'public' folder.
                */}
                <div className="aspect-[4/5] relative overflow-hidden rounded-xl bg-gray-900 flex items-center justify-center">
                  <div className="absolute inset-0 hacker-bg opacity-30 pointer-events-none"></div>
                  <img 
                    src="/profile.jpg" 
                    alt="Larry Rimamsikwe Bulus" 
                    className="object-cover w-full h-full filter relative z-10 transition-transform duration-700 group-hover:scale-105"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = "https://via.placeholder.com/600x800/0a0f1c/00FF41?text=Save+your+photo+as+/public/profile.jpg";
                    }}
                  />
                  {/* Overlay scanning line effect */}
                  <div className="absolute left-0 right-0 top-0 h-1 bg-cyber-primary/50 blur-[2px] z-20 animate-[scan_4s_ease-in-out_infinite]"></div>
                </div>
                
                {/* Terminal info bar under photo */}
                <div className="bg-gray-900 mt-2 p-3 rounded-lg border border-gray-800 flex items-center justify-between font-mono text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-red-500"></span>
                    <span className="w-2 h-2 rounded-full bg-yellow-500"></span>
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                    <span className="ml-2 text-gray-500">identity_verified.sys</span>
                  </div>
                  <span className="text-cyber-primary">STATUS: SECURE_</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
