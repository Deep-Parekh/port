import { ImageResponse } from 'next/og';

export const alt = 'Deep Parekh — I lead delivery of AI & full-stack products';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

// Link preview card. Colors mirror the dark theme in globals.css.
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: 90,
          background: '#0e1116',
          color: '#d3dae3',
        }}
      >
        <div style={{ fontSize: 40, color: '#7fb094' }}>Deep Parekh</div>
        <div style={{ fontSize: 80, marginTop: 28 }}>I lead delivery of</div>
        <div style={{ fontSize: 80, color: '#82a7c9' }}>AI & full-stack products</div>
        <div style={{ fontSize: 32, marginTop: 40, color: '#8b949e' }}>
          5+ years in software · M.S. in Artificial Intelligence
        </div>
      </div>
    ),
    size,
  );
}
