import * as FillProfileStyled from '../FillProfile/FillProfile.styles'
import * as ImagePicker from 'expo-image-picker'
import * as Styled from './Profile.styles'

import { Image, Switch as ReactNativeSwitch, TouchableOpacity } from 'react-native'
import React, { useCallback, useContext, useEffect, useRef, useState } from 'react'
import { storageSupabaseURL, supabase } from 'src/utils/supabase'

import AsyncStorage from '@react-native-async-storage/async-storage'
import { BottomSheetModalMethods } from '@gorhom/bottom-sheet/lib/typescript/types'
import { Ionicons } from '@expo/vector-icons'
import { useFocusEffect } from '@react-navigation/native'
import { StackScreenProps } from '@react-navigation/stack'
import { useForm } from 'react-hook-form'
import { ScrollView } from 'react-native-gesture-handler'
import { uploadUserProfileImage } from 'src/api/avatar'
import { EmptyProfile } from 'src/assets/svg/EmptyProfile'
import { profileOptions } from 'src/constants/profileOptions'
import { AppContext } from 'src/contexts/AppContext'
import { ProfileStackParamList } from 'src/navigators/ProfileNavigator/ProfileNavigator.types'
import { theme } from 'src/styles/theme'
import { LogoutSheet } from './LogoutSheet'

export const LANGUAGE_STORAGE_KEY = 'appLanguage'

export const Profile = ({
  navigation,
}: StackScreenProps<ProfileStackParamList, 'Profile'>) => {
  const { user, setModalErrorText } = useContext(AppContext)
  const { setValue, watch, handleSubmit } = useForm()
  const [selectedLanguage, setSelectedLanguage] = useState('English (US)')
  const [toastMessage, setToastMessage] = useState('')
  const logoutSheetRef = useRef<BottomSheetModalMethods>(null)
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const Signout = async () => {
    logoutSheetRef.current?.dismiss()
    await supabase.auth.signOut()
  }

  useFocusEffect(
    useCallback(() => {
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
  )

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
    }
  }, [])

  useEffect(() => {
    if (user?.user_metadata?.avatar) {
      setValue('avatar', {
        uri: `${storageSupabaseURL}${user.user_metadata.avatar}`,
      })
    } else {
      setValue('avatar', undefined)
    }
  }, [user?.user_metadata?.avatar])

  const showToast = (message: string) => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
    setToastMessage(message)
    toastTimerRef.current = setTimeout(() => {
      setToastMessage('')
    }, 2400)
  }

  const onProfileImageChange = async (formData: any) => {
    if (!user?.id) return
    try {
      if (formData?.avatar?.base64) {
        const { data, error } = await uploadUserProfileImage({
          avatarBase64: formData?.avatar?.base64,
          userId: user?.id,
        })

        formData.avatar = data?.path
        if (error && error?.['statusCode']) {
          return setModalErrorText(
            `there was an error with uploading your avatar ${
              error?.['statusCode'] && `error code: ${error?.['statusCode']}`
            }`
          )
        }
      }
      const { error } = await supabase
        .from('users')
        .update(formData)
        .eq('id', user?.id)

      if (error && error.code) {
        return setModalErrorText(
          `there was an error with updating your information ${
            error.code && `error code: ${error?.code}`
          }`
        )
      }
      setValue('avatar', {
        uri: `${storageSupabaseURL}${
          formData.avatar
        }?time=${new Date().getTime()}`,
      })
    } catch (err) {
      console.log(err)
    }
  }

  const subtitle =
    user?.phone || user?.user_metadata?.email || user?.email || ''

  return (
    <Styled.Container>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 24, paddingBottom: 36, gap: 22 }}
      >
        <Styled.ProfilePreview>
          <TouchableOpacity
            onPress={async () => {
              const result = await ImagePicker.launchImageLibraryAsync({
                mediaTypes: ImagePicker.MediaTypeOptions.All,
                allowsEditing: true,
                aspect: [4, 3],
                quality: 1,
                selectionLimit: 1,
                base64: true,
              })
              if (
                result.canceled ||
                !result.assets?.length ||
                !result.assets[0]?.uri
              )
                return
              setValue('avatar', {
                uri: result.assets[0].uri,
                base64: result.assets[0].base64,
              })
              handleSubmit(onProfileImageChange)()
            }}
          >
            <FillProfileStyled.ProfilePictureContainer>
              {watch('avatar')?.uri ? (
                <Image
                  key={`${user?.user_metadata?.avatar ?? ''}`}
                  source={{
                    uri: watch('avatar').uri,
                    width: 120,
                    height: 120,
                  }}
                  onError={(err) => console.log(err.nativeEvent, 'w')}
                  borderRadius={100}
                />
              ) : (
                <EmptyProfile width={120} height={120} />
              )}
              <FillProfileStyled.EditPen />
            </FillProfileStyled.ProfilePictureContainer>
          </TouchableOpacity>
          <Styled.FullName ellipsizeMode="tail" numberOfLines={1}>
            {user?.user_metadata?.full_name || 'Planton Member'}
          </Styled.FullName>
          {!!subtitle && (
            <Styled.Email ellipsizeMode="tail" numberOfLines={1}>
              {subtitle}
            </Styled.Email>
          )}
        </Styled.ProfilePreview>

        <Styled.Line />

        <Styled.OptionsList>
          {profileOptions.map(({ icon, name, target, color, noArrow, kind }) => {
            const handlePress = () => {
              if (kind === 'logout') {
                logoutSheetRef.current?.present()
                return
              }
              if (kind === 'darkMode') {
                showToast('Dark Mode is always active on Planton')
                return
              }
              if (target) {
                navigation.navigate(target as any)
              }
            }

            return (
              <Styled.ProfileOption
                key={name}
                activeOpacity={kind === 'darkMode' ? 1 : 0.7}
                onPress={handlePress}
              >
                <Styled.ProfileOptionIcon>{icon}</Styled.ProfileOptionIcon>
                <Styled.ProfileOptionLabel color={color}>
                  {name}
                </Styled.ProfileOptionLabel>
                <Styled.RightAccessory>
                  {kind === 'language' && (
                    <Styled.OptionValue>{selectedLanguage}</Styled.OptionValue>
                  )}
                  {kind === 'darkMode' && (
                    <ReactNativeSwitch
                      trackColor={{
                        false: theme.darkColors.dark3,
                        true: theme.primary[500],
                      }}
                      thumbColor={theme.other.white}
                      ios_backgroundColor={theme.darkColors.dark3}
                      value={true}
                      onValueChange={() =>
                        showToast('Dark Mode is always active on Planton')
                      }
                    />
                  )}
                  {!noArrow && (
                    <Styled.ChevArrow
                      name="chevron-forward"
                      size={20}
                      color={theme.other.white}
                    />
                  )}
                </Styled.RightAccessory>
              </Styled.ProfileOption>
            )
          })}
        </Styled.OptionsList>
      </ScrollView>

      {!!toastMessage && (
        <Styled.ToastContainer>
          <Ionicons
            name="moon"
            size={18}
            color={theme.primary[500]}
          />
          <Styled.ToastText>{toastMessage}</Styled.ToastText>
        </Styled.ToastContainer>
      )}

      <LogoutSheet
        sheetRef={logoutSheetRef}
        onCancel={() => logoutSheetRef.current?.dismiss()}
        onConfirm={Signout}
      />
    </Styled.Container>
  )
}
