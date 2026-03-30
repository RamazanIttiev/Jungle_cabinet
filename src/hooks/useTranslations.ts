import { TSubscriptionPageLocalizedText } from '@remnawave/subscription-page-types'
import { useCallback } from 'react'
import { useSubscriptionConfig, useCurrentLang } from '@/store/subscriptionConfig'
import { getLocalizedText } from '@/utils/configParser'
import { useTranslations } from 'next-intl'

export const useTranslation = () => {
    const config = useSubscriptionConfig()
    const currentLang = useCurrentLang()
    const tStatic = useTranslations()

    const t = useCallback(
        (textObj: TSubscriptionPageLocalizedText) => getLocalizedText(textObj, currentLang),
        [currentLang]
    )

    return {
        t,
        tStatic,
        currentLang,
        baseTranslations: config?.baseTranslations
    }
}
