import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import Teams from '../src/components/Teams.js';

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it('loads teams and displays their names, mascots, and member counts', async () => {
  const fetchMock = vi.fn(async () => new Response(JSON.stringify({
    teams: [{ _id: 'team-1', name: 'Octocats', mascot: 'Mona', members: ['user-1', 'user-2'] }],
  }), { status: 200 }));
  vi.stubGlobal('fetch', fetchMock);

  render(<Teams />);

  expect(await screen.findByText(/Octocats/)).toBeInTheDocument();
  expect(screen.getByText(/Mona/)).toBeInTheDocument();
  expect(screen.getByText(/2 members/)).toBeInTheDocument();
  expect(fetchMock).toHaveBeenCalledWith('/api/teams');
});
