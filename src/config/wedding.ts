export type CeremonyKey = 'vuQuy' | 'thanhHon';

export interface FamilyInfo {
  readonly sideLabel: string;
  readonly father: string;
  readonly mother: string;
}

export interface CeremonyInfo {
  readonly key: CeremonyKey;
  readonly slug: 'vu-quy' | 'thanh-hon';
  readonly title: string;
  readonly shortDate: string;
  readonly compactDateLine: string;
  readonly compactScheduleLine: string;
  readonly dayOfWeek: string;
  readonly dayNumber: string;
  readonly monthLabel: string;
  readonly year: string;
  readonly lunarDate: string;
  readonly receptionLabel: string;
  readonly receptionTime: string;
  readonly ceremonyLabel: string;
  readonly ceremonyTime: string;
  readonly venueName: string;
  readonly venueHall: string;
  readonly venueCompactName: string;
  readonly venueAddress: string;
  readonly mapLabel: string;
  readonly compactMapLabel: string;
  readonly mapUrl: string;
}

export interface WeddingConfig {
  readonly pageTitle: string;
  readonly couple: {
    readonly groomName: string;
    readonly groomShortName: string;
    readonly brideName: string;
    readonly brideShortName: string;
    readonly monogram: string;
  };
  readonly families: {
    readonly groom: FamilyInfo;
    readonly bride: FamilyInfo;
  };
  readonly invitation: {
    readonly eyebrow: string;
    readonly envelopeGreeting: string;
    readonly envelopeHint: string;
    readonly cardGreeting: string;
    readonly body: string;
    readonly closingNote: string;
    readonly flipToDetailsLabel: string;
    readonly flipToInvitationLabel: string;
    readonly scheduleEyebrow: string;
    readonly envelopeSummaryDate: string;
    readonly cardSummaryDate: string;
    readonly sheetLabels: {
      readonly invitation: string;
      readonly vuQuy: string;
      readonly thanhHon: string;
    };
  };
  readonly ceremonies: {
    readonly vuQuy: CeremonyInfo;
    readonly thanhHon: CeremonyInfo;
  };
  readonly guest: {
    readonly defaultName: string;
    readonly maxLength: number;
  };
  readonly audio: {
    readonly src: string;
    readonly volume: number;
    readonly loop: boolean;
    readonly ariaLabel: string;
  };
}

/**
 * Dữ liệu mẫu (PLACEHOLDER) cho đám cưới gồm 1 Lễ Vu Quy và 1 Lễ Thành Hôn
 * tổ chức vào thời gian và địa điểm khác nhau.
 * Thay toàn bộ thông tin đám cưới thật của cặp đôi tại đây trước khi triển khai chính thức.
 */
export const weddingConfig: WeddingConfig = {
  pageTitle: 'Thiệp Mời Cưới — Minh Quân & Thảo Linh',
  couple: {
    groomName: 'Nguyễn Minh Quân',
    groomShortName: 'Minh Quân',
    brideName: 'Trần Thảo Linh',
    brideShortName: 'Thảo Linh',
    monogram: 'Q & L',
  },
  families: {
    groom: {
      sideLabel: 'Nhà Trai',
      father: 'Ông Nguyễn Văn Hùng',
      mother: 'Bà Phạm Thị Lan Hương',
    },
    bride: {
      sideLabel: 'Nhà Gái',
      father: 'Ông Trần Đức Mạnh',
      mother: 'Bà Lê Thị Hồng Nhung',
    },
  },
  invitation: {
    eyebrow: 'Thiệp Mời Hôn Lễ',
    envelopeGreeting: 'Trân trọng kính mời',
    envelopeHint: 'Chạm dấu sáp để mở thiệp',
    cardGreeting: 'Trân trọng kính mời',
    body: 'Đến dự buổi tiệc chung vui cùng gia đình chúng tôi nhân ngày trọng đại',
    closingNote:
      'Sự hiện diện của Quý khách là niềm vinh hạnh cho gia đình chúng tôi.',
    flipToDetailsLabel: 'Xem lịch trình 2 buổi lễ',
    flipToInvitationLabel: 'Quay lại mặt lời mời',
    scheduleEyebrow: 'Thời Gian & Địa Điểm',
    envelopeSummaryDate: '17 & 18 · 10 · 2026',
    cardSummaryDate: 'Vu Quy 17.10  ·  Thành Hôn 18.10.2026',
    sheetLabels: {
      invitation: 'Lời mời',
      vuQuy: 'Vu Quy',
      thanhHon: 'Thành Hôn',
    },
  },
  ceremonies: {
    vuQuy: {
      key: 'vuQuy',
      slug: 'vu-quy',
      title: 'Lễ Vu Quy',
      shortDate: '17.10.2026',
      compactDateLine: 'Thứ Bảy · 17.10.2026',
      compactScheduleLine: '10:30 đón khách · 11:30 khai tiệc · (07/09 ÂL)',
      dayOfWeek: 'Thứ Bảy',
      dayNumber: '17',
      monthLabel: 'Tháng 10',
      year: '2026',
      lunarDate: '(Nhằm ngày 07 tháng 09 năm Bính Ngọ)',
      receptionLabel: 'Đón khách',
      receptionTime: '10:30',
      ceremonyLabel: 'Khai tiệc',
      ceremonyTime: '11:30',
      venueName: 'Trung Tâm Tiệc Cưới White Palace',
      venueHall: 'Sảnh Alabaster — Tầng 2',
      venueCompactName: 'White Palace · Sảnh Alabaster',
      venueAddress:
        '194 Hoàng Văn Thụ, Phường 9, Quận Phú Nhuận, TP. Hồ Chí Minh',
      mapLabel: 'Mở bản đồ Lễ Vu Quy',
      compactMapLabel: 'Bản đồ',
      mapUrl:
        'https://maps.google.com/?q=White+Palace+194+Hoang+Van+Thu+Phu+Nhuan+TP+HCM',
    },
    thanhHon: {
      key: 'thanhHon',
      slug: 'thanh-hon',
      title: 'Lễ Thành Hôn',
      shortDate: '18.10.2026',
      compactDateLine: 'Chủ Nhật · 18.10.2026',
      compactScheduleLine: '17:30 đón khách · 18:30 khai tiệc · (08/09 ÂL)',
      dayOfWeek: 'Chủ Nhật',
      dayNumber: '18',
      monthLabel: 'Tháng 10',
      year: '2026',
      lunarDate: '(Nhằm ngày 08 tháng 09 năm Bính Ngọ)',
      receptionLabel: 'Đón khách',
      receptionTime: '17:30',
      ceremonyLabel: 'Khai tiệc',
      ceremonyTime: '18:30',
      venueName: 'Trung Tâm Hội Nghị Gem Center',
      venueHall: 'Sảnh Pollux — Tầng 3',
      venueCompactName: 'Gem Center · Sảnh Pollux',
      venueAddress:
        'Số 08 Đường Nguyễn Bỉnh Khiêm, Phường Đa Kao, Quận 1, TP. Hồ Chí Minh',
      mapLabel: 'Mở bản đồ Lễ Thành Hôn',
      compactMapLabel: 'Bản đồ',
      mapUrl:
        'https://maps.google.com/?q=Gem+Center+08+Nguyen+Binh+Khiem+Quan+1+TP+HCM',
    },
  },
  guest: {
    defaultName: 'Quý khách',
    maxLength: 80,
  },
  audio: {
    src: '/audio/bgm.mp3',
    volume: 0.42,
    loop: true,
    ariaLabel: 'Nhạc nền',
  },
};
