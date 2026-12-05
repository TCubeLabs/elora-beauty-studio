import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CalendarDays, ChevronDown, Clock, Loader2, MapPin, Phone, RotateCcw, Sparkles, User } from 'lucide-react'
import Img from './ui/Img'
import { Eyebrow, Reveal, SplitHeading } from './ui/Reveal'
import { Button } from './ui/Button'
import { WhatsAppIcon } from './ui/BrandIcons'
import { IMAGES, SALON, SERVICES, TIME_SLOTS, waLink } from '../data/site'
import { EASE } from '../lib/motion'

const CONSULTATION = 'Free Consultation'
const EMPTY = { name: '', phone: '', service: '', date: '', time: '' }

const toISO = (d) => {
  const local = new Date(d.getTime() - d.getTimezoneOffset() * 60000)
  return local.toISOString().slice(0, 10)
}

const prettyDate = (iso) =>
  iso
    ? new Date(`${iso}T00:00:00`).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })
    : ''

// Simulates two already-booked slots per day so the demo feels real.
function bookedSlots(iso) {
  if (!iso) return new Set()
  let h = 0
  for (const c of iso) h = (h * 31 + c.charCodeAt(0)) >>> 0
  return new Set([h % TIME_SLOTS.length, (h >> 4) % TIME_SLOTS.length])
}

function validate(f, today) {
  const e = {}
  if (f.name.trim().length < 2) e.name = 'Please enter your name.'
  const digits = f.phone.replace(/\D/g, '').replace(/^91(?=\d{10}$)/, '')
  if (!/^[6-9]\d{9}$/.test(digits)) e.phone = 'Enter a valid 10-digit mobile number.'
  if (!f.service) e.service = 'Choose a service.'
  if (!f.date) e.date = 'Pick a date.'
  else if (f.date < today) e.date = 'Please choose today or a later date.'
  if (!f.time) e.time = 'Pick a time slot.'
  return e
}

const cleanPhone = (p) => p.replace(/\D/g, '').slice(-10)

const bookingMessage = (f) => {
  const details = [
    ['Name', f.name.trim()],
    ['Phone', f.phone && `+91 ${cleanPhone(f.phone)}`],
    ['Service', f.service],
    ['Date', prettyDate(f.date)],
    ['Time', f.time],
  ]
    .filter(([, v]) => v)
    .map(([k, v]) => `${k}: ${v}`)
  return [`Hello ${SALON.name}! I'd like to book an appointment.`, ...(details.length ? ['', ...details] : [])].join('\n')
}

