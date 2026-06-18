import { useState, useEffect, useCallback } from 'react';
import type { Workout, Exercise, WorkoutSet } from '../types';

const STORAGE_KEY = 'workout-tracker-data';

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

function loadWorkouts(): Workout[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

function saveWorkouts(workouts: Workout[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(workouts));
}

export function useWorkouts() {
  const [workouts, setWorkouts] = useState<Workout[]>(loadWorkouts);

  useEffect(() => {
    saveWorkouts(workouts);
  }, [workouts]);

  const getOrCreateTodayWorkout = useCallback((): Workout => {
    const today = new Date().toISOString().split('T')[0];
    const existing = workouts.find(w => w.date === today);
    if (existing) return existing;

    const newWorkout: Workout = { id: generateId(), date: today, exercises: [] };
    setWorkouts(prev => [newWorkout, ...prev]);
    return newWorkout;
  }, [workouts]);

  const updateWorkout = useCallback((workoutId: string, updater: (w: Workout) => Workout) => {
    setWorkouts(prev => prev.map(w => w.id === workoutId ? updater(w) : w));
  }, []);

  const addExercise = useCallback((workoutId: string, name: string) => {
    const exercise: Exercise = {
      id: generateId(),
      name,
      sets: [{ id: generateId(), weight: null, reps: null, completed: false }],
    };
    updateWorkout(workoutId, w => ({ ...w, exercises: [...w.exercises, exercise] }));
  }, [updateWorkout]);

  const addSet = useCallback((workoutId: string, exerciseId: string) => {
    updateWorkout(workoutId, w => ({
      ...w,
      exercises: w.exercises.map(e => {
        if (e.id !== exerciseId) return e;
        const lastSet = e.sets[e.sets.length - 1];
        const newSet: WorkoutSet = {
          id: generateId(),
          weight: lastSet?.weight ?? null,
          reps: lastSet?.reps ?? null,
          completed: false,
        };
        return { ...e, sets: [...e.sets, newSet] };
      }),
    }));
  }, [updateWorkout]);

  const updateSet = useCallback((workoutId: string, exerciseId: string, setId: string, updates: Partial<WorkoutSet>) => {
    updateWorkout(workoutId, w => ({
      ...w,
      exercises: w.exercises.map(e =>
        e.id !== exerciseId ? e : {
          ...e,
          sets: e.sets.map(s => s.id !== setId ? s : { ...s, ...updates }),
        }
      ),
    }));
  }, [updateWorkout]);

  const removeSet = useCallback((workoutId: string, exerciseId: string, setId: string) => {
    updateWorkout(workoutId, w => ({
      ...w,
      exercises: w.exercises.map(e =>
        e.id !== exerciseId ? e : { ...e, sets: e.sets.filter(s => s.id !== setId) }
      ).filter(e => e.sets.length > 0),
    }));
  }, [updateWorkout]);

  const removeExercise = useCallback((workoutId: string, exerciseId: string) => {
    updateWorkout(workoutId, w => ({
      ...w,
      exercises: w.exercises.filter(e => e.id !== exerciseId),
    }));
  }, [updateWorkout]);

  const deleteWorkout = useCallback((workoutId: string) => {
    setWorkouts(prev => prev.filter(w => w.id !== workoutId));
  }, []);

  return {
    workouts,
    getOrCreateTodayWorkout,
    addExercise,
    addSet,
    updateSet,
    removeSet,
    removeExercise,
    deleteWorkout,
  };
}
