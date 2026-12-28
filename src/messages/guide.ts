import type { Locale } from '@/lib/directory/types';

type Copy = Record<Locale, string>;
type Example = { date: string; appStoreId: string; reading: Copy };
type Scene = {
  id: string;
  label: Copy;
  question: Copy;
  examples: [Example, Example];
  takeaway: Copy;
};

// The dates pin each interpretation to a specific report, even if the app changes later.
export const scenes: Scene[] = [
  {
    id: 'side-by-side',
    label: { ko: '나란히 보기', en: 'Side by side' },
    question: {
      ko: '두 가지 일을 오가려면 어떤 설명을 찾아야 할까요?',
      en: 'Which two things can you see at once?',
    },
    examples: [
      {
        date: '2026-11-23',
        appStoreId: '6809787936',
        reading: {
          ko: '다음 문서를 고르면서 지금 듣는 문서를 조작하고 싶다면 라이브러리와 플레이어를 나란히 보여 준다는 설명이 유용해요. 문서 두 개를 동시에 여는 기능까지는 이 문구로 알 수 없어요.',
          en: 'If you want to pick the next document while controlling the one you are listening to, look for the library beside the player. This tells us nothing about opening two documents together.',
        },
      },
      {
        date: '2026-11-20',
        appStoreId: '284444548',
        reading: {
          ko: '악보를 보며 답을 고르고 건반을 짚는 연습이라면 세 영역이 모두 보여야 해요. 이 공지는 펼쳤을 때 악보와 답안, 건반이 나란히 놓인다고 구체적으로 밝혔어요.',
          en: 'An ear training exercise can involve reading the staff, choosing an answer and using the keyboard. The note names all three and says they share the unfolded screen.',
        },
      },
    ],
    takeaway: {
      ko: '공지에 나란히 놓이는 항목이 구체적으로 적혀 있는지 보세요. 한 앱 안의 두 영역을 함께 보는 기능과 서로 다른 앱을 동시에 여는 기능은 따로 확인해야 해요.',
      en: 'Look for the names of the panes. A split layout inside one app leaves a separate question open. Can you run that app alongside another one?',
    },
  },
  {
    id: 'displays',
    label: { ko: '안팎 화면', en: 'Inner and outer screens' },
    question: {
      ko: '안쪽 화면을 꽉 채우면 접어서도 쓸 수 있을까요?',
      en: 'Does filling the inner screen tell you what happens when folded?',
    },
    examples: [
      {
        date: '2026-11-23',
        appStoreId: '6738534883',
        reading: {
          ko: '이 버전에서 전체 화면을 쓸 수 있다고 밝힌 조건은 완전히 펼쳤을 때예요. 접힌 상태는 후속 업데이트로 예고했어요. 접어서 조작할 계획이라면 이후 버전의 공지도 확인하세요.',
          en: 'This version offered full screen when unfolded. The developer put folded support in a future update. Check later notes before relying on the controls with the device closed.',
        },
      },
      {
        date: '2026-11-20',
        appStoreId: '6779939767',
        reading: {
          ko: '게임은 안쪽 화면을 채우고, 앱 자체의 메뉴 등은 양쪽 화면에 맞춘다고 구분했어요. 바깥 화면에서 메뉴를 여는 것과 게임을 계속 플레이하는 것은 다른 질문이에요.',
          en: 'The note separates games filling the inner screen from the player’s own interface fitting both displays. Opening the menu on the outside and continuing a game there are separate questions.',
        },
      },
    ],
    takeaway: {
      ko: '밖에서 자주 쓸 화면이 메뉴인지, 실제 조작 화면인지 먼저 정해 보세요. 공지에서 그 화면과 기기 상태를 함께 명시한 대목을 찾으면 지원 범위가 분명해져요.',
      en: 'Decide which screen matters outside, such as the menu or the actual controls. Then look for a sentence that names both that screen and the device position.',
    },
  },
  {
    id: 'transition',
    label: { ko: '접고 펼치기', en: 'Folding and unfolding' },
    question: {
      ko: '화면이 바뀌어도 하던 작업이 이어질까요?',
      en: 'Will your work survive the transition?',
    },
    examples: [
      {
        date: '2026-11-23',
        appStoreId: '6821991160',
        reading: {
          ko: '접거나 펼칠 때 크기와 방향에 맞춰 키보드가 조정된다고 설명해요. 입력 도중이라면 키보드 배치 외에 조합 중인 한글과 커서 위치도 살펴보세요.',
          en: 'The keyboard adjusts to the screen size and orientation as you fold. If you type in Korean, check an unfinished syllable and the cursor position as well as the key layout.',
        },
      },
      {
        date: '2026-11-23',
        appStoreId: '6502886443',
        reading: {
          ko: '알람과 달력을 나란히 놓고 접거나 펼치거나 회전할 때 재배치한다고 밝혔어요. 날짜를 고르던 중 화면을 바꿔도 같은 날짜가 선택돼 있는지는 별도로 확인할 점이에요.',
          en: 'The alarm and calendar appear together and rearrange when you fold, unfold or rotate. One detail to try is whether a date you just selected stays selected.',
        },
      },
    ],
    takeaway: {
      ko: '접기 전의 입력값이나 선택 항목을 기억해 두고 한 번에 한 동작만 해 보세요. 접기와 회전을 따로 시도하면 어느 순간에 작업이 끊겼는지 설명하기 쉬워요.',
      en: 'Note a draft or selection before changing the display. Try folding and rotating separately so you can describe exactly when a selection or draft disappears.',
    },
  },
  {
    id: 'half-open',
    label: { ko: '반쯤 펼치기', en: 'Half open' },
    question: {
      ko: '책상에 세웠을 때 화면과 조작이 어떻게 달라질까요?',
      en: 'What changes when you prop the device up?',
    },
    examples: [
      {
        date: '2026-11-23',
        appStoreId: '6828963028',
        reading: {
          ko: '반쯤 펼치면 시계와 조작부가 양쪽으로 나뉘고 접히는 부분은 비워 둔다고 밝혔어요. 여러 사람이 시간을 보면서 한 사람이 타이머를 조작할 때 눈여겨볼 배치예요.',
          en: 'Half open, the clock and controls occupy opposite sides and leave the fold clear. That arrangement matters when a group watches the time while one person operates the timer.',
        },
      },
      {
        date: '2026-11-20',
        appStoreId: '6807421454',
        reading: {
          ko: '책처럼 세워 두면 쉬고 눕히면 다음 세트가 시작된다고 설명해요. 여기서는 기기를 놓는 방식 자체가 운동 순서를 바꾸는 입력이에요.',
          en: 'The note describes a rest when the phone stands like a book and the next set starting when it lies flat. Moving the device is itself a way to control the session.',
        },
      },
    ],
    takeaway: {
      ko: '세워 둔 채 버튼을 누르는 기능이 필요한지, 자세를 바꾸면 다음 단계로 넘어가길 원하는지 구분해 보세요. 두 공지 모두 정확한 작동 각도까지 밝히지는 않았어요.',
      en: 'Decide whether you need controls you can tap while the phone stands still or an action triggered by moving it. Neither announcement gives an exact trigger angle.',
    },
  },
  {
    id: 'camera-audio',
    label: { ko: '촬영과 녹음', en: 'Photo and audio' },
    question: {
      ko: '기기를 세워 두면 손이 닿는 곳에 조작부가 있을까요?',
      en: 'Where are the controls when you put the phone down?',
    },
    examples: [
      {
        date: '2026-11-23',
        appStoreId: '6768040383',
        reading: {
          ko: '카메라에서 가져온 사진을 밖에서 고를 때는 접은 상태에서도 사진을 보고 조작할 수 있다는 안내가 유용해요. 사진 한 장을 확대한 뒤 펼쳐 보세요. 같은 부분을 계속 보여 주는지는 공지에 나와 있지 않아요.',
          en: 'For reviewing shots on the go, the developer says you can view and control photos folded or open. Zoom in on one detail and unfold. The note leaves open whether that detail stays in view.',
        },
      },
      {
        date: '2026-11-23',
        appStoreId: '325307477',
        reading: {
          ko: '소리를 측정하며 화면을 세워 둘 때는 조작부의 위치가 중요해요. 이 공지는 북·텐트 자세를 포함해 네 가지 상태에 맞추고 조작부를 측면에 둔다고 밝혔어요. 원하는 측정 도구를 열고 어느 쪽에서 손을 뻗기 편한지 살펴보세요.',
          en: 'When watching a meter on a desk, placement matters. The note names four positions including book and tent, with controls along the side. Open the meter you use and check which edge is easier to reach.',
        },
      },
    ],
    takeaway: {
      ko: '사진을 고르는 데는 접은 채 할 수 있는 동작을, 장시간 수치를 보려면 기기를 놓는 자세와 버튼 위치를 먼저 확인하세요.',
      en: 'For picking photos, look for actions available when closed. For hands-free monitoring, check the resting position and which edge holds the controls.',
    },
  },
  {
    id: 'browse-lists',
    label: { ko: '목록 탐색', en: 'Browsing lists' },
    question: {
      ko: '목록이 넓어지면 상세 정보도 옆에 열릴까요?',
      en: 'Will a wider list keep the details in view?',
    },
    examples: [
      {
        date: '2026-11-23',
        appStoreId: '1488937601',
        reading: {
          ko: '여러 컴퓨터 중 한 대를 찾을 때는 긴 호스트 이름이 잘 보이는지 확인하세요. 목록과 호스트 화면이 화면 너비에 맞춰진다는 설명은 두 화면을 동시에 띄운다는 약속까지 담고 있지는 않아요.',
          en: 'When choosing between computers, check how much of a long host name stays visible. The listing says both the list and host screens adapt to the width. It leaves simultaneous display unspecified.',
        },
      },
      {
        date: '2026-11-23',
        appStoreId: '6744274650',
        reading: {
          ko: '레시피 여러 개를 훑고 싶다면 안쪽 화면에 여러 열을 배치한다고 밝힌 이 사례를 보세요. 레시피를 하나 선택한 뒤 재료를 읽으면서 옆에 다른 후보도 남는지 확인해 보세요.',
          en: 'If you scan several recipes at a time, the note explicitly describes multiple columns on the inner display. Open one recipe to check whether other options remain visible while you read the ingredients.',
        },
      },
    ],
    takeaway: {
      ko: '목록에서 하나를 선택한 다음 다른 항목으로 바꿔 보세요. 뒤로 가야 하는지, 목록 위치가 그대로인지가 반복 탐색에 드는 수고를 결정해요.',
      en: 'Pick one entry, then another. Check whether you need to go back and whether the list remembers your place.',
    },
  },
  {
    id: 'context',
    label: { ko: '기록과 수치', en: 'Data in context' },
    question: {
      ko: '숫자를 보면서 그 배경도 함께 살펴볼 수 있을까요?',
      en: 'Can you see what sits behind a number?',
    },
    examples: [
      {
        date: '2026-11-23',
        appStoreId: '6822681002',
        reading: {
          ko: '하루를 돌아볼 때 수치가 어느 시점에 바뀌었는지 보고 싶다면, 펼쳤을 때 하루 기록을 수치 곁에 보여 준다는 대목을 참고하세요. 지난 날짜를 골라도 두 영역이 함께 바뀌는지 살펴보세요.',
          en: 'To put a reading in context, the note says the day appears beside your reserve when unfolded. Select a previous day and see if both panes update together.',
        },
      },
      {
        date: '2026-11-20',
        appStoreId: '6766557247',
        reading: {
          ko: '항공사를 운영하는 게임에서는 노선의 위치를 보며 항공사 정보를 읽을 수 있도록 지도와 항공사 화면을 나란히 둬요. 항공사를 전환해도 보던 지도의 확대 수준이 유지되는지는 따로 확인하세요.',
          en: 'In this airline simulation the map and airline sit side by side, useful for locating a route while reading company information. Check whether switching airlines preserves the map zoom.',
        },
      },
    ],
    takeaway: {
      ko: '나란히 보이는 화면 중 한쪽의 날짜나 대상을 바꿔 보세요. 반대편도 같은 대상으로 바뀌는지 확인하면 서로 다른 시점의 정보를 혼동할 가능성이 줄어요.',
      en: 'Change the date or selection in one pane. Check that the other pane follows before comparing information across the two.',
    },
  },
  {
    id: 'reference',
    label: { ko: '참조와 편집', en: 'Reference and editing' },
    question: {
      ko: '손을 자주 떼지 않고 다음 단계로 넘어갈 수 있을까요?',
      en: 'Can you move to the next step without shifting your grip?',
    },
    examples: [
      {
        date: '2026-11-20',
        appStoreId: '1236657805',
        reading: {
          ko: '큐브를 돌리며 공식을 참고할 때 안쪽 화면의 두 열 배치는 한 번에 여러 공식을 훑는 데 유용해요. 긴 회전 기호가 줄을 넘는지, 자주 쓰는 두 공식을 동시에 볼 수 있는지 확인해 보세요.',
          en: 'Two columns on the inner screen can help you scan several cube algorithms. Check if longer move sequences wrap and whether both patterns you use fit at once.',
        },
      },
      {
        date: '2026-11-20',
        appStoreId: '775737172',
        reading: {
          ko: '문장을 쓰다가 기울기를 자주 바꾼다면 각도에 따라 편집 화면을 맞춘다는 안내가 도움이 돼요. 짧은 문장 가운데에 커서를 놓고 각도를 바꾼 뒤 바로 이어서 입력할 수 있는지 보세요.',
          en: 'For writing at different angles, the developer describes an editor that adapts as you change the angle. Place the cursor inside a sentence, change the angle and see if typing resumes in the same spot.',
        },
      },
    ],
    takeaway: {
      ko: '읽는 작업이라면 스크롤 없이 보이는 분량을, 편집하는 작업이라면 자세를 바꾼 뒤 다시 눌러야 하는 횟수를 기준으로 비교해 보세요.',
      en: 'For reference, compare how much fits without scrolling. For editing, count the taps you need to resume work after changing position.',
    },
  },
];
