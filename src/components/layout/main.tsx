"use client";

import { usePathname } from "next/navigation";
import type * as React from "react";
import { CursorFollower } from "@/components/ui/CursorFollower";
import { usePortfolio } from "@/context/parent";
import { CTAFloat } from "./cta-float";
import { Footer } from "./Footer";
import { FilloutModal } from "./fill";
import { OfferModal } from "./offer";

export const MainLayout = ({ children }: { children: React.ReactNode }) => {
  const path = usePathname();
  const { navOpen } = usePortfolio();
  return (
    <>
      {children}
      <CursorFollower />
      <Footer />
      {path === "/" && !navOpen && <CTAFloat />}
      <FilloutModal />
      <OfferModal />
    </>
  );
};
