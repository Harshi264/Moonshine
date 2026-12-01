"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { errorMessage } from "@/lib/api/errors";

interface QueryState<T> {
  requestKey: string | null;
  data: T | undefined;
  error: string | null;
}

export interface QueryResult<T> {
  data: T | undefined;
  error: string | null;
  loading: boolean;
  reload: () => void;
  setData: (update: (current: T | undefined) => T | undefined) => void;
}

export function useQuery<T>(key: string | null, load: () => Promise<T>): QueryResult<T> {
  const [state, setState] = useState<QueryState<T>>({ requestKey: null, data: undefined, error: null });
  const [version, setVersion] = useState(0);
  const loadRef = useRef(load);

  useEffect(() => {
    loadRef.current = load;
  });

  const requestKey = key === null ? null : `${key}#${version}`;

  useEffect(() => {
    if (requestKey === null) return;
    let active = true;
    loadRef.current().then(
      (data) => active && setState({ requestKey, data, error: null }),
      (error: unknown) => active && setState((prev) => ({ requestKey, data: prev.data, error: errorMessage(error) })),
    );
    return () => {
      active = false;
    };
  }, [requestKey]);

  const reload = useCallback(() => setVersion((v) => v + 1), []);
  const setData = useCallback(
    (update: (current: T | undefined) => T | undefined) => setState((prev) => ({ ...prev, data: update(prev.data) })),
    [],
  );

  return {
    data: state.data,
    error: state.requestKey === requestKey ? state.error : null,
    loading: requestKey !== null && state.requestKey !== requestKey,
    reload,
    setData,
  };
}
