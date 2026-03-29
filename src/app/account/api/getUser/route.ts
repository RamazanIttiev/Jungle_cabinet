import { GetUserByEmailCommand } from '@remnawave/backend-contract';
import { instance } from '@/axios/instance';

export async function POST(request: Request) {
  const parsedBody = await request.json();
  const email = parsedBody.email;

  try {
    const response = await instance.request<GetUserByEmailCommand.Response>({
      method: GetUserByEmailCommand.endpointDetails.REQUEST_METHOD,
      url: GetUserByEmailCommand.url(email),
      data: {
        requestHeaders: {
          ...request.headers,
        },
      },
    });

    if (response.data.response.length === 0) {
      return new Response(
        JSON.stringify({
          message: 'User not found',
          status: 422,
        }),
        {
          status: 422,
        },
      );
    }

    return new Response(
      JSON.stringify(response.data.response),
      {
        status: 200,
      },
    );
  } catch (e: any) {
    console.log(`getUser server error: ${e.response.data.errors}`);
    return new Response(
      JSON.stringify({
        message: 'Error get user',
        status: 500,
      }),
    );
  }
}
