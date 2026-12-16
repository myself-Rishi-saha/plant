import * as Styled from './PrivacyPolicy.styles'

import React from 'react'
import { ScrollView } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

export const PrivacyPolicy = () => {
  const insets = useSafeAreaInsets()
  return (
    <Styled.SafeContainer>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          padding: 24,
          paddingBottom: 28 + insets.bottom,
          gap: 18,
        }}
      >
        <Styled.Title>1. Types of Data We Collect</Styled.Title>
        <Styled.Desc>
          When you use Planton, we collect personal details you provide when
          creating your account, such as your full name, email address, phone
          number, profile photo, and delivery addresses across India. We also
          store order history, wishlist preferences, and payment method metadata
          so checkout and plant care support remain seamless.
        </Styled.Desc>
        <Styled.Title>2. Use of Your Personal Data</Styled.Title>
        <Styled.Desc>
          Planton uses your information to process plant and pot orders,
          coordinate nursery packaging and doorstep delivery, send real-time
          order updates, and personalize plant recommendations tailored to your
          home environment. We may also use aggregated insights to improve app
          performance, reliability, and customer support response times.
        </Styled.Desc>
        <Styled.Title>3. Disclosure of Your Personal Data</Styled.Title>
        <Styled.Desc>
          We never sell your personal information. Planton shares necessary
          delivery or payment details only with trusted logistics partners,
          payment processors, and cloud infrastructure providers strictly to
          fulfill your orders or comply with applicable Indian regulations. You
          may update or request deletion of your data anytime via Help Center.
        </Styled.Desc>
      </ScrollView>
    </Styled.SafeContainer>
  )
}
