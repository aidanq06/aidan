import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'

export const alt = 'Aidan Quach — Computer Science, University of Florida'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function OpenGraphImage() {
  const font = await readFile(join(process.cwd(), 'public/portfolio/fonts/source-code-pro.ttf'))

  return new ImageResponse(
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      width: '100%',
      height: '100%',
      padding: '70px 84px',
      background: '#131413',
      color: '#efefea',
      fontFamily: 'Source Code Pro',
    }}>
      <div style={{ display: 'flex', fontSize: 23, letterSpacing: 3, color: '#a3a59c' }}>
        PERSONAL PORTFOLIO
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 16 }}>
        <div style={{ display: 'flex', background: '#efefea', color: '#131413', padding: '8px 22px', fontSize: 72 }}>
          AIDAN QUACH
        </div>
        <div style={{ display: 'flex', background: '#efefea', color: '#131413', padding: '9px 17px', fontSize: 28 }}>
          COMPUTER SCIENCE, UNIVERSITY OF FLORIDA
        </div>
      </div>
      <div style={{ display: 'flex', width: '100%', borderTop: '1px solid #5f6158', paddingTop: 20, fontSize: 25 }}>
        aidanquach.dev
      </div>
    </div>,
    { ...size, fonts: [{ name: 'Source Code Pro', data: font, weight: 400 }] },
  )
}
