export const formatNumber = (n) => Number(n).toLocaleString('en-IN');
export const formatINR = (n) => '₹' + formatNumber(n);
