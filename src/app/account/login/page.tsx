import { Alert, Button, Container, Paper, Text, TextInput, Title } from '@mantine/core';
import { login } from './actions';

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ message?: string }>;
}) {
  const { message } = await searchParams;

  return (
    <Container size='xs' mt={100}>
      <Paper radius='md' p='xl' withBorder>
        <Title order={2} ta='center' mb='xs'>
          Supabase + React
        </Title>
        <Text c='dimmed' size='sm' ta='center' mb='lg'>
          Sign in via magic link with your email below
        </Text>

        {message && (
          <Alert color={message.includes('Check email') ? 'green' : 'red'} mb='lg'>
            {message}
          </Alert>
        )}

        <form action={login}>
          <TextInput
            label='Email'
            name='email'
            placeholder='Your email'
            required
            type='email'
            mb='md'
          />
          <Button fullWidth type='submit'>
            Send magic link
          </Button>
        </form>
      </Paper>
    </Container>
  );
}
