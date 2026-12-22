"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, X, ImageIcon, Maximize2 } from "lucide-react";
import { gallery, milestones } from "../data/site";
export function Modal({
  children,
  close,
  title,
}: {
  children: React.ReactNode;
  close: () => void;
  title: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    ref.current?.showModal();
  }, []);
  return (
    <dialog aria-label={title} ref={ref} onClose={close}>
      <button
        className="close"
        aria-label="Fechar"
        onClick={() => ref.current?.close()}
      >
        <X />
      </button>
      {children}
    </dialog>
  );
}
export function Gallery() {
  const [i, set] = useState(-1),
    photos = gallery.filter((a) => a[1]);
  return (
    <>
      <div className="gallery">
        {photos.map(([label, url], k) => (
          <button key={label} onClick={() => set(k)}>
            <Image src={url} alt="" width={540} height={304} />
            <span>
              {label}
              <Maximize2 size={16} />
            </span>
          </button>
        ))}
      </div>
      <div className="slots">
        {gallery
          .filter((a) => !a[1])
          .map(([label]) => (
            <div key={label}>
              <ImageIcon />
              {label} · foto pendente
            </div>
          ))}
      </div>
      {i >= 0 && (
        <Modal title="Galeria" close={() => set(-1)}>
          <Image
            className="large"
            src={photos[i][1]}
            width={1200}
            height={675}
            alt={photos[i][0]}
          />
          <div className="controls">
            <button
              aria-label="Anterior"
              onClick={() => set((i + photos.length - 1) % photos.length)}
            >
              <ArrowLeft />
            </button>
            <span aria-live="polite">{photos[i][0]}</span>
            <button
              aria-label="Próxima"
              onClick={() => set((i + 1) % photos.length)}
            >
              <ArrowRight />
            </button>
          </div>
        </Modal>
      )}
    </>
  );
}
export function Years() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (
      !el ||
      matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    )
      return;
    let timer: number;
    const ob = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        ob.disconnect();
        let n = 0;
        timer = window.setInterval(() => {
          el.textContent = String(++n);
          if (n >= 30) clearInterval(timer);
        }, 28);
      }
    });
    ob.observe(el);
    return () => {
      ob.disconnect();
      clearInterval(timer);
    };
  }, []);
  return (
    <div className="years">
      <b>
        <span ref={ref}>30</span> anos
      </b>
      Marco comemorativo da Zequinha
    </div>
  );
}
export function Timeline() {
  return (
    <div className="timeline">
      {milestones.map((m, i) => (
        <details key={m.title} open={i === 0}>
          <summary>
            {m.date} · {m.title}
          </summary>
          <p>{m.text}</p>
          {m.photo && (
            <Image src={m.photo} width={280} height={280} alt={m.title} />
          )}
        </details>
      ))}
    </div>
  );
}
