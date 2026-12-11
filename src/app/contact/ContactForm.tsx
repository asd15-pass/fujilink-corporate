"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { BASE_PATH } from "@/lib/paths";

type Field = {
  name: string;
  label: string;
  required: boolean;
  placeholder?: string;
  as?: "input" | "textarea" | "radio";
  type?: string;
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
  autoComplete?: string;
  rows?: number;
  maxLength?: number;
  digitsOnly?: boolean;
  validate?: (value: string) => string | null;
  options?: string[];
  className?: string;
};

const EMAIL_LOCAL = /^[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+(\.[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+)*$/;
const EMAIL_DOMAIN = /^([A-Za-z0-9]([A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+[A-Za-z]{2,63}$/;

function emailError(value: string) {
  if (/[^\x21-\x7e]/.test(value)) return /\s/.test(value) ? "メールアドレスにスペースが含まれています" : "メールアドレスは半角英数字で入力してください";
  const parts = value.split("@");
  if (parts.length !== 2) return "メールアドレスには「@」を1つだけ含めてください";
  const [local, domain] = parts;
  if (value.length > 254 || local.length > 64) return "メールアドレスが長すぎます";
  if (!local || !EMAIL_LOCAL.test(local)) return "メールアドレスの「@」より前が正しくありません";
  if (!EMAIL_DOMAIN.test(domain)) return "メールアドレスの「@」より後ろが正しくありません";
  return null;
}

const NAME: Field = { name: "name", label: "お名前", required: true, placeholder: "山田 太郎", autoComplete: "name" };

const EMAIL: Field = { name: "email", label: "メールアドレス", required: true, placeholder: "example@fujilink.co.jp", type: "email", autoComplete: "email", validate: emailError };
const TEL: Field = { name: "tel", label: "電話番号", required: false, placeholder: "000-0000-0000", type: "tel", autoComplete: "tel" };

const INQUIRY_FIELDS: Field[] = [
  NAME,
  { name: "company", label: "会社名", required: false, placeholder: "株式会社〇〇", autoComplete: "organization" },
  EMAIL,
  TEL,
  { name: "message", label: "お問い合わせ内容", required: true, placeholder: "ご相談内容をご記入ください", as: "textarea", rows: 7 },
];

const RECRUIT_FIELDS: Field[] = [
  NAME,
  { name: "gender", label: "性別", required: true, as: "radio", options: ["男性", "女性", "その他"] },
  { name: "age", label: "年齢", required: true, placeholder: "30", inputMode: "numeric", digitsOnly: true, className: "max-w-[160px]" },
  EMAIL,
  TEL,
  { name: "motivation", maxLength: 1000, className: "min-h-[150px]", placeholder: "当社を志望した理由や、入社後に挑戦したいことをご記入ください", label: "志望動機", required: true, as: "textarea", rows: 5 },
  { name: "pr", maxLength: 1000, className: "min-h-[150px]", placeholder: "これまでの経験で身につけた強みや、仕事で大切にしていることをご記入ください", label: "自己PR", required: true, as: "textarea", rows: 5 },
  { name: "commute", label: "事務所までの通勤手段/時間", required: true, placeholder: "電車とバスで30分" },
  { name: "career", maxLength: 1000, className: "min-h-[150px]", placeholder: "例）2018年4月〜2024年3月 株式会社〇〇（内装工事の施工管理）", label: "職務経歴", required: true, as: "textarea", rows: 5 },
  { name: "license", label: "資格", required: false, as: "textarea", rows: 3, placeholder: "普通自動車免許、2級建築施工管理技士 など" },
  { name: "other", label: "そのほか", required: false, as: "textarea", rows: 4 },
];

const KINDS = ["施工のご相談", "お見積り依頼", "採用について", "その他"];
const RECRUIT_KIND = KINDS.indexOf("採用について");
const KIND_PARAMS: Record<string, number> = { recruit: RECRUIT_KIND };

function Badge({ required }: { required: boolean }) {
  return required
    ? <span className="rounded bg-accent px-1.5 py-0.5 text-[11px] text-white">必須</span>
    : <span className="rounded bg-line px-1.5 py-0.5 text-[11px] text-sub">任意</span>;
}

const inputCls = "rounded-[10px] border-[1.5px] border-input bg-surface px-3.5 text-[15px] text-ink outline-none focus:border-navy";

function Pills({ name, options, value, onChange }: { name: string; options: string[]; value: number | null; onChange: (i: number) => void }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((o, i) => (
        <label key={o} className={`cursor-pointer rounded-full border-[1.5px] px-4 py-2.5 text-sm font-bold has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-navy ${value === i ? "border-navy bg-navy text-white" : "border-input bg-white text-ink"}`}>
          <input type="radio" name={name} value={o} checked={value === i} onChange={() => onChange(i)} className="sr-only" />
          {o}
        </label>
      ))}
    </div>
  );
}

const charCount = (v: string) => [...v].length;

const toDigits = (v: string) => v.replace(/[０-９]/g, c => String.fromCharCode(c.charCodeAt(0) - 0xfee0)).replace(/\D/g, "");

function keepDigits(el: HTMLInputElement) {
  const next = toDigits(el.value);
  if (next !== el.value) el.value = next;
}

function ErrorText({ children }: { children?: string }) {
  return children ? <span className="text-[13px] font-bold text-accent">{children}</span> : null;
}

export function ContactFormFromQuery() {
  const kind = useSearchParams().get("kind");
  return <ContactForm key={kind} initialKind={KIND_PARAMS[kind ?? ""] ?? 0} />;
}

export function ContactForm({ initialKind = 0 }: { initialKind?: number }) {
  const router = useRouter();
  const [kind, setKind] = useState(initialKind);
  const [choices, setChoices] = useState<Record<string, number>>({});
  const [agree, setAgree] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState("");
  const fields = kind === RECRUIT_KIND ? RECRUIT_FIELDS : INQUIRY_FIELDS;

  function changeKind(i: number) {
    setKind(i);
    setErrors({});
  }

  function validateOne(f: Field, value: string) {
    const v = value.trim();
    const message = v && f.validate ? f.validate(v) : null;
    setErrors(prev => {
      const next = { ...prev };
      if (message) next[f.name] = message;
      else delete next[f.name];
      return next;
    });
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const next: Record<string, string> = {};
    for (const f of fields) {
      const v = String(data.get(f.name) || "");
      if (f.required && !v.trim()) next[f.name] = `${f.label}を${f.as === "radio" ? "選択" : "入力"}してください`;
      else if (f.digitsOnly && v && !/^\d+$/.test(v)) next[f.name] = `${f.label}は数字で入力してください`;
      else if (f.maxLength && charCount(v) > f.maxLength) next[f.name] = `${f.label}は${f.maxLength}文字以内で入力してください`;
      else if (f.validate && v.trim()) {
        const message = f.validate(v.trim());
        if (message) next[f.name] = message;
      }
    }
    setErrors(next);
    if (Object.keys(next).length || !agree || sending) return;
    data.set("agree", "1");
    setSending(true);
    setSendError("");
    try {
      const res = await fetch(`${BASE_PATH}/api/contact.php`, { method: "POST", body: data });
      const body = await res.json().catch(() => null);
      if (res.ok && body?.ok) {
        router.push("/contact/thanks");
        return;
      }
      if (body?.errors) setErrors(body.errors);
      setSendError(body?.message ?? "送信できませんでした。時間をおいて、もう一度お試しください。");
    } catch {
      setSendError("送信できませんでした。時間をおいて、もう一度お試しください。");
    }
    setSending(false);
  }

  return (
    <form noValidate onSubmit={onSubmit} className="flex flex-col gap-[22px] rounded-[20px] border-2 border-line bg-white p-[clamp(22px,3.4vw,40px)]">
      <fieldset className="flex flex-col gap-2.5">
        <legend className="mb-2.5 flex items-center gap-2 text-sm font-bold">お問い合わせ種別<Badge required /></legend>
        <Pills name="kind" options={KINDS} value={kind} onChange={changeKind} />
      </fieldset>
      {fields.map(f => {
        const label = <span className="flex items-center gap-2 text-sm font-bold">{f.label}<Badge required={f.required} /></span>;
        if (f.as === "radio") {
          return (
            <fieldset key={f.name} aria-invalid={!!errors[f.name]} className="flex flex-col gap-2.5">
              <legend className="mb-2.5 flex items-center gap-2 text-sm font-bold">{f.label}<Badge required={f.required} /></legend>
              <Pills name={f.name} options={f.options ?? []} value={choices[f.name] ?? null} onChange={i => setChoices(c => ({ ...c, [f.name]: i }))} />
              <ErrorText>{errors[f.name]}</ErrorText>
            </fieldset>
          );
        }
        return (
          <label key={f.name} className="flex flex-col gap-2">
            {label}
            {f.as === "textarea" ? (
              <textarea
                name={f.name}
                rows={f.rows}
                placeholder={f.placeholder}
                required={f.required}
                aria-invalid={!!errors[f.name]}
                aria-describedby={f.maxLength ? `${f.name}-count` : undefined}
                onChange={f.maxLength ? e => setCounts(c => ({ ...c, [f.name]: charCount(e.target.value) })) : undefined}
                className={`resize-y py-3 ${inputCls} ${f.className ?? ""}`}
              />
            ) : (
              <input
                name={f.name}
                type={f.type ?? "text"}
                inputMode={f.inputMode}
                pattern={f.digitsOnly ? "[0-9]*" : undefined}
                maxLength={f.digitsOnly ? 3 : undefined}
                onInput={f.digitsOnly ? e => { if (!(e.nativeEvent as InputEvent).isComposing) keepDigits(e.currentTarget); } : undefined}
                onCompositionEnd={f.digitsOnly ? e => keepDigits(e.currentTarget) : undefined}
                autoComplete={f.autoComplete}
                autoCapitalize={f.type === "email" ? "off" : undefined}
                spellCheck={f.type === "email" ? false : undefined}
                onBlur={f.validate ? e => validateOne(f, e.currentTarget.value) : undefined}
                placeholder={f.placeholder}
                required={f.required}
                aria-invalid={!!errors[f.name]}
                className={`h-[50px] ${inputCls} ${f.className ?? ""}`}
              />
            )}
            {f.maxLength ? (
              <span className="flex items-start gap-3">
                <ErrorText>{errors[f.name]}</ErrorText>
                <span id={`${f.name}-count`} className={`ml-auto shrink-0 text-[13px] tabular-nums ${(counts[f.name] ?? 0) > f.maxLength ? "font-bold text-accent" : "text-sub"}`}>
                  {counts[f.name] ?? 0} / {f.maxLength}
                </span>
              </span>
            ) : (
              <ErrorText>{errors[f.name]}</ErrorText>
            )}
          </label>
        );
      })}
      <label className="flex cursor-pointer items-center gap-2.5 text-sm font-bold">
        <input type="checkbox" checked={agree} onChange={e => setAgree(e.target.checked)} className="size-[22px] accent-navy" />
        <span>
          <Link href="/privacy" className="border-b-[1.5px] border-navy text-navy">個人情報の取り扱い</Link>に同意する
        </span>
        <Badge required />
      </label>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      {sendError && <p role="alert" className="text-center text-sm font-bold text-accent">{sendError}</p>}
      <button
        type="submit"
        disabled={!agree || sending}
        className="w-full max-w-[360px] self-center rounded-full bg-navy py-[17px] text-base font-bold text-white transition-colors duration-300 ease-out hover:bg-navy-hover disabled:cursor-not-allowed disabled:bg-disabled disabled:hover:bg-disabled"
      >
        {sending ? "送信中…" : "送信する"}
      </button>
    </form>
  );
}
