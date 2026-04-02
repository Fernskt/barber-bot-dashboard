import { QueryClientProvider } from '@tanstack/react-query';
import { RouterProvider } from 'react-router-dom';
import { CustomProvider } from 'rsuite';
import { queryClient } from './query-client';
import { router } from '../router';

export function AppProviders() {
  return (
    <CustomProvider theme="light">
      <QueryClientProvider client={queryClient}>
        <RouterProvider router={router} />
      </QueryClientProvider>
    </CustomProvider>
  );
}
