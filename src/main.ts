import './styles/tokens.css';
import './styles/base.css';
import './styles/envelope.css';
import './styles/card.css';

import {
  weddingConfig,
  type CeremonyInfo,
  type CeremonyKey,
} from './config/wedding';
import { createAudioController } from './modules/audio';
import {
  initCeremonyTabs,
  initEnvelopeStage,
  initFlipCard,
  initStackCard,
} from './modules/envelope';
import {
  getGuestNameFromSearch,
  getInitialCeremonyFromSearch,
} from './modules/guest';

type LayoutMode = 'tabs' | 'stack' | 'dual';

function getRequiredElement<T extends HTMLElement>(id: string): T {
  const el = document.getElementById(id);
  if (!el) {
    throw new Error(`Missing required element #${id}`);
  }
  return el as T;
}

function setFieldText(field: string, value: string): void {
  const elements = document.querySelectorAll<HTMLElement>(
    `[data-field="${field}"]`,
  );
  elements.forEach((el) => {
    el.textContent = value;
  });
}

function isSafeHttpsUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

function hydrateCeremony(prefix: CeremonyKey, ceremony: CeremonyInfo): void {
  setFieldText(`${prefix}.title`, ceremony.title);
  setFieldText(`${prefix}.shortDate`, ceremony.shortDate);
  setFieldText(`${prefix}.compactDateLine`, ceremony.compactDateLine);
  setFieldText(`${prefix}.compactScheduleLine`, ceremony.compactScheduleLine);
  setFieldText(`${prefix}.dayOfWeek`, ceremony.dayOfWeek);
  setFieldText(`${prefix}.dayNumber`, ceremony.dayNumber);
  setFieldText(`${prefix}.monthLabel`, ceremony.monthLabel);
  setFieldText(`${prefix}.year`, ceremony.year);
  setFieldText(`${prefix}.lunarDate`, ceremony.lunarDate);
  setFieldText(`${prefix}.receptionLabel`, ceremony.receptionLabel);
  setFieldText(`${prefix}.receptionTime`, ceremony.receptionTime);
  setFieldText(`${prefix}.ceremonyLabel`, ceremony.ceremonyLabel);
  setFieldText(`${prefix}.ceremonyTime`, ceremony.ceremonyTime);
  setFieldText(`${prefix}.venueName`, ceremony.venueName);
  setFieldText(`${prefix}.venueHall`, ceremony.venueHall);
  setFieldText(`${prefix}.venueCompactName`, ceremony.venueCompactName);
  setFieldText(`${prefix}.venueAddress`, ceremony.venueAddress);
  setFieldText(`${prefix}.mapLabel`, ceremony.mapLabel);
  setFieldText(`${prefix}.compactMapLabel`, ceremony.compactMapLabel);

  const mapLinks = document.querySelectorAll<HTMLAnchorElement>(
    `a[data-map-link="${prefix}"]`,
  );
  mapLinks.forEach((link) => {
    if (isSafeHttpsUrl(ceremony.mapUrl)) {
      link.href = ceremony.mapUrl;
      link.setAttribute('aria-label', ceremony.mapLabel);
      link.hidden = false;
    } else {
      link.hidden = true;
    }
  });
}

function hydrateContent(guestName: string, demoLabel?: string): void {
  document.title = demoLabel
    ? `${demoLabel} — ${weddingConfig.pageTitle}`
    : weddingConfig.pageTitle;

  setFieldText('guestName', guestName);
  setFieldText('eyebrow', weddingConfig.invitation.eyebrow);
  setFieldText('envelopeGreeting', weddingConfig.invitation.envelopeGreeting);
  setFieldText('envelopeHint', weddingConfig.invitation.envelopeHint);
  setFieldText('cardGreeting', weddingConfig.invitation.cardGreeting);
  setFieldText('invitationBody', weddingConfig.invitation.body);
  setFieldText('closingNote', weddingConfig.invitation.closingNote);
  setFieldText('flipToDetailsLabel', weddingConfig.invitation.flipToDetailsLabel);
  setFieldText(
    'flipToInvitationLabel',
    weddingConfig.invitation.flipToInvitationLabel,
  );
  setFieldText('scheduleEyebrow', weddingConfig.invitation.scheduleEyebrow);
  setFieldText(
    'envelopeSummaryDate',
    weddingConfig.invitation.envelopeSummaryDate,
  );
  setFieldText('cardSummaryDate', weddingConfig.invitation.cardSummaryDate);

  setFieldText('sheetInvitation', weddingConfig.invitation.sheetLabels.invitation);
  setFieldText('sheetVuQuy', weddingConfig.invitation.sheetLabels.vuQuy);
  setFieldText('sheetThanhHon', weddingConfig.invitation.sheetLabels.thanhHon);

  setFieldText('monogram', weddingConfig.couple.monogram);
  setFieldText('groomShortName', weddingConfig.couple.groomShortName);
  setFieldText('brideShortName', weddingConfig.couple.brideShortName);
  setFieldText(
    'coupleShortLine',
    `${weddingConfig.couple.groomShortName} & ${weddingConfig.couple.brideShortName}`,
  );

  setFieldText('groomSideLabel', weddingConfig.families.groom.sideLabel);
  setFieldText('groomFather', weddingConfig.families.groom.father);
  setFieldText('groomMother', weddingConfig.families.groom.mother);

  setFieldText('brideSideLabel', weddingConfig.families.bride.sideLabel);
  setFieldText('brideFather', weddingConfig.families.bride.father);
  setFieldText('brideMother', weddingConfig.families.bride.mother);

  hydrateCeremony('vuQuy', weddingConfig.ceremonies.vuQuy);
  hydrateCeremony('thanhHon', weddingConfig.ceremonies.thanhHon);
}

