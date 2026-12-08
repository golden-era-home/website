"use client";

import Image from "next/image";
import { useEffect, useEffectEvent, useRef, useState } from "react";
import { createPortal } from "react-dom";

import { Icon } from "@/components/ui/icon";
import type { GalleryItem } from "@/content/projects";
import { trapFocus } from "@/lib/focus";

const SIZE_CLASS = { big: " gallery__item--big", wide: " gallery__item--wide", tall: " gallery__item--tall" } as const;

/** Project photo grid with an accessible lightbox (Esc closes, arrow keys step, focus returns to the thumbnail). */
export function Gallery({ items }: { items: GalleryItem[] }) {
  const [index, setIndex] = useState<number | null>(null);
  const triggers = useRef<(HTMLButtonElement | null)[]>([]);
  const dialog = useRef<HTMLDivElement>(null);
  const returnFocus = useRef<HTMLButtonElement | null>(null);
  const isOpen = index !== null;

  const openAt = (i: number) => {
    returnFocus.current = triggers.current[i];
    setIndex(i);
  };
  const close = () => {
    setIndex(null);
    returnFocus.current?.focus();
  };
  const step = (delta: number) => setIndex((i) => (i === null ? i : (i + delta + items.length) % items.length));

  const onKeyDown = useEffectEvent((event: KeyboardEvent) => {
    if (event.key === "Escape") close();
    else if (event.key === "ArrowRight") step(1);
    else if (event.key === "ArrowLeft") step(-1);
    else if (event.key === "Tab") trapFocus(event, dialog.current);
  });

  useEffect(() => {
    if (!isOpen) return;
    dialog.current?.querySelector<HTMLButtonElement>(".lightbox__close")?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handler = (event: KeyboardEvent) => onKeyDown(event);
    document.addEventListener("keydown", handler);
    return () => {
      document.removeEventListener("keydown", handler);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  const current = index === null ? null : items[index];

  return (
    <>
      <div className="gallery" data-reveal-group>
        {items.map((item, i) => (
          <button
            key={item.image.src}
            ref={(el) => {
              triggers.current[i] = el;
            }}
            type="button"
            className={`gallery__item${item.size ? SIZE_CLASS[item.size] : ""}`}
            aria-label={`View larger: ${item.alt}`}
            onClick={() => openAt(i)}
          >
            <Image
              src={item.image}
              alt=""
              placeholder="blur"
              sizes={item.size === "big" || item.size === "wide" ? "(min-width: 1025px) 620px, 100vw" : "(min-width: 1025px) 310px, 50vw"}
              style={item.objectPosition ? { objectPosition: item.objectPosition } : undefined}
            />
            <span className="chip chip--glass">{item.kind}</span>
            <span className="gallery__zoom">
              <Icon name="expand" size="sm" />
            </span>
          </button>
        ))}
      </div>

      {current && index !== null
        ? createPortal(
            <div
              ref={dialog}
              className="lightbox is-open"
              role="dialog"
              aria-modal="true"
              aria-label="Image viewer"
              onClick={(event) => {
                if (event.target === event.currentTarget) close();
              }}
            >
              <button className="lightbox__btn lightbox__close" type="button" aria-label="Close" onClick={close}>
                <Icon name="x" />
              </button>
              <button className="lightbox__btn lightbox__prev" type="button" aria-label="Previous image" onClick={() => step(-1)}>
                <Icon name="arrow-right" />
              </button>
              <figure>
                <Image
                  src={current.image}
                  alt={current.alt}
                  sizes={`${Math.min(current.image.width, 1100)}px`}
                  style={{ width: "auto", height: "auto" }}
                />
                <figcaption>
                  {current.caption}  ·  {index + 1} / {items.length}
                </figcaption>
              </figure>
              <button className="lightbox__btn lightbox__next" type="button" aria-label="Next image" onClick={() => step(1)}>
                <Icon name="arrow-right" />
              </button>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}

