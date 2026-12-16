import * as ImagePicker from 'expo-image-picker'
import * as Styled from './FillProfile.styles'

import {
  Image,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
  View,
} from 'react-native'
import React, { useContext, useEffect, useState } from 'react'
import { storageSupabaseURL, supabase } from 'src/utils/supabase'

import { AppContext } from 'src/contexts/AppContext'
import { Button } from 'src/components/Elements/Button'
import { Calendar } from 'src/assets/svg/Calendar'
import DateTimePicker from '@react-native-community/datetimepicker'
import { DropDownArrow } from 'src/assets/svg/DropDownArrow'
import { Email } from 'src/assets/svg/Email'
import { FontAwesome5 } from '@expo/vector-icons'
import { Input } from 'src/components/Form/Elements/Inputs'
import { Loading } from 'src/assets/animations/Loading'
import { Modal } from 'src/components/Elements/Modal'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Select } from 'src/components/Form/Elements/Select'
import { StackScreenProps } from '@react-navigation/stack'
import { StatusBar } from 'expo-status-bar'
import { SuccessShield } from 'src/assets/svg/SuccessShield'
import { UserBottomStackParamList } from 'src/navigators/UserNavigator/UserNavigator.types'
import { decode } from 'base64-arraybuffer'
import { theme } from 'src/styles/theme'
import { useForm } from 'react-hook-form'
import { useHeaderHeight } from '@react-navigation/elements'

