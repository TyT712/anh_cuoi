import type { CeremonyKey } from '../config/wedding';

export type EnvelopeStage = 'closed' | 'opening' | 'opened';
export type CardFace = 'front' | 'back';
export type SheetPosition = 'prev' | 'active' | 'next' | 'behind';

export function canOpenEnvelope(stage: EnvelopeStage): boolean {
  return stage === 'closed';
}

export function nextStageAfterOpen(stage: EnvelopeStage): EnvelopeStage {
  return stage === 'closed' ? 'opening' : stage;
}

export function toggleCardFace(face: CardFace): CardFace {
  return face === 'front' ? 'back' : 'front';
}

export function clampSheetIndex(index: number, total: number): number {
  if (total <= 0) {
    return 0;
  }
  return Math.min(total - 1, Math.max(0, Math.floor(index)));
}

export function nextSheetIndex(current: number, total: number): number {
  return clampSheetIndex(current + 1, total);
}

export function prevSheetIndex(current: number, total: number): number {
  return clampSheetIndex(current - 1, total);
}

export function getSheetPosition(
  sheetIndex: number,
  activeIndex: number,
): SheetPosition {
  const delta = sheetIndex - activeIndex;
  if (delta === 0) {
    return 'active';
  }
  if (delta < 0) {
    return 'prev';
  }
  if (delta === 1) {
    return 'next';
  }
  return 'behind';
}

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

export interface EnvelopeStageOptions {
  stageEl: HTMLElement;
  envelopeStageEl: HTMLElement;
  cardStageEl: HTMLElement;
  sealButton: HTMLButtonElement;
  onOpenGesture?: () => void;
  onOpened?: () => void;
  openingDurationMs?: number;
}

export interface EnvelopeStageController {
  getStage: () => EnvelopeStage;
  destroy: () => void;
}

const DEFAULT_OPENING_DURATION_MS = 1050;

export function initEnvelopeStage(
  options: EnvelopeStageOptions,
): EnvelopeStageController {
  const {
    stageEl,
    envelopeStageEl,
    cardStageEl,
    sealButton,
    onOpenGesture,
    onOpened,
    openingDurationMs = DEFAULT_OPENING_DURATION_MS,
  } = options;

  let stage: EnvelopeStage = 'closed';
  let openTimerId: number | null = null;

  const syncStageAccessibility = (): void => {
    stageEl.dataset.stage = stage;
    const isOpened = stage === 'opened';

    envelopeStageEl.inert = isOpened;
    envelopeStageEl.setAttribute('aria-hidden', String(isOpened));
    cardStageEl.inert = !isOpened;
    cardStageEl.setAttribute('aria-hidden', String(!isOpened));
  };

  const finishOpening = (): void => {
    openTimerId = null;
    stage = 'opened';
    syncStageAccessibility();
    onOpened?.();
  };

  const handleOpen = (): void => {
    if (!canOpenEnvelope(stage)) {
      return;
    }

    // Trigger audio synchronously inside user gesture for iOS Safari / Zalo WebView
    onOpenGesture?.();

    if (prefersReducedMotion()) {
      finishOpening();
      return;
    }

    stage = nextStageAfterOpen(stage);
    syncStageAccessibility();
    openTimerId = window.setTimeout(finishOpening, openingDurationMs);
  };

  syncStageAccessibility();
  sealButton.addEventListener('click', handleOpen);

  return {
    getStage: () => stage,
    destroy: () => {
      if (openTimerId !== null) {
        window.clearTimeout(openTimerId);
      }
      sealButton.removeEventListener('click', handleOpen);
    },
  };
}

export interface FlipCardOptions {
  cardRotatorEl: HTMLElement;
  cardFrontEl: HTMLElement;
  cardBackEl: HTMLElement;
  toDetailsButton: HTMLButtonElement;
  toInvitationButton: HTMLButtonElement;
  isOpened: () => boolean;
}

export interface FlipCardController {
  getFace: () => CardFace;
  focusActiveFace: () => void;
  destroy: () => void;
}

