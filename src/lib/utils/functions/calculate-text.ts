export default function calculateBackgroundLuminosity(date: Date) {
  const currentHour = date.getHours();

  if (currentHour === 12) {
    return 0.2478;
  }
  
  if (currentHour < 6 || currentHour >= 19) {
    return 0.9851;
  }

  const currentMinute = date.getMinutes();

  if (currentHour < 12) {
    return Math.min(0.2538, 0.9851 - (((12 / currentHour) / 60) * currentMinute));
  }

  return Math.max(0.9791, 0.2478 + (((12 / currentHour) / 60) * currentMinute));
}
