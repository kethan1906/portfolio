import { useEffect, useRef } from 'react'
import { asset } from '../lib'

type Item = { src: string; alt: string; caption: string }

export function Lightbox({ items, index, onIndex, onClose }: { items: Item[]; index: number; onIndex: (i: number) => void; onClose: () => void }) {
  const box = useRef<HTMLDialogElement>(null)
  useEffect(() => { if (!box.current?.open) box.current?.showModal() }, [])
  const go = (d: number) => onIndex((index + d + items.length) % items.length)
  const it = items[index]
  return (
    <dialog ref={box} aria-label={it.caption} className="lightbox"
      onClose={(e) => { e.stopPropagation(); onClose() }}
      onKeyDown={(e) => { if (e.key === 'ArrowLeft') go(-1); if (e.key === 'ArrowRight') go(1) }}>
      <div className="lightbox-bar">
        <p aria-live="polite">{it.caption}{items.length > 1 && ` (${index + 1} of ${items.length})`}</p>
        <span>
          {items.length > 1 && <><button onClick={() => go(-1)}>Previous</button><button onClick={() => go(1)}>Next</button></>}
          <button onClick={() => box.current?.close()}>Close</button>
        </span>
      </div>
      <div className="lightbox-picture" onClick={(e) => { if (e.target === e.currentTarget) box.current?.close() }}><img src={asset(it.src)} alt={it.alt} /></div>
    </dialog>
  )
}
