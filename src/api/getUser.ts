import type { GetUserByEmailCommand } from '@remnawave/backend-contract';
import { AxiosError } from 'axios';
import { consola } from 'consola';

export const getUser = async (
  email: string,
): Promise<GetUserByEmailCommand.Response['response']> => {
  try {
    const baseUrl =
      typeof window !== 'undefined'
        ? ''
        : process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
    const res = await fetch(`${baseUrl}/account/api/getUser`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email }),
    });

    if (res.ok) {
      return await res.json();
    } else {
      let errorBody: { message?: string } | null = null;
      try {
        errorBody = await res.json();
      } catch {
        errorBody = null;
      }

      if (errorBody?.message === 'Error get user') {
        throw new AxiosError('Error get user', 'ERR_GET_USER');
      }

      if (res.status === 422) {
        throw new Error(errorBody?.message ?? 'Users not found');
      }
      if (res.status === 400) {
        throw new Error('Bad request');
      }
      if (res.status === 500) {
        throw new Error('Connect to server');
      }

      throw new AxiosError('Error get user', 'ERR_GET_USER');
    }
  } catch (error) {
    consola.error('Failed to fetch user by email:', error);
    throw error;
  }
};
