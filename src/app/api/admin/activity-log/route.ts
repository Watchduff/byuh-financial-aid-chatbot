import { NextRequest } from "next/server"
import { desc } from "drizzle-orm"
import { db } from "@/db/index"
import { adminActivityLog } from "@/db/schema"
import { verifyAdminAuth } from "@/lib/adminAuth"

export const runtime = "nodejs"

// GET /api/admin/activity-log — most recent admin actions
export async function GET() {
  if (!(await verifyAdminAuth())) {
    return Response.json({ error: "Unauthorized" }, { status: 401 })
  }

  const log = await db
    .select()
    .from(adminActivityLog)
    .orderBy(desc(adminActivityLog.createdAt))
    .limit(200)

  return Response.json({ log })
}

// POST /api/admin/activity-log — record an admin action
export async function POST(req: NextRequest) {
  if (!(await verifyAdminAuth())) {
    return Response.json({ error: "Unauthorized" }, { status: 401 })
  }

  const body = await req.json().catch(() => null)
  const { adminName, action, targetType, targetId, detail } = body ?? {}

  if (!adminName || !action || !targetType || !targetId) {
    return Response.json({ error: "Missing required fields" }, { status: 400 })
  }

  await db.insert(adminActivityLog).values({
    id: crypto.randomUUID(),
    adminName,
    action,
    targetType,
    targetId,
    detail: detail ?? null,
  })

  return Response.json({ ok: true })
}
