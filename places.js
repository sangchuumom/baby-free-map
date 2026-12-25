/*
 * 36개월 미만 무료입장 · 전국 아이랑 갈 곳 — 장소 데이터
 * ------------------------------------------------------------
 * 이 파일만 고치면 지도에 장소를 추가/수정할 수 있어요.
 * 각 항목의 모든 정보는 2026-12-25 기준 각 장소 공식 홈페이지·공식 안내에서 확인한 내용입니다.
 * 확인되지 않은 유아시설은 facilities 를 false 로 두면 상세 화면에 "공식 안내 미확인"으로 표시됩니다.
 *
 * 필드 설명
 *   id            : 고유 영문 id (localStorage 저장 키로도 사용)
 *   name          : 장소명
 *   region        : BABY_FREE_META.regions 중 하나 ("서울" | "경기·인천" | "강원" | "충청·대전" | "경상·부산" | "전라·제주")
 *   area          : 간단한 위치 설명 (예: "송파구 잠실")
 *   type          : "실내" | "야외" | "실내+야외"  (지도 핀 색상 구분)
 *   lat, lng      : 위도·경도 (WGS84, OpenStreetMap 좌표 확인)
 *   freeTitle     : 36개월 미만 무료 조건 한 줄 요약
 *   freeDetail    : 무료 조건 상세 (증빙·예외 등)
 *   guardianFee   : 보호자 요금 (공식 기준 문구)
 *   guardianAdult : 보호자 1인 입장 요금(원, 숫자) — "보호자 1만원 이하" 필터에 사용
 *   facilities    : { nursing: 수유실, diaper: 기저귀 교환대, stroller: 유모차 대여 } true / false
 *   facilityNotes : 시설별 근거·위치 메모. 시설이 false 면 "공식 안내 미확인" 문구와 함께 이 메모가 표시됨
 *   officialUrl   : 공식 요금·안내 페이지
 *   officialLabel : 공식 페이지 이름
 *   searchQuery   : 지도 검색에 쓸 장소명
 *   tip           : (선택) 방문 팁
 *   checkedAt     : 확인 날짜
 */

window.BABY_FREE_META = {
  title: "36개월 미만 무료입장 · 전국 아이랑 갈 곳",
  checkedAt: "2026-12-25",
  blogUrl: "https://blog.naver.com/wid0013",
  blogName: "상추맘 블로그",
  regions: ["서울", "경기·인천", "강원", "충청·대전", "경상·부산", "전라·제주"],
  regionAlias: {
    "서울": "서울",
    "경기": "경기·인천", "인천": "경기·인천", "경기·인천": "경기·인천", "경기인천": "경기·인천",
    "강원": "강원",
    "충청": "충청·대전", "대전": "충청·대전", "충청·대전": "충청·대전", "충청대전": "충청·대전",
    "경상": "경상·부산", "부산": "경상·부산", "대구": "경상·부산", "경주": "경상·부산",
    "경상·부산": "경상·부산", "경상부산": "경상·부산", "영남": "경상·부산",
    "전라": "전라·제주", "여수": "전라·제주", "광주": "전라·제주", "제주": "전라·제주",
    "전라·제주": "전라·제주", "전라제주": "전라·제주", "호남": "전라·제주"
  },
  spaces: ["실내", "야외", "실내+야외"],
  amenities: [
    { key: "nursing", label: "수유실" },
    { key: "diaper", label: "기저귀 교환대" },
    { key: "stroller", label: "유모차 대여" },
    { key: "cheap", label: "보호자 1만원 이하" }
  ]
};

