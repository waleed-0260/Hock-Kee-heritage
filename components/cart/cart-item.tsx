"use client";

import Image from "next/image";
import { Minus, Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/lib/store/cart";
import { CartItem as CartItemType } from "@/types/menu";

export function CartItem({ item }: { item: CartItemType }) {
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeFromOrder = useCartStore((state) => state.removeFromOrder);

  return (
    <div className="flex gap-3 border-b border-hockkee-sepia/15 py-4">
      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg">
        <Image
          src={item.image}
          alt={item.name}
          fill
          sizes="64px"
          className="object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col justify-between">
        <div className="flex items-start justify-between gap-2">
          <p className="font-heading text-sm text-hockkee-charcoal">{item.name}</p>
          <button
            aria-label={`Remove ${item.name} from order`}
            onClick={() => removeFromOrder(item.id)}
            className="text-hockkee-charcoal/40 hover:text-hockkee-red"
          >
            <X className="size-4" />
          </button>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Button
              size="icon-sm"
              variant="outline"
              aria-label="Decrease quantity"
              onClick={() => updateQuantity(item.id, item.quantity - 1)}
            >
              <Minus className="size-3" />
            </Button>
            <span className="w-5 text-center text-sm">{item.quantity}</span>
            <Button
              size="icon-sm"
              variant="outline"
              aria-label="Increase quantity"
              onClick={() => updateQuantity(item.id, item.quantity + 1)}
            >
              <Plus className="size-3" />
            </Button>
          </div>
          <p className="text-sm font-medium text-hockkee-sepia">
            RM {(item.price * item.quantity).toFixed(2)}
          </p>
        </div>
      </div>
    </div>
  );
}
