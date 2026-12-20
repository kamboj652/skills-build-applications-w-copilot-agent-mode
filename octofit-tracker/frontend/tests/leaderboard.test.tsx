import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen, within } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import Leaderboard from '../src/components/Leaderboard.js';

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it('loads and displays ranked team scores', async () => {
  const fetchMock = vi.fn(async () => new Response(JSON.stringify({
    leaderboard: [
      { teamName: 'Octocats', totalPoints: 90, rank: 1 },
      { teamName: 'Robocats', totalPoints: 45, rank: 2 },
    ],
  }), { status: 200 }));
  vi.stubGlobal('fetch', fetchMock);

  render(<Leaderboard />);

  await screen.findByText('Octocats');
  const rows = screen.getAllByRole('row');
  expect(within(rows[1]).getByText('1')).toBeInTheDocument();
  expect(within(rows[1]).getByText('Octocats')).toBeInTheDocument();
  expect(within(rows[1]).getByText('90')).toBeInTheDocument();
  expect(within(rows[2]).getByText('2')).toBeInTheDocument();
  expect(within(rows[2]).getByText('Robocats')).toBeInTheDocument();
  expect(within(rows[2]).getByText('45')).toBeInTheDocument();
  expect(fetchMock).toHaveBeenCalledWith('/api/leaderboard');
});
