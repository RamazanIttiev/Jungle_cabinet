import { Box, Group, Image, Title } from '@mantine/core';
import { AuthButtons } from './AuthButtons';

export function Header() {
  return (
    <Box className='header-wrapper' py='md' style={{ zIndex: 1 }}>
      <Group justify='space-between' px={{ base: 'md', sm: 'lg', md: 'xl' }}>
        <Group gap='xs'>
          <Image
            alt='JungleVPN_logo'
            fit='contain'
            src={'/assets/Logo.svg'}
            style={{
              width: '32px',
              height: '32px',
              flexShrink: 0,
            }}
          />

          <Title c={'white'} fw={700} order={4} size='lg'>
            JungleVPN
          </Title>
        </Group>

        <Group gap='xs'>
          <AuthButtons />
        </Group>
      </Group>
    </Box>
  );
}
