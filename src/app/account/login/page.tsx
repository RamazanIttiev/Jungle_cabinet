import { Alert, Container, Mark, TextInput, Title } from '@mantine/core';
import { Block } from '@/ui/Block/Block';
import { login } from './actions';
import { SubmitButton } from './SubmitButton';
import css from './login.module.css';

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ message?: string }>;
}) {
  const { message } = await searchParams;

  return (
    <Container size='xs' mt={100}>
      <Block radius='md' p='xl'>
        <Title order={1} className={css.title} ta='center' mb='xs'>
          Get lost in the{'  '}
          <Mark color='#78866b' fs='italic'>
            Jungle
          </Mark>
        </Title>

        {message && (
          <Alert color={message.includes('Check email') ? 'green' : 'red'} mb='lg'>
            {message}
          </Alert>
        )}

        <form action={login}>
          <TextInput
            label='Email'
            name='email'
            className={css.input}
            placeholder='Your email'
            required
            type='email'
            mb='md'
          />
          <SubmitButton>Get Subscription</SubmitButton>
        </form>
      </Block>
    </Container>
  );
}
