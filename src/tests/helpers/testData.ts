export type Goal = {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  completed: boolean;
  createdAt: string;
};

export const sampleGoals: Goal[] = [
  {
    id: '1',
    title: 'Learn React',
    description: 'Hooks and components',
    dueDate: '2099-12-31',
    completed: false,
    createdAt: '2026-01-01T00:00:00.000Z',
  },
  {
    id: '2',
    title: 'Ship App',
    description: 'Deploy production build',
    dueDate: '2099-11-30',
    completed: true,
    createdAt: '2026-01-02T00:00:00.000Z',
  },
];

export const longText = 'A'.repeat(1000);
