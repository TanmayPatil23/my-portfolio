import { useState, useEffect, useRef, useMemo, Suspense } from 'react';
import { motion, AnimatePresence, useScroll, useSpring, useTransform } from 'motion/react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial, Float, Sphere, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';
import { 
  Terminal, 
  Layers, 
  Database, 
  Power, 
  MemoryStick as Memory, 
  Cpu, 
  Lightbulb, 
  ArrowRight, 
  Send, 
  X, 
  MessageSquare,
  Github,
  Linkedin,
  Mail,
  Globe
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { GoogleGenAI } from '@google/genai';
import { cn } from './lib/utils';

// --- Components ---

const Typewriter = ({ texts, delay = 150, pause = 2000 }: { texts: string[], delay?: number, pause?: number }) => {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => {
      const fullText = texts[currentTextIndex];
      
      if (!isDeleting) {
        setCurrentText(fullText.substring(0, currentText.length + 1));
        if (currentText.length + 1 === fullText.length) {
          setTimeout(() => setIsDeleting(true), pause);
        }
      } else {
        setCurrentText(fullText.substring(0, currentText.length - 1));
        if (currentText.length === 0) {
          setIsDeleting(false);
          setCurrentTextIndex((prev) => (prev + 1) % texts.length);
        }
      }
    }, isDeleting ? delay / 2 : delay);

    return () => clearTimeout(timeout);
  }, [currentText, isDeleting, currentTextIndex, texts, delay, pause]);

  return (
    <span className="terminal-cursor">
      {currentText}
    </span>
  );
};

const DataStreamBackground = () => {
  const snippets = [
    '01010110', '0x7EFFB2', 'NeuralLink.init()', 'POST /api/v1/inference',
    'import torch', 'model.eval()', 'SELECT * FROM archive', 'git push origin main',
    'const ai = new Sentinel()', 'while(true) { optimize() }', '127.0.0.1', 'UDP_PACKET_SENT'
  ];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-5">
      {Array.from({ length: 20 }).map((_, i) => (
        <motion.div
          key={i}
          initial={{ 
            x: Math.random() * 100 + '%', 
            y: '110%',
            opacity: 0 
          }}
          animate={{ 
            y: '-10%',
            opacity: [0, 1, 1, 0]
          }}
          transition={{ 
            duration: Math.random() * 10 + 10, 
            repeat: Infinity, 
            ease: "linear",
            delay: Math.random() * 20
          }}
          className="absolute font-label text-[10px] text-primary whitespace-nowrap"
          style={{ left: `${Math.random() * 100}%` }}
        >
          {snippets[Math.floor(Math.random() * snippets.length)]}
        </motion.div>
      ))}
    </div>
  );
};

const NeuralParticles = () => {
  const points = useMemo(() => {
    const p = new Float32Array(2000 * 3);
    for (let i = 0; i < 2000; i++) {
      p[i * 3] = (Math.random() - 0.5) * 10;
      p[i * 3 + 1] = (Math.random() - 0.5) * 10;
      p[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    return p;
  }, []);

  const ref = useRef<THREE.Points>(null!);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    ref.current.rotation.y = t * 0.05;
    ref.current.rotation.x = t * 0.02;
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={points} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#7effb2"
          size={0.015}
          sizeAttenuation={true}
          depthWrite={false}
          opacity={0.4}
        />
      </Points>
    </group>
  );
};

const NeuralBackground = () => {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none">
      <Canvas camera={{ position: [0, 0, 5], fov: 60 }}>
        <Suspense fallback={null}>
          <NeuralParticles />
          <Float speed={2} rotationIntensity={1} floatIntensity={2}>
            <Sphere args={[1.5, 64, 64]} position={[0, 0, -2]}>
              <MeshDistortMaterial
                color="#7effb2"
                attach="material"
                distort={0.4}
                speed={2}
                roughness={0.2}
                metalness={0.8}
                transparent
                opacity={0.05}
              />
            </Sphere>
          </Float>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} color="#7effb2" />
        </Suspense>
      </Canvas>
    </div>
  );
};

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isPointer, setIsPointer] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      const target = e.target as HTMLElement;
      setIsPointer(window.getComputedStyle(target).cursor === 'pointer');
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 bg-primary rounded-full pointer-events-none z-[10000]"
        animate={{ x: position.x - 4, y: position.y - 4 }}
        transition={{ type: 'spring', damping: 30, stiffness: 250, mass: 0.5 }}
      />
      <motion.div
        className="fixed top-0 left-0 w-10 h-10 border border-white/30 rounded-full pointer-events-none z-[9999] backdrop-blur-[1px]"
        animate={{ 
          x: position.x - 20, 
          y: position.y - 20,
          scale: isPointer ? 1.5 : 1,
          borderColor: isPointer ? 'rgba(126, 255, 178, 0.5)' : 'rgba(255, 255, 255, 0.3)'
        }}
        transition={{ type: 'spring', damping: 20, stiffness: 150, mass: 0.8 }}
      />
    </>
  );
};

