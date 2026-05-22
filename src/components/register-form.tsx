"use client";

import { useFormState } from "react-dom";
import { registerUser, type ActionState } from "@/actions/auth-actions";
import { SubmitButton } from "@/components/submit-button";

const initialState: ActionState = {};

export function RegisterForm() {
  const [state, formAction] = useFormState(registerUser, initialState);

  return (
    <form action={formAction} className="space-y-4">
      {state.error ? (
        <div className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
          {state.error}
        </div>
      ) : null}
      <div className="space-y-2">
        <label className="label" htmlFor="name">
          Name
        </label>
        <input className="input" id="name" name="name" autoComplete="name" required />
      </div>
      <div className="space-y-2">
        <label className="label" htmlFor="email">
          Email
        </label>
        <input className="input" id="email" name="email" type="email" autoComplete="email" required />
      </div>
      <div className="space-y-2">
        <label className="label" htmlFor="password">
          Password
        </label>
        <input className="input" id="password" name="password" type="password" autoComplete="new-password" minLength={8} required />
      </div>
      <SubmitButton className="w-full">Create account</SubmitButton>
    </form>
  );
}
