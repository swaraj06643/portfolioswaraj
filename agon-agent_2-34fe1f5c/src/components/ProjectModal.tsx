import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Github } from 'lucide-react';

interface Project {
  id: number;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  tech: string[];
  liveUrl: string;
  githubUrl: string;
  category: string;
}

interface ProjectModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function ProjectModal({ project, isOpen, onClose }: ProjectModalProps) {
  if (!project) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90" onClick={onClose}>
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 60 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 40 }}
            transition={{ type: 'spring', stiffness: 300, damping: 28 }}
            className="glass w-full max-w-4xl rounded-3xl overflow-hidden border border-white/10 relative"
            onClick={e => e.stopPropagation()}
          >
            <button 
              onClick={onClose}
              className="absolute top-6 right-6 z-10 text-white/70 hover:text-white p-2 rounded-full hover:bg-white/10 transition-all"
            >
              <X size={22} />
            </button>

            <div className="relative h-[380px] md:h-[460px]">
              <img 
                src={project.image} 
                alt={project.title} 
                className="absolute inset-0 w-full h-full object-cover" 
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/80 to-black" />
              
              <div className="absolute bottom-0 left-0 right-0 p-10">
                <div className="uppercase tracking-[3px] text-xs mb-3 text-[#00f9ff]">{project.category}</div>
                <h2 className="text-6xl font-semibold tracking-tighter text-white mb-4">{project.title}</h2>
              </div>
            </div>

            <div className="p-10 md:p-14">
              <div className="max-w-3xl">
                <p className="text-xl text-white/90 leading-relaxed mb-12">
                  {project.longDescription}
                </p>
                
                <div>
                  <div className="uppercase tracking-widest text-xs mb-5 text-white/50">TECHNOLOGY STACK</div>
                  <div className="flex flex-wrap gap-3">
                    {project.tech.map((t, i) => (
                      <div key={i} className="px-6 py-1.5 text-sm border border-white/20 rounded-full text-white/90">
                        {t}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row gap-4">
                <motion.a 
                  href={project.liveUrl} 
                  target="_blank"
                  className="flex-1 flex items-center justify-center gap-3 py-4 rounded-2xl bg-white text-black font-medium hover:bg-[#00f9ff] group"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.985 }}
                >
                  VISIT LIVE PROJECT
                  <ExternalLink className="group-hover:-rotate-45 transition" />
                </motion.a>
                
                <motion.a 
                  href={project.githubUrl} 
                  target="_blank"
                  className="flex-1 flex items-center justify-center gap-3 py-4 rounded-2xl border border-white/30 hover:bg-white/5 text-white font-medium group"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.985 }}
                >
                  VIEW SOURCE CODE
                  <Github className="group-hover:-rotate-12 transition" />
                </motion.a>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
