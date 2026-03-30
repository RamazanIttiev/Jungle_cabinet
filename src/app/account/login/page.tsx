import { Alert, Container, TextInput, Title } from '@mantine/core';
import { getTranslations } from 'next-intl/server';
import { Block } from '@/ui/Block/Block';
import { login } from './actions';
import css from './login.module.css';
import { SubmitButton } from './SubmitButton';

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ message?: string }>;
}) {
  const { message } = await searchParams;
  const t = await getTranslations();

  return (
    <Container size='xs' mt={100}>
      <Block radius='md' p='xl'>
        <Title order={1} className={css.title} ta='center' mb='xs'>
          {t('login.title')}
        </Title>

        {message && (
          <Alert color={message.includes('Check email') ? 'green' : 'red'} mb='lg'>
            {message}
          </Alert>
        )}

        <form action={login}>
          <TextInput
            label={t('login.email_label')}
            name='email'
            className={css.input}
            placeholder={t('login.email_placeholder')}
            required
            type='email'
            mb='md'
          />
          <SubmitButton>{t('login.submit')}</SubmitButton>
        </form>
      </Block>
    </Container>
  );
}
