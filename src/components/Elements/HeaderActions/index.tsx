import React from 'react'
import { Alert, StyleSheet, TouchableOpacity, View } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { useNavigation } from '@react-navigation/native'
import { theme } from 'src/styles/theme'

interface HeaderActionsProps {
  showSearch?: boolean
  showMore?: boolean
  onMorePress?: () => void
}

/**
 * Right-side header icon actions matching the Figma tab header layout.
 */
export const HeaderActions = ({
  showSearch = false,
  showMore = false,
  onMorePress,
}: HeaderActionsProps) => {
  const navigation = useNavigation<any>()

  const handleSearch = () => {
    const tabParent = navigation.getParent()
    if (tabParent) {
      tabParent.navigate('HomeNav', { screen: 'Search' })
    } else {
      navigation.navigate('Search')
    }
  }

  const handleMore = () => {
    if (onMorePress) {
      onMorePress()
      return
    }
    Alert.alert('Planton', 'More options coming soon.')
  }

  return (
    <View style={styles.container}>
      {showSearch && (
        <TouchableOpacity
          onPress={handleSearch}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Ionicons name="search-outline" size={24} color={theme.other.white} />
        </TouchableOpacity>
      )}
      {showMore && (
        <TouchableOpacity
          onPress={handleMore}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Ionicons
            name="ellipsis-horizontal-circle-outline"
            size={24}
            color={theme.other.white}
          />
        </TouchableOpacity>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 18,
    paddingRight: 20,
  },
})
