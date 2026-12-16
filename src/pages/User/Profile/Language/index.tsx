import * as Styled from './Language.styles'

import React, { useEffect, useState } from 'react'
import { ScrollView } from 'react-native'

import AsyncStorage from '@react-native-async-storage/async-storage'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { LANGUAGE_STORAGE_KEY } from '../index'

const SUGGESTED_LANGUAGES = ['English (US)', 'English (UK)']

const OTHER_LANGUAGES = [
  'Hindi',
  'Bengali',
  'Mandarin',
  'Spanish',
  'French',
  'Arabic',
  'Russian',
  'Indonesia',
]

export const Language = () => {
  const insets = useSafeAreaInsets()
  const [selectedLanguage, setSelectedLanguage] = useState('English (US)')

  useEffect(() => {
    let active = true
    AsyncStorage.getItem(LANGUAGE_STORAGE_KEY)
      .then((saved) => {
        if (active && saved) {
          setSelectedLanguage(saved)
        }
      })
      .catch(() => {})
    return () => {
      active = false
    }
  }, [])

  const handleSelectLanguage = (language: string) => {
    setSelectedLanguage(language)
    AsyncStorage.setItem(LANGUAGE_STORAGE_KEY, language).catch(() => {})
  }

  const renderLanguageRow = (language: string) => {
    const isSelected = selectedLanguage === language
    return (
      <Styled.LanguageRow
        key={language}
        activeOpacity={0.7}
        onPress={() => handleSelectLanguage(language)}
      >
        <Styled.LanguageLabel>{language}</Styled.LanguageLabel>
        <Styled.RadioOuter>
          {isSelected && <Styled.RadioInner />}
        </Styled.RadioOuter>
      </Styled.LanguageRow>
    )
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
        <Styled.SectionTitle>Suggested</Styled.SectionTitle>
        {SUGGESTED_LANGUAGES.map(renderLanguageRow)}
        <Styled.Divider />
        <Styled.SectionTitle>Language</Styled.SectionTitle>
        {OTHER_LANGUAGES.map(renderLanguageRow)}
      </ScrollView>
    </Styled.SafeContainer>
  )
}
