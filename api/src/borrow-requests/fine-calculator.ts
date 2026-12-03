export function calculateFine(
      dueDate: Date | string,
        returnDate: Date | string,
          ratePerDay: number,
          ): number {
            if (ratePerDay <= 0) {
                return 0;
                  }

                    const due = new Date(dueDate);
                      const returned = new Date(returnDate);

                        if (Number.isNaN(due.getTime()) || Number.isNaN(returned.getTime())) {
                            return 0;
                              }

                                const msPerDay = 1000 * 60 * 60 * 24;
                                  const diffDays = Math.ceil((returned.getTime() - due.getTime()) / msPerDay);

                                    if (diffDays <= 0) {
                                        return 0;
                                          }

                                            return Number((diffDays * ratePerDay).toFixed(2));
                                            }
                                            
)