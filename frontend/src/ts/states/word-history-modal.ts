import { createSignal } from "solid-js";

import { showModal } from "./modals";

const [getWordHistoryResultId, setWordHistoryResultId] = createSignal<string>();

export { getWordHistoryResultId };

export function showWordHistoryModal(resultId: string): void {
  setWordHistoryResultId(resultId);
  showModal("WordHistoryModal");
}
