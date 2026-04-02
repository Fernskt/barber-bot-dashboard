import { BusinessConfig, UpdateBusinessConfigPayload } from '../types/domain';
import { WEEK_DAYS } from './constants';

export interface BusinessConfigFormValues {
  businessName: string;
  welcomeMessage: string;
  address: string;
  phone: string;
  bookingWindowDays: number;
  schedule: Record<
    string,
    {
      isClosed: boolean;
      openingHour: string;
      slots: string[];
    }
  >;
}

export function buildBusinessConfigFormValues(
  config?: BusinessConfig | null,
): BusinessConfigFormValues {
  const closedDays = new Set(config?.closedDays ?? []);
  const openingHours = config?.openingHours ?? {};
  const bookingSlots = config?.bookingSlots ?? {};

  const schedule = WEEK_DAYS.reduce<BusinessConfigFormValues['schedule']>(
    (accumulator, day) => {
      accumulator[day.key] = {
        isClosed: closedDays.has(day.key),
        openingHour: openingHours[day.key] ?? '',
        slots: bookingSlots[day.key] ?? [],
      };

      return accumulator;
    },
    {},
  );

  return {
    businessName: config?.businessName ?? '',
    welcomeMessage: config?.welcomeMessage ?? '',
    address: config?.address ?? '',
    phone: config?.phone ?? '',
    bookingWindowDays: config?.bookingWindowDays ?? 30,
    schedule,
  };
}

export function buildBusinessConfigPayload(
  values: BusinessConfigFormValues,
): UpdateBusinessConfigPayload {
  const openingHours: Record<string, string> = {};
  const bookingSlots: Record<string, string[]> = {};
  const closedDays: string[] = [];

  for (const day of WEEK_DAYS) {
    const current = values.schedule[day.key];

    if (current.isClosed) {
      closedDays.push(day.key);
      continue;
    }

    if (current.openingHour.trim()) {
      openingHours[day.key] = current.openingHour.trim();
    }

    if (current.slots.length > 0) {
      bookingSlots[day.key] = current.slots.map((slot) => slot.trim());
    }
  }

  return {
    businessName: values.businessName.trim(),
    welcomeMessage: values.welcomeMessage.trim(),
    address: values.address.trim(),
    phone: values.phone.trim(),
    bookingWindowDays: Number(values.bookingWindowDays),
    openingHours,
    closedDays,
    bookingSlots,
  };
}
