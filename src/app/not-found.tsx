import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = { title: "Página não encontrada", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="relative isolate overflow-hidden bg-navy pb-28 pt-44">
      <div aria-hidden className="bg-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
      <Container className="text-center">
        <p className="text-gradient text-7xl font-bold tracking-tight sm:text-8xl">404</p>
        <h1 className="mt-6 text-3xl font-semibold tracking-tight text-white">Página não encontrada</h1>
        <p className="mx-auto mt-4 max-w-md text-slate-300">
          O endereço acessado não existe ou foi alterado. Volte ao início para continuar navegando.
        </p>
        <ButtonLink href="/" size="lg" className="mt-10">
          <ArrowLeft className="size-4" aria-hidden />
          Voltar ao início
        </ButtonLink>
      </Container>
    </section>
  );
}
