import { FORM_ENDPOINTS } from "@/lib/forms";
import { ContactFields, FormMeta, NameFields, SubmitButton, TextAreaField } from "./fields";

export default function ContactForm() {
  return (
    <form className="space-y-5" action={FORM_ENDPOINTS.contact} method="POST">
      <FormMeta formName="General Contact" subject="New Message — Big Green T's" />
      <NameFields />
      <ContactFields />
      <TextAreaField id="message" name="Message" label="Message" required />
      <SubmitButton label="Send Message" />
    </form>
  );
}
