"use client";

import FormField from "@components/new-forms/form-field";
import { useDispatch, useSelector } from "@hooks/use-redux";
import Button from "@mui/joy/Button";
import { submitContact } from "@redux/actions/contact";
import { contactRules } from "@utils/contact-rules";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import styles from "./ContactUs.module.scss";
import JoyTheme from "./JoyTheme";

function ContactForm() {
  const dispatch = useDispatch();
  const { loading, success, error } = useSelector((state) => state.contact);
  const { control, handleSubmit, reset } = useForm({
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      message: "",
    },
  });

  useEffect(() => {
    if (success) {
      reset();
    }
  }, [success, reset]);

  const onSubmit = (values) => {
    dispatch(submitContact(values));
  };

  return (
    <section className={styles.contactSection}>
      <h2 className={styles.title}>線上留言</h2>
      <form
        className={styles.contactForm}
        onSubmit={handleSubmit(onSubmit)}
        noValidate
      >
        <FormField
          name="name"
          control={control}
          label="姓名"
          autoComplete="name"
          rules={contactRules.name}
        />
        <FormField
          name="phone"
          control={control}
          label="電話（選填）"
          type="tel"
          autoComplete="tel"
          rules={contactRules.phone}
        />
        <FormField
          name="email"
          control={control}
          label="電子郵件"
          type="email"
          autoComplete="email"
          rules={contactRules.email}
        />
        <FormField
          name="message"
          control={control}
          label="訊息內容"
          placeholder="例：基地位置、目前遇到的問題"
          minRows={4}
          rules={contactRules.message}
        />

        <Button type="submit" loading={loading}>
          送出
        </Button>

        <div aria-live="polite">
          {success && (
            <p className={styles.successMessage}>感謝您的訊息，我們已收到。</p>
          )}
          {error && <p className={styles.errorMessage}>{error}</p>}
        </div>
      </form>
    </section>
  );
}

export default function ContactUs() {
  return (
    <JoyTheme>
      <ContactForm />
    </JoyTheme>
  );
}
