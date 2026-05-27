"use client";

import { AnimatePresence, motion } from "framer-motion";
import { formatDuration } from "@/lib/utils";
import { useStudio, type HistoryItem } from "@/store/studio";
import { VOICE_BY_ID } from "@/lib/voices";
import { HistoryIcon } from "@/components/icons";

export function HistoryPanel() {
  const history = useStudio((s) => s.history);
  const setText = useStudio((s) => s.setText);
  const setVoice = useStudio((s) => s.setVoice);
  const setSpeed = useStudio((s) => s.setSpeed);
  const setPitch = useStudio((s) => s.setPitch);
  const setEmotion = useStudio((s) => s.setEmotion);
  const setFormality = useStudio((s) => s.setFormality);
  const clear = useStudio((s) => s.clearHistory);

  const restore = (item: HistoryItem) => {
    setText(item.text);
    setVoice(item.voiceId);
    setSpeed(item.speed);
    setPitch(item.pitch);
    setEmotion(item.emotion);
    setFormality(item.formality);
  };

  return (
    <div className="flex h-full flex-col">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <HistoryIcon size={16} className="text-ink-300" />
          <h3 className="font-display text-sm font-semibold text-ink-50">Recent</h3>
        </div>
        {history.length > 0 && (
          <button
            type="button"
            onClick={clear}
            className="text-[11px] uppercase tracking-wider text-ink-400 hover:text-ink-100"
          >
            Clear
          </button>
        )}
      </div>

      {history.length === 0 ? (
        <div className="grid flex-1 place-items-center rounded-xl border border-dashed border-white/[0.08] bg-white/[0.015] p-6 text-center">
          <div>
            <div className="mx-auto h-10 w-10 rounded-full bg-white/[0.04]" />
            <p className="mt-3 text-xs text-ink-300">
              Renders you generate will show up here so you can A/B voices fast.
            </p>
          </div>
        </div>
      ) : (
        <ul className="flex flex-1 flex-col gap-2 overflow-y-auto pr-1 mask-fade-y">
          <AnimatePresence initial={false}>
            {history.map((item) => {
              const voice = VOICE_BY_ID[item.voiceId];
              if (!voice) return null;
              return (
                <motion.li
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: 12 }}
                  transition={{ type: "spring", stiffness: 360, damping: 28 }}
                >
                  <button
                    type="button"
                    onClick={() => restore(item)}
                    className="group w-full rounded-xl border border-white/[0.05] bg-white/[0.02] p-3 text-left transition-colors hover:border-white/[0.12] hover:bg-white/[0.05]"
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className="grid h-7 w-7 place-items-center rounded-md text-[11px] font-semibold text-white"
                        style={{ background: `linear-gradient(135deg, ${voice.hue}, #1d2e82)` }}
                      >
                        {voice.romanized[0]}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-xs text-ink-100">{voice.romanized} · {item.emotion}</div>
                        <div className="text-[10px] text-ink-400">
                          {formatDuration(item.duration)} · {new Date(item.createdAt).toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </div>
                      </div>
                    </div>
                    <p className="mt-2 line-clamp-2 text-[12px] text-ink-300 group-hover:text-ink-200">
                      {item.text}
                    </p>
                  </button>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </ul>
      )}
    </div>
  );
}
