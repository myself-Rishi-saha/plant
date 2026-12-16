import { Ionicons } from '@expo/vector-icons'
import React from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { theme } from 'src/styles/theme'
import styled from 'styled-components/native'

interface NumericKeypadProps {
  onDigitPress: (digit: string) => void
  onBackspacePress: () => void
  onStarPress?: () => void
  bottomInset?: number
}

const KEYPAD_ROWS = [
  ['1', '2', '3'],
  ['4', '5', '6'],
  ['7', '8', '9'],
  ['*', '0', 'backspace'],
] as const

const KeypadContainer = styled.View<{ bottomPadding: number }>`
  width: 100%;
  background-color: ${({ theme }) => theme.darkColors.dark2};
  border-top-left-radius: 32px;
  border-top-right-radius: 32px;
  padding: 16px 16px ${({ bottomPadding }) => bottomPadding}px 16px;
`

const KeypadRow = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
`

const KeyButton = styled(TouchableOpacity)`
  flex: 1;
  height: 56px;
  align-items: center;
  justify-content: center;
  border-radius: 16px;
`

const KeyLabel = styled(Text)`
  color: ${({ theme }) => theme.other.white};
  font-size: 24px;
  font-weight: 500;
`

export const NumericKeypad = ({
  onDigitPress,
  onBackspacePress,
  onStarPress,
  bottomInset = 0,
}: NumericKeypadProps) => {
  const bottomPadding = Math.max(bottomInset, 16)

  return (
    <KeypadContainer bottomPadding={bottomPadding}>
      {KEYPAD_ROWS.map((row, rowIndex) => (
        <KeypadRow key={`row-${rowIndex}`}>
          {row.map((keyValue) => {
            if (keyValue === 'backspace') {
              return (
                <KeyButton
                  key={keyValue}
                  activeOpacity={0.5}
                  accessibilityLabel="Backspace"
                  onPress={onBackspacePress}
                >
                  <Ionicons
                    name="backspace-outline"
                    size={24}
                    color={theme.other.white}
                  />
                </KeyButton>
              )
            }

            return (
              <KeyButton
                key={keyValue}
                activeOpacity={0.5}
                onPress={() => {
                  if (keyValue === '*') {
                    onStarPress?.()
                    return
                  }
                  onDigitPress(keyValue)
                }}
              >
                <View>
                  <KeyLabel>{keyValue}</KeyLabel>
                </View>
              </KeyButton>
            )
          })}
        </KeypadRow>
      ))}
    </KeypadContainer>
  )
}
