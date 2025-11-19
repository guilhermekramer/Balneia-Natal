/**
 * Format date from YYYY-MM-DD to DD/MM/YYYY (Brazilian format)
 * @param dateString Date in YYYY-MM-DD format
 * @returns Date in DD/MM/YYYY format
 */
export function formatDate(dateString: string): string {
  const [year, month, day] = dateString.split('-');
  return `${day}/${month}/${year}`;
}

/**
 * Get API date range (from 1 month ago to today)
 * @returns Object with dataInicial and dataFinal in YYYY-MM-DD format
 */
export function getAPIDateRange(): { dataInicial: string; dataFinal: string } {
  const today = new Date();
  const oneMonthAgo = new Date(today);
  oneMonthAgo.setMonth(today.getMonth() - 1);

  return {
    dataInicial: formatDateForAPI(oneMonthAgo),
    dataFinal: formatDateForAPI(today)
  };
}

/**
 * Format date to YYYY-MM-DD for API
 * @param date Date object
 * @returns Date string in YYYY-MM-DD format
 */
function formatDateForAPI(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Get relative time description (e.g., "hoje", "ontem", "X dias atrás")
 * @param dateString Date in YYYY-MM-DD format
 * @returns Relative time description in Portuguese
 */
export function getRelativeTime(dateString: string): string {
  const date = new Date(dateString + 'T00:00:00');
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const diffTime = today.getTime() - date.getTime();
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return 'hoje';
  if (diffDays === 1) return 'ontem';
  if (diffDays < 7) return `${diffDays} dias atrás`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} semanas atrás`;
  return `${Math.floor(diffDays / 30)} meses atrás`;
}
