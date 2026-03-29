import { CreateUserCommand } from '@remnawave/backend-contract';
import dayjs from 'dayjs';
import { instance } from '@/axios/instance';

export async function POST(request: Request) {
  const trialDays = process.env.TRIAL_PERIOD_IN_DAYS || '365';
  const squads = JSON.parse(process.env.INTERNAL_SQUADS || '[]');
  const body = await request.json();
  const expireAt = dayjs(new Date()).add(parseInt(trialDays, 10), 'day').toDate();

  try {
    const response = await instance.request<CreateUserCommand.Response>({
      method: CreateUserCommand.endpointDetails.REQUEST_METHOD,
      url: CreateUserCommand.url,
      data: {
        uuid: crypto.randomUUID(),
        email: body.email,
        expireAt,
        activeInternalSquads: squads,
        trafficLimitStrategy: 'MONTH',
        status: 'ACTIVE',
        username: crypto.randomUUID().slice(0, 8),
      },
    });
    console.log(response);
    return new Response(
      JSON.stringify({
        ...response.data.response,
        message: 'User created successfully',
      }),
      {
        status: 201,
      },
    );
  } catch (e: any) {
    console.log(e.response);
    return new Response(
      JSON.stringify({
        message: 'Failed to create user',
        status: 500,
      }),
    );
  }
}
