"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { submitContact, type ContactState } from "./contact-actions";

const initialState: ContactState = {
  values: { name: "", email: "", company: "", message: "" },
  errors: {},
};

const fields = [
  { name: "name", label: "Name", type: "text", autoComplete: "name", required: false },
  { name: "email", label: "Email", type: "email", autoComplete: "email", required: true },
  { name: "company", label: "Company Name", type: "text", autoComplete: "organization", required: true },
] as const;

const underline =
  "rounded-none border-0 border-b border-input bg-transparent px-0 text-base focus-visible:border-brand focus-visible:ring-0 dark:bg-transparent";

export function ContactForm({ submitLabel }: { submitLabel: string }) {
  const [state, action, pending] = useActionState(submitContact, initialState);

  return (
    <form action={action} noValidate>
      <FieldGroup className="gap-8">
        {fields.map((field) => {
          const error = state.errors[field.name];
          return (
            <Field key={field.name} data-invalid={!!error}>
              <FieldLabel htmlFor={field.name} className="sr-only">
                {field.label}
              </FieldLabel>
              <Input
                id={field.name}
                name={field.name}
                type={field.type}
                autoComplete={field.autoComplete}
                required={field.required}
                maxLength={256}
                placeholder={field.required ? `${field.label} *` : field.label}
                defaultValue={state.values[field.name]}
                aria-invalid={!!error}
                aria-describedby={error ? `${field.name}-error` : undefined}
                className={`h-12 ${underline}`}
              />
              {error && (
                <FieldError id={`${field.name}-error`}>{error}</FieldError>
              )}
            </Field>
          );
        })}
        <Field>
          <FieldLabel htmlFor="message" className="sr-only">
            Message
          </FieldLabel>
          <Textarea
            id="message"
            name="message"
            maxLength={5000}
            placeholder="Message"
            defaultValue={state.values.message}
            className={`min-h-24 ${underline}`}
          />
        </Field>
      </FieldGroup>

      <Button
        type="submit"
        variant="secondary"
        size="lg"
        disabled={pending}
        className="mx-auto mt-12 flex w-full max-w-3xl"
      >
        {pending ? "Please wait..." : submitLabel}
      </Button>

      <div role="status" className="mt-6 text-center">
        {state.mailto && (
          <p>
            This form cannot send messages yet.{" "}
            <a href={state.mailto} className="text-brand underline">
              Send it from your email app
            </a>{" "}
            instead.
          </p>
        )}
      </div>
    </form>
  );
}
