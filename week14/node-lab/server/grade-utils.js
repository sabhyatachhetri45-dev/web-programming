// Week 14 Part 2 · Practice Challenge (page 13): the grading rules.
// Shared by grades.js (Node) and the calculator on the coursework page (browser).

export const GRADE_SCALE = [
  { grade: 'A', min: 90 },
  { grade: 'B', min: 80 },
  { grade: 'C', min: 70 },
  { grade: 'D', min: 60 },
  { grade: 'F', min: 0 },
];

export function average(scores) {
  const total = scores.reduce((sum, score) => sum + score, 0);
  // One decimal place, e.g. 93.3, so the report stays readable.
  return Math.round((total / scores.length) * 10) / 10;
}

// The scale is ordered from the top, so the first boundary reached wins.
export function letterGrade(avg) {
  return GRADE_SCALE.find(({ min }) => avg >= min).grade;
}

export function isValidScore(score) {
  return Number.isFinite(score) && score >= 0 && score <= 100;
}

export function gradeStudents(students) {
  return students.map(({ name, scores }) => {
    const avg = average(scores);
    return { name, scores, average: avg, grade: letterGrade(avg) };
  });
}
