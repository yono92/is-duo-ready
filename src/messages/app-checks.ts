import type { coreApps } from '@/lib/directory/core-apps';
import type { Locale } from '@/lib/directory/types';

// Questions for the reader. These are not observations or support evidence.
type Check = Record<Locale, { question: string; steps: string }>;
export const appChecks: Partial<Record<keyof typeof coreApps, Check>> = {
  '1003139529': {
    ko: {
      question: '사이즈 표를 열면 고른 옷이 계속 보일까요?',
      steps:
        '한 상품의 사이즈 표를 열고 펼친 뒤 표를 닫아 보세요. 색상 선택과 사진 순번이 유지되는지 보세요.',
    },
    en: {
      question: 'Can you keep the garment in view beside the size chart?',
      steps: 'Open a size chart, unfold, then close it. Check the color and current photo.',
    },
  },
  '1017492454': {
    ko: {
      question: '재생 대기열을 펼쳐도 듣던 부분이 이어질까요?',
      steps:
        '노래 중간에 다음 곡 목록을 열고 접어 보세요. 재생 시간과 대기열 위치를 따로 비교하세요.',
    },
    en: {
      question: 'Will the queue stay in place while a song plays?',
      steps:
        'Open the queue mid-song and fold. Compare elapsed time and your place in the queue separately.',
    },
  },
  '1070715498': {
    ko: {
      question: '매장을 바꿔도 재고를 찾던 상품이 남을까요?',
      steps:
        '상품 하나를 찾은 뒤 매장 목록에서 펼쳐 보세요. 매장과 상품명을 한눈에 확인할 수 있는지 보세요.',
    },
    en: {
      question: 'Does the product stay visible in the store picker?',
      steps:
        'Look up one item and unfold on the store list. Check whether you can see the item and the chosen location together.',
    },
  },
  '1080244833': {
    ko: {
      question: '장바구니에서 수량과 합계가 함께 보일까요?',
      steps: '장바구니 아래쪽의 수량을 바꾼 뒤 펼치고, 주문 전에 수량과 합계가 맞는지 확인하세요.',
    },
    en: {
      question: 'Can you see quantities and the cart total together?',
      steps:
        'Change a quantity near the bottom of the cart, unfold and compare the quantity and total before ordering.',
    },
  },
  '1084960428': {
    ko: {
      question: '다른 색을 봐도 선택한 옵션이 남을까요?',
      steps:
        '사진을 넘기다가 화면을 펼친 뒤 옵션 창을 여세요. 마지막으로 본 사진과 선택한 옵션을 비교하세요.',
    },
    en: {
      question: 'Does your color selection survive a change of display?',
      steps:
        'Swipe through photos and unfold. Open the options and compare the last photo with the selected color.',
    },
  },
  '1178872627': {
    ko: {
      question: '거래 내역의 조회 기간은 접어도 같을까요?',
      steps:
        '조회 기간을 짧게 설정하고 결과 중간에서 접으세요. 기간과 목록 위치를 비교하고 계좌 정보는 공유하지 마세요.',
    },
    en: {
      question: 'Will the date range stay selected in transaction history?',
      steps:
        'Set a short range and fold halfway down the results. Compare dates and scroll position. Keep account details private.',
    },
  },
  '1258016944': {
    ko: {
      question: '내역을 펼치면 선택한 날짜가 계속 보일까요?',
      steps:
        '거래 내역에서 날짜를 고른 뒤 펼쳐 보세요. 같은 날짜가 보이는지만 확인하고 화면은 공유하지 마세요.',
    },
    en: {
      question: 'Does history keep your chosen day visible?',
      steps:
        'Select a day in history and unfold. Check the selected day without sharing your screen.',
    },
  },
  '1445504255': {
    ko: {
      question: '메뉴 옵션을 고르다 접으면 선택이 남을까요?',
      steps:
        '메뉴 하나에서 추가 옵션을 고른 뒤 화면을 접으세요. 주문하지 않고 옵션과 표시 금액만 비교하세요.',
    },
    en: {
      question: 'Will the add-ons stay selected when you fold?',
      steps:
        'Choose an extra on one menu item and fold. Compare the selection and shown price without placing an order.',
    },
  },
  '1470181651': {
    ko: {
      question: '조회 조건을 고를 때 달력의 마지막 줄이 보일까요?',
      steps:
        '기간 선택 달력에서 월말 날짜를 고르고 펼쳐 보세요. 아래 버튼과 마지막 주가 겹치지 않는지 확인하세요.',
    },
    en: {
      question: 'Is the final week of the date picker visible?',
      steps:
        'Pick a date near month end and unfold. See if any buttons overlap the final week of the calendar.',
    },
  },
  '1485193566': {
    ko: {
      question: '예약 날짜를 바꾸면 인원수도 함께 보일까요?',
      steps:
        '매장 화면에서 인원과 날짜를 고르고 접어 보세요. 예약을 확정하기 전에 두 조건을 함께 볼 수 있는지 살펴보세요.',
    },
    en: {
      question: 'Can you see party size when changing the booking date?',
      steps:
        'Choose a party size and date, then fold. Check whether both details remain visible before confirming anything.',
    },
  },
  '1499598869': {
    ko: {
      question: '이용 내역을 접으면 월 선택이 유지될까요?',
      steps:
        '이전 달을 고른 뒤 화면을 접고 다시 펼치세요. 조회 월만 확인하고 결제 내역은 공유하지 마세요.',
    },
    en: {
      question: 'Does a statement keep its month selected?',
      steps:
        'Pick a previous month, fold and reopen. Check the month without sharing any purchase details.',
    },
  },
  '1536885649': {
    ko: {
      question: '영상을 펼치면 자막이 재생 막대와 겹칠까요?',
      steps:
        '자막이 있는 장면을 멈추고 화면을 펼치세요. 조작부를 켰을 때와 껐을 때 마지막 줄을 비교하세요.',
    },
    en: {
      question: 'Do captions overlap the playback controls when open?',
      steps:
        'Pause a captioned scene and unfold. Compare the last line with the controls visible and hidden.',
    },
  },
  '1554807824': {
    ko: {
      question: '혜택 목록에서 열었던 항목으로 돌아올까요?',
      steps:
        '혜택 목록 중간에서 한 항목을 열고 펼친 뒤 뒤로 가세요. 같은 곳으로 돌아오는지 확인하세요.',
    },
    en: {
      question: 'Does the benefits list remember your place?',
      steps: 'Open an offer halfway down the list, unfold and go back. Look for the same position.',
    },
  },
  '1599450372': {
    ko: {
      question: '화면을 바꾸면 안내 글의 끝까지 읽을 수 있을까요?',
      steps:
        '신분증을 표시하지 않고 이용 안내에서 펼쳐 보세요. 글자 확대 상태에서 문장과 하단 버튼이 겹치는지 살펴보세요.',
    },
    en: {
      question: 'Can you read the full instructions after unfolding?',
      steps:
        'Use the help screen without displaying an ID. Increase text size and check whether buttons obscure the instructions.',
    },
  },
  '304608425': {
    ko: {
      question: '펼친 화면에서 장소 목록과 지도를 같이 볼 수 있을까요?',
      steps:
        '지하철역 주변을 검색하고 목록에서 한 곳을 선택해 펼쳐 보세요. 선택한 핀과 목록 위치를 따로 살펴보세요.',
    },
    en: {
      question: 'Can you see search results and the map together?',
      steps:
        'Search near a station, select a place and unfold. Check the selected pin and list position separately.',
    },
  },
  '328813873': {
    ko: {
      question: '글을 쓰던 위치가 사진을 추가한 뒤에도 남을까요?',
      steps:
        '임시 글에 사진을 넣고 그 아래에 한 줄을 작성하세요. 화면을 펼친 뒤 같은 문장에서 입력이 이어지는지 확인하세요.',
    },
    en: {
      question: 'Does the draft keep your position below a photo?',
      steps:
        'Add a photo to a draft and type a line below it. Unfold and try continuing the same sentence.',
    },
  },
  '357484932': {
    ko: {
      question: '접었을 때 자주 쓰는 메뉴가 가려질까요?',
      steps:
        '첫 화면의 메뉴를 연 상태에서 접어 보세요. 마지막 항목과 닫기 버튼을 누를 수 있는지 확인하세요.',
    },
    en: {
      question: 'Are favorite shortcuts reachable when folded?',
      steps:
        'Open the home menu and fold. Check whether the last shortcut and the close button remain reachable.',
    },
  },
  '378084485': {
    ko: {
      question: '배달과 포장을 전환하면 선택한 가게가 남을까요?',
      steps:
        '가게 상세에서 펼쳐 두 주문 방식의 안내를 살펴보세요. 가게 이름과 최소 주문 금액을 함께 읽을 수 있는지 확인하세요.',
    },
    en: {
      question: 'Can you see the store name beside the order options?',
      steps:
        'Unfold on a store page and inspect delivery and pickup details. Check the name and minimum order together.',
    },
  },
  '395672275': {
    ko: {
      question: '사진을 확대했다가 접으면 같은 부분이 보일까요?',
      steps:
        '상품 사진에서 작은 표시를 확대하고 접으세요. 확대 배율과 선택한 사진 순번을 비교해 보세요.',
    },
    en: {
      question: 'Does a zoomed product detail stay in view?',
      steps: 'Zoom in on a small mark and fold. Check the zoom level and photo number.',
    },
  },
  '417698849': {
    ko: {
      question: '경로 선택 중에 접으면 대안 경로도 볼 수 있을까요?',
      steps:
        '출발 전에 경로 두 개를 비교하고 접어 보세요. 이동 시간과 지도 위 경로가 함께 표시되는지 살펴보세요.',
    },
    en: {
      question: 'Can you compare alternate routes while folded?',
      steps:
        'Before departure, compare two routes and fold. See if journey times and map routes remain visible together.',
    },
  },
  '431589174': {
    ko: {
      question: '펼친 화면에서 경로 목록과 예상 시간이 함께 보일까요?',
      steps:
        '정차한 상태에서 목적지를 검색한 뒤 화면을 펼치세요. 선택한 경로와 도착 예정 시간을 다시 확인하세요.',
    },
    en: {
      question: 'Are route options and arrival times visible together?',
      steps:
        'While parked, search for a destination and unfold. Check the selected route and its arrival time.',
    },
  },
  '454434967': {
    ko: {
      question: '펼쳐도 상품 비교를 하던 목록 위치가 유지될까요?',
      steps:
        '검색 결과의 한 상품을 열고 화면을 바꾼 뒤 뒤로 가세요. 같은 상품 근처로 돌아오는지 확인하세요.',
    },
    en: {
      question: 'Can you return to the same products after unfolding?',
      steps:
        'Open a search result, change displays and go back. Check whether you return near that product.',
    },
  },
  '464243977': {
    ko: {
      question: '미리보기를 펼치면 같은 페이지를 계속 읽을 수 있을까요?',
      steps:
        '미리보기가 있는 도서의 문장 하나를 기억하고 펼치세요. 페이지 번호보다 문장이 남아 있는지 먼저 확인하세요.',
    },
    en: {
      question: 'Can you continue reading a preview after unfolding?',
      steps:
        'Remember a sentence from a book preview and unfold. Find the sentence before comparing page numbers.',
    },
  },
  '466682252': {
    ko: {
      question: '음료 크기와 추가 옵션을 한 화면에서 볼 수 있을까요?',
      steps:
        '음료 옵션을 두 가지 고른 뒤 접어 보세요. 결제 전에 크기와 추가 선택 사항이 남아 있는지 확인하세요.',
    },
    en: {
      question: 'Can you see the drink size and extras on one screen?',
      steps: 'Choose two customizations and fold. Review the size and extras before paying.',
    },
  },
  '515173864': {
    ko: {
      question: '차량을 고르다 펼쳐도 대여 시간이 그대로일까요?',
      steps:
        '대여 시간대를 고른 뒤 지도를 펼쳐 보세요. 예약 전 시간과 선택한 차량 위치를 비교하세요.',
    },
    en: {
      question: 'Does the rental period stay selected on the map?',
      steps:
        'Choose a rental period and unfold the map. Compare the time and car location before reserving.',
    },
  },
  '543831532': {
    ko: {
      question: '가게 검색 필터가 접은 뒤에도 적용될까요?',
      steps: '검색 조건을 한 가지 고르고 펼쳤다가 접으세요. 필터 표시와 결과 목록을 비교하세요.',
    },
    en: {
      question: 'Do restaurant filters survive a fold?',
      steps: 'Choose one filter, unfold and close again. Compare the filter label and results.',
    },
  },
  '572462317': {
    ko: {
      question: '혜택 상세를 펼치면 사용 조건을 한 번에 읽을 수 있을까요?',
      steps:
        '공개 혜택 안내를 열고 화면을 펼쳐 보세요. 적용 기간과 제외 조건이 버튼에 가려지는지 확인하세요.',
    },
    en: {
      question: 'Are all offer conditions readable when open?',
      steps:
        'Unfold on a public offer. Check whether the validity dates and exclusions are hidden behind a button.',
    },
  },
  '582152066': {
    ko: {
      question: '메일을 열면 받은편지함도 옆에 남을까요?',
      steps:
        '개인 정보가 없는 안내 메일을 연 뒤 펼쳐 보세요. 본문을 읽으면서 다른 메일을 고를 수 있는지 살펴보세요.',
    },
    en: {
      question: 'Can the inbox stay beside an open message?',
      steps:
        'Open a non-sensitive newsletter and unfold. See whether you can pick another message while reading.',
    },
  },
  '585173084': {
    ko: {
      question: '사진 선택 중에 접으면 선택 개수가 달라질까요?',
      steps:
        '공유하지 않을 테스트 사진 두 장을 선택하고 화면을 접으세요. 선택 표시와 개수를 비교하고 취소하세요.',
    },
    en: {
      question: 'Does folding change the selection count?',
      steps:
        'Select two test photos and fold. Compare the check marks and count, then cancel without sharing.',
    },
  },
  '586454505': {
    ko: {
      question: '서비스 안내를 펼치면 필요한 서류 목록이 다 보일까요?',
      steps:
        '로그인 없이 볼 수 있는 안내를 열고 글자를 키워 보세요. 펼친 뒤 서류 목록 마지막 항목을 읽을 수 있는지 확인하세요.',
    },
    en: {
      question: 'Can you read the full document list when unfolded?',
      steps:
        'Enlarge text on a public information page. Unfold and look for the last document in the list.',
    },
  },
  '6743190232': {
    ko: {
      question: '검색창을 펼치면 키보드 위에 결과가 보일까요?',
      steps:
        '메뉴 검색에서 일반 기능 이름을 입력한 뒤 펼쳐 보세요. 검색어와 키보드 위 첫 결과가 유지되는지 보세요.',
    },
    en: {
      question: 'Do search results stay above the keyboard?',
      steps:
        'Search for a menu feature and unfold. Check your query and the first result above the keyboard.',
    },
  },
  '839333328': {
    ko: {
      question: '소비 달력에서 고른 날은 펼쳐도 그대로일까요?',
      steps:
        '달력에서 날짜를 하나 고른 뒤 화면을 펼치세요. 날짜만 확인하고 금액이나 거래 화면은 공유하지 마세요.',
    },
    en: {
      question: 'Does the spending calendar keep the selected day?',
      steps:
        'Choose a date and unfold. Check the selection without sharing amounts or transaction screens.',
    },
  },
  '873779010': {
    ko: {
      question: '색상 견본과 상품 사진을 함께 볼 수 있을까요?',
      steps:
        '색상 옵션이 있는 상품을 열고 견본을 바꾼 뒤 펼쳐 보세요. 선택한 색 이름과 사진이 맞는지 확인하세요.',
    },
    en: {
      question: 'Can you see the color swatch and product photo together?',
      steps:
        'Change the shade on a product page and unfold. Match the selected color name to the photo.',
    },
  },
  '884043462': {
    ko: {
      question: '숙소를 펼쳐 볼 때 날짜와 총액도 남을까요?',
      steps:
        '숙박 날짜를 선택하고 객실 사진을 펼쳐 보세요. 사진에서 나온 뒤 같은 일정의 금액이 보이는지 확인하세요.',
    },
    en: {
      question: 'Do stay dates and total remain after viewing photos?',
      steps:
        'Choose dates, unfold on a room photo and exit the gallery. Check the price against the same dates.',
    },
  },
  '981110422': {
    ko: {
      question: '차종 목록을 펼치면 승차 지점도 보일까요?',
      steps:
        '호출 전에 지도에서 승차 지점을 고르고 화면을 펼치세요. 위치 표시와 차량 선택 목록을 함께 볼 수 있는지 확인하세요.',
    },
    en: {
      question: 'Can you see pickup and vehicle options together?',
      steps:
        'Choose a pickup point before requesting a ride. Unfold and check whether the pin stays visible beside the vehicle list.',
    },
  },
  '789634744': {
    ko: {
      question: '펼쳐도 고른 색상과 사이즈가 남을까요?',
      steps:
        '상품 옵션을 고른 뒤 화면을 펼쳐 보세요. 상품 사진만 커지는지, 선택한 옵션과 가격도 한눈에 보이는지 살펴보세요.',
    },
    en: {
      question: 'Do color and size choices survive unfolding?',
      steps:
        'Choose product options, then unfold. Check whether the photo just gets larger or you can also see the selected options and price together.',
    },
  },
  '6738896323': {
    ko: {
      question: '펼치면 좌석표와 상영 시간이 함께 보일까요?',
      steps:
        '좌석표에서 양 끝 열과 스크린 방향을 확인한 뒤 펼쳐 보세요. 상영관과 시간도 보이는지, 양쪽 끝 좌석을 보려면 옆으로 밀어야 하는지 확인하세요.',
    },
    en: {
      question: 'Can you see seats and showtime together?',
      steps:
        'Find the outer rows and screen marker on the seating map, then unfold. Can you still see the theater and time? Check if you need to pan to see either edge.',
    },
  },
  '6448311069': {
    ko: {
      question: '펼쳐도 쓰던 질문과 커서 위치가 유지될까요?',
      steps:
        '긴 대화에서 질문을 두 줄 쓰고 첫 줄 중간에 커서를 놓아 보세요. 펼친 뒤 입력 내용, 커서, 읽던 답변의 위치가 각각 유지되는지 살펴보세요.',
    },
    en: {
      question: 'Will the draft and cursor stay in place?',
      steps:
        'In a long chat, type two lines and put the cursor in the first. Unfold and check the draft, cursor and reading position in the previous reply separately.',
    },
  },
  '284882215': {
    ko: {
      question: '접었다 펴면 읽던 댓글을 계속 볼 수 있을까요?',
      steps:
        '답글이 여러 개 달린 댓글을 펼치고 화면을 접었다 펴 보세요. 같은 게시물에 남아 있는지와 열어 둔 답글까지 보이는지를 따로 확인하세요.',
    },
    en: {
      question: 'Can you keep your place in a comment thread?',
      steps:
        'Expand replies on a comment, then fold and reopen. Check both whether the post stays open and whether the expanded replies are still in view.',
    },
  },
  '422689480': {
    ko: {
      question: '펼치면 메일 목록과 본문이 나란히 보일까요?',
      steps:
        '받은편지함에서 메일 하나를 열고 펼쳐 보세요. 목록이 옆에 남는다면 다른 메일을 골라 본문만 바뀌는지 확인하세요.',
    },
    en: {
      question: 'Can you see the inbox beside a message?',
      steps:
        'Open an email and unfold. If the inbox stays visible, select another email and see whether just the reading pane changes.',
    },
  },
  '6477489729': {
    ko: {
      question: '화면을 접어도 긴 답변의 읽던 위치가 남을까요?',
      steps:
        '긴 답변의 중간 문단을 화면 위에 맞춘 뒤 접어 보세요. 같은 문단이 보이는지, 입력창을 열었을 때 마지막 줄을 가리는지 살펴보세요.',
    },
    en: {
      question: 'Does folding keep your place in a long reply?',
      steps:
        'Align a middle paragraph with the top edge and fold. Find the same paragraph, then open the keyboard and check whether it covers the last line.',
    },
  },
  '585027354': {
    ko: {
      question: '펼치면 장소 정보와 지도를 함께 볼 수 있을까요?',
      steps:
        '장소 하나를 선택하고 주변 지도가 보이도록 맞춘 뒤 펼쳐 보세요. 정보창의 위치와 선택한 핀이 계속 보이는지를 확인하세요.',
    },
    en: {
      question: 'Can you see place details alongside the map?',
      steps:
        'Pick a place, frame the surrounding area and unfold. Check where the details panel moves and whether the selected pin stays visible.',
    },
  },
  '6443837919': {
    ko: {
      question: '접힌 화면에서도 안내와 다음 버튼이 보일까요?',
      steps:
        '개인정보를 입력하기 전 이용 안내에서 화면 크기를 바꿔 보세요. 단계 표시나 아래쪽 버튼이 잘리는지 확인하세요. 신분증이나 탑승권은 공유하지 마세요.',
    },
    en: {
      question: 'Do instructions and buttons fit when folded?',
      steps:
        'Resize the instructions screen before entering personal details. Check whether step indicators or bottom buttons get clipped. Keep IDs and boarding passes private.',
    },
  },
  '695436326': {
    ko: {
      question: '접었을 때 카드 선택 영역이 잘리지 않을까요?',
      steps:
        '결제를 시작하지 않고 카드 목록에서 화면을 접어 보세요. 카드가 바뀌는지, 선택 표시와 하단 메뉴가 겹치는지 확인하세요. 카드 정보는 공유하지 마세요.',
    },
    en: {
      question: 'Does the card selector fit when folded?',
      steps:
        'Fold on the card list without starting a payment. Check whether the selection changes or overlaps the bottom menu. Keep card details private.',
    },
  },
  '1113153706': {
    ko: {
      question: '펼치면 채팅 목록과 대화를 함께 볼 수 있을까요?',
      steps:
        '대화를 연 채로 펼치고 채팅 목록이 옆에 남는지 보세요. 키보드를 띄웠을 때 최근 메시지와 작성 칸이 동시에 보이는지도 확인하세요.',
    },
    en: {
      question: 'Can you keep the chat list beside a thread?',
      steps:
        'Unfold with a chat open and look for the list beside it. Bring up the keyboard to check whether the latest message and compose box both stay visible.',
    },
  },
  '436731843': {
    ko: {
      question: '화면을 바꿔도 고른 숙박 날짜가 남을까요?',
      steps:
        '숙소 검색에서 두 달에 걸쳐 날짜를 고른 뒤 화면을 접어 보세요. 입실일과 퇴실일, 숙박 일수가 그대로인지 확인하세요.',
    },
    en: {
      question: 'Do your selected dates survive folding?',
      steps:
        'Choose a stay that spans two months and fold. Check the arrival date, departure date and number of nights before continuing.',
    },
  },
  '1232780281': {
    ko: {
      question: '펼치면 표에서 더 많은 열이 보일까요?',
      steps:
        '표의 첫 열과 마지막으로 보이는 열을 기억한 뒤 펼쳐 보세요. 열이 더 보이는지, 셀을 편집하다 접으면 같은 셀에 커서가 남는지 확인하세요.',
    },
    en: {
      question: 'Do more table columns fit when unfolded?',
      steps:
        'Note the first and last visible columns, then unfold and count again. Fold while editing a cell to see if focus stays in that cell.',
    },
  },
  '1141258007': {
    ko: {
      question: '펼치면 인증 안내의 순서를 따라가기 쉬울까요?',
      steps:
        '인증을 요청하기 전에 도움말을 열고 펼쳐 보세요. 단계 번호와 설명이 떨어지거나 줄 끝이 잘리지 않는지 확인하세요. 인증 정보는 공유하지 마세요.',
    },
    en: {
      question: 'Do verification steps stay readable when open?',
      steps:
        'Unfold in the help section before requesting verification. Check that step numbers stay with their instructions and line endings remain visible. Keep verification details private.',
    },
  },
  '1147394645': {
    ko: {
      question: '접으면 홈의 주요 메뉴가 모두 보일까요?',
      steps:
        '홈에서 자주 쓰는 메뉴의 위치를 확인하고 화면을 접어 보세요. 아래쪽 항목까지 스크롤할 수 있는지, 메뉴 이름이 겹치는지 확인하세요. 인증 정보는 공유하지 마세요.',
    },
    en: {
      question: 'Can you reach the home menus when folded?',
      steps:
        'Locate a familiar menu on the home screen and fold. Check whether you can scroll to the last item and read the labels without overlap. Keep verification details private.',
    },
  },
  '1022267439': {
    ko: {
      question: '펼쳐도 사진 자르기 영역이 그대로일까요?',
      steps:
        '샘플 사진에서 가장자리 물체에 맞춰 자르기 영역을 정한 뒤 펼쳐 보세요. 미리보기 크기가 달라져도 같은 부분이 선택돼 있는지 확인하세요.',
    },
    en: {
      question: 'Does the crop stay put when you unfold?',
      steps:
        'Line up a crop with an object near the edge of a sample photo. Unfold and check whether the same area remains selected as the preview changes size.',
    },
  },
  '324684580': {
    ko: {
      question: '펼치면 재생 목록과 곡 정보를 함께 볼 수 있을까요?',
      steps:
        '재생 중인 곡에서 대기열을 열고 화면을 펼쳐 보세요. 곡 정보와 다음 곡이 함께 보이는지, 접었을 때 재생 위치가 이어지는지 확인하세요.',
    },
    en: {
      question: 'Can you see the queue and track together?',
      steps:
        'Open the queue while a track plays and unfold. Check whether the current track and next song are both visible, then fold and check the playback position.',
    },
  },
  '1235601864': {
    ko: {
      question: '펼치면 댓글이 영상을 가리지 않고 보일까요?',
      steps:
        '세로 영상에서 댓글을 연 채로 펼쳐 보세요. 댓글창이 영상 옆으로 옮겨지는지, 자막과 재생 영역이 가려지는지 확인하세요.',
    },
    en: {
      question: 'Do comments leave the video visible?',
      steps:
        'Open comments on a vertical video and unfold. Check if comments move beside the video and whether captions or playback controls are covered.',
    },
  },
};
