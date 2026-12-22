"use client";

import { useState } from "react";
import {
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
  Switch,
} from "@heroui/react";
import { Button } from "@/components/ui/button";
import { SmallText, MicroText, BaseText } from "@/components/ui/text";
import { SWITCH_PROPS } from "@/config/styles";
import type { CookiePrefs, CookieTexts } from "@/lib/cookieConsent";

type Props = {
  texts: CookieTexts;
  initialPerformance: boolean;
  onCancel: () => void;
  onSave: (prefs: CookiePrefs) => void;
};

// Same fade + zoom-95 entrance as FALQUOR's dialog (200ms)
const MOTION_PROPS = {
  variants: {
    enter: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.2, ease: "easeOut" },
    },
    exit: {
      opacity: 0,
      scale: 0.95,
      transition: { duration: 0.15, ease: "easeIn" },
    },
  },
  initial: { opacity: 0, scale: 0.95 },
} as const;

export default function CookiePreferencesModal({
  texts,
  initialPerformance,
  onCancel,
  onSave,
}: Props) {
  const [performance, setPerformance] = useState(initialPerformance);

  return (
    <Modal
      isOpen
      onOpenChange={(open) => {
        if (!open) onCancel();
      }}
      hideCloseButton
      placement="center"
      backdrop="opaque"
      scrollBehavior="inside"
      motionProps={MOTION_PROPS}
      // the navbar sits at z-[8000]; the modal has to be above it
      classNames={{
        wrapper: "z-[9999]",
        backdrop: "z-[9998] bg-black/50",
        base: "mx-4 max-w-lg gap-4 rounded-2xl border border-[var(--background-2)] bg-[var(--background)] p-6 shadow-lg",
      }}
    >
      <ModalContent>
        <>
          <ModalHeader className="flex flex-col items-start gap-2 p-0 text-start">
            <h2 className="text-base font-semibold text-[var(--foreground-2)]">
              {texts["cookie-pref-title"]}
            </h2>
            <SmallText className="font-normal leading-relaxed text-[var(--foreground-3)]">
              {texts["cookie-pref-subtitle"]}
            </SmallText>
          </ModalHeader>

          <ModalBody className="gap-3 p-0">
            {/* Essential cookies: always active */}
            <div
              className="flex items-start justify-between gap-4 rounded-xl border
                border-[var(--background-2)] bg-[var(--background-2)]/30 p-4"
            >
              <div className="flex flex-col gap-1.5">
                <SmallText className="leading-snug text-[var(--foreground)] font-semibold">
                  {texts["cookie-cat-essential-title"]}
                </SmallText>
                <MicroText className="leading-relaxed text-[var(--foreground-3)]">
                  {texts["cookie-cat-essential-desc"]}
                </MicroText>
              </div>
              <MicroText className="font-medium text-[var(--foreground-2)] shrink-0 rounded-full bg-[var(--yellow)]/15 px-3 py-1">
                {texts["cookie-cat-essential-badge"]}
              </MicroText>
            </div>

            {/* Performance cookies: toggleable */}
            <div
              className="flex items-start justify-between gap-4 rounded-xl border
                border-[var(--background-2)] p-4"
            >
              <div className="flex flex-col gap-1.5">
                <SmallText className="leading-snug text-[var(--foreground)] font-semibold">
                  {texts["cookie-cat-perf-title"]}
                </SmallText>
                <MicroText className="leading-relaxed text-[var(--foreground-3)]">
                  {texts["cookie-cat-perf-desc"]}
                </MicroText>
              </div>
              <Switch
                {...SWITCH_PROPS}
                aria-label={texts["cookie-cat-perf-title"]}
                isSelected={performance}
                onValueChange={setPerformance}
                size="md"
              />
            </div>
          </ModalBody>

          <ModalFooter className="flex flex-col-reverse gap-2 p-0 sm:flex-row sm:justify-end">
            <Button variant="ghost" size="md" onClick={onCancel}>
              <SmallText color="inherit" weight="semibold">
                {texts["cookie-btn-cancel"]}
              </SmallText>
            </Button>
            <Button
              variant="default"
              size="md"
              onClick={() => onSave({ e: 1, p: performance ? 1 : 0 })}
            >
              <SmallText color="inherit" weight="semibold">
                {texts["cookie-btn-save"]}
              </SmallText>
            </Button>
          </ModalFooter>
        </>
      </ModalContent>
    </Modal>
  );
}
