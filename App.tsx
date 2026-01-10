
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { 
  Plus, Trash2, FileText, Send, Copy, CheckCircle2, 
  Loader2, Sparkles, BookOpen, Layers, Award, Users, 
  Save, FolderPlus, ChevronRight, LayoutGrid, Settings2,
  GraduationCap, MessageSquare, Info, Smartphone, FileCode,
  Zap, ClipboardList, X
} from 'lucide-react';
import { ClassInfo, StudentRecord, SavedClass, OutputFormat } from './types';
import { generateReport } from './services/geminiService';
import { MINDX_CURRICULUM } from './curriculum';

const STORAGE_KEY = 'mindx_saved_classes_v2';

const DEFAULT_CLASSES: SavedClass[] = [
  {
    id: 'nct-jsa52',
    name: 'NCT-JSA52',
    studentNames: [
      'Lê Thái Sơn',
      'Hoàng Tuấn Nam',
      'Trần Đình Thái Hòa',
      'Nguyễn Đình Đạt',
      'Trần Bảo Nam'
    ]
  }
];

// Mapping helper for auto-detection
const CODE_MAPPING: Record<string, { subjectId: string; levelId: string }> = {
  'JSB': { subjectId: 'web', levelId: 'basic' },
  'JSA': { subjectId: 'web', levelId: 'advance' },
  'JSI': { subjectId: 'web', levelId: 'intermediate' },
  'CSB': { subjectId: 'cs', levelId: 'basic' },
  'CSA': { subjectId: 'cs', levelId: 'advance' },
  'CSI': { subjectId: 'cs', levelId: 'intermediate' },
  'PTB': { subjectId: 'python', levelId: 'basic' },
  'PTA': { subjectId: 'python', levelId: 'advance' },
  'PTI': { subjectId: 'python', levelId: 'intermediate' },
  'GB':  { subjectId: 'gamemaker', levelId: 'basic' },
  'GA':  { subjectId: 'gamemaker', levelId: 'advance' },
  'GI':  { subjectId: 'gamemaker', levelId: 'intermediate' },
  'SCB': { subjectId: 'scratch', levelId: 'basic' },
  'SCA': { subjectId: 'scratch', levelId: 'advance' },
  'SCI': { subjectId: 'scratch', levelId: 'intermediate' },
};