export function initFlipCard(options: FlipCardOptions): FlipCardController {
  const {
    cardRotatorEl,
    cardFrontEl,
    cardBackEl,
    toDetailsButton,
    toInvitationButton,
    isOpened,
  } = options;

  let face: CardFace = 'front';

  const syncFaceAccessibility = (): void => {
    const isFront = face === 'front';
    cardRotatorEl.dataset.face = face;
    cardFrontEl.inert = !isFront;
    cardFrontEl.setAttribute('aria-hidden', String(!isFront));
    cardBackEl.inert = isFront;
    cardBackEl.setAttribute('aria-hidden', String(isFront));
  };

  const handleFlip = (): void => {
    if (!isOpened()) {
      return;
    }

    face = toggleCardFace(face);
    syncFaceAccessibility();

    const nextTarget = face === 'back' ? toInvitationButton : toDetailsButton;
    nextTarget.focus({ preventScroll: true });
  };

  syncFaceAccessibility();
  toDetailsButton.addEventListener('click', handleFlip);
  toInvitationButton.addEventListener('click', handleFlip);

  return {
    getFace: () => face,
    focusActiveFace: () => {
      syncFaceAccessibility();
      const activeEl = face === 'front' ? cardFrontEl : cardBackEl;
      activeEl.focus({ preventScroll: true });
    },
    destroy: () => {
      toDetailsButton.removeEventListener('click', handleFlip);
      toInvitationButton.removeEventListener('click', handleFlip);
    },
  };
}

export interface CeremonyTabsOptions {
  tablistEl: HTMLElement;
  tabs: ReadonlyArray<{
    key: CeremonyKey;
    tabEl: HTMLButtonElement;
    panelEl: HTMLElement;
  }>;
  initialKey: CeremonyKey;
}

export interface CeremonyTabsController {
  select: (key: CeremonyKey, moveFocus?: boolean) => void;
  getSelected: () => CeremonyKey;
  destroy: () => void;
}

export function initCeremonyTabs(
  options: CeremonyTabsOptions,
): CeremonyTabsController {
  const { tablistEl, tabs, initialKey } = options;
  let selected: CeremonyKey = initialKey;

  const select = (key: CeremonyKey, moveFocus = false): void => {
    selected = key;
    for (const item of tabs) {
      const isActive = item.key === selected;
      item.tabEl.setAttribute('aria-selected', String(isActive));
      item.tabEl.tabIndex = isActive ? 0 : -1;
      item.panelEl.hidden = !isActive;
      if (isActive && moveFocus) {
        item.tabEl.focus({ preventScroll: true });
      }
    }
  };

  const clickHandlers = tabs.map((item) => {
    const handler = (): void => select(item.key, false);
    item.tabEl.addEventListener('click', handler);
    return { el: item.tabEl, handler };
  });

  const handleKeyDown = (event: KeyboardEvent): void => {
    const currentIndex = tabs.findIndex((item) => item.key === selected);
    if (currentIndex < 0) {
      return;
    }

    let nextIndex: number | null = null;
    if (event.key === 'ArrowRight') {
      nextIndex = (currentIndex + 1) % tabs.length;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = tabs.length - 1;
    }

    if (nextIndex === null) {
      return;
    }

    const target = tabs[nextIndex];
    if (!target) {
      return;
    }

    event.preventDefault();
    select(target.key, true);
  };

  tablistEl.addEventListener('keydown', handleKeyDown);
  select(initialKey, false);

  return {
    select,
    getSelected: () => selected,
    destroy: () => {
      tablistEl.removeEventListener('keydown', handleKeyDown);
      for (const { el, handler } of clickHandlers) {
        el.removeEventListener('click', handler);
      }
    },
  };
}

export interface StackCardOptions {
  stackEl: HTMLElement;
  sheets: ReadonlyArray<HTMLElement>;
  stepButtons: ReadonlyArray<HTMLButtonElement>;
  prevButton: HTMLButtonElement;
  nextButton: HTMLButtonElement;
  counterEl: HTMLElement;
  isOpened: () => boolean;
}

