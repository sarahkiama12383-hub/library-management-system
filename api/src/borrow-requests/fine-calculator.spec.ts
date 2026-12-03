import { calculateFine } from './fine-calculator';

describe('calculateFine', () => {
  it('returns 0 when returned on or before the due date', () => {
      const dueDate = new Date('2026-12-10T00:00:00.000Z');
          const onTimeReturn = new Date('2026-12-10T00:00:00.000Z');
              const earlyReturn = new Date('2026-12-07T00:00:00.000Z');

                  expect(calculateFine(dueDate, onTimeReturn, 5)).toBe(0);
                      expect(calculateFine(dueDate, earlyReturn, 5)).toBe(0);
                        });

                          it('computes a positive fine when returned after the due date', () => {
                              const dueDate = new Date('2026-12-10T00:00:00.000Z');
                                  const lateReturn = new Date('2026-12-13T00:00:00.000Z'); // 3 days late

                                      expect(calculateFine(dueDate, lateReturn, 5)).toBe(15);
                                        });
                                        });
                                        