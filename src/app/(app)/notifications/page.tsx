import { getSessionUser } from "@/lib/auth/session";
import { notificationService } from "@/services/notification-service";

export default async function NotificationsPage() {
  const user = await getSessionUser();
  if (!user) return null;
  const items = await notificationService.list(user.id);
  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-extrabold text-navy">Notifikasi</h1>
      {items.map((item) => (
        <article key={item.id} className="card p-4">
          <p className="font-bold">{item.title}</p>
          <p className="text-sm text-muted">{item.body}</p>
        </article>
      ))}
    </div>
  );
}
