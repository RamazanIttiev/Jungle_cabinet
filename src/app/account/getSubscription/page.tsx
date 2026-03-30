'use client';

import { Badge, Button, Grid, Input, Stack, Text, TextInput } from '@mantine/core';
import { IconArrowRight, IconCheck, IconMail } from '@tabler/icons-react';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { type FormEvent, useState } from 'react';
import { getUser } from '@/api/getUser';
import { createUser } from '@/api/user.server';
import { Block } from '@/ui/Block/Block';
import styles from './getSubscription.module.css';

export default function GetSubscription() {
  const router = useRouter();
  const t = useTranslations('getSubscription');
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
      setError(t('error_empty_email'));
      return;
    }

    if (!validateEmail(email)) {
      setError(t('error_invalid_email'));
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
      setError(t('error_failed_to_create'));
    } finally {
      setIsLoading(false);
    }
  };

  const features = [t('feature_devices'), t('feature_traffic'), t('feature_support')];

  return (
    <form className={styles.form}>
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
              <Text size='md' fw={500}>
                {t('enter_email')}
              </Text>
              <TextInput
                type='email'
                size='md'
                placeholder={t('email_placeholder')}
                error={error}
                value={email}
                required
                inputWrapperOrder={['label', 'input', 'error', 'description']}
                description={t('email_description')}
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
                <Text className={styles.summaryTitle}>{t('order_summary')}</Text>

                <div className={styles.itemRow}>
                  <div className={styles.itemLabel}>
                    <Stack gap={2}>
                      <Text className={styles.itemName}>{t('item_name')}</Text>
                      <Badge
                        size='sm'
                        variant='gradient'
                        gradient={{
                          from: 'oklch(0.6009 0.043 129.98)',
                          to: 'rgb(26, 27, 30)',
                          deg: 90,
                        }}
                      >
                        {t('discount')}
                      </Badge>
                    </Stack>
                  </div>
                  <div className={styles.priceColumn}>
                    <Text className={styles.currentPrice}>€0.00</Text>
                    <Text className={styles.oldPrice}>€1.99</Text>
                  </div>
                </div>

                <div className={styles.divider} />

                <Button size={'md'} type='submit' onClick={handleSubmit} disabled={isLoading}>
                  {isLoading ? (
                    <span className={styles.spinner} />
                  ) : (
                    <>
                      {t('submit_button')}
                      <IconArrowRight size={20} stroke={2} />
                    </>
                  )}
                </Button>

                <Stack gap='md'>
                  <Text className={styles.featuresTitle}>{t('features_title')}</Text>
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
    </form>
  );
}
