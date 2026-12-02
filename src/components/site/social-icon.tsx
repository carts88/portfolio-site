import { ArrowUpRight, Github, Linkedin, Mail, Twitter, type LucideProps } from 'lucide-react'

const ICONS: Record<string, React.ComponentType<LucideProps>> = {
  github: Github,
  linkedin: Linkedin,
  twitter: Twitter,
  x: Twitter,
  email: Mail,
}

export function SocialIcon({ label, ...props }: { label: string } & LucideProps) {
  const Icon = ICONS[label.toLowerCase()] ?? ArrowUpRight
  return <Icon {...props} />
}
