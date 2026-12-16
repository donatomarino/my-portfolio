import Button from "@/components/ui/Button";
import FormField from "./FormField";
import { ArrowUpRight } from "lucide-react";

interface FormProps {
  onSubmit: React.FormEventHandler<HTMLFormElement>;
  result: "success" | "error" | "";
}

export default function Form(props: FormProps) {
  const { onSubmit, result } = props;

  return (
    <form className="w-full space-y-4" onSubmit={onSubmit}>
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField
          id="contact-name"
          label="Nombre"
          type="text"
          placeholder="Tu nombre"
          name="name"
        />

        <FormField
          id="contact-email"
          label="Correo"
          type="email"
          placeholder="Tu correo"
          name="email"
        />
      </div>

      <FormField
        id="contact-subject"
        label="Asunto"
        type="text"
        placeholder="¿De qué quieres hablar?"
        name="subject"
      />

      <FormField
        id="contact-message"
        label="Mensaje"
        type="textarea"
        placeholder="Cuéntame un poco más..."
        name="message"
      />

      <div>
        <Button
          type="submit"
          className="bg-secondary text-background"
          children="Enviar mensaje"
        />
      </div>
      
      <p>{result === "success" ? "Mensaje enviado correctamente." : result === "error" ? "Hubo un error al enviar el mensaje." : ""}</p>
    </form>
  );
}