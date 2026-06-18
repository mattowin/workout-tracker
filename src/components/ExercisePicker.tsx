import { useState, useMemo } from 'react';
import { EXERCISE_TEMPLATES } from '../data/exercises';
import type { MuscleGroup } from '../types';

interface ExercisePickerProps {
  onSelect: (name: string) => void;
  onClose: () => void;
}

const MUSCLE_GROUPS: { key: MuscleGroup | 'all'; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'chest', label: 'Chest' },
  { key: 'back', label: 'Back' },
  { key: 'shoulders', label: 'Shoulders' },
  { key: 'arms', label: 'Arms' },
  { key: 'legs', label: 'Legs' },
  { key: 'core', label: 'Core' },
];

export function ExercisePicker({ onSelect, onClose }: ExercisePickerProps) {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<MuscleGroup | 'all'>('all');

  const filtered = useMemo(() => {
    return EXERCISE_TEMPLATES.filter(e => {
      const matchesSearch = e.name.toLowerCase().includes(search.toLowerCase());
      const matchesGroup = filter === 'all' || e.muscleGroup === filter;
      return matchesSearch && matchesGroup;
    });
  }, [search, filter]);

  const handleCustom = () => {
    if (search.trim()) {
      onSelect(search.trim());
    }
  };

  return (
    <div className="picker-overlay" onClick={onClose}>
      <div className="picker-sheet" onClick={e => e.stopPropagation()}>
        <div className="picker-header">
          <h2>Add Exercise</h2>
          <button className="picker-close" onClick={onClose}>✕</button>
        </div>

        <input
          type="text"
          className="picker-search"
          placeholder="Search or type custom exercise..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          autoFocus
        />

        <div className="picker-filters">
          {MUSCLE_GROUPS.map(g => (
            <button
              key={g.key}
              className={`filter-chip ${filter === g.key ? 'active' : ''}`}
              onClick={() => setFilter(g.key)}
            >
              {g.label}
            </button>
          ))}
        </div>

        <div className="picker-list">
          {search.trim() && !filtered.some(e => e.name.toLowerCase() === search.toLowerCase()) && (
            <button className="picker-item custom" onClick={handleCustom}>
              + Add "{search.trim()}" as custom exercise
            </button>
          )}
          {filtered.map(e => (
            <button key={e.name} className="picker-item" onClick={() => onSelect(e.name)}>
              <span className="picker-item-name">{e.name}</span>
              <span className="picker-item-group">{e.muscleGroup}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
