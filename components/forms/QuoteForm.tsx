import TrackedForm from "./TrackedForm";
import { FORM_ENDPOINTS } from "@/lib/forms";
import {
  ContactFields,
  Field,
  FormMeta,
  NameFields,
  SelectField,
  SubmitButton,
  TextAreaField,
} from "./fields";

export default function QuoteForm() {
  return (
    <TrackedForm className="space-y-5" action={FORM_ENDPOINTS.quote} formType="quote">
      <FormMeta formName="Quote Request" subject="New Quote Request - Big Green T's" />
      <NameFields />
      <ContactFields />
      <Field id="organization" name="Organization" label="School, team, or business" />
      <div className="grid sm:grid-cols-2 gap-5">
        <SelectField
          id="service"
          name="Service"
          label="Service"
          options={["Screen Printing", "Embroidery", "Both", "Not Sure Yet"]}
          required
        />
        <Field
          id="quantity"
          name="Quantity"
          label="Approximate quantity"
          type="number"
          min="1"
          required
        />
      </div>
      <Field id="needed-by" name="Needed By" label="Date you need it by" type="date" />
      <TextAreaField
        id="details"
        name="Project Details"
        label="Project details"
        required
        placeholder="Garment type, colors, print locations, sizes..."
      />
      {/* File uploads need a paid Formspree plan; swap this note for <ArtworkField /> after upgrading. */}
      <p className="text-sm text-gray-600 bg-gray-50 border border-gray-200 rounded px-3 py-2.5">
        Have artwork? Email it to{" "}
        <a href="mailto:info@biggreents.com" className="text-[#00693e] font-medium hover:underline">
          info@biggreents.com
        </a>{" "}
        after submitting this form.
      </p>
      <SubmitButton label="Request a Quote" />
    </TrackedForm>
  );
}
