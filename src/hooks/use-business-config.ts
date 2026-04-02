import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { getBusinessConfig, updateBusinessConfig } from '../services/api/business-config';
import type { UpdateBusinessConfigPayload } from '../types/domain';

export function useBusinessConfig() {
  return useQuery({
    queryKey: ['business-config'],
    queryFn: getBusinessConfig,
  });
}

export function useUpdateBusinessConfig() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: UpdateBusinessConfigPayload) =>
      updateBusinessConfig(payload),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['business-config'] });
    },
  });
}
