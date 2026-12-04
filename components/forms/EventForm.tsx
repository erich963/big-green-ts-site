import TrackedForm from "./TrackedForm";
import { FORM_ENDPOINTS } from "@/lib/forms";
import {
  ContactFields,
  Field,
  FormMeta,
  NameFields,
  SubmitButton,
  TextAreaField,
} from "./fields";

export default function EventForm() {
  return (
    <TrackedForm className="space-y-5" action={FORM_ENDPOINTS.event} formType="event">
      <FormMeta formName="Event Inquiry" subject="New Event Inquiry - Big Green T's" />
      <NameFields />
      <ContactFields />
      <Field
        id="event-name"
        name="Event / Organization"
        label="Event or organization name"
        required
      />
      <div className="grid sm:grid-cols-2 gap-5">
        <Field id="event-date" name="Event Date" label="Event date" type="date" />
        <Field
          id="event-location"
          name="Event Location"
          label="Event location"
          placeholder="City, State"
          required
        />
      </div>
      <Field
        id="attendance"
        name="Expected Attendance"
        label="Expected attendance"
        type="number"
        min="1"
      />
      <TextAreaField
        id="event-details"
        name="Event Details"
        label="Tell us about your event"
        required
        placeholder="Type of event, number of days, merch you have in mind..."
      />
      <SubmitButton label="Send Event Inquiry" />
    </TrackedForm>
  );
}
