import type { WebhookEvent } from "@clerk/nextjs/server";

import { headers } from "next/headers";
import { Webhook } from "svix";
import { NextResponse } from "next/server";

import { db } from "@/db/db";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";
import { normalizeUrl } from "@/lib/normalizeUrl";
import { env } from "@/data/env/server";

const webhookSecret = env.CLERK_WEBHOOK_SECRET;

export async function POST(req: Request) {
  const payload = await req.text();
  const headerList = await headers();

  const svixId = headerList.get("svix-id");
  const svixTimestamp = headerList.get("svix-timestamp");
  const svixSignature = headerList.get("svix-signature");

  if (!svixId || !svixTimestamp || !svixSignature) {
    return new NextResponse("Missing Svix Headers: ", { status: 400 });
  }

  let event: WebhookEvent;

  try {
    const webhook = new Webhook(webhookSecret);

    event = webhook.verify(payload, {
      "svix-id": svixId,
      "svix-timestamp": svixTimestamp,
      "svix-signature": svixSignature,
    }) as WebhookEvent;
  } catch (err) {
    console.error("WebHook Verification Failed: ", err);
    return new NextResponse("Invalid Signature: ", { status: 400 });
  }

  const { type, data } = event;

  try {
    switch (type) {
      case "user.created": {
        await db
          .insert(users)
          .values({
            clerkUserId: data.id,
            username:
              data.username ??
              data.email_addresses?.[0]?.email_address ??
              `user_${data.id.slice(0, 8)}`,
            displayName: data.first_name
              ? `${data.first_name} ${data.last_name ?? ""}`.trim()
              : null,
            avatarUrl: normalizeUrl(data.image_url),
            createdAt: new Date(),
            updatedAt: new Date(),
          })
          .onConflictDoNothing();

        break;
      }

      case "user.updated": {
        await db
          .update(users)
          .set({
            username:
              data.username ??
              data.email_addresses?.[0]?.email_address ??
              undefined,
            displayName: data.first_name
              ? `${data.first_name} ${data.last_name ?? ""}`.trim()
              : null,
            avatarUrl: normalizeUrl(data.image_url),
            updatedAt: new Date(),
          })
          .where(eq(users.clerkUserId, data.id));

        break;
      }

      case "session.created": {
        await db
          .update(users)
          .set({
            lastLoggedInAt: new Date(),
            updatedAt: new Date(),
          })
          .where(eq(users.clerkUserId, data.user_id));

        break;
      }

      default:
        break;
    }

    return NextResponse.json({ received: true });
  } catch (err) {
    console.error("WebHook Processing Error: ", err);
    return new NextResponse("WebHook Handler Failed: ", { status: 500 });
  }
}
