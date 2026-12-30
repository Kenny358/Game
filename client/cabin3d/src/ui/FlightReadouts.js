// Scoped adaptation of Gemini Round 6 readability cues. Presentation only.
// All values come from the frozen V2 snapshot; no integration or scoring here.
const oneDecimal = value => Math.round(value * 10) / 10 || 0;
const missing = () => ({ text: '—', tone: '' });
export function computeFlightReadouts(snapshot) {
  const f = snapshot?.flight || {};
  const result = { throttle: missing(), verticalSpeed: missing(), lateral: missing() };
  if (Number.isFinite(f.throttle) && f.throttle >= 0 && f.throttle <= 1) {
    result.throttle = { text: `${Math.round(f.throttle * 100)}%`, tone: '' };
  }
  if (Number.isFinite(f.verticalSpeedMps)) {
    const v = oneDecimal(f.verticalSpeedMps);
    const airborne = ['takeoff', 'cruise', 'approach'].includes(snapshot.phase);
    result.verticalSpeed = {
      text: `${v > 0 ? '+' : ''}${v.toFixed(1)} m/s`,
      tone: airborne && f.verticalSpeedMps <= -6.5 ? 'danger' : airborne && f.verticalSpeedMps < -3.5 ? 'warn' : '',
    };
  }
  if (Number.isFinite(f.lateralOffsetM)) {
    const v = oneDecimal(f.lateralOffsetM);
    const halfWidth = Number.isFinite(snapshot.route?.runwayWidthM) && snapshot.route.runwayWidthM > 0 ? snapshot.route.runwayWidthM / 2 : null;
    result.lateral = {
      text: v === 0 ? '中线 0.0 m' : `${v > 0 ? '右' : '左'} ${Math.abs(v).toFixed(1)} m`,
      tone: halfWidth !== null && Math.abs(f.lateralOffsetM) > halfWidth ? 'danger' : Math.abs(f.lateralOffsetM) > 10 ? 'warn' : '',
    };
  }
  return result;
}
