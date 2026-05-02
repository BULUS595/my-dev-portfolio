import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Star, GitFork, FolderGit2 } from 'lucide-react';
import { GithubIcon } from './Icons';

const Projects = () => {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRepos = async () => {
      try {
        const response = await fetch('https://api.github.com/users/BULUS595/repos?sort=updated&per_page=6');
        if (!response.ok) {
          throw new Error('Failed to fetch repositories');
        }
        const data = await response.json();
        // Filter out forked repositories if desired, or keep them. Here we just take the top ones.
        setRepos(data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchRepos();
  }, []);

  return (
    <section id="projects" className="py-24 relative bg-[#0a0f1c]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-white mb-4 font-mono"
          >
            <span className="text-cyber-primary">&lt;</span> Deployed Operations <span className="text-cyber-primary">/&gt;</span>
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-24 h-1 bg-cyber-primary mx-auto rounded-full mb-4"
          />
          <p className="text-gray-400 max-w-2xl mx-auto">Latest repositories pulled directly from GitHub.</p>
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-cyber-primary"></div>
          </div>
        ) : error ? (
          <div className="text-center text-red-500 bg-red-500/10 p-4 rounded-lg glass-card">
            <p>Error loading projects: {error}</p>
            <p className="text-sm mt-2 text-gray-400">Please check the GitHub username or API rate limits.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {repos.map((repo, index) => (
              <motion.div
                key={repo.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-card flex flex-col h-full hover:-translate-y-2 transition-transform duration-300 group"
              >
                <div className="p-6 flex-grow flex flex-col">
                  <div className="flex justify-between items-start mb-4">
                    <FolderGit2 className="h-8 w-8 text-cyber-primary" />
                    <div className="flex gap-3">
                      <a 
                        href={repo.html_url} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-gray-400 hover:text-white transition-colors"
                        title="View Repository"
                      >
                        <GithubIcon className="h-5 w-5" />
                      </a>
                      {repo.homepage && (
                        <a 
                          href={repo.homepage} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-gray-400 hover:text-cyber-primary transition-colors"
                          title="View Live Demo"
                        >
                          <ExternalLink className="h-5 w-5" />
                        </a>
                      )}
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyber-primary transition-colors">
                    {repo.name}
                  </h3>
                  
                  <p className="text-gray-400 text-sm mb-6 flex-grow">
                    {repo.description || "No description available for this repository."}
                  </p>
                  
                  <div className="mt-auto">
                    <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                      {repo.language && (
                        <span className="flex items-center gap-1 font-mono text-xs">
                          <span className="w-2 h-2 rounded-full bg-cyber-primary"></span>
                          {repo.language}
                        </span>
                      )}
                      <span className="flex items-center gap-1">
                        <Star className="h-4 w-4" /> {repo.stargazers_count}
                      </span>
                      <span className="flex items-center gap-1">
                        <GitFork className="h-4 w-4" /> {repo.forks_count}
                      </span>
                    </div>
                    
                    <a 
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-full text-center py-2 px-4 border border-cyber-primary/50 rounded text-cyber-primary hover:bg-cyber-primary hover:text-cyber-dark transition-colors font-bold text-sm font-mono"
                    >
                      View Repo &rarr;
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
        
        <div className="text-center mt-12">
          <a 
            href="https://github.com/BULUS595" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-white border-b border-cyber-primary pb-1 hover:text-cyber-primary transition-colors"
          >
            View More on GitHub <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
