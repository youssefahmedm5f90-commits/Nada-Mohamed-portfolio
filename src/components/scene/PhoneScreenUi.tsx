import { useMemo } from 'react'
import { phoneScreenTransform } from '../../lib/phoneScreen'
import { SITE } from '../../config/site'

const APPS = [
  { name: 'Habit Garden', stack: 'Flutter · Riverpod', tint: 'from-[#7d1c30] to-[#c4506a]' },
  { name: 'Bloom Weather', stack: 'Flutter · REST API', tint: 'from-[#4aa3d8] to-[#a8d4ee]' },
  { name: 'Pocket Budget', stack: 'Flutter · Firebase', tint: 'from-[#e69a2e] to-[#f6cf5a]' },
] as const

/** A tiny fake app, bent onto the painted phone screen with a CSS matrix3d. */
export function PhoneScreenUi() {
  const transform = useMemo(() => phoneScreenTransform(), [])
  return (
    <div className="phone-ui" style={{ transform }} aria-hidden="true">
      <div className="flex justify-between text-[13px] font-bold opacity-70">
        <span>9:41</span>
        <span>5G</span>
      </div>
      <div className="mt-[22px] mb-[14px] text-[20px] leading-[1.1]">
        Hello,
        <b className="block font-display text-[30px] font-normal text-[#7d1c30]">
          {SITE.name.split(' ')[0]}
        </b>
      </div>
      {APPS.map((app) => (
        <div
          key={app.name}
          className="mb-[10px] flex items-center gap-3 rounded-[18px] bg-white p-[14px] text-[17px] font-bold shadow-[0_4px_14px_rgba(125,28,48,0.12)]"
        >
          <i className={`size-[42px] flex-none rounded-[13px] bg-gradient-to-br ${app.tint}`} />
          <div>
            {app.name}
            <small className="block text-[12px] font-medium opacity-60">{app.stack}</small>
          </div>
        </div>
      ))}
      <div className="absolute inset-x-4 bottom-[18px] flex h-[50px] items-center justify-around rounded-full bg-[#7d1c30]">
        <span className="h-[10px] w-[26px] rounded-[6px] bg-[#fff7ea]" />
        <span className="size-[10px] rounded-full bg-[#fff7ea] opacity-50" />
        <span className="size-[10px] rounded-full bg-[#fff7ea] opacity-50" />
      </div>
    </div>
  )
}
