"use client";

import { useState } from "react";
import { AvailabilityManager } from "./AvailabilityManager";
import { TimeOffManager } from "./TimeOffManager";

type AvailabilityAdminProps = {
  defaultProviderId?: string;
};

export function AvailabilityAdmin({ defaultProviderId = "" }: AvailabilityAdminProps) {
  const [providerId, setProviderId] = useState(defaultProviderId);

  return (
    <div className="space-y-4">
      <label className="block text-xs font-semibold text-neutral-600">
        Provider ID
        <input
          className="mt-1 w-full rounded-lg border border-neutral-200 px-3 py-2 text-xs"
          value={providerId}
          onChange={(event) => setProviderId(event.target.value)}
          placeholder="Provider UUID"
        />
      </label>
      {providerId ? (
        <div className="grid gap-4">
          <AvailabilityManager providerId={providerId} />
          <TimeOffManager providerId={providerId} />
        </div>
      ) : (
        <p className="text-xs text-neutral-500">Enter a provider ID to manage availability.</p>
      )}
    </div>
  );
}

