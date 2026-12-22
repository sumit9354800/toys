"use client";

import { animate } from "motion/react";
import { useFeedback } from "@/lib/store";

function visibleCartTarget(host: HTMLElement) {
  return Array.from(host.querySelectorAll<HTMLElement>("[data-cart-target]")).find(
    (element) => element.getClientRects().length > 0,
  );
}

/** In a gallery, only one of the pictures is in view. */
function isOnScreen(element: HTMLElement) {
  const { left, width } = element.getBoundingClientRect();
  const centre = left + width / 2;
  return centre > 0 && centre < window.innerWidth;
}

const bounceBadge = () => useFeedback.setState((state) => ({ bounce: state.bounce + 1 }));

/**
 * Sends a copy of the product picture to the cart icon that is on screen,
 * then bounces the cart badge. `button` must sit inside [data-fly-from].
 */
export function flyToCart(button: HTMLElement) {
  // Inside an open dialog, the copy has to live in the dialog to be visible.
  const host = button.closest("dialog") ?? document.body;
  const pictures = button.closest("[data-fly-from]")?.querySelectorAll<HTMLElement>("[data-product-picture]") ?? [];
  const picture = Array.from(pictures).find(isOnScreen) ?? pictures[0];
  const target = visibleCartTarget(host);
  if (!picture || !target || matchMedia("(prefers-reduced-motion: reduce)").matches) {
    bounceBadge();
    return;
  }

  const from = picture.getBoundingClientRect();
  const to = target.getBoundingClientRect();
  const copy = picture.cloneNode(true) as HTMLElement;
  copy.removeAttribute("data-product-picture");
  copy.setAttribute("aria-hidden", "true");
  Object.assign(copy.style, {
    position: "fixed",
    inset: "auto",
    left: `${from.left}px`,
    top: `${from.top}px`,
    width: `${from.width}px`,
    height: `${from.height}px`,
    margin: "0",
    zIndex: "100",
    pointerEvents: "none",
  });
  host.append(copy);

  const dx = to.left + to.width / 2 - (from.left + from.width / 2);
  const dy = to.top + to.height / 2 - (from.top + from.height / 2);
  const lift = Math.min(from.top, 70);
  const scale = 28 / from.width;

  animate(
    copy,
    {
      x: [0, dx * 0.35, dx],
      y: [0, dy * 0.25 - lift, dy],
      scale: [1, 0.62, scale],
      rotate: [0, -10, 14],
      opacity: [1, 1, 0.6],
    },
    { duration: 0.7, times: [0, 0.4, 1], ease: ["easeOut", "easeIn"] },
  ).then(() => {
    copy.remove();
    bounceBadge();
  });
}
