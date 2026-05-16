// components/share/QRCode.tsx
'use client'

import QRCodeLib from 'react-qr-code'

interface Props {
  value: string
  size?: number
  fgColor?: string
  bgColor?: string
}

export function QRCode({
  value,
  size = 180,
  fgColor = '#0f172a',
  bgColor = '#ffffff',
}: Props) {
  return (
    <div
      className="inline-block p-3 rounded-xl"
      style={{ backgroundColor: bgColor }}
    >
      <QRCodeLib value={value} size={size} fgColor={fgColor} bgColor={bgColor} />
    </div>
  )
}
