interface FormFieldProps {
  id: string;
  label: string;
  type: React.HTMLInputTypeAttribute | "textarea";
  placeholder?: string;
  name: string;
}

export default function FormField(props: FormFieldProps) {
  const { id, label, type, placeholder, name } = props;

  const fieldClassName =
    "mt-2 w-full rounded-xl border border-foreground/15 bg-background/50 px-4 py-3 text-foreground placeholder:text-foreground/40 transition-colors focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20";

  return (
    <>
      <label className="block text-sm font-medium text-foreground" htmlFor={id}>
        {label}

        {type === "textarea" ? (
          <textarea
            id={id}
            name={name}
            placeholder={placeholder}
            className={`${fieldClassName} resize-y`}
            rows={5}
            required
          />
        ) : (
          <input
            id={id}
            name={name}
            type={type}
            placeholder={placeholder}
            className={fieldClassName}
            required
          />
        )}
      </label>
    </>
  )
}