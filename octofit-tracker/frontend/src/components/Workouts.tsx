import { useEffect, useState } from 'react';
import { getJson } from '../api/client.js';

type WorkoutSuggestion = {
  _id?: string;
  title: string;
  focus?: string;
  minutes?: number;
  difficulty?: string;
  reason: string;
};

type WorkoutsState =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'success'; suggestions: WorkoutSuggestion[] };

const demoUserEmail = 'mona@example.com';

export default function Workouts() {
  const [state, setState] = useState<WorkoutsState>({ status: 'loading' });

  useEffect(() => {
    let active = true;
    getJson<{ suggestions: WorkoutSuggestion[] }>(`/api/workouts/suggestions/${encodeURIComponent(demoUserEmail)}`)
      .then(({ suggestions }) => {
        if (active) setState({ status: 'success', suggestions });
      })
      .catch(() => {
        if (active) setState({ status: 'error' });
      });
    return () => { active = false; };
  }, []);

  return (
    <section className="card h-100">
      <div className="card-body">
        <h2 className="h4">Workout suggestions</h2>
        <p>Recommendations for {demoUserEmail} based on activity patterns.</p>
        {state.status === 'loading' && <p role="status">Loading workout suggestions...</p>}
        {state.status === 'error' && <p role="alert">Unable to load workout suggestions.</p>}
        {state.status === 'success' && (
          state.suggestions.length === 0
            ? <p>No workout suggestions yet.</p>
            : <ul>{state.suggestions.map((suggestion, index) => (
              <li key={suggestion._id ?? index}>
                <h3 className="h6">{suggestion.title}</h3>
                {suggestion.focus && <p>Focus: {suggestion.focus}</p>}
                {suggestion.minutes !== undefined && <p>{suggestion.minutes} minutes</p>}
                {suggestion.difficulty && <p>Difficulty: {suggestion.difficulty}</p>}
                <p>{suggestion.reason}</p>
              </li>
            ))}</ul>
        )}
      </div>
    </section>
  );
}
