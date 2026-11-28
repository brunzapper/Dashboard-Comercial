// Versão: 1.0 | Data: 28/11/2026
// Validação de formulário INLINE (auditoria de UX, G6). O navegador mostra um
// balão nativo ("Preencha este campo.") fora do tema, que some sem deixar marca
// no campo. Este componente (montado uma vez no shell) intercepta o evento
// `invalid` de qualquer campo com validação nativa (required, pattern, min…),
// cancela o balão, marca o campo com aria-invalid (os inputs já têm o estilo
// `aria-invalid:*`) e escreve a mensagem do navegador abaixo dele. A marca some
// quando a pessoa edita o campo. O 1º campo inválido recebe o foco. Não muda a
// regra de validação: continua sendo a nativa (required/pattern do próprio
// campo), só a APRESENTAÇÃO é nossa.
"use client";

import { useEffect } from "react";

const ERROR_ATTR = "data-inline-error";

type Field = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

function clearError(field: Field) {
  field.removeAttribute("aria-invalid");
  const next = field.nextElementSibling;
  if (next?.hasAttribute(ERROR_ATTR)) next.remove();
}

export function InlineValidation() {
  useEffect(() => {
    let focused = false;

    const onInvalid = (e: Event) => {
      const field = e.target as Field | null;
      if (!field || !("validationMessage" in field)) return;
      // Controles fora de formulário de widget com tratamento próprio podem
      // optar por sair com data-native-validation.
      if (field.closest("[data-native-validation]")) return;
      e.preventDefault(); // some o balão nativo
      clearError(field);
      field.setAttribute("aria-invalid", "true");
      const msg = document.createElement("p");
      msg.setAttribute(ERROR_ATTR, "");
      msg.setAttribute("role", "alert");
      msg.className = "text-destructive mt-1 text-xs";
      msg.textContent = field.validationMessage || "Campo inválido.";
      field.insertAdjacentElement("afterend", msg);
      if (!focused) {
        focused = true;
        field.focus();
        // Reabilita o foco automático para o próximo envio.
        window.setTimeout(() => {
          focused = false;
        }, 0);
      }
    };

    const onEdit = (e: Event) => {
      const field = e.target as Field | null;
      if (field?.getAttribute?.("aria-invalid") === "true") clearError(field);
    };

    // `invalid` não borbulha: só é observável na fase de captura.
    document.addEventListener("invalid", onInvalid, true);
    document.addEventListener("input", onEdit, true);
    document.addEventListener("change", onEdit, true);
    return () => {
      document.removeEventListener("invalid", onInvalid, true);
      document.removeEventListener("input", onEdit, true);
      document.removeEventListener("change", onEdit, true);
    };
  }, []);

  return null;
}
