import * as Styled from './HelpCenter.styles'

import React, { useMemo, useState } from 'react'
import {
  Alert,
  Linking,
  ScrollView,
  TouchableOpacity,
  View,
} from 'react-native'

import { FontAwesome5, Ionicons } from '@expo/vector-icons'
import { StackScreenProps } from '@react-navigation/stack'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { Misc } from 'src/assets/svg/Misc'
import { Search } from 'src/assets/svg/Search'
import { ProfileStackParamList } from 'src/navigators/ProfileNavigator/ProfileNavigator.types'
import { theme } from 'src/styles/theme'

type FaqCategory = 'General' | 'Account' | 'Service' | 'Payment'

interface FaqItem {
  id: string
  category: FaqCategory
  question: string
  answer: string
}

const CATEGORIES: FaqCategory[] = ['General', 'Account', 'Service', 'Payment']

const PLANTON_FAQS: FaqItem[] = [
  {
    id: 'g1',
    category: 'General',
    question: 'What is Planton?',
    answer:
      'Planton is your curated indoor and outdoor plant marketplace in India. Browse healthy nursery-grown plants, ceramic pots, and care essentials delivered safely to your doorstep.',
  },
  {
    id: 'g2',
    category: 'General',
    question: 'How to buy plants on Planton?',
    answer:
      'Explore plants from Home or Search, choose your pot size, tap Add to Cart, select a delivery address and payment method at Checkout, and confirm your order.',
  },
  {
    id: 'g3',
    category: 'General',
    question: 'How do I cancel an order?',
    answer:
      'Open the Orders tab, select your active order before it is dispatched by the nursery, and tap Cancel Order or contact Customer Service for quick assistance.',
  },
  {
    id: 'g4',
    category: 'General',
    question: 'Is Planton free to use?',
    answer:
      'Yes, browsing Planton, saving plants to your wishlist, and tracking orders are completely free. You only pay for the plants and applicable delivery charges.',
  },
  {
    id: 'g5',
    category: 'General',
    question: 'How to add promo when checkout?',
    answer:
      'On the Checkout screen, tap Add Promo before selecting Continue to Payment and pick an eligible Planton discount coupon to apply savings in INR.',
  },
  {
    id: 'a1',
    category: 'Account',
    question: 'How do I update my profile or delivery address?',
    answer:
      'Go to Profile and choose Edit Profile to update your name or photo, or open Address to add and manage saved delivery locations.',
  },
  {
    id: 'a2',
    category: 'Account',
    question: 'How do I enable Biometric ID or change my password?',
    answer:
      'Open Profile > Security to toggle Remember me, Face ID, or Biometric ID, or tap Change Password to set a new password.',
  },
  {
    id: 's1',
    category: 'Service',
    question: 'Why are my shipping prices different?',
    answer:
      'Delivery fees depend on your city PIN code, plant height, and selected shipping speed (Standard vs Express nursery packaging).',
  },
  {
    id: 's2',
    category: 'Service',
    question: 'What if a plant arrives damaged?',
    answer:
      'Every Planton order includes a 7-day healthy plant guarantee. Message Customer Service with a photo within 48 hours for a free replacement or wallet refund.',
  },
  {
    id: 'p1',
    category: 'Payment',
    question: "Why did my payment didn't working?",
    answer:
      'Please verify your card details, available Planton E-Wallet balance in ₹, or UPI authorization. If the issue persists, try another payment method or chat with Customer Service.',
  },
  {
    id: 'p2',
    category: 'Payment',
    question: "Why I can't add a new payment method?",
    answer:
      'Ensure your card number, expiry date (MM/YY), and CVV are entered accurately under Profile > Payment > Add New Card.',
  },
  {
    id: 'p3',
    category: 'Payment',
    question: "Why didn't I get the e-receipt after payment?",
    answer:
      'Your e-receipt is automatically generated under Wallet > Transaction History and Orders > View E-Receipt once payment settles.',
  },
]

interface ContactOption {
  id: string
  label: string
  icon: JSX.Element
  url?: string
  route?: 'CustomerService'
}