function parseLayoutMode(raw: string | undefined): LayoutMode {
  if (raw === 'stack' || raw === 'dual') {
    return raw;
  }
  return 'tabs';
}

function bootstrap(): void {
  const stageEl = getRequiredElement<HTMLElement>('stage');
  const layoutMode = parseLayoutMode(stageEl.dataset.layout);
  const guestName = getGuestNameFromSearch(
    window.location.search,
    weddingConfig.guest.defaultName,
    weddingConfig.guest.maxLength,
  );

  hydrateContent(guestName, stageEl.dataset.demoLabel);

  const audioToggle = getRequiredElement<HTMLButtonElement>('audio-toggle');
  const audioController = createAudioController({
    src: weddingConfig.audio.src,
    volume: weddingConfig.audio.volume,
    loop: weddingConfig.audio.loop,
    ariaLabel: weddingConfig.audio.ariaLabel,
    toggleButton: audioToggle,
  });

  let onOpenedCallback: () => void = () => {};

  const envelopeStage = initEnvelopeStage({
    stageEl,
    envelopeStageEl: getRequiredElement<HTMLElement>('envelope-stage'),
    cardStageEl: getRequiredElement<HTMLElement>('card-stage'),
    sealButton: getRequiredElement<HTMLButtonElement>('wax-seal-btn'),
    onOpenGesture: () => {
      audioController.playFromGesture();
    },
    onOpened: () => {
      onOpenedCallback();
    },
  });

  if (layoutMode === 'stack') {
    const sheets = [
      getRequiredElement<HTMLElement>('sheet-invitation'),
      getRequiredElement<HTMLElement>('sheet-vu-quy'),
      getRequiredElement<HTMLElement>('sheet-thanh-hon'),
    ];
    const stepButtons = [
      getRequiredElement<HTMLButtonElement>('step-invitation-btn'),
      getRequiredElement<HTMLButtonElement>('step-vu-quy-btn'),
      getRequiredElement<HTMLButtonElement>('step-thanh-hon-btn'),
    ];

    initStackCard({
      stackEl: getRequiredElement<HTMLElement>('card-stack'),
      sheets,
      stepButtons,
      prevButton: getRequiredElement<HTMLButtonElement>('stack-prev-btn'),
      nextButton: getRequiredElement<HTMLButtonElement>('stack-next-btn'),
      counterEl: getRequiredElement<HTMLElement>('stack-counter'),
      isOpened: () => envelopeStage.getStage() === 'opened',
    });

    onOpenedCallback = () => {
      sheets[0]?.focus({ preventScroll: true });
    };
    return;
  }

  const flipCard = initFlipCard({
    cardRotatorEl: getRequiredElement<HTMLElement>('card-rotator'),
    cardFrontEl: getRequiredElement<HTMLElement>('card-front'),
    cardBackEl: getRequiredElement<HTMLElement>('card-back'),
    toDetailsButton: getRequiredElement<HTMLButtonElement>('flip-to-details-btn'),
    toInvitationButton: getRequiredElement<HTMLButtonElement>(
      'flip-to-invitation-btn',
    ),
    isOpened: () => envelopeStage.getStage() === 'opened',
  });

  onOpenedCallback = () => {
    flipCard.focusActiveFace();
  };

  if (layoutMode === 'tabs') {
    initCeremonyTabs({
      tablistEl: getRequiredElement<HTMLElement>('ceremony-tablist'),
      tabs: [
        {
          key: 'vuQuy',
          tabEl: getRequiredElement<HTMLButtonElement>('tab-vu-quy'),
          panelEl: getRequiredElement<HTMLElement>('panel-vu-quy'),
        },
        {
          key: 'thanhHon',
          tabEl: getRequiredElement<HTMLButtonElement>('tab-thanh-hon'),
          panelEl: getRequiredElement<HTMLElement>('panel-thanh-hon'),
        },
      ],
      initialKey: getInitialCeremonyFromSearch(window.location.search),
    });
  }
}

bootstrap();
