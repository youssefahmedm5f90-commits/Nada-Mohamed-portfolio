import gsap from 'gsap'
import { Observer } from 'gsap/Observer'
import { useGSAP } from '@gsap/react'

/** Register GSAP plugins once. Import this file (not 'gsap') everywhere. */
gsap.registerPlugin(Observer, useGSAP)

export { gsap, Observer, useGSAP }
