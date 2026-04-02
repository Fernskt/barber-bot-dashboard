import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  cancelAppointment,
  createAppointment,
  getAppointmentById,
  getAppointments,
  getAppointmentsByDate,
  rescheduleAppointment,
} from '../services/api/appointments';
import type {
  CreateAppointmentPayload,
  RescheduleAppointmentPayload,
} from '../types/domain';

export function useAppointments(date?: string) {
  return useQuery({
    queryKey: ['appointments', { date }],
    queryFn: () => (date ? getAppointmentsByDate(date) : getAppointments()),
  });
}

export function useAppointment(id?: string) {
  return useQuery({
    queryKey: ['appointments', id],
    queryFn: () => getAppointmentById(id!),
    enabled: Boolean(id),
  });
}

export function useCancelAppointment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => cancelAppointment(id),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['appointments'] });
    },
  });
}

export function useCreateAppointment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateAppointmentPayload) => createAppointment(payload),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['appointments'] });
    },
  });
}

export function useRescheduleAppointment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string;
      payload: RescheduleAppointmentPayload;
    }) => rescheduleAppointment(id, payload),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['appointments'] });
    },
  });
}
