import type { Exercise, WorkoutSet } from '../types';
import { SetRow } from './SetRow';

interface ExerciseCardProps {
  exercise: Exercise;
  onAddSet: () => void;
  onUpdateSet: (setId: string, updates: Partial<WorkoutSet>) => void;
  onRemoveSet: (setId: string) => void;
  onRemoveExercise: () => void;
}

export function ExerciseCard({ exercise, onAddSet, onUpdateSet, onRemoveSet, onRemoveExercise }: ExerciseCardProps) {
  const completedSets = exercise.sets.filter(s => s.completed).length;
  const totalVolume = exercise.sets
    .filter(s => s.completed && s.weight && s.reps)
    .reduce((sum, s) => sum + (s.weight! * s.reps!), 0);

  return (
    <div className="exercise-card">
      <div className="exercise-header">
        <div className="exercise-title">
          <h3>{exercise.name}</h3>
          <span className="exercise-meta">
            {completedSets}/{exercise.sets.length} sets
            {totalVolume > 0 && ` · ${totalVolume.toLocaleString()} lbs`}
          </span>
        </div>
        <button className="exercise-remove" onClick={onRemoveExercise} aria-label="Remove exercise">
          ✕
        </button>
      </div>

      <div className="set-header">
        <span className="set-number">Set</span>
        <span className="set-field-label">Weight</span>
        <span className="set-separator-space" />
        <span className="set-field-label">Reps</span>
        <span className="set-check-space" />
        <span className="set-remove-space" />
      </div>

      <div className="sets-list">
        {exercise.sets.map((set, i) => (
          <SetRow
            key={set.id}
            set={set}
            index={i}
            onUpdate={updates => onUpdateSet(set.id, updates)}
            onRemove={() => onRemoveSet(set.id)}
          />
        ))}
      </div>

      <button className="add-set-btn" onClick={onAddSet}>
        + Add Set
      </button>
    </div>
  );
}
