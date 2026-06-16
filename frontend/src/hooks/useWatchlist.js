/**
 * @module hooks/useWatchlist
 * @description CVE watchlist hook with localStorage persistence. Allows users to save, remove, and check CVE IDs in their personal watchlist.
 */
import { useState, useEffect, useCallback } from 'react';

const WATCHLIST_KEY = 'nvd_watchlist';

export // Manage watchlist state with automatic localStorage sync
const useWatchlist = () => {
  const [watchlist, setWatchlist] = useState(() => {
    try {
      const stored = localStorage.getItem(WATCHLIST_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch (e) {
      console.error('Failed to load watchlist from localStorage', e);
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(WATCHLIST_KEY, JSON.stringify(watchlist));
    } catch (e) {
      console.error('Failed to save watchlist to localStorage', e);
    }
  }, [watchlist]);

  const addToWatchlist = useCallback((cveId) => {
    setWatchlist((prev) => {
      if (prev.includes(cveId)) return prev;
      return [...prev, cveId];
    });
  }, []);

  const removeFromWatchlist = useCallback((cveId) => {
    setWatchlist((prev) => prev.filter((id) => id !== cveId));
  }, []);

  const isWatched = useCallback(
    (cveId) => {
      return watchlist.includes(cveId);
    },
    [watchlist]
  );

  const toggleWatch = useCallback(
    (cveId) => {
      setWatchlist((prev) => {
        if (prev.includes(cveId)) {
          return prev.filter((id) => id !== cveId);
        } else {
          return [...prev, cveId];
        }
      });
    },
    []
  );

  const clearWatchlist = useCallback(() => {
    setWatchlist([]);
  }, []);

  return {
    watchlist,
    addToWatchlist,
    removeFromWatchlist,
    isWatched,
    toggleWatch,
    clearWatchlist,
  };
};
