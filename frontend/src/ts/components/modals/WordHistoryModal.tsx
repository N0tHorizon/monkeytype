import { useQuery } from "@tanstack/solid-query";
import { For, JSXElement, Show } from "solid-js";

import { getSingleResultQueryOptions } from "../../collections/results";
import { getConfig } from "../../config/store";
import { isModalOpen } from "../../states/modals";
import { getWordHistoryResultId } from "../../states/word-history-modal";
import { formatTypingSpeed } from "../../utils/format";
import { AnimatedModal } from "../common/AnimatedModal";
import AsyncContent from "../common/AsyncContent";

export function WordHistoryModal(): JSXElement {
  const query = useQuery(() => ({
    ...getSingleResultQueryOptions(getWordHistoryResultId() ?? ""),
    enabled:
      getWordHistoryResultId() !== undefined && isModalOpen("WordHistoryModal"),
  }));

  return (
    <AnimatedModal
      id="WordHistoryModal"
      title="Word burst history"
      modalClass="max-w-2xl"
    >
      <AsyncContent queries={{ query }}>
        {({ queryData }) => {
          const wordHistory = queryData().wordHistory;

          return (
            <Show
              when={wordHistory !== undefined && wordHistory.length > 0}
              fallback={
                <div class="text-sub">
                  Word history is unavailable for this test.
                </div>
              }
            >
              <div class="grid max-h-[60vh] grid-cols-[1fr_auto] gap-x-6 gap-y-2 overflow-auto text-sm">
                <span class="text-sub">Word</span>
                <span class="text-right text-sub">
                  Burst {getConfig.typingSpeedUnit}
                </span>
                <For each={wordHistory ?? []}>
                  {(entry) => (
                    <>
                      <span class="break-all">{entry.word}</span>
                      <span class="text-right text-sub">
                        {entry.burst === null
                          ? "Infinite"
                          : formatTypingSpeed(entry.burst, {
                              showDecimalPlaces: false,
                            })}{" "}
                        {getConfig.typingSpeedUnit}
                      </span>
                    </>
                  )}
                </For>
              </div>
            </Show>
          );
        }}
      </AsyncContent>
    </AnimatedModal>
  );
}
