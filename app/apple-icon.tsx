import { ImageResponse } from 'next/og';

export const size = {
  width: 180,
  height: 180,
};

export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          display: 'flex',
          height: '100%',
          width: '100%',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: 32,
          background: '#242424',
          color: '#ffffff',
          fontSize: 84,
          fontWeight: 700,
          letterSpacing: -4,
        }}
      >
        E
      </div>
    ),
    size,
  );
}
