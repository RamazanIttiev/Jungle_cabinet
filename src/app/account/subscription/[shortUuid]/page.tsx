import { Box } from '@mantine/core';
import { SubscriptionView } from '@/components/SubscriptionView/SubscriptionView';

type Props = {
  params: Promise<{ shortUuid: string }>;
};

export default async function Home({ params }: Props) {
  const { shortUuid } = await params;

  return (
    <Box mt={36}>
      <SubscriptionView shortUuid={shortUuid} />
    </Box>
  );
}
