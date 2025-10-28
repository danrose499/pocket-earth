export const EARTH_RADIUS_M = 6371000;

export function degToRad(deg: number) {
  return (deg * Math.PI) / 180;
}

export function latLonToVec3(
  latDeg: number,
  lonDeg: number,
  radius = 1,
  elevationMeters = 0
) {
  const lat = degToRad(latDeg);
  const lon = degToRad(lonDeg);
  const h = radius + elevationMeters / EARTH_RADIUS_M;
  const clat = Math.cos(lat);
  const x = h * clat * Math.cos(lon);
  const y = h * Math.sin(lat);
  const z = h * clat * Math.sin(lon);
  return { x, y, z } as const;
}
