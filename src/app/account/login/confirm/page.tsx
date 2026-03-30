'use client';

import { Box, Button, Flex, PinInput, Text, Title } from '@mantine/core';
import { useSearchParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';
import { confirm, resend } from '@/app/account/login/confirm/action';
import { Block } from '@/ui/Block/Block';
import css from './confirm.module.css';

export default function ConfirmPage() {
  const searchParams = useSearchParams();
  const email = searchParams.get('email');
  const [otp, setOtp] = useState<string | undefined>(undefined);
  const [timer, setTimer] = useState(0);
  const t = useTranslations();

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => setTimer((t) => t - 1), 1000);
      return () => clearInterval(interval);
    }
  }, [timer]);

  const handleChange = (value: string) => {
    setOtp(value);
  };

  const handleConfirm = async (formData: FormData) => {
    if (otp) {
      formData.append('otp', otp);
    }
    if (email) {
      formData.append('email', email);
    }
    await confirm(formData);
  };

  const handleResend = async () => {
    if (timer > 0) return;
    if (!email) {
      console.log('No email found in search params');
      return;
    }
    await resend(email);
    setTimer(60);
  };

  return (
    <Box w={'fit-content'} m={'100px auto'}>
      <form action={handleConfirm}>
        <Block>
          <Flex direction={'column'} gap={'md'}>
            <Title order={1} className={css.title}>
              {t('confirm.title')}
            </Title>
            <PinInput
              size='md'
              gap={'xs'}
              length={6}
              m={'auto'}
              type='number'
              value={otp}
              onChange={handleChange}
              oneTimeCode
            />
            <Button
              size={'md'}
              type={'submit'}
              w={'100%'}
              maw={300}
              m={'auto'}
              className={css.submit}
              disabled={!otp || otp.length < 6}
            >
              {t('confirm.submit')}
            </Button>
            <Button
              variant='subtle'
              size='sm'
              maw={300}
              m={'auto'}
              c={'oklch(0.6009 0.043 129.98)'}
              onClick={handleResend}
              disabled={timer > 0}
              w='100%'
            >
              {timer > 0 ? t('confirm.resend_in', { timer }) : t('confirm.resend_otp')}
            </Button>
            <Text c='dimmed' size='xs' className={css.hint}>
              {t('confirm.hint')}
            </Text>
          </Flex>
        </Block>
      </form>
    </Box>
  );
}
