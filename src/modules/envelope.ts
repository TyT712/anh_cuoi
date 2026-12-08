export type EnvelopeStage = 'closed' | 'opening' | 'opened';
export type CardFace = 'front' | 'back';

export function canOpenEnvelope(stage: EnvelopeStage): boolean {
  return stage === 'closed';
}

export function nextStageAfterOpen(stage: EnvelopeStage): EnvelopeStage {
  return stage === 'closed' ? 'opening' : stage;
}

export function toggleCardFace(face: CardFace): CardFace {
  return face === 'front' ? 'back' : 'front';
}

export interface EnvelopeControllerOptions {
  stageEl: HTMLElement;
  envelopeStageEl: HTMLElement;
  cardStageEl: HTMLElement;
  sealButton: HTMLButtonElement;
  cardRotatorEl: HTMLElement;
  cardFrontEl: HTMLElement;
  cardBackEl: HTMLElement;
  toDetailsButton: HTMLButtonElement;
  toInvitationButton: HTMLButtonElement;
  onOpenGesture?: () => void;
  openingDurationMs?: number;
}

export interface EnvelopeController {
  getStage: () => EnvelopeStage;
  getFace: () => CardFace;
  destroy: () => void;
}

const DEFAULT_OPENING_DURATION_MS = 1050;

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

export function initEnvelopeExperience(
  options: EnvelopeControllerOptions,
): EnvelopeController {
  const {
    stageEl,
    envelopeStageEl,
    cardStageEl,
    sealButton,
    cardRotatorEl,
    cardFrontEl,
    cardBackEl,
    toDetailsButton,
    toInvitationButton,
    onOpenGesture,
    openingDurationMs = DEFAULT_OPENING_DURATION_MS,
  } = options;

  let stage: EnvelopeStage = 'closed';
  let face: CardFace = 'front';
  let openTimerId: number | null = null;

  const syncFaceAccessibility = (): void => {
    const isFront = face === 'front';
    cardRotatorEl.dataset.face = face;
    cardFrontEl.inert = !isFront;
    cardFrontEl.setAttribute('aria-hidden', String(!isFront));
    cardBackEl.inert = isFront;
    cardBackEl.setAttribute('aria-hidden', String(isFront));
  };

  const syncStageAccessibility = (): void => {
    stageEl.dataset.stage = stage;
    const isOpened = stage === 'opened';

    envelopeStageEl.inert = isOpened;
    envelopeStageEl.setAttribute('aria-hidden', String(isOpened));
    cardStageEl.inert = !isOpened;
    cardStageEl.setAttribute('aria-hidden', String(!isOpened));

    if (isOpened) {
      syncFaceAccessibility();
    }
  };

  const finishOpening = (): void => {
    openTimerId = null;
    stage = 'opened';
    syncStageAccessibility();
    cardFrontEl.focus({ preventScroll: true });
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

  const handleFlip = (): void => {
    if (stage !== 'opened') {
      return;
    }

    face = toggleCardFace(face);
    syncFaceAccessibility();

    const nextTarget =
      face === 'back' ? toInvitationButton : toDetailsButton;
    nextTarget.focus({ preventScroll: true });
  };

  // Initialize deterministic DOM states
  syncStageAccessibility();
  syncFaceAccessibility();

  sealButton.addEventListener('click', handleOpen);
  toDetailsButton.addEventListener('click', handleFlip);
  toInvitationButton.addEventListener('click', handleFlip);

  return {
    getStage: () => stage,
    getFace: () => face,
    destroy: () => {
      if (openTimerId !== null) {
        window.clearTimeout(openTimerId);
      }
      sealButton.removeEventListener('click', handleOpen);
      toDetailsButton.removeEventListener('click', handleFlip);
      toInvitationButton.removeEventListener('click', handleFlip);
    },
  };
}
