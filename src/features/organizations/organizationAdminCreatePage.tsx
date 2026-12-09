
"use client";

import { useEffect, useState } from "react";
import { getOrganizationDetail } from "./api/organization.api";
import OrganizationAdminForm from "./components/organizationAdminForm";

export default function OrganizationAdminCreatePage({
  organizationId,
}: {
  organizationId: number;
}) {
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    const timer = setTimeout(() => {
      getOrganizationDetail(organizationId, controller.signal)
        .then((response) => {
          if (!controller.signal.aborted) {
            setName(response.organization.name);
          }
        })
        .catch((err) => {
          if (!controller.signal.aborted) {
            setError(
              err instanceof Error
                ? err.message
                : "دریافت سازمان ناموفق بود.",
            );
          }
        })
        .finally(() => {
          if (!controller.signal.aborted) setLoading(false);
        });
    }, 0);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [organizationId]);

  if (loading) {
    return (
      <div className="rounded-xl border border-border bg-surface p-10 text-center text-xs text-muted">
        در حال دریافت اطلاعات سازمان...
      </div>
    );
  }

  if (error || !name) {
    return (
      <div className="rounded-xl border border-border bg-surface p-8 text-center">
        <p className="text-xs text-red-500">
          {error || "سازمان موردنظر پیدا نشد."}
        </p>
      </div>
    );
  }

  return (
    <OrganizationAdminForm
      organizationId={organizationId}
      organizationName={name}
    />
  );
}
