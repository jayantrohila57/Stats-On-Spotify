"use client";

import { ChevronDown, Circle } from "lucide-react";
import { signOut, useSession } from "next-auth/react";
import type { SpotifyUserProfile } from "@/lib/spotify/types";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { PageContainer } from "@/components/layout/page-container";
import { HEADER_ACCOUNT_BUTTON_CLASS, HEADER_ACCOUNT_NAME_CLASS, HEADER_CONNECTION_CLASS } from "@/lib/ui/layout-classes";
import { cn } from "@/lib/utils";

type AnalyticsHeaderProps = {
  profile: SpotifyUserProfile | null;
  profileLoading: boolean;
};

export function AnalyticsHeader({ profile, profileLoading }: AnalyticsHeaderProps) {
  const { data: session, status } = useSession();
  const displayName = profile?.display_name ?? session?.user?.name ?? "Account";
  const connected = status === "authenticated" && !profileLoading;

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <PageContainer className="flex h-14 items-center gap-4">
        <div className="min-w-0 flex-1">
          <h1 className="truncate text-sm font-semibold tracking-tight text-foreground">Stats On Spotify</h1>
          <p className="truncate text-xs text-muted-foreground">Personal listening analytics from your Spotify account</p>
        </div>
        <div className="flex shrink-0 items-center gap-3">
          <div
            className={cn(
              HEADER_CONNECTION_CLASS,
              "text-xs text-muted-foreground",
              connected && "text-foreground/80",
            )}
            title="Spotify connection"
          >
            <Circle className={cn("size-2 fill-current", connected ? "text-emerald-500" : "text-muted-foreground")} />
            <span>{connected ? "Connected to Spotify" : "Connecting…"}</span>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                type="button"
                className={cn(HEADER_ACCOUNT_BUTTON_CLASS, "text-left transition-colors hover:bg-muted/50")}
              >
                <Avatar className="size-7">
                  <AvatarImage src={session?.user?.image ?? profile?.images[0]?.url ?? undefined} alt={displayName} />
                  <AvatarFallback className="text-xs">{displayName.slice(0, 1).toUpperCase()}</AvatarFallback>
                </Avatar>
                <span className={cn(HEADER_ACCOUNT_NAME_CLASS, "truncate text-xs font-medium")}>{displayName}</span>
                <ChevronDown className="size-3.5 text-muted-foreground" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel className="font-normal">
                <div className="flex flex-col gap-0.5">
                  <span className="text-sm font-medium">{displayName}</span>
                  {profile?.email ? <span className="text-xs text-muted-foreground">{profile.email}</span> : null}
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              {profile ? (
                <DropdownMenuItem disabled className="text-xs text-muted-foreground">
                  {profile.followers.total.toLocaleString()} Spotify followers
                </DropdownMenuItem>
              ) : null}
              {profile?.external_urls.spotify ? (
                <DropdownMenuItem asChild>
                  <a href={profile.external_urls.spotify} target="_blank" rel="noreferrer">Open Spotify profile</a>
                </DropdownMenuItem>
              ) : null}
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => signOut({ callbackUrl: "/login" })}>Log out</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </PageContainer>
    </header>
  );
}
