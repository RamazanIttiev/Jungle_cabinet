'use client';
import { Container, Grid, NavLink, Text } from '@mantine/core';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { PropsWithChildren } from 'react';
import { Block } from '@/ui/Block/Block';

export default function ProfileLayout({ children }: PropsWithChildren) {
  const pathname = usePathname();
  return (
    <Container size='xl' mt='xl' style={{ position: 'relative', zIndex: 2 }}>
      <Grid gutter='xl'>
        <Grid.Col span={{ base: 12, md: 3 }}>
          <Block>
            <NavLink
              component={Link}
              active={pathname === '/account/profile/subscription'}
              href='/account/profile/subscription'
              label='Subscription'
              variant='filled'
              color='dark'
              style={{ borderRadius: '6px' }}
            />
            <Text size='sm'>More features will be added soon</Text>
          </Block>
        </Grid.Col>

        <Grid.Col span={{ base: 12, md: 9 }}>{children}</Grid.Col>
      </Grid>
    </Container>
  );
}
