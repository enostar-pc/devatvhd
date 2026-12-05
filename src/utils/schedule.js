const DAY_NAMES = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];

export const getIstDate = () => {
  return new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }));
};

export const getIstDayName = () => {
  return DAY_NAMES[getIstDate().getDay()];
};

export const parseTimeToMinutes = (timeStr = '') => {
  const match = String(timeStr).trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!match) return 0;
  let h = parseInt(match[1], 10);
  const m = parseInt(match[2], 10);
  const period = match[3].toUpperCase();
  if (period === 'PM' && h !== 12) h += 12;
  if (period === 'AM' && h === 12) h = 0;
  return h * 60 + m;
};

export const filterScheduleByDay = (schedule = [], dayName = getIstDayName()) => {
  const target = String(dayName).toLowerCase();
  return (schedule || [])
    .filter((item) => {
      if (Array.isArray(item.days) && item.days.length > 0) {
        return item.days.map((d) => d.toLowerCase()).includes(target);
      }
      if (Array.isArray(item.excludeDays) && item.excludeDays.length > 0) {
        return !item.excludeDays.map((d) => d.toLowerCase()).includes(target);
      }
      return true;
    })
    .sort((a, b) => parseTimeToMinutes(a.time) - parseTimeToMinutes(b.time));
};
