import { motion } from 'framer-motion';

const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend Development",
      skills: [
        { name: "React / Next.js", level: 90 },
        { name: "JavaScript / TypeScript", level: 85 },
        { name: "Tailwind CSS", level: 95 },
        { name: "Framer Motion", level: 80 }
      ]
    },
    {
      title: "Backend Development",
      skills: [
        { name: "Node.js / Express", level: 85 },
        { name: "Python", level: 80 },
        { name: "PostgreSQL / MongoDB", level: 75 },
        { name: "RESTful APIs / GraphQL", level: 85 }
      ]
    },
    {
      title: "Cybersecurity & Operations",
      skills: [
        { name: "Penetration Testing", level: 80 },
        { name: "Network Security", level: 85 },
        { name: "Linux / Bash Scripting", level: 90 },
        { name: "Docker / CI/CD", level: 75 }
      ]
    }
  ];

  return (
    <section id="skills" className="py-20 relative bg-cyber-dark hacker-bg relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-white mb-4 font-mono"
          >
            <span className="text-cyber-primary">&lt;</span> Technical Arsenal <span className="text-cyber-primary">/&gt;</span>
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-24 h-1 bg-cyber-primary mx-auto rounded-full mb-8"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={catIndex}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: catIndex * 0.2 }}
              className="glass-card p-6 border-white/10"
            >
              <h3 className="text-xl font-bold text-white mb-6 border-b border-gray-700 pb-2">{category.title}</h3>
              <div className="space-y-6">
                {category.skills.map((skill, index) => (
                  <div key={index}>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm font-medium text-gray-300 font-mono">{skill.name}</span>
                      <span className="text-sm font-medium text-cyber-primary">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-gray-800 rounded-full h-2">
                      <motion.div
                        className="bg-gradient-to-r from-emerald-500 to-cyber-primary h-2 rounded-full"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, delay: 0.3 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
