import { http } from '../http';
import type {
  CreateStaffPayload,
  SetStaffAvailabilityPayload,
  Staff,
  StaffAvailability,
  UpdateStaffPayload,
} from '../../types/domain';

export async function getStaff() {
  const { data } = await http.get<Staff[]>('/staff');
  return data;
}

export async function getActiveStaff() {
  const { data } = await http.get<Staff[]>('/staff/active');
  return data;
}

export async function createStaff(payload: CreateStaffPayload) {
  const { data } = await http.post<Staff>('/staff', payload);
  return data;
}

export async function updateStaff(id: string, payload: UpdateStaffPayload) {
  const { data } = await http.patch<Staff>(`/staff/${id}`, payload);
  return data;
}

export async function toggleStaffActive(id: string) {
  const { data } = await http.patch<Staff>(`/staff/${id}/toggle-active`);
  return data;
}

export async function getStaffAvailability(staffId: string) {
  const { data } = await http.get<StaffAvailability[]>(
    `/staff/${staffId}/availability`,
  );
  return data;
}

export async function setStaffAvailability(
  staffId: string,
  payload: SetStaffAvailabilityPayload,
) {
  const { data } = await http.put<StaffAvailability[]>(
    `/staff/${staffId}/availability`,
    payload,
  );
  return data;
}
