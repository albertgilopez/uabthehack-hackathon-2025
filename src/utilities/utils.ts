import { getLocale } from "@/paraglide/runtime";

export const getDateTime = (datetime: Date | string) =>{
  const date = new Date(datetime);

  const dayName = date.toLocaleDateString(getLocale(), { weekday: 'long' });

  const dayNumber = date.getDate();

  const monthName = date.toLocaleDateString(getLocale(), { month: 'long' });

  let hours = date.getHours();
  const minutes = date.getMinutes();
  const period = hours >= 12 ? 'PM' : 'AM';

  hours = hours % 12;
  if (hours === 0) hours = 12;

  const minutesStr = minutes.toString().padStart(2, '0');
  const time = `${hours}:${minutesStr} ${period}`;

  return { dayName, dayNumber, monthName, time };
}
