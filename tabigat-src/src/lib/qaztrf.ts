/**
 * QazTRF-23 Transverse Mercator coordinates (6° zones).
 *
 * Ported formula-for-formula from the live tabigat.gov.kz map so the pointer
 * readout shows exactly the numbers people already see there. The live code
 * defines the frame as: a = 6378137, 1/f = 298.2572221009, zone = ⌊1 + λ/6⌋,
 * central meridian = (zone − 1)·6 + 3, scale 1, false easting = zone·10⁶ + 5·10⁵,
 * false northing 0, latitude of origin 0.
 */

export interface QazTrfCoordinate {
  zone: number;
  easting: number;
  northing: number;
}

const SEMI_MAJOR = 6378137;
const INVERSE_FLATTENING = 298.2572221009;
const DEG = Math.PI / 180;

const flattening = 1 / INVERSE_FLATTENING;
const semiMinor = SEMI_MAJOR * (1 - flattening);
const e2 = (SEMI_MAJOR ** 2 - semiMinor ** 2) / SEMI_MAJOR ** 2;
const e = Math.sqrt(e2);
const ePrime2 = e2 / (1 - e2);

export function qazTrfZone(lon: number): number {
  return Math.floor(1 + lon / 6);
}

function meridianArc(phi: number): number {
  return (
    ((1 - e ** 2 / 4 - (3 * e ** 4) / 64 - (5 * e ** 6) / 256) * phi -
      Math.sin(2 * phi) * ((3 * e ** 2) / 8 + (3 * e ** 4) / 32 + (45 * e ** 6) / 1024) +
      Math.sin(4 * phi) * ((15 * e ** 4) / 256 + (45 * e ** 6) / 1024) -
      Math.sin(6 * phi) * ((35 * e ** 6) / 3072)) *
    SEMI_MAJOR
  );
}

/** Convert WGS84 latitude/longitude (degrees) to QazTRF-23 TM easting/northing (metres). */
export function toQazTrf23(lat: number, lon: number): QazTrfCoordinate {
  const zone = qazTrfZone(lon);
  const centralMeridian = ((zone - 1) * 6 + 3) * DEG;
  const falseEasting = 1e6 * zone + 5e5;
  const scale = 1;
  const phi = lat * DEG;

  const N = SEMI_MAJOR / Math.sqrt(1 - (e * Math.sin(phi)) ** 2);
  const T = Math.tan(phi) ** 2;
  const C = (e * Math.cos(phi)) ** 2 / (1 - e ** 2);
  const A = Math.cos(phi) * (lon * DEG - centralMeridian);
  const M = meridianArc(phi);
  const M0 = meridianArc(0);

  const easting =
    scale * N * (A + ((1 - T + C) * A ** 3) / 6 + ((5 - 18 * T + T ** 2 + 72 * C - 58 * ePrime2) * A ** 5) / 120);
  const northing =
    scale *
    (M -
      M0 +
      N *
        Math.tan(phi) *
        (A ** 2 / 2 +
          ((5 - T + 9 * C + 4 * C ** 2) * A ** 4) / 24 +
          ((61 - 58 * T + T ** 2 + 600 * C - 330 * ePrime2) * A ** 6) / 720));

  return { zone, easting: easting + falseEasting, northing };
}
