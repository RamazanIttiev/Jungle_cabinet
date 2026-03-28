import { Center, Flex, Text, Title } from '@mantine/core';
import { consola } from 'consola/browser';
import { useEffect } from 'react';

export function ErrorPage({ error }: { error: Error & { digest?: string }; reset?: () => void }) {
  useEffect(() => {
    consola.error(error);
  }, [error]);

  return (
    <div>
      <Center style={{ height: '100vh' }}>
        <Flex justify='center' align='center' direction='column' gap='xl'>
          <Title ta='center' order={1} size={20}>
            Something went wrong
          </Title>
          <Text c='dimmed' ta='center' size='sm'>
            {error.message || 'An unexpected error occurred. Please try again later.'}
          </Text>
        </Flex>
      </Center>
    </div>
  );
}
