
import React, { useState } from 'react';
import { Lesson, Course } from '../types';
import { geminiService } from '../services/geminiService';
import { Sparkles, ArrowLeft, Headphones, CheckCircle2, Send, Download, Trophy, ChevronRight, Zap, Lightbulb } from 'lucide-react';

interface LessonPlayerProps {
  course: Course;
  lesson: Lesson;
  onBack: () => void;
  onLessonComplete: (courseId: string, lessonId: string) => void;
  isCompleted: boolean;
}

const LessonPlayer: React.FC<LessonPlayerProps> = ({ course, lesson, onBack, onLessonComplete, isCompleted }) => {
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [userInput, setUserInput] = useState('');
  const [isDownloaded, setIsDownloaded] = useState(false);
  const [showCert, setShowCert] = useState(false);
  const [isFastTrack, setIsFastTrack] = useState(false);
  const [acceleratedContent, setAcceleratedContent] = useState<string | null>(null);

  const handleAiHelp = async () => {
    if (!userInput.trim()) return;
    setLoading(true);
    const response = await geminiService.getTutorHelp(userInput, lesson.content, 'English');
    setAiResponse(response || "Sorry, I can't answer that right now.");
    setUserInput('');
    setLoading(false);
  };

  const handleFastTrack = async () => {
    if (isFastTrack) {
      setIsFastTrack(false);
      return;
    }
    setLoading(true);
    const summary = await geminiService.summarizeLesson(lesson.content);
    setAcceleratedContent(summary);
    setIsFastTrack(true);
    setLoading(false);
  };

  const handleDownload = () => {
    setIsDownloaded(true);
    alert("Lesson saved for offline use!");
  };

  const handleComplete = () => {
    onLessonComplete(course.id, lesson.id);
    if (lesson.type === 'quiz' || lesson.id.startsWith('ck')) {
      setShowCert(true);
    }
  };

  if (showCert) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[80vh] text-center space-y-6 animate-in zoom-in-95 duration-500">
        <div className="w-32 h-32 bg-yellow-100 rounded-[40px] flex items-center justify-center text-yellow-600 border-8 border-white shadow-2xl rotate-12">
          <Trophy className="w-16 h-16" />
        </div>
        <div className="space-y-2">
          <h2 className="text-4xl font-black text-gray-900 tracking-tighter uppercase">Hongera!</h2>
          <p className="text-gray-500 font-bold uppercase tracking-widest text-xs">Achievement Unlocked</p>
          <p className="text-xl font-black text-yellow-600">{course.title}</p>
        </div>
        <div className="bg-white p-8 rounded-[40px] border-4 border-yellow-200 shadow-2xl relative w-full max-w-sm overflow-hidden">
          <div className="absolute top-0 right-0 w-20 h-20 bg-yellow-50 rounded-full -translate-y-10 translate-x-10 opacity-50" />
          <div className="text-[10px] uppercase tracking-[0.3em] text-gray-300 font-black mb-6">LearnHub 2026 Credentials</div>
          <p className="text-xs font-bold mb-1 italic text-gray-400">Mastery awarded to</p>
          <p className="text-3xl font-black text-gray-800 mb-8 border-b-2 border-yellow-100 pb-2">Verified Candidate</p>
          <p className="text-xs font-bold text-gray-500 mb-8">has demonstrated future-ready excellence in {course.title}</p>
          <div className="flex justify-between items-end border-t-2 border-dashed border-gray-100 pt-6">
            <div className="text-left">
              <p className="text-[10px] font-black text-gray-300 uppercase">Hub Mentor</p>
              <p className="text-sm font-black text-gray-700">{course.instructor}</p>
            </div>
            <div className="text-right">
              <p className="text-[10px] font-black text-gray-300 uppercase">Uganda Hub ID</p>
              <p className="text-sm font-black text-gray-700">#UK-{Math.floor(Math.random() * 9000) + 1000}</p>
            </div>
          </div>
        </div>
        <button onClick={onBack} className="bg-gray-900 text-white px-12 py-5 rounded-3xl font-black shadow-2xl active:scale-95 transition-all uppercase tracking-widest text-sm">Return to Command Center</button>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      <div className="flex items-center justify-between">
        <button onClick={onBack} className="flex items-center gap-2 text-gray-900 font-black text-xs uppercase tracking-widest">
          <ArrowLeft className="w-4 h-4" /> Exit Hub
        </button>
        <div className="flex gap-2">
          <button onClick={handleFastTrack} className={`flex items-center gap-2 text-[10px] font-black uppercase tracking-widest px-4 py-2 rounded-2xl border-2 transition-all ${isFastTrack ? 'bg-cyan-500 border-cyan-500 text-white shadow-lg shadow-cyan-200' : 'bg-white text-cyan-600 border-cyan-100'}`}>
            <Zap className="w-3 h-3" /> {loading && !isFastTrack ? 'Booting...' : '2026 Fast-Track'}
          </button>
        </div>
      </div>

      <div className="bg-white rounded-[45px] p-8 shadow-2xl border border-gray-100 min-h-[300px] relative overflow-hidden">
        {isFastTrack && (
          <div className="absolute top-0 right-0 p-4 animate-pulse">
            <div className="bg-cyan-100 text-cyan-600 px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest">AI Accelerated Mode</div>
          </div>
        )}

        <div className="space-y-1 mb-8">
          <p className="text-[10px] font-black text-yellow-600 uppercase tracking-[0.2em]">{course.title}</p>
          <h1 className="text-3xl font-black text-gray-900 tracking-tight leading-none">{lesson.title}</h1>
        </div>

        {lesson.type === 'audio' && (
          <div className="flex flex-col items-center justify-center py-8 space-y-4 text-center border-b-2 border-dashed mb-8">
            <div className="w-20 h-20 bg-yellow-50 rounded-[30px] flex items-center justify-center text-yellow-600 shadow-inner">
              <Headphones className="w-10 h-10" />
            </div>
            <button className="bg-gray-900 text-white px-8 py-3 rounded-2xl text-xs font-black uppercase tracking-widest shadow-xl">Activate Audio-Guide</button>
          </div>
        )}

        <div className="prose prose-sm max-w-none text-gray-700 leading-relaxed mb-10">
          {isFastTrack ? (
            <div className="bg-cyan-50/50 p-6 rounded-3xl border-2 border-cyan-100">
              <h4 className="font-black text-cyan-700 uppercase text-[10px] mb-4 flex items-center gap-2"><Lightbulb className="w-4 h-4" /> AI Key Learnings:</h4>
              <div className="text-gray-800 font-medium space-y-4">
                {acceleratedContent?.split('\n').map((para, i) => (
                  <p key={i} className="flex gap-3"><span className="text-cyan-500 font-black">•</span> {para}</p>
                ))}
              </div>
            </div>
          ) : (
            lesson.content.split('\n').map((para, i) => (
              <p key={i} className="mb-4 text-base font-medium">{para}</p>
            ))
          )}
        </div>

        <button onClick={handleComplete} className={`w-full py-5 rounded-[28px] font-black text-sm uppercase tracking-[0.2em] flex items-center justify-center gap-3 transition-all shadow-xl ${isCompleted ? 'bg-green-100 text-green-700 border-2 border-green-200' : 'bg-yellow-400 text-gray-900 active:scale-95'}`}>
          {isCompleted ? <><CheckCircle2 className="w-6 h-6" /> Hub Module Verified</> : <>{lesson.id.startsWith('ck') ? 'Deploy Code Solution' : 'Mark as Accomplished'} <ChevronRight className="w-5 h-5" /></>}
        </button>
      </div>

      <div className="bg-indigo-600 rounded-[40px] p-8 shadow-2xl border-4 border-white space-y-6 text-white">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-white/20 rounded-xl">
            <Sparkles className="w-6 h-6 text-yellow-300" />
          </div>
          <h3 className="font-black uppercase tracking-widest text-sm">Ask Mzee AI Hub</h3>
        </div>
        
        {aiResponse && (
          <div className="bg-white p-5 rounded-[30px] text-sm text-gray-800 animate-in slide-in-from-top-4">
            <p className="font-black text-indigo-600 text-[10px] uppercase tracking-widest mb-2 flex items-center gap-1">
              <Zap className="w-3 h-3" /> Hub Transmission:
            </p>
            <p className="font-medium leading-relaxed">{aiResponse}</p>
          </div>
        )}

        <div className="flex gap-3">
          <input type="text" value={userInput} onChange={(e) => setUserInput(e.target.value)} placeholder="Query the AI about this skill..."
            className="flex-1 bg-white/10 border-2 border-white/20 rounded-[24px] px-6 py-4 text-sm font-bold placeholder:text-white/40 focus:outline-none focus:bg-white/20 focus:border-white transition-all" />
          <button disabled={loading || !userInput} onClick={handleAiHelp}
            className="bg-white text-indigo-600 p-4 rounded-2xl shadow-xl disabled:opacity-50 active:scale-90 transition-all">
            {loading ? <div className="w-6 h-6 border-4 border-indigo-600/30 border-t-indigo-600 rounded-full animate-spin" /> : <Send className="w-6 h-6" />}
          </button>
        </div>
      </div>
    </div>
  );
};

export default LessonPlayer;
