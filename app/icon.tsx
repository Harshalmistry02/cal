import { ImageResponse } from 'next/og';

export const size = {
  width: 64,
  height: 64,
};

export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          display: 'flex',
          height: '100%',
          width: '100%',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#242424',
          color: '#ffffff',
          fontSize: 30,
          fontWeight: 700,
          letterSpacing: -1,
        }}
      >
        E
      </div>
    ),
    size,
  );
}
