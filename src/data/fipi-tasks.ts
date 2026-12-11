import { FIPI_TASKS_PART1, type FipiTask, type TutorStep } from './fipi-tasks-part1';
import { FIPI_TASKS_PART2 } from './fipi-tasks-part2';
import { FIPI_TASKS_ARCHIVE } from './fipi-tasks-archive';

export type { FipiTask, TutorStep };

export const FIPI_TASKS: FipiTask[] = [
  ...FIPI_TASKS_PART1,
  ...FIPI_TASKS_PART2,
  ...FIPI_TASKS_ARCHIVE,
].sort((a, b) => a.fipiLine - b.fipiLine || b.year - a.year);

export function getFipiTaskById(id: string): FipiTask | undefined {
  return FIPI_TASKS.find((t) => t.id === id);
}

export function getFipiTasksByLine(line: number): FipiTask[] {
  return FIPI_TASKS.filter((t) => t.fipiLine === line);
}
