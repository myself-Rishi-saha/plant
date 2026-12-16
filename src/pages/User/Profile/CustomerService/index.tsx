import * as Styled from './CustomerService.styles'

import React, { useEffect, useRef, useState } from 'react'
import {
  Alert,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
} from 'react-native'

import { Ionicons } from '@expo/vector-icons'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { theme } from 'src/styles/theme'

interface ChatMessage {
  id: string
  sender: 'agent' | 'user'
  text: string
  time: string
}

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: '1',
    sender: 'agent',
    text: 'Hello, good morning.',
    time: '09:41',
  },
  {
    id: '2',
    sender: 'agent',
    text: 'I am a Customer Service at Planton, is there anything I can help you with? 😊',
    time: '09:41',
  },
  {
    id: '3',
    sender: 'user',
    text: "Hi, I'm having problems with my order & payment.",
    time: '09:41',
  },
  {
    id: '4',
    sender: 'user',
    text: 'Can you help me?',
    time: '09:41',
  },
  {
    id: '5',
    sender: 'agent',
    text: 'Of course...',
    time: '09:41',
  },
  {
    id: '6',
    sender: 'agent',
    text: 'Can you tell me the problem you are having? so I can help solve it 😊',
    time: '09:41',
  },
]

const getFormattedTime = () => {
  const now = new Date()
  const hours = `${now.getHours()}`.padStart(2, '0')
  const minutes = `${now.getMinutes()}`.padStart(2, '0')
  return `${hours}:${minutes}`
}

export const CustomerService = () => {
  const insets = useSafeAreaInsets()
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES)
  const [draft, setDraft] = useState('')
  const [focused, setFocused] = useState(false)
  const [loading] = useState(false)
  const listRef = useRef<FlatList<ChatMessage>>(null)
  const replyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => {
      if (replyTimerRef.current) clearTimeout(replyTimerRef.current)
    }
  }, [])

  const handleSend = () => {
    const trimmed = draft.trim()
    if (!trimmed) return

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: trimmed,
      time: getFormattedTime(),
    }

    setMessages((prev) => [...prev, userMsg])
    setDraft('')

    setTimeout(() => {
      listRef.current?.scrollToEnd({ animated: true })
    }, 60)

    if (replyTimerRef.current) clearTimeout(replyTimerRef.current)
    replyTimerRef.current = setTimeout(() => {
      const replyMsg: ChatMessage = {
        id: `agent-${Date.now()}`,
        sender: 'agent',
        text: 'Thank you for sharing the details! Our Planton care team is reviewing your order right away and will update you shortly.',
        time: getFormattedTime(),
      }
      setMessages((prev) => [...prev, replyMsg])
      setTimeout(() => {
        listRef.current?.scrollToEnd({ animated: true })
      }, 60)
    }, 700)
  }

  return (
    <Styled.SafeContainer>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 92 : 0}
      >
        <FlatList
          ref={listRef}
          data={messages}
          refreshing={Boolean(loading)}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            paddingHorizontal: 24,
            paddingTop: 12,
            paddingBottom: 16,
            gap: 12,
          }}
          ListHeaderComponent={
            <Styled.TodayBadgeWrap>
              <Styled.TodayBadge>
                <Styled.TodayText>Today</Styled.TodayText>
              </Styled.TodayBadge>
            </Styled.TodayBadgeWrap>
          }
          renderItem={({ item }) => {
            const isUser = item.sender === 'user'
            return (
              <Styled.BubbleRow isUser={isUser}>
                <Styled.Bubble isUser={isUser}>
                  <Styled.MessageText>{item.text}</Styled.MessageText>
                  <Styled.BubbleFooter>
                    <Styled.TimeText isUser={isUser}>
                      {item.time}
                    </Styled.TimeText>
                  </Styled.BubbleFooter>
                </Styled.Bubble>
              </Styled.BubbleRow>
            )
          }}
        />

        <Styled.ComposerContainer
          style={{ paddingBottom: Math.max(insets.bottom, 16) }}
        >
          <Styled.InputWrapper focused={focused}>
            <Styled.MessageInput
              value={draft}
              onChangeText={setDraft}
              placeholder="Message..."
              placeholderTextColor={theme.greyscale[500]}
              multiline
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
            />
            <TouchableOpacity
              onPress={() =>
                Alert.alert(
                  'Planton Support',
                  'Image attachments will be supported soon.'
                )
              }
            >
              <Ionicons
                name="image-outline"
                size={22}
                color={focused ? theme.primary[500] : theme.greyscale[500]}
              />
            </TouchableOpacity>
          </Styled.InputWrapper>

          <Styled.SendButton activeOpacity={0.8} onPress={handleSend}>
            <Ionicons
              name={draft.trim().length > 0 ? 'send' : 'mic'}
              size={22}
              color={theme.other.white}
            />
          </Styled.SendButton>
        </Styled.ComposerContainer>
      </KeyboardAvoidingView>
    </Styled.SafeContainer>
  )
}
