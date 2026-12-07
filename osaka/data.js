// 오사카 여행 데이터. 평점은 2026-12-07 구글맵 기준 스냅샷.
// q = 구글맵 검색어 (영문/일본어가 더 잘 찾아짐)

window.PLACES = [
  // 난바·신사이바시·도톤보리
  { id: 'sashisu', area: '난바', cat: '식당', name: '스시 사카바 사시스 난바점', addr: '난바워크 3번가', rating: '4.3 (2,713)', menu: '스시 이자카야', src: 'baranyang_bubu', q: 'Sushi Sakaba Sashisu Namba Walk Osaka' },
  { id: 'sushihiro', area: '난바', cat: '식당', name: '스시히로 난바점', addr: '신사이바시스지 2-3-12', rating: '4.6 (342)', menu: '오징어, 중뱃살', src: 'lazy.eunn', q: 'Sushi Hiro Namba Osaka', note: '신세카이점(5.0)도 있음' },
  { id: 'kio', area: '난바', cat: '식당', name: '규슈라멘 키오', addr: '도톤보리 2-2-17', rating: '4.4 (2,279)', menu: '토마토라멘 신라면 맵기, 치즈 추가 X', src: 'lazy.eunn', q: 'Kyushu Ramen Kio Dotonbori Osaka', note: '새벽 2시까지' },
  { id: 'toranosumika', area: '난바', cat: '식당', name: '토라노스미카', addr: '나니와구 난바나카 2-6-1', rating: '4.5 (343)', menu: '토라노스미카 정식', src: 'lazy.eunn', q: 'Toranosumika Nambanaka Osaka' },
  { id: 'ichimuan', area: '난바', cat: '식당', name: '이치무안멘', addr: '히가시신사이바시 2-3-32', rating: '4.6 (618)', menu: '라멘', src: 'baranyang_bubu', q: 'Ichimuanmen Higashishinsaibashi Osaka' },
  { id: 'kamojin', area: '난바', cat: '식당', name: '카모진', addr: '난바센니치마에 3-19', rating: '4.2 (259)', menu: '오리 야키토리, 오리 껍질', src: 'space_tamnik', q: 'Kamojin Namba Sennichimae Osaka', note: '저녁 5시 오픈' },
  { id: 'tsujiri', area: '난바', cat: '디저트', name: '사료 츠지리', addr: '다이마루 신사이바시 본관 8층', rating: '4.5 (162)', menu: '오사카 한정 말차 파르페', src: 'space_tamnik', q: 'Saryo Tsujiri Daimaru Shinsaibashi' },
  { id: 'amato', area: '난바', cat: '디저트', name: '아마토 마에다', addr: '난바워크', rating: '4.2 (765)', menu: '미타라시 당고', src: 'space_tamnik', q: 'Amato Maeda Namba Walk Osaka' },
  { id: 'dekasan', area: '난바', cat: '식당', name: '데카산', addr: '주오구 가와라야마치 3-5-17', rating: '4.1 (1,824)', menu: '대왕 타마고 산도', src: '두 계정 모두 추천', q: 'Dekasan Kawaramachi Chuo Osaka' },
  { id: 'longtan', area: '난바', cat: '식당', name: '상하이 롱탄', addr: '가와라야마치 1-6-2 2층 (가라호리)', rating: '4.5 (47)', menu: '그릴 샤오롱바오', src: 'space_tamnik', q: 'Shanghai Longtan Karahori Osaka' },
  { id: 'getto', area: '난바', cat: '식당', name: '겟토 (居酒屋 月盗)', addr: '주오구 도쿠이초 1-4-10', rating: '4.3 (184)', menu: '점심 한정 1,000엔 계란말이 정식', src: 'space_tamnik', q: '居酒屋 月盗 徳井町 大阪', note: '점심 한정 메뉴' },

  // 우메다
  { id: 'gorichan', area: '우메다', cat: '식당', name: '야키니쿠 고리짱 우메다 본점', addr: '도야마초 8-21 B1', rating: '4.9 (12,250)', menu: '환상갈비', src: 'lazy.eunn', q: 'Yakiniku Gorichan Umeda Osaka', note: '인기 많음 → 예약 추천' },
  { id: 'moheji', area: '우메다', cat: '식당', name: '모헤지 루쿠아점', addr: '루쿠아 오사카 10층', rating: '4.9 (12,840)', menu: '명란떡 몬자야키 + 치즈·오징어채 추가', src: 'lazy.eunn', q: 'Moheji LUCUA Osaka', note: '인기 많음 → 예약 추천' },
  { id: 'ningu', area: '우메다', cat: '식당', name: '야키니쿠엔 닝구 우메다점', addr: '소네자키 2-16-22 9층', rating: '4.9 (3,878)', menu: '야키니쿠', src: 'full.musician', q: 'Yakinikuen Ningu Umeda Osaka', note: '인기 많음 → 예약 추천' },
  { id: 'no8', area: '우메다', cat: '식당', name: '스시토샤브샤브 No.8', addr: '도야마초 6-1 3층', rating: '4.4 (2,004)', menu: '약 3만 원 스시+샤브샤브 오마카세', src: 'full.musician', q: 'Sushi to Shabushabu No.8 Umeda Osaka' },
  { id: 'watanabe', area: '우메다', cat: '식당', name: '와타나베 카레', addr: '소네자키신치 2-2-5', rating: '4.1 (1,020)', menu: '미슐랭 카레', src: 'full.musician', q: 'Watanabe Curry Kitashinchi Osaka', note: '14:30~18:00 브레이크타임' },
  { id: 'isshindo', area: '우메다', cat: '디저트', name: '잇신도', addr: '한큐 우메다 본점 B1', rating: '4.4 (358)', menu: '과일 모찌', src: 'sooyummiiii', q: 'Isshindo Hankyu Umeda Osaka' },

  // 텐마·나카쓰
  { id: 'sushikin', area: '텐마', cat: '식당', name: '텐마 사카바 스시킨', addr: '덴진바시 5-7-28', rating: '4.2 (1,287)', menu: '성게·연어알 육회 모나카, 복숭아 토마토, 구운 연어 초밥, 눈사태 초밥, 계란말이', src: 'sooyummiiii', q: 'Tenma Sakaba Sushikin Osaka' },
  { id: 'amanojaku', area: '텐마', cat: '디저트', name: '아마노자쿠', addr: '덴진바시 4-5-2', rating: '3.9 (368)', menu: '커스터드 브륄레 크레페', src: 'space_tamnik', q: 'Amanojaku crepe Tenjinbashi Osaka' },
  { id: 'mugitomensuke', area: '텐마', cat: '식당', name: '무기토멘스케', addr: '기타구 도요사키 3-4-12', rating: '4.4 (2,085)', menu: '특제 쇼유라멘', src: 'space_tamnik', q: 'Mugi to Mensuke Toyosaki Osaka' },

  // 쇼핑·기타
  { id: 'donki', area: '기타', cat: '쇼핑', name: '메가 돈키호테 벤텐초점', addr: '벤텐초', rating: '-', menu: '도톤보리점보다 덜 붐빔 (차로 약 20분)', src: '저장한 글', q: 'MEGA Don Quijote Bentencho Osaka', note: '면세: 결제 후 면세 카운터/키오스크 등록 확인' },
  { id: 'kiichi', area: '기타', cat: '식당', name: 'OSAKA Kiichi-seiniku', addr: '가도마시', rating: '4.7', menu: '아코디언 와규 스테이크', src: '저장한 글', q: 'OSAKA Kiichi seiniku Kadoma', note: '시내에서 멀어요' },
];

