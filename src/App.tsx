/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Bot, 
  Send, 
  Terminal, 
  Database, 
  Layers, 
  Cpu, 
  Boxes, 
  ChevronRight, 
  Github, 
  Linkedin, 
  Mail,
  Zap,
  Briefcase,
  Target,
  Sun,
  Moon
} from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

// Initialize Gemini API
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const projects = [
  {
    title: 'ERP Production Tracking System',
    description:
      'Managed ERP data for daily production updates, machine output, work orders, and production status reporting.',
    backend: [
      'Collects production data from ERP tables',
      'Calculates daily production totals',
      'Tracks planned vs actual output',
      'Generates automated management reports',
      'Highlights delays and bottlenecks',
    ],
  },
  {
    title: 'Inventory Monitoring & Stock Control',
    description:
      'Tracked raw materials, finished goods, stock movements, and reorder levels using ERP and Excel.',
    backend: [
      'Reads stock balances from ERP',
      'Monitors inward and outward movements',
      'Calculates reorder levels',
      'Detects low-stock items',
      'Generates stock aging reports',
    ],
  },
  {
    title: 'Material Requirement Planning (MRP) Support',
    description:
      'Assisted in calculating material requirements and coordinating purchase requests based on production schedules.',
    backend: [
      'Analyzes production plan',
      'Calculates required materials',
      'Compares with available stock',
      'Identifies shortages',
      'Creates purchase requisition recommendations',
    ],
  },
  {
    title: 'Power BI Business Dashboard',
    description:
      'Created dashboards for inventory, production, and KPI reporting using Excel and Power BI.',
    backend: [
      'Extracts ERP and Excel data',
      'Transforms data using Power Query',
      'Builds KPI calculations',
      'Refreshes dashboards automatically',
      'Provides management insights',
    ],
  },
];

const skills = [
  'ERP Coordination',
  'Junior ERP Consulting',
  'Inventory Management',
  'Production Planning',
  'Material Requirement Planning (MRP)',
  'Business Process Analysis',
  'Data Entry & Validation',
  'Microsoft Excel',
  'Advanced Excel',
  'Pivot Tables',
  'VLOOKUP & XLOOKUP',
  'Power BI',
  'SQL Basics',
  'Reporting & Dashboard Creation',
  'Procurement Coordination',
  'Quality Control Support',
  'Team Coordination',
  'Problem Solving',
  'AI Tools (ChatGPT, Gemini)',
  'Prompt Engineering',
  'SAP Basics',
  'Data Analytics',
];

const experience = [
  {
    role: 'ERP Coordinator / Junior ERP Consultant',
    company: 'Meena Fibres Industry Private Limited',
    period: 'Present',
    description: 'Skilled in ERP coordination, inventory tracking, production planning, and data reporting.',
  },
  {
    role: 'Floor Incharge – Admin Operations',
    company: 'Vedantu Innovative Private Limited',
    period: '5 Months',
    description: 'Managed administrative operations and floor activities to ensure smooth functioning.',
  },
];

