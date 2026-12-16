import * as Styled from './Notifications.styles'

import React, { useContext, useEffect } from 'react'
import { FlatList } from 'react-native'
import { MaterialCommunityIcons } from '@expo/vector-icons'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import { AppContext } from 'src/contexts/AppContext'
import { getUserNotifications } from 'src/api/notifications'
import { usePagination } from 'src/hooks/usePagination'
import { theme } from 'src/styles/theme'
import { notificationType } from 'src/types/notification'

export const Notifications = () => {
  const insets = useSafeAreaInsets()
  const { data, fetchData, onPageRefresh, loading } =
    usePagination(getUserNotifications)
  const { user } = useContext(AppContext)

  useEffect(() => {
    if (!user?.created_at) return
    fetchData({
      userCreationDate: user.created_at,
    })
  }, [user?.created_at])

  const handleRefresh = async () => {
    onPageRefresh()
    if (!user?.created_at) return
    await fetchData({
      userCreationDate: user.created_at,
    })
  }

  return (
    <FlatList
      style={{ flex: 1, backgroundColor: theme.darkColors.dark1 }}
      data={data}
      keyExtractor={(item, index) => item?.date ?? String(index)}
      onRefresh={handleRefresh}
      refreshing={Boolean(loading)}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{
        flexGrow: 1,
        paddingHorizontal: 24,
        paddingTop: 12,
        paddingBottom: 24 + insets.bottom,
        gap: 24,
      }}
      renderItem={({ item }) => (
        <Styled.Container>
          <Styled.DateTitle>{item.date}</Styled.DateTitle>
          <Styled.Notifications>
            {item.notifications?.map(
              (notification: notificationType, index: number) => (
                <Styled.Notification key={notification?.id ?? index}>
                  <Styled.NotificationIcon>
                    <MaterialCommunityIcons
                      name={notification?.notification_types?.icon_name as any}
                      size={26}
                      color={theme.other.white}
                    />
                  </Styled.NotificationIcon>

                  <Styled.NotificationDetails>
                    <Styled.NotificationTitle>
                      {notification.notification_types?.title}
                    </Styled.NotificationTitle>
                    <Styled.NotificationDesc>
                      {notification.notification_types?.desc}
                    </Styled.NotificationDesc>
                  </Styled.NotificationDetails>
                </Styled.Notification>
              )
            )}
          </Styled.Notifications>
        </Styled.Container>
      )}
      ListEmptyComponent={
        !loading ? (
          <Styled.EmptyContainer>
            <Styled.EmptyTitle>No Notifications Yet</Styled.EmptyTitle>
            <Styled.EmptyDesc>
              Updates on your orders and special offers will appear here.
            </Styled.EmptyDesc>
          </Styled.EmptyContainer>
        ) : null
      }
    />
  )
}