export const FillProfile = ({
  navigation,
  route,
}: StackScreenProps<UserBottomStackParamList, 'FillProfile'>) => {
  const {
    control,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
    setError,
    clearErrors,
    reset,
  } = useForm()

  const Params = route.params
  const headerHeight = useHeaderHeight()

  const { user, setModalErrorText } = useContext(AppContext)
  const [isDatepickerOpen, setIsDatepickerOpen] = useState(false)
  const [datepickerValue, setDatepickerValue] = useState<Date>(
    new Date(new Date().toDateString())
  )
  const [loading, setLoading] = useState(false)
  const [successModalOpen, setSuccessModalOpen] = useState(false)

  const emailValue = watch('email')

  const isOverEighteen = (date: Date) => {
    const now = parseInt(new Date().toISOString().slice(0, 10).replace(/-/g, ''))
    const dateOfBirth =
      date.getUTCFullYear() * 10000 +
      date.getUTCMonth() * 100 +
      date.getUTCDate() * 1
    return now - dateOfBirth < 180000
  }

  const onFillProfileSubmit = async (formData) => {
    if (!!isOverEighteen(formData.date_of_birth)) {
      return setError('date_of_birth', {
        type: 'custom',
        message: 'You must be 18 years or older to continue',
      })
    }
    if (!user?.id) return
    setLoading(true)
    try {
      const { phone_number, avatar, ...userFields } = formData
      let avatarPath = avatar?.uri

      if (avatar?.base64) {
        const { data: uploadData, error } = await supabase.storage
          .from('avatars')
          .upload(`${user.id}.png`, decode(avatar.base64), {
            cacheControl: '3600',
            upsert: true,
            contentType: 'image/png',
          })
        if (error && error?.['statusCode']) {
          setLoading(false)
          return setModalErrorText(
            `there was an error with uploading your avatar ${
              error?.['statusCode'] && `error code: ${error?.['statusCode']}`
            }`
          )
        }
        avatarPath = uploadData?.path
      }

      const { error } = await supabase
        .from('users')
        .update({
          ...(avatarPath ? { avatar: avatarPath } : {}),
          ...userFields,
        })
        .eq('id', user.id)

      if (error && error.code) {
        setLoading(false)
        return setModalErrorText(
          `there was an error with updating your information ${
            error.code && `error code: ${error?.code}`
          }`
        )
      }

      if (phone_number) {
        await supabase.auth.updateUser({ data: { phone: phone_number } })
      }

      setLoading(false)
      const isEditingProfile =
        Boolean(Params?.title) || (route.name as string) === 'EditProfile'
      if (isEditingProfile) {
        setSuccessModalOpen(true)
        setTimeout(() => {
          setSuccessModalOpen(false)
          navigation.goBack()
        }, 1500)
      } else {
        navigation.navigate('CreateNewPIN')
      }
    } catch (err) {
      setLoading(false)
      console.log(err)
    }
  }

  useEffect(() => {
    Params?.title && navigation.setOptions({ title: Params.title })
  }, [Params])

  useEffect(() => {
    const checkUserMetaData = async () => {
      if (user?.user_metadata) {
        const { id, avatar, created_at, date_of_birth, gender, ...otherdata } =
          user.user_metadata
        const authPhone = (user as any)?.user_metadata?.phone || user.phone
        reset({
          ...otherdata,
          email: otherdata.email || user.email || '',
          phone_number: authPhone || '',
          avatar: avatar
            ? {
                uri: `${storageSupabaseURL}${avatar}?time=${new Date().getTime()}`,
              }
            : undefined,
          date_of_birth: date_of_birth ? new Date(date_of_birth) : undefined,
          gender:
            typeof gender === 'object' && gender !== null
              ? `${(gender as { id?: number }).id}`
              : Number(gender)
              ? `${gender}`
              : null,
        })
      }
    }
    checkUserMetaData()
  }, [user])

  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: theme.darkColors.dark1 }}
      edges={['bottom']}
    >
      <StatusBar style="light" />
      <Modal open={successModalOpen}>
        <Styled.SuccessModal>
          <SuccessShield />
          <Styled.ModalInfo>
            <Styled.ModalTitle>Congratulations!</Styled.ModalTitle>
            <Styled.ModalDescription>
              {Boolean(Params?.title) || (route.name as string) === 'EditProfile'
                ? 'Your profile has been updated. You will be redirected in a few seconds..'
                : 'Your account is ready to use. You will be redirected to the Home page in a few seconds..'}
            </Styled.ModalDescription>
          </Styled.ModalInfo>
          <Loading style={{ width: 100, height: 100 }} />
        </Styled.SuccessModal>
      </Modal>

      <KeyboardAvoidingView
        keyboardVerticalOffset={headerHeight}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <Styled.ScreenWrap>
          <Styled.Container
            contentContainerStyle={{
              alignItems: 'center',
              paddingHorizontal: 24,
              paddingTop: 16,
              paddingBottom: 24,
              gap: 20,
            }}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={async () => {
                const result = await ImagePicker.launchImageLibraryAsync({
                  mediaTypes: ImagePicker.MediaTypeOptions.All,
                  allowsEditing: true,
                  aspect: [4, 3],
                  quality: 1,
                  selectionLimit: 1,
                  base64: true,
                })
                if (result.canceled || !result.assets?.length) return
                setValue('avatar', {
                  uri: result.assets[0].uri,
                  base64: result.assets[0].base64,
                })
              }}
            >
              <Styled.ProfilePictureContainer>
                {watch('avatar')?.uri ? (
                  <Image
                    source={{
                      uri: watch('avatar').uri,
                      width: 140,
                      height: 140,
                    }}
                    style={{ width: 140, height: 140, borderRadius: 70 }}
                  />
                ) : (
                  <Styled.EmptyAvatarCircle>
                    <FontAwesome5
                      name="user"
                      solid
                      size={64}
                      color={theme.darkColors.dark3}
                    />
                  </Styled.EmptyAvatarCircle>
                )}
                <Styled.EditPen />
              </Styled.ProfilePictureContainer>
            </TouchableOpacity>

            <Input
              name="full_name"
              control={control}
              placeholder="Full Name"
              rules={{ required: 'Enter a Full Name' }}
              errors={errors}
            />

            <Input
              name="nickname"
              control={control}
              placeholder="Nickname"
              rules={{ required: 'Enter a Nickname' }}
              errors={errors}
            />

            {isDatepickerOpen && (
              <DateTimePicker
                testID="dateTimePicker"
                value={datepickerValue}
                maximumDate={new Date()}
                mode="date"
                is24Hour={true}
                onChange={(_event, selectedDate) => {
                  setIsDatepickerOpen(false)
                  if (!selectedDate) return
                  setDatepickerValue(new Date(selectedDate.toDateString()))
                  setValue('date_of_birth', new Date(selectedDate.toDateString()))
                  if (!!isOverEighteen(selectedDate)) {
                    setError('date_of_birth', {
                      type: 'custom',
                      message: 'You must be 18 years or older to continue',
                    })
                  } else {
                    clearErrors('date_of_birth')
                  }
                }}
              />
            )}

            <TouchableOpacity
              style={{ width: '100%' }}
              activeOpacity={0.8}
              onPress={() => setIsDatepickerOpen(true)}
            >
              <View pointerEvents="none" style={{ width: '100%' }}>
                <Input
                  name="date_of_birth"
                  rightIcon={<Calendar />}
                  control={control}
                  placeholder="Date of Birth"
                  rules={{ required: 'Enter a Date of Birth' }}
                  errors={errors}
                  inputProps={{
                    editable: false,
                    focusable: false,
                  }}
                />
              </View>
            </TouchableOpacity>

            <Input
              name="email"
              control={control}
              rightIcon={
                <Email
                  fill={emailValue ? theme.other.white : theme.greyscale[500]}
                />
              }
              placeholder="Email"
              inputProps={{
                keyboardType: 'email-address',
                autoCapitalize: 'none',
                textContentType: 'emailAddress',
              }}
              errors={errors}
            />

            <Input
              name="phone_number"
              control={control}
              leftIcon={
                <Styled.PhonePrefix>
                  <Styled.FlagEmoji>🇮🇳</Styled.FlagEmoji>
                  <DropDownArrow width={10} height={10} />
                </Styled.PhonePrefix>
              }
              placeholder="Phone Number"
              inputProps={{
                keyboardType: 'phone-pad',
                textContentType: 'telephoneNumber',
              }}
              errors={errors}
            />

            <Select
              errors={errors}
              placeholder="Gender"
              options={[
                { name: 'Male', value: '1' },
                { name: 'Female', value: '2' },
                { name: 'Other', value: '3' },
              ]}
              rules={{ required: 'Please select a gender' }}
              name="gender"
              control={control}
              DropdownProps={{
                dropdownStyle: {
                  backgroundColor: theme.darkColors.dark2,
                  minHeight: 56,
                  maxHeight: 56,
                  borderRadius: 16,
                  borderWidth: 0,
                  paddingHorizontal: 20,
                },
                placeholderStyle: {
                  color: theme.greyscale[500],
                  fontSize: 14,
                  marginTop: 4,
                },
                selectedItemStyle: {
                  color: theme.other.white,
                  fontSize: 14,
                  marginTop: 4,
                },
              } as any}
            />
          </Styled.Container>

          <Styled.FooterButtonWrap>
            <Button
              loading={loading}
              disabled={loading}
              enableShadow
              onPress={handleSubmit(onFillProfileSubmit)}
            >
              {Params?.title ? 'Update' : 'Continue'}
            </Button>
          </Styled.FooterButtonWrap>
        </Styled.ScreenWrap>
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
}
