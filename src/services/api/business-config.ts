import { http } from '../http';
import type {
  BusinessConfig,
  UpdateBusinessConfigPayload,
} from '../../types/domain';

export async function getBusinessConfig() {
  const { data } = await http.get<BusinessConfig>('/business-config');
  return data;
}

export async function updateBusinessConfig(payload: UpdateBusinessConfigPayload) {
  const { data } = await http.patch<BusinessConfig>('/business-config', payload);
  return data;
}
