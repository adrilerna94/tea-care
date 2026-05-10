import type { NextRequest } from 'next/server'
import type { ActivityLog, ActivityStatus } from '@/types/api'
import { err, ok, okList, paginate } from '@/lib/api-helpers'
import { activityLogs, carerActivitiesView, userActivities } from '../../data'

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/
const VALID_STATUSES: ActivityStatus[] = ['completed', 'with_help', 'not_completed']

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ userActivityId: string }> },
) {
  const { userActivityId } = await params
  const exists = userActivities.some((ua) => ua.userActivityId === userActivityId)
  if (!exists) {
    return err('User activity not found', 404)
  }

  const filtered = activityLogs.filter((log) => log.userActivityId === userActivityId)
  const { searchParams } = new URL(request.url)
  return okList(paginate(filtered, searchParams.get('page'), searchParams.get('limit')))
}

type CreateLogBody = {
  logDate?: unknown
  statusId?: unknown
  notes?: unknown
}

function isValidStatus(value: unknown): value is ActivityStatus {
  return typeof value === 'string' && VALID_STATUSES.includes(value as ActivityStatus)
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ userActivityId: string }> },
) {
  const { userActivityId } = await params
  const userActivity = userActivities.find((ua) => ua.userActivityId === userActivityId)
  if (!userActivity) {
    return err('User activity not found', 404)
  }

  let body: CreateLogBody
  try {
    body = (await request.json()) as CreateLogBody
  } catch {
    return err('Invalid JSON body', 400)
  }

  if (typeof body.logDate !== 'string' || !DATE_PATTERN.test(body.logDate)) {
    return err('logDate must be in YYYY-MM-DD format', 400)
  }

  if (!isValidStatus(body.statusId)) {
    return err('statusId must be one of: completed, with_help, not_completed', 400)
  }

  const notes =
    typeof body.notes === 'string' && body.notes.length > 0 ? body.notes : null

  const created: ActivityLog = {
    activityLogId: crypto.randomUUID(),
    userActivityId,
    logDate: body.logDate,
    statusId: body.statusId,
    notes,
    createdAt: new Date().toISOString(),
  }
  activityLogs.push(created)

  const view = carerActivitiesView.find((row) => row.userActivityId === userActivityId)
  if (view) {
    view.currentStatus = body.statusId
    view.lastLogDate = body.logDate
    view.lastNotes = notes
    if (body.statusId === 'completed') {
      view.completedCount += 1
    } else if (body.statusId === 'with_help') {
      view.withHelpCount += 1
    } else {
      view.notCompletedCount += 1
    }
    view.totalLogs = view.completedCount + view.withHelpCount + view.notCompletedCount
    view.progressPercentage =
      view.totalLogs === 0 ? 0 : Math.round((view.completedCount * 100) / view.totalLogs)
  }

  return ok(created, 201)
}
