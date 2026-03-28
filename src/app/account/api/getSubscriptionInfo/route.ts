import { createHappCryptoLink } from '@kastov/cryptohapp';
import {
  GetSubpageConfigByShortUuidCommand,
  GetSubscriptionInfoByShortUuidCommand,
} from '@remnawave/backend-contract';
import { AxiosError } from 'axios';
import { consola } from 'consola/browser';
import { instance } from '@/axios/instance';

const isHappCryptoLinkEnabled = process.env.CRYPTO_LINK === 'true';
const isCustomSubdomain = process.env.CUSTOM_SUB_DOMAIN === 'true';

export async function POST(request: Request) {
  const parsedBody = await request.json();
  const shortUuid = parsedBody.shortUuid;

  if (!shortUuid) {
    return new Response(JSON.stringify({ error: 'Missing shortUuid' }), { status: 400 });
  }

  try {
    const subpageConfig = await instance.request<GetSubpageConfigByShortUuidCommand.Response>({
      method: GetSubpageConfigByShortUuidCommand.endpointDetails.REQUEST_METHOD,
      url: GetSubpageConfigByShortUuidCommand.url(shortUuid),
      data: {
        requestHeaders: {
          ...request.headers,
        },
      },
    });

    if (subpageConfig.status !== 200) {
      consola.error('Error API:', subpageConfig.data);
      return new Response(JSON.stringify({ error: 'Failed to get subscription UUID' }), {
        status: 500,
      });
    }

    const subscriptionInfo = await instance.request<GetSubscriptionInfoByShortUuidCommand.Response>(
      {
        method: GetSubscriptionInfoByShortUuidCommand.endpointDetails.REQUEST_METHOD,
        url: GetSubscriptionInfoByShortUuidCommand.url(shortUuid),
      },
    );

    if (subscriptionInfo.status !== 200) {
      consola.error('Error API:', subscriptionInfo.data);
      return new Response(JSON.stringify({ error: 'Failed to get subscription info' }), {
        status: 500,
      });
    }

    const response = subscriptionInfo.data.response;

    if (isCustomSubdomain) {
      // Note: custom subdomain logic may need adjustment since we're no longer
      // fetching by telegram ID. If externalSquadUuid is available on the subscription
      // response, use it. Otherwise skip.
    }

    if (isHappCryptoLinkEnabled) {
      response.links = [];
      response.ssConfLinks = {};

      const cryptoLink = createHappCryptoLink(response.subscriptionUrl, 'v4', true);

      if (cryptoLink) {
        response.subscriptionUrl = cryptoLink;
      } else {
        return new Response(JSON.stringify({ message: 'Error get sub link' }), {
          status: 502,
        });
      }
    }

    return new Response(
      JSON.stringify({
        ...response,
        subpageConfigUuid: subpageConfig.data.response.subpageConfigUuid,
      }),
      { status: 200 },
    );
  } catch (error) {
    if (error instanceof AxiosError) {
      if (error.response?.status === 404) {
        consola.error(`Error API: ${error.response?.status} ${error.response?.data.message}`);
        return new Response(JSON.stringify({ message: 'Users not found' }), {
          status: 422,
        });
      }

      consola.error('Error:', error);

      return new Response(JSON.stringify({ message: 'Failed to get subscription info' }), {
        status: 500,
      });
    }

    consola.error('Unexpected error:', error);
    return new Response(JSON.stringify({ message: 'An unexpected error occurred' }), {
      status: 500,
    });
  }
}
