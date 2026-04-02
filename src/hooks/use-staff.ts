import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  createStaff,
  getActiveStaff,
  getStaff,
  getStaffAvailability,
  setStaffAvailability,
  toggleStaffActive,
  updateStaff,
} from '../services/api/staff';
import type {
  CreateStaffPayload,
  SetStaffAvailabilityPayload,
  UpdateStaffPayload,
} from '../types/domain';

export function useStaff() {
  return useQuery({
    queryKey: ['staff'],
    queryFn: getStaff,
  });
}

export function useActiveStaff() {
  return useQuery({
    queryKey: ['staff', 'active'],
    queryFn: getActiveStaff,
  });
}

export function useCreateStaff() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateStaffPayload) => createStaff(payload),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['staff'] });
      void queryClient.invalidateQueries({ queryKey: ['staff', 'active'] });
    },
  });
}

export function useUpdateStaff() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string;
      payload: UpdateStaffPayload;
    }) => updateStaff(id, payload),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['staff'] });
      void queryClient.invalidateQueries({ queryKey: ['staff', 'active'] });
    },
  });
}

export function useToggleStaffActive() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => toggleStaffActive(id),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['staff'] });
      void queryClient.invalidateQueries({ queryKey: ['staff', 'active'] });
    },
  });
}

export function useStaffAvailability(staffId: string | null) {
  return useQuery({
    queryKey: ['staff', staffId, 'availability'],
    queryFn: () => getStaffAvailability(staffId!),
    enabled: !!staffId,
  });
}

export function useSetStaffAvailability() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      staffId,
      payload,
    }: {
      staffId: string;
      payload: SetStaffAvailabilityPayload;
    }) => setStaffAvailability(staffId, payload),
    onSuccess: (_data, { staffId }) => {
      void queryClient.invalidateQueries({
        queryKey: ['staff', staffId, 'availability'],
      });
    },
  });
}
