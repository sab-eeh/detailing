import { useCallback, useEffect, useRef, useState } from "react";
import type { ServiceId } from "../content";
import { checkPhotos, EMPTY_QUOTE, type QuoteRequest } from "./request";

const DRAFT_KEY = "radiant-quote";

export interface QuotePhoto {
  id: string;
  file: File;
  url: string;
}

/** Answers survive a reload (this tab only); photos live in memory until the page closes. */
export function useQuote() {
  const [request, setRequest] = useState<QuoteRequest>(EMPTY_QUOTE);
  const [photos, setPhotos] = useState<QuotePhoto[]>([]);
  const [photoProblems, setPhotoProblems] = useState<string[]>([]);
  const restored = useRef(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(DRAFT_KEY) ?? "null");
      if (saved) setRequest((r) => ({ ...r, ...saved }));
    } catch {
      // Private mode or a damaged draft: start fresh.
    }
    restored.current = true;
  }, []);

  useEffect(() => {
    if (!restored.current || request === EMPTY_QUOTE) return;
    try {
      sessionStorage.setItem(DRAFT_KEY, JSON.stringify(request));
    } catch {
      // Storage unavailable: the form still works for this visit.
    }
  }, [request]);

  const update = useCallback(
    (patch: Partial<QuoteRequest>) => setRequest((r) => ({ ...r, ...patch })),
    [],
  );

  const addService = useCallback(
    (id: ServiceId) =>
      setRequest((r) =>
        r.services.includes(id)
          ? r
          : { ...r, services: [...r.services.filter((s) => s !== "unsure"), id] },
      ),
    [],
  );

  const addPhotos = (files: File[]) => {
    const { accepted, problems } = checkPhotos(files, photos.length);
    setPhotoProblems(problems);
    setPhotos([
      ...photos,
      ...accepted.map((file) => ({
        id: crypto.randomUUID(),
        file,
        url: URL.createObjectURL(file),
      })),
    ]);
  };

  const removePhoto = (id: string) => {
    const gone = photos.find((p) => p.id === id);
    if (gone) URL.revokeObjectURL(gone.url);
    setPhotoProblems([]);
    setPhotos(photos.filter((p) => p.id !== id));
  };

  return { request, update, addService, photos, photoProblems, addPhotos, removePhoto };
}
export type Quote = ReturnType<typeof useQuote>;
