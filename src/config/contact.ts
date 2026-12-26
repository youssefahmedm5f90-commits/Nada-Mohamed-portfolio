/** Where people can reach her. Change them here and the whole Contact page follows. */
const WHATSAPP_NUMBER = '201277973886'

export const CONTACT = {
  phoneText: '+20 12 77973886',
  whatsapp: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hi Nada! I found your portfolio and would love to chat.')}`,
  email: 'nada.abdelhamed2007@gmail.com',
  mailto: `mailto:nada.abdelhamed2007@gmail.com?subject=${encodeURIComponent('Hello Nada')}&body=${encodeURIComponent('Hi Nada,\n\n')}`,
  linkedin: 'https://www.linkedin.com/in/nada-mohamed5',
  linkedinText: 'linkedin.com/in/nada-mohamed5',
} as const

export const CONTACT_COPY = {
  eyebrow: "let's talk",
  title: ["Say hi, let's", 'make something'],
  titleAccent: 'bloom.',
  lead: "I'm looking for internships and junior Flutter roles. Tell me about your idea or your team and I'll reply as soon as I can.",
  back: '← Back to the meadow',
  tapHint: 'tap the phone to chat on WhatsApp',
  foot: '© 2026 Nada Mohamed · built with Flutter-level care',
} as const
