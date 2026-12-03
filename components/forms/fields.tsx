const inputClass =
  "w-full border border-gray-300 rounded px-3 py-2.5 text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#00693e] focus:border-transparent bg-white";

function Label({
  htmlFor,
  label,
  optional,
}: {
  htmlFor: string;
  label: string;
  optional?: boolean;
}) {
  return (
    <label htmlFor={htmlFor} className="block text-sm font-medium text-gray-700 mb-1">
      {label}
      {optional && <span className="text-gray-400 font-normal"> (optional)</span>}
    </label>
  );
}

type InputProps = {
  id: string;
  name: string;
  label: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
  min?: string;
};

export function Field({ id, name, label, type = "text", required, placeholder, min }: InputProps) {
  return (
    <div>
      <Label htmlFor={id} label={label} optional={!required} />
      <input
        type={type}
        id={id}
        name={name}
        required={required}
        placeholder={placeholder}
        min={min}
        className={inputClass}
      />
    </div>
  );
}

export function SelectField({
  id,
  name,
  label,
  options,
  required,
}: {
  id: string;
  name: string;
  label: string;
  options: string[];
  required?: boolean;
}) {
  return (
    <div>
      <Label htmlFor={id} label={label} optional={!required} />
      <select id={id} name={name} required={required} className={inputClass} defaultValue="">
        <option value="" disabled={required}>
          Select one
        </option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}

export function TextAreaField({
  id,
  name,
  label,
  required,
  placeholder,
  rows = 5,
}: {
  id: string;
  name: string;
  label: string;
  required?: boolean;
  placeholder?: string;
  rows?: number;
}) {
  return (
    <div>
      <Label htmlFor={id} label={label} optional={!required} />
      <textarea
        id={id}
        name={name}
        rows={rows}
        required={required}
        placeholder={placeholder}
        className={`${inputClass} resize-none`}
      />
    </div>
  );
}

export function ArtworkField() {
  return (
    <div>
      <Label htmlFor="artwork" label="Attach artwork" optional />
      <input
        type="file"
        id="artwork"
        name="Artwork"
        accept=".ai,.eps,.pdf,.png,.jpg,.jpeg,.svg,.psd"
        className={`${inputClass} file:mr-3 file:py-1 file:px-3 file:rounded file:border-0 file:text-sm file:font-medium file:bg-[#e8f5ee] file:text-[#00693e] hover:file:bg-[#d0eddd] cursor-pointer`}
      />
      <p className="text-xs text-gray-400 mt-1">
        Accepted formats: AI, EPS, PDF, PNG, JPG, SVG, PSD
      </p>
    </div>
  );
}

export function NameFields() {
  return (
    <div className="grid sm:grid-cols-2 gap-5">
      <Field id="first-name" name="First Name" label="First name" required />
      <Field id="last-name" name="Last Name" label="Last name" required />
    </div>
  );
}

export function ContactFields() {
  return (
    <div className="grid sm:grid-cols-2 gap-5">
      <Field id="email" name="email" label="Email address" type="email" required />
      <Field id="phone" name="Phone" label="Phone number" type="tel" />
    </div>
  );
}

/** Hidden fields that label the submission in the notification email. */
export function FormMeta({ formName, subject }: { formName: string; subject: string }) {
  return (
    <>
      <input type="hidden" name="Form" value={formName} />
      <input type="hidden" name="_subject" value={subject} />
    </>
  );
}

export function SubmitButton({ label }: { label: string }) {
  return (
    <div>
      <button type="submit" className="w-full btn-primary text-center">
        {label}
      </button>
      <PrivacyNote />
    </div>
  );
}

export function PrivacyNote() {
  return (
    <p className="text-xs text-gray-400 text-center mt-3">
      We only use your information to respond to your request.{" "}
      <a href="/privacy" className="underline hover:text-[#00693e]">
        Privacy Policy
      </a>
    </p>
  );
}
