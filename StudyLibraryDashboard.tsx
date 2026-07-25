import React, { useState, useEffect, useRef } from 'react';

// Types and Interfaces
interface Subject {
  id: string;
  name: string;
  icon: string;
  color: string;
  lessons: number;
  progress: number;
  url: string;
}

interface Lesson {
  subject: string;
  name: string;
  url: string;
}

interface ScheduleItem {
  id: number;
  subject: string;
  topic: string;
  date: string;
  time: string;
  duration: string;
  priority: 'high' | 'medium' | 'low';
  note: string;
}

interface ChatMessage {
  id: number;
  type: 'user' | 'ai';
  content: string;
  timestamp?: string;
}

const StudyLibraryDashboard: React.FC = () => {
  // State Management
  const [isGridExpanded, setIsGridExpanded] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [currentSubjectIndex, setCurrentSubjectIndex] = useState(0);
  const [schedules, setSchedules] = useState<ScheduleItem[]>([]);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      type: 'ai',
      content: 'សួស្តី! ខ្ញុំត្រូវបានបង្កើតឡើងដោយ JJ ដើម្បីជួយសម្រួលដល់សិស្សទី ១២ ទាំងអស់គ្នា ។',
      timestamp: 'Just now'
    }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  
  // Form state for schedule
  const [scheduleForm, setScheduleForm] = useState({
    subject: '',
    topic: '',
    date: '',
    time: '',
    duration: '30 នាទី',
    priority: 'medium' as 'high' | 'medium' | 'low',
    note: ''
  });

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Constants
  const subjects: Subject[] = [
    { id: 'history', name: 'ប្រវត្តិវិទ្យា', icon: 'history', color: 'primary', lessons: 10, progress: 60, url: '03-subject-lessons-history.html' },
    { id: 'geography', name: 'ភូមិវិទ្យា', icon: 'public', color: 'green-500', lessons: 10, progress: 40, url: '04-subject-lessons-geography.html' },
    { id: 'moral', name: 'សីលធម៌-ពលរដ្ឋ', icon: 'balance', color: 'blue-500', lessons: 10, progress: 90, url: '05-subject-lessons-moral-civic.html' },
    { id: 'earth-science', name: 'ផែនដីវិទ្យា', icon: 'terrain', color: 'teal-500', lessons: 10, progress: 70, url: '07-subject-lessons-earth-science.html' },
    { id: 'english', name: 'ភាសាអង់គ្លេស', icon: 'abc', color: 'orange-500', lessons: 10, progress: 50, url: '08-subject-lessons-english.html' },
    { id: 'khmer', name: 'ភាសារខ្មែរ', icon: 'font_download', color: 'purple-500', lessons: 10, progress: 30, url: '09-subject-lessons-khmer.html' }
  ];

  const youtubeChannels = [
    { name: 'Startup Community', url: 'https://www.youtube.com/@startupcommunityschool', image: '../images/start.png', color: 'red-500' },
    { name: 'eSchool Cambodia', url: 'https://www.youtube.com/@eschoolcambodia', image: '../images/eschool.png', color: 'blue-500' },
    { name: 'MoEYS Cambodia', url: 'https://www.youtube.com/@moeyscambodia', image: '../images/moeys.png', color: 'green-500' }
  ];

  const lessonsData: Lesson[] = [
    { subject: 'ប្រវត្តិវិទ្យា', name: 'សម័យអាណានិគម', url: '#' },
    { subject: 'ប្រវត្តិវិទ្យា', name: 'សង្គ្រាមលោកលើកទី២', url: '#' },
    { subject: 'ភូមិវិទ្យា', name: 'បន្ទះtectonic', url: '#' },
    { subject: 'ភូមិវិទ្យា', name: 'អាកាសធាតុ', url: '#' },
    { subject: 'គណិតវិទ្យា', name: 'លំហាត់អនុគមន៍', url: 'https://math-quiz-khmer.vercel.app/' },
    { subject: 'គណិតវិទ្យា', name: 'លំហាត់ប្រូបាប', url: 'https://math-quiz-khmer.vercel.app/' },
    { subject: 'ភាសាអង់គ្លេស', name: 'Grammar Basics', url: '#' },
    { subject: 'ភាសាខ្មែរ', name: 'អក្សរសាស្ត្រ', url: '#' }
  ];

  // Effects
  useEffect(() => {
    // Load schedules from localStorage
    const savedSchedules = localStorage.getItem('jj_schedules');
    if (savedSchedules) {
      setSchedules(JSON.parse(savedSchedules));
    }
    
    const savedSearches = localStorage.getItem('recentSearches');
    if (savedSearches) {
      setRecentSearches(JSON.parse(savedSearches));
    }
  }, []);

  useEffect(() => {
    // Rotating card interval
    const interval = setInterval(() => {
      setCurrentSubjectIndex((prev) => (prev + 1) % subjects.length);
    }, 3000);
    
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // Scroll to bottom of chat
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatMessages]);

  // Handlers
  const toggleGrid = () => {
    setIsGridExpanded(!isGridExpanded);
  };

  const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setScheduleForm({
      subject: '',
      topic: '',
      date: '',
      time: '',
      duration: '30 នាទី',
      priority: 'medium',
      note: ''
    });
  };

  const toggleChat = () => {
    setIsChatOpen(!isChatOpen);
  };

  const toggleSearch = () => {
    setIsSearchOpen(!isSearchOpen);
    if (!isSearchOpen) {
      setTimeout(() => document.getElementById('search-input')?.focus(), 100);
    }
  };

  const handleScheduleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newItem: ScheduleItem = {
      id: Date.now(),
      ...scheduleForm
    };
    
    const updatedSchedules = [newItem, ...schedules];
    setSchedules(updatedSchedules);
    localStorage.setItem('jj_schedules', JSON.stringify(updatedSchedules));
    closeModal();
  };

  const deleteSchedule = (id: number) => {
    if (confirm('តើអ្នកប្រាកដជាចង់លុបផែនការនេះទេ?')) {
      const updatedSchedules = schedules.filter(s => s.id !== id);
      setSchedules(updatedSchedules);
      localStorage.setItem('jj_schedules', JSON.stringify(updatedSchedules));
    }
  };

  const sendMessage = async () => {
    if (!chatInput.trim()) return;
    
    const userMsg: ChatMessage = {
      id: Date.now(),
      type: 'user',
      content: chatInput.trim()
    };
    
    setChatMessages(prev => [...prev, userMsg]);
    setChatInput('');
    setIsTyping(true);
    
    try {
      const response = await fetch('https://simile-abridge-sandlot.ngrok-free.dev/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMsg.content })
      });
      const data = await response.json();
      
      setIsTyping(false);
      
      const aiMsg: ChatMessage = {
        id: Date.now() + 1,
        type: 'ai',
        content: data.reply,
        timestamp: 'Just now'
      };
      
      setChatMessages(prev => [...prev, aiMsg]);
    } catch (error) {
      console.error('Error:', error);
      setIsTyping(false);
    }
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    
    if (query.trim().length > 0) {
      saveRecentSearch(query.trim());
    }
  };

  const saveRecentSearch = (term: string) => {
    const updated = recentSearches.filter(s => s !== term);
    const newSearches = [term, ...updated].slice(0, 5);
    setRecentSearches(newSearches);
    localStorage.setItem('recentSearches', JSON.stringify(newSearches));
  };

  const clearSearch = () => {
    setSearchQuery('');
  };

  const getPriorityColor = (priority: string) => {
    switch(priority) {
      case 'high': return 'border-error';
      case 'medium': return 'border-secondary';
      default: return 'border-outline-variant';
    }
  };

  // Filter search results
  const filteredSubjects = subjects.filter(subject =>
    subject.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredLessons = lessonsData.filter(lesson =>
    lesson.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    lesson.subject.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const currentSubject = subjects[currentSubjectIndex];

  // Material Icons helper
  const MaterialIcon: React.FC<{ name: string; className?: string }> = ({ name, className = '' }) => (
    <span className={`material-symbols-outlined ${className}`}>{name}</span>
  );

  return (
    <>
      {/* Global Styles */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Battambang&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap');
        
        :root {
          --safe-bottom: env(safe-area-inset-bottom, 0px);
        }
        
        .material-symbols-outlined {
          font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
        }
        
        .premium-shadow {
          box-shadow: 0 10px 25px -5px rgba(124, 93, 250, 0.08), 0 8px 20px -6px rgba(124, 93, 250, 0.04);
        }
        
        .primary-glow {
          box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.25), 0 4px 12px rgba(94, 59, 219, 0.2);
        }
        
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        
        .typing-dot {
          width: 6px;
          height: 6px;
          background: #5e3bdb;
          border-radius: 50%;
          display: inline-block;
          animation: blink 1.4s infinite;
        }
        
        @keyframes blink {
          0%, 100% { opacity: 0.2; }
          50% { opacity: 1; }
        }
        
        .typing-dot:nth-child(2) { animation-delay: 0.2s; }
        .typing-dot:nth-child(3) { animation-delay: 0.4s; }
        
        @keyframes popIn {
          0% { transform: scale(0.9); opacity: 0; }
          50% { transform: scale(1.02); }
          100% { transform: scale(1); opacity: 1; }
        }
        
        .card-pop-animation {
          animation: popIn 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
        }
        
        .chat-footer-container {
          position: relative;
          width: 100%;
          padding-bottom: var(--safe-bottom);
          z-index: 1000;
          background: rgba(249, 249, 252, 0.95);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          transition: transform 0.3s ease, padding-bottom 0.3s ease;
        }
        
        #chat-input {
          font-size: 16px !important;
          min-height: 44px;
          pointer-events: auto !important;
        }
      `}</style>

      {/* Main Container */}
      <div className="bg-surface-container-low text-on-surface antialiased flex justify-center min-h-screen">
        <div className="w-full max-w-md bg-background relative flex flex-col min-h-screen shadow-2xl border-x border-surface-variant/20 pb-24 overflow-y-auto hide-scrollbar" id="app-shell-container">
          
          {/* Header */}
          <header className="bg-background flex justify-between items-center px-5 py-4 w-full sticky top-0 z-40 max-w-md mx-auto">
            <div className="flex items-center gap-3">
              <a className="w-10 h-10 rounded-full overflow-hidden bg-primary-fixed border-2 border-white shadow-sm transition-transform hover:scale-105 block" href="01-student-profile.html">
                <img alt="Student avatar" className="w-full h-full object-cover" src="../images/01-profile-avatar.jpg"/>
              </a>
              <div>
                <p className="text-[16px] font-bold">Grade12-Learning</p>
                <h1 className="text-[18px] text-primary tracking-tight"></h1>
              </div>
            </div>
            <div className="flex gap-2">
              <button className="p-2 hover:bg-primary/5 rounded-full transition-colors active:scale-95" onClick={toggleSearch}>
                <MaterialIcon name="search" className="text-primary" />
              </button>
              <button onClick={toggleChat} className="p-2 hover:bg-primary/10 rounded-full transition-colors active:scale-95 group">
                <MaterialIcon name="auto_awesome" className="text-primary transition-transform group-hover:rotate-12" />
              </button>
            </div>
          </header>

          {/* Main Content */}
          <main className="px-5 mt-2 space-y-6">
            
            {/* Hero Card */}
            <section>
              <div className="bg-gradient-to-br from-primary-container to-primary p-6 rounded-[24px] relative overflow-hidden primary-glow text-white select-none shadow-xl flex flex-col gap-3">
                <div className="absolute -right-4 -bottom-6 opacity-35 pointer-events-none w-32 h-32 flex items-center justify-center">
                  <MaterialIcon name="calculate" className="text-[96px] text-white" />
                </div>
                <div className="relative z-10 flex flex-col gap-3">
                  <span className="self-start text-[10px] uppercase tracking-widest bg-white/20 px-2 py-0.5 rounded-full">រៀនត្រៀម បាក់ឌុប</span>
                  <h2 className="text-[20px] leading-tight font-bold">កម្មវិធីសិក្សាឌីជីថល</h2>
                  <p className="text-[13px] text-white/85 max-w-[80%]">រីករាយនិងការធ្វើលំហាត់គណិតវិទ្យាឥតដែនកំណត់</p>
                  <div className="mt-2 border-t border-white/20 pt-3">
                    <div className="flex justify-between items-center text-[11px] mb-1 opacity-90">
                      <span className="flex items-center gap-4">
                        <MaterialIcon name="calculate" className="text-[14px]" />
                        វឌ្ឍនភាពគណិតវិទ្យា
                      </span>
                      <span>2/5 បានបញ្ចប់</span>
                    </div>
                    <div className="w-full bg-white/20 h-2 rounded-full overflow-hidden">
                      <div className="bg-gradient-to-r from-secondary-container to-white h-full rounded-full" style={{width: '65%'}}></div>
                    </div>
                  </div>
                  <a className="self-start inline-flex items-center justify-center gap-2 bg-white text-primary px-5 py-2 rounded-xl text-[13px] shadow-md hover:bg-surface-container-lowest transition-all active:scale-95" href="https://math-quiz-khmer.vercel.app/" target="_blank" rel="noopener noreferrer">
                    <MaterialIcon name="calculate" className="text-[16px]" />
                    ទៅធ្វើលំហាត់
                  </a>
                </div>
              </div>
            </section>

            {/* YouTube Channels */}
            <section className="mt-6">
              <div className="flex items-center gap-2 mb-3">
                <MaterialIcon name="live_tv" className="text-primary text-[20px]" />
                <h3 className="text-[16px] text-on-surface font-bold">រៀនជាមួយនិងគេហទំព័រល្បីនិងមានគុណភាព</h3>
              </div>
              
              <div className="grid grid-cols-3 gap-2">
                {youtubeChannels.map((channel, index) => (
                  <a 
                    key={index}
                    href={channel.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="group bg-surface-container-lowest p-4 rounded-xl premium-shadow flex flex-col items-center justify-center text-center border-t-4 border-{channel.color} hover:scale-105 transition-all duration-300"
                  >
                    <div className={`w-12 h-12 rounded-full overflow-hidden mb-2 border-2 border-surface-container-low group-hover:border-${channel.color} transition-colors`}>
                      <img src={channel.image} alt={channel.name} />
                    </div>
                    <span className="text-[12px] text-on-surface font-bold line-clamp-2 leading-tight">{channel.name}</span>
                    <span className={`text-[9px] text-${channel.color} font-semibold mt-1 flex items-center gap-0.5`}>
                      <MaterialIcon name="play_circle" className="text-[10px]" /> YouTube
                    </span>
                  </a>
                ))}
              </div>
            </section>

            {/* Rotating Card Section */}
            <section className="mt-6 relative z-20">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-[16px] text-on-surface tracking-tight">វិញ្ញាសារប្រឡងបាក់ឌុប</h3>
              </div>

              <div id="rotating-card-container" className="w-[90%] mx-auto perspective-1000">
                <a 
                  className={`group bg-surface-container-lowest p-4 rounded-lg premium-shadow border-t-4 border-${currentSubject.color} flex flex-col justify-between hover:scale-[1.02] hover:-translate-y-0.5 transition-all duration-300 card-pop-animation`} 
                  href={currentSubject.url}
                >
                  <div>
                    <div className={`w-10 h-10 bg-${currentSubject.color}/10 rounded-md flex items-center justify-center mb-4 text-${currentSubject.color}`}>
                      <MaterialIcon name={currentSubject.icon} className="text-[20px]" />
                    </div>
                    <h4 className="text-[14px] text-on-surface">{currentSubject.name}</h4>
                    <p className="text-[11px] text-on-surface-variant">{currentSubject.lessons} មេរៀន</p>
                  </div>
                  <div className="mt-8">
                    <div className="flex justify-between text-[11px] mb-1 text-{currentSubject.color}">
                      <span>រួចរាល់</span>
                      <span>{currentSubject.progress}%</span>
                    </div>
                    <div className="w-full bg-surface-container h-2 rounded-full overflow-hidden">
                      <div className={`bg-gradient-to-r from-${currentSubject.color} to-${currentSubject.color}/50 h-full rounded-full`} style={{width: `${currentSubject.progress}%`}}></div>
                    </div>
                  </div>
                </a>
              </div>

              <div className="mt-4 text-center relative z-30">
                <button 
                  onClick={toggleGrid} 
                  className="text-primary text-[12px] font-bold hover:text-primary-container transition-colors flex items-center justify-center gap-1 mx-auto py-2 px-4 rounded-full hover:bg-primary/5 active:scale-95"
                >
                  <span id="btn-text">{isGridExpanded ? 'បង្រួម' : 'មើលវិញ្ញាសាទាំងអស់'}</span>
                  <MaterialIcon name={isGridExpanded ? 'expand_less' : 'expand_more'} className="text-[16px] transition-transform duration-300" />
                </button>
              </div>
            </section>

            {/* Full Grid Section */}
            <section 
              id="full-subjects-grid" 
              className={`overflow-hidden transition-all duration-500 ease-in-out ${isGridExpanded ? 'opacity-100 max-h-[2000px]' : 'opacity-0 max-h-0'}`}
            >
              <div className="grid grid-cols-2 gap-4 p-2 pt-4">
                {subjects.map((subject) => (
                  <a 
                    key={subject.id}
                    className={`group bg-surface-container-lowest p-4 rounded-lg premium-shadow border-t-4 border-${subject.color} flex flex-col justify-between hover:scale-[1.02] hover:-translate-y-0.5 transition-all duration-300`} 
                    href={subject.url}
                  >
                    <div>
                      <div className={`w-10 h-10 bg-${subject.color}/10 rounded-md flex items-center justify-center mb-4 text-${subject.color}`}>
                        <MaterialIcon name={subject.icon} className="text-[20px]" />
                      </div>
                      <h4 className="text-[14px] text-on-surface">{subject.name}</h4>
                      <p className="text-[11px] text-on-surface-variant">{subject.lessons} មេរៀន</p>
                    </div>
                    <div className="mt-8">
                      <div className="flex justify-between text-[11px] mb-1 text-{subject.color}">
                        <span>រួចរាល់</span>
                        <span>{subject.progress}%</span>
                      </div>
                      <div className="w-full bg-surface-container h-2 rounded-full overflow-hidden">
                        <div className={`bg-gradient-to-r from-${subject.color} to-${subject.color}-container h-full rounded-full`} style={{width: `${subject.progress}%`}}></div>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </section>

            {/* Study Schedule Section */}
            <section className="space-y-2 mt-6">
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-[16px] text-on-surface tracking-tight font-bold">ផែនការសិក្សា</h3>
                <button 
                  onClick={openModal} 
                  className="text-primary text-[12px] font-semibold flex items-center gap-1 hover:underline active:scale-95 transition-transform"
                >
                  <MaterialIcon name="add_circle" className="text-[16px]" />
                  បន្ថែម
                </button>
              </div>

              <div id="schedule-list" className="space-y-2">
                {schedules.map((schedule) => (
                  <div 
                    key={schedule.id} 
                    className={`bg-surface-container-lowest p-4 rounded-xl premium-shadow border-l-4 ${getPriorityColor(schedule.priority)} flex justify-between items-start group transition-all hover:shadow-lg`}
                  >
                    <div className="flex-1 pr-2">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-surface-container text-on-surface-variant">{schedule.subject}</span>
                        <span className="text-[11px] text-on-surface-variant font-medium">{schedule.date} • {schedule.time}</span>
                      </div>
                      <h4 className="text-[14px] font-bold text-on-surface leading-tight">{schedule.topic}</h4>
                      {schedule.note && (
                        <p className="text-[11px] text-on-surface-variant mt-1 line-clamp-1 opacity-80">{schedule.note}</p>
                      )}
                    </div>
                    <button 
                      onClick={() => deleteSchedule(schedule.id)} 
                      className="text-outline-variant hover:text-error p-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0" 
                      title="លុប"
                    >
                      <MaterialIcon name="delete" className="text-[18px]" />
                    </button>
                  </div>
                ))}
              </div>

              {schedules.length === 0 && (
                <div id="empty-schedule" className="hidden flex flex-col items-center justify-center py-4 text-center opacity-60">
                  <MaterialIcon name="event_busy" className="text-outline text-[48px] mb-2" />
                  <p className="text-[12px] text-on-surface-variant">មិនទាន់មានផែនការសិក្សា</p>
                </div>
              )}
            </section>

            {/* Ask AI Card */}
            <section className="mt-6 mb-6">
              <div className="bg-surface-container-lowest p-4 rounded-xl premium-shadow border border-surface-variant/50 flex flex-col gap-2">
                <div className="flex items-center gap-2 pb-2 border-b border-surface-container">
                  <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                    <MaterialIcon name="smart_toy" className="text-[18px]" />
                  </div>
                  <h4 className="text-[14px] font-bold text-on-surface">ត្រូវការជំនួយ?</h4>
                </div>

                <p className="text-[12px] text-on-surface-variant leading-relaxed pl-9">
                  បើសិនអ្នកមានចមងល់ ឬ មិនយល់ត្រង់ចំណុចណា សូមចុចប៊ូតុងខាងក្រោមដើម្បីសួរ AI។
                </p>

                <button 
                  className="ai-help-btn w-full flex items-center justify-center gap-2 bg-primary text-white px-4 py-2.5 rounded-lg text-[12px] font-bold transition-all hover:bg-primary-container active:scale-95 shadow-lg shadow-primary/20 mt-2"
                  onClick={toggleChat}
                >
                  <MaterialIcon name="chat_bubble" className="text-[16px]" />
                  សួរ AI
                </button>
              </div>
            </section>
          </main>

          {/* Developer Section */}
          <section className="px-5 mt-6 mb-6">
            <a href="developer.html" className="group block bg-white/80 backdrop-blur-md p-4 rounded-xl border border-white/50 hover:border-primary/30 transition-all duration-300 shadow-lg shadow-primary/5">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-primary shadow-[0_0_10px_rgba(94,59,219,0.3)]">
                    <img src="../images/jj.jpg" alt="JJ" className="w-full h-full object-cover" />
                  </div>
                  <div className="absolute -bottom-1 -right-1 bg-primary text-white text-[8px] px-1.5 py-0.5 rounded font-bold">Jame</div>
                </div>

                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h4 className="text-[14px] text-on-surface font-bold">about Developer</h4>
                    <MaterialIcon name="chevron_right" className="text-primary text-[16px] group-hover:translate-x-1 transition-transform" />
                  </div>
                  <p className="text-[11px] text-on-surface-variant mt-0.5">Created by <span className="text-primary font-semibold">JJ</span> · Junior Systems Dev</p>
                </div>
              </div>
            </a>
          </section>

          {/* Bottom Navigation */}
          <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto w-full z-50 bg-surface-container-lowest flex justify-around items-center px-4 py-2 rounded-t-xl shadow-[0_-4px_20px_rgba(124,93,250,0.08)] border-t border-surface-container">
            <a className="flex flex-col items-center justify-center text-on-surface-variant px-4 py-1.5 hover:bg-primary/5 rounded-2xl transition-all duration-200" href="10-study-library-dashboard.html">
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-transparent transition-all">
                <MaterialIcon name="home" className="text-[24px]" />
              </div>
              <span className="text-[11px] mt-1"></span>
            </a>

            <a className="flex flex-col items-center justify-center text-on-surface-variant px-4 py-1.5 hover:bg-primary/5 rounded-2xl transition-all duration-200" href="02-study-quizzes.html">
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-transparent transition-all">
                <MaterialIcon name="quiz" className="text-[24px]" />
              </div>
              <span className="text-[11px] mt-1"></span>
            </a>

            <a className="flex flex-col items-center justify-center text-on-surface-variant px-4 py-1.5 hover:bg-primary/5 rounded-2xl transition-all duration-200" href="01-student-profile.html">
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-transparent transition-all">
                <MaterialIcon name="person" className="text-[24px]" />
              </div>
              <span className="text-[11px] mt-1"></span>
            </a>
          </nav>
        </div>
      </div>

      {/* Schedule Modal */}
      {isModalOpen && (
        <div id="schedule-modal" className="fixed inset-0 z-[110] bg-black/50 flex items-end sm:items-center justify-center backdrop-blur-sm transition-opacity">
          <div className="bg-background w-full max-w-md rounded-t-2xl sm:rounded-2xl p-6 shadow-2xl transform transition-transform max-h-[80vh] overflow-hidden flex flex-col">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-[18px] font-bold text-on-surface">បង្កើតផែនការថ្មី</h3>
              <button onClick={closeModal} className="p-2 hover:bg-surface-container rounded-full transition-colors">
                <MaterialIcon name="close" className="text-on-surface-variant" />
              </button>
            </div>

            <form onSubmit={handleScheduleSubmit} className="space-y-4 flex-1 overflow-y-auto">
              <div className="space-y-2">
                <label className="text-[12px] text-on-surface-variant uppercase font-semibold">វិញ្ញាសា</label>
                <select 
                  value={scheduleForm.subject}
                  onChange={(e) => setScheduleForm({...scheduleForm, subject: e.target.value})}
                  required 
                  className="w-full bg-surface-container-low border-none rounded-xl p-4 text-on-surface focus:ring-2 focus:ring-primary outline-none"
                >
                  <option value="" disabled>ជ្រើសរើសវិញ្ញាសា...</option>
                  <option value="គណិតវិទ្យា">គណិតវិទ្យា</option>
                  <option value="រូបវិទ្យា">រូបវិទ្យា</option>
                  <option value="គីមីវិទ្យា">គីមីវិទ្យា</option>
                  <option value="ជីវវិទ្យា">ជីវវិទ្យា</option>
                  <option value="ប្រវត្តិវិទ្យា">ប្រវត្តិវិទ្យា</option>
                  <option value="ភូមិវិទ្យា">ភូមិវិទ្យា</option>
                  <option value="ភាសាខ្មែរ">ភាសាខ្មែរ</option>
                  <option value="ភាសាអង់គ្លេស">ភាសាអង់គ្លេស</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[12px] text-on-surface-variant uppercase font-semibold">ប្រធាន / មេរៀន</label>
                <input 
                  type="text" 
                  value={scheduleForm.topic}
                  onChange={(e) => setScheduleForm({...scheduleForm, topic: e.target.value})}
                  required 
                  placeholder="ឧ. ដេរីវេ, សង្គ្រាមលោក..." 
                  className="w-full bg-surface-container-low border-none rounded-xl p-4 text-on-surface focus:ring-2 focus:ring-primary outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-2">
                  <label className="text-[12px] text-on-surface-variant uppercase font-semibold">កាលបរិច្ឆេទ</label>
                  <input 
                    type="date" 
                    value={scheduleForm.date}
                    onChange={(e) => setScheduleForm({...scheduleForm, date: e.target.value})}
                    required 
                    className="w-full bg-surface-container-low border-none rounded-xl p-4 text-on-surface focus:ring-2 focus:ring-primary outline-none text-sm"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[12px] text-on-surface-variant uppercase font-semibold">ម៉ោង</label>
                  <input 
                    type="time" 
                    value={scheduleForm.time}
                    onChange={(e) => setScheduleForm({...scheduleForm, time: e.target.value})}
                    required 
                    className="w-full bg-surface-container-low border-none rounded-xl p-4 text-on-surface focus:ring-2 focus:ring-primary outline-none text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-2">
                  <label className="text-[12px] text-on-surface-variant uppercase font-semibold">រយៈពេល</label>
                  <select 
                    value={scheduleForm.duration}
                    onChange={(e) => setScheduleForm({...scheduleForm, duration: e.target.value})}
                    className="w-full bg-surface-container-low border-none rounded-xl p-4 text-on-surface focus:ring-2 focus:ring-primary outline-none text-sm"
                  >
                    <option value="30 នាទី">30 នាទី</option>
                    <option value="1 ម៉ោង">1 ម៉ោង</option>
                    <option value="2 ម៉ោង">2 ម៉ោង</option>
                    <option value="3+ ម៉ោង">3+ ម៉ោង</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[12px] text-on-surface-variant uppercase font-semibold">អាទិភាព</label>
                  <select 
                    value={scheduleForm.priority}
                    onChange={(e) => setScheduleForm({...scheduleForm, priority: e.target.value as 'high' | 'medium' | 'low'})}
                    className="w-full bg-surface-container-low border-none rounded-xl p-4 text-on-surface focus:ring-2 focus:ring-primary outline-none text-sm"
                  >
                    <option value="high">ខ្ពស់ (High)</option>
                    <option value="medium">មធ្យម (Medium)</option>
                    <option value="low">ទាប (Low)</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[12px] text-on-surface-variant uppercase font-semibold">ចំណាំផ្ទាល់ខ្លួន (មិនបាច់)</label>
                <textarea 
                  value={scheduleForm.note}
                  onChange={(e) => setScheduleForm({...scheduleForm, note: e.target.value})}
                  rows={2} 
                  placeholder="ឧ. ត្រូវចាំរូបមន្ត..." 
                  className="w-full bg-surface-container-low border-none rounded-xl p-4 text-on-surface focus:ring-2 focus:ring-primary outline-none resize-none"
                />
              </div>

              <button 
                type="submit" 
                className="w-full bg-primary text-white font-bold py-3 rounded-xl shadow-lg shadow-primary/20 active:scale-95 transition-all mt-4"
              >
                រក្សាទុកផែនការ
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Chat Overlay */}
      {isChatOpen && (
        <div id="ai-chat-overlay" className="fixed inset-0 z-[100] bg-background flex flex-col min-h-screen">
          <header className="sticky top-0 z-50 bg-background/80 flex items-center justify-between px-5 py-4 w-full border-b border-surface-variant">
            <div className="flex items-center gap-2">
              <div className="relative">
                <div className="w-10 h-10 rounded-full overflow-hidden bg-primary-fixed flex items-center justify-center">
                  <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD4Bql0FskCFCJiIgIZ2tt3Z5SObnL2wCPja-81YRk2yNwK6nmefGhMMjPldL5IPqd4-jLq6y7qgHMGw2TwFV2Cv6mESWVIOIiFrZnpoW8TUdUW2t4GJ3jRZsyTWVf0S66bOfOew1tvAMu7PyMh7Et_6wUVK6llbvzAGZ6dfp4Pmvwu8xeRz5Tlg-m8phTLN9xwzYhN0UyVBvq8EJ0y49c0YtBKdeHykycATYOJRv7JUqAOiP7__nxBvE3sDXZbzspNqQmkgXusnCSWog" />
                </div>
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-background rounded-full"></div>
              </div>
              <div>
                <h1 className="text-headline-sm text-primary font-bold">JJ-Library</h1>
                <p className="text-label-md text-on-surface-variant flex items-center gap-1">
                  JJ-Assistant is online
                </p>
              </div>
            </div>
            <button onClick={toggleChat} className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-variant/20 transition-all active:scale-95">
              <MaterialIcon name="close" className="text-on-surface-variant" />
            </button>
          </header>

          <main id="chat-messages" className="flex-1 overflow-y-auto px-5 py-6 space-y-6">
            {chatMessages.map((msg) => (
              <div key={msg.id} className={`flex flex-col ${msg.type === 'user' ? 'items-end ml-auto' : 'items-start'} max-w-[85%]`}>
                {msg.type === 'ai' && (
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-label-md font-bold text-on-surface">JJ-Assistant</span>
                    {msg.timestamp && <span className="text-[10px] text-outline">{msg.timestamp}</span>}
                  </div>
                )}
                <div className={`${msg.type === 'user' ? 'bg-primary text-on-primary rounded-tr-none' : 'bg-surface-container-lowest text-on-surface rounded-tl-none border border-outline-variant'} p-4 rounded-2xl`}>
                  <p className="text-body-md leading-relaxed">{msg.content}</p>
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="flex flex-col items-start max-w-[85%]">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-label-md font-bold text-on-surface">JJ-Assistant</span>
                </div>
                <div className="bg-surface-container-lowest px-4 py-2 rounded-2xl rounded-tl-none border border-outline-variant flex gap-1">
                  <div className="typing-dot"></div>
                  <div className="typing-dot"></div>
                  <div className="typing-dot"></div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </main>

          <footer className="chat-footer-container">
            <div className="flex items-center gap-2 px-5 py-2 overflow-x-auto">
              <button className="flex-none px-4 py-1 bg-primary-fixed text-on-primary-fixed text-label-md rounded-full border border-primary/20">Check progress</button>
              <button className="flex-none px-4 py-1 bg-surface-container-lowest text-on-surface-variant text-label-md rounded-full border border-outline-variant">Quiz schedule</button>
            </div>

            <div className="px-5 pb-[env(safe-area-inset-bottom)]">
              <div className="flex items-center gap-2 bg-surface-container-low p-2 rounded-2xl border-2 border-transparent focus-within:border-primary transition-all">
                <input
                  id="chat-input"
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                  placeholder="Type a message..."
                  autoComplete="off"
                  className="flex-1 bg-transparent border-none focus:ring-0 text-body-md text-on-surface py-2 px-2"
                />
                <button onClick={sendMessage} className="w-10 h-10 bg-primary text-on-primary rounded-xl flex items-center justify-center active:scale-90 transition-transform shadow-lg shadow-primary/20">
                  <MaterialIcon name="send" />
                </button>
              </div>
            </div>
          </footer>
        </div>
      )}

      {/* Search Overlay */}
      {isSearchOpen && (
        <div id="search-overlay" className="fixed inset-0 z-[90] bg-background flex flex-col min-h-screen">
          <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-md px-5 py-4 w-full border-b border-surface-variant">
            <div className="flex items-center gap-2">
              <button onClick={toggleSearch} className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-variant/20 transition-all active:scale-95">
                <MaterialIcon name="arrow_back" className="text-on-surface-variant" />
              </button>
              <div className="flex-1 flex items-center gap-2 pb-1 border-b-2 border-transparent focus-within:border-primary transition-all duration-300">
                <MaterialIcon name="search" className="text-outline-variant" />
                <input
                  id="search-input"
                  className="flex-1 bg-transparent border-none focus:ring-0 text-body-md text-on-surface py-2 placeholder:text-outline-variant/50"
                  placeholder="ស្វែងរកមេរៀន ឬ វិញ្ញាសា..."
                  type="text"
                  value={searchQuery}
                  onChange={(e) => handleSearch(e.target.value)}
                />
                {searchQuery && (
                  <button
                    onClick={clearSearch}
                    className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-primary/10 text-primary transition-all"
                  >
                    <MaterialIcon name="close" className="text-[20px]" />
                  </button>
                )}
              </div>
            </div>
          </header>

          <main id="search-results" className="flex-1 overflow-y-auto px-5 py-6 space-y-4">
            {!searchQuery ? (
              <div id="recent-searches" className="space-y-2">
                <h3 className="text-label-lg font-bold text-on-surface-variant mb-2">ការស្វែងរកថ្មីៗ</h3>
                <div className="flex flex-wrap gap-2">
                  {['គណិតវិទ្យា', 'ប្រវត្តិវិទ្យា', 'ភូមិវិទ្យា', 'ភាសាអង់គ្លេស'].map((term, index) => (
                    <button 
                      key={index}
                      onClick={() => handleSearch(term)}
                      className="px-4 py-1 bg-surface-container-lowest text-on-surface-variant text-label-md rounded-full border border-outline-variant hover:border-primary hover:text-primary transition-all"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div id="results-container" className="space-y-4">
                {filteredSubjects.length > 0 && (
                  <div id="subjects-results" className="space-y-2">
                    <h3 className="text-label-lg font-bold text-on-surface">វិញ្ញាសា</h3>
                    {filteredSubjects.map((subject) => (
                      <a 
                        key={subject.id}
                        href={subject.url}
                        className="bg-surface-container-lowest p-4 rounded-xl premium-shadow flex items-center gap-4 hover:scale-[1.02] transition-all duration-200"
                      >
                        <div className={`w-12 h-12 bg-${subject.color}/10 rounded-lg flex items-center justify-center`}>
                          <MaterialIcon name={subject.icon} className={`text-${subject.color} text-[24px]`} />
                        </div>
                        <div className="flex-1">
                          <h4 className="text-[14px] text-on-surface font-bold">{subject.name}</h4>
                          <p className="text-[11px] text-on-surface-variant">{subject.lessons} មេរៀន · {subject.progress}% រួចរាល់</p>
                        </div>
                        <MaterialIcon name="chevron_right" className="text-outline-variant" />
                      </a>
                    ))}
                  </div>
                )}

                {filteredLessons.length > 0 && (
                  <div id="lessons-results" className="space-y-2">
                    <h3 className="text-label-lg font-bold text-on-surface">មេរៀន</h3>
                    {filteredLessons.map((lesson, index) => (
                      <a 
                        key={index}
                        href={lesson.url}
                        className="bg-surface-container-lowest p-4 rounded-xl premium-shadow flex items-center gap-4 hover:scale-[1.02] transition-all duration-200"
                      >
                        <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                          <MaterialIcon name="menu_book" className="text-primary text-[24px]" />
                        </div>
                        <div className="flex-1">
                          <h4 className="text-[14px] text-on-surface font-bold">{lesson.name}</h4>
                          <p className="text-[11px] text-on-surface-variant">{lesson.subject}</p>
                        </div>
                        <MaterialIcon name="chevron_right" className="text-outline-variant" />
                      </a>
                    ))}
                  </div>
                )}

                {filteredSubjects.length === 0 && filteredLessons.length === 0 && (
                  <div id="no-results" className="flex flex-col items-center justify-center py-12 text-center">
                    <MaterialIcon name="search_off" className="text-[64px] text-outline-variant mb-4" />
                    <p className="text-body-lg text-on-surface-variant">មិនមានលទ្ធផល</p>
                    <p className="text-label-md text-outline mt-2">សូមព្យាយាមស្វែងរកជាមួយពាក្យផ្សេង</p>
                  </div>
                )}
              </div>
            )}
          </main>
        </div>
      )}
    </>
  );
};

export default StudyLibraryDashboard;
