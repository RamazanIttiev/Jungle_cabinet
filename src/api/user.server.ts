import { CreateUserCommand, GetUserByEmailCommand } from '@remnawave/backend-contract';
import dayjs from 'dayjs';
import { instance } from '@/axios/instance';

export async function getUser(email: string) {
  try {
    const response = await instance.request<GetUserByEmailCommand.Response>({
      method: GetUserByEmailCommand.endpointDetails.REQUEST_METHOD,
      url: GetUserByEmailCommand.url(email),
    });

    return response.data.response;
  } catch (error) {
    console.error(`getUser server error:`, error);
    return null;
  }
}

export async function createUser(email: string) {
  const trialDays = process.env.TRIAL_PERIOD_IN_DAYS || '365';
  const squads = JSON.parse(process.env.INTERNAL_SQUADS || '[]');
  const expireAt = dayjs(new Date()).add(parseInt(trialDays, 10), 'day').toDate();

  try {
    const response = await instance.request<CreateUserCommand.Response>({
      method: CreateUserCommand.endpointDetails.REQUEST_METHOD,
      url: CreateUserCommand.url,
      data: {
        uuid: crypto.randomUUID(),
        email: email,
        expireAt,
        activeInternalSquads: squads,
        trafficLimitStrategy: 'MONTH',
        status: 'ACTIVE',
        username: crypto.randomUUID().slice(0, 8),
      },
    });

    return response.data.response;
  } catch (error) {
    console.error('Error creating user:', error);
    throw error;
  }
}
