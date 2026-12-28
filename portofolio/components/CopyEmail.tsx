"use client";
import { useState } from "react";
export default function CopyEmail({ email }: { email: string }) {
  const [t, setT] = useState("Salin email");
  return <button className="btn" onClick={() => navigator.clipboard.writeText(email).then(() => setT("Email tersalin"), () => setT("Gagal menyalin"))}>{t}</button>;
}
