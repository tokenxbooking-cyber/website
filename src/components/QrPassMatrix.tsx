import React from 'react';

interface QrPassMatrixProps {
  value: string;
  size?: number;
}

/**
 * Generates a deterministic, high-contrast vector pass grid for a token code.
 * Uses pure hashing of the token string (no external image or library dependencies).
 */
export const QrPassMatrix: React.FC<QrPassMatrixProps> = ({ value, size = 96 }) => {
  const grid = 15;
  let hash = 2166136261;
  for (let i = 0; i < value.length; i++) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }

  const isFinderCell = (r: number, c: number) => {
    const inCorner = (rr: number, cc: number) => {
      if (rr > 4 || cc > 4) return false;
      const border = rr === 0 || rr === 4 || cc === 0 || cc === 4;
      const center = rr === 2 && cc === 2;
      return border || center;
    };
    return (
      inCorner(r, c) ||
      inCorner(r, grid - 1 - c) ||
      inCorner(grid - 1 - r, c)
    );
  };

  const isCornerZone = (r: number, c: number) =>
    (r < 6 && c < 6) ||
    (r < 6 && c >= grid - 6) ||
    (r >= grid - 6 && c < 6);

  const cells: Array<{ r: number; c: number }> = [];
  for (let r = 0; r < grid; r++) {
    for (let c = 0; c < grid; c++) {
      if (isCornerZone(r, c)) {
        if (isFinderCell(r, c)) cells.push({ r, c });
      } else {
        const bitSeed = Math.imul(hash ^ (r * 31 + c * 17), 2654435761) >>> 0;
        if ((bitSeed & 3) === 0 || (bitSeed & 3) === 1) {
          cells.push({ r, c });
        }
      }
    }
  }

  const cellSize = 100 / grid;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      role="img"
      aria-label={`Verification code matrix for token ${value}`}
      className="bg-white rounded-lg p-1.5 border border-slate-200 shrink-0"
    >
      <rect width="100" height="100" fill="#FFFFFF" />
      {cells.map(({ r, c }) => (
        <rect
          key={`${r}-${c}`}
          x={c * cellSize}
          y={r * cellSize}
          width={cellSize * 0.92}
          height={cellSize * 0.92}
          rx={0.6}
          fill="#04113B"
        />
      ))}
    </svg>
  );
};
