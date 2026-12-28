import { useCallback, useEffect, useRef, useState } from "react";
import type { PlayerLocation } from "../types";

export function usePlayerLocation() {
  const [location, setLocation] = useState<PlayerLocation | null>(null);
  const [status, setStatus] = useState("GPS NOT STARTED");
  const [loading, setLoading] = useState(false);
  const watchId = useRef<number | null>(null);

  const stopTracking = useCallback(() => {
    if (watchId.current !== null && "geolocation" in navigator) {
      navigator.geolocation.clearWatch(watchId.current);
      watchId.current = null;
    }
    setLoading(false);
  }, []);

  const startTracking = useCallback(() => {
    if (!window.isSecureContext) {
      setStatus("GPS REQUIRES HTTPS OR LOCALHOST");
      return;
    }
    if (!("geolocation" in navigator)) {
      setStatus("THIS BROWSER DOES NOT SUPPORT GPS");
      return;
    }

    stopTracking();
    setLocation(null);
    setLoading(true);
    setStatus("WAITING FOR GPS FIX…");

    watchId.current = navigator.geolocation.watchPosition(
      (position) => {
        setLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy,
          mode: "live",
        });
        setStatus(
          position.coords.accuracy <= 25
            ? "LIVE GPS · ACCURACY ACCEPTABLE"
            : "LIVE GPS · WAITING FOR BETTER ACCURACY",
        );
        setLoading(false);
      },
      (error) => {
        const messages: Record<number, string> = {
          1: "LOCATION PERMISSION DENIED",
          2: "GPS POSITION UNAVAILABLE",
          3: "GPS REQUEST TIMED OUT",
        };
        setStatus(messages[error.code] ?? "GPS ERROR");
        setLoading(false);
        stopTracking();
      },
      {
        enableHighAccuracy: true,
        maximumAge: 0,
        timeout: 20000,
      },
    );
  }, [stopTracking]);

  useEffect(() => stopTracking, [stopTracking]);

  return { location, status, loading, startTracking, stopTracking };
}
