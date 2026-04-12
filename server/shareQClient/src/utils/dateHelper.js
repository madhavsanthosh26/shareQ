export const calculateEndTime = (minutes) => {
  const now = new Date();
  return new Date(now.getTime() + minutes * 60000).toISOString();
};