import { QueryClientProvider } from '@tanstack/react-query';
import { RouterProvider } from 'react-router-dom';
import { CustomProvider } from 'rsuite';
import { queryClient } from './query-client';
import { router } from '../router';
import { AuthProvider } from '../context/auth-context';

export function AppProviders() {
  return (
    <CustomProvider theme="light">
      <AuthProvider>
        <QueryClientProvider client={queryClient}>
          <RouterProvider router={router} />
        </QueryClientProvider>
      </AuthProvider>
    </CustomProvider>
  );
}
