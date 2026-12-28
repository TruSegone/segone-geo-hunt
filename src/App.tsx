import { useMemo, useState } from "react";
import {
  Activity, Compass, Crosshair, Gem, LocateFixed, MapPin,
  Radio, ShieldCheck, Sparkles, Trophy, Zap, Target, Footprints,
} from "lucide-react";
import OrbScene from "./components/OrbScene";
import { usePlayerLocation } from "./hooks/usePlayerLocation";

const COLLECTION_RADIUS_METRES = 15;
const MAX_GPS_ACCURACY_METRES = 25;

function distanceMetres(
  a: { latitude: number; longitude: number },
  b: { latitude: number; longitude: number },
) {
  const toRad = (degrees: number) => (degrees * Math.PI) / 180;
  const earthRadius = 6_371_000;
  const dLat = toRad(b.latitude - a.latitude);
  const dLon = toRad(b.longitude - a.longitude);
  const lat1 = toRad(a.latitude);
  const lat2 = toRad(b.latitude);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) ** 2;
  return 2 * earthRadius * Math.asin(Math.sqrt(h));
}

export default function App() {
  const [target, setTarget] = useState<{ latitude: number; longitude: number } | null>(null);
  const [collected, setCollected] = useState(false);
  const [xp, setXp] = useState(0);
  const [showReward, setShowReward] = useState(false);
  const { location, status, loading, startTracking, stopTracking } = usePlayerLocation();

  const distance = useMemo(() => {
    if (!location || !target) return null;
    return distanceMetres(location, target);
  }, [location, target]);

  const gpsAccurate = !!location && location.accuracy <= MAX_GPS_ACCURACY_METRES;
  const inRange = distance !== null && distance <= COLLECTION_RADIUS_METRES;
  const canCollect = !!target && gpsAccurate && inRange && !collected;

  const setTargetHere = () => {
    if (!location || !gpsAccurate) return;
    setTarget({ latitude: location.latitude, longitude: location.longitude });
    setCollected(false);
    setShowReward(false);
  };

  const collectCore = () => {
    if (!canCollect) return;
    setCollected(true);
    setXp((current) => current + 10);
    setShowReward(true);
  };

  const resetTarget = () => {
    setTarget(null);
    setCollected(false);
    setShowReward(false);
  };

  return (
    <main className="app-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="topbar">
        <a className="brand" href="#" aria-label="SEGONE Arcade home">
          <span className="brand-mark"><Zap size={19} fill="currentColor" /></span>
          <span><strong>SEGONE</strong><small>ARCADE / FIELD OPERATIONS</small></span>
        </a>
        <div className="top-status"><span className="live-dot" /> GPS FIELD TEST</div>
        <div className="profile-chip"><span className="avatar">E</span><span>EXPLORER</span><b>LVL 01</b></div>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span /> REAL-WORLD LOCATION TRACKING</div>
          <h1>GEO <span>HUNT</span></h1>
          <p className="tagline">Explore. Discover. Collect.</p>
          <p className="intro">Live GPS is active. Set a test target at your current position, walk away, and return to verify proximity-based collection.</p>
        </div>
        <div className="hero-stats">
          <div className="stat-card"><span>PLAYER LEVEL</span><strong>01</strong><small>ROOKIE EXPLORER</small></div>
          <div className="stat-card"><span>TOTAL XP</span><strong>{xp.toString().padStart(3, "0")}</strong><small>10 XP PER VERIFIED TEST</small></div>
        </div>
      </section>

      <section className="game-layout">
        <div className="scene-panel">
          <div className="scene-topline">
            <div><span className="scene-kicker">GPS PROXIMITY TEST</span><strong>{target ? "TEST TARGET REGISTERED" : "SET A TARGET TO BEGIN"}</strong></div>
            <span className="rarity"><i /> {COLLECTION_RADIUS_METRES}M COLLECTION RADIUS</span>
          </div>
          <div className="scene-canvas">
            <OrbScene collected={collected} />
            <div className="scene-crosshair"><Crosshair size={18} /></div>
            <div className="scene-label"><span className="live-dot" /> 3D TARGET VISUAL</div>
            {showReward && <div className="reward-toast"><Sparkles size={18} /> TEST COLLECTION ACCEPTED <b>+10 XP</b></div>}
            {collected && <div className="collected-overlay"><div className="check-orb"><Gem size={28}/></div><strong>CORE ACQUIRED</strong><span>GPS PROXIMITY CHECK PASSED</span></div>}
          </div>
          <div className="scene-footer">
            <div><span className="mini-label">TARGET</span><strong>{target ? "GPS TEST ANCHOR" : "NOT SET"}</strong></div>
            <div><span className="mini-label">DISTANCE</span><strong>{distance === null ? "—" : `${Math.round(distance)} M`}</strong></div>
            <div><span className="mini-label">RANGE</span><strong>{COLLECTION_RADIUS_METRES} M</strong></div>
          </div>
        </div>

        <aside className="control-panel">
          <div className="panel-heading"><div><span className="eyebrow">FIELD OPERATIONS</span><h2>GPS VALIDATION</h2></div><Activity size={19}/></div>
          <div className="radar-wrap">
            <div className="radar">
              <div className="radar-ring ring-a"/><div className="radar-ring ring-b"/><div className="radar-ring ring-c"/>
              <div className="radar-sweep"/>
              <div className="radar-center"><LocateFixed size={21}/></div>
              {target && <span className="radar-target target-a"/>}
            </div>
            <span className="radar-caption">{target ? "TEST TARGET LOCKED" : "AWAITING TARGET ANCHOR"}</span>
          </div>

          <div className="location-box">
            <div className="location-title"><MapPin size={15}/><span>LIVE DEVICE LOCATION</span><span className="accuracy">{location ? `±${Math.round(location.accuracy)}M` : "NO FIX"}</span></div>
            <strong>{location ? `${location.latitude.toFixed(6)}°, ${location.longitude.toFixed(6)}°` : "Waiting for GPS…"}</strong>
            <small className={location && gpsAccurate ? "gps-good" : "gps-warn"}>{status}</small>
            {distance !== null && <div className="distance-readout"><Target size={14}/> {distance.toFixed(1)} metres from test target</div>}
          </div>

          <div className="gps-actions">
            <button className="button button-secondary" onClick={startTracking} disabled={loading}>
              <LocateFixed size={16}/>{loading ? "ACQUIRING GPS…" : "START LIVE GPS"}
            </button>
            <button className="button button-ghost" onClick={stopTracking}>STOP</button>
          </div>

          <button className="button button-secondary target-button" onClick={setTargetHere} disabled={!location || !gpsAccurate}>
            <Target size={16}/> SET TEST TARGET HERE
          </button>

          <div className="mission-card">
            <div className="mission-icon"><Footprints size={18}/></div>
            <div><span>FIELD TEST INSTRUCTIONS</span><strong>{!location ? "Acquire a GPS fix" : !target ? "Anchor your starting position" : inRange ? "You are inside the collection radius" : "Move back towards your target"}</strong><small>{!location ? "Start live GPS and allow location permission." : !target ? "Only set the anchor when GPS accuracy is 25m or better." : `Collection requires ≤${COLLECTION_RADIUS_METRES}m distance and ≤${MAX_GPS_ACCURACY_METRES}m accuracy.`}</small></div>
          </div>

          <button className="button button-primary collect-button" onClick={collectCore} disabled={!canCollect}>
            <Gem size={18}/> {collected ? "CORE ALREADY COLLECTED" : "COLLECT ENERGY CORE"}
            <span>{canCollect ? "+10 XP" : !target ? "NO TARGET" : !gpsAccurate ? "GPS LOW ACCURACY" : !inRange ? "OUT OF RANGE" : "READY"}</span>
          </button>
          <button className="button button-ghost reset-button" onClick={resetTarget}>RESET TEST TARGET</button>
          <p className="prototype-note"><ShieldCheck size={13}/> Device GPS + client-side distance check. This is a field-test gate, not production anti-cheat or server-authoritative rewards.</p>
        </aside>
      </section>

      <section className="bottom-grid">
        <div className="bottom-card"><div className="bottom-icon"><Trophy size={18}/></div><div><span>EXPLORER RANK</span><strong>ROOKIE</strong></div><small>FIELD TEST</small></div>
        <div className="bottom-card"><div className="bottom-icon"><Gem size={18}/></div><div><span>CORES COLLECTED</span><strong>{collected ? "01" : "00"}</strong></div><small>THIS SESSION</small></div>
        <div className="bottom-card"><div className="bottom-icon"><MapPin size={18}/></div><div><span>GPS MODE</span><strong>{location ? "LIVE" : "OFFLINE"}</strong></div><small>FOREGROUND ONLY</small></div>
      </section>
      <footer><span>© 2026 SEGONE ARCADE</span><span>ENGINEERING THE NEXT.</span><span>GEO HUNT / GPS FIELD TEST</span></footer>
    </main>
  );
}
