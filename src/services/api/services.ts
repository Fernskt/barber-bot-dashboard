import { http } from '../http';
import type {
  CreateServicePayload,
  Service,
  UpdateServicePayload,
} from '../../types/domain';

export async function getServices() {
  const { data } = await http.get<Service[]>('/services');
  return data;
}

export async function createService(payload: CreateServicePayload) {
  const { data } = await http.post<Service>('/services', payload);
  return data;
}

export async function updateService(id: string, payload: UpdateServicePayload) {
  const { data } = await http.patch<Service>(`/services/${id}`, payload);
  return data;
}
