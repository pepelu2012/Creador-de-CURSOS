import React, { useState } from 'react';
import { 
  Book, 
  ChevronLeft, 
  GraduationCap, 
  Layout, 
  Menu, 
  PlayCircle,
  BarChart2,
  CheckCircle,
  XCircle,
  RefreshCw
} from 'lucide-react';
import { CourseContent, CourseModule, QuizQuestion, GroundingMetadata } from '../types';
import { GroundingSources } from './GroundingSources';
import ReactMarkdown from 'react-markdown';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell
} from 'recharts';

interface Props {
  course: CourseContent;
  onBack: () => void;
  groundingMetadata: GroundingMetadata | null;
}

const THEME_COLORS: Record<string, string> = {
  indigo: 'text-indigo-600 bg-indigo-50 border-indigo-200 hover:bg-indigo-100',
  emerald: 'text-emerald-600 bg-emerald-50 border-emerald-200 hover:bg-emerald-100',
  rose: 'text-rose-600 bg-rose-50 border-rose-200 hover:bg-rose-100',
  amber: 'text-amber-600 bg-amber-50 border-amber-200 hover:bg-amber-100',
  blue: 'text-blue-600 bg-blue-50 border-blue-200 hover:bg-blue-100',
  slate: 'text-slate-600 bg-slate-50 border-slate-200 hover:bg-slate-100',
};

const THEME_BG: Record<string, string> = {
  indigo: 'bg-indigo-600',
  emerald: 'bg-emerald-600',
  rose: 'bg-rose-600',
  amber: 'bg-amber-600',
  blue: 'bg-blue-600',
  slate: 'bg-slate-600',
};

