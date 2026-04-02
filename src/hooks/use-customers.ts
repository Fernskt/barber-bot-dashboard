import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  getCustomers,
  getCustomerById,
  updateCustomerNotes,
} from '../services/api/customers';
import type { UpdateCustomerNotesPayload } from '../types/domain';

export function useCustomers() {
  return useQuery({
    queryKey: ['customers'],
    queryFn: getCustomers,
  });
}

export function useCustomer(id?: string) {
  return useQuery({
    queryKey: ['customers', id],
    queryFn: () => getCustomerById(id!),
    enabled: !!id,
  });
}

export function useUpdateCustomerNotes() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string;
      payload: UpdateCustomerNotesPayload;
    }) => updateCustomerNotes(id, payload),
    onSuccess: (_data, variables) => {
      void queryClient.invalidateQueries({ queryKey: ['customers'] });
      void queryClient.invalidateQueries({
        queryKey: ['customers', variables.id],
      });
    },
  });
}
