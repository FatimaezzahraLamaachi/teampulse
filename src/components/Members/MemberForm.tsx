import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { memberSchema } from "../../validation/memberSchema";
import type { MemberSchema } from "../../validation/memberSchema";
import type { Member } from "../../types";

type Props = {
  defaultValues?: Partial<Member>;
  onSubmit: (data: MemberSchema) => void;
  submitLabel?: string;
};

export default function MemberForm({
  defaultValues,
  onSubmit,
  submitLabel = "Save",
}: Props) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<MemberSchema>({
    resolver: zodResolver(memberSchema),
    defaultValues: defaultValues as any,
  });
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-3 max-w-md">
      <div>
        <label className="block text-sm">Name</label>
        <input {...register("name")} className="border p-2 w-full rounded" />
        {errors.name && (
          <p className="text-red-600 text-sm">{errors.name.message}</p>
        )}
      </div>
      <div>
        <label className="block text-sm">Email</label>
        <input {...register("email")} className="border p-2 w-full rounded" />
        {errors.email && (
          <p className="text-red-600 text-sm">{errors.email.message}</p>
        )}
      </div>
      <div>
        <label className="block text-sm">Role</label>
        <input {...register("role")} className="border p-2 w-full rounded" />
        {errors.role && (
          <p className="text-red-600 text-sm">{errors.role.message}</p>
        )}
      </div>
      <div>
        <button type="submit" className="px-4 py-2 rounded bg-blue-600 text-white">
            {submitLabel}

        </button>
      </div>
    </form>
  );
}
