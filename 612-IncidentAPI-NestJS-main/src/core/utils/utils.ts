import { envs } from "src/config/envs";

export const generateMapboxImage = (
  lostLat: number,
  lostLon: number,
  foundLat: number,
  foundLon: number
): string => {
  const accessToken = envs.MAPBOX_TOKEN;
  const zoom = 14;
  const width = 800;
  const height = 400;

  return `https://api.mapbox.com/styles/v1/mapbox/light-v11/static/` +
    `pin-s-l+ff0000(${lostLon},${lostLat}),` +
    `pin-s-l+0000ff(${foundLon},${foundLat})/` +
    `${foundLon},${foundLat},${zoom}/${width}x${height}?access_token=${accessToken}`;
};
