import TrackedForm from "./TrackedForm";
import { FORM_ENDPOINTS } from "@/lib/forms";
import { ContactFields, FormMeta, NameFields, SubmitButton, TextAreaField } from "./fields";

export default function ContactForm() {
  return (
    <TrackedForm className="space-y-5" action={FORM_ENDPOINTS.contact} formType="contact">
      <FormMeta formName="General Contact" subject="New Message - Big Green T's" />
      <NameFields />
      <ContactFields />
      <TextAreaField id="message" name="Message" label="Message" required />
      <SubmitButton label="Send Message" />
    </TrackedForm>
  );
}
