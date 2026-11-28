
import { useEffect, useState } from "react";

import { getHealth } from "../../services/api";

type ConnectionStatus = "checking" | "connected" | "disconnected";

function ApiStatus() {
  const [status, setStatus] = useState<ConnectionStatus>("checking");

  useEffect(() => {
    let isMounted = true;

    getHealth()
      .then(() => {
        if (isMounted) {
          setStatus("connected");
        }
      })
      .catch(() => {
        if (isMounted) {
          setStatus("disconnected");
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const statusConfig = {
    checking: {
      label: "Connecting to API",
      color: "bg-yellow-400",
    },
    connected: {
      label: "API connected",
      color: "bg-emerald-400",
    },
    disconnected: {
      label: "API unavailable",
      color: "bg-red-400",
    },
  };

  const currentStatus = statusConfig[status];

  return (
    <div className="flex items-center gap-2 text-xs text-gray-400">
      <span className={`h-2 w-2 rounded-full ${currentStatus.color}`} />
      {currentStatus.label}
    </div>
  );
}

export default ApiStatus;
