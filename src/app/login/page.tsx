"use client";
import { useEffect, useState } from "react";
import { getSupabase, supabaseConfigured } from "@/lib/data/supabase";
import { PageHeader } from "@/components/ui";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState<"student" | "teacher">("student");
  const [msg, setMsg] = useState<string | null>(null);
  const [user, setUser] = useState<string | null>(null);
  useEffect(() => {
    void getSupabase().then((sb) => sb?.auth.getUser().then(({ data }) => setUser(data.user?.email ?? null)));
  }, []);
  if (!supabaseConfigured())
    return (
      <div className="mx-auto max-w-md">
        <PageHeader title="Sign in" />
        <div className="card text-sm text-muted">Accounts are not set up on this installation yet, so the app runs in demo mode. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY (see README) to enable sign-in.</div>
      </div>
    );
  const send = async () => {
    const sb = await getSupabase();
    if (!sb) return;
    const { error } = await sb.auth.signInWithOtp({ email, options: { emailRedirectTo: window.location.origin, data: { display_name: name.trim().slice(0, 40) || "Learner", role } } });
    setMsg(error ? error.message : "Check your email for a sign-in link.");
  };
  const signOut = async () => {
    const sb = await getSupabase();
    await sb?.auth.signOut();
    window.location.href = "/";
  };
  return (
    <div className="mx-auto max-w-md">
      <PageHeader title={user ? "Account" : "Sign in"} />
      {user ? (
        <div className="card space-y-3 text-sm"><p>Signed in as {user}.</p><button className="btn-ghost" onClick={signOut}>Sign out</button></div>
      ) : (
        <form className="card space-y-3" onSubmit={(e) => { e.preventDefault(); send(); }}>
          <input className="input" type="email" required placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <input className="input" placeholder="Display name (new accounts)" value={name} onChange={(e) => setName(e.target.value)} maxLength={40} />
          <div className="flex gap-2 text-sm">{(["student", "teacher"] as const).map((r) => <button type="button" key={r} onClick={() => setRole(r)} className={`option text-center capitalize ${role === r ? "border-brand bg-brand-50 font-semibold" : ""}`}>{r}</button>)}</div>
          <button className="btn-primary w-full">Email me a sign-in link</button>
          {msg && <p className="text-sm text-muted">{msg}</p>}
          <p className="text-xs text-muted">Teacher accounts can create classes. Students under 16 should sign up with a parent's or school's agreement.</p>
        </form>
      )}
    </div>
  );
}
