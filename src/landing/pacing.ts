// One stage interval per agent, followed by a hold for the last sheet.
export const interval = 1.5;
export const storyLength = 4.6;
export const wheelGain = 0.72;

// Accumulate trackpad motion within a gesture. Never carry the tail of a flick
// through a cut, into the next record, or across a change of direction.
export function gesture() {
  let travel = 0;
  let last = -Infinity;
  let fired = false;
  const reset = () => {
    travel = 0;
    last = -Infinity;
    fired = false;
  };
  function push(delta: number, threshold: number, now: number) {
    if (!delta) return false;
    if (now - last > 320 || delta * travel < 0) reset();
    last = now;
    travel += delta;
    if (fired || Math.abs(travel) < threshold) return false;
    fired = true;
    return true;
  }
  return { reset, push };
}
export function wheelPixels(event: WheelEvent, delta = event.deltaY) {
  return delta * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? innerHeight : 1);
}
