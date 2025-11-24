import React, { useState, useEffect, useRef } from 'react';
import { Tab, Lesson, LessonType, Product, ChatMessage, UserStats } from './types';
import { INITIAL_LESSONS, MOCK_PRODUCTS, DAILY_VERSE } from './constants';
import { sendMessageToGemini, generateDailyTruth } from './services/geminiService';
import { Icon } from './components/Icon';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

// --- Sub-Components ---

const ProgressBar = ({ current, total }: { current: number; total: number }) => (
  <div className="w-full bg-slate-800 rounded-full h-2.5 mb-4">
    <div 
      className="bg-biblical-gold h-2.5 rounded-full transition-all duration-500 ease-out" 
      style={{ width: `${(current / total) * 100}%`, backgroundColor: '#D4AF37' }}
    ></div>
  </div>
);

const BottomNav = ({ activeTab, setTab }: { activeTab: Tab, setTab: (t: Tab) => void }) => (
  <nav className="fixed bottom-0 left-0 w-full bg-slate-900 border-t border-slate-800 px-6 py-3 flex justify-between items-center z-50 md:hidden">
    <button onClick={() => setTab(Tab.HOME)} className={`${activeTab === Tab.HOME ? 'text-amber-500' : 'text-slate-400'}`}>
      <Icon name="shield" size={24} />
    </button>
    <button onClick={() => setTab(Tab.LEARN)} className={`${activeTab === Tab.LEARN ? 'text-amber-500' : 'text-slate-400'}`}>
      <Icon name="book" size={24} />
    </button>
    <button onClick={() => setTab(Tab.MENTOR)} className={`bg-amber-600 p-3 rounded-full -mt-8 shadow-lg border-4 border-slate-950 ${activeTab === Tab.MENTOR ? 'text-white' : 'text-slate-200'}`}>
      <Icon name="chat" size={28} />
    </button>
    <button onClick={() => setTab(Tab.RESOURCES)} className={`${activeTab === Tab.RESOURCES ? 'text-amber-500' : 'text-slate-400'}`}>
      <Icon name="users" size={24} />
    </button>
    <button onClick={() => setTab(Tab.PROFILE)} className={`${activeTab === Tab.PROFILE ? 'text-amber-500' : 'text-slate-400'}`}>
      <Icon name="user" size={24} />
    </button>
  </nav>
);

const Sidebar = ({ activeTab, setTab, stats }: { activeTab: Tab, setTab: (t: Tab) => void, stats: UserStats }) => (
  <aside className="hidden md:flex flex-col w-64 h-screen bg-slate-900 border-r border-slate-800 fixed left-0 top-0 p-6">
    <h1 className="text-2xl font-serif font-bold text-amber-500 mb-8 tracking-tight">THE TRUTH</h1>
    
    <div className="space-y-4 flex-1">
      <button onClick={() => setTab(Tab.HOME)} className={`flex items-center space-x-3 w-full p-3 rounded-lg transition-colors ${activeTab === Tab.HOME ? 'bg-slate-800 text-amber-500' : 'text-slate-400 hover:bg-slate-800/50'}`}>
        <Icon name="shield" size={20} />
        <span className="font-medium">Dashboard</span>
      </button>
      <button onClick={() => setTab(Tab.LEARN)} className={`flex items-center space-x-3 w-full p-3 rounded-lg transition-colors ${activeTab === Tab.LEARN ? 'bg-slate-800 text-amber-500' : 'text-slate-400 hover:bg-slate-800/50'}`}>
        <Icon name="book" size={20} />
        <span className="font-medium">The Path</span>
      </button>
      <button onClick={() => setTab(Tab.MENTOR)} className={`flex items-center space-x-3 w-full p-3 rounded-lg transition-colors ${activeTab === Tab.MENTOR ? 'bg-slate-800 text-amber-500' : 'text-slate-400 hover:bg-slate-800/50'}`}>
        <Icon name="chat" size={20} />
        <span className="font-medium">Mentor AI</span>
      </button>
      <button onClick={() => setTab(Tab.RESOURCES)} className={`flex items-center space-x-3 w-full p-3 rounded-lg transition-colors ${activeTab === Tab.RESOURCES ? 'bg-slate-800 text-amber-500' : 'text-slate-400 hover:bg-slate-800/50'}`}>
        <Icon name="users" size={20} />
        <span className="font-medium">Resources</span>
      </button>
       <button onClick={() => setTab(Tab.PROFILE)} className={`flex items-center space-x-3 w-full p-3 rounded-lg transition-colors ${activeTab === Tab.PROFILE ? 'bg-slate-800 text-amber-500' : 'text-slate-400 hover:bg-slate-800/50'}`}>
        <Icon name="user" size={20} />
        <span className="font-medium">Profile</span>
      </button>
    </div>

    <div className="border-t border-slate-800 pt-6">
        <div className="flex items-center justify-between mb-2">
            <span className="text-slate-400 text-sm">Level {stats.level}</span>
            <span className="text-amber-500 font-bold">{stats.xp} XP</span>
        </div>
        <ProgressBar current={stats.xp % 100} total={100} />
        <div className="flex items-center space-x-2 text-slate-400 text-sm">
             <Icon name="flame" size={16} className={stats.streak > 0 ? "text-orange-500" : ""} />
             <span>{stats.streak} Day Streak</span>
        </div>
    </div>
  </aside>
);

