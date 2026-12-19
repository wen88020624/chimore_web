"use client";

import FormControl from "@mui/joy/FormControl";
import FormHelperText from "@mui/joy/FormHelperText";
import FormLabel from "@mui/joy/FormLabel";
import Input from "@mui/joy/Input";
import Textarea from "@mui/joy/Textarea";
import { Controller } from "react-hook-form";

export default function FormField({
  name,
  control,
  label,
  rules,
  placeholder,
  type = "text",
  autoComplete,
  minRows,
}) {
  return (
    <Controller
      name={name}
      control={control}
      rules={rules}
      render={({ field, fieldState }) => (
        <FormControl
          error={!!fieldState.error}
          required={Boolean(rules?.required)}
        >
          {label && <FormLabel>{label}</FormLabel>}
          {minRows ? (
            <Textarea
              {...field}
              minRows={minRows}
              placeholder={placeholder}
              value={field.value ?? ""}
            />
          ) : (
            <Input
              {...field}
              type={type}
              autoComplete={autoComplete}
              placeholder={placeholder}
              value={field.value ?? ""}
            />
          )}
          {fieldState.error && (
            <FormHelperText>{fieldState.error.message}</FormHelperText>
          )}
        </FormControl>
      )}
    />
  );
}
