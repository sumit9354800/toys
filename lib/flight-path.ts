type Point = { x: number; y: number };
type Curve = [Point, Point, Point, Point];

export type Flight = {
  /** Scene size that the path is drawn in. */
  width: number;
  height: number;
  start: Point;
  /** Cubic curves: control point, control point, end point. */
  curves: [number, number, number, number, number, number][];
  /** Resting tilt in degrees. */
  rest: number;
};

export function pathData({ start, curves }: Flight) {
  return `M${start.x} ${start.y}` + curves.map((curve) => `C${curve.join(" ")}`).join("");
}

function pointOn([a, b, c, d]: Curve, t: number): Point {
  const u = 1 - t;
  const mix = (k: "x" | "y") =>
    u * u * u * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t * t * t * d[k];
  return { x: mix("x"), y: mix("y") };
}

/**
 * Turns a path into two matching CSS keyframe rules: one moves the plane with
 * transform only, the other uncovers the dashed trail behind it. Built once on
 * the server, so the hero needs no JavaScript in the browser.
 */
export function flightKeyframes(name: string, flight: Flight, steps = 44) {
  let from = flight.start;
  const curves = flight.curves.map(([ax, ay, bx, by, x, y]): Curve => {
    const curve: Curve = [from, { x: ax, y: ay }, { x: bx, y: by }, { x, y }];
    from = { x, y };
    return curve;
  });
  const end = from;

  // Walk the curve and record distance and heading, without jumps at 180 degrees.
  const samples: (Point & { distance: number; angle: number })[] = [];
  let distance = 0;
  let angle = 0;
  let previous: Point | null = null;
  for (const curve of curves) {
    for (let i = previous ? 1 : 0; i <= 120; i++) {
      const point = pointOn(curve, i / 120);
      if (previous) {
        const dx = point.x - previous.x;
        const dy = point.y - previous.y;
        distance += Math.hypot(dx, dy);
        let heading = (Math.atan2(dy, dx) * 180) / Math.PI;
        while (heading - angle > 180) heading -= 360;
        while (heading - angle < -180) heading += 360;
        angle = heading;
      }
      samples.push({ ...point, distance, angle });
      previous = point;
    }
  }
  const turns = Math.round((angle - flight.rest) / 360) * 360;
  const restAngle = flight.rest + turns;

  const plane: string[] = [];
  const trail: string[] = [];
  for (let step = 0; step <= steps; step++) {
    const time = step / steps;
    const progress = 1 - (1 - time) ** 2.1;
    const target = progress * distance;
    const sample = samples.find((item) => item.distance >= target - 1e-6) ?? samples[samples.length - 1];
    // Ease from the path's heading into the resting tilt near the end.
    const settle = Math.max(0, (progress - 0.8) / 0.2);
    const tilt = sample.angle + (restAngle - sample.angle) * settle;
    const x = (((sample.x - end.x) / flight.width) * 100).toFixed(2);
    const y = (((sample.y - end.y) / flight.height) * 100).toFixed(2);
    const percent = (time * 100).toFixed(2);
    plane.push(`${percent}%{transform:translate(${x}%,${y}%) rotate(${tilt.toFixed(1)}deg)}`);
    trail.push(`${percent}%{stroke-dashoffset:${(1 - progress).toFixed(4)}}`);
  }
  return {
    css: `@keyframes ${name}-plane{${plane.join("")}}@keyframes ${name}-trail{${trail.join("")}}`,
    origin: `${((end.x / flight.width) * 100).toFixed(2)}% ${((end.y / flight.height) * 100).toFixed(2)}%`,
    end,
    restAngle,
  };
}
