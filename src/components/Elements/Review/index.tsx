import * as Styled from './Review.styles'

import { Ionicons } from '@expo/vector-icons'
import { RatingStar } from 'src/assets/svg/RatingStar'
import React, { useState } from 'react'
import { getDateDifference } from 'src/helpers/getDateDifference'
import { reviewWithUserType } from 'src/types/review'
import { storageSupabaseURL } from 'src/utils/supabase'
import { theme } from 'src/styles/theme'

interface Props {
  rating: number
  description: string
  createdDate: string
  userInfo: reviewWithUserType['userInfo']
}

export const Review = ({
  userInfo,
  rating,
  description,
  createdDate,
}: Props) => {
  const [liked, setLiked] = useState(false)
  const [likesCount, setLikesCount] = useState(
    Math.max(24, ((rating || 5) * 140) % 850)
  )

  const toggleLike = () => {
    setLiked((prev) => {
      setLikesCount((c) => (prev ? c - 1 : c + 1))
      return !prev
    })
  }

  return (
    <Styled.Container>
      <Styled.InfoContainer>
        <Styled.Avatar
          source={
            userInfo?.avatar
              ? { uri: `${storageSupabaseURL}${userInfo.avatar}` }
              : undefined
          }
        />
        <Styled.Username>{userInfo?.nickname || 'Planton Member'}</Styled.Username>
        <Styled.RatingActions>
          <Styled.ReviewRating>
            <RatingStar width={12} height={11} halfStar={false} />
            <Styled.RatingValue>{rating}</Styled.RatingValue>
          </Styled.ReviewRating>
          <Ionicons
            name="ellipsis-horizontal-circle-outline"
            size={22}
            color={theme.other.white}
          />
        </Styled.RatingActions>
      </Styled.InfoContainer>
      {description && <Styled.Description>{description}</Styled.Description>}
      <Styled.FooterRow>
        <Styled.LikeButton onPress={toggleLike} activeOpacity={0.7}>
          <Ionicons
            name={liked ? 'heart' : 'heart-outline'}
            size={18}
            color={liked ? theme.primary[500] : theme.other.white}
          />
          <Styled.LikeCount>{likesCount}</Styled.LikeCount>
        </Styled.LikeButton>
        <Styled.CreatedDate>
          {getDateDifference(new Date(createdDate))}
        </Styled.CreatedDate>
      </Styled.FooterRow>
    </Styled.Container>
  )
}
