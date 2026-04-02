import { http } from '../http';
import type {
  Appointment,
  CreateAppointmentPayload,
  RescheduleAppointmentPayload,
} from '../../types/domain';

export async function getAppointments() {
  const { data } = await http.get<Appointment[]>('/appointments');
  return data;
}

export async function getAppointmentsByDate(date: string) {
  const { data } = await http.get<Appointment[]>('/appointments/by-date', {
    params: { date },
  });
  return data;
}

export async function getAppointmentById(id: string) {
  const { data } = await http.get<Appointment>(`/appointments/${id}`);
  return data;
}

export async function cancelAppointment(id: string) {
  const { data } = await http.patch<Appointment>(`/appointments/${id}/cancel`);
  return data;
}

export async function createAppointment(payload: CreateAppointmentPayload) {
  const { data } = await http.post<Appointment>('/appointments', payload);
  return data;
}

export async function rescheduleAppointment(
  id: string,
  payload: RescheduleAppointmentPayload,
) {
  const { data } = await http.patch<Appointment>(
    `/appointments/${id}/reschedule`,
    payload,
  );
  return data;
}
