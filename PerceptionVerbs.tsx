import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Eye, 
  Ear, 
  BookOpen, 
  Gamepad2, 
  ChevronRight, 
  Volume2, 
  CheckCircle2, 
  XCircle,
  Brain,
  Info,
  Scale
} from 'lucide-react';

// --- Data & Theory ---

const CONJUGATIONS = {
  ver: {
    title: "Ver (Տեսնել)",
    desc: "Ֆիզիկական ունակություն տեսնելու համար, առանց հատուկ ուշադրության:",
    present: ["veo", "ves", "ve", "vemos", "veis", "ven"]
  },
  mirar: {
    title: "Mirar (Նայել)",
    desc: "Ուշադիր նայել ինչ-որ բանի, դիտավորյալ գործողություն:",
    present: ["miro", "miras", "mira", "miramos", "miráis", "miran"]
  },
  oir: {
    title: "Oír (Լսել - ֆիզիկապես)",
    desc: "Ձայներ ընկալել ականջով, առանց նպատակադրված լինելու:",
    present: ["oigo", "oyes", "oye", "oímos", "oís", "oyen"]
  },
  escuchar: {
    title: "Escuchar (Լսել - ուշադիր)",
    desc: "Ուշադրություն դարձնել լսածին, կենտրոնանալ ձայնի վրա:",
    present: ["escucho", "escuchas", "escucha", "escuchamos", "escucháis", "escuchan"]
  }
};

const EXERCISES = [
  // Ver vs Mirar (10 total)
  { q: "Yo ___ la televisión todas las noches.", a: "veo", options: ["veo", "miro"], hint: "Watching as a passive activity (common usage) or focus on content." },
  { q: "¡___ ese pájaro tan bonito!", a: "mira", options: ["ve", "mira"], hint: "Directing attention." },
  { q: "No puedo ___ nada sin mis gafas.", a: "ver", options: ["ver", "mirar"], hint: "Physical ability." },
  { q: "Ella se ___ en el espejo.", a: "mira", options: ["ve", "mira"], hint: "Intentional action." },
  { q: "¿Has ___ mi móvil?", a: "visto", options: ["visto", "mirado"], hint: "Spotting/Finding." },
  { q: "Estamos ___ una película en el cine.", a: "viendo", options: ["viendo", "mirando"], hint: "Watching content." },
  { q: "Los turistas ___ el mapa.", a: "miran", options: ["ven", "miran"], hint: "Studying/Examining." },
  { q: "Ayer ___ a tu hermano en el parque.", a: "vi", options: ["vi", "miré"], hint: "Spotted accidentally." },
  { q: "Por favor, ___ fotos antiguas conmigo.", a: "mira", options: ["ve", "mira"], hint: "Deliberate look." },
  { q: "Él ___ por la ventana para ver si llueve.", a: "mira", options: ["ve", "mira"], hint: "Intentional action." },
  
  // Oír vs Escuchar (10 total)
  { q: "¿Puedes ___ ese ruido extraño?", a: "oír", options: ["oír", "escuchar"], hint: "Unintentional perception." },
  { q: "Me gusta ___ música clásica.", a: "escuchar", options: ["oír", "escuchar"], hint: "Active enjoyment/attention." },
  { q: "Te ___ pero no te entiendo.", a: "oigo", options: ["oigo", "escucho"], hint: "Sound reaches ears but no meaning." },
  { q: "¡___ lo que te estoy diciendo!", a: "Escucha", options: ["Oye", "Escucha"], hint: "Command to pay attention." },
  { q: "No te ___ bien, hay mucha interferencia.", a: "oigo", options: ["oigo", "escucho"], hint: "Communication quality/Physicality." },
  { q: "Los niños ___ el cuento con atención.", a: "escuchan", options: ["oyen", "escuchan"], hint: "Focused activity." },
  { q: "De repente ___ un grito en la calle.", a: "oí", options: ["oí", "escuché"], hint: "Sudden, unplanned sound." },
  { q: "___ el podcast mientras cocino.", a: "Escucho", options: ["Oigo", "Escucho"], hint: "Intentional activity." },
  { q: "Si ___ atentamente, sabrás la respuesta.", a: "escuchas", options: ["oyes", "escuchas"], hint: "Paying attention." },
  { q: "Ella no ___ nada por el resfriado.", a: "oye", options: ["oye", "escucha"], hint: "Physical hearing loss temporarily." }
];