window.GUIDE_ARRIVAL = [
  '입국심사 → 짐 찾기 → 세관 통과 (Visit Japan Web QR 미리 준비)',
  '1층 도착 로비에서 2층으로 올라가 연결통로(스카이브리지)를 건너 "간사이공항역"으로',
  '역 개찰구: 빨간색 = 난카이(난바행), 파란색 = JR. 난바 숙소면 난카이',
  '빠르게: 특급 라피트 (전석 지정석, 난바까지 약 40분) — 표를 따로 사야 함',
  '싸게: 공항급행 (난바까지 약 45~50분) — 교통카드(ICOCA·Suica)로 그냥 탑승 가능',
  '종점 "난바"에서 하차 → 숙소까지 도보 / 숙소 픽업 버스를 예약했다면 그쪽 안내 따르기',
  '요금은 바뀔 수 있으니 역 발매기에서 확인',
];

window.GUIDE_DEPART = [
  '출발 3시간 전 간사이공항 제1터미널 도착 목표 (난바 → 공항 약 40~50분이니 거꾸로 계산)',
  '면세 물건은 캐리어 맨 위에 — 세관 확인 끝날 때까지 부치지 않기',
  '제1터미널 4층(보안검색 전) 세관 단말기에서 여권 스캔 (24시간)',
  '초록색 = 끝 / 빨간색 = 세관 검사장에서 물건 보여주기',
  '그 다음 항공사 체크인 & 짐 부치기',
  '현금 환급 안내받았다면: 출국심사 후 3층 카운터 (7:00~24:00), 엔화로 받음',
  '출국심사 후 공항 면세점 쇼핑은 원래대로 면세가 — 이 절차 필요 없음',
];

window.TAXFREE_CHECKS = [
  { id: 'tf1', text: '같은 가게에서 하루 세전 5,000엔 이상 샀나 (여권 보여줌)' },
  { id: 'tf2', text: '가게에서 면세 카운터/키오스크 등록이 필요한지 확인했나 (안 하면 공항에서 환급 불가)' },
  { id: 'tf3', text: '영수증 아래 QR로 환급 사이트에 여권 + 환급 수단 등록 (카드 추천, 돈키호테는 j-taxrefund.com)' },
  { id: 'tf4', text: '과자·화장품 등 소모품 일본에서 뜯어 쓰지 않기' },
  { id: 'tf5', text: '영수증 하나에 든 물건 전부 챙기기 (하나라도 없으면 그 영수증 전체 환급 불가)' },
  { id: 'tf6', text: '산 사람(여권 주인)이 직접 들고 나가기 — 아이 여권으로 산 건 아이 짐으로' },
  { id: 'tf7', text: '구매일로부터 90일 안에 출국' },
];
