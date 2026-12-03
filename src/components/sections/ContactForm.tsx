"use client";

import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/Button";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { contactFormMessage, whatsappHref } from "@/lib/whatsapp";

type FieldName = "name" | "email" | "message";
type FieldErrors = Partial<Record<FieldName, string>>;
type SubmitResult =
  { status: "idle" | "opened" } | { status: "blocked"; href: string };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const FIELD_ORDER: FieldName[] = ["name", "email", "message"];

const fieldClasses =
  "rounded-sm border border-line-strong bg-black/22 px-3.5 py-3 text-body leading-normal text-foreground transition-colors placeholder:text-faint focus:border-accent focus:ring-1 focus:ring-accent focus:outline-hidden aria-invalid:border-error aria-invalid:ring-error";

function validate(values: Record<FieldName, string>): FieldErrors {
  const errors: FieldErrors = {};
  if (!values.name) errors.name = "Ingresá tu nombre y apellido.";
  if (!values.email) errors.email = "Ingresá tu email.";
  else if (!EMAIL_PATTERN.test(values.email))
    errors.email =
      "Revisá el email: tiene que tener el formato nombre@dominio.com.";
  if (!values.message) errors.message = "Contanos brevemente qué necesitás.";
  return errors;
}

type FieldErrorProps = {
  field: FieldName;
  message?: string;
};

function FieldError({ field, message }: FieldErrorProps) {
  if (!message) return null;
  return (
    <p id={`${field}-error`} className="text-label text-error">
      {message}
    </p>
  );
}

export function ContactForm() {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [result, setResult] = useState<SubmitResult>({ status: "idle" });

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const values = {
      name: String(formData.get("name") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      message: String(formData.get("message") ?? "").trim(),
    };

    const nextErrors = validate(values);
    setErrors(nextErrors);

    const firstInvalid = FIELD_ORDER.find((field) => nextErrors[field]);
    if (firstInvalid) {
      const field = form.elements.namedItem(firstInvalid);
      if (field instanceof HTMLElement) field.focus();
      setResult({ status: "idle" });
      return;
    }

    const href = whatsappHref(contactFormMessage(values));
    const whatsappWindow = window.open(href, "_blank");
    if (whatsappWindow) {
      whatsappWindow.opener = null;
      setResult({ status: "opened" });
    } else {
      setResult({ status: "blocked", href });
    }
  }

  function handleFieldChange(field: FieldName) {
    if (result.status !== "idle") setResult({ status: "idle" });
    if (!errors[field]) return;
    setErrors((current) => ({ ...current, [field]: undefined }));
  }

  function fieldProps(field: FieldName) {
    const errorId = `${field}-error`;
    return {
      id: field,
      name: field,
      required: true,
      "aria-invalid": errors[field] ? true : undefined,
      "aria-describedby": errors[field] ? errorId : undefined,
      onChange: () => handleFieldChange(field),
    };
  }

  return (
    <form
      noValidate
      data-reveal
      onSubmit={handleSubmit}
      className="flex flex-col gap-5 rounded-lg border border-line bg-bg-elevated p-6 xs:p-8.5 lg:col-start-2 lg:row-span-2 lg:row-start-1"
    >
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="name" className="text-label text-muted">
            Nombre y apellido
          </label>
          <input
            type="text"
            autoComplete="name"
            placeholder="Ej.: Juan Pérez"
            className={fieldClasses}
            {...fieldProps("name")}
          />
          <FieldError field="name" message={errors.name} />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="email" className="text-label text-muted">
            Email
          </label>
          <input
            type="email"
            autoComplete="email"
            placeholder="Ej.: nombre@empresa.com"
            className={fieldClasses}
            {...fieldProps("email")}
          />
          <FieldError field="email" message={errors.email} />
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="message" className="text-label text-muted">
          Contanos sobre tu proyecto
        </label>
        <textarea
          rows={5}
          placeholder="Qué necesitás, para qué negocio y para cuándo."
          className={`resize-y ${fieldClasses}`}
          {...fieldProps("message")}
        />
        <FieldError field="message" message={errors.message} />
      </div>
      <Button type="submit" className="w-full leading-normal">
        Enviar por WhatsApp
      </Button>
      <div role="status" className="text-label empty:hidden">
        {result.status === "opened" && (
          <p className="text-accent">
            Te abrimos WhatsApp con tu mensaje listo para enviar.
          </p>
        )}
        {result.status === "blocked" && (
          <p className="text-muted">
            Tu navegador no abrió WhatsApp.{" "}
            <ExternalLink
              href={result.href}
              className="text-accent underline underline-offset-2 transition-colors hover:text-accent-hover"
            >
              Abrilo desde este enlace
            </ExternalLink>
            .
          </p>
        )}
      </div>
    </form>
  );
}
