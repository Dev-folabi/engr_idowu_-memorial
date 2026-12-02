"use client";

import { useActionState } from "react";
import { login, type LoginState } from "@/app/admin/actions";

export function LoginForm({ next }: { next?: string }) {
  const [state, action, pending] = useActionState<LoginState, FormData>(login, undefined);
  return (
    <form action={action} className="admin-form" noValidate>
      <input type="hidden" name="next" value={next ?? ""} />
      <div className={`field${state?.fieldErrors?.email ? " err" : ""}`}>
        <label htmlFor="email">Email address</label>
        <input id="email" name="email" type="email" autoComplete="username" required defaultValue={state?.email} autoFocus />
        <div className="msg">{state?.fieldErrors?.email}</div>
      </div>
      <div className={`field${state?.fieldErrors?.password ? " err" : ""}`}>
        <label htmlFor="password">Password</label>
        <input id="password" name="password" type="password" autoComplete="current-password" required />
        <div className="msg">{state?.fieldErrors?.password}</div>
      </div>
      {state?.error && <p className="form-error" role="alert">{state.error}</p>}
      <button className="btn btn-royal" type="submit" disabled={pending} style={{ width: "100%", justifyContent: "center" }}>
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
