"use client";

import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { fetchAssets } from "@/lib/api/dashboard";
import { addAssetSchema, AddAssetSchema } from "@/schemas/asset.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { CircleAlert, Plus } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import { Field, FieldError, FieldLabel } from "../ui/field";
import { Skeleton } from "../ui/skeleton";

type Option = string;

function SearchableSelect({
  value,
  onChange,
  options,
  placeholder = "Select",
  disabled = false,
}: {
  value: string;
  onChange: (v: string) => void;
  options: Option[];
  placeholder?: string;
  disabled?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const [width, setWidth] = useState<number | null>(null);

  useEffect(() => {
    const el = triggerRef.current;
    if (!el) return;

    const update = () => setWidth(el.offsetWidth);

    update();

    let ro: ResizeObserver | undefined;
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(() => update());
      ro.observe(el);
    } else {
      window.addEventListener("resize", update);
    }

    return () => {
      if (ro) ro.disconnect();
      else window.removeEventListener("resize", update);
    };
  }, [triggerRef]);

  return (
    <Popover open={open} onOpenChange={setOpen} modal={false}>
      <PopoverTrigger asChild>
        <Button
          ref={triggerRef}
          variant="outline"
          className="w-full justify-between text-left"
          disabled={disabled}
        >
          {value || (
            <span className="text-muted-foreground">{placeholder}</span>
          )}
        </Button>
      </PopoverTrigger>

      <PopoverContent
        className="p-0"
        align="start"
        style={width ? { width: `${width}px` } : undefined}
      >
        <Command>
          <CommandInput placeholder="Type to search..." />
          <CommandList className="max-h-52 overflow-auto">
            <CommandEmpty>No results found.</CommandEmpty>
            <CommandGroup>
              {options.map((opt) => (
                <CommandItem
                  key={opt}
                  onSelect={() => {
                    onChange(opt);
                    setOpen(false);
                  }}
                >
                  {opt}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}

export function AddDialog() {
  const [open, setOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const queryClient = useQueryClient();

  const form = useForm<AddAssetSchema>({
    resolver: zodResolver(addAssetSchema),
    defaultValues: {
      symbol: "",
      quantity: 0,
      price: 0,
    },
  });

  const { data, isLoading, error } = useQuery({
    queryKey: ["assets"],
    queryFn: fetchAssets,
  });

  const handleSymbolChange = (value: string) => {
    form.setValue("symbol", value);
    const asset = data?.find((asset) => asset.symbol === value);
    if (asset) {
      const currentPrice = parseFloat(asset.currentPrice);
      form.setValue("quantity", 1);
      form.setValue("price", currentPrice);
    }
  };

  const handleQuantityChange = (value: number) => {
    const asset = data?.find(
      (asset) => asset.symbol === form.getValues("symbol"),
    );
    if (asset) {
      const currentPrice = parseFloat(asset.currentPrice);
      form.setValue("price", currentPrice * value);
    }
  };

  const handlePricechange = (value: number) => {
    const asset = data?.find(
      (asset) => asset.symbol === form.getValues("symbol"),
    );
    if (asset) {
      const currentPrice = parseFloat(asset.currentPrice);
      const newQuantity = value / currentPrice;
      form.setValue("quantity", newQuantity);
    }
  };

  async function onSubmit(value: AddAssetSchema) {
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/dashboard", {
        method: "POST",
        body: JSON.stringify(value),
      });
      const data = await response.json();
      if (!response.ok) {
        console.error(data);
        toast.error("Failed to add asset to portfolio");
        return;
      }
      setOpen(false);
      queryClient.invalidateQueries({ queryKey: ["dashboard"] });
      toast.success("Asset added to portfolio");
      form.reset();
    } catch {
      toast.error("Failed to add asset to portfolio");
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
        <Button className="flex items-center gap-2 bg-[#2B7FFF] hover:bg-[#2B7FFF]/80">
          <Plus className="w-4 h-4" />
          Add New Asset
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex flex-col gap-4"
        >
          <DialogHeader>
            <DialogTitle className="text-center">Add New Asset</DialogTitle>
          </DialogHeader>
          {isLoading ? (
            <div className="flex items-center justify-center">
              <Skeleton className="w-full h-[100px]" />
            </div>
          ) : error ? (
            <div className="flex items-center justify-center">
              <p className="py-10 text-center text-red-500">
                Error loading assets
              </p>
            </div>
          ) : (
            <>
              <div className="grid gap-4">
                <Controller
                  name="symbol"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field
                      orientation="responsive"
                      data-invalid={fieldState.invalid}
                    >
                      <FieldLabel htmlFor={field.name}>Symbol</FieldLabel>
                      <SearchableSelect
                        value={field.value}
                        onChange={(v) => {
                          field.onChange(v);
                          handleSymbolChange(v);
                        }}
                        options={data?.map((asset) => asset.symbol) ?? []}
                        placeholder="Search symbol"
                        disabled={isSubmitting}
                      />
                    </Field>
                  )}
                />
                <div className="grid grid-cols-2 gap-4">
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
                            field.onChange(
                              value === "" ? 0 : parseFloat(value) || 0,
                            );
                            handleQuantityChange(
                              value === "" ? 0 : parseFloat(value) || 0,
                            );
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
                  <Controller
                    name="price"
                    control={form.control}
                    render={({ field, fieldState }) => (
                      <Field data-invalid={fieldState.invalid}>
                        <FieldLabel htmlFor={field.name}>
                          Buy Price ($)
                        </FieldLabel>
                        <Input
                          {...field}
                          id={field.name}
                          aria-invalid={fieldState.invalid}
                          placeholder="Enter the price of the asset"
                          autoComplete="off"
                          type="number"
                          value={field.value === 0 ? "" : field.value}
                          onChange={(e) => {
                            const value = e.target.value;
                            field.onChange(
                              value === "" ? 0 : parseFloat(value) || 0,
                            );
                            handlePricechange(
                              value === "" ? 0 : parseFloat(value) || 0,
                            );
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
                  <div className="flex items-center gap-2 col-span-2">
                    <CircleAlert className="w-4 h-4 text-primary" />
                    <p className="font-normal text-sm text-primary">
                      Current market price fetched automatically.
                    </p>
                  </div>
                </div>
              </div>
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
                  {isSubmitting ? <p>Adding...</p> : <p>Add to Portfolio</p>}
                </Button>
              </DialogFooter>
            </>
          )}
        </form>
      </DialogContent>
    </Dialog>
  );
}