export default function Booking({ preselect }) {
  const [form, setForm] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | done
  const [reference, setReference] = useState('')
  const [flash, setFlash] = useState(false)
  const [panelHeight, setPanelHeight] = useState(0)
  const formRef = useRef(null)

  const today = toISO(new Date())
  const booked = useMemo(() => bookedSlots(form.date), [form.date])
  const nowHour = new Date().getHours()

  useEffect(() => {
    if (!preselect?.name) return
    setForm((f) => ({ ...f, service: preselect.name }))
    setErrors((e) => ({ ...e, service: undefined }))
    setStatus((s) => (s === 'done' ? 'idle' : s))
    setFlash(true)
    const t = setTimeout(() => setFlash(false), 1600)
    return () => clearTimeout(t)
  }, [preselect])

  const update = (key) => (e) => {
    const value = e.target.value
    setForm((f) => ({ ...f, [key]: value, ...(key === 'date' ? { time: '' } : {}) }))
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }))
  }

  const slotDisabled = (slot, i) => booked.has(i) || (form.date === today && slot.h <= nowHour)

  const submit = (e) => {
    e.preventDefault()
    const found = validate(form, today)
    setErrors(found)
    if (Object.keys(found).length) {
      const first = formRef.current?.querySelector('[aria-invalid="true"]')
      first?.focus({ preventScroll: true })
      return
    }
    setPanelHeight(formRef.current?.offsetHeight ?? 0) // keep the card from jumping when the form swaps out
    setStatus('sending')
    // Demo: no server yet. Connect this to your booking backend, Google Sheet or email service.
    setTimeout(() => {
      setReference(`ELR-${Math.floor(1000 + Math.random() * 9000)}`)
      setStatus('done')
    }, 1400)
  }

  const reset = () => {
    setForm(EMPTY)
    setErrors({})
    setStatus('idle')
  }

  return (
    <section id="booking" className="relative bg-ivory py-24 md:py-36">
      <div className="container-luxe">
        <Reveal y={60}>
          <div className="grid overflow-hidden rounded-[2.5rem] bg-white shadow-[0_60px_140px_-60px_rgba(61,43,34,0.45)] ring-1 ring-cocoa/5 lg:grid-cols-12">
            {/* Visual + direct contact */}
            <div className="relative isolate flex min-h-[560px] flex-col justify-end overflow-hidden p-8 text-ivory md:p-12 lg:col-span-5">
              <Img
                id={IMAGES.booking}
                alt="Makeup artist applying blush to a client"
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="absolute inset-0 -z-10 h-full w-full object-cover"
              />
              <div className="absolute inset-0 -z-10 bg-linear-to-t from-espresso via-espresso/70 to-espresso/10" />

              <Eyebrow light>Reserve Your Visit</Eyebrow>
              <SplitHeading
                text="Book Your|*Moment.*"
                className="mt-5 text-[clamp(2.6rem,5vw,4.2rem)] leading-[1.02] text-ivory"
                emClassName="italic text-champagne-light"
              />

              <ul className="mt-8 space-y-4 text-sm text-ivory/80">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-champagne" strokeWidth={1.5} />
                  <span>{SALON.address.slice(1).join(', ')}</span>
                </li>
                <li className="flex items-center gap-3">
                  <Clock className="size-4 shrink-0 text-champagne" strokeWidth={1.5} />
                  <span>Open all 7 days · {SALON.hours[0].time}</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="size-4 shrink-0 text-champagne" strokeWidth={1.5} />
                  <a href={SALON.phoneHref} className="hover:text-ivory">
                    {SALON.phone}
                  </a>
                </li>
              </ul>

              <div className="mt-9 rounded-3xl border border-ivory/15 bg-ivory/10 p-5 backdrop-blur-md">
                <div className="flex items-center gap-3">
                  <span className="relative grid size-11 shrink-0 place-items-center rounded-full bg-whatsapp text-white">
                    <span className="absolute inset-0 animate-ping rounded-full bg-whatsapp/40" />
                    <WhatsAppIcon className="relative size-5" />
                  </span>
                  <div>
                    <p className="font-display text-lg leading-tight">Prefer WhatsApp?</p>
                    <p className="text-xs text-ivory/65">Our front desk usually replies within 5 minutes.</p>
                  </div>
                </div>
                <Button href={waLink(bookingMessage(form))} variant="whatsapp" icon={WhatsAppIcon} className="mt-4 w-full">
                  Book on WhatsApp
                </Button>
              </div>
            </div>

            {/* Form / confirmation */}
            <div className="relative p-7 sm:p-10 md:p-14 lg:col-span-7">
              <AnimatePresence mode="wait">
                {status !== 'done' ? (
                  <motion.form
                    key="form"
                    ref={formRef}
                    onSubmit={submit}
                    noValidate
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.5, ease: EASE }}
                    className="flex h-full flex-col"
                  >
                    <p className="font-display text-3xl text-cocoa md:text-4xl">Appointment details</p>
                    <p className="mt-2 text-taupe">Takes less than a minute. We’ll confirm your slot right away.</p>

                    <div className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2">
                      <Field id="bk-name" label="Your name" icon={User} error={errors.name}>
                        <input
                          id="bk-name"
                          type="text"
                          autoComplete="name"
                          placeholder="Aanya Kapoor"
                          value={form.name}
                          onChange={update('name')}
                          aria-invalid={!!errors.name}
                          className={inputClass(errors.name)}
                        />
                      </Field>

                      <Field id="bk-phone" label="Phone number" icon={Phone} error={errors.phone}>
                        <div className="flex items-center">
                          <span className="border-b border-cocoa/20 py-3 pr-2 text-lg text-taupe">+91</span>
                          <input
                            id="bk-phone"
                            type="tel"
                            inputMode="numeric"
                            autoComplete="tel-national"
                            placeholder="98765 43210"
                            maxLength={14}
                            value={form.phone}
                            onChange={update('phone')}
                            aria-invalid={!!errors.phone}
                            className={inputClass(errors.phone)}
                          />
                        </div>
                      </Field>

                      <Field id="bk-service" label="Select service" icon={Sparkles} error={errors.service} className="sm:col-span-2">
                        <motion.div
                          className="relative rounded-md"
                          animate={flash ? { backgroundColor: ['rgba(233,216,184,0)', 'rgba(233,216,184,0.6)', 'rgba(233,216,184,0)'] } : {}}
                          transition={{ duration: 1.4 }}
                        >
                          <select
                            id="bk-service"
                            value={form.service}
                            onChange={update('service')}
                            aria-invalid={!!errors.service}
                            className={`${inputClass(errors.service)} appearance-none pr-10 ${form.service ? '' : 'text-taupe/60'}`}
                          >
                            <option value="" disabled>
                              Choose a treatment
                            </option>
                            {SERVICES.map((s) => (
                              <option key={s.id} value={s.name}>
                                {s.name} · from ₹{s.price.toLocaleString('en-IN')}
                              </option>
                            ))}
                            <option value={CONSULTATION}>{CONSULTATION} · 15 min</option>
                          </select>
                          <ChevronDown className="pointer-events-none absolute right-1 top-1/2 size-5 -translate-y-1/2 text-taupe" strokeWidth={1.5} />
                        </motion.div>
                      </Field>

                      <Field id="bk-date" label="Preferred date" icon={CalendarDays} error={errors.date} className="sm:col-span-2">
                        <input
                          id="bk-date"
                          type="date"
                          min={today}
                          value={form.date}
                          onChange={update('date')}
                          aria-invalid={!!errors.date}
                          className={`${inputClass(errors.date)} ${form.date ? '' : 'text-taupe/60'}`}
                        />
                        {form.date && <p className="mt-2 text-sm text-gold-deep">{prettyDate(form.date)}</p>}
                      </Field>

                      <fieldset className="sm:col-span-2">
                        <legend className="flex items-center gap-2 text-[0.68rem] font-medium uppercase tracking-[0.24em] text-taupe">
                          <Clock className="size-3.5" strokeWidth={1.6} /> Preferred time
                        </legend>
                        {!form.date && <p className="mt-3 text-sm text-taupe/80">Pick a date first to see open slots.</p>}
                        <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-5" aria-invalid={!!errors.time} tabIndex={-1}>
                          {TIME_SLOTS.map((slot, i) => {
                            const disabled = !form.date || slotDisabled(slot, i)
                            const selected = form.time === slot.label
                            const isBooked = form.date && booked.has(i)
                            return (
                              <button
                                key={slot.label}
                                type="button"
                                disabled={disabled}
                                onClick={() => {
                                  setForm((f) => ({ ...f, time: slot.label }))
                                  setErrors((er) => ({ ...er, time: undefined }))
                                }}
                                aria-pressed={selected}
                                title={isBooked ? 'Already booked' : undefined}
                                className={`relative rounded-full border px-2 py-2.5 text-[0.78rem] tabular-nums transition-all duration-300 ${
                                  selected
                                    ? 'border-cocoa bg-cocoa text-ivory shadow-lg'
                                    : disabled
                                      ? `cursor-not-allowed border-cocoa/10 text-cocoa/30 ${isBooked ? 'line-through' : ''}`
                                      : 'border-cocoa/20 text-cocoa hover:border-champagne hover:bg-champagne-light/40'
                                }`}
                              >
                                {slot.label}
                              </button>
                            )
                          })}
                        </div>
                        {errors.time && <p className="mt-2 text-sm text-[#b4533c]">{errors.time}</p>}
                      </fieldset>
                    </div>

                    <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center">
                      <Button type="submit" variant="gold" size="lg" disabled={status === 'sending'} icon={status === 'sending' ? null : undefined} className="sm:flex-1">
                        {status === 'sending' ? (
                          <span className="flex items-center gap-3">
                            <Loader2 className="size-4 animate-spin" /> Reserving
                          </span>
                        ) : (
                          'Request Appointment'
                        )}
                      </Button>
                      <p className="text-center text-xs leading-relaxed text-taupe sm:max-w-[13rem] sm:text-left">
                        No payment needed now. Free rescheduling up to 4 hours before.
                      </p>
                    </div>
                  </motion.form>
                ) : (
                  <Confirmation key="done" form={form} reference={reference} onReset={reset} minHeight={panelHeight} />
                )}
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

