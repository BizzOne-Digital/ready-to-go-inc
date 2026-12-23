"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";
import { categoryLabels } from "@/components/fleet/category-labels";
import { Field, Input, Select, Textarea } from "@/components/ui/field";
import { useFormSubmit } from "@/hooks/use-form-submit";
import { useQuoteBasket } from "@/hooks/use-quote-basket";
import { NO_PREFERENCE, paymentMethods, quoteSchema, todayInNewYork, tripTypes, type QuoteInput, type QuoteValues } from "@/lib/schemas";
import type { VehicleCategory, VehicleSummary } from "@/types";
import { FormError, Honeypot, SubmitButton } from "./form-parts";

interface QuoteFormProps {
  vehicles: VehicleSummary[];
  services: { slug: string; title: string }[];
  initialVehicle: string;
  initialService: string;
  onSent: () => void;
}

const legend = "display-3 mb-6 w-full border-b border-ink/20 pb-3 font-serif font-medium";

export function QuoteForm({ vehicles, services, initialVehicle, initialService, onSent }: QuoteFormProps) {
  const { slugs } = useQuoteBasket();
  const { register, handleSubmit, setError, control, formState: { errors, isSubmitting } } = useForm<QuoteInput, unknown, QuoteValues>({
    resolver: zodResolver(quoteSchema),
    defaultValues: {
      fullName: "", email: "", phone: "",
      service: initialService, preferredVehicle: initialVehicle,
      pickupLocation: "", dropoffLocation: "", pickupDate: "", pickupTime: "",
      passengers: "", tripType: "One-Way", requirements: "",
      paymentMethod: "" as QuoteInput["paymentMethod"],
    },
  });
  const { status, message, submit, honeypot } = useFormSubmit<QuoteInput>("/api/quote", setError);
  const tripType = useWatch({ control, name: "tripType" });

  const onSubmit = handleSubmit(async (values) => {
    const basket = slugs.filter((slug) => vehicles.some((v) => v.slug === slug));
    if (await submit({ ...values, basket })) onSent();
  });

  return (
    <form noValidate onSubmit={onSubmit} className="relative grid gap-12">
      <Honeypot ref={honeypot} />

      <fieldset className="min-w-0">
        <legend className={legend}>Your journey</legend>
        <div className="grid gap-6 sm:grid-cols-2">
          <Field id="service" label="Service Type" error={errors.service?.message}>
            {(aria) => (
              <Select {...aria} {...register("service")}>
                <option value="">Select a service</option>
                {services.map((s) => <option key={s.slug} value={s.slug}>{s.title}</option>)}
              </Select>
            )}
          </Field>
          <Field id="preferredVehicle" label="Preferred Vehicle" error={errors.preferredVehicle?.message}>
            {(aria) => (
              <Select {...aria} {...register("preferredVehicle")}>
                <option value="">Select a vehicle</option>
                <option value={NO_PREFERENCE}>Please recommend one</option>
                {(Object.keys(categoryLabels) as VehicleCategory[]).map((category) => {
                  const group = vehicles.filter((v) => v.category === category);
                  return group.length > 0 && (
                    <optgroup key={category} label={categoryLabels[category]}>
                      {group.map((v) => <option key={v.slug} value={v.slug}>{v.name}{v.isSample ? " (sample)" : ""}</option>)}
                    </optgroup>
                  );
                })}
              </Select>
            )}
          </Field>
          <Field id="pickupLocation" label="Pickup Location" error={errors.pickupLocation?.message}>
            {(aria) => <Input {...aria} {...register("pickupLocation")} placeholder="Address, hotel, or airport" />}
          </Field>
          <Field id="dropoffLocation" label="Drop-off Location" error={errors.dropoffLocation?.message}>
            {(aria) => <Input {...aria} {...register("dropoffLocation")} placeholder="Address, hotel, or airport" />}
          </Field>
          <Field id="pickupDate" label="Pickup Date" error={errors.pickupDate?.message}>
            {(aria) => <Input {...aria} {...register("pickupDate")} type="date" min={todayInNewYork()} suppressHydrationWarning />}
          </Field>
          <Field id="pickupTime" label="Pickup Time" error={errors.pickupTime?.message}>
            {(aria) => <Input {...aria} {...register("pickupTime")} type="time" />}
          </Field>
          <Field id="passengers" label="Number of Passengers" error={errors.passengers?.message}>
            {(aria) => {
              const { ref, name, onBlur, onChange } = register("passengers");
              return <Input {...aria} ref={ref} name={name} onBlur={onBlur} onChange={onChange} type="number" inputMode="numeric" min={1} />;
            }}
          </Field>
          <Field
            id="tripType"
            label="One-Way / Round Trip"
            error={errors.tripType?.message}
            hint={tripType === "Round Trip" ? "Add your return date and time under Additional Requirements." : undefined}
          >
            {(aria) => <Select {...aria} {...register("tripType")}>{tripTypes.map((t) => <option key={t}>{t}</option>)}</Select>}
          </Field>
          <Field id="requirements" label="Additional Requirements" optional error={errors.requirements?.message} className="sm:col-span-2">
            {(aria) => <Textarea {...aria} {...register("requirements")} placeholder="Flight number, extra stops, luggage, or special requests" />}
          </Field>
        </div>
      </fieldset>

      <fieldset className="min-w-0">
        <legend className={legend}>Your details</legend>
        <div className="grid gap-6 sm:grid-cols-2">
          <Field id="fullName" label="Full Name" error={errors.fullName?.message}>
            {(aria) => <Input {...aria} {...register("fullName")} autoComplete="name" />}
          </Field>
          <Field id="email" label="Email Address" error={errors.email?.message}>
            {(aria) => <Input {...aria} {...register("email")} type="email" autoComplete="email" />}
          </Field>
          <Field id="phone" label="Phone Number" error={errors.phone?.message}>
            {(aria) => <Input {...aria} {...register("phone")} type="tel" autoComplete="tel" />}
          </Field>
          <Field id="paymentMethod" label="Preferred Payment Method" error={errors.paymentMethod?.message} hint="For planning only. Nothing is charged now.">
            {(aria) => (
              <Select {...aria} {...register("paymentMethod")}>
                <option value="">Select a preference</option>
                {paymentMethods.map((p) => <option key={p}>{p}</option>)}
              </Select>
            )}
          </Field>
        </div>
      </fieldset>

      <div className="grid gap-5">
        <FormError show={status === "error"} message={message} />
        <div><SubmitButton pending={isSubmitting}>Send Quote Request</SubmitButton></div>
      </div>
    </form>
  );
}