export interface StackCardController {
  goTo: (index: number, focusActive?: boolean) => void;
  getIndex: () => number;
  destroy: () => void;
}

const SWIPE_THRESHOLD_PX = 48;

export function initStackCard(options: StackCardOptions): StackCardController {
  const {
    stackEl,
    sheets,
    stepButtons,
    prevButton,
    nextButton,
    counterEl,
    isOpened,
  } = options;

  let activeIndex = 0;
  let pointerStartX: number | null = null;
  let pointerStartY: number | null = null;

  const sync = (focusActive = false): void => {
    const total = sheets.length;
    activeIndex = clampSheetIndex(activeIndex, total);

    sheets.forEach((sheet, idx) => {
      const pos = getSheetPosition(idx, activeIndex);
      sheet.dataset.position = pos;
      const isActive = pos === 'active';
      sheet.inert = !isActive;
      sheet.setAttribute('aria-hidden', String(!isActive));
    });

    stepButtons.forEach((btn, idx) => {
      const isCurrent = idx === activeIndex;
      btn.setAttribute('aria-current', isCurrent ? 'step' : 'false');
    });

    prevButton.disabled = activeIndex === 0;
    nextButton.disabled = activeIndex >= total - 1;
    counterEl.textContent = `${activeIndex + 1} / ${total}`;

    if (focusActive) {
      const activeSheet = sheets[activeIndex];
      activeSheet?.focus({ preventScroll: true });
    }
  };

  const goTo = (index: number, focusActive = false): void => {
    if (!isOpened()) {
      return;
    }
    const clamped = clampSheetIndex(index, sheets.length);
    if (clamped === activeIndex) {
      return;
    }
    activeIndex = clamped;
    sync(focusActive);
  };

  const handlePrev = (): void => goTo(prevSheetIndex(activeIndex, sheets.length));
  const handleNext = (): void => goTo(nextSheetIndex(activeIndex, sheets.length));

  const stepHandlers = stepButtons.map((btn, idx) => {
    const handler = (): void => goTo(idx);
    btn.addEventListener('click', handler);
    return { btn, handler };
  });

  const handlePointerDown = (event: PointerEvent): void => {
    if (!isOpened() || event.button !== 0) {
      return;
    }
    pointerStartX = event.clientX;
    pointerStartY = event.clientY;
  };

  const handlePointerUp = (event: PointerEvent): void => {
    if (pointerStartX === null || pointerStartY === null) {
      return;
    }
    const dx = event.clientX - pointerStartX;
    const dy = event.clientY - pointerStartY;
    pointerStartX = null;
    pointerStartY = null;

    if (Math.abs(dx) < SWIPE_THRESHOLD_PX || Math.abs(dx) <= Math.abs(dy)) {
      return;
    }

    if (dx < 0) {
      handleNext();
    } else {
      handlePrev();
    }
  };

  const handlePointerCancel = (): void => {
    pointerStartX = null;
    pointerStartY = null;
  };

  sync(false);

  prevButton.addEventListener('click', handlePrev);
  nextButton.addEventListener('click', handleNext);
  stackEl.addEventListener('pointerdown', handlePointerDown);
  stackEl.addEventListener('pointerup', handlePointerUp);
  stackEl.addEventListener('pointercancel', handlePointerCancel);

  return {
    goTo,
    getIndex: () => activeIndex,
    destroy: () => {
      prevButton.removeEventListener('click', handlePrev);
      nextButton.removeEventListener('click', handleNext);
      stackEl.removeEventListener('pointerdown', handlePointerDown);
      stackEl.removeEventListener('pointerup', handlePointerUp);
      stackEl.removeEventListener('pointercancel', handlePointerCancel);
      for (const { btn, handler } of stepHandlers) {
        btn.removeEventListener('click', handler);
      }
    },
  };
}
