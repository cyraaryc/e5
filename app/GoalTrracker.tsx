import { hasCrate, Puzzle } from "../core/puzzle.ts";

export function GoalTracker({ puzzle }: { puzzle: Puzzle }) {
  const filled =
    puzzle.layout.goals.filter((goal) => hasCrate(puzzle, goal)).length;
  const total = puzzle.layout.goals.length;
  return (
    <div>
      Goals: {filled} / {total}
    </div>
  );
}
