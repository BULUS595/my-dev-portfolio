import { motion } from 'framer-motion';
import { Shield, Code, Server, Zap } from 'lucide-react';

const About = () => {
  const cards = [
    {
      title: "Frontend Engineering",
      description: "Building responsive, modern, and interactive user interfaces using React and modern CSS frameworks.",
      icon: <Code className="h-6 w-6 text-blue-400" />
    },
    {
      title: "Backend Architecture",
      description: "Designing scalable APIs and robust server-side logic to power complex web applications.",
      icon: <Server className="h-6 w-6 text-green-400" />
    },
    {
      title: "Cybersecurity",
      description: "Implementing secure coding practices, vulnerability assessment, and robust system defense mechanisms.",
      icon: <Shield className="h-6 w-6 text-red-500" />
    },
    {
      title: "Performance Optimization",
      description: "Ensuring applications load instantly and run smoothly across all devices and network conditions.",
      icon: <Zap className="h-6 w-6 text-yellow-500" />
    }
  ];

  return (
    <section id="about" className="py-24 relative bg-[#050914]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-white mb-4 font-mono"
          >
            <span className="text-cyber-primary">&lt;</span> About Me <span className="text-cyber-primary">/&gt;</span>
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-24 h-1 bg-cyber-primary mx-auto rounded-full"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-white mb-6">The Intersection of <span className="text-cyber-primary">Code</span> & <span className="text-red-500">Security</span></h3>
            <div className="space-y-4 text-gray-400 leading-relaxed">
              <p>
                As a passionate Full Stack Developer and Cybersecurity Specialist, I thrive in the complex landscape where functional application design meets ironclad security. My approach to software development goes beyond just making things work—I ensure they operate securely.
              </p>
              <p>
                With a deep understanding of modern web frameworks and a keen eye for architectural vulnerabilities, I build digital experiences that users love and malicious actors hate. Whether I'm crafting a seamless React interface or conducting a rigorous penetration test on a backend API, my goal remains the same: excellence.
              </p>
              <p>
                When I'm not coding or hunting for vulnerabilities (CTFs, HackTheBox), I'm continuously learning about the latest threat vectors and emerging web technologies to stay ahead of the curve.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {cards.map((card, index) => (
              <div key={index} className="glass-card p-6 border-white/5 hover:border-cyber-primary/30 transition-colors duration-300 group">
                <div className="bg-gray-800/50 w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  {card.icon}
                </div>
                <h4 className="text-white font-bold mb-2">{card.title}</h4>
                <p className="text-sm text-gray-400">{card.description}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
