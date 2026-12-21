export const taka = (n: number) => `৳${Math.round(n).toLocaleString("en-BD")}`;

export const formatDate = (d: string | Date) =>
  new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

export const harvestPassed = (d: string) => new Date(d).getTime() <= Date.now();
