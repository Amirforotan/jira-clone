"use client";

import z from "zod";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  Check,
  ImageIcon,
  Loader,
  Trash2,
  Upload,
} from "lucide-react";
import { Controller, useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";

import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";

import { editWorkspaceSchema } from "../schemas";
import { useEditWorkspace } from "../api/use-update-workspace";
import { InviteCodeZone } from "./invite-code-zone";
import { DangerZone } from "./danger-zone";

interface EditWorkspaceFormProps {
  onCancel?: () => void;
  initialValues: {
    $id: string;
    name: string;
    imageUrl: string;
    inviteCode: string;
    isOwner: boolean;
  };
}

export const EditWorkspaceForm = ({
  onCancel,
  initialValues,
}: EditWorkspaceFormProps) => {
  const router = useRouter();
  const { mutate, isPending } = useEditWorkspace();

  const inputRef = useRef<HTMLInputElement>(null);

  const [imagePreview, setImagePreview] = useState<string | null>(
    initialValues.imageUrl || null
  );

  const form = useForm<z.infer<typeof editWorkspaceSchema>>({
    resolver: zodResolver(editWorkspaceSchema),
    defaultValues: {
      name: initialValues.name,
      image: initialValues.imageUrl || "",
    },
  });

  const workspaceName = form.watch("name");

  const onSubmit = (values: z.infer<typeof editWorkspaceSchema>) => {
    const finalValue = {
      name: values.name,
      image:
        values.image instanceof File
          ? values.image
          : values.image || "",
    };

    mutate(
      {
        form: finalValue,
        param: {
          workspaceId: initialValues.$id,
        },
      },
      {
        onSuccess: ({ data }) => {
          form.reset({
            name: data?.name ?? initialValues.name,
            image: data?.imageUrl ?? "",
          });

          setImagePreview(data?.imageUrl ?? null);

          router.push(
            `/workspaces/${data?.$id ?? initialValues.$id}`
          );

          router.refresh();
        },
      }
    );
  };

  const handleImageChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];

    if (!file) {
      return;
    }

    form.setValue("image", file, {
      shouldValidate: true,
      shouldDirty: true,
    });

    const previewUrl = URL.createObjectURL(file);

    setImagePreview((previous) => {
      if (previous?.startsWith("blob:")) {
        URL.revokeObjectURL(previous);
      }

      return previewUrl;
    });
  };

  const handleRemoveImage = () => {
    form.setValue("image", "", {
      shouldValidate: true,
      shouldDirty: true,
    });

    setImagePreview(null);

    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  const handleCancel = () => {
    if (onCancel) {
      onCancel();
      return;
    }

    router.back();
  };

  useEffect(() => {
    return () => {
      if (imagePreview?.startsWith("blob:")) {
        URL.revokeObjectURL(imagePreview);
      }
    };
  }, [imagePreview]);

  return (
    <div className="flex flex-col gap-y-4">
      {/* Edit Workspace */}
      <Card className="w-full h-full border-none shadow-none">
        <CardHeader className="px-6 pb-5 pt-6 sm:px-8 sm:pt-8">
          <div className="space-y-1.5">
            <CardTitle className="text-xl font-semibold tracking-tight text-neutral-900 sm:text-2xl">
              Edit workspace
            </CardTitle>

            <p className="max-w-lg text-sm leading-5 text-neutral-500">
              Update your workspace name, icon, and other details.
            </p>
          </div>
        </CardHeader>

        <CardContent className="px-6 pb-6 sm:px-8 sm:pb-8">
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <FieldGroup className="gap-6">
              <Controller
                name="name"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={!!fieldState.error}>
                    <div className="space-y-1.5">
                      <FieldLabel
                        htmlFor="workspace-name"
                        className="text-sm font-medium text-neutral-800"
                      >
                        Workspace name
                      </FieldLabel>

                      <Input
                        {...field}
                        id="workspace-name"
                        autoComplete="off"
                        disabled={isPending}
                        placeholder="e.g. Acme Inc."
                        aria-invalid={!!fieldState.error}
                        className="h-11 rounded-lg border-neutral-200 bg-white px-3.5 shadow-sm transition-all placeholder:text-neutral-400 focus-visible:border-neutral-400 focus-visible:ring-2 focus-visible:ring-neutral-200"
                      />

                      <FieldDescription className="text-xs text-neutral-500">
                        Choose a name that your team will easily
                        recognize.
                      </FieldDescription>

                      <FieldError errors={[fieldState.error]} />
                    </div>
                  </Field>
                )}
              />

              <Controller
                control={form.control}
                name="image"
                render={({ field }) => {
                  const hasImage = Boolean(
                    field.value || imagePreview
                  );

                  const imageSource =
                    imagePreview ||
                    (typeof field.value === "string"
                      ? field.value
                      : null);

                  return (
                    <Field>
                      <div className="space-y-3">
                        <div>
                          <FieldLabel className="text-sm font-medium text-neutral-800">
                            Workspace icon
                          </FieldLabel>

                          <p className="mt-1 text-xs leading-5 text-neutral-500">
                            Update the icon used to identify your
                            workspace.
                          </p>
                        </div>

                        <div
                          className={cn(
                            "rounded-xl border border-dashed p-4 transition-colors",
                            hasImage
                              ? "border-neutral-200 bg-neutral-50/70"
                              : "border-neutral-300 bg-neutral-50/50 hover:border-neutral-400 hover:bg-neutral-50"
                          )}
                        >
                          <div className="flex items-center gap-4">
                            <div className="relative shrink-0">
                              {imageSource ? (
                                <div className="relative size-16 overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm">
                                  <Image
                                    src={imageSource}
                                    alt="Workspace icon preview"
                                    fill
                                    unoptimized
                                    className="object-cover"
                                  />
                                </div>
                              ) : (
                                <Avatar className="size-16 rounded-xl border border-neutral-200 bg-white shadow-sm">
                                  <AvatarFallback className="rounded-xl bg-neutral-100">
                                    <ImageIcon className="size-7 text-neutral-400" />
                                  </AvatarFallback>
                                </Avatar>
                              )}

                              {hasImage && (
                                <div className="absolute -right-1.5 -top-1.5 flex size-5 items-center justify-center rounded-full border-2 border-white bg-emerald-500">
                                  <Check className="size-3 text-white" />
                                </div>
                              )}
                            </div>

                            <div className="min-w-0 flex-1">
                              <p className="truncate text-sm font-medium text-neutral-800">
                                {workspaceName || "Workspace icon"}
                              </p>

                              <p className="mt-0.5 text-xs text-neutral-500">
                                JPG, PNG or SVG · Max 1 MB
                              </p>

                              <div className="mt-3 flex flex-wrap items-center gap-2">
                                <input
                                  ref={inputRef}
                                  type="file"
                                  accept="image/jpeg,image/png,image/svg+xml"
                                  className="hidden"
                                  onChange={handleImageChange}
                                  disabled={isPending}
                                />

                                <Button
                                  type="button"
                                  variant="secondary"
                                  size="sm"
                                  disabled={isPending}
                                  onClick={() =>
                                    inputRef.current?.click()
                                  }
                                  className="h-8 rounded-md px-3 text-xs font-medium"
                                >
                                  <Upload className="mr-1.5 size-3.5" />

                                  {hasImage
                                    ? "Change image"
                                    : "Upload image"}
                                </Button>

                                {hasImage && (
                                  <Button
                                    type="button"
                                    variant="ghost"
                                    size="sm"
                                    disabled={isPending}
                                    onClick={handleRemoveImage}
                                    className="h-8 rounded-md px-3 text-xs font-medium text-neutral-500 hover:bg-red-50 hover:text-red-600"
                                  >
                                    <Trash2 className="mr-1.5 size-3.5" />
                                    Remove
                                  </Button>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Field>
                  );
                }}
              />
            </FieldGroup>

            <div className="mt-7 border-t border-neutral-200 pt-5">
              <div className="flex flex-col-reverse gap-2 sm:flex-row sm:items-center sm:justify-end">
                <Button
                  type="button"
                  variant="secondary"
                  size="lg"
                  onClick={handleCancel}
                  disabled={isPending}
                  className="h-10 w-full rounded-lg text-neutral-600 sm:w-auto"
                >
                  Cancel
                </Button>

                <Button
                  type="submit"
                  size="lg"
                  disabled={isPending}
                  className="h-10 w-full rounded-lg px-5 sm:w-auto"
                >
                  {isPending ? (
                    <>
                      <Loader className="mr-2 size-4 animate-spin" />
                      Saving changes...
                    </>
                  ) : (
                    "Save changes"
                  )}
                </Button>
              </div>
            </div>
          </form>
        </CardContent>
      </Card>

      <InviteCodeZone
        workspaceId={initialValues.$id}
        inviteCode={initialValues.inviteCode}
        disabled={isPending}
      />

      {/* Danger Zone */}
      {initialValues.isOwner && (
        <DangerZone
          workspaceId={initialValues.$id}
          disabled={isPending}
        />
      )}
    </div>
  );
};