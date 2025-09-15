import React from 'react'
import AppText from '@components/basic/app_text'
import { AppTextProps } from '@components/basic/app_text/AppText'

const Body = {
  B150: ({ text, ...props }: AppTextProps) => (
    <AppText
      {...props}
      style={{ ...(props?.style ?? {}) }}
      fontSize={150}
      lineHeight={175}
      text={text}
    />
  ),
  B40: ({ text, ...props }: AppTextProps) => (
    <AppText
      {...props}
      style={{ ...(props?.style ?? {}) }}
      fontSize={40}
      lineHeight={40}
      text={text}
    />
  ),
  B35: ({ text, ...props }: AppTextProps) => (
    <AppText
      {...props}
      style={{ ...(props?.style ?? {}) }}
      fontSize={31}
      lineHeight={35}
      text={text}
    />
  ),
  B32: ({ text, ...props }: AppTextProps) => (
    <AppText
      {...props}
      style={{ ...(props?.style ?? {}) }}
      fontSize={32}
      lineHeight={32}
      text={text}
    />
  ),
  B30: ({ text, ...props }: AppTextProps) => (
    <AppText
      {...props}
      style={{ ...(props?.style ?? {}) }}
      fontSize={30}
      lineHeight={30}
      text={text}
    />
  ),
  B24: ({ text, ...props }: AppTextProps) => (
    <AppText
      {...props}
      style={{ ...(props?.style ?? {}) }}
      fontSize={24}
      lineHeight={28}
      text={text}
    />
  ),
  B23: ({ text, ...props }: AppTextProps) => (
    <AppText
      {...props}
      style={{ ...(props?.style ?? {}) }}
      fontSize={23}
      lineHeight={34}
      text={text}
    />
  ),
  B20: ({ text, ...props }: AppTextProps) => (
    <AppText
      {...props}
      style={{ ...(props?.style ?? {}) }}
      fontSize={20}
      lineHeight={30}
      text={text}
    />
  ),
  B18: ({ text, ...props }: AppTextProps) => (
    <AppText
      {...props}
      style={{ ...(props?.style ?? {}) }}
      fontSize={18}
      lineHeight={24}
      text={text}
    />
  ),
  B19: ({ text, ...props }: AppTextProps) => (
    <AppText
      {...props}
      style={{ ...(props?.style ?? {}) }}
      fontSize={19}
      lineHeight={24}
      text={text}
    />
  ),
  B16: ({ text, ...props }: AppTextProps) => (
    <AppText
      {...props}
      style={{ ...(props?.style ?? {}) }}
      fontSize={16}
      lineHeight={24}
      text={text}
    />
  ),
  B15: ({ text, ...props }: AppTextProps) => (
    <AppText
      {...props}
      style={{ ...(props?.style ?? {}) }}
      fontSize={15}
      lineHeight={24}
      text={text}
    />
  ),
  B14: ({ text, ...props }: AppTextProps) => (
    <AppText
      {...props}
      style={{ ...(props?.style ?? {}) }}
      fontSize={14}
      lineHeight={20}
      text={text}
    />
  ),
  B13: ({ text, ...props }: AppTextProps) => (
    <AppText
      {...props}
      style={{ ...(props?.style ?? {}) }}
      fontSize={13}
      lineHeight={20}
      text={text}
    />
  ),
  B12: ({ text, ...props }: AppTextProps) => (
    <AppText
      {...props}
      style={{ ...(props?.style ?? {}) }}
      fontSize={12}
      lineHeight={20}
      text={text}
    />
  ),
  B11: ({ text, ...props }: AppTextProps) => (
    <AppText
      {...props}
      style={{ ...(props?.style ?? {}) }}
      fontSize={11}
      lineHeight={16}
      text={text}
    />
  ),
  B10: ({ text, ...props }: AppTextProps) => (
    <AppText
      {...props}
      style={{ ...(props?.style ?? {}) }}
      fontSize={10}
      lineHeight={13}
      text={text}
    />
  ),
  B9: ({ text, ...props }: AppTextProps) => (
    <AppText
      {...props}
      style={{ ...(props?.style ?? {}) }}
      fontSize={9}
      lineHeight={12}
      text={text}
    />
  ),
}

export default Body
