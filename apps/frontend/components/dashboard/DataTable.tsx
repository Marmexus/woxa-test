"use client";

import { formatCurrency } from "@/lib/utils";
import { Holding } from "@/types/dashboard";
import { useQueryClient } from "@tanstack/react-query";
import { Search, Trash } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Input } from "../ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import EditModal from "./EditModal";

interface DataTableProps {
  holdings: Holding[];
}
export default function DataTable({ holdings }: DataTableProps) {
  const [query, setQuery] = useState("");
  const queryClient = useQueryClient();

  const [isSubmitting, setIsSubmitting] = useState(false);

  const filteredHoldings = holdings.filter((holding) =>
    holding.symbol.toLowerCase().includes(query.toLowerCase()),
  );

  const handleDeleteAsset = async (symbol: string) => {
    setIsSubmitting(true);
    toast.loading("Deleting asset...", {
      id: "delete-asset",
    });

    try {
      const res = await fetch("/api/dashboard", {
        method: "DELETE",
        body: JSON.stringify({
          symbol: symbol,
        }),
      });

      if (!res.ok) {
        console.error("Failed to delete asset");
        toast.error("Failed to delete asset");
        return;
      }

      toast.success(`${symbol} deleted successfully`);
      queryClient.invalidateQueries({ queryKey: ["dashboard"] });
    } catch {
      console.error("Failed to delete asset");
      toast.error(`Failed to delete ${symbol}`);
    } finally {
      setIsSubmitting(false);
      toast.dismiss("delete-asset");
    }
  };

  return (
    <Card className="lg:col-span-2">
      <CardHeader className="flex items-center justify-between">
        <CardTitle className="text-lg font-medium">Your Portfolio</CardTitle>
        <div className="relative">
          <Input
            type="text"
            placeholder="Search..."
            className="pl-8"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <Search className="w-4 h-4 text-muted-foreground absolute left-2 top-1/2 -translate-y-1/2" />
        </div>
      </CardHeader>
      <CardContent>
        {/* Table */}
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Asset</TableHead>
              <TableHead>Price</TableHead>
              <TableHead>Holdings</TableHead>
              <TableHead>Value</TableHead>
              <TableHead>P/L</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredHoldings.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center">
                  <p className="text-sm text-muted-foreground">
                    No data available
                  </p>
                </TableCell>
              </TableRow>
            ) : (
              filteredHoldings.map((holding) => (
                <TableRow key={holding.symbol}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {holding.logoUrl ? (
                        <Image
                          src={holding.logoUrl}
                          alt={holding.symbol}
                          width={20}
                          height={20}
                          className="rounded-full object-cover"
                        />
                      ) : (
                        <div className="flex items-center justify-center rounded-full h-10 w-10 bg-muted-foreground">
                          T
                        </div>
                      )}
                      <div className="flex flex-col">
                        <span>{holding.symbol}</span>
                        <span className="text-sm text-muted-foreground">
                          {holding.name}
                        </span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    {formatCurrency(holding.currentPrice, {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-col items-end">
                      <span>{holding.quantity}</span>
                      <span className="text-sm text-muted-foreground">
                        @{" "}
                        {formatCurrency(holding.priceOnPurchase, {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>
                    {formatCurrency(holding.currentValue, {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </TableCell>
                  <TableCell>
                    {holding.profitAndLoss > 0 ? (
                      <span className="text-green-500">
                        {formatCurrency(holding.profitAndLoss, {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                          showSign: "positive",
                        })}
                      </span>
                    ) : holding.profitAndLoss < 0 ? (
                      <span className="text-red-500">
                        {formatCurrency(Math.abs(holding.profitAndLoss), {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                          showSign: "negative",
                        })}
                      </span>
                    ) : (
                      <span className="text-muted-foreground">
                        {formatCurrency(holding.profitAndLoss, {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}
                      </span>
                    )}
                  </TableCell>
                  <TableCell>
                    <EditModal
                      symbol={holding.symbol}
                      quantity={holding.quantity}
                    />
                    <Button
                      variant="ghost"
                      className="text-xs"
                      onClick={() => handleDeleteAsset(holding.symbol)}
                      disabled={isSubmitting}
                    >
                      <Trash className="w-4 h-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
