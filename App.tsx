import React, { useState } from 'react';
import { AppState, CourseContent, GroundingMetadata } from './types';
import { generatePillars, generateVariations, generateCourse } from './services/geminiService';
import { InputStep } from './components/InputStep';
import { SelectionStep } from './components/SelectionStep';
import { CourseView } from './components/CourseView';
import { Loading } from './components/Loading';

export default function App() {
  const [state, setState] = useState<AppState>({
    step: 'input',
    topic: '',
    pillars: [],
    selectedPillar: null,
    variations: [],
    selectedVariation: null,
    course: null,
    groundingMetadata: null,
    isLoading: false,
    error: null,
  });

  const handleTopicSubmit = async (topic: string) => {
    setState(prev => ({ ...prev, isLoading: true, error: null, topic }));
    try {
      const { data, grounding } = await generatePillars(topic);
      setState(prev => ({
        ...prev,
        step: 'pillars',
        pillars: data.pillars,
        groundingMetadata: grounding || null,
        isLoading: false
      }));
    } catch (error) {
      console.error(error);
      setState(prev => ({ ...prev, isLoading: false, error: 'Error generando temas. Intenta de nuevo.' }));
    }
  };

  const handlePillarSelect = async (pillar: string) => {
    setState(prev => ({ ...prev, isLoading: true, error: null, selectedPillar: pillar }));
    try {
      const { data, grounding } = await generateVariations(pillar, state.topic);
      setState(prev => ({
        ...prev,
        step: 'variations',
        variations: data.variations,
        groundingMetadata: grounding || null,
        isLoading: false
      }));
    } catch (error) {
       console.error(error);
      setState(prev => ({ ...prev, isLoading: false, error: 'Error generando variaciones. Intenta de nuevo.' }));
    }
  };

  const handleVariationSelect = async (variation: string) => {
    setState(prev => ({ ...prev, isLoading: true, error: null, selectedVariation: variation }));
    try {
      const { data, grounding } = await generateCourse(variation, state.selectedPillar!, state.topic);
      // Validate data minimal structure
      if (!data.modules || !data.quiz) throw new Error("Invalid course data structure");
      
      setState(prev => ({
        ...prev,
        step: 'course',
        course: data as CourseContent,
        groundingMetadata: grounding || null,
        isLoading: false
      }));
    } catch (error) {
       console.error(error);
      setState(prev => ({ ...prev, isLoading: false, error: 'Error creando el curso. Intenta de nuevo.' }));
    }
  };

  const handleBackToVariations = () => {
    setState(prev => ({ ...prev, step: 'variations', course: null }));
  };

  const handleBackToPillars = () => {
     setState(prev => ({ ...prev, step: 'pillars', variations: [], selectedPillar: null }));
  };
  
  const handleReset = () => {
     setState({
        step: 'input',
        topic: '',
        pillars: [],
        selectedPillar: null,
        variations: [],
        selectedVariation: null,
        course: null,
        groundingMetadata: null,
        isLoading: false,
        error: null,
     });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-200">
      {/* Navbar placeholder if needed, mostly for aesthetics */}
      <nav className="border-b border-slate-200 bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <button onClick={handleReset} className="flex items-center space-x-2 group">
             <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-lg shadow-md group-hover:shadow-lg transition-all">C</div>
             <span className="font-bold text-xl tracking-tight text-slate-800 group-hover:text-blue-600 transition-colors">CursoAPP</span>
          </button>
          <div className="text-sm text-slate-400 font-medium">
             AI Guided Learning
          </div>
        </div>
      </nav>

      <main className="py-12">
        {state.error && (
            <div className="max-w-lg mx-auto mb-8 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg text-center animate-in fade-in slide-in-from-top-4">
                {state.error}
                <button onClick={() => setState(s => ({...s, error: null}))} className="ml-4 underline hover:text-red-900">Cerrar</button>
            </div>
        )}

        {state.step === 'input' && (
          <InputStep onSubmit={handleTopicSubmit} isLoading={state.isLoading} />
        )}

        {state.step === 'pillars' && (
          <SelectionStep
            title="Estructura Principal"
            subtitle={`Selecciona un pilar fundamental para tu curso sobre "${state.topic}".`}
            items={state.pillars}
            onSelect={handlePillarSelect}
            onBack={handleReset}
            isLoading={state.isLoading}
            groundingMetadata={state.groundingMetadata}
          />
        )}

        {state.step === 'variations' && (
          <SelectionStep
            title="Enfoque Específico"
            subtitle={`Elige una lección clave dentro de "${state.selectedPillar}" para desarrollar.`}
            items={state.variations}
            onSelect={handleVariationSelect}
            onBack={handleBackToPillars}
            isLoading={state.isLoading}
            groundingMetadata={state.groundingMetadata}
          />
        )}
      </main>

      {/* Course view takes over full screen mostly, so we render it conditionally outside main constraints if needed, or inside */}
      {state.step === 'course' && state.course && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-50">
           {state.isLoading ? (
             <div className="h-full flex items-center justify-center">
               <Loading message="Finalizando detalles del curso..." />
             </div>
           ) : (
             <CourseView 
               course={state.course} 
               onBack={handleBackToVariations} 
               groundingMetadata={state.groundingMetadata}
             />
           )}
        </div>
      )}
    </div>
  );
}
