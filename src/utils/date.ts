import dayjs from 'dayjs';

export function formatDateTime(value: string) {
  return dayjs(value).format('DD/MM/YYYY HH:mm');
}

export function formatDate(value: string) {
  return dayjs(value).format('DD/MM/YYYY');
}

export function formatTime(value: string) {
  return dayjs(value).format('HH:mm');
}

export function toApiDate(value: Date | string) {
  return dayjs(value).format('YYYY-MM-DD');
}

export function startOfTodayDate() {
  return dayjs().format('YYYY-MM-DD');
}
