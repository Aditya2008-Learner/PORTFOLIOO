// This creates /og-image.png when built
import { ImageResponse } from 'next/og'
import { Inter } from 'next/font/google'

export const runtime = 'nodejs'
export const revalidate = false

export default async function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 80,
          color: 'white',
          background: '#0B0B0A',
          width: '100%',
          height: '100%',
          padding: '80px 120px',
          textAlign: 'left',
          justifyContent: 'flex-start',
          alignItems: 'flex-start',
          fontWeight: 'bold',
        }}
      >
        <div style={{ fontSize: 120, marginBottom: 40 }}>ADITYA</div>
        <div style={{ fontSize: 80, opacity: 0.8 }}>Developer Portfolio</div>
        <div style={{ fontSize: 60, opacity: 0.6, marginTop: 60 }}>
          Experimental • Brutalist • Craft
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        {
          name: 'Space Grotesk',
          data: await fetch(
            'https://fonts.gstatic.com/s/spacegrotesk/v14/UcbFK2Rr9zQ5uNq3NdTiL_8fDRomRk9 LG44ggsw0IYrZ3PiuB0.woff2'
          ).then((res) => res.arrayBuffer()),
          style: 'fontWeight: 700',
        },
      ],
    },
  )
}