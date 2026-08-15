import { getSessionUser } from "@/lib/auth/session";
import { roleLabel } from "@/lib/permissions";
import { Card } from "@/components/ui/card";

export default async function ProfilePage() {
  const user = await getSessionUser();
  if (!user) return null;
  return (
    <div className="mx-auto max-w-xl space-y-4">
      <h1 className="text-3xl font-extrabold text-navy">Profil</h1>
      <Card>
        <p className="text-2xl font-bold">{user.name}</p>
        <p className="text-muted">{user.email}</p>
        <p className="mt-3 text-sm">{roleLabel(user.role)}</p>
        <p className="text-sm text-muted">{user.schoolName}</p>
      </Card>
    </div>
  );
}
