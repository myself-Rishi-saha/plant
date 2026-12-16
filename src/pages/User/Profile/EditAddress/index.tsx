import * as PaymentMethodsStyled from 'src/pages/User/Cart/PaymentMethods/PaymentMethods.styles'
import * as Styled from './EditAddress.styles'

import { LatLng, Marker } from 'react-native-maps'
import React, { useContext, useEffect, useState } from 'react'
import { Keyboard, View } from 'react-native'
import {
  addShippingAddress,
  getShippingAddress,
  updateShippingAddress,
} from 'src/api/shippingAddresses'

import { Ionicons } from '@expo/vector-icons'
import BottomSheet from '@gorhom/bottom-sheet'
import { StackScreenProps } from '@react-navigation/stack'
import { useForm } from 'react-hook-form'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { SuccessShield } from 'src/assets/svg/SuccessShield'
import { Button } from 'src/components/Elements/Button'
import { Modal } from 'src/components/Elements/Modal'
import { Input } from 'src/components/Form/Elements/Inputs'
import { AppContext } from 'src/contexts/AppContext'
import { ProfileStackParamList } from 'src/navigators/ProfileNavigator/ProfileNavigator.types'
import { theme } from 'src/styles/theme'

const DEFAULT_COORDINATES: LatLng = {
  latitude: 19.076,
  longitude: 72.8777,
}

export const EditAddress = ({
  navigation,
  route,
}: StackScreenProps<ProfileStackParamList, 'EditAddress'>) => {
  const insets = useSafeAreaInsets()
  const [coordinates, setCoordinates] = useState<LatLng>(DEFAULT_COORDINATES)
  const [successModalIsOpen, setSuccessModalIsOpen] = useState(false)

  const { control, reset, handleSubmit } = useForm()

  const { user } = useContext(AppContext)

  const { id, type } = route.params

  const getUserShippingAddress = async () => {
    const { data } = await getShippingAddress({ id })
    if (data) {
      setCoordinates({
        latitude: data.latitude ?? DEFAULT_COORDINATES.latitude,
        longitude: data.longitude ?? DEFAULT_COORDINATES.longitude,
      })
      reset({ address: data.address, title: data.title })
    }
  }

  useEffect(() => {
    navigation.setOptions({
      title: type === 'edit' ? 'Edit Address' : 'Add New Address',
    })
  }, [type])

  useEffect(() => {
    if ((type === 'edit' && !id) || (!id && !type)) navigation.goBack()

    if (type === 'edit') getUserShippingAddress()
  }, [id])

  const handleNewAddress = async ({
    title,
    address,
  }: {
    title: string
    address: string
  }) => {
    const formatedAddress = {
      id,
      addressInfo: {
        address,
        title,
        latitude: coordinates.latitude,
        longitude: coordinates.longitude,
        user_id: user.id,
      },
    }
    if (type === 'edit') {
      await updateShippingAddress(formatedAddress).then((data) => {
        setSuccessModalIsOpen(true)
        return data
      })
      setSuccessModalIsOpen(true)
    } else if (type === 'add') {
      addShippingAddress(formatedAddress).then(() =>
        setSuccessModalIsOpen(true)
      )
    }
  }

  return (
    <View style={{ flex: 1, backgroundColor: theme.darkColors.dark1 }}>
      <Modal open={successModalIsOpen}>
        <PaymentMethodsStyled.ModalContainer>
          <SuccessShield />
          <PaymentMethodsStyled.ModalInfo>
            <PaymentMethodsStyled.ModalTitle>
              Address Saved!
            </PaymentMethodsStyled.ModalTitle>
            <PaymentMethodsStyled.ModalDesc>
              You have successfully {type === 'add' ? 'added' : 'edited'} your
              address
            </PaymentMethodsStyled.ModalDesc>
          </PaymentMethodsStyled.ModalInfo>
          <PaymentMethodsStyled.ModalButtons>
            <PaymentMethodsStyled.ModalViewOrderButton
              onPress={() => {
                navigation.goBack()
              }}
            >
              Return
            </PaymentMethodsStyled.ModalViewOrderButton>
          </PaymentMethodsStyled.ModalButtons>
        </PaymentMethodsStyled.ModalContainer>
      </Modal>
      <Styled.ShippingMapView
        region={{
          latitude: coordinates.latitude,
          longitude: coordinates.longitude,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        }}
        onPress={({ nativeEvent: { coordinate } }) => {
          setCoordinates(coordinate)
          Keyboard.dismiss()
        }}
      >
        <Marker coordinate={coordinates} />
      </Styled.ShippingMapView>
      <BottomSheet
        snapPoints={[446 + insets.bottom]}
        backgroundStyle={{
          backgroundColor: theme.darkColors.dark1,
          borderRadius: 40,
          borderWidth: 1,
          borderColor: theme.darkColors.dark3,
        }}
        handleIndicatorStyle={{
          backgroundColor: theme.darkColors.dark3,
          width: 38,
        }}
      >
        <Styled.BottomSheetContainer
          style={{ paddingBottom: Math.max(insets.bottom, 20) }}
        >
          <Styled.Title>Address Details</Styled.Title>
          <Styled.Line />
          <Styled.InputContainer>
            <Styled.InputLabel>Name Address</Styled.InputLabel>
            <Input placeholder="Home" name="title" control={control} />
          </Styled.InputContainer>
          <Styled.InputContainer>
            <Styled.InputLabel>Address Details</Styled.InputLabel>

            <Input
              placeholder="Enter street address"
              name="address"
              control={control}
              rightIcon={
                <Ionicons color="white" name="location-sharp" size={24} />
              }
            />
          </Styled.InputContainer>
          <Button onPress={() => handleSubmit(handleNewAddress)()} enableShadow>
            {type === 'add' ? 'Add' : 'Update'}
          </Button>
        </Styled.BottomSheetContainer>
      </BottomSheet>
    </View>
  )
}
