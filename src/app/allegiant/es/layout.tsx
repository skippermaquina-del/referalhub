import { HtmlLang } from "@/components/allegiant/HtmlLang";

/** Páginas en español de Allegiant: el documento se declara en español. */
export default function AllegiantSpanishLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <HtmlLang lang="es" />
      {children}
    </>
  );
}