window.BABY_FREE_PLACES = [
  /* ───────────── 서울 ───────────── */
  {
    id: "lotte-world-adventure",
    name: "롯데월드 어드벤처",
    region: "서울",
    area: "송파구 잠실",
    type: "실내+야외",
    lat: 37.5111,
    lng: 127.0982,
    freeTitle: "12개월 이상~36개월 미만 파크 입장 무료",
    freeDetail: "12개월 미만은 입장과 유아 놀이시설 모두 무료. 12개월 이상~36개월 미만은 입장만 무료이고 키즈토리아 등 유아 놀이시설은 베이비 이용권(17,000원) 별도. 입장 시 생년월일 확인 서류 지참.",
    guardianFee: "어른 1일권 67,000원 · After4 55,000원 (2026년 4월 인상 기준, 현장 정가)",
    guardianAdult: 67000,
    facilities: { nursing: true, diaper: true, stroller: true },
    facilityNotes: {
      nursing: "베이비라운지 (만남의 광장 · 키즈토리아 내부 · 매직아일랜드 혜성특급 출구 방향)",
      diaper: "베이비라운지 및 다수 화장실에 기저귀 교환대",
      stroller: "1층 만남의 광장 대여소(의무실 옆) · 3,000원(보증금 10,000원) · 36개월 미만 증빙 필요"
    },
    officialUrl: "https://adventure.lotteworld.com/",
    officialLabel: "롯데월드 어드벤처 공식 홈페이지",
    searchQuery: "롯데월드 어드벤처",
    tip: "매직아일랜드는 야외라 비·추위에 운휴가 잦아요. 실내 어드벤처 위주로 보세요.",
    checkedAt: "2026-12-25"
  },
  {
    id: "lotte-world-aquarium",
    name: "롯데월드 아쿠아리움",
    region: "서울",
    area: "송파구 잠실",
    type: "실내",
    lat: 37.5136,
    lng: 127.1051,
    freeTitle: "36개월 미만 유아 무료입장",
    freeDetail: "보호자 동반 1명당 1명 기준, 15인 이상 단체 제외. 입장 시 가족관계증명서 등 나이 증빙 필수.",
    guardianFee: "어른·청소년(만 13세 이상) 37,000원 · 어린이(36개월~만 12세) 33,000원 (현장 정가)",
    guardianAdult: 37000,
    facilities: { nursing: true, diaper: true, stroller: true },
    facilityNotes: {
      nursing: "지하 1층 씨테이블 옆 유아휴게실(수유실)",
      diaper: "유아휴게실 및 지하 1·2층 화장실에 기저귀 교환대",
      stroller: "아쿠아리움 밖 롯데월드몰 4층에서 무료 대여 · 아쿠아리움 안에는 유모차 보관소"
    },
    officialUrl: "https://aquarium.lotteworld.com/",
    officialLabel: "롯데월드 아쿠아리움 공식 홈페이지",
    searchQuery: "롯데월드 아쿠아리움",
    tip: "해중터널 에스컬레이터에는 유모차를 태우고 탈 수 없어요.",
    checkedAt: "2026-12-25"
  },
  {
    id: "seoul-sangsangnara",
    name: "서울상상나라",
    region: "서울",
    area: "광진구 능동 (어린이대공원 내)",
    type: "실내",
    lat: 37.5508,
    lng: 127.0776,
    freeTitle: "36개월 미만 어린이 무료",
    freeDetail: "등본·건강보험증·아기수첩 등 증빙 제시 후 무료입장권 발급. 36개월 미만 영유아 2명당 보호자 1인 동반 필수. 온라인 사전예약 권장.",
    guardianFee: "36개월 이상 어린이·성인 4,000원 (개인)",
    guardianAdult: 4000,
    facilities: { nursing: true, diaper: true, stroller: false },
    facilityNotes: {
      nursing: "2층 중앙·아기놀이터 앞, 3층 중앙 수유실",
      diaper: "유아 전용 화장실 등에 기저귀 교환대 마련 (한국관광공사 열린관광 안내)",
      stroller: "대여하지 않음 — 1층 매표소 뒤 유아차 보관소만 운영"
    },
    officialUrl: "https://www.seoulchildrensmuseum.org/reservation/viewAdmission.do",
    officialLabel: "서울상상나라 입장안내",
    searchQuery: "서울상상나라",
    tip: "월요일 휴관. 개인 유모차는 1층에 맡기고 입장해요.",
    checkedAt: "2026-12-25"
  },
  {
    id: "nmk-childrens-museum",
    name: "국립중앙박물관 어린이박물관",
    region: "서울",
    area: "용산구 서빙고로",
    type: "실내",
    lat: 37.5238,
    lng: 126.9783,
    freeTitle: "관람료 전액 무료",
    freeDetail: "36개월 미만 유아도 포함해 전원 무료. 회차별 온라인 예약 필수(36개월 미만도 예약 필요), 현장 발권 불가. 전시실은 5~9세 주 대상이고, 36개월 이하 영유아 공간 '데굴데굴놀이터'가 따로 있어요.",
    guardianFee: "보호자·어린이 모두 무료",
    guardianAdult: 0,
    facilities: { nursing: true, diaper: true, stroller: true },
    facilityNotes: {
      nursing: "상설전시실 1층 기념품샵 맞은편 수유실",
      diaper: "모든 화장실에 기저귀 교환대",
      stroller: "상설전시실 1층 유아차 대여소 · 무료 · 30개월 미만 대상 (어린이박물관 안에는 유아차 보관소)"
    },
    officialUrl: "https://www.museum.go.kr/CHILD/contents/C0102000000.do",
    officialLabel: "국립중앙박물관 어린이박물관 이용안내",
    searchQuery: "국립중앙박물관 어린이박물관",
    tip: "관람일 14일 전 0시부터 예약이 열려요. 회차 시작 후 20분 안에 입장해야 해요.",
    checkedAt: "2026-12-25"
  },

  /* ───────────── 경기·인천 ───────────── */
  {
    id: "everland",
    name: "에버랜드",
    region: "경기·인천",
    area: "용인시 처인구",
    type: "실내+야외",
    lat: 37.292,
    lng: 127.2026,
    freeTitle: "36개월 미만 보호자 동반 1명까지 무료입장",
    freeDetail: "입장 시 가족관계증명서·주민등록등본·건강보험증·여권 등 증빙 필수. 유아 전용 시설 이용권(자동차왕국 등)은 별도.",
    guardianFee: "2026년 12월 종일권 대인·청소년 55,000원 / 소인·경로 45,000원 (방문 월별 요금 상이 — 11월 65,000원)",
    guardianAdult: 55000,
    facilities: { nursing: true, diaper: true, stroller: true },
    facilityNotes: {
      nursing: "베이비서비스 4곳 (알파인 · 포시즌스 · 이솝 · 스카이크루즈)",
      diaper: "베이비서비스 안 기저귀 교환대·기저귀 자판기",
      stroller: "정문 손님서비스센터·스카이크루즈 상단 등 · 1인용 5,000~10,000원(보증금 별도) · 15~16kg 이하"
    },
    officialUrl: "https://www.everland.com/",
    officialLabel: "에버랜드 공식 홈페이지",
    searchQuery: "에버랜드",
    tip: "사파리·판다월드 등은 36개월 미만 보호자 동반 1명까지 무료로 함께 탈 수 있어요.",
    checkedAt: "2026-12-25"
  },
  {
    id: "seoulland",
    name: "서울랜드",
    region: "경기·인천",
    area: "과천시 막계동",
    type: "실내+야외",
    lat: 37.4341,
    lng: 127.0203,
    freeTitle: "36개월 미만 아동 무료입장",
    freeDetail: "생년월일 확인 서류(건강보험증·주민등록등본 등) 지참. 보호자가 파크이용권을 구입하면 36개월 미만 아이도 보호자 이용권으로 놀이시설 이용 가능(신장 기준 충족 시).",
    guardianFee: "파크이용권 종일권 어른 52,000원 · 청소년 46,000원 · 어린이 43,000원 / 야간권(16시~) 어른 45,000원",
    guardianAdult: 52000,
    facilities: { nursing: true, diaper: true, stroller: true },
    facilityNotes: {
      nursing: "정문 유아휴게실 · 라바트위스터 옆 유아 휴게실 (2곳)",
      diaper: "유아휴게실 안 기저귀 교환대·전자레인지·정수기",
      stroller: "정문·동문 유아차 대여소 · 10,000원(보증금 10,000원) · 15kg 이하 또는 36개월 미만"
    },
    officialUrl: "https://seoulland.co.kr/tickets",
    officialLabel: "서울랜드 티켓·요금 안내",
    searchQuery: "서울랜드",
    tip: "400평 실내 키즈파크 '베스트키즈'가 있어 비 오는 날 실내 위주로 즐기기 좋아요.",
    checkedAt: "2026-12-25"
  },
  {
    id: "korean-folk-village",
    name: "한국민속촌",
    region: "경기·인천",
    area: "용인시 기흥구",
    type: "야외",
    lat: 37.2595,
    lng: 127.121,
    freeTitle: "36개월 미만 유아 무료입장",
    freeDetail: "나이를 확인할 수 있는 증빙서류 지참 시 무료. 어린이집 등 단체는 36개월 미만 무료입장이 적용되지 않고, 유아 전용시설은 입장 후 유아이용권 별도.",
    guardianFee: "종일 입장권 주중 성인 37,000원·아동 30,000원 / 주말 성인 39,000원·아동 32,000원",
    guardianAdult: 37000,
    facilities: { nursing: true, diaper: true, stroller: true },
    facilityNotes: {
      nursing: "유아 휴게실(상가마을 3호) · 수유실(장터 10호 근처 · 놀이마을 25호 근처)",
      diaper: "유아휴게실 및 화장실 안 기저귀 교환대",
      stroller: "상가마을 3호 · 2,000원(보증금 10,000원) · 36개월 미만 대상"
    },
    officialUrl: "https://www.koreanfolk.co.kr/ticket/admission-fees",
    officialLabel: "한국민속촌 이용 요금",
    searchQuery: "한국민속촌",
    tip: "일부 흙길과 경사 구간이 있어요.",
    checkedAt: "2026-12-25"
  },
  {
    id: "aquaplanet-ilsan",
    name: "아쿠아플라넷 일산",
    region: "경기·인천",
    area: "고양시 일산서구",
    type: "실내",
    lat: 37.6639,
    lng: 126.7557,
    freeTitle: "36개월 미만 무료입장",
    freeDetail: "증빙서류 지참 필수 · 직계가족 동반에 한함 · 단체입장객 제외.",
    guardianFee: "정상가 35,000원 · 소인(13세 이하) 31,500원 (10% 할인)",
    guardianAdult: 35000,
    facilities: { nursing: true, diaper: true, stroller: true },
    facilityNotes: {
      nursing: "1층(매표소 인근) · 3층 수유실",
      diaper: "화장실 안 기저귀 교환대",
      stroller: "2층 입구 대여소 · 2,000원(카드) · 36개월 미만 · 4시간 이용"
    },
    officialUrl: "https://www.aquaplanet.co.kr/ilsan/information/use_price.do",
    officialLabel: "아쿠아플라넷 일산 이용안내",
    searchQuery: "아쿠아플라넷 일산",
    tip: "웨건·자전거형 유모차는 반입이 제한돼요(일반 유모차는 가능).",
    checkedAt: "2026-12-25"
  },
  {
    id: "paradise-wonderbox",
    name: "파라다이스시티 원더박스",
    region: "경기·인천",
    area: "인천 중구 영종도",
    type: "실내",
    lat: 37.4366,
    lng: 126.4572,
    freeTitle: "37개월 미만 유아 무료입장 (0~36개월)",
    freeDetail: "주민등록등본·의료보험카드·여권 등 연령 증빙 지참. 놀이기구는 키 80cm 이상부터 탑승.",
    guardianFee: "1일 자유이용권 대인(만 13세 이상) 28,000원 · 소인(37개월~만 12세) 23,000원",
    guardianAdult: 28000,
    facilities: { nursing: true, diaper: true, stroller: false },
    facilityNotes: {
      nursing: "수유실 (기저귀 교환·아기 식사 공간)",
      diaper: "수유실 안 기저귀 교환대",
      stroller: "대여 여부 공식 안내 미확인 — 공식 시설안내에는 '유모차 보관소'만 안내"
    },
    officialUrl: "https://www.p-city.com/front/wonderbox/operation?language=KO",
    officialLabel: "파라다이스시티 원더박스 가격·이용안내",
    searchQuery: "파라다이스시티 원더박스",
    tip: "카니발 게임은 자유이용권에 포함되지 않아요.",
    checkedAt: "2026-12-25"
  },

  /* ───────────── 강원 ───────────── */
  {
    id: "nami-island",
    name: "남이섬",
    region: "강원",
    area: "춘천시 남산면",
    type: "야외",
    lat: 37.7917,
    lng: 127.5251,
    freeTitle: "보호자 동반 36개월 미만 무료입장",
    freeDetail: "보호자와 함께 온 36개월 미만 유아 무료(증빙서류 지참 필수, 일반선박 입출도). 36개월 미만 유아 단체는 특별우대(13,000원) 적용.",
    guardianFee: "일반선박 입출도 성인 19,000원 · 우대 16,000원 · 특별우대(36개월~초등) 13,000원",
    guardianAdult: 19000,
    facilities: { nursing: true, diaper: true, stroller: true },
    facilityNotes: {
      nursing: "섬 안 5곳(관광청·노래박물관·유니세프라운지·그림책놀이터·호텔정관루) + 가평나루 나미스토어",
      diaper: "수유실 안 기저귀 교환대",
      stroller: "관광청(남이나루 선착장 우측) · 3,000원 · 24개월 이하"
    },
    officialUrl: "https://www.namisum.com/276",
    officialLabel: "남이섬 입장요금",
    searchQuery: "남이섬",
    checkedAt: "2026-12-25"
  },
  {
    id: "alpaca-world",
    name: "알파카월드",
    region: "강원",
    area: "홍천군 화촌면",
    type: "야외",
    lat: 37.8267,
    lng: 127.882,
    freeTitle: "36개월 미만 무료입장",
    freeDetail: "주민등록등본 또는 의료보험증 지참 시 무료. 힐링산책 등 체험 프로그램은 별도 요금(15,000원), 36개월 미만은 보호자 동반.",
    guardianFee: "36개월~64세 18,000원 (강원도민·65세 이상·국가유공자 20% 할인 14,400원)",
    guardianAdult: 18000,
    facilities: { nursing: true, diaper: true, stroller: true },
    facilityNotes: {
      nursing: "매표소 옆 유아휴게실",
      diaper: "유아휴게실 · 남자화장실 기저귀 교환대",
      stroller: "매표소 문의 · 무료 · 24개월 미만 · 선착순"
    },
    officialUrl: "https://www.alpacaworld.co.kr/info/info_2024.php",
    officialLabel: "알파카월드 운영시간 및 요금",
    searchQuery: "알파카월드",
    tip: "계단과 급경사 구간이 있어 유모차보다 아기띠가 편할 수 있어요.",
    checkedAt: "2026-12-25"
  },
  {
    id: "legoland-korea",
    name: "레고랜드 코리아 리조트",
    region: "강원",
    area: "춘천시 중도동",
    type: "실내+야외",
    lat: 37.8839,
    lng: 127.6969,
    freeTitle: "36개월 미만 무료입장 (2026년 3월 20일부터 적용)",
    freeDetail: "입장일 기준 만 36개월이 되는 생일 전날까지 무료. 가족관계증명서·건강보험증 등 증빙 필수.",
    guardianFee: "1일 이용권 정가 성인(만 13세 이상) 66,000원 · 어린이(만 3세~12세) 56,000원 (공식 홈페이지 사전구매 시 20% 할인)",
    guardianAdult: 66000,
    facilities: { nursing: true, diaper: true, stroller: true },
    facilityNotes: {
      nursing: "DUPLO Baby Care 2곳 (레고시티 · 브릭토피아) — 여성 전용 수유실",
      diaper: "Baby Care 안 기저귀 교환대",
      stroller: "브릭 스트리트 유모차 대여소 · 10,000원(보증금 10,000원) · 24개월 미만"
    },
    officialUrl: "https://legoland.kr/",
    officialLabel: "레고랜드 코리아 공식 홈페이지",
    searchQuery: "레고랜드 코리아 리조트",
    checkedAt: "2026-12-25"
  },
  {
    id: "gyeongpo-aquarium",
    name: "경포아쿠아리움",
    region: "강원",
    area: "강릉시 초당동",
    type: "실내",
    lat: 37.7909,
    lng: 128.9059,
    freeTitle: "36개월 미만 유아 무료",
    freeDetail: "증빙서류 지참 시 무료. 강릉시민 30%·강원도민 20% 할인(중복 불가).",
    guardianFee: "성인(19세 이상) 20,000원 · 청소년 18,000원 · 어린이(36개월~초등) 16,000원",
    guardianAdult: 20000,
    facilities: { nursing: true, diaper: true, stroller: true },
    facilityNotes: {
      nursing: "2층 카페 옆 수유실 (전자레인지·정수기·기저귀 교환대)",
      diaper: "수유실 안 기저귀 교환대",
      stroller: "매표소 · 36개월 미만에 한해 대여 · 수량 한정"
    },
    officialUrl: "http://www.gg-aqua.com/main.php",
    officialLabel: "경포아쿠아리움 공식 홈페이지",
    searchQuery: "경포아쿠아리움",
    checkedAt: "2026-12-25"
  },

  /* ───────────── 충청·대전 ───────────── */
  {
    id: "daejeon-oworld",
    name: "대전 오월드",
    region: "충청·대전",
    area: "대전 중구 사정동",
    type: "실내+야외",
    lat: 36.29,
    lng: 127.395,
    freeTitle: "만 3세 미만(36개월 미만) 무료입장",
    freeDetail: "온라인 예매 없이 현장에서 무료입장(생년월일 확인 서류 지참). 어린이 전용 놀이기구는 36개월 미만도 이용권 필요.",
    guardianFee: "입장권 성인 17,000원 · 자유이용권 성인 34,000원 (현장 정가, 동절기 온라인 할인 별도)",
    guardianAdult: 17000,
    facilities: { nursing: true, diaper: true, stroller: true },
    facilityNotes: {
      nursing: "정문광장 편의시설센터 1층 · 아프리카 사파리 출구 · 플라워랜드 종합편익센터 1층 · 버드랜드 입구 옆",
      diaper: "수유실 안 기저귀 교환대",
      stroller: "편의시설센터 1층(의무실 옆) · 5,000원"
    },
    officialUrl: "https://www.oworld.kr/newkfsweb/kfs/ticket/use.do?mn=KFS_34_06_01&rs=use",
    officialLabel: "대전 오월드 이용권 예약",
    searchQuery: "대전 오월드",
    tip: "입장권에는 동물원·버드랜드·플라워랜드가 포함되고, 사파리·놀이기구는 자유이용권 또는 1회권 별도예요.",
    checkedAt: "2026-12-25"
  },
  {
    id: "daejeon-expo-aquarium",
    name: "대전 엑스포 아쿠아리움",
    region: "충청·대전",
    area: "대전 유성구 도룡동",
    type: "실내",
    lat: 36.3754,
    lng: 127.3808,
    freeTitle: "36개월 미만 영유아 무료",
    freeDetail: "증빙자료와 부모 동반 입장 시 무료 (생년월일 확인 서류 지참).",
    guardianFee: "대인(만 19세 이상) 32,000원 · 소인(36개월~만 19세 미만) 27,000원 (현장 정가)",
    guardianAdult: 32000,
    facilities: { nursing: true, diaper: true, stroller: false },
    facilityNotes: {
      nursing: "아쿠아리움 안 수유실 + 대전신세계 4층 리틀라운지",
      diaper: "대전신세계 화장실 · 리틀라운지 기저귀 교환대",
      stroller: "아쿠아리움 공식 안내 미확인 — 대전신세계 백화점 1층 유모차 대여소 운영"
    },
    officialUrl: "https://djexpoaqua.com/",
    officialLabel: "대전 엑스포 아쿠아리움 공식 홈페이지",
    searchQuery: "대전 엑스포 아쿠아리움",
    tip: "주차장에서 아쿠아리움까지 거리가 있어요. 주차 2시간 무료.",
    checkedAt: "2026-12-25"
  },
  {
    id: "national-institute-ecology",
    name: "국립생태원",
    region: "충청·대전",
    area: "충남 서천군 마서면",
    type: "실내+야외",
    lat: 36.0266,
    lng: 126.72,
    freeTitle: "만 4세 이하 유아 무료 (36개월 미만 포함)",
    freeDetail: "증명서 지참 필수. 미디리움·4D영상관은 별도 1,000원. 보호자 없는 6세 이하 입장 불가.",
    guardianFee: "어른 5,000원 · 청소년 3,000원 · 어린이(만 5~12세) 2,000원 (카드 결제만 가능)",
    guardianAdult: 5000,
    facilities: { nursing: true, diaper: true, stroller: true },
    facilityNotes: {
      nursing: "방문자센터(미디리움) 2층 · 에코리움 1층 유아휴게실",
      diaper: "에코리움 유아휴게실 · 화장실 기저귀 교환대",
      stroller: "에코리움 안내데스크 · 무료 · 생후 36개월·12kg 이하 · 에코리움 실내에서만 이용"
    },
    officialUrl: "https://www.nie.re.kr/nie/main/contents.do?menuNo=200212",
    officialLabel: "국립생태원 이용안내",
    searchQuery: "국립생태원",
    tip: "에코리움까지 걸어서 15~20분이에요. 월요일 휴관.",
    checkedAt: "2026-12-25"
  },

  /* ───────────── 경상·부산 ───────────── */
  {
    id: "sealife-busan",
    name: "씨라이프 부산 아쿠아리움",
    region: "경상·부산",
    area: "부산 해운대구 중동",
    type: "실내",
    lat: 35.1592,
    lng: 129.161,
    freeTitle: "36개월 미만 무료입장 (성인 1명당 1명)",
    freeDetail: "성인 1명당 36개월 미만 1명 무료, 두 번째 유아부터는 소인 요금. 나이 증빙 필요.",
    guardianFee: "현장가 대인(14세 이상) 32,000원 · 소인 27,500원 (온라인 예매 소인 19,000원부터)",
    guardianAdult: 32000,
    facilities: { nursing: true, diaper: true, stroller: false },
    facilityNotes: {
      nursing: "지하 2·3층 수유실 (소파·전자레인지·세면대)",
      diaper: "수유실 안 기저귀 교환대",
      stroller: "대여하지 않음 — 공식 FAQ에서 유모차 대여 미제공 안내 (개인 유모차 지참, 전 층 엘리베이터 이용)"
    },
    officialUrl: "https://www.visitsealife.com/busan/tickets-passes/",
    officialLabel: "씨라이프 부산 아쿠아리움 입장권 안내",
    searchQuery: "씨라이프 부산 아쿠아리움",
    checkedAt: "2026-12-25"
  },
  {
    id: "gyeongju-world",
    name: "경주월드",
    region: "경상·부산",
    area: "경북 경주시 보문단지",
    type: "실내+야외",
    lat: 35.8368,
    lng: 129.2817,
    freeTitle: "36개월 미만 무료입장",
    freeDetail: "증빙서류 지참 시 무료(정부24·THE건강보험 앱 확인 가능). 보호자(만 19세 이상) 동승 또는 신장 기준 충족 시 탑승 가능(이용 가능 기종에 한함).",
    guardianFee: "종일권 어른 54,000원 · 청소년 47,000원 · 어린이(36개월~초등) 39,000원 / 12~2월 동계시즌 오후 3시권: 어른 39,000원",
    guardianAdult: 54000,
    facilities: { nursing: true, diaper: true, stroller: true },
    facilityNotes: {
      nursing: "수유실 (여성 전용 시설)",
      diaper: "유아청결실(위자든가든·엑스존 화장실) · 남·여 화장실 간이 기저귀 교환대",
      stroller: "정문 유모차 대여소 · 2,000원(신분증 보관) · 36개월 이하 · 우천 시 대여 불가"
    },
    officialUrl: "https://www.gjw.co.kr/Contents/contents.php?cmsNo=DA0300",
    officialLabel: "경주월드 이용요금",
    searchQuery: "경주월드",
    tip: "파크이용권(종일권·오후권)만 판매하고 입장권은 따로 없어요.",
    checkedAt: "2026-12-25"
  },
  {
    id: "eworld",
    name: "대구 이월드",
    region: "경상·부산",
    area: "대구 달서구 두류동",
    type: "실내+야외",
    lat: 35.8522,
    lng: 128.566,
    freeTitle: "36개월 미만(35개월 이하) 무료입장",
    freeDetail: "증빙서류(아기수첩·의료보험증·등본·여권 등) 지참 시 무료. 83케이블카·회전목마는 무료, 그 외 놀이기구는 별도 이용권.",
    guardianFee: "주간 자유이용권 어른 49,000원 · 청소년 44,000원 · 어린이(36개월~13세) 39,000원 / 야간(17시~) 어른 35,000원",
    guardianAdult: 49000,
    facilities: { nursing: true, diaper: true, stroller: true },
    facilityNotes: {
      nursing: "매직월드 매직시네마 옆 (코코몽관람차 맞은편)",
      diaper: "수유실 및 화장실 안 기저귀 교환대",
      stroller: "판타지월드 비비프렌즈 스토어 옆 · 3,000원(신분증 보관) · 24개월 미만"
    },
    officialUrl: "https://eworld.kr/tower/service/price",
    officialLabel: "이월드 이용요금",
    searchQuery: "이월드",
    checkedAt: "2026-12-25"
  },
  {
    id: "daegu-national-science-museum",
    name: "국립대구과학관",
    region: "경상·부산",
    area: "대구 달성군 유가읍",
    type: "실내",
    lat: 35.6866,
    lng: 128.4651,
    freeTitle: "36개월 미만 영유아 무료",
    freeDetail: "상설전시관과 꿈나무과학관(아이들월드+모빌리티움) 모두 36개월 미만 무료. 천체투영관은 보호자 동반 시 36개월 이상 소인 요금, 4D영상관은 키 100cm 미만 입장 불가.",
    guardianFee: "상설전시관 대인 3,000원 · 소인(7~19세) 2,000원 / 꿈나무과학관 3,000원 (36개월 이상)",
    guardianAdult: 3000,
    facilities: { nursing: true, diaper: true, stroller: true },
    facilityNotes: {
      nursing: "본관 1층 물모래놀이터 옆 · 꿈나무과학관 1층 안내데스크 앞",
      diaper: "수유실 안 기저귀 교환대·정수기·전자레인지",
      stroller: "1층 안내데스크 유모차 대여 (한국관광공사 무장애 정보 기준 · 5대) — 최신 운영 여부는 방문 전 확인 권장"
    },
    officialUrl: "https://old.dnsm.or.kr/tourGuide/tourGuide.do",
    officialLabel: "국립대구과학관 이용안내",
    searchQuery: "국립대구과학관",
    tip: "월요일 휴관. 아이들월드는 초등학교 6학년 이하만 입장해요.",
    checkedAt: "2026-12-25"
  },

  /* ───────────── 전라·제주 ───────────── */
  {
    id: "aquaplanet-yeosu",
    name: "아쿠아플라넷 여수",
    region: "전라·제주",
    area: "전남 여수시 수정동",
    type: "실내",
    lat: 34.7463,
    lng: 127.7486,
    freeTitle: "보호자 1인 입장 시 36개월 미만 무료",
    freeDetail: "보호자 1인 입장권 구매 시 36개월 미만 1명 무료 (증빙서류 지참·직계가족 동반). 단체 입장객 제외.",
    guardianFee: "대인(19세 이상) 37,900원 · 청소년·경로 34,900원 · 소인(36개월~초등) 32,900원 (여수·순천·광양 시민 25% 할인)",
    guardianAdult: 37900,
    facilities: { nursing: true, diaper: true, stroller: true },
    facilityNotes: {
      nursing: "1층 엘리베이터 옆 수유실 (수유공간·기저귀 교환대·전자레인지·정수기)",
      diaper: "수유실 안 기저귀 교환대",
      stroller: "2층 중앙 홀 센터프라자 데스크 · 1층 에스컬레이터 옆 대여소 · 2,000원(최대 4시간) · 36개월·15kg 미만"
    },
    officialUrl: "https://www.aquaplanet.co.kr/yeosu/information/use_price.do",
    officialLabel: "아쿠아플라넷 여수 이용안내",
    searchQuery: "아쿠아플라넷 여수",
    checkedAt: "2026-12-25"
  },
  {
    id: "acc-childrens-cultural-center",
    name: "국립아시아문화전당 어린이문화원",
    region: "전라·제주",
    area: "광주 동구 문화전당로",
    type: "실내",
    lat: 35.1473,
    lng: 126.9208,
    freeTitle: "48개월 이하(36개월 미만 포함) 어린이체험관 무료 · 유아놀이터 무료",
    freeDetail: "등본·건강보험증·생년월일이 적힌 원아명부 등 증빙서류 지참. 어린이체험관은 보호자 유료(3,000원), 유아놀이터는 48개월 이하만 입장(현장 무인발권·회차별 80명).",
    guardianFee: "어린이체험관 만 14세 이상 3,000원 (만 4세~14세 미만 5,000원) · 어린이도서관·유아놀이터 무료",
    guardianAdult: 3000,
    facilities: { nursing: true, diaper: true, stroller: true },
    facilityNotes: {
      nursing: "어린이문화원 메인 로비(지하 2층) 수유실·어린이휴게실 (09:00~16:00)",
      diaper: "수유실 안 기저귀 교환대",
      stroller: "어린이문화원 메인 로비 유모차 대여소 · 무료(신분증 보관) — 전당 각 로비 총 5곳"
    },
    officialUrl: "https://www.accf.or.kr/main/guide/Information",
    officialLabel: "국립아시아문화전당 개관시간·입장료",
    searchQuery: "국립아시아문화전당 어린이문화원",
    tip: "월요일 휴관. 문화전당역 5번 출구와 지하 통로로 이어져 비 오는 날 편해요.",
    checkedAt: "2026-12-25"
  },
  {
    id: "aquaplanet-jeju",
    name: "아쿠아플라넷 제주",
    region: "전라·제주",
    area: "제주 서귀포시 성산읍",
    type: "실내",
    lat: 33.4332,
    lng: 126.9274,
    freeTitle: "36개월 미만 무료입장",
    freeDetail: "증빙서류 지참 필수 · 직계가족 동반에 한함 · 단체입장객 제외. 연령 기준은 '연 나이'.",
    guardianFee: "대인(20세 이상) 45,500원 · 청소년 43,600원 · 어린이(13세 이하) 41,400원 (제주도민 30% 할인)",
    guardianAdult: 45500,
    facilities: { nursing: true, diaper: true, stroller: true },
    facilityNotes: {
      nursing: "2층 입장 후 좌측 · 지하 1층 오션아레나 옆 수유실",
      diaper: "수유실 안 기저귀 교환대",
      stroller: "2층 아트샵 · 3,000원(카드) · 36개월 미만 · 대여 마감 16:30"
    },
    officialUrl: "https://www.aquaplanet.co.kr/jeju/information/use_price.do",
    officialLabel: "아쿠아플라넷 제주 이용안내",
    searchQuery: "아쿠아플라넷 제주",
    checkedAt: "2026-12-25"
  },
  {
    id: "jeju-aerospace-museum",
    name: "제주항공우주박물관",
    region: "전라·제주",
    area: "제주 서귀포시 안덕면",
    type: "실내",
    lat: 33.3034,
    lng: 126.2983,
    freeTitle: "36개월 미만 영유아 관람료 면제",
    freeDetail: "증빙서류 제시 시 무료. 매주 셋째 월요일 정기휴무. 보호자 없는 만 6세 이하 어린이는 관람이 제한됩니다.",
    guardianFee: "성인 10,000원 · 청소년 9,000원 · 어린이(만 3~12세)·경로 8,000원 (제주도민·다자녀 등 감경 8,000원)",
    guardianAdult: 10000,
    facilities: { nursing: true, diaper: true, stroller: true },
    facilityNotes: {
      nursing: "1층 항공역사관 입구 앞 수유실 (2명 동시 이용 가능)",
      diaper: "수유실 안 기저귀 교환대",
      stroller: "1층 안내데스크 · 유아차 대여 (24개월 이하)"
    },
    officialUrl: "https://www.jdc-jam.com/main.do",
    officialLabel: "제주항공우주박물관 공식 홈페이지",
    searchQuery: "제주항공우주박물관",
    checkedAt: "2026-12-25"
  }
];
