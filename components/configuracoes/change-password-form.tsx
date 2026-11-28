// Versão: 1.0 | Data: 12/07/2026
// Formulário de troca da própria senha (Client Component, useActionState). Pede a
// senha atual + nova + confirmação; a validação/aplicação fica na server action
// changeOwnPassword. Limpa os campos ao concluir com sucesso.
"use client";

import { useActionState, useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  changeOwnPassword,
  type ChangePasswordState,
} from "@/app/(app)/configuracoes/conta/actions";

const initialState: ChangePasswordState = {};

export function ChangePasswordForm() {
  const [state, formAction, pending] = useActionState(
    changeOwnPassword,
    initialState
  );
  const formRef = useRef<HTMLFormElement>(null);
  // 28/11/2026: "mostrar senhas" — sem isso ninguém confere o que digitou.
  const [show, setShow] = useState(false);
  const pwType = show ? "text" : "password";

  useEffect(() => {
    if (state.success) formRef.current?.reset();
  }, [state.success]);

  return (
    <form
      ref={formRef}
      action={formAction}
      className="flex max-w-sm flex-col gap-4"
    >
      <div className="flex flex-col gap-2">
        <Label htmlFor="currentPassword">Senha atual</Label>
        <Input
          id="currentPassword"
          name="currentPassword"
          type={pwType}
          autoComplete="current-password"
          required
        />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="newPassword">Nova senha</Label>
        <Input
          id="newPassword"
          name="newPassword"
          type={pwType}
          autoComplete="new-password"
          minLength={6}
          required
        />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="confirmPassword">Confirmar nova senha</Label>
        <Input
          id="confirmPassword"
          name="confirmPassword"
          type={pwType}
          autoComplete="new-password"
          minLength={6}
          required
        />
      </div>
      <label className="flex items-center gap-2 text-sm">
        <Checkbox checked={show} onCheckedChange={(v) => setShow(v === true)} />
        Mostrar senhas
      </label>
      {state.error ? (
        <p className="text-destructive text-sm" role="alert">
          {state.error}
        </p>
      ) : null}
      {state.success ? (
        <p className="text-sm text-emerald-700 dark:text-emerald-400" role="status">
          {state.success}
        </p>
      ) : null}
      <Button type="submit" disabled={pending}>
        {pending ? "Alterando..." : "Alterar senha"}
      </Button>
    </form>
  );
}