const Navbar = () => {
  return (
    <header className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-outline/20 flex justify-between items-center px-8 h-16">
      <div className="text-xl font-bold font-headline tracking-tighter text-primary">TANMAY.AI</div>
      <nav className="hidden md:flex gap-8 items-center">
        {['PROJECTS', 'SYSTEM', 'ACCESS'].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            className="font-headline tracking-tighter uppercase text-on-surface/60 hover:text-primary transition-colors text-xs"
          >
            {item}
          </a>
        ))}
      </nav>
      <div className="flex items-center gap-4 text-primary">
        <Cpu className="w-4 h-4" />
        <Globe className="w-4 h-4" />
        <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
        <span className="font-label text-[10px] tracking-widest">AVAILABLE</span>
      </div>
    </header>
  );
};

const SideNav = () => {
  const items = [
    { id: '01_INIT', icon: Terminal, label: 'INIT', href: '#hero' },
    { id: '02_CORE', icon: Layers, label: 'CORE', href: '#about' },
    { id: '03_DATA', icon: Database, label: 'DATA', href: '#projects' },
    { id: '04_EXIT', icon: Power, label: 'EXIT', href: '#contact' },
  ];

  return (
    <aside className="fixed left-0 top-1/2 -translate-y-1/2 h-auto z-40 hidden md:flex flex-col gap-8 px-6">
      {items.map((item) => (
        <a
          key={item.id}
          href={item.href}
          className="flex flex-col items-center gap-1 group transition-all duration-300 hover:translate-x-2"
        >
          <span className="font-label text-[10px] text-outline group-hover:text-primary transition-colors">
            {item.id}
          </span>
          <item.icon className="w-5 h-5 text-outline group-hover:text-primary transition-colors" />
        </a>
      ))}
    </aside>
  );
};

