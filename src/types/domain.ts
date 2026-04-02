export type AppointmentStatus = 'confirmed' | 'cancelled' | 'pending' | string;

export interface Customer {
  id: string;
  phone: string;
  name: string | null;
  notes: string | null;
  lastServiceId: string | null;
  lastStaffId: string | null;
  createdAt: string;
}

export interface CustomerWithHistory extends Customer {
  lastService: Service | null;
  lastStaff: Staff | null;
  appointments: Appointment[];
}

export interface UpdateCustomerNotesPayload {
  notes: string;
}

export interface Service {
  id: string;
  name: string;
  durationMinutes: number;
  price: number;
  createdAt: string;
  avgRating?: number | null;
  totalRatings?: number;
}

export interface Staff {
  id: string;
  name: string;
  active: boolean;
  createdAt: string;
  avgRating?: number | null;
  totalRatings?: number;
}

export interface Appointment {
  id: string;
  customerId: string;
  serviceId: string;
  staffId: string;
  startsAt: string;
  status: AppointmentStatus;
  createdAt: string;
  reminder24hSentAt?: string | null;
  reminder2hSentAt?: string | null;
  feedbackSentAt?: string | null;
  rating?: number | null;
  customer: Customer;
  service: Service;
  staff: Staff;
}

export interface BusinessConfig {
  id: string;
  businessName: string;
  welcomeMessage?: string | null;
  address?: string | null;
  phone?: string | null;
  bookingWindowDays: number;
  openingHours?: Record<string, string> | null;
  closedDays?: string[] | null;
  bookingSlots?: Record<string, string[]> | null;
  createdAt: string;
  updatedAt: string;
}

export interface StaffAvailability {
  id: string;
  staffId: string;
  dayOfWeek: number;
  isAvailable: boolean;
  startTime: string | null;
  endTime: string | null;
  createdAt: string;
}

export interface SetStaffAvailabilityPayload {
  schedules: Array<{
    dayOfWeek: number;
    isAvailable: boolean;
    startTime?: string | null;
    endTime?: string | null;
  }>;
}

export interface CreateStaffPayload {
  name: string;
  active?: boolean;
}

export interface UpdateStaffPayload {
  name?: string;
  active?: boolean;
}

export interface CreateServicePayload {
  name: string;
  durationMinutes: number;
  price: number;
}

export interface UpdateServicePayload {
  name?: string;
  durationMinutes?: number;
  price?: number;
}

export interface UpdateBusinessConfigPayload {
  businessName?: string;
  welcomeMessage?: string;
  address?: string;
  phone?: string;
  bookingWindowDays?: number;
  openingHours?: Record<string, string>;
  closedDays?: string[];
  bookingSlots?: Record<string, string[]>;
}

export interface CreateAppointmentPayload {
  customerName: string;
  customerPhone: string;
  serviceId: string;
  staffId: string;
  date: string;
  time: string;
}

export interface RescheduleAppointmentPayload {
  date: string;
  time: string;
}