const App: React.FC = () => {
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>(MINDX_CURRICULUM[0].id);
  const [selectedLevelId, setSelectedLevelId] = useState<string>(MINDX_CURRICULUM[0].levels[0].id);
  
  const [savedClasses, setSavedClasses] = useState<SavedClass[]>([]);
  const [selectedSavedClassId, setSelectedSavedClassId] = useState<string>('');
  const [outputFormat, setOutputFormat] = useState<OutputFormat>('zalo');
  const [autoDetected, setAutoDetected] = useState<boolean>(false);

  // New state for quick import
  const [showPasteModal, setShowPasteModal] = useState<boolean>(false);
  const [pasteContent, setPasteContent] = useState<string>('');

  const [classInfo, setClassInfo] = useState<ClassInfo>({
    className: '',
    subjectName: '',
    sessionNumber: '1',
    lessonContent: ''
  });

  const [students, setStudents] = useState<StudentRecord[]>([
    { id: '1', name: '', notes: '' }
  ]);

  const [report, setReport] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [copySuccess, setCopySuccess] = useState<boolean>(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Load saved classes
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setSavedClasses(JSON.parse(stored));
      } catch (e) {
        setSavedClasses(DEFAULT_CLASSES);
      }
    } else {
      setSavedClasses(DEFAULT_CLASSES);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_CLASSES));
    }
  }, []);

  // Auto-detect subject based on class name
  useEffect(() => {
    const className = classInfo.className.toUpperCase();
    let found = false;
    
    for (const code in CODE_MAPPING) {
      if (className.includes(code)) {
        const { subjectId, levelId } = CODE_MAPPING[code];
        setSelectedSubjectId(subjectId);
        setSelectedLevelId(levelId);
        found = true;
        break;
      }
    }
    
    if (found) {
      setAutoDetected(true);
      const timer = setTimeout(() => setAutoDetected(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [classInfo.className]);

  // Derived Curriculum Data
  const currentSubject = useMemo(() => 
    MINDX_CURRICULUM.find(s => s.id === selectedSubjectId), 
  [selectedSubjectId]);

  const currentLevel = useMemo(() => 
    currentSubject?.levels.find(l => l.id === selectedLevelId), 
  [currentSubject, selectedLevelId]);

  // Sync session content
  useEffect(() => {
    if (currentLevel) {
      const session = currentLevel.sessions.find(s => s.number === parseInt(classInfo.sessionNumber));
      if (session) {
        setClassInfo(prev => ({ 
          ...prev, 
          subjectName: `${currentSubject?.name} (${currentLevel.name})`,
          lessonContent: `Chủ đề: ${session.title}\n\nNội dung bài học:\n${session.content}` 
        }));
      }
    }
  }, [selectedSubjectId, selectedLevelId, classInfo.sessionNumber]);

  const handleSelectSavedClass = (classId: string) => {
    setSelectedSavedClassId(classId);
    if (!classId) return;

    const targetClass = savedClasses.find(c => c.id === classId);
    if (targetClass) {
      setClassInfo(prev => ({ ...prev, className: targetClass.name }));
      const newStudents = targetClass.studentNames.map((name, index) => ({
        id: `saved-${Date.now()}-${index}`,
        name,
        notes: ''
      }));
      setStudents(newStudents);
    }
  };

  const handleSaveCurrentAsClass = () => {
    const name = classInfo.className.trim() || prompt("Nhập tên lớp để lưu:");
    if (!name) return;

    const studentNames = students.map(s => s.name).filter(n => n.trim() !== '');
    if (studentNames.length === 0) {
      alert("Danh sách học sinh không được để trống.");
      return;
    }

    const newClass: SavedClass = {
      id: Date.now().toString(),
      name: name,
      studentNames
    };

    const updated = [newClass, ...savedClasses.filter(c => c.name !== name)];
    setSavedClasses(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    setSelectedSavedClassId(newClass.id);
    setClassInfo(prev => ({ ...prev, className: name }));
  };

  const handleDeleteClass = (id: string) => {
    if (confirm("Xóa lớp này khỏi danh sách lưu trữ?")) {
      const updated = savedClasses.filter(c => c.id !== id);
      setSavedClasses(updated);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      if (selectedSavedClassId === id) setSelectedSavedClassId('');
    }
  };

  const handleAddStudent = () => {
    setStudents([...students, { id: Date.now().toString(), name: '', notes: '' }]);
    setTimeout(() => {
      if (scrollRef.current) {
        scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
      }
    }, 100);
  };

  const handleQuickImport = () => {
    const names = pasteContent.split('\n').map(n => n.trim()).filter(n => n !== '');
    if (names.length === 0) {
      setShowPasteModal(false);
      return;
    }

    const newStudents: StudentRecord[] = names.map((name, index) => ({
      id: `import-${Date.now()}-${index}`,
      name,
      notes: ''
    }));

    // If only one empty student exists, replace it, otherwise append
    if (students.length === 1 && !students[0].name && !students[0].notes) {
      setStudents(newStudents);
    } else {
      setStudents([...students, ...newStudents]);
    }

    setPasteContent('');
    setShowPasteModal(false);
  };

  const updateStudent = (id: string, field: 'name' | 'notes', value: string) => {
    setStudents(students.map(s => s.id === id ? { ...s, [field]: value } : s));
  };

  const handleGenerate = async () => {
    if (!classInfo.className || !classInfo.subjectName) {
      alert("Vui lòng nhập tên lớp và chọn môn học!");
      return;
    }
    
    setIsGenerating(true);
    setReport('');
    try {
      const generatedReport = await generateReport({ classInfo, students, format: outputFormat });
      setReport(generatedReport);
    } catch (error) {
      alert("Lỗi kết nối AI. Vui lòng thử lại sau.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(report);
    setCopySuccess(true);
    setTimeout(() => setCopySuccess(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#fcfdfe] text-slate-900 pb-10 relative">
      {/* Quick Import Modal */}
      {showPasteModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4">
          <div className="bg-white rounded-[32px] shadow-2xl w-full max-w-lg overflow-hidden border border-slate-200">
            <div className="px-8 py-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center">
                  <ClipboardList className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-800">Nhập nhanh học viên</h3>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Mỗi tên một dòng</p>
                </div>
              </div>
              <button 
                onClick={() => setShowPasteModal(false)}
                className="w-8 h-8 flex items-center justify-center text-slate-300 hover:text-slate-500 hover:bg-slate-100 rounded-full transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-8">
              <textarea
                autoFocus
                rows={8}
                placeholder={"Dán danh sách tại đây...\nLê Thái Sơn\nHoàng Tuấn Nam\nTrần Đình Thái Hòa"}
                className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all font-medium text-sm resize-none custom-scrollbar"
                value={pasteContent}
                onChange={(e) => setPasteContent(e.target.value)}
              />
              <div className="flex gap-3 mt-6">
                <button 
                  onClick={() => setShowPasteModal(false)}
                  className="flex-1 px-6 py-3 rounded-xl font-bold text-slate-500 hover:bg-slate-50 transition-all text-sm"
                >
                  Hủy bỏ
                </button>
                <button 
                  onClick={handleQuickImport}
                  className="flex-[2] bg-slate-900 hover:bg-black text-white px-6 py-3 rounded-xl font-bold transition-all shadow-lg active:scale-95 text-sm"
                >
                  Thêm vào danh sách
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Professional Header */}
      <header className="glass-header border-b border-slate-200/60 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-200">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="font-extrabold text-xl text-slate-800 tracking-tight leading-none">MindX Report</h1>
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">AI Teaching Support</span>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 bg-slate-100 rounded-full px-4 py-1.5 border border-slate-200">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
              <span className="text-xs font-bold text-slate-600">AI Model Online</span>
            </div>
            <button
              onClick={handleGenerate}
              disabled={isGenerating}
              className={`flex items-center gap-2.5 px-6 py-3 rounded-xl font-bold transition-all shadow-xl active:scale-95 ${
                isGenerating 
                  ? 'bg-slate-100 text-slate-400 cursor-not-allowed border border-slate-200' 
                  : 'bg-slate-900 hover:bg-black text-white shadow-slate-200 animate-shine'
              }`}
            >
              {isGenerating ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <Sparkles className="w-5 h-5 text-orange-400" />
              )}
              {isGenerating ? 'Đang viết bài...' : 'Tạo báo cáo'}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Form Inputs */}
        <div className="lg:col-span-7 space-y-8">
          
          {/* Class Quick Selection Card */}
          <div className="bg-white rounded-[24px] shadow-sm border border-slate-200/80 p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center">
                  <Users className="w-5 h-5 text-blue-600" />
                </div>
                <h3 className="font-bold text-slate-800 text-lg">Quản lý lớp học</h3>
              </div>
              <button 
                onClick={() => {
                  setSelectedSavedClassId('');
                  setClassInfo(prev => ({...prev, className: ''}));
                  setStudents([{ id: Date.now().toString(), name: '', notes: '' }]);
                }}
                className="text-slate-400 hover:text-slate-600 p-2 transition-colors"
                title="Tạo lớp mới"
              >
                <FolderPlus className="w-5 h-5" />
              </button>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase ml-1">Chọn lớp đã lưu</label>
                <div className="relative group">
                  <select
                    className="w-full pl-4 pr-10 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none bg-slate-50/50 font-semibold text-sm transition-all appearance-none cursor-pointer"
                    value={selectedSavedClassId}
                    onChange={(e) => handleSelectSavedClass(e.target.value)}
                  >
                    <option value="">-- Danh sách lớp --</option>
                    {savedClasses.map(c => (
                      <option key={c.id} value={c.id}>{c.name} ({c.studentNames.length} học sinh)</option>
                    ))}
                  </select>
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                    <ChevronRight className="w-4 h-4 rotate-90" />
                  </div>
                </div>
              </div>

              <div className="flex items-end gap-2">
                <button
                  onClick={handleSaveCurrentAsClass}
                  className="flex-1 bg-emerald-50 text-emerald-600 border border-emerald-100 h-[46px] rounded-xl text-sm font-bold hover:bg-emerald-100 transition-all flex items-center justify-center gap-2 group shadow-sm active:scale-95"
                >
                  <Save className="w-4 h-4 group-hover:scale-110 transition-transform" /> 
                  Lưu cấu trúc lớp
                </button>
                {selectedSavedClassId && (
                  <button
                    onClick={() => handleDeleteClass(selectedSavedClassId)}
                    className="w-[46px] h-[46px] flex items-center justify-center bg-red-50 text-red-500 border border-red-100 rounded-xl hover:bg-red-100 transition-colors"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Curriculum Card */}
          <div className="bg-white rounded-[24px] shadow-sm border border-slate-200/80 p-8 space-y-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-50 rounded-xl flex items-center justify-center">
                  <LayoutGrid className="w-5 h-5 text-orange-600" />
                </div>
                <h3 className="font-bold text-slate-800 text-lg">Thông tin buổi học</h3>
              </div>
              {autoDetected && (
                <div className="flex items-center gap-1.5 bg-orange-50 px-3 py-1 rounded-full border border-orange-100 animate-bounce">
                  <Zap className="w-3.5 h-3.5 text-orange-500 fill-orange-500" />
                  <span className="text-[10px] font-bold text-orange-600 uppercase tracking-tight">Đã nhận diện môn học</span>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase ml-1">Tên lớp báo cáo</label>
                <input
                  type="text"
                  placeholder="VD: NCT-JSA52"
                  className="w-full px-5 py-3 rounded-xl border border-slate-200 focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500 outline-none transition-all font-semibold"
                  value={classInfo.className}
                  onChange={(e) => setClassInfo({...classInfo, className: e.target.value})}
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase ml-1">Môn học</label>
                <div className="relative">
                  <select
                    className="w-full pl-4 pr-10 py-3 rounded-xl border border-slate-200 focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500 outline-none bg-white font-semibold text-sm transition-all appearance-none cursor-pointer"
                    value={selectedSubjectId}
                    onChange={(e) => {
                      setSelectedSubjectId(e.target.value);
                      const sub = MINDX_CURRICULUM.find(s => s.id === e.target.value);
                      if (sub) setSelectedLevelId(sub.levels[0].id);
                    }}
                  >
                    {MINDX_CURRICULUM.map(subject => (
                      <option key={subject.id} value={subject.id}>{subject.name}</option>
                    ))}
                  </select>
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                    <ChevronRight className="w-4 h-4 rotate-90" />
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase ml-1 flex items-center gap-1">
                  <Award className="w-3.5 h-3.5" /> Trình độ
                </label>
                <div className="relative">
                  <select
                    className="w-full pl-4 pr-10 py-3 rounded-xl border border-slate-200 focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500 outline-none bg-white font-semibold text-sm transition-all appearance-none cursor-pointer"
                    value={selectedLevelId}
                    onChange={(e) => setSelectedLevelId(e.target.value)}
                  >
                    {currentSubject?.levels.map(level => (
                      <option key={level.id} value={level.id}>{level.name}</option>
                    ))}
                  </select>
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                    <ChevronRight className="w-4 h-4 rotate-90" />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase ml-1">Buổi số</label>
                <div className="relative">
                  <select
                    className="w-full pl-4 pr-10 py-3 rounded-xl border border-slate-200 focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500 outline-none bg-white font-semibold text-sm transition-all appearance-none cursor-pointer"
                    value={classInfo.sessionNumber}
                    onChange={(e) => setClassInfo({...classInfo, sessionNumber: e.target.value})}
                  >
                    {currentLevel?.sessions.map(session => (
                      <option key={session.number} value={session.number}>Buổi {session.number}: {session.title}</option>
                    ))}
                  </select>
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                    <ChevronRight className="w-4 h-4 rotate-90" />
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase ml-1 flex items-center gap-1">
                <BookOpen className="w-3.5 h-3.5" /> Nội dung chương trình (Tự động)
              </label>
              <textarea
                rows={3}
                readOnly
                className="w-full px-5 py-4 rounded-2xl border border-slate-100 bg-slate-50/80 text-sm font-medium text-slate-600 leading-relaxed outline-none resize-none"
                value={classInfo.lessonContent}
              />
            </div>
          </div>

          {/* Student Feedback List Card */}
          <div className="bg-white rounded-[24px] shadow-sm border border-slate-200/80 overflow-hidden">
            <div className="px-8 py-6 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center">
                  <MessageSquare className="w-5 h-5 text-emerald-600" />
                </div>
                <h3 className="font-bold text-slate-800 text-lg">Nhận xét học viên ({students.length})</h3>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowPasteModal(true)}
                  className="flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl text-xs font-bold transition-all active:scale-95"
                  title="Dán danh sách"
                >
                  <ClipboardList className="w-4 h-4" /> Dán danh sách
                </button>
                <button
                  onClick={handleAddStudent}
                  className="flex items-center gap-2 px-4 py-2 bg-slate-900 hover:bg-black text-white rounded-xl text-xs font-bold transition-all shadow-md active:scale-95"
                >
                  <Plus className="w-4 h-4" /> Thêm bé
                </button>
              </div>
            </div>

            <div className="bg-amber-50 px-8 py-3 border-b border-amber-100 flex items-center gap-2">
               <Info className="w-4 h-4 text-amber-600" />
               <p className="text-xs font-medium text-amber-700">Gợi ý: Chỉ cần điền tên và các ghi chú nhanh, AI sẽ tự biên soạn đoạn văn mượt mà!</p>
            </div>
            
            <div 
              ref={scrollRef}
              className="p-8 space-y-6 max-h-[500px] overflow-y-auto custom-scrollbar"
            >
              {students.map((student, index) => (
                <div key={student.id} className="relative p-6 bg-[#fcfdfe] rounded-2xl border border-slate-100 flex flex-col md:flex-row gap-6 hover:shadow-md hover:border-orange-100 transition-all duration-300">
                  <div className="md:w-1/3 space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                      <span className="w-5 h-5 bg-slate-900 text-white rounded-lg flex items-center justify-center text-[10px] font-mono">{index + 1}</span>
                      Họ và tên
                    </label>
                    <input
                      type="text"
                      placeholder="VD: Lê Thái Sơn"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500 outline-none bg-white transition-all text-sm font-bold placeholder:text-slate-300"
                      value={student.name}
                      onChange={(e) => updateStudent(student.id, 'name', e.target.value)}
                    />
                  </div>
                  <div className="flex-1 space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Ghi chú diễn biến (Tùy chọn)</label>
                    <textarea
                      placeholder="VD: Hăng hái, nắm bài tốt..."
                      rows={1}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500 outline-none bg-white transition-all text-sm font-medium min-h-[46px] resize-none italic placeholder:text-slate-300"
                      value={student.notes}
                      onChange={(e) => updateStudent(student.id, 'notes', e.target.value)}
                    />
                  </div>
                  {students.length > 1 && (
                    <button
                      onClick={() => setStudents(students.filter(s => s.id !== student.id))}
                      className="md:self-center w-10 h-10 flex items-center justify-center text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: AI Output Preview */}
        <div className="lg:col-span-5 lg:sticky lg:top-[104px]">
          <div className="bg-white rounded-[32px] shadow-2xl shadow-slate-200/50 border border-slate-200 overflow-hidden flex flex-col max-h-[calc(100vh-140px)]">
            <div className="bg-slate-900 px-8 pt-6 flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <FileText className="w-5 h-5 text-orange-400" />
                  <span className="text-white font-bold text-sm uppercase tracking-wider">Báo cáo của Giảng viên</span>
                </div>
                {report && (
                  <button
                    onClick={handleCopy}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                      copySuccess ? 'bg-emerald-500 text-white' : 'bg-white/10 text-white hover:bg-white/20'
                    }`}
                  >
                    {copySuccess ? <CheckCircle2 className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    {copySuccess ? 'Đã sao chép' : 'Sao chép'}
                  </button>
                )}
              </div>
              
              {/* Output Format Tabs */}
              <div className="flex bg-white/10 p-1 rounded-xl">
                <button 
                  onClick={() => setOutputFormat('zalo')}
                  className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-bold transition-all ${outputFormat === 'zalo' ? 'bg-white text-slate-900 shadow-lg' : 'text-slate-400 hover:text-white'}`}
                >
                  <Smartphone className="w-3.5 h-3.5" /> Tối ưu Zalo
                </button>
                <button 
                  onClick={() => setOutputFormat('markdown')}
                  className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-bold transition-all ${outputFormat === 'markdown' ? 'bg-white text-slate-900 shadow-lg' : 'text-slate-400 hover:text-white'}`}
                >
                  <FileCode className="w-3.5 h-3.5" /> Markdown (Web)
                </button>
              </div>
            </div>
            
            <div className="flex-1 overflow-y-auto custom-scrollbar p-0 bg-slate-50/50">
              {isGenerating ? (
                <div className="h-[400px] flex flex-col items-center justify-center text-center p-10 space-y-6">
                  <div className="relative">
                    <Loader2 className="w-16 h-16 text-orange-500 animate-spin" />
                    <Sparkles className="w-8 h-8 text-orange-300 absolute -top-2 -right-2 animate-pulse" />
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-bold text-slate-800 text-lg">Đang biên soạn...</h4>
                    <p className="text-sm text-slate-400 font-medium max-w-[280px]">
                      AI đang phân tích các tiêu chí để viết đoạn nhận xét mượt mà nhất.
                    </p>
                  </div>
                </div>
              ) : report ? (
                <div className="p-10 bg-white min-h-full">
                  <div className="report-preview prose prose-slate max-w-none prose-sm sm:prose-base whitespace-pre-wrap text-slate-700 font-medium">
                    {report}
                  </div>
                </div>
              ) : (
                <div className="h-[400px] flex flex-col items-center justify-center text-center p-12 space-y-6">
                  <div className="w-24 h-24 bg-slate-100 rounded-[32px] flex items-center justify-center border-4 border-dashed border-slate-200">
                    <Send className="w-10 h-10 text-slate-300" />
                  </div>
                  <div className="space-y-1">
                    <p className="font-bold text-slate-400">Chưa có nội dung</p>
                    <p className="text-xs text-slate-300 font-medium max-w-[200px] mx-auto">
                      Sau khi tạo, báo cáo sẽ được tối ưu riêng cho {outputFormat === 'zalo' ? 'Zalo' : 'Web/Email'}.
                    </p>
                  </div>
                </div>
              )}
            </div>
            
            {report && (
              <div className="p-6 bg-slate-50 border-t border-slate-200">
                <p className="text-[11px] text-center text-slate-400 font-bold uppercase tracking-widest">
                   Gợi ý: Chỉ cần nhấn "Sao chép" và dán thẳng vào Zalo.
                </p>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Mobile Floating Action */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 md:hidden z-50 w-full px-6">
        <button
          onClick={handleGenerate}
          disabled={isGenerating}
          className="w-full bg-slate-900 text-white font-bold h-14 rounded-2xl flex items-center justify-center gap-3 shadow-2xl active:scale-95 disabled:opacity-50"
        >
          {isGenerating ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5 text-orange-400" />}
          {isGenerating ? 'Đang viết...' : 'Tạo báo cáo ngay'}
        </button>
      </div>
    </div>
  );
};

export default App;
