"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { useCartStore, useCartTotal } from "@/lib/store/cart";
import { CartItem } from "@/components/cart/cart-item";

export function CartSidebar() {
  const isOpen = useCartStore((state) => state.isOpen);
  const closeCart = useCartStore((state) => state.closeCart);
  const items = useCartStore((state) => state.items);
  const total = useCartTotal();

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && closeCart()}>
      <SheetContent className="bg-hockkee-marble p-0">
        <SheetHeader className="border-b border-hockkee-sepia/15">
          <SheetTitle className="text-lg">Your Order</SheetTitle>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto px-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-3 py-16 text-center">
              <ShoppingBag className="size-10 text-hockkee-sepia/40" />
              <p className="max-w-[220px] text-sm text-hockkee-charcoal/70">
                Your order is empty — browse our heritage menu and find
                something to remember.
              </p>
              <Button asChild variant="outline" size="sm" className="mt-2">
                <Link href="/menu" onClick={closeCart}>
                  View Heritage Menu
                </Link>
              </Button>
            </div>
          ) : (
            <div>
              {items.map((item) => (
                <CartItem key={item.id} item={item} />
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <SheetFooter className="border-t border-hockkee-sepia/15 bg-hockkee-marble">
            <div className="mb-2 flex items-center justify-between text-base">
              <span className="font-heading text-hockkee-charcoal">
                Subtotal
              </span>
              <span className="font-semibold text-hockkee-sepia">
                RM {total.toFixed(2)}
              </span>
            </div>
            <Button asChild className="w-full bg-hockkee-sepia hover:bg-hockkee-sepia/90" size="lg">
              <Link href="/checkout" onClick={closeCart}>
                Checkout
              </Link>
            </Button>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  );
}
