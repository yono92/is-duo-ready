import type { Locale } from '@/lib/directory/types';

type Copy = Record<Locale, string>;
type Reading = {
  slug: string;
  short: Copy;
  title: Copy;
  intro: Copy;
  decision: Copy;
  cases: { id: string; name: string; headline: Copy; body: Copy; limit: Copy }[];
  steps: Copy[];
  conclusion: Copy;
};

const copy = (ko: string, en: string) => ({ ko, en });

// Every case is paired with an individual entry in this dated report.
export const issueDate = '2026-12-28';
export const readings: Reading[] = [
  {
    slug: 'travel',
    short: copy('여행과 예약', 'Travel'),
    title: copy(
      '예약하다 폰을 접으면 입력한 내용은 남을까?',
      'Will your travel details survive a fold?',
    ),
    intro: copy(
      '여행 날짜를 고르고 가격을 환산한 다음, 걸어가면서 지도를 다시 여는 상황을 떠올려 보세요. 세 앱 모두 듀오를 지원하지만, 이 중 접어도 어떤 값이 남는지 정확히 적은 앱은 하나였습니다.',
      'Pick your travel dates, convert a price and check the route on your way out. All three apps confirm Duo support. Only one of the three notes specifies exactly which values stay in place through a fold.',
    ),
    decision: copy(
      '금액과 통화를 그대로 두고 화면을 바꾸려면 Currenzy의 설명이 가장 구체적입니다. 예약과 길 찾기에서는 출발 전 한 번씩 아래 동작을 확인해 두세요.',
      'Currenzy gives the clearest commitment about keeping an amount and currency pair. For booking and route planning, try these steps once before leaving.',
    ),
    cases: [
      {
        id: '719162125',
        name: 'Currenzy',
        headline: copy('입력한 금액과 통화를 유지해요', 'The amount and currencies carry over'),
        body: copy(
          '펼친 화면에서 즐겨찾기와 계산기를 함께 볼 수 있습니다. 앱은 접거나 펼칠 때 통화 조합과 입력 금액도 유지한다고 명시합니다. 여러 가격표를 번갈아 볼 때 통화를 매번 다시 고르는 번거로움을 덜 수 있는 부분입니다.',
          'The unfolded layout puts bookmarks beside the converter. The developer explicitly says the amount and currencies carry over in either direction. This is useful when switching between several price tags in the same pair of currencies.',
        ),
        limit: copy(
          '입력값과 계산 결과를 구분하세요. 여기서 유지된다고 밝힌 것은 입력한 금액과 선택한 통화입니다.',
          'Distinguish your input from the calculated result. The promise covers the amount you typed and the currencies you chose.',
        ),
      },
      {
        id: '681752345',
        name: 'Trip.com',
        headline: copy(
          '접거나 펼친 상태에서 예약할 수 있어요',
          'Booking is available on both screens',
        ),
        body: copy(
          '숙소 목록에서 날짜와 인원을 고른 뒤 상세 화면으로 들어가 보세요. 트립닷컴은 두 상태에서 예약을 지원한다고 설명합니다. 여행을 같이 가는 사람에게 객실을 보여 주려고 화면을 펼칠 때 중요한 건 방금 고른 조건이 그대로 적용되는지입니다.',
          'Select dates and a party size, then open a room listing. Trip.com describes booking on either display. When you unfold to show someone a room, check whether the price still reflects the dates and party size you chose.',
        ),
        limit: copy(
          '객실 옵션이나 결제 단계의 임시 입력까지 보존하는지는 명시하지 않았습니다. 결제 전 검색 화면에서만 비교하세요.',
          'The note leaves room options and payment drafts unspecified. Compare on the search screen before checkout.',
        ),
      },
      {
        id: '311867728',
        name: '네이버지도 · NAVER Map',
        headline: copy('화면 크기에 맞춰 지도를 조정해요', 'The layout adapts to the display size'),
        body: copy(
          '크기에 맞게 조정한다는 안내가 있습니다. 지도는 화면에 보이는 면적이 달라져도 확대 수준은 같을 수 있습니다. 역 출구 하나를 가운데 두고 펼쳐서 출구 위치와 거리 눈금을 각각 보면 무엇이 달라졌는지 구분하기 쉽습니다.',
          'The release notes describe optimization for different screen sizes. A map can show more area without changing zoom. Center one station exit before unfolding, then compare its position and the distance scale separately.',
        ),
        limit: copy(
          '지도 중심, 검색 목록 위치, 길 안내 화면이 모두 유지된다고 적혀 있지는 않습니다.',
          'The note makes no specific promise about the center point, position in a result list or active directions.',
        ),
      },
    ],
    steps: [
      copy(
        '임의의 금액과 통화를 고르고 두 번 접었다 펼친 뒤 입력값을 비교했어요.',
        'I chose a sample amount and currencies, folded twice and compared the inputs.',
      ),
      copy(
        '예약 검색 화면에서 숙박 날짜와 인원이 그대로인지 확인했어요.',
        'I checked the dates and party size on a booking search.',
      ),
      copy(
        '출발 전에 지도 중심과 거리 눈금을 따로 비교했어요.',
        'I compared map center and distance scale before leaving.',
      ),
    ],
    conclusion: copy(
      '일정이나 요금이 달라 보이면 총액보다 날짜와 인원부터 다시 보세요. 화면 배치가 바뀐 것과 검색 조건이 바뀐 것을 구분하는 가장 빠른 방법입니다.',
      'If a price looks different, compare dates and party size first. That separates a change in layout from a change in the search itself.',
    ),
  },
  {
    slug: 'writing',
    short: copy('글쓰기와 편집', 'Writing'),
    title: copy(
      '초고 쓰기, 순서 바꾸기, 미리보기엔 어떤 앱이 맞을까?',
      'Which layout fits drafting, rearranging or previewing?',
    ),
    intro: copy(
      '같은 글 한 편이라도 기차에서는 문장을 쓰고, 책상에서는 문단 순서를 바꾸고, 마지막에는 두 화면을 비교합니다. 넓은 화면의 이점을 찾기 위해 세 가지 작업에 맞는 공식 설명을 골랐습니다.',
      'A single draft might involve writing on the train, rearranging sections at a desk and comparing the result with a preview. Each task calls for a different kind of extra space.',
    ),
    decision: copy(
      '문장을 이어 쓰려면 cyberWriter, 글의 구조를 바꾸려면 Scrivener를 먼저 보세요. 편집한 결과를 옆에서 확인하는 방식은 위젯 편집기 Widgy가 명확하게 보여 줍니다.',
      'Look at cyberWriter to resume a paragraph and Scrivener to reorganize a draft. Widgy, a widget editor, illustrates what a separate preview pane can do.',
    ),
    cases: [
      {
        id: '6791346340',
        name: 'cyberWriter',
        headline: copy('다시 읽을 위치를 찾는 시간을 줄이려면', 'Resume a paragraph'),
        body: copy(
          '이 앱은 접을 때 편집 위치를 유지하고 도구 막대를 옆으로 옮긴다고 설명합니다. 긴 글 중간에 메모를 끼워 넣는 경우에는 한 줄에 더 많은 글자가 보이는 것보다 같은 곳에서 곧바로 이어 쓰는 편이 유용합니다.',
          'The developer describes retaining the editing position and moving the toolbar to the side. When inserting a note halfway through a long draft, resuming the same sentence can matter more than fitting extra characters on a line.',
        ),
        limit: copy(
          '편집 위치와 아직 조합 중인 한글은 별개입니다. 완성한 글자와 입력 중인 글자를 따로 확인해 보세요.',
          'The editing position and an unfinished Korean syllable are separate details. Try a completed character and one still being composed.',
        ),
      },
      {
        id: '972387337',
        name: 'Scrivener',
        headline: copy('원고 전체의 구조를 보려면', 'See the structure of a draft'),
        body: copy(
          '공지는 펼친 상태에서 코르크보드에 접근할 수 있다고 구체적으로 적고 있습니다. 짧은 제목을 붙인 장면 세 개를 만든 뒤 두 번째 장면을 앞으로 옮기는 상황에 맞습니다. 선택한 장면이 본문의 어느 위치인지 확인해 보세요.',
          'The note specifically names access to the corkboard when unfolded. Give three scenes short titles and try moving the second one to the front. Check which part of the manuscript corresponds to the selected scene.',
        ),
        limit: copy(
          '접은 상태에서도 같은 보드를 그대로 쓸 수 있다는 설명은 없습니다.',
          'The announcement specifies the unfolded position. It leaves corkboard access when folded open to verification.',
        ),
      },
      {
        id: '1524540481',
        name: 'Widgy',
        headline: copy('수정과 확인을 나란히 하려면', 'Keep the result in sight'),
        body: copy(
          '위젯을 만들 때 편집기와 미리보기가 접히는 선을 기준으로 나뉩니다. 글자 크기를 한 단계 바꾸고 미리보기에서 줄이 넘어가는지 보면 두 영역을 동시에 쓰는 이점을 알 수 있습니다.',
          'The widget editor and preview sit on opposite sides of the fold. Change the font size by one step and watch where the line wraps. This is a concrete reason to keep both panes in view.',
        ),
        limit: copy(
          '이 사례는 위젯 제작에 해당합니다. 다른 글쓰기 앱의 미리보기나 두 앱의 동시 실행은 따로 확인해야 합니다.',
          'This example covers widget design. A preview in a writing app or running two apps together requires separate evidence.',
        ),
      },
    ],
    steps: [
      copy(
        '연습용 초고의 중간에 커서를 두고 접은 뒤 같은 곳에 입력되는지 확인했어요.',
        'I placed the cursor in a sample draft and checked where typing resumed.',
      ),
      copy(
        '펼쳐서 원고 순서를 바꾸고 접었을 때 선택한 장면을 확인했어요.',
        'I reordered scenes while unfolded and checked the selection after folding.',
      ),
      copy(
        '편집 화면을 떠나지 않고 변경 결과를 볼 수 있는지 확인했어요.',
        'I checked whether I could see the result without leaving the editor.',
      ),
    ],
    conclusion: copy(
      '자주 멈추는 지점을 기준으로 고르세요. 자리를 잃어버리면 위치 유지가, 화면을 왕복한다면 옆에 남는 미리보기가 먼저입니다.',
      'Choose for the interruption that costs you most. Losing your place points to continuity. Repeatedly switching views points to a persistent preview.',
    ),
  },
  {
    slug: 'playback',
    short: copy('음악과 영상', 'Audio and video'),
    title: copy(
      '티빙·멜론·팟캐스트, 펼치면 재생 목록도 같이 보일까?',
      'Which players keep browsing in view while you listen?',
    ),
    intro: copy(
      '영상을 크게 보는 것과 다음 회차를 고르는 일은 다릅니다. 같은 지원 확인 표시가 붙은 앱 네 개를 재생 화면, 목록, 접기 전환이라는 세 기준으로 읽었습니다.',
      'Watching a larger picture and picking the next episode are separate tasks. We compared four confirmed apps on playback, browsing and what happens during a fold.',
    ),
    decision: copy(
      '재생 화면과 다른 탭을 함께 보는 것이 목적이라면 Pocket Casts가 조건을 가장 구체적으로 적었습니다. 저장한 영상의 가로 재생과 화면 전환에는 zFuse의 공지가 더 직접적입니다.',
      'Pocket Casts spells out when the player can sit beside another tab. For a saved video in landscape, zFuse addresses playback and display changes more directly.',
    ),
    cases: [
      {
        id: '414834813',
        name: 'Pocket Casts',
        headline: copy('두 영역이 보이려면 창 너비도 중요해요', 'Window width matters'),
        body: copy(
          '도움말은 iOS 27.1 이상에서 펼친 창이 충분히 넓을 때 재생 화면과 탭을 나란히 보고, 접으면 기본 배치로 돌아간다고 설명합니다. 펼쳐도 한 영역만 보인다면 먼저 창이 화면을 얼마나 차지하는지 확인하세요.',
          'The help article describes the player next to a tab on iOS 27.1 or later when the unfolded window is wide enough. Folding returns to the standard layout. If you see one pane, check how much width the window has.',
        ),
        limit: copy(
          '27.1은 운영체제 조건입니다. 앱의 지원 버전 번호로 입력하지 마세요.',
          '27.1 refers to the operating system. The source does not give an app version.',
        ),
      },
      {
        id: '1009747025',
        name: 'zFuse',
        headline: copy(
          '가로 재생과 안팎 전환을 따로 확인하세요',
          'Test landscape and folding separately',
        ),
        body: copy(
          '가로 재생, 분할 배치, 안팎 화면 전환을 구분해 공지했습니다. 먼저 펼친 채 회전하고, 원래 방향으로 되돌린 다음 접어 보세요. 자막이나 재생 막대가 움직인 계기를 한 번에 하나씩 확인할 수 있습니다.',
          'The note names landscape playback, split layout and switching displays. Rotate once while open, restore the original orientation and then fold. This isolates what caused the subtitles or controls to move.',
        ),
        limit: copy(
          '분할된 두 영역에 어떤 항목을 담는지까지 명시하지는 않았습니다.',
          'The note leaves the contents of the two panes unspecified.',
        ),
      },
      {
        id: '415597317',
        name: '멜론 · Melon',
        headline: copy('듀오용 화면은 확인됐어요', 'A Duo layout is documented'),
        body: copy(
          '업데이트에는 듀오 대응 화면이 적용됐다고 적혀 있습니다. 노래를 재생하고 가사 화면에서 다음 곡 목록을 열어 보세요. 두 영역이 함께 남는지, 하나가 다른 쪽을 덮는지에 따라 다음 곡을 고르는 과정이 달라집니다.',
          'The update confirms a Duo layout. Open lyrics during a song, then bring up the queue. Whether one replaces the other changes how many steps it takes to pick the next track.',
        ),
        limit: copy(
          '가사와 목록의 동시 표시는 이 공지만으로 확정할 수 없습니다.',
          'The note does not establish simultaneous lyrics and queue display.',
        ),
      },
      {
        id: '400101401',
        name: 'TVING',
        headline: copy(
          '기획전 수록과 영상 비율은 따로 보세요',
          'A collection entry leaves video framing open',
        ),
        body: copy(
          'Apple의 듀오 앱 기획전에 포함됐습니다. 실제로 자주 볼 콘텐츠를 골라 화면을 펼친 뒤 영상 가장자리, 자막 마지막 줄, 회차 선택 메뉴를 순서대로 보세요. 영상 원본의 비율과 앱 메뉴가 차지하는 공간을 따로 판단할 수 있습니다.',
          'Apple included TVING in its Duo collection. Open a familiar program and check the picture edges, the last line of subtitles and the episode menu in turn. This helps separate the original video framing from space taken up by controls.',
        ),
        limit: copy(
          '기획전에는 자막 위치나 회차 목록 배치, 적용 버전이 적혀 있지 않습니다.',
          'The collection specifies neither caption placement nor the episode layout or release version.',
        ),
      },
    ],
    steps: [
      copy(
        '재생 중 다른 탭으로 이동해도 조작부가 남는지 확인했어요.',
        'I checked whether playback controls stayed visible on another tab.',
      ),
      copy(
        '회전과 접기를 따로 시도하고 재생 위치를 비교했어요.',
        'I tested a rotation and a fold separately and compared playback position.',
      ),
      copy(
        '자막이나 가사를 켜고 마지막 줄과 메뉴가 겹치는지 살폈어요.',
        'I checked whether the menu obscured the last line of subtitles or lyrics.',
      ),
    ],
    conclusion: copy(
      '화면이 꽉 찬다는 표현만으로 재생 중 탐색이 편해질지는 알 수 없습니다. 다음 회차를 고르거나 노래를 바꿀 때 돌아가기 버튼을 몇 번 누르는지 비교해 보세요.',
      'A full picture says little about browsing during playback. Count the times you have to go back when picking the next episode or song.',
    ),
  },
];

export function readingBySlug(slug: string) {
  return readings.find((item) => item.slug === slug);
}
export function readingForApp(id: string | undefined) {
  return readings.find((item) => item.cases.some((example) => example.id === id));
}
