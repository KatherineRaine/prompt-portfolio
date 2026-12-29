import { useCallback, useEffect, useRef, useState } from 'react';

// Below this width the dial becomes an edge-on wheel. Keep in step with Skills.scss.
export const WHEEL_QUERY = '(max-width: 719px)';

const DRAG_THRESHOLD = 6; // px before a press counts as a drag instead of a click
const mod = (n, m) => ((n % m) + m) % m;
const shortest = (deg) => mod(deg + 180, 360) - 180;
const matches = (query) => window.matchMedia(query).matches;

// Owns the rotation of a ring of `count` items. The angle is written to the
// --angle CSS variable, so spinning never re-renders React; only a change of
// the selected item does.
export default function useRotary(count) {
  const step = 360 / count;
  const ref = useRef(null);
  const state = useRef({ angle: 0, frame: 0, drag: null, dragged: false });
  const [active, setActive] = useState(0);
  const [dragging, setDragging] = useState(false);

  const indexAt = useCallback(
    (angle) => mod(Math.round(-angle / step), count),
    [step, count]
  );

  const apply = useCallback((angle) => {
    state.current.angle = angle;
    ref.current?.style.setProperty('--angle', `${angle}deg`);
  }, []);

  // Spring to a resting angle, carrying over any speed from the drag.
  const settle = useCallback((target, velocity = 0) => {
    const s = state.current;
    cancelAnimationFrame(s.frame);
    if (matches('(prefers-reduced-motion: reduce)')) {
      apply(target);
      return;
    }
    let last = performance.now();
    let speed = velocity;
    const tick = (now) => {
      const dt = Math.min((now - last) / 1000, 0.032);
      last = now;
      speed += ((target - s.angle) * 130 - speed * 19) * dt;
      const next = s.angle + speed * dt;
      if (Math.abs(target - next) < 0.05 && Math.abs(speed) < 1) {
        apply(target);
        return;
      }
      apply(next);
      s.frame = requestAnimationFrame(tick);
    };
    s.frame = requestAnimationFrame(tick);
  }, [apply]);

  const select = useCallback((index) => {
    const i = mod(index, count);
    const { angle } = state.current;
    setActive(i);
    settle(angle + shortest(-i * step - angle));
  }, [count, settle, step]);

  useEffect(() => {
    const s = state.current;
    return () => cancelAnimationFrame(s.frame);
  }, []);

  // Degrees of rotation for a pointer move: around the hub on the dial,
  // along the surface on the wheel.
  const travel = (drag, event) => {
    if (drag.wheel) {
      return ((event.clientX - drag.x) / drag.radius) * (180 / Math.PI);
    }
    const a = Math.atan2(event.clientY - drag.cy, event.clientX - drag.cx);
    const b = Math.atan2(drag.y - drag.cy, drag.x - drag.cx);
    return shortest((a - b) * (180 / Math.PI));
  };

  const onPointerDown = (event) => {
    if (event.button !== 0) return;
    const s = state.current;
    const box = ref.current.getBoundingClientRect();
    s.dragged = false;
    s.drag = {
      id: event.pointerId,
      wheel: matches(WHEEL_QUERY),
      radius: box.width / 2,
      cx: box.left + box.width / 2,
      cy: box.top + box.height / 2,
      x0: event.clientX,
      y0: event.clientY,
      x: event.clientX,
      y: event.clientY,
      time: event.timeStamp,
      velocity: 0
    };
  };

  const onPointerMove = (event) => {
    const s = state.current;
    const { drag } = s;
    if (!drag || drag.id !== event.pointerId) return;
    if (!s.dragged) {
      const far = Math.hypot(event.clientX - drag.x0, event.clientY - drag.y0);
      if (far < DRAG_THRESHOLD) return;
      s.dragged = true;
      setDragging(true);
      cancelAnimationFrame(s.frame);
      // Captured only once it is a drag, so plain clicks still reach the icons.
      ref.current.setPointerCapture(event.pointerId);
    }
    const delta = travel(drag, event);
    const dt = Math.max(event.timeStamp - drag.time, 1) / 1000;
    drag.velocity = drag.velocity * 0.6 + (delta / dt) * 0.4;
    drag.x = event.clientX;
    drag.y = event.clientY;
    drag.time = event.timeStamp;
    apply(s.angle + delta);
    setActive(indexAt(s.angle));
  };

  const onPointerEnd = (event) => {
    const s = state.current;
    const { drag } = s;
    if (!drag || drag.id !== event.pointerId) return;
    s.drag = null;
    if (!s.dragged) return;
    setDragging(false);
    const resting = event.timeStamp - drag.time > 80;
    const speed = resting ? 0 : Math.max(-900, Math.min(900, drag.velocity));
    const target = Math.round((s.angle + speed * 0.16) / step) * step;
    setActive(indexAt(target));
    settle(target, speed);
  };

  // The click that ends a drag must not also pick an icon.
  const onClickCapture = (event) => {
    if (!state.current.dragged) return;
    state.current.dragged = false;
    if (event.detail === 0) return; // keyboard
    event.preventDefault();
    event.stopPropagation();
  };

  return {
    ref,
    active,
    dragging,
    select,
    handlers: {
      onPointerDown,
      onPointerMove,
      onPointerUp: onPointerEnd,
      onPointerCancel: onPointerEnd,
      onClickCapture
    }
  };
}
