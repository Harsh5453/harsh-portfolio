import React, { useLayoutEffect, useRef } from "react";
import { X } from "lucide-react";
export default function Modal({ title, close, children }) {
  const ref = useRef();
  useLayoutEffect(() => {
    const d = ref.current;
    d.showModal();
    d.querySelector("input")?.focus({ preventScroll: true });
    return () => d.close();
  }, []);
  return (
    <dialog
      aria-labelledby="title"
      ref={ref}
      onCancel={close}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="bar">
        <b id="title">{title}</b>
        <button aria-label="Close" onClick={close}>
          <X />
        </button>
      </div>
      <div id="detail">{children}</div>
    </dialog>
  );
}
