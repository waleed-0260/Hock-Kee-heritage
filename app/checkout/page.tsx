"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Check, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useCartStore, useCartTotal } from "@/lib/store/cart";

export default function CheckoutPage() {
  const items = useCartStore((state) => state.items);
  const clearOrder = useCartStore((state) => state.clearOrder);
  const total = useCartTotal();
  const [orderType, setOrderType] = useState("Dine-In");
  const [placed, setPlaced] = useState(false);

  if (placed) {
    return (
      <div className="mx-auto flex max-w-lg flex-col items-center gap-4 px-4 py-28 text-center sm:px-6">
        <Check className="size-12 text-hockkee-jade" />
        <h1 className="font-heading text-3xl text-hockkee-charcoal">
          Order Received
        </h1>
        <p className="text-hockkee-charcoal/70">
          Thank you — we&apos;ve received your order and can&apos;t wait to
          welcome you to the table. A warm kopi will be waiting.
        </p>
        <Button asChild className="mt-4 bg-hockkee-sepia hover:bg-hockkee-sepia/90">
          <Link href="/">Back to Home</Link>
        </Button>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto flex max-w-lg flex-col items-center gap-4 px-4 py-28 text-center sm:px-6">
        <ShoppingBag className="size-12 text-hockkee-sepia/40" />
        <h1 className="font-heading text-3xl text-hockkee-charcoal">
          Your Order is Empty
        </h1>
        <p className="text-hockkee-charcoal/70">
          Browse our heritage menu and add something to remember.
        </p>
        <Button asChild className="mt-4 bg-hockkee-sepia hover:bg-hockkee-sepia/90">
          <Link href="/menu">View Heritage Menu</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
      <h1 className="mb-10 font-heading text-4xl text-hockkee-charcoal">
        Checkout
      </h1>

      <div className="grid gap-10 md:grid-cols-5">
        <div className="md:col-span-3">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setPlaced(true);
              clearOrder();
            }}
            className="space-y-5 rounded-2xl border border-hockkee-sepia/15 bg-white p-6 sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="name">Name</Label>
                <Input id="name" required placeholder="Your name" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="phone">Phone</Label>
                <Input id="phone" required placeholder="012-345 6789" />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" required placeholder="you@example.com" />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="order-type">Order Type</Label>
                <Select value={orderType} onValueChange={setOrderType}>
                  <SelectTrigger id="order-type" className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Dine-In">Dine-In</SelectItem>
                    <SelectItem value="Takeaway">Takeaway</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="datetime">Preferred Date &amp; Time</Label>
                <Input id="datetime" type="datetime-local" required />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="requests">Special Requests</Label>
              <Textarea
                id="requests"
                rows={4}
                placeholder="Allergies, seating preference, anything else we should know"
              />
            </div>

            <Button
              type="submit"
              size="lg"
              className="w-full bg-hockkee-sepia hover:bg-hockkee-sepia/90"
            >
              Place Order
            </Button>
          </form>
        </div>

        <div className="md:col-span-2">
          <div className="rounded-2xl border border-hockkee-sepia/15 bg-white p-6">
            <h2 className="font-heading text-lg text-hockkee-charcoal">
              Order Summary
            </h2>
            <div className="mt-4 space-y-4">
              {items.map((item) => (
                <div key={item.id} className="flex gap-3">
                  <div className="relative size-14 shrink-0 overflow-hidden rounded-lg">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="56px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-1 items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-hockkee-charcoal">
                        {item.name}
                      </p>
                      <p className="text-xs text-hockkee-charcoal/60">
                        Qty {item.quantity}
                      </p>
                    </div>
                    <p className="text-sm font-medium text-hockkee-sepia">
                      RM {(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 flex items-center justify-between border-t border-hockkee-sepia/15 pt-4">
              <span className="font-heading text-hockkee-charcoal">Total</span>
              <span className="font-heading text-lg text-hockkee-sepia">
                RM {total.toFixed(2)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
