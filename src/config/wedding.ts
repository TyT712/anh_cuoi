export interface FamilyInfo {
  readonly sideLabel: string;
  readonly father: string;
  readonly mother: string;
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
  };
  readonly event: {
    readonly summaryDate: string;
    readonly receptionLabel: string;
    readonly receptionTime: string;
    readonly ceremonyLabel: string;
    readonly ceremonyTime: string;
    readonly dayOfWeek: string;
    readonly dayNumber: string;
    readonly monthLabel: string;
    readonly year: string;
    readonly lunarDate: string;
  };
  readonly venue: {
    readonly sectionEyebrow: string;
    readonly name: string;
    readonly hall: string;
    readonly address: string;
    readonly mapLabel: string;
    readonly mapUrl: string;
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
 * Dữ liệu mẫu (PLACEHOLDER) phục vụ kiểm thử giao diện và dấu tiếng Việt.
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
    eyebrow: 'Thiệp Mời Lễ Thành Hôn',
    envelopeGreeting: 'Trân trọng kính mời',
    envelopeHint: 'Chạm dấu sáp để mở thiệp',
    cardGreeting: 'Trân trọng kính mời',
    body: 'Đến dự buổi tiệc chung vui lễ thành hôn cùng gia đình chúng tôi',
    closingNote:
      'Sự hiện diện của Quý khách là niềm vinh hạnh cho gia đình chúng tôi.',
    flipToDetailsLabel: 'Xem thời gian & địa điểm',
    flipToInvitationLabel: 'Quay lại mặt lời mời',
  },
  event: {
    summaryDate: 'Chủ Nhật · 18.10.2026',
    receptionLabel: 'Đón khách',
    receptionTime: '17:30',
    ceremonyLabel: 'Khai tiệc',
    ceremonyTime: '18:30',
    dayOfWeek: 'Chủ Nhật',
    dayNumber: '18',
    monthLabel: 'Tháng 10',
    year: '2026',
    lunarDate: '(Nhằm ngày 08 tháng 09 năm Bính Ngọ)',
  },
  venue: {
    sectionEyebrow: 'Thời Gian & Địa Điểm',
    name: 'Trung Tâm Hội Nghị Gem Center',
    hall: 'Sảnh Pollux — Tầng 3',
    address:
      'Số 08 Đường Nguyễn Bỉnh Khiêm, Phường Đa Kao, Quận 1, TP. Hồ Chí Minh',
    mapLabel: 'Mở bản đồ chỉ đường',
    mapUrl:
      'https://maps.google.com/?q=Gem+Center+08+Nguyen+Binh+Khiem+Quan+1+TP+HCM',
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
