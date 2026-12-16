import * as ImagePicker from 'expo-image-picker'
import * as Styled from './FillProfile.styles'

import {
  FlatList,
  Image,
  KeyboardAvoidingView,
  Modal as RNModal,
  Platform,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native'
import React, { useContext, useEffect, useMemo, useState } from 'react'
import { storageSupabaseURL, supabase } from 'src/utils/supabase'

import { AppContext } from 'src/contexts/AppContext'
import { Button } from 'src/components/Elements/Button'
import { Calendar } from 'src/assets/svg/Calendar'
import DateTimePicker from '@react-native-community/datetimepicker'
import { DropDownArrow } from 'src/assets/svg/DropDownArrow'
import { Email } from 'src/assets/svg/Email'
import { FontAwesome5, Ionicons } from '@expo/vector-icons'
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

type CountryOption = {
  code: string
  name: string
  dialCode: string
  flag: string
}

const COUNTRY_CODES: CountryOption[] = [
  { code: 'IN', name: 'India', dialCode: '+91', flag: '🇮🇳' },
  { code: 'US', name: 'United States', dialCode: '+1', flag: '🇺🇸' },
  { code: 'GB', name: 'United Kingdom', dialCode: '+44', flag: '🇬🇧' },
  { code: 'CA', name: 'Canada', dialCode: '+1', flag: '🇨🇦' },
  { code: 'AU', name: 'Australia', dialCode: '+61', flag: '🇦🇺' },
  { code: 'AE', name: 'United Arab Emirates', dialCode: '+971', flag: '🇦🇪' },
  { code: 'SG', name: 'Singapore', dialCode: '+65', flag: '🇸🇬' },
  { code: 'DE', name: 'Germany', dialCode: '+49', flag: '🇩🇪' },
  { code: 'FR', name: 'France', dialCode: '+33', flag: '🇫🇷' },
  { code: 'JP', name: 'Japan', dialCode: '+81', flag: '🇯🇵' },
  { code: 'BD', name: 'Bangladesh', dialCode: '+880', flag: '🇧🇩' },
  { code: 'NP', name: 'Nepal', dialCode: '+977', flag: '🇳🇵' },
  { code: 'LK', name: 'Sri Lanka', dialCode: '+94', flag: '🇱🇰' },
  { code: 'BR', name: 'Brazil', dialCode: '+55', flag: '🇧🇷' },
  { code: 'ID', name: 'Indonesia', dialCode: '+62', flag: '🇮🇩' },
]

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
  const [countryPickerOpen, setCountryPickerOpen] = useState(false)
  const [countrySearch, setCountrySearch] = useState('')
  const [selectedCountry, setSelectedCountry] = useState<CountryOption>(
    COUNTRY_CODES[0]
  )

  const filteredCountries = useMemo(() => {
    const q = countrySearch.trim().toLowerCase()
    if (!q) return COUNTRY_CODES
    return COUNTRY_CODES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.dialCode.toLowerCase().includes(q) ||
        c.code.toLowerCase().includes(q)
    )
  }, [countrySearch])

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

      await supabase.auth.updateUser({
        data: {
          ...(phone_number ? { phone: phone_number } : {}),
          country_code: selectedCountry.code,
          dial_code: selectedCountry.dialCode,
        },
      })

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
        const savedCountryCode = (user as any)?.user_metadata?.country_code
        if (savedCountryCode) {
          const matched = COUNTRY_CODES.find((c) => c.code === savedCountryCode)
          if (matched) setSelectedCountry(matched)
        }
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
                <Styled.PhonePrefix
                  activeOpacity={0.7}
                  hitSlop={{ top: 10, bottom: 10, left: 8, right: 8 }}
                  onPress={() => {
                    setCountrySearch('')
                    setCountryPickerOpen(true)
                  }}
                >
                  <Styled.FlagEmoji>{selectedCountry.flag}</Styled.FlagEmoji>
                  <Styled.DialCodeText>
                    {selectedCountry.dialCode}
                  </Styled.DialCodeText>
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

            <RNModal
              visible={countryPickerOpen}
              transparent
              animationType="slide"
              onRequestClose={() => setCountryPickerOpen(false)}
            >
              <View
                style={{
                  flex: 1,
                  backgroundColor: 'rgba(0,0,0,0.65)',
                  justifyContent: 'flex-end',
                }}
              >
                <View
                  style={{
                    maxHeight: '72%',
                    backgroundColor: theme.darkColors.dark2,
                    borderTopLeftRadius: 28,
                    borderTopRightRadius: 28,
                    paddingHorizontal: 20,
                    paddingTop: 18,
                    paddingBottom: 24,
                    gap: 14,
                  }}
                >
                  <View
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                    }}
                  >
                    <Text
                      style={{
                        color: theme.other.white,
                        fontSize: 18,
                        fontWeight: '700',
                      }}
                    >
                      Select Country Code
                    </Text>
                    <TouchableOpacity
                      onPress={() => setCountryPickerOpen(false)}
                      hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                    >
                      <Ionicons
                        name="close"
                        size={24}
                        color={theme.greyscale[300]}
                      />
                    </TouchableOpacity>
                  </View>

                  <View
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      backgroundColor: theme.darkColors.dark3,
                      borderRadius: 14,
                      paddingHorizontal: 14,
                      height: 46,
                      gap: 10,
                    }}
                  >
                    <Ionicons
                      name="search"
                      size={18}
                      color={theme.greyscale[400]}
                    />
                    <TextInput
                      value={countrySearch}
                      onChangeText={setCountrySearch}
                      placeholder="Search country or +code"
                      placeholderTextColor={theme.greyscale[500]}
                      style={{
                        flex: 1,
                        color: theme.other.white,
                        fontSize: 14,
                      }}
                    />
                  </View>

                  <FlatList
                    data={filteredCountries}
                    keyExtractor={(item) => item.code}
                    keyboardShouldPersistTaps="handled"
                    renderItem={({ item }) => {
                      const isSelected = item.code === selectedCountry.code
                      return (
                        <TouchableOpacity
                          onPress={() => {
                            setSelectedCountry(item)
                            setCountryPickerOpen(false)
                          }}
                          style={{
                            flexDirection: 'row',
                            alignItems: 'center',
                            paddingVertical: 12,
                            paddingHorizontal: 10,
                            borderRadius: 12,
                            backgroundColor: isSelected
                              ? `${theme.primary[500]}1A`
                              : 'transparent',
                            gap: 12,
                          }}
                        >
                          <Text style={{ fontSize: 22 }}>{item.flag}</Text>
                          <Text
                            style={{
                              flex: 1,
                              color: theme.other.white,
                              fontSize: 15,
                              fontWeight: isSelected ? '700' : '500',
                            }}
                          >
                            {item.name}
                          </Text>
                          <Text
                            style={{
                              color: isSelected
                                ? theme.primary[500]
                                : theme.greyscale[300],
                              fontSize: 14,
                              fontWeight: '600',
                            }}
                          >
                            {item.dialCode}
                          </Text>
                        </TouchableOpacity>
                      )
                    }}
                  />
                </View>
              </View>
            </RNModal>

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
              {Boolean(Params?.title) || (route.name as string) === 'EditProfile'
                ? 'Update'
                : 'Continue'}
            </Button>
          </Styled.FooterButtonWrap>
        </Styled.ScreenWrap>
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
}
