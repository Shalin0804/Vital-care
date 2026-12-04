import { Baby, Bone, Brain, Flower2, HeartPulse, Leaf, ShieldPlus } from 'lucide-react'

const icons = { Baby, Bone, Brain, Flower2, HeartPulse, ShieldPlus }

export function TreatmentIcon({ name, className }: { name: string; className?: string }) {
  const I = icons[name as keyof typeof icons] ?? Leaf
  return <I className={className} />
}
