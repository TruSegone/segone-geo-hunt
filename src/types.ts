export type GPSMode = "live";

export interface PlayerLocation {
  latitude: number;
  longitude: number;
  accuracy: number;
  mode: GPSMode;
}
