import React, { useState, useEffect } from 'react';
import { 
  Terminal, 
  Server, 
  Cloud, 
  ChevronRight, 
  Mail, 
  Download, 
  Github, 
  Linkedin, 
  Cpu, 
  Database, 
  Code2, 
  Activity,
  ExternalLink,
  MapPin,
  User,
  Phone
} from 'lucide-react';

const Portfolio = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  // Subtle background glow effect tracking mouse
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-emerald-500/30 selection:text-emerald-200 relative overflow-hidden">
      
      {/* Background Effects */}
      <div 
        className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-300"
        style={{
          background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(16, 185, 129, 0.05), transparent 80%)`
        }}
      />
      
      {/* Grid Pattern */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none" 
           style={{ 
             backgroundImage: 'radial-gradient(circle at center, #ffffff 1px, transparent 1px)', 
             backgroundSize: '24px 24px' 
           }}>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-8 relative z-10">
        
        {/* Navigation */}
        <nav className="flex justify-between items-center mb-24">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center font-bold text-slate-950">
              M
            </div>
            <span className="font-mono text-xl font-semibold tracking-tight">Matan<span className="text-emerald-400">.Portfolio</span></span>
          </div>
          
          <div className="flex items-center gap-5">
            <a href="https://github.com/Matanski" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white hover:scale-110 transition-all">
              <Github size={24} />
            </a>
            <a href="https://www.linkedin.com/in/matan-grodzitski-6377751a3" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white hover:scale-110 transition-all">
              <Linkedin size={24} />
            </a>
          </div>
        </nav>

        {/* Hero Section */}
        <header className="mb-32 max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-slate-800/50 border border-slate-700 text-slate-300 text-sm font-mono mb-6">
            <Terminal size={14} className="text-emerald-400" />
            <span>Hello, I'm</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-tight text-white">
            Matan Grodzitski <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-500">
              IT Specialist
            </span>
          </h1>

          <div className="flex flex-wrap items-center gap-4 md:gap-6 text-slate-400 font-mono text-sm mb-6">
            <div className="flex items-center gap-2">
              <User size={16} className="text-emerald-500" />
              <span>28 years old</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin size={16} className="text-emerald-500" />
              <span>Rishon LeZion</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone size={16} className="text-emerald-500" />
              <span>054-730-2505</span>
            </div>
          </div>
          
          <p className="text-lg md:text-xl text-slate-400 leading-relaxed max-w-3xl mb-10 border-l-4 border-slate-800 pl-6">
            With a proven technical background, I'm making the leap into DevOps with a deep understanding of infrastructure. 
            <strong className="text-slate-200 font-medium"> I don't just write code – I understand what happens behind the scenes on the server. </strong> 
            Combining hands-on troubleshooting experience with a passion for automation, CI/CD, and cloud technologies.
          </p>
          
          <div className="flex flex-wrap items-center gap-4">
            <button className="px-8 py-3 rounded-md bg-emerald-500 text-slate-950 font-semibold flex items-center gap-2 transition-all hover:bg-emerald-400 hover:scale-105 hover:shadow-[0_0_20px_rgba(16,185,129,0.4)] group">
              Resume <Download size={18} className="group-hover:-translate-y-1 transition-transform" />
            </button>
          </div>
        </header>

        {/* Skills Stack */}
        <section className="mb-32">
          <div className="flex items-center gap-3 mb-10">
            <Cpu className="text-emerald-400" size={28} />
            <h2 className="text-3xl font-bold text-white">Technical Arsenal</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* DevOps & Cloud */}
            <div className="bg-slate-900/40 border border-slate-800/60 rounded-xl p-6 backdrop-blur-sm hover:border-emerald-500/30 transition-colors group">
              <div className="w-12 h-12 rounded-lg bg-blue-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Cloud className="text-blue-400" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-white">DevOps & Cloud</h3>
              <div className="flex flex-wrap gap-2">
                {['AWS', 'Azure', 'CI/CD (GitLab)', 'Docker', 'Ansible'].map(skill => (
                  <span key={skill} className="px-3 py-1 bg-slate-800 text-slate-300 rounded text-sm font-mono border border-slate-700/50">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Scripting & Backend */}
            <div className="bg-slate-900/40 border border-slate-800/60 rounded-xl p-6 backdrop-blur-sm hover:border-emerald-500/30 transition-colors group">
              <div className="w-12 h-12 rounded-lg bg-violet-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Code2 className="text-violet-400" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-white">Scripting & Backend</h3>
              <div className="flex flex-wrap gap-2">
                {['Python', 'Bash', 'Java', 'Node.js'].map(skill => (
                  <span key={skill} className="px-3 py-1 bg-slate-800 text-slate-300 rounded text-sm font-mono border border-slate-700/50">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Infrastructure & IT */}
            <div className="bg-slate-900/40 border border-slate-800/60 rounded-xl p-6 backdrop-blur-sm hover:border-emerald-500/30 transition-colors group">
              <div className="w-12 h-12 rounded-lg bg-amber-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Server className="text-amber-400" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-white">Infrastructure & IT</h3>
              <div className="flex flex-wrap gap-2">
                {['Linux Admin', 'Windows Server', 'Failover Clustering'].map(skill => (
                  <span key={skill} className="px-3 py-1 bg-slate-800 text-slate-300 rounded text-sm font-mono border border-slate-700/50">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Featured Projects */}
        <section className="mb-24">
          <div className="flex items-center gap-3 mb-10">
            <Activity className="text-emerald-400" size={28} />
            <h2 className="text-3xl font-bold text-white">Featured Deployments</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Project 1 */}
            <a href="https://github.com/Matanski/Show-Fetch" target="_blank" rel="noopener noreferrer" className="flex flex-col bg-slate-900/50 border border-slate-800 rounded-xl overflow-hidden hover:-translate-y-1 transition-all duration-300 hover:shadow-[0_10px_30px_rgba(0,0,0,0.5)] group relative block cursor-pointer">
              <div className="h-1 bg-gradient-to-r from-blue-500 to-emerald-400 w-full"></div>
              <div className="p-6 flex-grow flex flex-col">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold text-white group-hover:text-emerald-400 transition-colors flex items-center gap-2">
                    TV Manager <ExternalLink size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </h3>
                  <Database size={20} className="text-slate-500" />
                </div>
                <p className="text-slate-400 text-sm mb-6 flex-grow">
                  Content management and download system with an interface. Full integration between UI and qBittorrent.
                </p>
                
                {/* Highlight Box */}
                <div className="bg-emerald-950/30 border border-emerald-900/50 rounded-lg p-4 mb-6 relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500"></div>
                  <span className="text-xs font-bold text-emerald-500 uppercase tracking-wider mb-1 block">Highlight</span>
                  <p className="text-sm text-slate-300 font-medium">Full Flow development: From UI to network traffic management.</p>
                </div>

                <div className="flex flex-wrap gap-2 mt-auto">
                  {['Python', 'CustomTkinter', 'qBittorrent API'].map(tag => (
                    <span key={tag} className="text-xs px-2 py-1 bg-slate-950 rounded border border-slate-800 text-slate-400">{tag}</span>
                  ))}
                </div>
              </div>
            </a>

            {/* Project 2 */}
            <a href="https://github.com/Matanski/open-webui" target="_blank" rel="noopener noreferrer" className="flex flex-col bg-slate-900/50 border border-slate-800 rounded-xl overflow-hidden hover:-translate-y-1 transition-all duration-300 hover:shadow-[0_10px_30px_rgba(0,0,0,0.5)] group relative block cursor-pointer">
              <div className="h-1 bg-gradient-to-r from-violet-500 to-fuchsia-400 w-full"></div>
              <div className="p-6 flex-grow flex flex-col">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold text-white group-hover:text-violet-400 transition-colors flex items-center gap-2">
                    Enterprise Local AI <ExternalLink size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </h3>
                  <Cpu size={20} className="text-slate-500" />
                </div>
                <p className="text-slate-400 text-sm mb-6 flex-grow">
                  Local LLM implementation at Solidus. Model adaptation, IDE integration, and custom corporate branding.
                </p>
                
                {/* Highlight Box */}
                <div className="bg-violet-950/30 border border-violet-900/50 rounded-lg p-4 mb-6 relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-1 h-full bg-violet-500"></div>
                  <span className="text-xs font-bold text-violet-500 uppercase tracking-wider mb-1 block">Highlight</span>
                  <p className="text-sm text-slate-300 font-medium">Boosting organizational productivity while maintaining data privacy.</p>
                </div>

                <div className="flex flex-wrap gap-2 mt-auto">
                  {['Local LLM', 'GenAI', 'Python', 'System Integration'].map(tag => (
                    <span key={tag} className="text-xs px-2 py-1 bg-slate-950 rounded border border-slate-800 text-slate-400">{tag}</span>
                  ))}
                </div>
              </div>
            </a>

            {/* Project 3 */}
            <a href="https://github.com/Matanski/android_final_project" target="_blank" rel="noopener noreferrer" className="flex flex-col bg-slate-900/50 border border-slate-800 rounded-xl overflow-hidden hover:-translate-y-1 transition-all duration-300 hover:shadow-[0_10px_30px_rgba(0,0,0,0.5)] group relative block cursor-pointer">
              <div className="h-1 bg-gradient-to-r from-amber-500 to-orange-400 w-full"></div>
              <div className="p-6 flex-grow flex flex-col">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold text-white group-hover:text-amber-400 transition-colors flex items-center gap-2">
                    Media Tracker App <ExternalLink size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </h3>
                  <Terminal size={20} className="text-slate-500" />
                </div>
                <p className="text-slate-400 text-sm mb-6 flex-grow">
                  Native Android app for tracking movies and series. Implements advanced software architecture and state management.
                </p>
                
                {/* Highlight Box */}
                <div className="bg-amber-950/30 border border-amber-900/50 rounded-lg p-4 mb-6 relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-1 h-full bg-amber-500"></div>
                  <span className="text-xs font-bold text-amber-500 uppercase tracking-wider mb-1 block">Highlight</span>
                  <p className="text-sm text-slate-300 font-medium">Native Android development from specification to deployment.</p>
                </div>

                <div className="flex flex-wrap gap-2 mt-auto">
                  {['Java', 'Android Studio', 'Mobile UX', 'Firebase'].map(tag => (
                    <span key={tag} className="text-xs px-2 py-1 bg-slate-950 rounded border border-slate-800 text-slate-400">{tag}</span>
                  ))}
                </div>
              </div>
            </a>

          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-slate-800/60 pt-8 pb-12 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm font-mono">
            © 2026 Matan | Built with React & Tailwind CSS
          </p>
          <div className="flex items-center gap-2 text-slate-600 text-sm">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            All systems operational
          </div>
        </footer>

      </div>
    </div>
  );
};

export default Portfolio;