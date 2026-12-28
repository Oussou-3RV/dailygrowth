import type { Goal, Habit, Task } from '@/models';
import { fromDateKey } from '@/services/dates';
import { computeGoalProgress, formatGoalProgress } from '@/services/goal-progress';
import { buildGoal, buildHabit, buildTask, completeOn } from '@/test-utils/builders';

const TODAY = fromDateKey('2026-12-28');

type Data = { goal?: Partial<Goal>; habits?: Habit[]; tasks?: Task[]; dates?: string[] };

/** Par défaut, l'objectif dure 10 jours : du 27 décembre au 5 janvier compris. */
function progressOf({ goal, habits = [], tasks = [], dates = [] }: Data) {
  return computeGoalProgress(buildGoal(goal), habits, tasks, completeOn(dates), TODAY);
}

describe('computeGoalProgress', () => {
  const habit = buildHabit({ goalId: 'goal' });

  it('vaut null si rien n’est associé à l’objectif', () => {
    expect(progressOf({ habits: [buildHabit()], tasks: [buildTask()] })).toBeNull();
  });

  it('vaut 1 pour un objectif terminé', () => {
    expect(progressOf({ goal: { isCompleted: true } })).toBe(1);
  });

  it('compte les tâches associées', () => {
    const tasks = [
      buildTask({ goalId: 'goal', isDone: true }),
      buildTask({ goalId: 'goal' }),
      buildTask({ isDone: true }),
    ];
    expect(progressOf({ tasks })).toBe(0.5);
  });

  it('additionne séances et tâches', () => {
    const tasks = [buildTask({ goalId: 'goal', isDone: true })];
    expect(progressOf({ habits: [habit], tasks, dates: ['2026-12-27'] })).toBeCloseTo(2 / 11);
  });

  it('ignore les séances d’avant l’objectif', () => {
    expect(progressOf({ habits: [habit], dates: ['2026-12-20', '2026-12-27'] })).toBeCloseTo(0.1);
  });

  it('s’arrête à l’échéance', () => {
    const goal = { targetDate: '2026-12-27' };
    expect(progressOf({ goal, habits: [habit], dates: ['2026-12-27', '2026-12-28'] })).toBe(1);
  });

  it('vaut 0 si l’échéance précède la création', () => {
    expect(progressOf({ goal: { targetDate: '2026-12-20' }, habits: [habit] })).toBe(0);
  });
});

it.each([
  [0, '0 %'],
  [0.003, '< 1 %'],
  [0.01, '1 %'],
  // 0.29 * 100 donne 28,999… : l'affichage ne doit pas tomber à 28 %.
  [0.29, '29 %'],
  [0.999, '99 %'],
  [1, '100 %'],
])('formatGoalProgress(%p) donne « %s »', (progress, expected) => {
  expect(formatGoalProgress(progress)).toBe(expected);
});