export const HelpCenter = ({
  navigation,
}: StackScreenProps<ProfileStackParamList, 'HelpCenter'>) => {
  const insets = useSafeAreaInsets()
  const [activeTab, setActiveTab] = useState<'FAQ' | 'Contact'>('FAQ')
  const [selectedCategory, setSelectedCategory] =
    useState<FaqCategory>('General')
  const [searchQuery, setSearchQuery] = useState('')
  const [searchFocused, setSearchFocused] = useState(false)
  const [expandedId, setExpandedId] = useState<string>('g1')

  const filteredFaqs = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    if (query.length > 0) {
      return PLANTON_FAQS.filter(
        (item) =>
          item.question.toLowerCase().includes(query) ||
          item.answer.toLowerCase().includes(query)
      )
    }
    return PLANTON_FAQS.filter((item) => item.category === selectedCategory)
  }, [searchQuery, selectedCategory])

  const contactOptions: ContactOption[] = [
    {
      id: 'cs',
      label: 'Customer Service',
      icon: (
        <Ionicons name="headset" size={22} color={theme.primary[500]} />
      ),
      route: 'CustomerService',
    },
    {
      id: 'wa',
      label: 'WhatsApp',
      icon: (
        <FontAwesome5 name="whatsapp" size={22} color={theme.primary[500]} />
      ),
      url: 'https://whatsapp.com',
    },
    {
      id: 'web',
      label: 'Website',
      icon: (
        <Ionicons name="globe-outline" size={22} color={theme.primary[500]} />
      ),
      url: 'https://planton.app',
    },
    {
      id: 'fb',
      label: 'Facebook',
      icon: (
        <FontAwesome5 name="facebook" size={22} color={theme.primary[500]} />
      ),
      url: 'https://facebook.com',
    },
    {
      id: 'tw',
      label: 'Twitter',
      icon: (
        <FontAwesome5 name="twitter" size={22} color={theme.primary[500]} />
      ),
      url: 'https://twitter.com',
    },
    {
      id: 'ig',
      label: 'Instagram',
      icon: (
        <FontAwesome5 name="instagram" size={22} color={theme.primary[500]} />
      ),
      url: 'https://instagram.com',
    },
  ]

  const handleContactPress = async (option: ContactOption) => {
    if (option.route) {
      navigation.navigate(option.route)
      return
    }
    if (option.url) {
      try {
        const supported = await Linking.canOpenURL(option.url)
        if (supported) {
          await Linking.openURL(option.url)
        } else {
          Alert.alert('Planton Support', `Reach us on ${option.label}.`)
        }
      } catch {
        Alert.alert('Planton Support', `Reach us on ${option.label}.`)
      }
    }
  }

  return (
    <Styled.SafeContainer>
      <Styled.TabsRow>
        <Styled.TabButton
          active={activeTab === 'FAQ'}
          onPress={() => setActiveTab('FAQ')}
        >
          <Styled.TabText active={activeTab === 'FAQ'}>FAQ</Styled.TabText>
        </Styled.TabButton>
        <Styled.TabButton
          active={activeTab === 'Contact'}
          onPress={() => setActiveTab('Contact')}
        >
          <Styled.TabText active={activeTab === 'Contact'}>
            Contact us
          </Styled.TabText>
        </Styled.TabButton>
      </Styled.TabsRow>

      {activeTab === 'FAQ' ? (
        <View style={{ flex: 1 }}>
          <View style={{ paddingVertical: 18, gap: 16 }}>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{
                paddingHorizontal: 24,
                gap: 10,
              }}
            >
              {CATEGORIES.map((category) => {
                const isSelected = selectedCategory === category
                return (
                  <Styled.CategoryChip
                    key={category}
                    selected={isSelected}
                    onPress={() => setSelectedCategory(category)}
                  >
                    <Styled.CategoryChipText selected={isSelected}>
                      {category}
                    </Styled.CategoryChipText>
                  </Styled.CategoryChip>
                )
              })}
            </ScrollView>

            <Styled.SearchBox focused={searchFocused}>
              <Search />
              <Styled.SearchField
                value={searchQuery}
                onChangeText={setSearchQuery}
                placeholder="Search"
                placeholderTextColor={theme.greyscale[500]}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setSearchFocused(false)}
              />
              {searchQuery.length > 0 ? (
                <TouchableOpacity onPress={() => setSearchQuery('')}>
                  <Ionicons
                    name="close-circle"
                    size={20}
                    color={theme.greyscale[500]}
                  />
                </TouchableOpacity>
              ) : (
                <Misc />
              )}
            </Styled.SearchBox>
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={{
              paddingHorizontal: 24,
              paddingBottom: 24 + insets.bottom,
              gap: 16,
            }}
          >
            {filteredFaqs.length === 0 ? (
              <Styled.EmptyState>
                No Planton FAQs match "{searchQuery}".
              </Styled.EmptyState>
            ) : (
              filteredFaqs.map((item) => {
                const isExpanded = expandedId === item.id
                return (
                  <Styled.AccordionCard
                    key={item.id}
                    activeOpacity={0.8}
                    onPress={() =>
                      setExpandedId(isExpanded ? '' : item.id)
                    }
                  >
                    <Styled.AccordionHeader>
                      <Styled.AccordionQuestion>
                        {item.question}
                      </Styled.AccordionQuestion>
                      <Ionicons
                        name={isExpanded ? 'caret-up' : 'caret-down'}
                        size={16}
                        color={theme.primary[500]}
                      />
                    </Styled.AccordionHeader>
                    {isExpanded && (
                      <>
                        <Styled.AccordionDivider />
                        <Styled.AccordionAnswer>
                          {item.answer}
                        </Styled.AccordionAnswer>
                      </>
                    )}
                  </Styled.AccordionCard>
                )
              })
            )}
          </ScrollView>
        </View>
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            padding: 24,
            paddingBottom: 24 + insets.bottom,
            gap: 18,
          }}
        >
          {contactOptions.map((option) => (
            <Styled.ContactCard
              key={option.id}
              activeOpacity={0.75}
              onPress={() => handleContactPress(option)}
            >
              {option.icon}
              <Styled.ContactLabel>{option.label}</Styled.ContactLabel>
            </Styled.ContactCard>
          ))}
        </ScrollView>
      )}
    </Styled.SafeContainer>
  )
}
