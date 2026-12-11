import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'Abdullah Al Mohaymen Rafi — Full-Stack Engineer';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: 'linear-gradient(180deg, #0f6a82 0%, #0a2230 55%, #03101a 100%)',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px',
        }}
      >
        <div style={{ color: '#7ef0e8', fontSize: 26, marginBottom: 24 }}>
          rafi.
        </div>
        <div
          style={{
            color: '#eef9fb',
            fontSize: 64,
            fontWeight: 700,
            lineHeight: 1.1,
            marginBottom: 24,
          }}
        >
          Abdullah Al Mohaymen Rafi
        </div>
        <div style={{ color: '#c3dde3', fontSize: 30 }}>
          Full-Stack Engineer — React · Next.js · Node.js · MongoDB
        </div>
      </div>
    ),
    { ...size },
  );
}
