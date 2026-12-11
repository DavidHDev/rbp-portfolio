import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: { absolute: "404: This page could not be found." },
};

export default function NotFound(): ReactNode {
  return (
    <main
      id="main-content"
      className="flex h-screen flex-col items-center justify-center text-center"
    >
      <div>
        <h1 className="border-foreground/30 mr-5 inline-block border-r pr-[23px] align-top text-2xl leading-[49px] font-medium">
          404
        </h1>
        <div className="inline-block">
          <h2 className="text-sm leading-[49px] font-normal">
            This page could not be found.
          </h2>
        </div>
      </div>
    </main>
  );
}
