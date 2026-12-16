import * as Styled from './NotificationSettings.styles'

import React, { useEffect, useState } from 'react'
import { ScrollView, Switch as ReactNativeSwitch } from 'react-native'

import AsyncStorage from '@react-native-async-storage/async-storage'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { theme } from 'src/styles/theme'

const NOTIFICATION_SETTINGS_KEY = 'planton_notification_settings'

type NotificationSettingKey =
  | 'generalNotification'
  | 'sound'
  | 'vibrate'
  | 'specialOffers'
  | 'promoAndDiscount'
  | 'payments'
  | 'cashback'
  | 'appUpdates'
  | 'newServiceAvailable'
  | 'newTipsAvailable'

type NotificationSettingsState = Record<NotificationSettingKey, boolean>

const DEFAULT_SETTINGS: NotificationSettingsState = {
  generalNotification: true,
  sound: true,
  vibrate: false,
  specialOffers: true,
  promoAndDiscount: false,
  payments: true,
  cashback: false,
  appUpdates: true,
  newServiceAvailable: false,
  newTipsAvailable: false,
}

const NOTIFICATION_ITEMS: { key: NotificationSettingKey; label: string }[] = [
  { key: 'generalNotification', label: 'General Notification' },
  { key: 'sound', label: 'Sound' },
  { key: 'vibrate', label: 'Vibrate' },
  { key: 'specialOffers', label: 'Special Offers' },
  { key: 'promoAndDiscount', label: 'Promo & Discount' },
  { key: 'payments', label: 'Payments' },
  { key: 'cashback', label: 'Cashback' },
  { key: 'appUpdates', label: 'App Updates' },
  { key: 'newServiceAvailable', label: 'New Service Available' },
  { key: 'newTipsAvailable', label: 'New Tips Available' },
]

export const NotificationSettings = () => {
  const insets = useSafeAreaInsets()
  const [settings, setSettings] =
    useState<NotificationSettingsState>(DEFAULT_SETTINGS)

  useEffect(() => {
    let active = true
    AsyncStorage.getItem(NOTIFICATION_SETTINGS_KEY)
      .then((raw) => {
        if (!active || !raw) return
        const parsed = JSON.parse(raw)
        setSettings({ ...DEFAULT_SETTINGS, ...parsed })
      })
      .catch(() => {})
    return () => {
      active = false
    }
  }, [])

  const handleToggle = (key: NotificationSettingKey, nextValue: boolean) => {
    setSettings((prev) => {
      const updated = { ...prev, [key]: nextValue }
      AsyncStorage.setItem(
        NOTIFICATION_SETTINGS_KEY,
        JSON.stringify(updated)
      ).catch(() => {})
      return updated
    })
  }

  return (
    <Styled.SafeContainer>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: 24,
          paddingTop: 20,
          paddingBottom: 24 + insets.bottom,
          gap: 24,
        }}
      >
        {NOTIFICATION_ITEMS.map(({ key, label }) => {
          const value = settings[key]
          return (
            <Styled.Row key={key}>
              <Styled.Label>{label}</Styled.Label>
              <ReactNativeSwitch
                trackColor={{
                  false: theme.darkColors.dark3,
                  true: theme.primary[500],
                }}
                thumbColor={theme.other.white}
                ios_backgroundColor={theme.darkColors.dark3}
                value={value}
                onValueChange={(nextValue) => handleToggle(key, nextValue)}
              />
            </Styled.Row>
          )
        })}
      </ScrollView>
    </Styled.SafeContainer>
  )
}
