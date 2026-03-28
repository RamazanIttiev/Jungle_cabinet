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

    return new Response(
      JSON.stringify({
        ...response.data.response,
      }),
      {
        status: 201,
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
