import { useState } from "react";

export const useContact = () => {
  const [result, setResult] = useState<"success" | "error" | "">("");

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData: FormData = new FormData(e.target as HTMLFormElement);
    formData.append("access_key", "a39f015a-518a-4100-ae6c-3ba349a45a38");

    const response: Response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    const data: { success: boolean } = await response.json();
    setResult(data.success ? "success" : "error");
  };

  return { onSubmit, result };
};
