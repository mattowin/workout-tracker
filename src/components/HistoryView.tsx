import type { Workout } from '../types';

interface HistoryViewProps {
  workouts: Workout[];
  onSelect: (workout: Workout) => void;
  onDelete: (workoutId: string) => void;
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr + 'T12:00:00');
  const today = new Date();
  const todayStr = today.toISOString().split('T')[0];
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayStr = yesterday.toISOString().split('T')[0];

  if (dateStr === todayStr) return 'Today';
  if (dateStr === yesterdayStr) return 'Yesterday';

  return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
}

export function HistoryView({ workouts, onSelect, onDelete }: HistoryViewProps) {
  if (workouts.length === 0) {
    return (
      <div className="history-empty">
        <p>No workout history yet.</p>
        <p>Start a workout to begin tracking.</p>
      </div>
    );
  }

  return (
    <div className="history-view">
      {workouts.map(workout => {
        const totalSets = workout.exercises.reduce((sum, e) => sum + e.sets.filter(s => s.completed).length, 0);
        const totalVolume = workout.exercises.reduce(
          (sum, e) => sum + e.sets.filter(s => s.completed && s.weight && s.reps).reduce((s, set) => s + set.weight! * set.reps!, 0),
          0
        );

        return (
          <div key={workout.id} className="history-card" onClick={() => onSelect(workout)}>
            <div className="history-card-header">
              <span className="history-date">{formatDate(workout.date)}</span>
              <button
                className="history-delete"
                onClick={e => { e.stopPropagation(); onDelete(workout.id); }}
                aria-label="Delete workout"
              >
                🗑
              </button>
            </div>
            <div className="history-exercises">
              {workout.exercises.map(e => e.name).join(', ') || 'Empty workout'}
            </div>
            <div className="history-stats">
              <span>{workout.exercises.length} exercises</span>
              <span>{totalSets} sets</span>
              {totalVolume > 0 && <span>{totalVolume.toLocaleString()} lbs</span>}
            </div>
          </div>
        );
      })}
    </div>
  );
}
