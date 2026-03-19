// TODO: Replace stubs with real Supabase auth calls
import { MOCK_USER } from "./mock-data";
import type { Profile } from "@/types";

export async function signUp(
  _email: string,
  _password: string
): Promise<Profile> {
  // TODO: await supabase.auth.signUp({ email, password })
  await new Promise((r) => setTimeout(r, 800));
  return MOCK_USER;
}

export async function signIn(
  _email: string,
  _password: string
): Promise<Profile> {
  // TODO: await supabase.auth.signInWithPassword({ email, password })
  await new Promise((r) => setTimeout(r, 800));
  return MOCK_USER;
}

export async function signOut(): Promise<void> {
  // TODO: await supabase.auth.signOut()
  await new Promise((r) => setTimeout(r, 400));
}

export async function getUser(): Promise<Profile | null> {
  // TODO: const { data } = await supabase.auth.getUser()
  return MOCK_USER;
}
