import * as Styled from './InviteFriends.styles'

import React, { useEffect, useState } from 'react'
import { FlatList } from 'react-native'

import AsyncStorage from '@react-native-async-storage/async-storage'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

const INVITED_FRIENDS_KEY = 'planton_invited_friends'

interface FriendContact {
  id: string
  name: string
  phone: string
  initials: string
  avatarColor: string
}

const CONTACTS: FriendContact[] = [
  {
    id: '1',
    name: 'Aarav Sharma',
    phone: '+91 98201 44510',
    initials: 'AS',
    avatarColor: '#2E7D32',
  },
  {
    id: '2',
    name: 'Diya Nair',
    phone: '+91 98450 72319',
    initials: 'DN',
    avatarColor: '#1565C0',
  },
  {
    id: '3',
    name: 'Rohan Kulkarni',
    phone: '+91 99204 88123',
    initials: 'RK',
    avatarColor: '#6A1B9A',
  },
  {
    id: '4',
    name: 'Meera Iyer',
    phone: '+91 97690 31456',
    initials: 'MI',
    avatarColor: '#C62828',
  },
  {
    id: '5',
    name: 'Kabir Verma',
    phone: '+91 98112 60987',
    initials: 'KV',
    avatarColor: '#00838F',
  },
  {
    id: '6',
    name: 'Ananya Chatterjee',
    phone: '+91 98301 55234',
    initials: 'AC',
    avatarColor: '#EF6C00',
  },
  {
    id: '7',
    name: 'Vikramaditya Rao',
    phone: '+91 99001 77412',
    initials: 'VR',
    avatarColor: '#283593',
  },
  {
    id: '8',
    name: 'Sneha Deshmukh',
    phone: '+91 97654 12890',
    initials: 'SD',
    avatarColor: '#AD1457',
  },
  {
    id: '9',
    name: 'Arjun Malhotra',
    phone: '+91 98711 90345',
    initials: 'AM',
    avatarColor: '#00695C',
  },
  {
    id: '10',
    name: 'Pooja Joshi',
    phone: '+91 98220 66789',
    initials: 'PJ',
    avatarColor: '#4527A0',
  },
]

export const InviteFriends = () => {
  const insets = useSafeAreaInsets()
  const [invitedIds, setInvitedIds] = useState<string[]>(['4', '6'])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    let active = true
    AsyncStorage.getItem(INVITED_FRIENDS_KEY)
      .then((raw) => {
        if (!active || !raw) return
        const parsed = JSON.parse(raw)
        if (Array.isArray(parsed)) setInvitedIds(parsed)
      })
      .catch(() => {})
    return () => {
      active = false
    }
  }, [])

  const toggleInvite = (id: string) => {
    setInvitedIds((prev) => {
      const next = prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
      AsyncStorage.setItem(INVITED_FRIENDS_KEY, JSON.stringify(next)).catch(
        () => {}
      )
      return next
    })
  }

  return (
    <Styled.SafeContainer>
      <FlatList
        data={CONTACTS}
        keyExtractor={(item) => item.id}
        refreshing={Boolean(loading)}
        onRefresh={() => {
          setLoading(true)
          setTimeout(() => setLoading(false), 300)
        }}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          padding: 24,
          paddingBottom: 24 + insets.bottom,
          gap: 22,
        }}
        renderItem={({ item }) => {
          const isInvited = invitedIds.includes(item.id)
          return (
            <Styled.ContactRow>
              <Styled.AvatarCircle bgColor={item.avatarColor}>
                <Styled.AvatarInitials>{item.initials}</Styled.AvatarInitials>
              </Styled.AvatarCircle>
              <Styled.ContactInfo>
                <Styled.ContactName numberOfLines={1}>
                  {item.name}
                </Styled.ContactName>
                <Styled.ContactPhone numberOfLines={1}>
                  {item.phone}
                </Styled.ContactPhone>
              </Styled.ContactInfo>
              <Styled.InviteButton
                invited={isInvited}
                activeOpacity={0.75}
                onPress={() => toggleInvite(item.id)}
              >
                <Styled.InviteButtonText invited={isInvited}>
                  {isInvited ? 'Invited' : 'Invite'}
                </Styled.InviteButtonText>
              </Styled.InviteButton>
            </Styled.ContactRow>
          )
        }}
      />
    </Styled.SafeContainer>
  )
}
