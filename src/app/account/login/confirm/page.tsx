'use client';

import { Button, Container, Flex, PinInput, Text, Title } from '@mantine/core';
import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { confirm, resend } from '@/app/account/login/confirm/action';
import { Block } from '@/ui/Block/Block';
import css from './confirm.module.css';

export default function ConfirmPage() {
  const searchParams = useSearchParams();
  const email = searchParams.get('email');
  const [otp, setOtp] = useState<string | undefined>(undefined);
  const [timer, setTimer] = useState(0);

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
    <Container size='xs' mt={100}>
      <form action={handleConfirm}>
        <Block>
          <Flex align={'center'} w={'max-content'} direction={'column'} gap={'md'} mx={'auto'}>
            <Title order={1} className={css.title}>
              Enter the code here!
            </Title>
            <PinInput
              size='md'
              length={8}
              type='number'
              value={otp}
              onChange={handleChange}
              oneTimeCode
            />
            <Button
              size={'md'}
              type={'submit'}
              w={'100%'}
              className={css.submit}
              disabled={!otp || otp.length < 8}
            >
              OTP
            </Button>
            <Button
              variant='subtle'
              size='sm'
              c={'oklch(0.6009 0.043 129.98)'}
              onClick={handleResend}
              disabled={timer > 0}
              w='100%'
            >
              {timer > 0 ? `Resend in ${timer}s` : 'Resend OTP'}
            </Button>
            <Text c='dimmed' size='sm' className={css.hint}>
              You will recieved an email with the code to enter
            </Text>
          </Flex>
        </Block>
      </form>
    </Container>
  );
}
