"use client";

import { useForm } from "@conform-to/react";
import { parseWithZod } from "@conform-to/zod/v4";
import { submitCorporateContactForm } from "@/actions/corporateContactActions";
import {
  CorporateContactSchema,
  type CorporateContactValues,
} from "@/schemas/corporateContactSchema";
import { useFormStatus } from "react-dom";
import { useActionState } from "react";

export default function CorporateContactPage() {
  // 1. useActionState で Server Action と連携
  const [lastResult, action] = useActionState(
    submitCorporateContactForm,
    undefined // 初期状態
  );

  // 2. useForm でフォーム状態を管理
  const [form, fields] = useForm<CorporateContactValues>({
    id: "contact-form", // フォームの一意なID
    lastResult, // Server Action の最新結果を渡す
    onValidate({ formData }) {
      // バリデーションロジック (Zod と連携)
      return parseWithZod(formData, { schema: CorporateContactSchema });
    },
    shouldValidate: "onBlur", // バリデーションタイミング
    shouldRevalidate: "onInput", // 再バリデーションタイミング
  });

  // 3. useFormStatus で送信状態を取得 (送信ボタンなどで使用)
  // (SubmitButton コンポーネント内で使用)
  // const { pending } = useFormStatus();

  return (
    <form id={form.id} onSubmit={form.onSubmit} action={action} noValidate>
      {/* フォームフィールドの実装 (fields オブジェクトを使用) */}
      {/* 例: <input name={fields.contactName.name} /> */}
      {/* 送信ボタンの実装 */}
    </form>
  );
}