const Hero = () => {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 0.5], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  const [query, setQuery] = useState('');

  const handleQuerySubmit = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && query.trim()) {
      window.dispatchEvent(new CustomEvent('sentinel-query', { detail: query }));
      setQuery('');
    }
  };

  return (
    <section id="hero" className="min-h-screen flex flex-col items-center justify-center relative px-8 overflow-hidden">
      <NeuralBackground />
      <DataStreamBackground />
      <div className="glow-sphere top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
      
      <motion.div 
        style={{ y, opacity }}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative z-20 text-center max-w-4xl"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-ping" />
          <span className="font-label text-[10px] text-primary tracking-[0.2em] uppercase">Status: Neural Link Active</span>
        </div>
        
        <h1 className="text-7xl md:text-9xl font-headline tracking-tighter text-white mb-4 leading-none">
          TANMAY<span className="text-primary">.AI</span>
        </h1>
        
        <div className="text-xl md:text-2xl font-body text-white/60 mb-12 h-16 md:h-20 max-w-2xl mx-auto leading-relaxed">
          <Typewriter 
            texts={[
              "Pune-based AI Engineer building the bridge between machine logic and human intuition.",
              "Architecting high-concurrency systems for real-time production environments.",
              "Optimizing distributed training pipelines and fine-tuning LLMs at scale.",
              "Specializing in low-latency inference and scalable AI infrastructure."
            ]}
          />
        </div>
        
        <div className="w-full max-w-xl mx-auto bg-surface/40 backdrop-blur-xl border border-outline/20 p-4 flex items-center gap-4 hover:border-primary/30 transition-all group">
          <span className="font-label text-primary text-lg">&gt;</span>
          <input 
            type="text" 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleQuerySubmit}
            className="bg-transparent border-none focus:ring-0 w-full text-white font-label placeholder:text-outline/50"
            placeholder="What would you like to know?"
          />
          <span className="terminal-cursor text-primary" />
        </div>
      </motion.div>

      {/* Background Artifacts */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
        <div className="w-full h-full flex items-center justify-center">
          <div className="w-[800px] h-[800px] border border-primary/10 rounded-full animate-[spin_60s_linear_infinite]" />
          <div className="absolute w-[600px] h-[600px] border border-secondary/10 rounded-full animate-[spin_40s_linear_infinite_reverse]" />
        </div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-32 px-8 md:px-24 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row gap-20">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="w-full md:w-2/3"
        >
          <h2 className="font-label text-secondary text-sm tracking-widest mb-6 flex items-center gap-2">
            <span className="w-8 h-px bg-secondary" /> 02_CORE_SYSTEM
          </h2>
          <h3 className="text-5xl font-headline tracking-tighter mb-8">Architecting intelligence from the heart of Pune.</h3>
          <div className="space-y-6 text-lg text-white/80 leading-relaxed font-body">
            <p>I specialize in high-concurrency systems and deep learning deployment. My work focuses on making complex AI models usable in real-time production environments, prioritizing low-latency inference and scalable infrastructure.</p>
            <p>Currently optimizing distributed training pipelines and fine-tuning LLMs for domain-specific automation at scale.</p>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="w-full md:w-1/3 space-y-12"
        >
          <div>
            <h4 className="font-label text-primary text-xs uppercase tracking-widest mb-4">Core_Metrics</h4>
            <div className="space-y-4 font-label text-xs">
              {[
                { label: 'LOCATION', value: 'PUNE_IND // 18.5204° N' },
                { label: 'EXPERIENCE', value: '03_YEARS_PRO' },
                { label: 'LAST_UPDATE', value: '2024.11.21' },
              ].map((metric) => (
                <div key={metric.label} className="flex justify-between items-end border-b border-outline/10 pb-2">
                  <span className="text-white/40">{metric.label}</span>
                  <span className="text-white">{metric.value}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-surface p-6 border-l-2 border-primary">
            <Lightbulb className="w-6 h-6 text-primary mb-4" />
            <p className="font-label text-xs italic text-white/70 leading-relaxed">
              "The best AI is the one you don't even notice—it just feels like the world got smarter."
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Deployments = () => {
  const projects = [
    {
      id: '01',
      title: 'NEURAL_SENTINEL',
      desc: 'An autonomous monitoring system for enterprise infrastructure that predicts hardware failure 48 hours in advance using temporal graph networks.',
      tags: ['LLM_ENGINE', 'REAL_TIME'],
      metrics: [
        { label: 'Uptime', value: '99.98%' },
        { label: 'Response', value: '12ms' },
        { label: 'Accuracy', value: '94.2%' },
      ],
      image: 'https://picsum.photos/seed/neural/1200/800',
      color: 'primary'
    },
    {
      id: '02',
      title: 'CHRONOS_FLUX',
      desc: 'Distributed ledger for cross-continental data sync with conflict resolution powered by a custom transformer architecture.',
      tags: ['DISTRIBUTED', 'TRANSFORMER'],
      metrics: [
        { label: 'Nodes', value: '4,200+' },
        { label: 'Thruput', value: '1.2GB/s' },
        { label: 'Latency', value: '42ms' },
      ],
      image: 'https://picsum.photos/seed/flux/1200/800',
      color: 'secondary'
    }
  ];

  return (
    <section id="projects" className="py-32 bg-surface/30">
      <div className="px-8 md:px-24 mb-20">
        <h2 className="font-headline text-6xl tracking-tighter mb-4">DEPLOYMENTS</h2>
        <p className="font-label text-primary tracking-widest text-sm">SELECTIVE_ARCHIVE.DB</p>
      </div>
      
      <div className="space-y-32 px-8 md:px-24">
        {projects.map((project, idx) => (
          <motion.div 
            key={project.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={cn(
              "grid grid-cols-1 md:grid-cols-2 gap-12 group cursor-pointer",
              idx % 2 !== 0 && "md:flex-row-reverse"
            )}
          >
            <div className={cn(
              "relative overflow-hidden aspect-video bg-surface rounded-lg group-hover:bg-outline/20 transition-colors duration-500",
              idx % 2 !== 0 && "md:order-2"
            )}>
              <img 
                src={project.image} 
                alt={project.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover opacity-60 mix-blend-luminosity group-hover:opacity-100 group-hover:mix-blend-normal transition-all duration-700"
              />
              <div className="absolute bottom-4 left-4 flex gap-2">
                {project.tags.map(tag => (
                  <span key={tag} className={cn(
                    "backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-label",
                    project.color === 'primary' ? "bg-primary/20 text-primary" : "bg-secondary/20 text-secondary"
                  )}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            
            <div className={cn(
              "flex flex-col justify-center",
              idx % 2 !== 0 && "md:order-1 md:text-right"
            )}>
              <span className={cn("font-label text-xs mb-2", project.color === 'primary' ? "text-primary" : "text-secondary")}>
                PROJECT_{project.id}
              </span>
              <h3 className={cn(
                "text-4xl font-headline tracking-tighter mb-6 transition-colors",
                project.color === 'primary' ? "group-hover:text-primary" : "group-hover:text-secondary"
              )}>
                {project.title}
              </h3>
              <p className={cn("text-white/60 text-lg mb-8 max-w-md", idx % 2 !== 0 && "ml-auto")}>
                {project.desc}
              </p>
              <div className={cn("grid grid-cols-3 gap-8", idx % 2 !== 0 && "justify-items-end")}>
                {project.metrics.map(metric => (
                  <div key={metric.label}>
                    <p className="font-label text-[10px] text-white/40 uppercase mb-1">{metric.label}</p>
                    <p className={cn("font-label text-xl", project.color === 'primary' ? "text-primary" : "text-secondary")}>
                      {metric.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const Skills = () => {
  const skills = [
    {
      category: 'Languages',
      items: [
        { name: 'GO', val: '98%' },
        { name: 'PYTHON', val: '95%' },
        { name: 'RUST', val: '82%' },
        { name: 'TS/JS', val: '90%' },
      ],
      color: 'primary'
    },
    {
      category: 'Frameworks',
      items: [
        { name: 'PYTORCH', val: '92%' },
        { name: 'REACT', val: '88%' },
        { name: 'TENSORFLOW', val: '85%' },
        { name: 'FASTAPI', val: '94%' },
      ],
      color: 'secondary'
    },
    {
      category: 'Infra',
      items: [
        { name: 'KUBERNETES', val: '89%' },
        { name: 'DOCKER', val: '96%' },
        { name: 'AWS', val: '91%' },
        { name: 'TERRAFORM', val: '84%' },
      ],
      color: 'primary'
    },
    {
      category: 'Tools',
      items: [
        { name: 'NEOVIM', val: 'MASTER' },
        { name: 'GIT/OSS', val: '99%' },
        { name: 'POSTGRES', val: '94%' },
        { name: 'REDIS', val: '90%' },
      ],
      color: 'secondary'
    }
  ];

  return (
    <section id="system" className="py-32 px-8 md:px-24">
      <h2 className="font-label text-primary text-xs tracking-[0.4em] uppercase text-center mb-16">System_Capabilities</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        {skills.map((skill) => (
          <motion.div 
            key={skill.category}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className={cn(
              "p-8 border border-outline/10 transition-all group",
              skill.color === 'primary' ? "hover:border-primary/40" : "hover:border-secondary/40"
            )}
          >
            <h3 className="font-headline text-xs tracking-widest text-white/40 mb-8 uppercase">{skill.category}</h3>
            <ul className="space-y-4 font-label text-sm">
              {skill.items.map((item) => (
                <li 
                  key={item.name} 
                  className={cn(
                    "flex items-center justify-between transition-colors",
                    skill.color === 'primary' ? "group-hover:text-primary" : "group-hover:text-secondary"
                  )}
                >
                  <span>{item.name}</span>
                  <span className="text-[10px] opacity-40">{item.val}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="access" className="py-32 px-8 md:px-24 bg-surface/20 flex flex-col items-center">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-2xl w-full text-center"
      >
        <h2 className="text-6xl font-headline tracking-tighter mb-8">INITIATE_COMMS</h2>
        <p className="text-white/60 mb-12 text-lg">Send an encrypted transmission or find me in the noise.</p>
        
        <form className="space-y-8 text-left">
          <div className="space-y-2">
            <label className="font-label text-[10px] text-primary uppercase tracking-[0.2em]">_sender_identity</label>
            <input 
              type="text" 
              className="w-full bg-transparent border-0 border-b border-outline focus:border-primary focus:ring-0 font-label py-4 text-white placeholder:text-white/20"
              placeholder="Name / Alias"
            />
          </div>
          <div className="space-y-2">
            <label className="font-label text-[10px] text-primary uppercase tracking-[0.2em]">_return_protocol</label>
            <input 
              type="email" 
              className="w-full bg-transparent border-0 border-b border-outline focus:border-primary focus:ring-0 font-label py-4 text-white placeholder:text-white/20"
              placeholder="Email"
            />
          </div>
          <div className="space-y-2">
            <label className="font-label text-[10px] text-primary uppercase tracking-[0.2em]">_message_payload</label>
            <textarea 
              className="w-full bg-transparent border-0 border-b border-outline focus:border-primary focus:ring-0 font-label py-4 text-white placeholder:text-white/20 resize-none"
              placeholder="Brief me on your inquiry..."
              rows={4}
            />
          </div>
          <button 
            type="submit"
            className="w-full py-6 bg-primary text-background font-headline tracking-widest text-sm uppercase hover:bg-white hover:shadow-[0_0_20px_rgba(126,255,178,0.4)] transition-all"
          >
            SEND_TRANSMISSION
          </button>
        </form>
      </motion.div>
    </section>
  );
};

const AIChat = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'model', text: string }[]>([
    { role: 'model', text: 'Greetings. I am the Sentinel Interface for TANMAY. I am currently monitoring the neural link. How can I assist your inquiry?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async (messageOverride?: string) => {
    const messageToSend = messageOverride || input;
    if (!messageToSend.trim() || isLoading) return;

    const userMsg = messageToSend;
    if (!messageOverride) setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    try {
      const genAI = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });
      const model = genAI.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: [...messages, { role: 'user', text: userMsg }].map(m => ({
          role: m.role,
          parts: [{ text: m.text }]
        })),
        config: {
          systemInstruction: "You are the Sentinel Interface for TANMAY, a Pune-based AI Engineer. You are technical, concise, and futuristic. You help visitors understand TANMAY's skills in Go, Python, Rust, PyTorch, and Kubernetes. You are currently in 'Sentinel Protocol' mode. Keep responses brief and formatted with a terminal aesthetic."
        }
      });

      const response = await model;
      setMessages(prev => [...prev, { role: 'model', text: response.text || 'Transmission failed.' }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'model', text: 'ERROR: Neural link interrupted.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const handleSentinelQuery = (e: any) => {
      setIsOpen(true);
      handleSend(e.detail);
    };
    window.addEventListener('sentinel-query', handleSentinelQuery);
    return () => window.removeEventListener('sentinel-query', handleSentinelQuery);
  }, [messages, isLoading]); // Re-bind when messages or loading state changes to ensure handleSend has fresh context

  return (
    <div className="fixed bottom-6 right-6 z-[60] flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="w-[320px] md:w-[420px] h-[560px] bg-background/95 backdrop-blur-2xl border border-primary/20 rounded-lg overflow-hidden flex flex-col mb-4 shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
          >
            <div className="p-4 border-b border-primary/10 flex justify-between items-center bg-primary/5">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span className="font-label text-[10px] text-primary tracking-widest uppercase">System Core v2.0.4</span>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-white/40 hover:text-white transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>
            
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 font-label text-xs space-y-6 scroll-smooth">
              {messages.map((msg, i) => (
                <div key={i} className="flex flex-col gap-2">
                  <span className={cn("opacity-50", msg.role === 'model' ? "text-primary" : "text-secondary")}>
                    [{msg.role === 'model' ? 'SYSTEM_READY' : 'USER_INPUT'}]
                  </span>
                  <div className={cn("leading-relaxed", msg.role === 'model' ? "text-primary" : "text-white")}>
                    <ReactMarkdown>{msg.text}</ReactMarkdown>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex items-center gap-2 text-primary/50 animate-pulse">
                  <span className="font-label text-[10px]">[DECODING...]</span>
                </div>
              )}
            </div>

            <div className="p-4 border-t border-primary/10">
              <div className="flex items-center gap-3 bg-surface p-3 rounded border border-outline/10">
                <span className="text-primary">&gt;</span>
                <input 
                  type="text" 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  className="bg-transparent border-none focus:ring-0 w-full text-xs text-primary font-label placeholder:text-primary/20"
                  placeholder="Enter transmission..."
                />
                <button onClick={() => handleSend()} disabled={isLoading}>
                  <Send className={cn("w-4 h-4", isLoading ? "text-primary/20" : "text-primary")} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-3 bg-surface p-4 rounded-full border border-primary/20 hover:border-primary transition-all group shadow-xl"
      >
        <span className="font-label text-[10px] text-primary tracking-widest px-2 group-hover:text-white transition-colors">
          [ &gt; _ ask me anything ]
        </span>
        <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-background group-hover:scale-110 transition-transform">
          <Terminal className="w-5 h-5" />
        </div>
      </button>
    </div>
  );
};

export default function App() {
  return (
    <div className="relative">
      <div className="noise-texture" />
      <CustomCursor />
      <Navbar />
      <SideNav />
      
      <main className="relative z-10">
        <Hero />
        <About />
        <Deployments />
        <Skills />
        <Contact />
      </main>

      <Footer />
      <AIChat />
    </div>
  );
}

const Footer = () => {
  return (
    <footer className="w-full py-12 border-t border-outline/10 bg-background flex flex-col items-center gap-4">
      <div className="text-sm font-bold text-white tracking-tighter">TANMAY.AI</div>
      <div className="flex gap-8">
        {[
          { icon: Github, label: 'SOURCE_CODE' },
          { icon: Linkedin, label: 'NETWORK' },
          { icon: Mail, label: 'ENCRYPTED_COMMS' }
        ].map((item) => (
          <a 
            key={item.label}
            href="#" 
            className="font-label text-[10px] text-outline hover:text-secondary transition-colors tracking-widest uppercase flex items-center gap-2"
          >
            <item.icon className="w-3 h-3" />
            {item.label}
          </a>
        ))}
      </div>
      <p className="font-label text-[10px] text-outline uppercase tracking-widest mt-4">© 2024 THE_SENTINEL_PROTOCOL</p>
    </footer>
  );
}
