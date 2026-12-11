import { useEffect, useRef } from "react";

const interactiveSelector = "a, button, [data-cursor-hover]";
const magneticSelector = "[data-magnetic]";
const rippleSelector = "a, button, [data-ripple]";

function InteractionEffects({ theme }) {
  const layerRef = useRef(null);
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const rippleRef = useRef(null);

  useEffect(() => {
    const hasFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!hasFinePointer.matches || prefersReducedMotion.matches) return undefined;

    const layer = layerRef.current;
    const dot = dotRef.current;
    const ring = ringRef.current;
    const ripple = rippleRef.current;
    let targetX = 0;
    let targetY = 0;
    let ringX = 0;
    let ringY = 0;
    let animationFrame = 0;
    let rippleTimeout = 0;
    let activeMagnet = null;

    const resetMagnet = () => {
      if (!activeMagnet) return;
      activeMagnet.style.removeProperty("--magnet-x");
      activeMagnet.style.removeProperty("--magnet-y");
      activeMagnet = null;
    };

    const followPointer = () => {
      ringX += (targetX - ringX) * 0.2;
      ringY += (targetY - ringY) * 0.2;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;

      if (Math.abs(targetX - ringX) > 0.15 || Math.abs(targetY - ringY) > 0.15) {
        animationFrame = window.requestAnimationFrame(followPointer);
      } else {
        ringX = targetX;
        ringY = targetY;
        ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
        animationFrame = 0;
      }
    };

    const handlePointerMove = (event) => {
      if (event.pointerType !== "mouse") return;

      targetX = event.clientX;
      targetY = event.clientY;
      dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
      layer.classList.add("is-visible");

      if (!animationFrame) {
        ringX = ringX || targetX;
        ringY = ringY || targetY;
        animationFrame = window.requestAnimationFrame(followPointer);
      }

      const target = event.target instanceof Element ? event.target : null;
      const hoveredElement = target?.closest(interactiveSelector);
      ring.classList.toggle("is-hovering", Boolean(hoveredElement));

      const magnet = target?.closest(magneticSelector);
      if (magnet !== activeMagnet) resetMagnet();
      if (magnet) {
        activeMagnet = magnet;
        const bounds = magnet.getBoundingClientRect();
        const offsetX = Math.max(-4, Math.min(4, (event.clientX - bounds.left - bounds.width / 2) * 0.08));
        const offsetY = Math.max(-4, Math.min(4, (event.clientY - bounds.top - bounds.height / 2) * 0.08));
        magnet.style.setProperty("--magnet-x", `${offsetX}px`);
        magnet.style.setProperty("--magnet-y", `${offsetY}px`);
      }
    };

    const handlePointerOut = (event) => {
      if (event.relatedTarget) return;
      layer.classList.remove("is-visible");
      ring.classList.remove("is-hovering");
      resetMagnet();
    };

    const handlePointerDown = (event) => {
      const target = event.target instanceof Element ? event.target.closest(rippleSelector) : null;
      if (!target || target.matches(":disabled")) return;

      ripple.style.left = `${event.clientX}px`;
      ripple.style.top = `${event.clientY}px`;
      ripple.classList.remove("is-active");
      void ripple.offsetWidth;
      ripple.classList.add("is-active");
      window.clearTimeout(rippleTimeout);
      rippleTimeout = window.setTimeout(() => ripple.classList.remove("is-active"), 460);
    };

    document.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("pointerout", handlePointerOut);
    document.addEventListener("pointerdown", handlePointerDown, { passive: true });

    return () => {
      document.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerout", handlePointerOut);
      document.removeEventListener("pointerdown", handlePointerDown);
      window.cancelAnimationFrame(animationFrame);
      window.clearTimeout(rippleTimeout);
      resetMagnet();
    };
  }, []);

  return (
    <div className={`cursor-interaction-layer theme-${theme}`} ref={layerRef} aria-hidden="true">
      <span className="custom-cursor-dot" ref={dotRef}><span /></span>
      <span className="custom-cursor-ring" ref={ringRef}><span /></span>
      <span className="click-ripple" ref={rippleRef} />
    </div>
  );
}

export default InteractionEffects;
