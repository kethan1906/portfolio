import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { asset } from '../lib'

type Item = { src: string; alt: string; caption: string }

export function Lightbox({ items, index, onIndex, onClose }: { items: Item[]; index: number; onIndex: (i: number) => void; onClose: () => void }) {
  const box = useRef<HTMLDialogElement>(null)
  useEffect(() => { box.current?.showModal() }, [])
  const go = (d: number) => onIndex((index + d + items.length) % items.length)
  const it = items[index]
  return (
    <dialog ref={box} aria-label={it.caption} className="h-dvh w-full bg-[#101216] text-chalk"
      onClose={(e) => { e.stopPropagation(); onClose() }}
      onKeyDown={(e) => { if (e.key === 'ArrowLeft') go(-1); if (e.key === 'ArrowRight') go(1) }}>
      <div className="flex h-full flex-col">
        <div className="flex items-center gap-4 p-3 pl-5">
          <p className="flex-1 leading-snug" aria-live="polite">{it.caption}{items.length > 1 && <span className="opacity-75"> ({index + 1} of {items.length})</span>}</p>
          <button className="btn btn-dark !min-h-11 !px-3 !py-2" onClick={() => box.current?.close()} aria-label="Close picture"><X size={24} /></button>
        </div>
        <div className="flex min-h-0 flex-1 items-center justify-center px-3 pb-3"><img src={asset(it.src)} alt={it.alt} className="max-h-full min-w-0 max-w-full object-contain" /></div>
        {items.length > 1 && (
          <div className="flex justify-center gap-3 p-3 pt-0">
            <button className="btn btn-dark" onClick={() => go(-1)}><ChevronLeft size={22} aria-hidden="true" /> Previous</button>
            <button className="btn btn-dark" onClick={() => go(1)}>Next <ChevronRight size={22} aria-hidden="true" /></button>
          </div>
        )}
      </div>
    </dialog>
  )
}
