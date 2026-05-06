// src/features/results/helpers/grade.calculator.ts

/**
 * CONCEPT: Pure Functions
 * A pure function has no side effects and always returns the same
 * output for the same input. This makes it trivially testable.
 * The grade calculator is pure — it just maps a number to a grade.
 *
 * Nigerian WAEC/NECO Grading Scale (used in SS1-SS3):
 * A1: 75-100 (Excellent)
 * B2: 70-74  (Very Good)
 * B3: 65-69  (Good)
 * C4: 60-64  (Credit)
 * C5: 55-59  (Credit)
 * C6: 50-54  (Credit)
 * D7: 45-49  (Pass)
 * E8: 40-44  (Pass)
 * F9: 0-39   (Fail)
 */

export interface GradeResult {
  grade: string;
  remark: string;
  isPassing: boolean;
}

export function computeGrade(total: number): GradeResult {
  if (total >= 75) return { grade: 'A1', remark: 'Excellent', isPassing: true };
  if (total >= 70) return { grade: 'B2', remark: 'Very Good', isPassing: true };
  if (total >= 65) return { grade: 'B3', remark: 'Good', isPassing: true };
  if (total >= 60) return { grade: 'C4', remark: 'Credit', isPassing: true };
  if (total >= 55) return { grade: 'C5', remark: 'Credit', isPassing: true };
  if (total >= 50) return { grade: 'C6', remark: 'Credit', isPassing: true };
  if (total >= 45) return { grade: 'D7', remark: 'Pass', isPassing: true };
  if (total >= 40) return { grade: 'E8', remark: 'Pass', isPassing: true };
  return { grade: 'F9', remark: 'Fail', isPassing: false };
}

export function computeTotal(ca1: number, ca2: number, exam: number): number {
  // Validate score boundaries (defensive programming)
  const safeCa1 = Math.min(Math.max(ca1, 0), 20);
  const safeCa2 = Math.min(Math.max(ca2, 0), 20);
  const safeExam = Math.min(Math.max(exam, 0), 60);
  return safeCa1 + safeCa2 + safeExam;
}
