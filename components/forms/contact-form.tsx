"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Field, Input, Textarea } from "@/components/ui/field";
import { useFormSubmit } from "@/hooks/use-form-submit";
import { contactSchema, type ContactInput, type ContactValues } from "@/lib/schemas";
import { FormError, FormSuccess, Honeypot, SubmitButton } from "./form-parts";

export function ContactForm() {
  const form = useForm<ContactInput, unknown, ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { fullName: "", email: "", phone: "", subject: "", message: "" },
  });
  const { register, handleSubmit, setError, reset: resetForm, formState: { errors, isSubmitting } } = form;
  const { status, message, submit, honeypot, reset } = useFormSubmit<ContactInput>("/api/contact", setError);

  if (status === "sent") {
    return (
      <FormSuccess title="Message sent">
        <p>Thank you for contacting Ready To Go Inc. We will respond to you personally.</p>
        <Button variant="outlineDark" className="mt-7" onClick={() => { resetForm(); reset(); }}>Send Another Message</Button>
      </FormSuccess>
    );
  }

  return (
    <form noValidate onSubmit={handleSubmit(async (values) => { await submit(values); })} className="relative grid gap-6 sm:grid-cols-2">
      <Honeypot ref={honeypot} />
      <Field id="fullName" label="Full Name" error={errors.fullName?.message}>
        {(aria) => <Input {...aria} {...register("fullName")} autoComplete="name" />}
      </Field>
      <Field id="email" label="Email" error={errors.email?.message}>
        {(aria) => <Input {...aria} {...register("email")} type="email" autoComplete="email" />}
      </Field>
      <Field id="phone" label="Phone" error={errors.phone?.message}>
        {(aria) => <Input {...aria} {...register("phone")} type="tel" autoComplete="tel" />}
      </Field>
      <Field id="subject" label="Subject" error={errors.subject?.message}>
        {(aria) => <Input {...aria} {...register("subject")} />}
      </Field>
      <Field id="message" label="Message" error={errors.message?.message} className="sm:col-span-2">
        {(aria) => <Textarea {...aria} {...register("message")} />}
      </Field>
      <div className="grid gap-5 sm:col-span-2">
        <FormError show={status === "error"} message={message} />
        <div><SubmitButton pending={isSubmitting}>Send Message</SubmitButton></div>
      </div>
    </form>
  );
}
