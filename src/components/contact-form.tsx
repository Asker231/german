import { useLayoutEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { contacts } from "@/content"

type Fields = {
  name: string
  phone: string
  message: string
}

type Errors = Partial<Record<keyof Fields, string>>

const emptyFields: Fields = { name: "", phone: "", message: "" }

function countryDigits(value: string) {
  const digits = value.replace(/\D/g, "")
  if (value.trimStart().startsWith("+")) return digits.startsWith("7") ? 1 : 0
  if (digits.length === 11 && (digits.startsWith("7") || digits.startsWith("8"))) return 1
  if (digits === "7" || digits === "8") return 1
  return 0
}

function nationalDigits(value: string) {
  const digits = value.replace(/\D/g, "")
  return digits.slice(countryDigits(value)).slice(0, 10)
}

function formatPhone(national: string) {
  if (!national) return ""

  let formatted = "+7 (" + national.slice(0, 3)
  if (national.length >= 3) formatted += ")"
  if (national.length > 3) formatted += " " + national.slice(3, 6)
  if (national.length > 6) formatted += "-" + national.slice(6, 8)
  if (national.length > 8) formatted += "-" + national.slice(8, 10)
  return formatted
}

function nationalDigitsBeforeCaret(value: string, caret: number) {
  const digitsBefore = value.slice(0, caret).replace(/\D/g, "").length
  return Math.max(0, digitsBefore - Math.min(countryDigits(value), digitsBefore))
}

function caretAfterNationalDigits(formatted: string, count: number) {
  if (!formatted) return 0
  if (count <= 0) return formatted.includes("(") ? formatted.indexOf("(") + 1 : formatted.length
  let seen = 0

  for (let index = 0; index < formatted.length; index += 1) {
    if (!/\d/.test(formatted[index])) continue
    if (seen === 0 && formatted[index] === "7") continue
    seen += 1
    if (seen === count) return index + 1
  }

  return formatted.length
}

function maskPhone(previous: string, raw: string, caret: number) {
  const previousNational = nationalDigits(previous)
  let national = nationalDigits(raw)
  let beforeCaret = nationalDigitsBeforeCaret(raw, caret)
  const deletedMaskCharacter =
    raw.length < previous.length && raw.replace(/\D/g, "") === previous.replace(/\D/g, "")

  if (deletedMaskCharacter && beforeCaret > 0) {
    const dropAt = beforeCaret - 1
    national = previousNational.slice(0, dropAt) + previousNational.slice(dropAt + 1)
    beforeCaret = dropAt
  }

  const value = formatPhone(national) || (/[78]/.test(raw.replace(/\D/g, "")) ? "+7" : "")
  return { value, caret: caretAfterNationalDigits(value, beforeCaret) }
}

function validate(fields: Fields): Errors {
  const errors: Errors = {}
  const name = fields.name.trim()
  const digits = nationalDigits(fields.phone)

  if (name.length < 2) {
    errors.name = "Как к вам обращаться?"
  }

  if (digits.length === 0) {
    errors.phone = "Укажите телефон, чтобы можно было перезвонить"
  } else if (digits.length !== 10) {
    errors.phone = "Введите номер полностью: +7 (900) 000-00-00"
  }

  if (fields.message.trim().length > 500) {
    errors.message = "Сообщение длиннее 500 символов"
  }

  return errors
}

function whatsAppUrl(fields: Fields) {
  const phone = contacts.phoneHref.replace(/\D/g, "")
  const lines = [
    "Здравствуйте! Заявка с сайта.",
    "",
    `Имя: ${fields.name.trim()}`,
    `Телефон: ${fields.phone.trim()}`,
  ]
  const message = fields.message.trim()
  if (message) lines.push(`Сообщение: ${message}`)

  return `https://wa.me/${phone}?text=${encodeURIComponent(lines.join("\n"))}`
}

export function ContactForm() {
  const [fields, setFields] = useState<Fields>(emptyFields)
  const [errors, setErrors] = useState<Errors>({})
  const [consent, setConsent] = useState(false)
  const [consentError, setConsentError] = useState(false)
  const [sent, setSent] = useState(false)
  const [whatsappHref, setWhatsappHref] = useState("")
  const phoneRef = useRef<HTMLInputElement>(null)
  const phoneCaret = useRef<number | null>(null)

  useLayoutEffect(() => {
    const input = phoneRef.current
    const caret = phoneCaret.current
    if (!input || caret == null) return
    input.setSelectionRange(caret, caret)
    phoneCaret.current = null
  }, [fields.phone])

  function onPhoneChange(event: ChangeEvent<HTMLInputElement>) {
    const input = event.target
    const masked = maskPhone(fields.phone, input.value, input.selectionStart ?? input.value.length)
    phoneCaret.current = masked.caret

    if (masked.value === fields.phone) {
      input.value = masked.value
      input.setSelectionRange(masked.caret, masked.caret)
      phoneCaret.current = null
      return
    }

    update("phone", masked.value)
  }

  function update(key: keyof Fields, value: string) {
    setFields((current) => ({ ...current, [key]: value }))
    setErrors((current) => {
      if (!current[key]) return current
      const next = { ...current }
      delete next[key]
      return next
    })
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors = validate(fields)
    setErrors(nextErrors)

    const firstInvalid = (["name", "phone", "message"] as const).find(
      (key) => nextErrors[key],
    )
    if (!consent) setConsentError(true)

    if (firstInvalid) {
      document.getElementById(firstInvalid)?.focus()
      return
    }

    if (!consent) {
      document.getElementById("consent")?.focus()
      return
    }

    const href = whatsAppUrl(fields)
    window.open(href, "_blank", "noopener,noreferrer")
    setWhatsappHref(href)
    setSent(true)
  }

  if (sent) {
    return (
      <div className="rise" role="status">
        <p className="text-lg font-medium">Спасибо</p>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          Открыли WhatsApp с текстом заявки. Нажмите «Отправить» в чате, чтобы
          сообщение дошло.
        </p>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-block text-sm underline"
        >
          Открыть WhatsApp ещё раз
        </a>
        <Button
          type="button"
          variant="outline"
          className="mt-6 h-11 px-4"
          onClick={() => {
            setFields(emptyFields)
            setErrors({})
            setConsent(false)
            setConsentError(false)
            setWhatsappHref("")
            setSent(false)
          }}
        >
          Отправить ещё одну
        </Button>
      </div>
    )
  }

  return (
    <form className="mt-6 space-y-4" noValidate onSubmit={onSubmit}>
      <div className="space-y-2">
        <Label htmlFor="name">Имя</Label>
        <Input
          id="name"
          name="name"
          autoComplete="name"
          className="h-11"
          value={fields.name}
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={errors.name ? "name-error" : undefined}
          onChange={(event) => update("name", event.target.value)}
        />
        {errors.name ? (
          <p id="name-error" className="text-sm text-destructive" role="alert">
            {errors.name}
          </p>
        ) : null}
      </div>

      <div className="space-y-2">
        <Label htmlFor="phone">Телефон</Label>
        <Input
          id="phone"
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          ref={phoneRef}
          placeholder="+7 (900) 000-00-00"
          className="h-11"
          value={fields.phone}
          aria-invalid={errors.phone ? true : undefined}
          aria-describedby={errors.phone ? "phone-error" : undefined}
          onChange={onPhoneChange}
        />
        {errors.phone ? (
          <p id="phone-error" className="text-sm text-destructive" role="alert">
            {errors.phone}
          </p>
        ) : null}
      </div>

      <div className="space-y-2">
        <Label htmlFor="message">Сообщение</Label>
        <Textarea
          id="message"
          name="message"
          rows={4}
          className="min-h-28"
          placeholder="Где объект и какое колесо"
          value={fields.message}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? "message-error" : undefined}
          onChange={(event) => update("message", event.target.value)}
        />
        {errors.message ? (
          <p id="message-error" className="text-sm text-destructive" role="alert">
            {errors.message}
          </p>
        ) : null}
      </div>

      <div className="space-y-2">
        <div className="flex items-start gap-3">
          <input
            id="consent"
            name="consent"
            type="checkbox"
            checked={consent}
            aria-invalid={consentError ? true : undefined}
            aria-describedby={consentError ? "consent-error" : undefined}
            className="mt-0.5 size-5 shrink-0 accent-primary"
            onChange={(event) => {
              setConsent(event.target.checked)
              if (event.target.checked) setConsentError(false)
            }}
          />
          <label htmlFor="consent" className="text-sm leading-relaxed">
            Согласен на обработку персональных данных.{" "}
            <a href="#privacy" className="underline">
              Политика конфиденциальности
            </a>
          </label>
        </div>
        {consentError ? (
          <p id="consent-error" className="text-sm text-destructive" role="alert">
            Нужно согласие на обработку персональных данных
          </p>
        ) : null}
      </div>

      <Button
        type="submit"
        className="h-11 w-full bg-[#25D366] px-4 text-base text-white hover:bg-[#1EBE5A] sm:w-auto"
      >
        Отправить в WhatsApp
      </Button>
    </form>
  )
}
