import { AnimatePresence, motion } from 'framer-motion'
import { CheckCheck, ChevronLeft, MoreVertical, Phone, Video } from 'lucide-react'
import { ease } from './ui'

/** Phone-framed WhatsApp chat mock. Visual only. */
export function WhatsAppPreview({ messages, title = 'Vital Care Homeopathy', className = '' }: { messages: string[]; title?: string; className?: string }) {
  return (
    <div className={`mx-auto w-full max-w-[320px] rounded-[44px] bg-charcoal p-2.5 shadow-lift ${className}`}>
      <div className="overflow-hidden rounded-[36px] bg-[#efeae2]">
        <div className="flex items-center gap-2 bg-[#075e54] px-3 pb-3 pt-7 text-white">
          <ChevronLeft className="h-5 w-5" />
          <span className="grid h-8 w-8 place-items-center rounded-full bg-ivory font-serif text-sm text-forest">V</span>
          <div className="min-w-0 flex-1"><div className="truncate text-sm font-medium">{title}</div><div className="text-[10px] text-white/70">Business account</div></div>
          <Video className="h-4 w-4" /><Phone className="h-4 w-4" /><MoreVertical className="h-4 w-4" />
        </div>
        <div className="flex min-h-[340px] flex-col justify-end gap-2 p-3" style={{ backgroundImage: 'radial-gradient(rgb(0 0 0 / 0.04) 1px, transparent 1px)', backgroundSize: '14px 14px' }}>
          <div className="mx-auto mb-1 rounded-lg bg-white/80 px-2 py-0.5 text-[10px] text-charcoal/60">TODAY</div>
          <AnimatePresence initial={false} mode="popLayout">
            {messages.map((m, i) => (
              <motion.div key={m + i} layout initial={{ opacity: 0, y: 12, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0 }} transition={{ ease, duration: 0.45 }}
                className="max-w-[88%] rounded-xl rounded-tl-sm bg-white px-3 py-2 text-[12.5px] leading-snug text-charcoal shadow-sm">
                <p className="whitespace-pre-line">{m}</p>
                <div className="mt-1 flex items-center justify-end gap-1 text-[9px] text-charcoal/45">09:00 <CheckCheck className="h-3 w-3 text-sky-500" /></div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
