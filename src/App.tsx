import { useState, useEffect } from 'react';
import { useWorkouts } from './hooks/useWorkouts';
import { WorkoutView } from './components/WorkoutView';
import { HistoryView } from './components/HistoryView';
import type { Workout } from './types';
import './App.css';

type Tab = 'workout' | 'history';

function App() {
  const {
    workouts,
    getOrCreateTodayWorkout,
    addExercise,
    addSet,
    updateSet,
    removeSet,
    removeExercise,
    deleteWorkout,
  } = useWorkouts();

  const [tab, setTab] = useState<Tab>('workout');
  const [activeWorkout, setActiveWorkout] = useState<Workout | null>(null);

  useEffect(() => {
    if (tab === 'workout' && !activeWorkout) {
      setActiveWorkout(getOrCreateTodayWorkout());
    }
  }, [tab, activeWorkout, getOrCreateTodayWorkout]);

  useEffect(() => {
    if (activeWorkout) {
      const updated = workouts.find(w => w.id === activeWorkout.id);
      if (updated) setActiveWorkout(updated);
    }
  }, [workouts, activeWorkout]);

  const handleSelectHistory = (workout: Workout) => {
    setActiveWorkout(workout);
    setTab('workout');
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Workout Tracker</h1>
        <span className="header-date">
          {activeWorkout
            ? new Date(activeWorkout.date + 'T12:00:00').toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })
            : ''}
        </span>
      </header>

      <main className="app-main">
        {tab === 'workout' && activeWorkout && (
          <WorkoutView
            workout={activeWorkout}
            onAddExercise={name => addExercise(activeWorkout.id, name)}
            onAddSet={exerciseId => addSet(activeWorkout.id, exerciseId)}
            onUpdateSet={(exerciseId, setId, updates) => updateSet(activeWorkout.id, exerciseId, setId, updates)}
            onRemoveSet={(exerciseId, setId) => removeSet(activeWorkout.id, exerciseId, setId)}
            onRemoveExercise={exerciseId => removeExercise(activeWorkout.id, exerciseId)}
          />
        )}
        {tab === 'history' && (
          <HistoryView
            workouts={workouts}
            onSelect={handleSelectHistory}
            onDelete={deleteWorkout}
          />
        )}
      </main>

      <nav className="app-nav">
        <button type="button" className={`nav-btn ${tab === 'workout' ? 'active' : ''}`} onClick={() => { setTab('workout'); setActiveWorkout(null); }}>
          <span className="nav-icon">🏋️</span>
          <span className="nav-label">Workout</span>
        </button>
        <button type="button" className={`nav-btn ${tab === 'history' ? 'active' : ''}`} onClick={() => setTab('history')}>
          <span className="nav-icon">📋</span>
          <span className="nav-label">History</span>
        </button>
      </nav>
    </div>
  );
}

export default App;
