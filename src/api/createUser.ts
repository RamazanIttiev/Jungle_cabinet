import type { CreateUserCommand } from '@remnawave/backend-contract';

export const createUser = async (
  email: string,
): Promise<CreateUserCommand.Response['response']> => {
  try {
    const response = await fetch('/account/api/createUser', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email }),
    });

    if (!response.ok) {
      throw new Error('Failed to create user');
    }

    const data = await response.json();
    console.log('User created:', data);
    return data;
  } catch (error) {
    console.error('Error creating user:', error);
    throw error;
  }
};
