import { editAssetSchema, EditAssetSchema } from "@/schemas/asset.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { Pencil } from "lucide-react";
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import { Button } from "../ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import { Field, FieldError, FieldLabel } from "../ui/field";
import { Input } from "../ui/input";

interface EditModalProps {
  symbol: string;
  quantity: number;
}

export default function EditModal({ symbol, quantity }: EditModalProps) {
  const [open, setOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const queryClient = useQueryClient();

  const form = useForm<EditAssetSchema>({
    resolver: zodResolver(editAssetSchema),
    defaultValues: {
      quantity,
    },
  });

  useEffect(() => {
    if (open) {
      form.reset({ quantity }); // Reset with latest quantity prop
    }
  }, [quantity, open, form]);

  async function onSubmit(value: EditAssetSchema) {
    setIsSubmitting(true);
    try {
      const response = await fetch(`/api/dashboard`, {
        method: "PUT",
        body: JSON.stringify({
          symbol,
          quantity: value.quantity,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        console.error(data);
        toast.error("Failed to edit asset");
        return;
      }
      setIsSubmitting(false);
      setOpen(false);
      queryClient.invalidateQueries({ queryKey: ["dashboard"] });
      toast.success("Asset edited successfully");
      form.reset();
    } catch (err) {
      console.error(err);
      toast.error("Failed to edit asset");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (isSubmitting) return;

        setOpen(nextOpen);

        if (!nextOpen) {
          form.reset();
        }
      }}
    >
      <DialogTrigger asChild>
        <Button variant="ghost" className="text-xs" disabled={isSubmitting}>
          <Pencil className="w-4 h-4" />
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit Asset</DialogTitle>
        </DialogHeader>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex flex-col gap-4"
        >
          <Controller
            name="quantity"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name}>Quantity</FieldLabel>
                <Input
                  {...field}
                  id={field.name}
                  aria-invalid={fieldState.invalid}
                  placeholder="Enter the quantity of the asset"
                  autoComplete="off"
                  type="number"
                  value={field.value === 0 ? "" : field.value}
                  onChange={(e) => {
                    const value = e.target.value;
                    field.onChange(value === "" ? 0 : parseFloat(value) || 0);
                  }}
                  onBlur={field.onBlur}
                  min={1}
                  max={1_000_000}
                  step="any"
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
          <DialogFooter>
            <DialogClose asChild>
              <Button
                variant="outline"
                disabled={isSubmitting}
                onClick={() => setOpen(false)}
              >
                Cancel
              </Button>
            </DialogClose>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? <p>Editing...</p> : <p>Edit Asset</p>}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
