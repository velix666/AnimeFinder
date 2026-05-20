import type { ContentTitle as ListContentTitle, UserListItem, UserLists, UserListStatus } from "../types/content";
import { useLocalStorage as useListsLocalStorage } from "./useLocalStorage";

const initialLists: UserLists = { watching: [], planned: [], completed: [] };

export function useUserLists() {
  const [lists, setLists] = useListsLocalStorage<UserLists>("af-user-lists-v2", initialLists);

  function addToList(item: ListContentTitle, status: UserListStatus) {
    const entry: UserListItem = {
      uid: item.uid,
      source: item.source,
      sourceId: item.sourceId,
      status,
      titleSnapshot: item.title,
      posterSnapshot: item.poster,
      typeSnapshot: item.type,
      addedAt: Date.now(),
    };

    setLists((prev) => {
      const cleaned: UserLists = {
        watching: prev.watching.filter((x) => x.uid !== item.uid),
        planned: prev.planned.filter((x) => x.uid !== item.uid),
        completed: prev.completed.filter((x) => x.uid !== item.uid),
      };
      return { ...cleaned, [status]: [entry, ...cleaned[status]] };
    });
  }

  function removeFromList(status: UserListStatus, uid: string) {
    setLists((prev) => ({ ...prev, [status]: prev[status].filter((x) => x.uid !== uid) }));
  }

  function rateItem(status: UserListStatus, uid: string, userRating: number, note: string) {
    setLists((prev) => ({
      ...prev,
      [status]: prev[status].map((x) => (x.uid === uid ? { ...x, userRating, note } : x)),
    }));
  }

  return { lists, addToList, removeFromList, rateItem };
}
