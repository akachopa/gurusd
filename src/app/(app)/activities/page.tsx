import { getSessionUser } from "@/lib/auth/session";
import { activityService } from "@/services/activity-service";
import { ActivityStudio } from "@/features/activities/activity-studio";
import { safeJsonParse } from "@/lib/utils";

export default async function ActivitiesPage({
  searchParams,
}: {
  searchParams: Promise<{ highlight?: string }>;
}) {
  const user = await getSessionUser();
  if (!user) return null;
  const { highlight } = await searchParams;
  const activities = await activityService.list(user);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-3xl font-extrabold text-navy">Games & Aktivitas</h1>
        <p className="text-muted">Cari atau buat aktivitas yang membuat kelas hidup, tanpa selalu bergantung pada layar.</p>
      </div>
      <ActivityStudio />
      <div className="grid gap-3 md:grid-cols-2">
        {activities.map((activity) => {
          const detail = safeJsonParse<{ steps?: string[]; tips?: string[] }>(activity.stepsJson, {});
          return (
            <article
              key={activity.id}
              className={`card p-5 ${highlight === activity.id ? "border-yellow" : ""}`}
            >
              <p className="text-sm font-semibold text-blue">
                {activity.type} · {activity.durationMinutes} menit
              </p>
              <h2 className="mt-1 text-xl font-bold">{activity.title}</h2>
              <p className="mt-2 text-sm text-muted">{activity.description}</p>
              <ol className="mt-3 list-decimal pl-5 text-sm">
                {(detail.steps ?? []).map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </article>
          );
        })}
      </div>
    </div>
  );
}
