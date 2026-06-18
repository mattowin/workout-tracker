import { useState } from 'react';
import type { Workout, WorkoutSet } from '../types';
import { ExerciseCard } from './ExerciseCard';
import { ExercisePicker } from './ExercisePicker';

interface WorkoutViewProps {
  workout: Workout;
  onAddExercise: (name: string) => void;
  onAddSet: (exerciseId: string) => void;
  onUpdateSet: (exerciseId: string, setId: string, updates: Partial<WorkoutSet>) => void;
  onRemoveSet: (exerciseId: string, setId: string) => void;
  onRemoveExercise: (exerciseId: string) => void;
}

export function WorkoutView({ workout, onAddExercise, onAddSet, onUpdateSet, onRemoveSet, onRemoveExercise }: WorkoutViewProps) {
  const [showPicker, setShowPicker] = useState(false);

  const totalExercises = workout.exercises.length;
  const totalSets = workout.exercises.reduce((sum, e) => sum + e.sets.filter(s => s.completed).length, 0);
  const totalVolume = workout.exercises.reduce(
    (sum, e) => sum + e.sets.filter(s => s.completed && s.weight && s.reps).reduce((s, set) => s + set.weight! * set.reps!, 0),
    0
  );

  return (
    <div className="workout-view">
      <div className="workout-stats">
        <div className="stat">
          <span className="stat-value">{totalExercises}</span>
          <span className="stat-label">Exercises</span>
        </div>
        <div className="stat">
          <span className="stat-value">{totalSets}</span>
          <span className="stat-label">Sets Done</span>
        </div>
        <div className="stat">
          <span className="stat-value">{totalVolume > 0 ? totalVolume.toLocaleString() : '—'}</span>
          <span className="stat-label">Volume (lbs)</span>
        </div>
      </div>

      {workout.exercises.length === 0 && (
        <div className="empty-state">
          <p>No exercises yet.</p>
          <p>Tap the button below to start logging.</p>
        </div>
      )}

      {workout.exercises.map(exercise => (
        <ExerciseCard
          key={exercise.id}
          exercise={exercise}
          onAddSet={() => onAddSet(exercise.id)}
          onUpdateSet={(setId, updates) => onUpdateSet(exercise.id, setId, updates)}
          onRemoveSet={setId => onRemoveSet(exercise.id, setId)}
          onRemoveExercise={() => onRemoveExercise(exercise.id)}
        />
      ))}

      <button className="add-exercise-btn" onClick={() => setShowPicker(true)}>
        + Add Exercise
      </button>

      {showPicker && (
        <ExercisePicker
          onSelect={name => {
            onAddExercise(name);
            setShowPicker(false);
          }}
          onClose={() => setShowPicker(false)}
        />
      )}
    </div>
  );
}
