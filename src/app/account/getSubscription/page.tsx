'use client';

import { Container, Grid, Input, Stack, Text, TextInput } from '@mantine/core';
import { IconArrowRight, IconCheck, IconMail, IconWifi } from '@tabler/icons-react';
import { useRouter } from 'next/navigation';
import { type FormEvent, useState } from 'react';
import { createUser } from '@/api/createUser';
import { getUser } from '@/api/getUser';
import { Block } from '@/ui/Block/Block';
import styles from './getSubscription.module.css';

export default function GetSubscription() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const validateEmail = (value: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email.trim()) {
      setError('Please enter your email address');
      return;
    }

    if (!validateEmail(email)) {
      setError('Please enter a valid email address');
      return;
    }

    setIsLoading(true);
    try {
      const existingUser = await getUser(email);

      if (!existingUser) {
        const user = await createUser(email);
        console.log(`Created user: ${user.email}`);
        router.push(`/account/subscription/${user.shortUuid}`);
        return;
      } else {
        console.log(`User already exists: ${existingUser[0].email}`);
        router.push(`/account/subscription/${existingUser[0].shortUuid}`);
        return;
      }
    } catch (err) {
      setError('Failed to create subscription. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const features = [
    'VPN for all your devices',
    'Unlimited traffic. Fast servers',
    'Friendly support 24/7',
  ];

  return (
    <Container component={'form'} size='lg' mt='xl'>
      <Grid
        type='container'
        breakpoints={{
          xs: '325px',
          sm: '425px',
          md: '768px',
          lg: '1200px',
          xl: '1500px',
        }}
      >
        <Grid.Col span={{ base: 12, md: 7, lg: 3 }}>
          <Block>
            <Stack gap='xs'>
              <Text size='sm' c='dimmed' fw={500}>
                Enter the email for your JungleVPN account
              </Text>
              <TextInput
                type='email'
                size='lg'
                placeholder='example@gmail.com'
                error={error}
                value={email}
                required
                rightSection={
                  email !== '' ? <Input.ClearButton onClick={() => setEmail('')} /> : undefined
                }
                rightSectionPointerEvents='auto'
                leftSection={<IconMail size={20} stroke={1.5} />}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError('');
                }}
                autoComplete='email'
                styles={{
                  input: {
                    backgroundColor: 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                  },
                }}
              />
            </Stack>
          </Block>
        </Grid.Col>
        <Grid.Col span={{ base: 12, md: 5, lg: 3 }}>
          <Block>
            <Stack gap='xl'>
              <div className={styles.orderSummary}>
                <Text className={styles.summaryTitle}>Your order</Text>

                <div className={styles.itemRow}>
                  <div className={styles.itemLabel}>
                    <div className={styles.itemIcon}>
                      <IconWifi size={20} />
                    </div>
                    <Stack gap={2}>
                      <Text className={styles.itemName}>JungleVPN subscription</Text>
                      <div className={styles.discountBadge}>Discount 100%</div>
                    </Stack>
                  </div>
                  <div className={styles.priceColumn}>
                    <Text className={styles.currentPrice}>€0.00</Text>
                    <Text className={styles.oldPrice}>€1.99</Text>
                  </div>
                </div>

                <div className={styles.divider} />

                <button
                  className={styles.submitButton}
                  type='submit'
                  onClick={handleSubmit}
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <span className={styles.spinner} />
                  ) : (
                    <>
                      Get subscription
                      <IconArrowRight size={20} stroke={2} />
                    </>
                  )}
                </button>

                <Stack gap='md'>
                  <Text className={styles.featuresTitle}>Included in the subscription</Text>
                  <div className={styles.featuresList}>
                    {features.map((feature) => (
                      <div key={feature} className={styles.featureItem}>
                        <div className={styles.featureIcon}>
                          <IconCheck size={18} stroke={3} />
                        </div>
                        <Text size='sm'>{feature}</Text>
                      </div>
                    ))}
                  </div>
                </Stack>
              </div>
            </Stack>
          </Block>
        </Grid.Col>
      </Grid>
    </Container>
  );
}