// --- Components ---

const Header = () => (
  <nav className="border-b border-white/5 bg-black/60 backdrop-blur-2xl sticky top-0 z-50 px-6 py-4">
    <div className="max-w-6xl mx-auto flex justify-between items-center">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-lg shadow-lg">
          <Eye size={20} className="text-white" />
        </div>
        <h1 className="text-xl font-black tracking-tighter uppercase italic">Percepción<span className="text-indigo-500">Hub</span></h1>
      </div>
    </div>
  </nav>
);

const speak = (text: string) => {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'es-ES';
    utterance.rate = 0.9;
    window.speechSynthesis.speak(utterance);
  }
};

export default function PerceptionGame() {
  const [view, setView] = useState<'theory' | 'game' | 'result'>('theory');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<'none' | 'correct' | 'wrong'>('none');

  const handleAnswer = (answer: string) => {
    if (feedback !== 'none') return;
    const isCorrect = answer.toLowerCase() === EXERCISES[currentIdx].a.toLowerCase();
    
    if (isCorrect) {
      setFeedback('correct');
      setScore(s => s + 1);
      speak(EXERCISES[currentIdx].q.replace('___', answer));
    } else {
      setFeedback('wrong');
    }

    setTimeout(() => {
      setFeedback('none');
      if (currentIdx < EXERCISES.length - 1) {
        setCurrentIdx(prev => prev + 1);
      } else {
        setView('result');
      }
    }, 1500);
  };

  const resetGame = () => {
    setCurrentIdx(0);
    setScore(0);
    setView('game');
  };

  return (
    <div className="min-h-screen bg-[#050508] text-stone-100 font-sans overflow-x-hidden">
      <Header />

      <main className="max-w-5xl mx-auto p-6 flex flex-col gap-8 py-12">
        
        <div className="flex bg-stone-900/50 p-1 rounded-2xl w-fit mx-auto border border-white/5">
          <button 
            onClick={() => setView('theory')}
            className={`px-8 py-3 rounded-xl flex items-center gap-2 text-xs font-black uppercase tracking-widest transition-all ${view === 'theory' ? 'bg-indigo-600 text-white shadow-xl' : 'text-stone-500 hover:text-white'}`}
          >
            <BookOpen size={16} /> Theory
          </button>
          <button 
            onClick={() => setView('game')}
            className={`px-8 py-3 rounded-xl flex items-center gap-2 text-xs font-black uppercase tracking-widest transition-all ${view === 'game' || view === 'result' ? 'bg-indigo-600 text-white shadow-xl' : 'text-stone-500 hover:text-white'}`}
          >
            <Gamepad2 size={16} /> Play Game
          </button>
        </div>

        <AnimatePresence mode="wait">
          {view === 'theory' && (
            <motion.div 
              key="theory"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {Object.entries(CONJUGATIONS).map(([key, data]) => (
                <div key={key} className="bg-stone-900/40 border border-white/5 p-8 rounded-[40px] space-y-6 hover:border-indigo-500/30 transition-all">
                  <div className="flex justify-between items-start">
                    <div className="space-y-1">
                      <h3 className="text-3xl font-black italic uppercase tracking-tight text-white">{data.title}</h3>
                      <p className="text-stone-500 text-xs font-bold leading-relaxed">{data.desc}</p>
                    </div>
                    <div className="p-3 bg-white/5 rounded-2xl">
                      {key === 'ver' || key === 'mirar' ? <Eye size={24} className="text-blue-400" /> : <Ear size={24} className="text-indigo-400" />}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-4 border-t border-white/5">
                    {data.present.map((val, i) => (
                      <div key={i} className="flex items-center justify-between bg-black/30 px-4 py-3 rounded-xl">
                        <span className="text-[10px] font-black text-stone-600 uppercase">
                          {["Yo", "Tú", "El/Ella", "Nos.", "Vos.", "Ellos"][i]}
                        </span>
                        <span className="font-bold italic text-indigo-400">{val}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </motion.div>
          )}

          {view === 'game' && (
            <motion.div 
              key="game"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              className="max-w-2xl mx-auto w-full space-y-10 py-12"
            >
              <div className="text-center space-y-6">
                 <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-[10px] font-black uppercase tracking-widest text-indigo-500">
                    Question {currentIdx + 1} / {EXERCISES.length}
                 </div>
                 <h2 className="text-4xl md:text-5xl font-black italic tracking-tighter leading-tight text-white">
                   {EXERCISES[currentIdx].q.split('___')[0]}
                   <span className="text-indigo-500 border-b-4 border-dashed border-stone-800 mx-3 px-2">
                     {feedback === 'correct' ? EXERCISES[currentIdx].a : feedback === 'wrong' ? '???' : '...'}
                   </span>
                   {EXERCISES[currentIdx].q.split('___')[1]}
                 </h2>
                 <p className="text-stone-500 italic text-sm"><Info size={14} className="inline mr-1" /> {EXERCISES[currentIdx].hint}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {EXERCISES[currentIdx].options.map((opt) => (
                  <motion.button
                    key={opt}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleAnswer(opt)}
                    className={`py-8 rounded-[35px] border-4 font-black text-2xl uppercase italic transition-all ${
                      feedback === 'correct' && opt.toLowerCase() === EXERCISES[currentIdx].a.toLowerCase()
                        ? 'bg-emerald-600 border-white text-white shadow-2xl'
                        : feedback === 'wrong' && opt.toLowerCase() !== EXERCISES[currentIdx].a.toLowerCase()
                        ? 'bg-red-600 border-white text-white opacity-50'
                        : 'bg-stone-900 border-white/5 hover:border-indigo-500/40 text-stone-300'
                    }`}
                  >
                    {opt}
                  </motion.button>
                ))}
              </div>

              <div className="w-full h-1 bg-stone-900 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${((currentIdx + 1) / EXERCISES.length) * 100}%` }}
                  className="h-full bg-indigo-500 shadow-[0_0_15px_rgba(99,102,241,0.5)]"
                />
              </div>
            </motion.div>
          )}

          {view === 'result' && (
            <motion.div 
              key="result"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center space-y-8 py-20"
            >
              <div className="relative inline-block">
                <Brain size={120} className="text-indigo-600 opacity-20" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <h3 className="text-7xl font-black italic text-white leading-none">{score}</h3>
                </div>
              </div>
              <div className="space-y-4">
                <h3 className="text-4xl font-black italic uppercase tracking-tighter">Entrenamiento Completado!</h3>
                <p className="text-stone-500 font-bold uppercase tracking-widest text-xs">Դուք անցաք բոլոր 20 վարժությունները</p>
              </div>
              <button 
                onClick={resetGame}
                className="px-12 py-5 bg-indigo-600 rounded-full font-black uppercase tracking-widest text-sm hover:bg-indigo-500 shadow-2xl shadow-indigo-500/20 transition-all flex items-center gap-3 mx-auto"
              >
                <RotateCcw size={18} /> Play Again
              </button>
            </motion.div>
          )}
        </AnimatePresence>

      </main>

      <footer className="fixed bottom-0 left-0 w-full p-4 pointer-events-none opacity-20">
        <p className="text-[10px] font-black uppercase tracking-[1em] text-center">Visual & Audio Research Lab</p>
      </footer>
    </div>
  );
}

function RotateCcw(props: any) {
  return (
    <svg 
      {...props} 
      xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" 
    >
      <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
      <path d="M3 3v5h5" />
    </svg>
  );
}
