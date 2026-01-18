
import React, { useState, useEffect, useRef } from 'react';
import Layout from './components/Layout';
import CourseCard from './components/CourseCard';
import LessonPlayer from './components/LessonPlayer';
import { MOCK_COURSES, CATEGORY_INFO } from './constants';
import { Course, CourseCategory, UserRole, User as UserType } from './types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { 
  Search, SlidersHorizontal, BookOpen, Trophy, Info, Globe, 
  User, Share2, Save, Edit2, Mail, Phone, CheckCircle, 
  LogOut, Camera, ArrowRight, UserPlus, LogIn, AlertCircle, Database, Zap, Accessibility, Terminal, Sparkles
} from 'lucide-react';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<UserType | null>(null);
  const [isRegistering, setIsRegistering] = useState(false);
  const [authForm, setAuthForm] = useState({ name: '', email: '', phone: '', password: '', role: UserRole.STUDENT });
  const [authError, setAuthError] = useState<string | null>(null);
  const [registeredCandidates, setRegisteredCandidates] = useState<UserType[]>([]);
  const [activeTab, setActiveTab] = useState('home');
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [selectedLessonId, setSelectedLessonId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [language, setLanguage] = useState<'English' | 'Swahili' | 'Luganda'>('English');
  const [selectedCategory, setSelectedCategory] = useState<CourseCategory | null>(null);
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const db = localStorage.getItem('learnhub_db');
    let users: UserType[] = [];
    if (db) {
      users = JSON.parse(db);
    } else {
      const demoUser: UserType = {
        id: 'demo_1',
        name: 'Demo Candidate',
        email: 'test@kyoga.ug',
        phone: '+256 700 000 000',
        password: 'password123',
        role: UserRole.STUDENT,
        language: 'English',
        completedCourses: []
      };
      users = [demoUser];
      localStorage.setItem('learnhub_db', JSON.stringify(users));
    }
    setRegisteredCandidates(users);
    const session = localStorage.getItem('learnhub_session');
    if (session) {
      try {
        const user = JSON.parse(session);
        if (users.find(u => u.id === user.id)) setCurrentUser(user);
        else localStorage.removeItem('learnhub_session');
      } catch (e) { localStorage.removeItem('learnhub_session'); }
    }
  }, []);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('learnhub_session', JSON.stringify(currentUser));
      const users = JSON.parse(localStorage.getItem('learnhub_db') || '[]');
      const idx = users.findIndex((u: UserType) => u.id === currentUser.id);
      if (idx !== -1) {
        users[idx] = currentUser;
        localStorage.setItem('learnhub_db', JSON.stringify(users));
        setRegisteredCandidates(users);
      }
    }
  }, [currentUser]);

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    const users = JSON.parse(localStorage.getItem('learnhub_db') || '[]');
    if (users.find((u: UserType) => u.email.toLowerCase() === authForm.email.toLowerCase())) {
      setAuthError("Email already in use."); return;
    }
    const newUser: UserType = {
      id: `candidate_${Date.now()}`,
      name: authForm.name,
      email: authForm.email.toLowerCase(),
      phone: authForm.phone,
      password: authForm.password,
      role: authForm.role,
      language: 'English',
      completedCourses: [],
    };
    const updatedUsers = [...users, newUser];
    localStorage.setItem('learnhub_db', JSON.stringify(updatedUsers));
    setRegisteredCandidates(updatedUsers);
    setCurrentUser(newUser);
    localStorage.setItem('learnhub_session', JSON.stringify(newUser));
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    const users: UserType[] = JSON.parse(localStorage.getItem('learnhub_db') || '[]');
    const user = users.find(u => u.email.toLowerCase() === authForm.email.toLowerCase());
    if (!user) { setAuthError("Email not found."); return; }
    if (user.password !== authForm.password) { setAuthError("Wrong password."); return; }
    setCurrentUser(user);
    localStorage.setItem('learnhub_session', JSON.stringify(user));
  };

  const handleLogout = () => {
    localStorage.removeItem('learnhub_session');
    setCurrentUser(null);
    setSelectedCourse(null);
    setAuthForm({ name: '', email: '', phone: '', password: '', role: UserRole.STUDENT });
    setActiveTab('home');
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && currentUser) {
      const reader = new FileReader();
      reader.onloadend = () => setCurrentUser({ ...currentUser, profileImage: reader.result as string });
      reader.readAsDataURL(file);
    }
  };

  const handleLessonComplete = (courseId: string, lessonId: string) => {
    if (currentUser && !currentUser.completedCourses.includes(courseId)) {
      setCurrentUser({
        ...currentUser,
        completedCourses: [...currentUser.completedCourses, courseId]
      });
    }
  };

  const filteredCourses = MOCK_COURSES.filter(c => {
    const matchesSearch = c.title.toLowerCase().includes(searchQuery.toLowerCase()) || c.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory ? c.category === selectedCategory : true;
    return matchesSearch && matchesCategory;
  });

  const analyticsData = [
    { name: 'Mon', completed: 12 }, { name: 'Tue', completed: 19 }, { name: 'Wed', completed: 32 }, { name: 'Thu', completed: 25 }, { name: 'Fri', completed: 40 },
  ];

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col p-6 items-center justify-center animate-in fade-in duration-500">
        <div className="w-full max-w-md space-y-8 bg-white p-8 rounded-[40px] shadow-2xl border border-gray-100">
          <div className="text-center space-y-3">
            <div className="w-20 h-20 bg-yellow-400 rounded-3xl mx-auto flex items-center justify-center font-black text-3xl shadow-2xl rotate-3">U</div>
            <h1 className="text-3xl font-black text-gray-900 tracking-tight">LearnHub Uganda</h1>
            <p className="text-gray-500 text-sm font-medium">Empowering All Abilities • 2026 Edition</p>
          </div>
          {authError && <div className="bg-red-50 border-2 border-red-100 p-4 rounded-2xl flex items-center gap-3 text-red-600 font-black text-xs uppercase"><AlertCircle className="w-5 h-5" /> {authError}</div>}
          <form className="space-y-4" onSubmit={isRegistering ? handleRegister : handleLogin}>
            {isRegistering && <input required type="text" placeholder="Full Name" className="w-full p-4 bg-gray-50 rounded-2xl outline-none font-bold text-sm" value={authForm.name} onChange={(e) => setAuthForm({...authForm, name: e.target.value})} />}
            <input required type="email" placeholder="test@kyoga.ug" className="w-full p-4 bg-gray-50 rounded-2xl outline-none font-bold text-sm" value={authForm.email} onChange={(e) => setAuthForm({...authForm, email: e.target.value})} />
            {isRegistering && <input required type="tel" placeholder="+256..." className="w-full p-4 bg-gray-50 rounded-2xl outline-none font-bold text-sm" value={authForm.phone} onChange={(e) => setAuthForm({...authForm, phone: e.target.value})} />}
            <input required type="password" placeholder="••••••••" className="w-full p-4 bg-gray-50 rounded-2xl outline-none font-bold text-sm" value={authForm.password} onChange={(e) => setAuthForm({...authForm, password: e.target.value})} />
            <button type="submit" className="w-full bg-gray-900 text-white py-4 rounded-2xl font-black shadow-xl hover:bg-black transition-all active:scale-95">{isRegistering ? 'Create Account' : 'Sign In'}</button>
          </form>
          <button onClick={() => setIsRegistering(!isRegistering)} className="w-full text-xs font-black text-yellow-600 uppercase tracking-wider">{isRegistering ? 'Already a member? Login' : "New Candidate? Register Profile"}</button>
        </div>
        <div className="mt-8 w-full max-w-md bg-white/50 rounded-[32px] p-6 border border-gray-200 shadow-sm text-center">
          <div className="flex items-center justify-center gap-2 mb-4 text-gray-400">
            <Database className="w-4 h-4" />
            <h3 className="text-[10px] font-black uppercase tracking-[0.2em]">Candidate Database</h3>
          </div>
          <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
            {registeredCandidates.map(u => (
              <div key={u.id} className="flex justify-between text-[10px] bg-white p-2.5 rounded-xl border border-gray-100 font-bold shadow-sm">
                <span className="text-gray-700">{u.name}</span> <span className="text-yellow-600">{u.password}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <Layout activeTab={activeTab} onTabChange={setActiveTab}>
      <div className="max-w-screen-md mx-auto w-full">
        {selectedCourse ? (
          <LessonPlayer 
            course={selectedCourse} 
            lesson={selectedCourse.lessons.find(l => l.id === selectedLessonId)!} 
            onBack={() => setSelectedCourse(null)} 
            onLessonComplete={handleLessonComplete} 
            isCompleted={currentUser.completedCourses.includes(selectedCourse.id)} 
          />
        ) : (
          <div className="space-y-10 animate-in fade-in duration-500">
            {activeTab === 'home' && (
              <>
                <section className="bg-yellow-400 -mx-4 px-6 pt-10 pb-16 rounded-b-[60px] shadow-2xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-20 translate-x-20 blur-3xl pointer-events-none" />
                  <div className="flex justify-between items-start mb-6 relative z-10">
                    <div className="flex items-center gap-4">
                      <button className="w-14 h-14 rounded-[22px] border-4 border-white overflow-hidden bg-white shadow-xl hover:scale-105 transition-transform" onClick={() => setActiveTab('profile')}>
                        {currentUser.profileImage ? <img src={currentUser.profileImage} className="w-full h-full object-cover" /> : <User className="w-full h-full p-3 text-gray-400" />}
                      </button>
                      <div>
                        <h2 className="text-2xl font-black text-gray-900 leading-none mb-1">Jangu, {currentUser.name.split(' ')[0]}!</h2>
                        <div className="flex items-center gap-1.5">
                           <div className="w-1.5 h-1.5 rounded-full bg-black/30" />
                           <p className="text-[9px] font-black uppercase tracking-widest text-black/40">Verified Learner</p>
                        </div>
                      </div>
                    </div>
                    <div className="bg-white/20 backdrop-blur-md px-3 py-1.5 rounded-2xl border border-white/30 flex items-center gap-2">
                       <Zap className="w-3.5 h-3.5 text-black/60" />
                       <span className="text-[10px] font-black text-black/70">2026 Ready</span>
                    </div>
                  </div>
                  <div className="relative z-10">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input type="text" placeholder="Search Python, UNEB, MSME..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full bg-white rounded-3xl py-4.5 pl-12 pr-6 text-sm shadow-2xl border-none outline-none font-bold focus:ring-4 focus:ring-black/5 transition-all" />
                  </div>
                </section>

                <div className="px-2 -mt-10 relative z-20">
                  <div className="bg-white rounded-[40px] p-8 shadow-2xl border border-gray-100">
                    <div className="flex items-center gap-2 mb-6">
                      <div className="p-2 bg-yellow-400 rounded-xl"><SlidersHorizontal className="w-4 h-4 text-white" /></div>
                      <h3 className="font-black text-xs uppercase tracking-widest text-gray-800">LearnHub Main Menu</h3>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                      {Object.entries(CATEGORY_INFO).filter(([cat]) => cat !== CourseCategory.GENERAL).map(([cat, info]) => (
                        <button 
                          key={cat} 
                          onClick={() => { setSelectedCategory(cat as CourseCategory); setActiveTab('search'); }} 
                          className="flex flex-col items-center gap-2 text-center group"
                        >
                          <div className={`p-5 rounded-[24px] transition-all group-hover:scale-110 shadow-sm ${info.color}`}>
                            {info.icon}
                          </div>
                          <span className="text-[9px] font-black uppercase tracking-tight text-gray-700 leading-tight">
                            {info.label.split(' ').map((word, i) => <React.Fragment key={i}>{word}<br/></React.Fragment>)}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <section className="bg-white p-6 rounded-[40px] border border-gray-100 shadow-xl space-y-5 mx-2">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 bg-yellow-400 rounded-lg"><Info className="w-3.5 h-3.5 text-white" /></div>
                      <h3 className="font-black text-xs uppercase tracking-widest text-gray-500">Uganda Learning Pulse</h3>
                    </div>
                    <div className="flex items-center gap-1.5 px-2 py-1 bg-green-50 rounded-lg">
                       <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                       <span className="text-[9px] font-black text-green-600 uppercase">Live Hub Data</span>
                    </div>
                  </div>
                  <div className="w-full min-h-[160px] flex items-center justify-center">
                    <ResponsiveContainer width="100%" height={160}>
                      <BarChart data={analyticsData} margin={{ top: 0, right: 0, left: -30, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis 
                          dataKey="name" 
                          fontSize={10} 
                          axisLine={false} 
                          tickLine={false} 
                          tick={{ fill: '#94a3b8', fontWeight: 800 }} 
                        />
                        <YAxis hide domain={[0, 'auto']} />
                        <Tooltip 
                          cursor={{ fill: '#fefce8' }} 
                          contentStyle={{ 
                            borderRadius: '16px', 
                            border: 'none', 
                            fontSize: '12px', 
                            fontWeight: 800, 
                            boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)' 
                          }} 
                        />
                        <Bar dataKey="completed" radius={[8, 8, 0, 0]} barSize={28}>
                          {analyticsData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={index === 4 ? '#FACC15' : '#E2E8F0'} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </section>

                <div className="space-y-5 px-2">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-yellow-500" />
                    <h3 className="font-black text-xl tracking-tight text-gray-900">Featured Curricula</h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-20">
                    {MOCK_COURSES.map(course => (
                      <CourseCard 
                        key={course.id} 
                        course={course} 
                        onClick={(c) => { setSelectedCourse(c); setSelectedLessonId(c.lessons[0].id); }} 
                      />
                    ))}
                  </div>
                </div>
              </>
            )}
            
            {activeTab === 'search' && (
              <div className="space-y-6 pt-4 px-2 pb-24">
                <h2 className="text-3xl font-black tracking-tight">Skill Library</h2>
                <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-hide -mx-2 px-2">
                  {['All', ...Object.values(CourseCategory)].filter(cat => cat !== CourseCategory.GENERAL).map(cat => (
                    <button 
                      key={cat} 
                      onClick={() => setSelectedCategory(cat === 'All' ? null : cat as CourseCategory)} 
                      className={`whitespace-nowrap px-8 py-3.5 rounded-2xl border-4 text-[10px] font-black uppercase tracking-widest shadow-lg transition-all ${
                        (selectedCategory === cat || (!selectedCategory && cat === 'All'))
                          ? 'bg-yellow-400 border-yellow-400 text-gray-900 shadow-yellow-200' 
                          : 'bg-white text-gray-400 border-white'
                      }`}
                    >
                      {cat === 'All' ? 'EVERYTHING' : CATEGORY_INFO[cat as CourseCategory]?.label || cat}
                    </button>
                  ))}
                </div>
                <div className="grid grid-cols-1 gap-6">
                  {filteredCourses.map(course => (
                    <div 
                      key={course.id} 
                      onClick={() => { setSelectedCourse(course); setSelectedLessonId(course.lessons[0].id); }} 
                      className="bg-white p-6 rounded-[35px] shadow-xl flex gap-5 cursor-pointer hover:scale-[1.02] transition-transform group"
                    >
                      <img src={course.thumbnail} className="w-24 h-24 rounded-[28px] object-cover shadow-lg group-hover:scale-105 transition-transform" />
                      <div className="flex flex-col justify-center flex-1">
                        <h4 className="font-black text-xl leading-tight mb-2 group-hover:text-yellow-600 transition-colors">{course.title}</h4>
                        <div className="flex items-center gap-2">
                          <span className={`text-[8px] font-black uppercase tracking-[0.1em] px-2.5 py-1 rounded-lg ${CATEGORY_INFO[course.category]?.color}`}>
                            {CATEGORY_INFO[course.category]?.label}
                          </span>
                          <span className="text-[9px] font-black text-gray-400 uppercase">{course.lessons.length} Modules</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-center p-2">
                        <ArrowRight className="w-6 h-6 text-gray-200 group-hover:text-yellow-600 group-hover:translate-x-1 transition-all" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'courses' && (
               <div className="space-y-8 pt-4 px-2 pb-24">
                  <h2 className="text-3xl font-black tracking-tight">My Milestones</h2>
                  {currentUser.completedCourses.length === 0 ? (
                    <div className="text-center py-24 bg-white rounded-[50px] border-4 border-dashed border-gray-100 shadow-inner">
                      <div className="w-24 h-24 bg-gray-50 rounded-[40px] flex items-center justify-center mx-auto mb-6">
                        <BookOpen className="w-12 h-12 text-gray-200" />
                      </div>
                      <p className="text-gray-400 text-sm font-black uppercase tracking-[0.2em]">Start your learning path</p>
                      <button 
                        onClick={() => setActiveTab('home')} 
                        className="mt-8 bg-yellow-400 px-12 py-4 rounded-2xl font-black shadow-2xl hover:scale-105 active:scale-95 transition-all"
                      >
                        Explore Hubs
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 gap-6">
                      {MOCK_COURSES.filter(c => currentUser.completedCourses.includes(c.id)).map(course => (
                        <CourseCard key={course.id} course={course} onClick={(c) => { setSelectedCourse(c); setSelectedLessonId(c.lessons[0].id); }} />
                      ))}
                    </div>
                  )}
               </div>
            )}

            {activeTab === 'profile' && (
              <div className="space-y-8 pb-32 px-2 pt-4">
                <div className="text-center relative">
                  <div 
                    className="w-36 h-36 bg-yellow-400 rounded-[50px] mx-auto border-8 border-white shadow-2xl overflow-hidden flex items-center justify-center cursor-pointer group transition-transform hover:rotate-3" 
                    onClick={() => fileInputRef.current?.click()}
                  >
                    {currentUser.profileImage ? (
                      <img src={currentUser.profileImage} className="w-full h-full object-cover" />
                    ) : (
                      <User className="w-16 h-16 text-white" />
                    )}
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity rounded-[50px]">
                      <Camera className="w-8 h-8 text-white" />
                    </div>
                  </div>
                  <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleImageUpload} />
                  
                  <div className="mt-6 space-y-1">
                    <h2 className="text-3xl font-black text-gray-900 tracking-tight">{currentUser.name}</h2>
                    <div className="flex items-center justify-center gap-2">
                       <span className="text-[10px] font-black uppercase tracking-widest text-yellow-600 bg-yellow-50 px-3 py-1 rounded-full border border-yellow-200">Class of 2026</span>
                       <span className="text-gray-300 font-bold">•</span>
                       <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">{currentUser.role}</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  {[
                    { label: 'Courses', val: MOCK_COURSES.length, icon: BookOpen },
                    { label: 'Badges', val: currentUser.completedCourses.length, icon: Trophy },
                    { label: 'Points', val: (currentUser.completedCourses.length * 500), icon: CheckCircle }
                  ].map((stat, i) => (
                    <div key={i} className="bg-white p-5 rounded-[32px] text-center border border-gray-100 shadow-xl flex flex-col items-center">
                      <div className="p-3 bg-yellow-50 rounded-2xl mb-2"><stat.icon className="w-5 h-5 text-yellow-600" /></div>
                      <p className="font-black text-xl text-gray-900">{stat.val}</p>
                      <p className="text-[9px] text-gray-400 font-black uppercase tracking-tighter mt-1">{stat.label}</p>
                    </div>
                  ))}
                </div>

                <div className="bg-white rounded-[40px] p-8 border border-gray-100 shadow-xl space-y-8">
                  <div className="flex items-center gap-5">
                    <div className="p-4 bg-gray-50 rounded-2xl text-gray-400 shadow-inner"><Mail className="w-6 h-6" /></div>
                    <div>
                      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-0.5">Contact Method</p>
                      <p className="text-base font-black text-gray-800">{currentUser.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-5">
                    <div className="p-4 bg-gray-50 rounded-2xl text-gray-400 shadow-inner"><Phone className="w-6 h-6" /></div>
                    <div>
                      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-0.5">Uganda Phone</p>
                      <p className="text-base font-black text-gray-800">{currentUser.phone}</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <button 
                    onClick={() => { navigator.clipboard.writeText(window.location.href); alert('App Link Copied!'); }} 
                    className="w-full bg-white border border-gray-100 p-6 rounded-[35px] flex items-center justify-between shadow-xl active:scale-[0.98] transition-all group"
                  >
                    <div className="flex items-center gap-5">
                      <div className="p-4 bg-yellow-100 rounded-2xl text-yellow-600"><Share2 className="w-6 h-6" /></div>
                      <div className="text-left">
                        <p className="text-base font-black text-gray-800">Invite Colleagues</p>
                        <p className="text-[11px] font-bold text-gray-400 tracking-tight">Expand the Uganda network</p>
                      </div>
                    </div>
                    <ArrowRight className="w-6 h-6 text-gray-200 group-hover:text-yellow-600 transition-colors" />
                  </button>
                  <button 
                    onClick={handleLogout} 
                    className="w-full bg-red-50 text-red-600 p-6 rounded-[35px] flex items-center justify-center gap-3 font-black text-base shadow-lg hover:bg-red-100 transition-all active:scale-95"
                  >
                    <LogOut className="w-6 h-6" /> Deactivate Session
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </Layout>
  );
};

export default App;
