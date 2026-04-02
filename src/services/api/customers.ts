import { http } from '../http';
import type {
  CustomerWithHistory,
  UpdateCustomerNotesPayload,
} from '../../types/domain';

export async function getCustomers() {
  const { data } = await http.get<CustomerWithHistory[]>('/customers');
  return data;
}

export async function getCustomerById(id: string) {
  const { data } = await http.get<CustomerWithHistory>(`/customers/${id}`);
  return data;
}

export async function updateCustomerNotes(
  id: string,
  payload: UpdateCustomerNotesPayload,
) {
  const { data } = await http.patch<CustomerWithHistory>(
    `/customers/${id}/notes`,
    payload,
  );
  return data;
}