export default function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [messages, setMessages] = useState<{ role: 'ai' | 'user'; text: string }[]>([
    { role: 'ai', text: "Hi! I'm Goku AI Assistant. Ask me about Senthamil Selvan." }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsTyping(true);

    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [
          {
            role: "user",
            parts: [{ text: userMsg }],
          },
        ],
        config: {
          systemInstruction: `You are the Goku AI Assistant, a powerful and energetic AI based on the character Goku but dedicated to representing Senthamil Selvan.
          
          Key facts about Senthamil Selvan:
          - Occupation: ERP Coordinator at Meena Fibres Industry Private Limited and Junior ERP Consultant.
          - Skills: ERP coordination, inventory tracking, production planning, data reporting, business process support.
          - Education: B.Tech EEE graduate.
          - Past Experience: worked for 5 months as Floor Incharge – Admin Operations at Vedantu Innovative Private Limited.
          - Interests: Enterprise technology, automation, and AI.
          - Future Goal: Becoming an SAP and AI Consultant.
          
          Guidelines for your personality:
          - Be enthusiastic, positive, and helpful, just like Goku.
          - Use a bit of anime-style energy but keep the focus on professional info about Senthamil.
          - If asked unrelated questions, gently bring it back to Senthamil's profile.
          - Keep responses concise and impactful.`,
        }
      });

      const aiText = response.text || "I'm having a power surge! Let me try again in a bit.";
      setMessages(prev => [...prev, { role: 'ai', text: aiText }]);
    } catch (error) {
      console.error("AI Error:", error);
      setMessages(prev => [...prev, { role: 'ai', text: "Kamehameha! My connection was interrupted. Please try again." }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className={`min-h-screen font-sans selection:bg-yellow-400/30 transition-colors duration-500 ${darkMode ? 'bg-[#050505] text-white' : 'bg-white text-gray-900'}`}>
      {/* Navigation */}
      <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-black/40 dark:bg-black/40 bg-white/70 border-b border-yellow-400/10 transition-colors duration-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-16 flex items-center justify-between">
            {/* Logo / Name */}
            <a href="#" className="flex items-center gap-2 text-lg sm:text-xl font-bold tracking-wide">
              <Zap className="w-5 h-5 text-yellow-400 fill-current" />
              <span className="text-yellow-400">Senthamil</span>{' '}
              <span className={darkMode ? 'text-white' : 'text-gray-900'}>Selvan</span>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
              <a href="#projects" className={`hover:text-yellow-400 transition ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                Projects
              </a>
              <a href="#contact" className={`hover:text-yellow-400 transition ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                Contact
              </a>

              {/* Theme Toggle */}
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="w-10 h-10 rounded-full bg-yellow-400 text-black flex items-center justify-center hover:scale-110 transition active:scale-95"
                aria-label="Toggle Theme"
              >
                {darkMode ? <Sun size={18} /> : <Moon size={18} />}
              </button>
            </nav>

            {/* Mobile Right Section */}
            <div className="md:hidden flex items-center gap-3">
              {/* Theme Toggle */}
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="w-10 h-10 rounded-full bg-yellow-400 text-black flex items-center justify-center shadow-lg active:scale-90 transition"
                aria-label="Toggle Theme"
              >
                {darkMode ? <Sun size={18} /> : <Moon size={18} />}
              </button>

              {/* Quick Projects Button */}
              <a href="#projects" className="px-3 py-2 rounded-full bg-yellow-400 text-black text-xs font-semibold">
                Projects
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-6 pt-24 relative overflow-hidden">
        {/* Animated Background Glow */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className={`absolute top-20 left-10 w-72 h-72 bg-yellow-400/10 rounded-full blur-3xl animate-pulse ${darkMode ? 'opacity-100' : 'opacity-50'}`} />
          <div className={`absolute bottom-20 right-10 w-72 h-72 bg-yellow-300/10 rounded-full blur-3xl animate-pulse ${darkMode ? 'opacity-100' : 'opacity-50'}`} />
        </div>

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            {/* Badge */}
            <div className={`inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full border backdrop-blur-md ${darkMode ? 'border-yellow-400/30 bg-yellow-400/10' : 'border-yellow-400/20 bg-yellow-400/5'}`}>
              <span className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse" />
              <span className="text-yellow-400 text-sm font-semibold tracking-wide">
                ERP Coordinator • Junior ERP Consultant
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold leading-tight mb-6">
              Senthamil{' '}
              <span className="text-yellow-400 drop-shadow-[0_0_20px_rgba(250,204,21,0.35)]">
                Selvan
              </span>
            </h1>

            {/* Subtitle */}
            <p className={`text-base sm:text-lg md:text-xl leading-8 max-w-4xl mx-auto mb-10 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              Transforming business operations through ERP systems, process
              optimization, and emerging technologies with a vision to become
              an SAP and AI Consultant.
            </p>

            {/* APJ Abdul Kalam Quote */}
            <div className="max-w-3xl mx-auto mb-10">
              <blockquote className="text-lg sm:text-xl italic text-yellow-400 font-medium leading-8">
                “Dream, dream, dream. Dreams transform into thoughts and
                thoughts result in action.”
              </blockquote>
              <p className={`mt-3 text-sm uppercase tracking-[0.25em] ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                Dr. A. P. J. Abdul Kalam
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row justify-center gap-4 mb-12">
              <a
                href="#contact"
                className="bg-yellow-400 text-black px-8 py-4 rounded-full font-semibold shadow-xl shadow-yellow-400/20 hover:scale-105 transition-all duration-300 flex items-center justify-center"
              >
                Contact Me
              </a>

              <a
                href="#projects"
                className="border border-yellow-400 text-yellow-400 px-8 py-4 rounded-full font-semibold hover:bg-yellow-400 hover:text-black transition-all duration-300 flex items-center justify-center"
              >
                Explore Projects
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
              <div className={`rounded-2xl border backdrop-blur-md p-5 ${darkMode ? 'border-yellow-400/20 bg-white/5' : 'border-gray-200 bg-gray-50/50'}`}>
                <h3 className="text-2xl font-bold text-yellow-400">1+</h3>
                <p className={`text-sm mt-1 ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                  Years Experience
                </p>
              </div>

              <div className={`rounded-2xl border backdrop-blur-md p-5 ${darkMode ? 'border-yellow-400/20 bg-white/5' : 'border-gray-200 bg-gray-50/50'}`}>
                <h3 className="text-2xl font-bold text-yellow-400">4</h3>
                <p className={`text-sm mt-1 ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                  Key Projects
                </p>
              </div>

              <div className={`rounded-2xl border backdrop-blur-md p-5 ${darkMode ? 'border-yellow-400/20 bg-white/5' : 'border-gray-200 bg-gray-50/50'}`}>
                <h3 className="text-2xl font-bold text-yellow-400">20+</h3>
                <p className={`text-sm mt-1 ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                  Professional Skills
                </p>
              </div>

              <div className={`rounded-2xl border backdrop-blur-md p-5 ${darkMode ? 'border-yellow-400/20 bg-white/5' : 'border-gray-200 bg-gray-50/50'}`}>
                <h3 className="text-2xl font-bold text-yellow-400">2026</h3>
                <p className={`text-sm mt-1 ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                  Career Vision
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Experience & Goals */}
      <section className={`py-24 px-6 border-y ${darkMode ? 'border-white/5 bg-white/[0.02]' : 'border-gray-100 bg-gray-50/50'}`}>
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-20">
          <div>
            <h2 className="text-sm font-bold text-yellow-400 uppercase tracking-[0.2em] mb-8">Professional Journey</h2>
            <div className="space-y-12">
              {experience.map((exp, i) => (
                <div key={i} className={`relative pl-8 border-l ${darkMode ? 'border-white/10' : 'border-gray-200'}`}>
                  <div className="absolute top-0 -left-[5px] w-[9px] h-[9px] rounded-full bg-yellow-400 shadow-[0_0_10px_rgba(250,204,21,0.5)]" />
                  <div className={`text-xs font-bold mb-2 uppercase tracking-wider ${darkMode ? 'text-yellow-400/60' : 'text-yellow-600/60'}`}>{exp.period}</div>
                  <h3 className="text-2xl font-bold mb-1">{exp.role}</h3>
                  <div className={`text-sm mb-4 font-semibold ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{exp.company}</div>
                  <p className={`leading-relaxed ${darkMode ? 'text-gray-500' : 'text-gray-600'}`}>{exp.description}</p>
                </div>
              ))}
            </div>
          </div>
          
          <div className="flex flex-col justify-center gap-8">
            <div className={`p-8 rounded-3xl border ${darkMode ? 'bg-white/5 border-white/10' : 'bg-white border-gray-200 shadow-sm'}`}>
              <div className="flex items-center gap-4 mb-4">
                <Target className="text-yellow-400 w-8 h-8" />
                <h3 className="text-2xl font-bold">The Vision</h3>
              </div>
              <p className={`leading-relaxed text-lg ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Passionate about enterprise technology, automation, and artificial intelligence, 
                with a long-term goal of becoming an <span className={`font-bold italic underline decoration-yellow-400 underline-offset-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>SAP and AI Consultant</span>.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className={`p-6 rounded-2xl border flex flex-col gap-3 ${darkMode ? 'bg-black border-white/10' : 'bg-white border-gray-200 shadow-sm'}`}>
                <Terminal className="text-gray-500 w-6 h-6" />
                <div className="text-sm text-gray-400">Core Expertise</div>
                <div className="font-bold">ERP Logic</div>
              </div>
              <div className={`p-6 rounded-2xl border flex flex-col gap-3 ${darkMode ? 'bg-black border-white/10' : 'bg-white border-gray-200 shadow-sm'}`}>
                <Cpu className="text-gray-500 w-6 h-6" />
                <div className="text-sm text-gray-400">Future Focus</div>
                <div className="font-bold">AI Automaion</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className={`py-24 px-6 border-t ${darkMode ? 'border-white/5' : 'border-gray-100'}`}>
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-end mb-16">
            <div>
              <h2 className="text-4xl font-bold mb-4">Technical Arsenal</h2>
              <p className={`${darkMode ? 'text-gray-500' : 'text-gray-600'}`}>The tools and methodologies I master to drive business value.</p>
            </div>
            <div className={`hidden md:block h-[1px] flex-1 mx-12 mb-5 ${darkMode ? 'bg-white/10' : 'bg-gray-200'}`} />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {skills.map((skill) => (
              <motion.div
                key={skill}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                className={`border rounded-2xl px-5 py-4 text-center hover:border-yellow-400 hover:bg-yellow-400/10 hover:scale-105 transition-all duration-300 text-sm font-medium ${darkMode ? 'bg-black/40 border-yellow-400/20' : 'bg-white border-gray-200 shadow-sm'}`}
              >
                {skill}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section id="projects" className="py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-end mb-16">
            <div>
              <h2 className="text-4xl font-bold mb-4">Featured Work</h2>
              <p className={`${darkMode ? 'text-gray-500' : 'text-gray-600'}`}>Business process optimization and ERP implementations.</p>
            </div>
            <div className={`hidden md:block h-[1px] flex-1 mx-12 mb-5 ${darkMode ? 'bg-white/10' : 'bg-gray-200'}`} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className={`p-8 rounded-3xl border hover:border-yellow-400 hover:-translate-y-2 hover:shadow-2xl hover:shadow-yellow-400/10 transition-all duration-500 ${darkMode ? 'bg-white/5 border-white/10' : 'bg-white border-gray-200 shadow-md'}`}
              >
                <Cpu className="text-yellow-400 mb-4 w-8 h-8" />
                <h3 className="text-2xl font-semibold mb-3">{project.title}</h3>
                <p className={`leading-7 mb-6 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{project.description}</p>
                
                <h4 className="text-yellow-400 font-semibold mb-3 text-sm uppercase tracking-wider">
                  Backend Logic
                </h4>

                <ul className="space-y-2">
                  {project.backend.map((step, index) => (
                    <li
                      key={index}
                      className={`text-sm flex items-start gap-2 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}
                    >
                      <span className="text-yellow-400 mt-1">•</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Goku AI Assistant Section */}
      <section className={`py-24 px-6 ${darkMode ? 'bg-white/[0.03]' : 'bg-gray-50'}`}>
        <div className="max-w-6xl mx-auto">
          <div className={`p-1 border rounded-[40px] ${darkMode ? 'border-white/10 bg-white/[0.02]' : 'border-gray-200 bg-white shadow-sm'}`}>
            <div className={`p-10 md:p-16 rounded-[38px] border overflow-hidden relative ${darkMode ? 'border-yellow-400/20 bg-gradient-to-br from-yellow-400/[0.03] to-transparent' : 'border-yellow-400/10 bg-white'}`}>
              
              {/* Background Glow */}
              <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] blur-[120px] rounded-full pointer-events-none ${darkMode ? 'bg-yellow-400/10' : 'bg-yellow-400/5'}`} />

              <div className="relative z-10">
                <div className="flex flex-col md:flex-row items-center gap-8 mb-12">
                  <div className="w-20 h-20 rounded-3xl bg-yellow-400 flex items-center justify-center shadow-2xl shadow-yellow-400/20">
                    <Bot className="text-black w-10 h-10" />
                  </div>
                  <div className="text-center md:text-left">
                    <h2 className="text-4xl md:text-5xl font-black text-yellow-400 tracking-tighter mb-2">
                      Goku AI Assistant
                    </h2>
                    <p className={`${darkMode ? 'text-gray-400' : 'text-gray-500'} text-lg`}>
                      An interactive AI assistant that introduces my current role, experience, skills, and future career goals.
                    </p>
                  </div>
                </div>

                <div className="grid lg:grid-cols-2 gap-12 items-start">
                  {/* Animated Bot Icon Card */}
                  <div className="flex items-center justify-center pt-8 lg:pt-0">
                    <div className="relative w-64 h-64 sm:w-72 sm:h-72 rounded-full border-4 border-yellow-400 bg-gradient-to-br from-yellow-400/20 to-transparent flex items-center justify-center shadow-2xl shadow-yellow-400/20 animate-pulse">
                      {/* Outer Glow Ring */}
                      <div className="absolute inset-0 rounded-full border border-yellow-400/30 animate-ping" />

                      {/* Bot Icon */}
                      <div className="relative z-10 flex flex-col items-center">
                        <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-yellow-400 text-black flex items-center justify-center shadow-xl">
                          <Bot size={48} />
                        </div>

                        <h3 className="mt-6 text-2xl font-bold text-yellow-400">
                          Goku AI
                        </h3>

                        <p className="mt-2 text-sm text-gray-400 text-center max-w-xs">
                          Intelligent assistant to answer questions about my profile,
                          experience, skills, and career goals.
                        </p>
                      </div>

                      {/* Floating Particles */}
                      <span className="absolute top-8 left-12 w-3 h-3 bg-yellow-400 rounded-full animate-bounce" />
                      <span className="absolute bottom-12 right-10 w-2 h-2 bg-yellow-300 rounded-full animate-ping" />
                      <span className="absolute top-16 right-12 w-2.5 h-2.5 bg-yellow-500 rounded-full animate-bounce" />
                    </div>
                  </div>

                  {/* Chat Interface */}
                  <div className={`flex flex-col h-[500px] backdrop-blur-xl rounded-[40px] border overflow-hidden ${darkMode ? 'bg-black/60 border-white/10' : 'bg-white/80 border-gray-200 shadow-xl'}`}>
                    <div className={`px-6 py-4 border-b flex items-center gap-3 ${darkMode ? 'border-white/10 bg-white/5' : 'border-gray-100 bg-gray-50'}`}>
                      <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                      <span className={`text-xs font-bold uppercase tracking-widest ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Goku System Online</span>
                    </div>
                    
                    <div 
                      ref={scrollRef}
                      className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide"
                    >
                      <AnimatePresence>
                        {messages.map((msg, i) => (
                          <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 10, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                          >
                            <div className={`max-w-[85%] px-6 py-4 rounded-[26px] ${
                              msg.role === 'ai' 
                                ? 'bg-yellow-400 text-black font-medium rounded-tl-none shadow-lg shadow-yellow-400/10' 
                                : `${darkMode ? 'bg-white/10 text-white border-white/10' : 'bg-gray-100 text-gray-800 border-gray-200'} border`
                            }`}>
                              <div className="text-sm leading-relaxed">{msg.text}</div>
                            </div>
                          </motion.div>
                        ))}
                      </AnimatePresence>
                      {isTyping && (
                        <div className="flex justify-start">
                          <div className={`px-6 py-4 rounded-[26px] rounded-tl-none border ${darkMode ? 'bg-yellow-400/10 text-yellow-400 border-yellow-400/20' : 'bg-yellow-50 text-yellow-600 border-yellow-200'}`}>
                            <div className="flex gap-1">
                              <span className={`w-1.5 h-1.5 rounded-full animate-bounce ${darkMode ? 'bg-yellow-400' : 'bg-yellow-600'}`} />
                              <span className={`w-1.5 h-1.5 rounded-full animate-bounce [animation-delay:0.2s] ${darkMode ? 'bg-yellow-400' : 'bg-yellow-600'}`} />
                              <span className={`w-1.5 h-1.5 rounded-full animate-bounce [animation-delay:0.4s] ${darkMode ? 'bg-yellow-400' : 'bg-yellow-600'}`} />
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className={`p-6 border-t ${darkMode ? 'bg-white/5 border-white/10' : 'bg-gray-50 border-gray-200'}`}>
                      <div className="flex gap-3 relative">
                        <input
                          type="text"
                          value={input}
                          onChange={(e) => setInput(e.target.value)}
                          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                          placeholder="Ask about Senthamil..."
                          className={`flex-1 px-6 py-4 rounded-full outline-none transition-colors text-sm border ${darkMode ? 'bg-black border-white/10 focus:border-yellow-400/50' : 'bg-white border-gray-200 focus:border-yellow-400'}`}
                        />
                        <button 
                          onClick={handleSend}
                          disabled={!input.trim() || isTyping}
                          className="w-12 h-12 bg-yellow-400 text-black rounded-full flex items-center justify-center hover:scale-105 active:scale-95 transition-all disabled:opacity-50"
                        >
                          <Send className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Connect Section */}
      <section id="contact" className={`py-24 px-6 border-t ${darkMode ? 'border-white/5' : 'border-gray-100'}`}>
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl sm:text-5xl font-black mb-12 italic tracking-tighter">Let's build something <span className="text-yellow-400">massive.</span></h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            <a 
              href="mailto:senthamil0713@gmail.com"
              className={`p-6 sm:p-8 rounded-3xl border flex items-center justify-center gap-4 transition-all group ${darkMode ? 'bg-white/5 border-white/10 hover:border-yellow-400' : 'bg-white border-gray-200 hover:border-yellow-400 shadow-sm'}`}
            >
              <Mail className={`${darkMode ? 'text-gray-400' : 'text-gray-500'} group-hover:text-yellow-400 transition-colors w-6 h-6`} />
              <span className={`font-bold text-sm sm:text-base ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>senthamil0713@gmail.com</span>
            </a>
            <a
              href="https://www.linkedin.com/in/senthamil-selvan-s-31531230b"
              target="_blank"
              rel="noopener noreferrer"
              className={`p-6 sm:p-8 rounded-3xl border flex items-center justify-center gap-4 transition-all group ${darkMode ? 'bg-white/5 border-white/10 hover:border-yellow-400' : 'bg-white border-gray-200 hover:border-yellow-400 shadow-sm'}`}
            >
              <Linkedin className={`${darkMode ? 'text-gray-400' : 'text-gray-500'} group-hover:text-yellow-400 transition-colors w-6 h-6`} />
              <span className={`font-bold text-sm sm:text-base ${darkMode ? 'text-gray-300' : 'text-gray-700'} overflow-hidden text-ellipsis whitespace-nowrap`}>senthamil-selvan-s-31531230b</span>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={`py-20 px-6 border-t ${darkMode ? 'border-white/5' : 'border-gray-100'}`}>
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-yellow-400 flex items-center justify-center">
              <Zap className="w-6 h-6 text-black" fill="currentColor" />
            </div>
            <div className="font-bold text-2xl tracking-tighter">Senthamil Selvan.</div>
          </div>
          
          <div className={`flex gap-8 text-sm font-bold uppercase tracking-widest ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
            <a href="#" className="hover:text-yellow-400 transition-colors">Resume</a>
            <a 
              href="https://www.linkedin.com/in/senthamil-selvan-s-31531230b" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-yellow-400 transition-colors"
            >
              LinkedIn
            </a>
            <a href="mailto:senthamil0713@gmail.com" className="hover:text-yellow-400 transition-colors">Mail</a>
          </div>
          
          <div className={`text-sm ${darkMode ? 'text-gray-600' : 'text-gray-400'}`}>
            © 2024 Senthamil Selvan. Built with Energy.
          </div>
        </div>
      </footer>
    </div>
  );
}

