import { useCallback, useEffect, useRef, useState } from 'react';

interface BookmarkItem {
  id: number;
}

interface UseBookmarkOptions<T extends BookmarkItem> {
  item: T | null | undefined;
  checkSaved: (id: number) => Promise<boolean>;
  saveItem: (item: T) => Promise<unknown>;
}

interface BookmarkState {
  id: number;
  saved: boolean;
}

const useBookmark = <T extends BookmarkItem>({
  item,
  checkSaved,
  saveItem,
}: UseBookmarkOptions<T>) => {
  const [bookmark, setBookmark] = useState<BookmarkState | null>(null);

  const [savingId, setSavingId] = useState<number | null>(null);

  const [error, setError] = useState<Error | null>(null);

  const activeSave = useRef<number | null>(null);
  const requestVersion = useRef(0);

  const itemId = item?.id;

  const isSaved = bookmark?.id === itemId && bookmark?.saved === true;

  const isChecking = itemId !== undefined && bookmark?.id !== itemId;

  const isSaving = itemId !== undefined && savingId === itemId;

  useEffect(() => {
    if (itemId === undefined) return;

    let ignore = false;
    const version = ++requestVersion.current;

    const checkBookmark = async () => {
      try {
        const saved = await checkSaved(itemId);

        if (!ignore && version === requestVersion.current) {
          setBookmark({ id: itemId, saved });
          setError(null);
        }
      } catch (err) {
        if (!ignore && version === requestVersion.current) {
          setError(
            err instanceof Error ? err : new Error('Could not check bookmark'),
          );
        }
      }
    };

    void checkBookmark();

    return () => {
      ignore = true;
      requestVersion.current++;
    };
  }, [itemId, checkSaved]);

  const handleSave = useCallback(async () => {
    if (!item || isSaved || isChecking || activeSave.current !== null) {
      return;
    }

    const id = item.id;
    const version = requestVersion.current;

    activeSave.current = id;
    setSavingId(id);
    setError(null);

    try {
      await saveItem(item);

      if (version === requestVersion.current) {
        setBookmark({ id, saved: true });
      }
    } catch (err) {
      const saveError =
        err instanceof Error ? err : new Error('Could not save item');

      if (version === requestVersion.current) {
        setError(saveError);
      }

      throw saveError;
    } finally {
      activeSave.current = null;
      setSavingId(null);
    }
  }, [item, isSaved, isChecking, saveItem]);

  return {
    isSaved,
    isSaving,
    isChecking,
    error,
    handleSave,
  };
};

export default useBookmark;
