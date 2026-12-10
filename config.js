// ===== 여기만 고치면 사이트 전체가 바뀝니다 =====
window.SITE_CONFIG = {
  brand: '헤이머니',                     // 사이트 이름
  handle: '@hey_amoney',                // 인스타 계정
  tagline: 'AI 마스터한 현직 마케팅 팀장의 돈 버는 이야기',
  email: '',                             // 공개할 문의 메일 (비우면 문의 폼만 노출)
  instagram: 'https://www.instagram.com/hey_amoney/',
  youtube: '',                           // 없으면 빈칸

  // Google Apps Script 웹앱 주소 (apps-script/Code.gs 배포 후 붙여넣기). 비워 두면 '데모 모드'(이 브라우저에만 저장)
  apiUrl: 'https://script.google.com/macros/s/AKfycbxNePSrRiF5Roa8qx1b1WCFe_DfCq7P3EuYQd0yjx7HdmtMJQepx3DbdG3_NNjNOR-s/exec',

  // ----- 미디어킷 기본 숫자 -----
  // 관리자 > '릴스 성과'에 릴스를 기록하면 최근 10개 중앙값이 자동으로 이 값을 덮어씁니다.
  stats: {
    asOf: '2026-12-10',
    igFollowers: 2,
    ytSubscribers: 0,
    avgReelViews: 0,        // 최근 릴스 조회수 중앙값 (견적 기준, 보수적으로)
    avgReelEngagement: 0,   // 최근 릴스 좋아요+댓글 중앙값
    avgCardViews: 0,        // 카드뉴스 평균 조회
    monthlyViews: 0,
    commentRate: 0,         // %
    emailSubscribers: 0,    // 0이면 실제 구독자 수 자동 사용
    audience: { age: '25–44세 직장인 중심', gender: '', country: '대한민국' }
  },

  // ----- 단가 공식 (시장 기준: 릴스 조회 1,000회당 2만 원 / 피드 팔로워 1,000명당 1만 원) -----
  pricing: {
    reelPerThousandViews: 20000,
    feedPerThousandFollowers: 10000,
    storyRatio: 0.4,          // 스토리 = 피드 단가의 40%
    shortsPerThousandViews: 15000,
    adRights30d: 0.25,        // 광고 활용 30일 = 기본가의 25% 추가
    minimum: 300000,          // 최소 집행가
    vatIncluded: true
  },

  brands: []                  // 함께한 브랜드 이름 목록 (예: ['CapCut','Manus'])
};
