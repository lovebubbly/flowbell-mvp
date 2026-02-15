import { PracticeCard } from '@/app/lib/types';

export const PRACTICE_CARDS: PracticeCard[] = [
  // 호흡
  { id: 'breath-1', category: '호흡', title: '잠깐 숨 3번', body: '입으로 천천히 들이마시고, 입으로 길게 내쉬세요. 3회 반복합니다.', durationSec: 30 },
  { id: 'breath-2', category: '호흡', title: '4-2-6 리듬', body: '4초 들이마시고 2초 멈춘 뒤 6초 내쉬세요. 긴장도 낮추는 패턴입니다.', durationSec: 60 },
  { id: 'breath-3', category: '호흡', title: '한숨 1분', body: '입과 입술을 오므려 숨을 길게 내쉬며 긴장을 한 번에 비워내세요.', durationSec: 60 },
  { id: 'breath-4', category: '호흡', title: '코로 호흡 체크', body: '코로 2번 천천히 들이마시고, 배가 넓게 올라오는지 1번 확인하세요.', durationSec: 45 },
  { id: 'breath-5', category: '호흡', title: '박수 없이 휴식', body: '숨결을 쫓지 말고, 나만의 호흡 길이만 관찰합니다. 지금은 있는 그대로.', durationSec: 90 },

  // 바디
  { id: 'body-1', category: '바디', title: '어깨 풀기', body: '어깨를 귀에 닿을 만큼 끌어올린 뒤 천천히 내리며 감각 변화를 느껴보세요.', durationSec: 40 },
  { id: 'body-2', category: '바디', title: '턱 이완', body: '턱의 힘을 0부터 10까지 점수로 느끼고, 한 번에 30%씩 부드럽게 내립니다.', durationSec: 45 },
  { id: 'body-3', category: '바디', title: '발바닥 감각', body: '발끝, 발뒤꿈치, 발바닥의 압박을 5초씩 확인하며 현재 위치를 느끼세요.', durationSec: 50 },
  { id: 'body-4', category: '바디', title: '5초 바디 스캔', body: '머리에서 발끝까지 한 번씩 스캔하듯 가장 긴장된 부위를 한곳씩 확인하세요.', durationSec: 60 },
  { id: 'body-5', category: '바디', title: '등 자세 리셋', body: '어깨 뼈를 고르게 눌러앉히고 허리 곡선을 부드럽게 정렬하세요.', durationSec: 45 },

  // 감정 라벨링
  { id: 'emotion-1', category: '감정 라벨링', title: '감정 한 단어', body: '지금 느끼는 감정을 한 단어로 이름 붙이세요. 이름만 붙이고 평가하지 않기.', durationSec: 30 },
  { id: 'emotion-2', category: '감정 라벨링', title: '감정 강도', body: '강도를 1~5로 표현하고, 현재 내 몸에서 감정이 드는 부분을 함께 느껴보세요.', durationSec: 45 },
  { id: 'emotion-3', category: '감정 라벨링', title: '감정과 판단 분리', body: '‘좋다/나쁘다’ 판단 없이 감정을 감정으로만 관찰해보세요.', durationSec: 50 },
  { id: 'emotion-4', category: '감정 라벨링', title: '감정이 지나감', body: '지금 감정이 고정된 게 아니라 지나가는 상태임을 30초만 관찰하세요.', durationSec: 30 },
  { id: 'emotion-5', category: '감정 라벨링', title: '불안 문장', body: '“나는 불안을 느끼고 있지만, 지금 이 순간은 안전하다.” 한 줄 읽기.', durationSec: 40 },

  // 생각 디퓨전
  { id: 'thought-1', category: '생각 디퓨전', title: '생각을 라디오로', body: '지나가는 생각을 라디오 채널 소음처럼 느끼고, 라디오 소리가 약해지는 장면을 떠올려요.', durationSec: 60 },
  { id: 'thought-2', category: '생각 디퓨전', title: '한 문장 태그', body: '현재 반복되는 생각에 “계획”, “걱정”, “비교”처럼 1단어 태그만 붙입니다.', durationSec: 50 },
  { id: 'thought-3', category: '생각 디퓨전', title: '마음 칠판', body: '생각이 떠오르면 칠판의 글자로 쓰인다고 상상하고, 지우개로 한 글자씩 지우세요.', durationSec: 60 },
  { id: 'thought-4', category: '생각 디퓨전', title: '멈추기 10초', body: '“지금”으로 시작해 단어 10초간 반복, 생각과 거리 두기 연습입니다.', durationSec: 30 },
  { id: 'thought-5', category: '생각 디퓨전', title: '생각이 곧 현실 아님', body: '생각은 예측일 뿐 사실이 아님을 한 번만 천천히 되뇌세요.', durationSec: 45 },

  // 감각 리셋
  { id: 'sense-1', category: '감각 리셋', title: '소리 3개', body: '주변 소리를 3개 골라 이름붙이기: 근처/멀리/어느 쪽인지 구분.', durationSec: 45 },
  { id: 'sense-2', category: '감각 리셋', title: '시야 넓히기', body: '중심 시야에서 벗어나 주변 5곳의 물체 이름을 찾아보며 시야를 넓혀보세요.', durationSec: 50 },
  { id: 'sense-3', category: '감각 리셋', title: '온도 찾기', body: '공기 온도, 손의 촉감, 팔꿈치의 온도를 20초씩 확인하세요.', durationSec: 45 },
  { id: 'sense-4', category: '감각 리셋', title: '냄새 하나', body: '입안, 컵, 책상, 공기 중 향기 하나를 짚고 10초 머무르세요.', durationSec: 30 },
  { id: 'sense-5', category: '감각 리셋', title: '움직임 느끼기', body: '팔 한 번 휘두르고 다시 멈춰, 움직임 시작-중간-끝 감각을 인식하세요.', durationSec: 40 },

  // 가치/의도
  { id: 'value-1', category: '가치/의도', title: '다음 5분 의도', body: '다음 5분 안에 가장 중요한 한 가지를 정하세요. 단어 1개로 말해보세요.', durationSec: 35 },
  { id: 'value-2', category: '가치/의도', title: '좋은 전환 한마디', body: '이전 행동에서 다음 행동으로 전환하며 “지금은 전환 중”이라고 말하세요.', durationSec: 45 },
  { id: 'value-3', category: '가치/의도', title: '내가 지키는 가치', body: '방금 선택을 “안전”, “배려”, “집중” 중 하나와 연결해보세요.', durationSec: 50 },
  { id: 'value-4', category: '가치/의도', title: '작은 시작', body: '오늘 집중이 막히던 일을 30초만 시작하기로 정하고 움직임 하나를 하세요.', durationSec: 30 },
  { id: 'value-5', category: '가치/의도', title: '다시 시작 문구', body: '“지금은 완벽이 아니라 돌아오기” 한 문장으로 현재 흐름을 정리하세요.', durationSec: 40 }
];
