"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function Home() {
  const [countdown, setCountdown] = useState(5);
  const telegramLink = "https://t.me/Vazadosproibidaobot";

  useEffect(() => {
    if (countdown <= 0) {
      return;
    }

    const timer = setInterval(() => {
      setCountdown((prevCountdown) => prevCountdown - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [countdown]);

  return (
    <main className="flex min-h-screen items-center justify-center text-center">
      <div className="max-w-[420px] px-6 py-10">
        <h1 className="text-[26px] font-extrabold mb-3 font-headline">
          Você está prestes a entrar
        </h1>
        <p className="text-[15px] opacity-85 mb-8">
          O acesso é restrito. Se abriu, é porque foi permitido.
        </p>

        <div className="text-[52px] font-extrabold text-primary mb-5 animate-pulse-scale">
          {countdown > 0 ? countdown : "Bem-vindo!"}
        </div>

        {countdown > 0 ? (
          <p className="text-[13px] opacity-60">Aguarde um momento...</p>
        ) : (
          <Button asChild size="lg" className="w-full">
            <a href={telegramLink} target="_blank" rel="noopener noreferrer">
              Acessar conteúdo
            </a>
          </Button>
        )}
      </div>
    </main>
  );
}
