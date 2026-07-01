"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { MenuItemCard } from "@/components/shared/menu-item-card";
import { menuCategories, menuItems } from "@/lib/data/menu";

export function MenuTabs() {
  return (
    <Tabs defaultValue={menuCategories[0]} className="gap-8">
      <TabsList className="h-auto flex-wrap justify-center gap-1 bg-transparent p-0">
        {menuCategories.map((category) => (
          <TabsTrigger
            key={category}
            value={category}
            className="rounded-full border border-hockkee-sepia/20 px-4 py-2 text-sm data-active:border-hockkee-sepia data-active:bg-hockkee-sepia data-active:text-white"
          >
            {category}
          </TabsTrigger>
        ))}
      </TabsList>

      {menuCategories.map((category) => (
        <TabsContent key={category} value={category}>
          <AnimatePresence mode="wait">
            <motion.div
              key={category}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              {menuItems
                .filter((item) => item.category === category)
                .map((item, i) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.35,
                      delay: i * 0.05,
                      ease: [0.25, 0.46, 0.45, 0.94],
                    }}
                  >
                    <MenuItemCard item={item} />
                  </motion.div>
                ))}
            </motion.div>
          </AnimatePresence>
        </TabsContent>
      ))}
    </Tabs>
  );
}
