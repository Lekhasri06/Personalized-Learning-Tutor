"use client";
import Link from 'next/link';
import { motion } from 'framer-motion';
import { BookOpen, Calculator, Atom, Code, History } from 'lucide-react';
import { Subject } from '@/lib/types';
import clsx from 'clsx';

const SUBJECTS: Subject[] = [
  { id: 'math', name: 'Mathematics', icon: 'Calculator', description: 'Master Calculus, Algebra, and more.', progress: 0.65, recentTopic: 'Chain Rule' },
  { id: 'physics', name: 'Physics', icon: 'Atom', description: 'Explore mechanics, thermodynamics, and optics.', progress: 0.4, recentTopic: 'Kinematics' },
  { id: 'cs', name: 'Computer Science', icon: 'Code', description: 'Algorithms, Data Structures, and AI.', progress: 0.8, recentTopic: 'Graph Theory' },
  { id: 'history', name: 'History', icon: 'History', description: 'World wars, ancient civilizations, and civics.', progress: 0.2 },
];
// ... (imports fixed, usage fixed below)


const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const item = {
  hidden: { y: 20, opacity: 0 },
  show: { y: 0, opacity: 1 }
};

export default function Dashboard() {
  return (
    <main className="min-h-screen p-8 md:p-12 max-w-7xl mx-auto flex flex-col justify-center">
      <header className="mb-12">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-cyan-400 mb-4"
        >
          Welcome back, Alex.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-lg text-slate-400"
        >
          Your personalized learning journey continues. Pick a subject to dive in.
        </motion.p>
      </header>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {SUBJECTS.map((sub) => (
          <Link href={`/chat/${sub.id}`} key={sub.id} className="group">
            <motion.div variants={item} className="glass-panel p-6 rounded-2xl h-full border border-slate-700/50 hover:border-purple-500/50 transition-colors duration-300 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                {/* Icon Visualization Background */}
                <IconByName name={sub.icon} size={64} />
              </div>

              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center mb-4 text-purple-400 group-hover:text-purple-300 group-hover:scale-110 transition-transform">
                  <IconByName name={sub.icon} size={24} />
                </div>

                <h2 className="text-xl font-semibold mb-2">{sub.name}</h2>
                <p className="text-sm text-slate-400 mb-6">{sub.description}</p>

                <div className="space-y-2">
                  <div className="flex justify-between text-xs text-slate-500">
                    <span>Progress</span>
                    <span>{Math.round(sub.progress * 100)}%</span>
                  </div>
                  <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-purple-500 to-cyan-500"
                      style={{ width: `${sub.progress * 100}%` }}
                    />
                  </div>
                  {sub.recentTopic && (
                    <p className="text-xs text-slate-500 mt-2">
                      Last visited: <span className="text-slate-300">{sub.recentTopic}</span>
                    </p>
                  )}
                </div>
              </div>
            </motion.div>
          </Link>
        ))}
      </motion.div>
    </main>
  );
}

function IconByName({ name, size }: { name: string; size: number }) {
  switch (name) {
    case 'Calculator': return <Calculator size={size} />;
    case 'Atom': return <Atom size={size} />;
    case 'Code': return <Code size={size} />;
    case 'History': return <History size={size} />;
    default: return <BookOpen size={size} />;
  }
}
