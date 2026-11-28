import { useState, type FormEvent } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

type Fields = {
  name: string
  phone: string
  message: string
}

type Errors = Partial<Record<keyof Fields, string>>

const emptyFields: Fields = { name: "", phone: "", message: "" }

function validate(fields: Fields): Errors {
  const errors: Errors = {}
  const name = fields.name.trim()
  const digits = fields.phone.replace(/\D/g, "")

  if (name.length < 2) {
    errors.name = "Как к вам обращаться?"
  }

  if (digits.length < 10) {
    errors.phone = "Укажите телефон, чтобы можно было перезвонить"
  }

  if (fields.message.trim().length > 500) {
    errors.message = "Сообщение длиннее 500 символов"
  }

  return errors
}

export function ContactForm() {
  const [fields, setFields] = useState<Fields>(emptyFields)
  const [errors, setErrors] = useState<Errors>({})
  const [consent, setConsent] = useState(false)
  const [consentError, setConsentError] = useState(false)
  const [sent, setSent] = useState(false)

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

    setSent(true)
  }

  if (sent) {
    return (
      <div className="rise" role="status">
        <p className="text-lg font-medium">Спасибо</p>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          Заявка принята. Я свяжусь с вами по указанному телефону.
        </p>
        <Button
          type="button"
          variant="outline"
          className="mt-6 h-11 px-4"
          onClick={() => {
            setFields(emptyFields)
            setErrors({})
            setConsent(false)
            setConsentError(false)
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
          placeholder="+7 900 000-00-00"
          className="h-11"
          value={fields.phone}
          aria-invalid={errors.phone ? true : undefined}
          aria-describedby={errors.phone ? "phone-error" : undefined}
          onChange={(event) => update("phone", event.target.value)}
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

      <Button type="submit" className="h-11 w-full px-4 text-base sm:w-auto">
        Отправить
      </Button>
    </form>
  )
}
