// The seeker reports reach and engagement. The sponsor reports sales.
// Reports must be sorted newest first and include reportedBy.role.
export function combineReports(reports) {
  const seeker = reports.find((r) => r.reportedBy.role === 'SEEKER');
  // Reports saved before the split could hold sales from the seeker, so use those only if the sponsor has not reported.
  const sales = reports.find((r) => r.reportedBy.role === 'SPONSOR') ?? reports.find((r) => r.reportedSales > 0);
  return {
    reach: seeker ? seeker.reach : null,
    engagement: seeker ? seeker.engagement : null,
    reportedSales: sales ? sales.reportedSales : null,
  };
}
