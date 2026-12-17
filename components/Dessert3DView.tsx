import { Dessert } from "interfaces";
import { useEffect, useRef, useState } from "react";
import { useDidMount, useWillUnmount } from "rooks";
import { DessertRenderer } from "./DessertRenderer";

// How long a card may stay off-screen before its WebGL context is released.
// iOS Safari evicts contexts under memory pressure; keeping fewer resident
// reduces the chance ours get killed mid-session.
const HIDDEN_DISPOSE_DELAY_MS = 15_000;

export default function Dessert3DView({
  dessert,
  doInitialSpin = false,
}: {
  dessert: Dessert;
  doInitialSpin?: boolean;
}) {
  const [isVisible, setIsVisible] = useState(false);
  const container = useRef(null);
  const dessertRender = useRef(null);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const resizeObserver = new ResizeObserver(() =>
    dessertRender.current?.updateCanvasSize({ force: true })
  );

  const intersectionObserver = new IntersectionObserver(
    (entries) => {
      setIsVisible(entries?.[0]?.isIntersecting);
    },
    { threshold: 0 }
  );

  useDidMount(() => {
    resizeObserver.observe(container.current, { box: "content-box" });
    intersectionObserver.observe(container.current);
  });

  useWillUnmount(() => {
    resizeObserver.disconnect();
    intersectionObserver.disconnect();
    if (hideTimer.current) {
      clearTimeout(hideTimer.current);
      hideTimer.current = null;
    }
    dessertRender.current?.destroy();
  });

  useEffect(() => {
    if (isVisible) {
      if (hideTimer.current) {
        clearTimeout(hideTimer.current);
        hideTimer.current = null;
      }

      if (!dessertRender.current) {
        // May be a re-mount after the renderer was disposed while hidden.
        // Model and texture responses come from three.js's Cache, so this
        // is mostly CPU work (Draco decode) rather than network.
        dessertRender.current = new DessertRenderer(dessert, container, {
          doInitialSpin,
        });
        dessertRender.current.render();
      }

      dessertRender.current.resume();
    } else if (dessertRender.current) {
      dessertRender.current.pause();

      // Release the context if the card stays off-screen, so long browsing
      // sessions don't accumulate one live WebGL context per card.
      hideTimer.current = setTimeout(() => {
        dessertRender.current?.destroy();
        dessertRender.current = null;
        hideTimer.current = null;
      }, HIDDEN_DISPOSE_DELAY_MS);
    }
  }, [isVisible, dessert, doInitialSpin]);

  return (
    <div
      ref={container}
      className={`swiper-no-swiping h-full transition-opacity delay-100 duration-300 ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}
    ></div>
  );
}
