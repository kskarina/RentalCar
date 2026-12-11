export const formatNumber = (value: number): string =>
  String(value).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