const inputClass = (error) =>
  `w-full rounded-none border-0 border-b bg-transparent px-0 py-3 text-lg text-cocoa placeholder:text-taupe/45 transition-colors duration-300 focus:outline-none focus:ring-0 ${
    error ? 'border-[#b4533c]' : 'border-cocoa/20 focus:border-champagne'
  }`

function Field({ id, label, icon: Icon, error, className = '', children }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="flex items-center gap-2 text-[0.68rem] font-medium uppercase tracking-[0.24em] text-taupe">
        <Icon className="size-3.5" strokeWidth={1.6} />
        {label}
      </label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-2 text-sm text-[#b4533c]"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

function Confirmation({ form, reference, onReset, minHeight }) {
  const first = form.name.trim().split(' ')[0]
  const rows = [
    ['Service', form.service],
    ['Date', prettyDate(form.date)],
    ['Time', form.time],
    ['Phone', `+91 ${cleanPhone(form.phone)}`],
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.6, ease: EASE }}
      style={{ minHeight }}
      className="flex h-full flex-col items-center justify-center py-6 text-center"
    >
      <div className="relative">
        {[...Array(10)].map((_, i) => {
          const angle = (i / 10) * Math.PI * 2
          return (
            <motion.span
              key={i}
              className="absolute left-1/2 top-1/2 size-2 rounded-full bg-champagne"
              initial={{ x: '-50%', y: '-50%', opacity: 0, scale: 0 }}
              animate={{
                x: `calc(-50% + ${Math.cos(angle) * 78}px)`,
                y: `calc(-50% + ${Math.sin(angle) * 78}px)`,
                opacity: [0, 1, 0],
                scale: [0, 1.2, 0.4],
              }}
              transition={{ duration: 1.2, delay: 0.55, ease: 'easeOut' }}
            />
          )
        })}
        <svg viewBox="0 0 100 100" className="relative size-24">
          <motion.circle
            cx="50"
            cy="50"
            r="46"
            fill="none"
            stroke="var(--color-champagne)"
            strokeWidth="2"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.9, ease: EASE }}
          />
          <motion.path
            d="M30 52 l14 14 l27 -30"
            fill="none"
            stroke="var(--color-cocoa)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.6, delay: 0.6, ease: EASE }}
          />
        </svg>
      </div>

      <p className="eyebrow mt-8 text-gold-deep">Request received · {reference}</p>
      <h3 className="mt-3 text-4xl text-cocoa md:text-5xl">
        Thank you, <span className="italic text-gold-deep">{first}!</span>
      </h3>
      <p className="mx-auto mt-4 max-w-md text-taupe">
        Your slot is on hold. Send it to us on WhatsApp for instant confirmation, or our front desk will call you within
        30 minutes.
      </p>

      <dl className="mt-8 w-full max-w-md divide-y divide-cocoa/10 rounded-3xl bg-sand/70 px-6 text-left">
        {rows.map(([k, v]) => (
          <div key={k} className="flex items-center justify-between gap-4 py-3.5">
            <dt className="text-[0.66rem] uppercase tracking-[0.24em] text-taupe">{k}</dt>
            <dd className="text-right font-medium text-cocoa">{v}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-8 flex w-full max-w-lg flex-col justify-center gap-3 sm:flex-row">
        <Button
          href={waLink(`${bookingMessage(form)}\nReference: ${reference}`)}
          variant="whatsapp"
          icon={WhatsAppIcon}
          className="sm:flex-1"
        >
          Confirm on WhatsApp
        </Button>
        <Button variant="outlineDark" icon={RotateCcw} onClick={onReset}>
          New booking
        </Button>
      </div>
    </motion.div>
  )
}