export const CourseView: React.FC<Props> = ({ course, onBack, groundingMetadata }) => {
  const [activeTab, setActiveTab] = useState<number>(0);
  const [showQuiz, setShowQuiz] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const themeClass = THEME_COLORS[course.themeColor] || THEME_COLORS.indigo;
  const themeBgClass = THEME_BG[course.themeColor] || THEME_BG.indigo;

  const handleQuizSubmit = () => {
    setQuizSubmitted(true);
  };

  const resetQuiz = () => {
    setQuizAnswers({});
    setQuizSubmitted(false);
  };

  const calculateScore = () => {
    let score = 0;
    course.quiz.forEach((q, idx) => {
      if (quizAnswers[idx] === q.correctAnswerIndex) score++;
    });
    return score;
  };

  const renderChart = (module: CourseModule) => {
    if (!module.chart) return null;
    
    const { type, data, title } = module.chart;
    const colors = ['#4f46e5', '#10b981', '#f59e0b', '#ef4444'];

    return (
      <div className="my-8 p-6 bg-white rounded-xl shadow-sm border border-slate-100">
        <h4 className="text-lg font-semibold mb-4 text-slate-800">{title}</h4>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            {type === 'bar' ? (
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="label" fontSize={12} />
                <YAxis fontSize={12} />
                <Tooltip />
                <Bar dataKey="value" fill={colors[0]} radius={[4, 4, 0, 0]} />
              </BarChart>
            ) : type === 'line' ? (
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="label" fontSize={12} />
                <YAxis fontSize={12} />
                <Tooltip />
                <Line type="monotone" dataKey="value" stroke={colors[1]} strokeWidth={2} />
              </LineChart>
            ) : (
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  fill="#8884d8"
                  paddingAngle={5}
                  dataKey="value"
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            )}
          </ResponsiveContainer>
        </div>
      </div>
    );
  };

  if (showQuiz) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8 animate-in zoom-in-50 duration-300">
         <button 
          onClick={() => setShowQuiz(false)}
          className="flex items-center text-slate-500 hover:text-slate-800 mb-6"
        >
          <ChevronLeft className="w-5 h-5 mr-1" />
          Volver al contenido
        </button>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className={`${themeBgClass} p-8 text-white`}>
            <h2 className="text-3xl font-bold flex items-center">
              <GraduationCap className="w-8 h-8 mr-3" />
              Evaluación Final
            </h2>
            <p className="mt-2 opacity-90">Pon a prueba lo que has aprendido en este curso.</p>
          </div>

          <div className="p-8 space-y-8">
            {course.quiz.map((q, idx) => (
              <div key={idx} className="space-y-4">
                <h3 className="text-xl font-semibold text-slate-800">{idx + 1}. {q.question}</h3>
                <div className="space-y-2">
                  {q.options.map((option, optIdx) => {
                    const isSelected = quizAnswers[idx] === optIdx;
                    const isCorrect = q.correctAnswerIndex === optIdx;
                    
                    let btnClass = "w-full text-left p-4 rounded-lg border transition-all duration-200 flex justify-between items-center ";
                    
                    if (quizSubmitted) {
                      if (isCorrect) btnClass += "bg-green-50 border-green-200 text-green-800";
                      else if (isSelected && !isCorrect) btnClass += "bg-red-50 border-red-200 text-red-800";
                      else btnClass += "bg-slate-50 border-slate-200 text-slate-400";
                    } else {
                      if (isSelected) btnClass += `bg-blue-50 border-blue-400 text-blue-800 ring-1 ring-blue-400`;
                      else btnClass += "bg-white border-slate-200 hover:bg-slate-50 hover:border-slate-300 text-slate-700";
                    }

                    return (
                      <button
                        key={optIdx}
                        onClick={() => !quizSubmitted && setQuizAnswers({...quizAnswers, [idx]: optIdx})}
                        disabled={quizSubmitted}
                        className={btnClass}
                      >
                        <span>{option}</span>
                        {quizSubmitted && isCorrect && <CheckCircle className="w-5 h-5 text-green-600" />}
                        {quizSubmitted && isSelected && !isCorrect && <XCircle className="w-5 h-5 text-red-600" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="p-6 bg-slate-50 border-t border-slate-100 flex justify-end items-center space-x-4">
            {quizSubmitted ? (
               <div className="flex items-center space-x-4 w-full justify-between">
                 <div className="text-lg font-bold">
                   Tu puntuación: <span className={calculateScore() === course.quiz.length ? 'text-green-600' : 'text-blue-600'}>{calculateScore()} / {course.quiz.length}</span>
                 </div>
                 <button
                  onClick={resetQuiz}
                  className="px-6 py-2 bg-slate-200 text-slate-700 font-semibold rounded-lg hover:bg-slate-300 transition-colors flex items-center"
                >
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Intentar de nuevo
                </button>
               </div>
            ) : (
              <button
                onClick={handleQuizSubmit}
                disabled={Object.keys(quizAnswers).length !== course.quiz.length}
                className={`px-8 py-3 rounded-lg font-bold text-white shadow-lg transition-transform transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed ${themeBgClass}`}
              >
                Enviar Respuestas
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  const activeModule = course.modules[activeTab];

  return (
    <div className="min-h-screen bg-slate-50 pb-12">
      {/* Header */}
      <div className={`relative ${themeBgClass} text-white pb-24`}>
        <div className="max-w-5xl mx-auto px-4 py-8">
           <button 
              onClick={onBack}
              className="flex items-center text-white/80 hover:text-white mb-6 transition-colors"
            >
              <ChevronLeft className="w-5 h-5 mr-1" />
              Generar otro curso
            </button>
          
          <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">{course.title}</h1>
          <p className="text-lg md:text-xl text-white/90 max-w-3xl leading-relaxed">
            {course.description}
          </p>
        </div>
        {/* Decorative wave or shape could go here */}
      </div>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto px-4 -mt-16">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden min-h-[600px] flex flex-col md:flex-row">
          
          {/* Sidebar Navigation */}
          <div className="w-full md:w-64 bg-slate-50 border-r border-slate-200 flex-shrink-0">
            <div className="p-4 border-b border-slate-200">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center">
                <Menu className="w-3 h-3 mr-2" />
                Módulos
              </h3>
            </div>
            <div className="overflow-x-auto md:overflow-y-auto max-h-[calc(100vh-300px)] scrollbar-hide flex md:flex-col">
              {course.modules.map((module, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveTab(idx)}
                  className={`flex-shrink-0 w-64 md:w-full text-left p-4 border-b border-slate-100 transition-colors relative ${
                    activeTab === idx ? 'bg-white text-slate-900 font-semibold' : 'text-slate-500 hover:bg-slate-100'
                  }`}
                >
                  {activeTab === idx && (
                    <div className={`absolute left-0 top-0 bottom-0 w-1 ${themeBgClass}`}></div>
                  )}
                  <span className="text-xs text-slate-400 block mb-1">Módulo {idx + 1}</span>
                  <span className="block truncate">{module.title}</span>
                </button>
              ))}
              
              <button
                onClick={() => setShowQuiz(true)}
                className="flex-shrink-0 w-64 md:w-full text-left p-4 mt-auto border-t border-slate-200 hover:bg-yellow-50 transition-colors group"
              >
                <span className="flex items-center font-semibold text-slate-700 group-hover:text-yellow-700">
                  <GraduationCap className="w-5 h-5 mr-2 text-yellow-500" />
                  Evaluación Final
                </span>
              </button>
            </div>
          </div>

          {/* Content Area */}
          <div className="flex-1 p-8 md:p-12 overflow-y-auto">
            {activeModule && (
              <div className="animate-in fade-in slide-in-from-right-4 duration-300">
                <div className="flex items-center space-x-2 text-sm font-medium text-slate-400 mb-2">
                  <Layout className="w-4 h-4" />
                  <span>Módulo {activeTab + 1} de {course.modules.length}</span>
                </div>
                <h2 className="text-3xl font-bold text-slate-900 mb-6">{activeModule.title}</h2>
                
                {/* Dynamic Image */}
                <div className="relative h-64 w-full rounded-xl overflow-hidden mb-8 shadow-md">
                   {/* Using seed for deterministic but varied images */}
                  <img 
                    src={`https://picsum.photos/seed/${activeModule.imageSeed}-${activeTab}/800/400`} 
                    alt={activeModule.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end">
                    <div className="p-6 text-white">
                      <p className="font-medium flex items-center">
                        <PlayCircle className="w-5 h-5 mr-2" />
                        Lección Interactiva
                      </p>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="prose prose-slate prose-lg max-w-none">
                  <ReactMarkdown>{activeModule.content}</ReactMarkdown>
                </div>

                {/* Chart Visualization */}
                {activeModule.chart && (
                  <div className="mt-12">
                     <div className="flex items-center space-x-2 mb-4">
                        <BarChart2 className="w-5 h-5 text-slate-400" />
                        <span className="text-sm font-bold text-slate-400 uppercase tracking-wider">Datos Clave</span>
                     </div>
                     {renderChart(activeModule)}
                  </div>
                )}
                
                <div className="mt-12 pt-8 border-t border-slate-100 flex justify-between">
                  <button 
                    onClick={() => setActiveTab(Math.max(0, activeTab - 1))}
                    disabled={activeTab === 0}
                    className="px-4 py-2 text-slate-500 hover:text-slate-800 disabled:opacity-30 disabled:hover:text-slate-500 font-medium transition-colors"
                  >
                    Anterior
                  </button>
                   <button 
                    onClick={() => {
                      if (activeTab < course.modules.length - 1) {
                        setActiveTab(activeTab + 1);
                      } else {
                        setShowQuiz(true);
                      }
                    }}
                    className={`px-6 py-2 rounded-lg text-white font-medium shadow-md transition-transform transform active:scale-95 ${themeBgClass}`}
                  >
                    {activeTab === course.modules.length - 1 ? 'Ir al Quiz' : 'Siguiente Lección'}
                  </button>
                </div>
              </div>
            )}
            
            <GroundingSources metadata={groundingMetadata} />
          </div>
        </div>
      </div>
    </div>
  );
};
