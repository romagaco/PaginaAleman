import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { McerSection } from './components/McerSection';
import { PhoneticsSection } from './components/PhoneticsSection';
import { LessonsSection } from './components/LessonsSection';
import { GrammarLabSection } from './components/GrammarLabSection';
import { ExercisesSection } from './components/ExercisesSection';
import { TutorModal } from './components/TutorModal';
import { Footer } from './components/Footer';
import {
  DEFAULT_EXERCISES,
  loadPersistedState,
  savePersistedState,
  type ExerciseProgressMap,
  type PersistedAppState,
} from './utils/storage';

export function App() {
  const [appState, setAppState] = useState<PersistedAppState>(() => loadPersistedState());
  const [tutorOpen, setTutorOpen] = useState(false);

  useEffect(() => {
    savePersistedState(appState);
  }, [appState]);

  const handleToggleLang = () => {
    setAppState((prev) => ({
      ...prev,
      lang: prev.lang === 'es' ? 'de' : 'es',
    }));
  };

  const handleToggleLearnedChunk = (id: number) => {
    setAppState((prev) => {
      const exists = prev.learnedChunks.includes(id);
      return {
        ...prev,
        learnedChunks: exists
          ? prev.learnedChunks.filter((x) => x !== id)
          : [...prev.learnedChunks, id],
      };
    });
  };

  const handleRecordGenderAnswer = (isCorrect: boolean) => {
    setAppState((prev) => ({
      ...prev,
      genderTrainerScore: {
        correct: prev.genderTrainerScore.correct + (isCorrect ? 1 : 0),
        total: prev.genderTrainerScore.total + 1,
      },
    }));
  };

  const handleUpdateExercises = (
    updater: (prev: ExerciseProgressMap) => ExerciseProgressMap,
  ) => {
    setAppState((prev) => ({
      ...prev,
      exercises: updater(prev.exercises),
    }));
  };

  const handleResetExercises = () => {
    setAppState((prev) => ({
      ...prev,
      exercises: DEFAULT_EXERCISES,
    }));
  };

  return (
    <>
      <Navbar
        lang={appState.lang}
        onToggleLang={handleToggleLang}
        onOpenTutor={() => setTutorOpen(true)}
      />

      <main>
        <HeroSection lang={appState.lang} />
        <McerSection lang={appState.lang} />
        <PhoneticsSection lang={appState.lang} />
        <GrammarLabSection
          lang={appState.lang}
          genderScore={appState.genderTrainerScore}
          onRecordGenderAnswer={handleRecordGenderAnswer}
        />
        <LessonsSection
          lang={appState.lang}
          learnedChunks={appState.learnedChunks}
          onToggleLearnedChunk={handleToggleLearnedChunk}
        />
        <ExercisesSection
          lang={appState.lang}
          progress={appState.exercises}
          onUpdateProgress={handleUpdateExercises}
          onResetAll={handleResetExercises}
        />
      </main>

      <Footer />

      <TutorModal open={tutorOpen} onClose={() => setTutorOpen(false)} />
    </>
  );
}

export default App;
