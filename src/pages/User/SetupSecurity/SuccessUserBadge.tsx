import React from 'react'
import {
  Circle,
  Defs,
  LinearGradient,
  Path,
  Stop,
  Svg,
  SvgProps,
} from 'react-native-svg'

export const SuccessUserBadge = (props: SvgProps) => {
  return (
    <Svg {...props} width="186" height="180" viewBox="0 0 186 180" fill="none">
      <Circle
        cx="95.5"
        cy="90.5"
        r="70.5"
        fill="url(#paint0_linear_user_badge)"
      />
      <Circle
        cx="178.467"
        cy="27.5"
        r="7.5"
        fill="url(#paint1_linear_user_badge)"
      />
      <Circle
        cx="20.0332"
        cy="10"
        r="10"
        fill="url(#paint2_linear_user_badge)"
      />
      <Circle
        cx="10.0332"
        cy="133"
        r="5"
        fill="url(#paint3_linear_user_badge)"
      />
      <Circle
        cx="165.533"
        cy="160.5"
        r="2.5"
        fill="url(#paint4_linear_user_badge)"
      />
      <Circle
        cx="106.533"
        cy="4.5"
        r="2.5"
        fill="url(#paint5_linear_user_badge)"
      />
      <Circle
        cx="62.5332"
        cy="176.5"
        r="3.5"
        fill="url(#paint6_linear_user_badge)"
      />
      <Circle
        cx="122.033"
        cy="171"
        r="1"
        fill="url(#paint7_linear_user_badge)"
      />
      <Circle
        cx="170.533"
        cy="110.5"
        r="2.5"
        fill="url(#paint8_linear_user_badge)"
      />
      <Circle
        cx="1.0332"
        cy="75"
        r="1"
        fill="url(#paint9_linear_user_badge)"
      />
      <Circle cx="95.5" cy="76.5" r="11.5" fill="white" />
      <Path
        d="M95.5 93.5C84.2 93.5 75.5 97 75.5 104.5C75.5 110.5 84.2 112.5 95.5 112.5C106.8 112.5 115.5 110.5 115.5 104.5C115.5 97 106.8 93.5 95.5 93.5Z"
        fill="white"
      />
      <Defs>
        <LinearGradient
          id="paint0_linear_user_badge"
          x1="166"
          y1="161"
          x2="-1.77734"
          y2="112.355"
          gradientUnits="userSpaceOnUse"
        >
          <Stop stopColor="#01B763" />
          <Stop offset="1" stopColor="#14E685" />
        </LinearGradient>
        <LinearGradient
          id="paint1_linear_user_badge"
          x1="185.967"
          y1="35"
          x2="168.118"
          y2="29.8249"
          gradientUnits="userSpaceOnUse"
        >
          <Stop stopColor="#01B763" />
          <Stop offset="1" stopColor="#14E685" />
        </LinearGradient>
        <LinearGradient
          id="paint2_linear_user_badge"
          x1="30.0332"
          y1="20"
          x2="6.235"
          y2="13.0999"
          gradientUnits="userSpaceOnUse"
        >
          <Stop stopColor="#01B763" />
          <Stop offset="1" stopColor="#14E685" />
        </LinearGradient>
        <LinearGradient
          id="paint3_linear_user_badge"
          x1="15.0332"
          y1="138"
          x2="3.1341"
          y2="134.55"
          gradientUnits="userSpaceOnUse"
        >
          <Stop stopColor="#01B763" />
          <Stop offset="1" stopColor="#14E685" />
        </LinearGradient>
        <LinearGradient
          id="paint4_linear_user_badge"
          x1="168.033"
          y1="163"
          x2="162.084"
          y2="161.275"
          gradientUnits="userSpaceOnUse"
        >
          <Stop stopColor="#01B763" />
          <Stop offset="1" stopColor="#14E685" />
        </LinearGradient>
        <LinearGradient
          id="paint5_linear_user_badge"
          x1="109.033"
          y1="7"
          x2="103.084"
          y2="5.27498"
          gradientUnits="userSpaceOnUse"
        >
          <Stop stopColor="#01B763" />
          <Stop offset="1" stopColor="#14E685" />
        </LinearGradient>
        <LinearGradient
          id="paint6_linear_user_badge"
          x1="66.0332"
          y1="180"
          x2="57.7038"
          y2="177.585"
          gradientUnits="userSpaceOnUse"
        >
          <Stop stopColor="#01B763" />
          <Stop offset="1" stopColor="#14E685" />
        </LinearGradient>
        <LinearGradient
          id="paint7_linear_user_badge"
          x1="123.033"
          y1="172"
          x2="120.653"
          y2="171.31"
          gradientUnits="userSpaceOnUse"
        >
          <Stop stopColor="#01B763" />
          <Stop offset="1" stopColor="#14E685" />
        </LinearGradient>
        <LinearGradient
          id="paint8_linear_user_badge"
          x1="173.033"
          y1="113"
          x2="167.084"
          y2="111.275"
          gradientUnits="userSpaceOnUse"
        >
          <Stop stopColor="#01B763" />
          <Stop offset="1" stopColor="#14E685" />
        </LinearGradient>
        <LinearGradient
          id="paint9_linear_user_badge"
          x1="2.0332"
          y1="76"
          x2="-0.346617"
          y2="75.31"
          gradientUnits="userSpaceOnUse"
        >
          <Stop stopColor="#01B763" />
          <Stop offset="1" stopColor="#14E685" />
        </LinearGradient>
      </Defs>
    </Svg>
  )
}
