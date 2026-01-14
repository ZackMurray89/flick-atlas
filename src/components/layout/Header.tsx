import Link from "next/link";
import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/nextjs";

import { PageContainer } from "./PageContainer";

import { FilmIcon } from "lucide-react";

export function Header() {
  <header className="border-b">
    <PageContainer className="flex h-14 items-center justify-between">
      <Link href="/" className="font-semibold">
        <FilmIcon className="w-5 h-5" />
        Flick Atlas
      </Link>

      <div className="flex items-center gap-4">
        <SignedOut>
          <SignInButton />
        </SignedOut>
        <SignedIn>
          <UserButton afterSignOutUrl="/" />
        </SignedIn>
      </div>
    </PageContainer>
  </header>
}