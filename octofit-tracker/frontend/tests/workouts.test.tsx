import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import Workouts from '../src/components/Workouts.js';

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it('displays a workout suggestion and its reason for the demo user', async () => {
  const fetchMock = vi.fn(async () => new Response(JSON.stringify({
    suggestions: [{ _id: 'workout-1', title: 'Intervals', focus: 'endurance', minutes: 30, difficulty: 'moderate', reason: 'Supports your endurance goal.' }],
  }), { status: 200 }));
  vi.stubGlobal('fetch', fetchMock);

  render(<Workouts />);

  expect(await screen.findByText('Intervals')).toBeInTheDocument();
  expect(screen.getByText('Supports your endurance goal.')).toBeInTheDocument();
  expect(screen.getByText(/30 minutes/)).toBeInTheDocument();
  expect(screen.getByText(/mona@example\.com/)).toBeInTheDocument();
  expect(fetchMock).toHaveBeenCalledWith('/api/workouts/suggestions/mona%40example.com');
});
