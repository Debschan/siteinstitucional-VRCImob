"use client";

import { useEffect } from "react";
import { RotateCcw } from "lucide-react";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="bg-surface pb-28 pt-44">
      <Container className="text-center">
        <h1 className="text-3xl font-semibold tracking-tight text-navy">Algo não saiu como esperado</h1>
        <p className="mx-auto mt-4 max-w-md text-muted">
          Ocorreu um erro ao carregar esta página. Tente novamente ou volte ao início.
        </p>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <Button size="lg" onClick={reset}>
            <RotateCcw className="size-4" aria-hidden />
            Tentar novamente
          </Button>
          <ButtonLink href="/" size="lg" variant="secondary">
            Voltar ao início
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
