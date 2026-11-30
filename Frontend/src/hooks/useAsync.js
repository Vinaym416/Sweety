import { useCallback, useEffect, useRef, useState } from 'react';
// Runs an async loader whenever deps change; exposes loading / error / reload.
export function useAsync(loader, deps) {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const callId = useRef(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
    const run = useCallback(loader, deps);
    const reload = useCallback(async () => {
        const id = ++callId.current;
        setLoading(true);
        setError(null);
        try {
            const result = await run();
            if (id === callId.current)
                setData(result);
        }
        catch (e) {
            if (id === callId.current)
                setError(e?.message || 'Something went wrong.');
        }
        finally {
            if (id === callId.current)
                setLoading(false);
        }
    }, [run]);
    useEffect(() => {
        reload();
    }, [reload]);
    return { data, loading, error, reload };
}
