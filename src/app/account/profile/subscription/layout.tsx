import { Box } from '@mantine/core';
import type { PropsWithChildren } from 'react';

export default function ProfileLayout({ children }: PropsWithChildren) {
  return (
    <Box mt={36}>
      {/*<Container size='xl' mt='xl' style={{ position: 'relative', zIndex: 2 }}>*/}
      {/*<Grid gutter='xl'>*/}
      {/*  <Grid.Col span={{ base: 12, md: 3 }}>*/}
      {/*    <Block>*/}
      {/*      <NavLink*/}
      {/*        component={Link}*/}
      {/*        active={pathname === '/account/profile/subscription'}*/}
      {/*        href='/account/profile/subscription'*/}
      {/*        label='Subscription'*/}
      {/*        variant='filled'*/}
      {/*        color='dark'*/}
      {/*        style={{ borderRadius: '6px' }}*/}
      {/*      />*/}
      {/*      <Text size='sm'>More features will be added soon</Text>*/}
      {/*    </Block>*/}
      {/*  </Grid.Col>*/}
      {/*  <Grid.Col span={{ base: 12, md: 9 }}>{children}</Grid.Col>*/}
      {/*</Grid>*/}
      {children}
      {/*</Container>*/}
    </Box>
  );
}