// --- Main Views ---

const HomeView = ({ onStartLesson }: { onStartLesson: () => void }) => {
    const [dailyTruth, setDailyTruth] = useState<{topic: string, content: string} | null>(null);

    useEffect(() => {
        generateDailyTruth().then(setDailyTruth);
    }, []);

    return (
        <div className="space-y-8 animate-fade-in pb-20 md:pb-0">
            <header className="mb-8">
                <h2 className="text-3xl font-serif font-bold text-white mb-2">Welcome back, Warrior.</h2>
                <p className="text-slate-400">Stand firm in the faith today.</p>
            </header>

            {/* Daily Verse Card */}
            <div className="bg-gradient-to-br from-amber-600 to-amber-800 rounded-2xl p-6 shadow-xl text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 -mt-4 -mr-4 opacity-10">
                    <Icon name="book" size={120} />
                </div>
                <span className="uppercase tracking-widest text-xs font-bold text-amber-200 mb-2 block">Verse of the Day</span>
                <h3 className="text-xl md:text-2xl font-serif font-bold mb-4">"{DAILY_VERSE.text}"</h3>
                <p className="font-medium text-amber-100">— {DAILY_VERSE.reference}</p>
            </div>

            {/* Quick Action */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex items-center justify-between">
                <div>
                    <h3 className="text-lg font-bold text-white mb-1">Continue The Path</h3>
                    <p className="text-slate-400 text-sm">Next: Foundation of Truth</p>
                </div>
                <button 
                    onClick={onStartLesson}
                    className="bg-white text-slate-900 hover:bg-amber-500 hover:text-white transition px-6 py-3 rounded-full font-bold shadow-lg flex items-center gap-2"
                >
                    Start <Icon name="chevron" size={18} />
                </button>
            </div>

            {/* Daily Man Truth (AI Generated) */}
             <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
                <div className="flex items-center gap-2 mb-4">
                    <Icon name="flame" className="text-orange-500" />
                    <h3 className="text-lg font-bold text-white">Daily Truth</h3>
                </div>
                {dailyTruth ? (
                    <div>
                        <h4 className="text-amber-500 font-bold mb-2 uppercase text-sm tracking-wider">{dailyTruth.topic}</h4>
                        <p className="text-slate-300 italic leading-relaxed">"{dailyTruth.content}"</p>
                    </div>
                ) : (
                    <div className="animate-pulse h-16 bg-slate-800 rounded"></div>
                )}
            </div>
        </div>
    );
};

const LearnView = ({ lessons, onOpenLesson }: { lessons: Lesson[], onOpenLesson: (id: string) => void }) => {
    return (
        <div className="pb-20 md:pb-0 flex flex-col items-center">
            <header className="mb-12 text-center">
                <h2 className="text-2xl font-serif font-bold text-white mb-2">The Path</h2>
                <p className="text-slate-400 text-sm">A structured journey of biblical masculinity.</p>
            </header>

            <div className="space-y-8 w-full max-w-md relative">
                {/* Vertical Line */}
                <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-slate-800 -ml-0.5 z-0" />

                {lessons.map((lesson, index) => {
                    const isLocked = lesson.locked;
                    const isCompleted = lesson.completed;
                    
                    return (
                        <div key={lesson.id} className="relative z-10 flex flex-col items-center">
                            <button
                                disabled={isLocked}
                                onClick={() => onOpenLesson(lesson.id)}
                                className={`
                                    w-20 h-20 rounded-full flex items-center justify-center border-4 shadow-xl transition-all transform hover:scale-105
                                    ${isCompleted 
                                        ? 'bg-amber-500 border-amber-600 text-white' 
                                        : isLocked 
                                            ? 'bg-slate-800 border-slate-700 text-slate-600' 
                                            : 'bg-white border-amber-500 text-amber-600'
                                    }
                                `}
                            >
                                {isCompleted ? <Icon name="check" size={32} /> : isLocked ? <Icon name="lock" size={28} /> : <Icon name="book" size={32} />}
                            </button>
                            
                            <div className="mt-3 text-center bg-slate-900/90 px-3 py-1 rounded-lg backdrop-blur-sm border border-slate-800">
                                <h3 className={`font-bold text-sm ${isLocked ? 'text-slate-500' : 'text-slate-200'}`}>{lesson.title}</h3>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

const ResourcesView = ({ products }: { products: Product[] }) => (
    <div className="pb-20 md:pb-0">
         <header className="mb-8">
            <h2 className="text-2xl font-serif font-bold text-white mb-2">Armory & Library</h2>
            <p className="text-slate-400">Tools to equip you for the fight.</p>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map(product => (
                <div key={product.id} className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden hover:border-amber-500/50 transition-colors group">
                    <div className={`h-32 ${product.imageColor} flex items-center justify-center`}>
                        {product.type === 'BOOK' && <Icon name="book" size={48} className="text-white/20 group-hover:text-white/40 transition" />}
                        {product.type === 'COURSE' && <Icon name="users" size={48} className="text-white/20 group-hover:text-white/40 transition" />}
                        {product.type === 'MERCH' && <Icon name="shield" size={48} className="text-white/20 group-hover:text-white/40 transition" />}
                    </div>
                    <div className="p-5">
                        <div className="flex justify-between items-start mb-2">
                            <span className="text-xs font-bold text-amber-500 border border-amber-500/20 bg-amber-500/10 px-2 py-0.5 rounded">{product.type}</span>
                            <span className="text-slate-100 font-bold">{product.price}</span>
                        </div>
                        <h3 className="font-bold text-lg text-white mb-2">{product.title}</h3>
                        <p className="text-slate-400 text-sm mb-4">{product.description}</p>
                        <button className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg font-medium transition text-sm">
                            View Details
                        </button>
                    </div>
                </div>
            ))}
        </div>
    </div>
);

const ChatView = () => {
    const [messages, setMessages] = useState<ChatMessage[]>([
        { id: '1', role: 'model', text: "Peace be with you. I am the Steward. What burden or question is on your mind today?" }
    ]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const bottomRef = useRef<HTMLDivElement>(null);

    const handleSend = async () => {
        if (!input.trim() || loading) return;
        
        const userMsg: ChatMessage = { id: Date.now().toString(), role: 'user', text: input };
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setLoading(true);

        const apiHistory = messages.map(m => ({ role: m.role, parts: [{ text: m.text }] }));
        apiHistory.push({ role: 'user', parts: [{ text: userMsg.text }] });

        const responseText = await sendMessageToGemini(apiHistory, userMsg.text);
        
        const botMsg: ChatMessage = { id: (Date.now() + 1).toString(), role: 'model', text: responseText };
        setMessages(prev => [...prev, botMsg]);
        setLoading(false);
    };

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    return (
        <div className="flex flex-col h-[calc(100vh-140px)] md:h-[calc(100vh-100px)]">
            <header className="mb-4">
                 <h2 className="text-2xl font-serif font-bold text-white">The Mentor</h2>
                 <p className="text-slate-400 text-sm">Biblical wisdom for modern problems.</p>
            </header>

            <div className="flex-1 bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden flex flex-col">
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {messages.map(msg => (
                        <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                                msg.role === 'user' 
                                ? 'bg-amber-600 text-white rounded-br-none' 
                                : 'bg-slate-800 text-slate-200 rounded-bl-none'
                            }`}>
                                {msg.text}
                            </div>
                        </div>
                    ))}
                    {loading && (
                        <div className="flex justify-start">
                             <div className="bg-slate-800 text-slate-400 rounded-2xl rounded-bl-none px-4 py-3 text-xs italic">
                                Consulting Scripture...
                            </div>
                        </div>
                    )}
                    <div ref={bottomRef} />
                </div>
                <div className="p-4 border-t border-slate-800 bg-slate-900 flex gap-2">
                    <input 
                        type="text" 
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                        placeholder="Ask about scripture, leadership, or struggle..."
                        className="flex-1 bg-slate-950 border border-slate-700 rounded-full px-4 py-2 text-white focus:outline-none focus:border-amber-500"
                    />
                    <button onClick={handleSend} disabled={loading} className="bg-amber-500 p-2 rounded-full text-white hover:bg-amber-600 transition disabled:opacity-50">
                        <Icon name="send" size={20} />
                    </button>
                </div>
            </div>
        </div>
    );
};

const ProfileView = ({ stats }: { stats: UserStats }) => {
    // Mock data for the chart
    const data = [
      { name: 'Mon', xp: 20 },
      { name: 'Tue', xp: 45 },
      { name: 'Wed', xp: 30 },
      { name: 'Thu', xp: 70 },
      { name: 'Fri', xp: 50 },
      { name: 'Sat', xp: 90 },
      { name: 'Sun', xp: stats.xp > 100 ? 100 : stats.xp },
    ];

    return (
         <div className="pb-20 md:pb-0 space-y-6">
            <header className="mb-8 flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-slate-800 border-2 border-amber-500 flex items-center justify-center">
                    <Icon name="user" size={32} className="text-slate-400" />
                </div>
                <div>
                    <h2 className="text-2xl font-serif font-bold text-white">John Doe</h2>
                    <p className="text-amber-500 font-medium">Level {stats.level} Disciple</p>
                </div>
            </header>

            <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl text-center">
                    <div className="text-orange-500 flex justify-center mb-1"><Icon name="flame" /></div>
                    <div className="text-2xl font-bold text-white">{stats.streak}</div>
                    <div className="text-xs text-slate-400 uppercase tracking-wider">Day Streak</div>
                </div>
                <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl text-center">
                    <div className="text-amber-500 flex justify-center mb-1"><Icon name="award" /></div>
                    <div className="text-2xl font-bold text-white">{stats.xp}</div>
                    <div className="text-xs text-slate-400 uppercase tracking-wider">Total XP</div>
                </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl">
                <h3 className="font-bold text-white mb-6">Activity This Week</h3>
                <div className="h-48 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={data}>
                            <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                            <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                            <Tooltip 
                                contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px' }}
                                itemStyle={{ color: '#fbbf24' }}
                            />
                            <Line type="monotone" dataKey="xp" stroke="#d97706" strokeWidth={3} dot={{ r: 4, fill: '#fbbf24' }} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </div>
         </div>
    );
};

// --- Lesson Modal Component ---

const LessonModal = ({ lesson, onClose, onComplete }: { lesson: Lesson, onClose: () => void, onComplete: () => void }) => {
    const [stepIndex, setStepIndex] = useState(0);
    const [selectedOption, setSelectedOption] = useState<string | null>(null);
    const [arrangedOrder, setArrangedOrder] = useState<string[]>([]);
    const [status, setStatus] = useState<'IDLE' | 'CORRECT' | 'WRONG'>('IDLE');
    
    const step = lesson.steps[stepIndex];
    const progress = ((stepIndex) / lesson.steps.length) * 100;

    const handleCheck = () => {
        if (step.type === LessonType.READING) {
            nextStep();
            return;
        }

        if (step.type === LessonType.QUIZ) {
            if (selectedOption === step.correctAnswer) {
                setStatus('CORRECT');
            } else {
                setStatus('WRONG');
            }
        } else if (step.type === LessonType.ARRANGE) {
            if (JSON.stringify(arrangedOrder) === JSON.stringify(step.correctOrder)) {
                 setStatus('CORRECT');
            } else {
                setStatus('WRONG');
            }
        }
    };

    const nextStep = () => {
        setStatus('IDLE');
        setSelectedOption(null);
        setArrangedOrder([]);
        if (stepIndex < lesson.steps.length - 1) {
            setStepIndex(prev => prev + 1);
        } else {
            onComplete();
        }
    };

    const handleArrangeClick = (word: string) => {
        if (arrangedOrder.includes(word)) {
            setArrangedOrder(prev => prev.filter(w => w !== word));
        } else {
            setArrangedOrder(prev => [...prev, word]);
        }
    };

    return (
        <div className="fixed inset-0 z-[100] bg-slate-950 flex flex-col">
            {/* Header */}
            <div className="px-6 py-4 flex items-center justify-between border-b border-slate-800">
                <button onClick={onClose}><Icon name="close" className="text-slate-400" /></button>
                <div className="flex-1 mx-4">
                    <ProgressBar current={progress} total={100} />
                </div>
                <div className="text-amber-500 font-bold flex items-center gap-1">
                    <Icon name="flame" size={16} /> 0
                </div>
            </div>

            {/* Content */}
            <div className="flex-1 flex flex-col items-center justify-center p-6 max-w-2xl mx-auto w-full">
                
                {step.type === LessonType.READING && (
                    <div className="text-center animate-fade-in">
                        <h2 className="text-3xl font-serif font-bold text-white mb-6">Read Carefully</h2>
                        <p className="text-xl leading-loose text-slate-300">{step.content}</p>
                    </div>
                )}

                {step.type === LessonType.QUIZ && (
                    <div className="w-full animate-fade-in">
                         <h2 className="text-2xl font-serif font-bold text-white mb-8 text-center">{step.content}</h2>
                         <div className="grid gap-4">
                             {step.options?.map((opt, i) => (
                                 <button 
                                    key={i}
                                    onClick={() => setSelectedOption(opt)}
                                    className={`p-4 rounded-xl border-2 text-lg font-medium transition-all
                                        ${selectedOption === opt 
                                            ? 'border-amber-500 bg-amber-500/10 text-amber-500' 
                                            : 'border-slate-700 bg-slate-900 text-slate-300 hover:bg-slate-800'}
                                    `}
                                 >
                                     {opt}
                                 </button>
                             ))}
                         </div>
                    </div>
                )}

                {step.type === LessonType.ARRANGE && (
                    <div className="w-full animate-fade-in">
                        <h2 className="text-xl text-slate-400 mb-8 text-center">{step.content}</h2>
                        
                        {/* Target Area */}
                        <div className="min-h-[100px] border-b-2 border-slate-700 mb-8 flex flex-wrap gap-2 justify-center p-4">
                            {arrangedOrder.map((word, i) => (
                                <button key={i} onClick={() => handleArrangeClick(word)} className="bg-slate-800 text-white px-3 py-1 rounded-lg">
                                    {word}
                                </button>
                            ))}
                        </div>

                        {/* Source Area */}
                        <div className="flex flex-wrap gap-3 justify-center">
                            {step.options?.map((word, i) => {
                                const isUsed = arrangedOrder.includes(word); // Simple check (assumes unique words for prototype)
                                return (
                                    <button 
                                        key={i}
                                        onClick={() => handleArrangeClick(word)}
                                        disabled={isUsed}
                                        className={`px-4 py-2 rounded-lg font-medium transition-all ${isUsed ? 'bg-slate-900 text-slate-800' : 'bg-white text-slate-900 shadow-lg'}`}
                                    >
                                        {word}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                )}

            </div>

            {/* Footer / Action Area */}
            <div className={`p-6 border-t ${status === 'CORRECT' ? 'bg-green-900/20 border-green-800' : status === 'WRONG' ? 'bg-red-900/20 border-red-800' : 'bg-slate-900 border-slate-800'}`}>
                <div className="max-w-2xl mx-auto flex justify-between items-center">
                    
                    {status === 'CORRECT' && (
                        <div className="flex items-center gap-3 text-green-500">
                             <div className="bg-green-500 text-slate-900 rounded-full p-1"><Icon name="check" size={24} /></div>
                             <div className="font-bold text-xl">Correct!</div>
                        </div>
                    )}
                     {status === 'WRONG' && (
                        <div className="flex flex-col text-red-400">
                             <div className="font-bold text-xl mb-1">Incorrect</div>
                             <div className="text-sm text-red-300">{step.explanation || "Try again."}</div>
                        </div>
                    )}
                    {status === 'IDLE' && <div></div>}

                    <button 
                        onClick={status === 'CORRECT' ? nextStep : status === 'WRONG' ? () => setStatus('IDLE') : handleCheck}
                        className={`px-8 py-3 rounded-xl font-bold text-lg shadow-lg transition-all
                            ${status === 'CORRECT' ? 'bg-green-500 text-white hover:bg-green-400' 
                            : status === 'WRONG' ? 'bg-red-500 text-white hover:bg-red-400'
                            : 'bg-amber-500 text-slate-900 hover:bg-amber-400' }
                        `}
                    >
                        {status === 'CORRECT' ? 'Continue' : status === 'WRONG' ? 'Retry' : 'Check'}
                    </button>
                </div>
            </div>
        </div>
    );
};

// --- App Orchestrator ---

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>(Tab.HOME);
  const [stats, setStats] = useState<UserStats>({ xp: 1250, streak: 12, level: 5, gems: 450 });
  const [lessons, setLessons] = useState<Lesson[]>(INITIAL_LESSONS);
  const [activeLessonId, setActiveLessonId] = useState<string | null>(null);

  const handleCompleteLesson = (id: string) => {
    setLessons(prev => prev.map((l, i, arr) => {
        if (l.id === id) {
            // Unlock next lesson
            if (i + 1 < arr.length) arr[i+1].locked = false;
            return { ...l, completed: true };
        }
        return l;
    }));
    const lesson = lessons.find(l => l.id === id);
    if (lesson && !lesson.completed) {
        setStats(prev => ({ ...prev, xp: prev.xp + lesson.xpReward }));
    }
    setActiveLessonId(null);
  };

  const renderContent = () => {
    switch (activeTab) {
      case Tab.HOME: return <HomeView onStartLesson={() => setActiveTab(Tab.LEARN)} />;
      case Tab.LEARN: return <LearnView lessons={lessons} onOpenLesson={setActiveLessonId} />;
      case Tab.RESOURCES: return <ResourcesView products={MOCK_PRODUCTS} />;
      case Tab.MENTOR: return <ChatView />;
      case Tab.PROFILE: return <ProfileView stats={stats} />;
      default: return <HomeView onStartLesson={() => setActiveTab(Tab.LEARN)} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-amber-500/30">
        
      <Sidebar activeTab={activeTab} setTab={setActiveTab} stats={stats} />
      
      <main className="md:ml-64 p-6 max-w-5xl mx-auto pt-8">
        {renderContent()}
      </main>

      <BottomNav activeTab={activeTab} setTab={setActiveTab} />

      {activeLessonId && (
          <LessonModal 
            lesson={lessons.find(l => l.id === activeLessonId)!} 
            onClose={() => setActiveLessonId(null)}
            onComplete={() => handleCompleteLesson(activeLessonId)}
          />
      )}

    </div>
  );
};

export default App;
