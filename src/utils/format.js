/** Formats a number with Indian digit grouping, e.g. 12450 -> 12,450 */
export const formatNumber = (n) => Number(n).toLocaleString('en-IN');
