import './styles/tokens.css';
import './styles/base.css';
import './styles/envelope.css';
import './styles/card.css';

import { weddingConfig } from './config/wedding';
import { createAudioController } from './modules/audio';
import { initEnvelopeExperience } from './modules/envelope';
import { getGuestNameFromSearch } from './modules/guest';

function getRequiredElement<T extends HTMLElement>(id: string): T {
  const el = document.getElementById(id);
  if (!el) {
    throw new Error(`Missing required element #${id}`);
  }
  return el as T;
}

function setFieldText(field: string, value: string): void {
  const elements = document.querySelectorAll<HTMLElement>(`[data-field="${field}"]`);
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

function hydrateContent(guestName: string): void {
  document.title = weddingConfig.pageTitle;

  setFieldText('guestName', guestName);
  setFieldText('eyebrow', weddingConfig.invitation.eyebrow);
  setFieldText('envelopeGreeting', weddingConfig.invitation.envelopeGreeting);
  setFieldText('envelopeHint', weddingConfig.invitation.envelopeHint);
  setFieldText('cardGreeting', weddingConfig.invitation.cardGreeting);
  setFieldText('invitationBody', weddingConfig.invitation.body);
  setFieldText('closingNote', weddingConfig.invitation.closingNote);
  setFieldText('flipToDetailsLabel', weddingConfig.invitation.flipToDetailsLabel);
  setFieldText('flipToInvitationLabel', weddingConfig.invitation.flipToInvitationLabel);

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

  setFieldText('summaryDate', weddingConfig.event.summaryDate);
  setFieldText('venueEyebrow', weddingConfig.venue.sectionEyebrow);
  setFieldText('dayOfWeek', weddingConfig.event.dayOfWeek);
  setFieldText('monthLabel', weddingConfig.event.monthLabel);
  setFieldText('dayNumber', weddingConfig.event.dayNumber);
  setFieldText('year', weddingConfig.event.year);
  setFieldText('lunarDate', weddingConfig.event.lunarDate);

  setFieldText('receptionLabel', weddingConfig.event.receptionLabel);
  setFieldText('receptionTime', weddingConfig.event.receptionTime);
  setFieldText('ceremonyLabel', weddingConfig.event.ceremonyLabel);
  setFieldText('ceremonyTime', weddingConfig.event.ceremonyTime);

  setFieldText('venueName', weddingConfig.venue.name);
  setFieldText('venueHall', weddingConfig.venue.hall);
  setFieldText('venueAddress', weddingConfig.venue.address);
  setFieldText('mapLabel', weddingConfig.venue.mapLabel);

  const mapLink = document.getElementById('venue-map-link') as HTMLAnchorElement | null;
  if (mapLink) {
    if (isSafeHttpsUrl(weddingConfig.venue.mapUrl)) {
      mapLink.href = weddingConfig.venue.mapUrl;
      mapLink.hidden = false;
    } else {
      mapLink.hidden = true;
    }
  }
}

function bootstrap(): void {
  const guestName = getGuestNameFromSearch(
    window.location.search,
    weddingConfig.guest.defaultName,
    weddingConfig.guest.maxLength,
  );

  hydrateContent(guestName);

  const audioToggle = getRequiredElement<HTMLButtonElement>('audio-toggle');
  const audioController = createAudioController({
    src: weddingConfig.audio.src,
    volume: weddingConfig.audio.volume,
    loop: weddingConfig.audio.loop,
    ariaLabel: weddingConfig.audio.ariaLabel,
    toggleButton: audioToggle,
  });

  initEnvelopeExperience({
    stageEl: getRequiredElement<HTMLElement>('stage'),
    envelopeStageEl: getRequiredElement<HTMLElement>('envelope-stage'),
    cardStageEl: getRequiredElement<HTMLElement>('card-stage'),
    sealButton: getRequiredElement<HTMLButtonElement>('wax-seal-btn'),
    cardRotatorEl: getRequiredElement<HTMLElement>('card-rotator'),
    cardFrontEl: getRequiredElement<HTMLElement>('card-front'),
    cardBackEl: getRequiredElement<HTMLElement>('card-back'),
    toDetailsButton: getRequiredElement<HTMLButtonElement>('flip-to-details-btn'),
    toInvitationButton: getRequiredElement<HTMLButtonElement>('flip-to-invitation-btn'),
    onOpenGesture: () => {
      audioController.playFromGesture();
    },
  });
}

bootstrap();
