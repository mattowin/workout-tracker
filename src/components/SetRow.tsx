import type { WorkoutSet } from '../types';

interface SetRowProps {
  set: WorkoutSet;
  index: number;
  onUpdate: (updates: Partial<WorkoutSet>) => void;
  onRemove: () => void;
}

export function SetRow({ set, index, onUpdate, onRemove }: SetRowProps) {
  return (
    <div className={`set-row ${set.completed ? 'set-completed' : ''}`}>
      <span className="set-number">{index + 1}</span>

      <div className="set-field">
        <input
          type="number"
          inputMode="decimal"
          placeholder="—"
          value={set.weight ?? ''}
          onChange={e => onUpdate({ weight: e.target.value ? Number(e.target.value) : null })}
          className="set-input"
        />
        <span className="set-unit">lbs</span>
      </div>

      <span className="set-separator">×</span>

      <div className="set-field">
        <input
          type="number"
          inputMode="numeric"
          placeholder="—"
          value={set.reps ?? ''}
          onChange={e => onUpdate({ reps: e.target.value ? Number(e.target.value) : null })}
          className="set-input"
        />
        <span className="set-unit">reps</span>
      </div>

      <button
        className={`set-check ${set.completed ? 'checked' : ''}`}
        onClick={() => onUpdate({ completed: !set.completed })}
        aria-label={set.completed ? 'Mark incomplete' : 'Mark complete'}
      >
        {set.completed ? '✓' : '○'}
      </button>

      <button className="set-remove" onClick={onRemove} aria-label="Remove set">
        ×
      </button>
    </div>
  );
}
