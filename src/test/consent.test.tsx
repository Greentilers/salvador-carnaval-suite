import { fireEvent, render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import ConsentBanner from "@/components/ConsentBanner";
import { LanguageProvider } from "@/context/LanguageContext";

const trackerScripts = () =>
  document.head.querySelectorAll('script[src*="googletagmanager.com"], script[src*="cloudflareinsights.com"]').length;

test("nenhum rastreador carrega antes do aceite, e os dois carregam depois", () => {
  render(
    <LanguageProvider>
      <ConsentBanner />
    </LanguageProvider>,
  );

  expect(trackerScripts()).toBe(0);
  expect(screen.getByRole("link", { name: "Não aceito, sair do site" })).toHaveAttribute("href", "https://airbnb.com");

  fireEvent.click(screen.getByRole("button", { name: "Aceitar os dois" }));

  expect(trackerScripts()).toBe(2);
  expect(localStorage.getItem("salvador-carnaval-consent")).toBe("yes");
  expect(screen.queryByRole("button", { name: "Aceitar os dois" })).toBeNull();
});
