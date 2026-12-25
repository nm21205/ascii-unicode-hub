/* 한글 검색 이모지(Emoji) 복사 사전 — 카테고리 필터, 실시간 검색, 클릭 복사, 최근 복사 조합 바 */
(function () {
  "use strict";

  /* [이모지, 한국어 이름, 검색 키워드(한국어·영어)] */
  var CATEGORIES = [
    {
      id: "face", label: "표정·감정",
      items: [
        ["😀", "웃는 얼굴", "grin smile happy 웃음 기쁨 행복"],
        ["😃", "큰 눈으로 웃는 얼굴", "smile happy 웃음"],
        ["😄", "활짝 웃는 얼굴", "smile happy 웃음"],
        ["😁", "활짝 웃는 눈", "grin happy 웃음"],
        ["😆", "웃고 있는 얼굴", "laugh smile 웃음"],
        ["😅", "식은땀 흘리며 웃는 얼굴", "sweat smile 땀"],
        ["😂", "눈물 나게 웃는 얼굴", "joy tears laugh 눈물"],
        ["🤣", "데굴데굴 웃는 얼굴", "rofl laugh 웃음"],
        ["🙂", "살짝 웃는 얼굴", "slight smile 미소"],
        ["😊", "웃는 얼굴과 미소", "smile 미소"],
        ["😇", "후광이 있는 웃는 얼굴", "halo angel 천사"],
        ["🥰", "하트를 뿜는 웃는 얼굴", "heart love 사랑 하트"],
        ["😍", "하트 눈 웃는 얼굴", "love heart 사랑 하트"],
        ["🤩", "별 눈으로 웃는 얼굴", "star eyes 감탄 별"],
        ["😘", "키스를 보내는 얼굴", "kiss 뽀뽀"],
        ["😋", "냠냠 웃는 얼굴", "yummy 맛있다"],
        ["😜", "윙크하며 혀 내민 얼굴", "wink tongue 장난"],
        ["🤪", "삐뚤어진 얼굴", "crazy zany"],
        ["🤗", "껴안는 얼굴", "hug 포옹"],
        ["🤭", "입을 가린 얼굴", "giggle 키득"],
        ["🫢", "입을 가리고 놀란 얼굴", "gasp 놀람"],
        ["🤫", "조용히를 뜻하는 얼굴", "shush 조용"],
        ["🤔", "생각하는 얼굴", "thinking 생각 고민"],
        ["🫡", "경례하는 얼굴", "salute 경례"],
        ["🤨", "눈썹을 치켜올린 얼굴", "eyebrow 의심"],
        ["😐", "무표정한 얼굴", "neutral"],
        ["😑", "입이 없는 얼굴", "expressionless"],
        ["🙄", "눈을 굴리는 얼굴", "eye roll"],
        ["😏", "비웃는 얼굴", "smirk"],
        ["😒", "못마땅한 얼굴", "unamused"],
        ["😞", "실망한 얼굴", "disappointed"],
        ["😔", "수심에 잠긴 얼굴", "sad 슬픔"],
        ["😟", "걱정스러운 얼굴", "worried 걱정"],
        ["😕", "혼란스러운 얼굴", "confused"],
        ["😢", "우는 얼굴", "cry 눈물"],
        ["😭", "엉엉 우는 얼굴", "sob 대성통곡 눈물"],
        ["😤", "김 나는 얼굴", "huff 분노"],
        ["😠", "화난 얼굴", "angry 화남"],
        ["😡", "뿔난 얼굴", "rage 분노"],
        ["🤬", "입에 기호가 있는 얼굴", "curse 욕"],
        ["😱", "공포에 질린 얼굴", "scream 공포 놀람"],
        ["😨", "무서워하는 얼굴", "fearful"],
        ["😰", "식은땀 흘리는 불안한 얼굴", "anxious 불안"],
        ["😥", "슬픔과 안도의 얼굴", "sad relieved"],
        ["🥵", "더운 얼굴", "hot 더위"],
        ["🥶", "추운 얼굴", "cold 추위"],
        ["🤯", "머리가 터지는 얼굴", "exploding head 충격"],
        ["🥳", "파티하는 얼굴", "party 축하"],
        ["😎", "선글라스 낀 얼굴", "cool 멋짐"],
        ["🤓", "안경 쓴 얼굴", "nerd 공부"],
        ["🧐", "모노클 쓴 얼굴", "monocle 탐구"],
        ["😴", "잠자는 얼굴", "sleep 잠"],
        ["🥱", "하품하는 얼굴", "yawn 하품"],
        ["🤢", "메스꺼운 얼굴", "nauseated"],
        ["🤮", "토하는 얼굴", "vomit"],
        ["🤧", "재채기하는 얼굴", "sneeze 감기"],
        ["😷", "마스크 쓴 얼굴", "mask 마스크"],
        ["🤒", "열나는 얼굴", "sick 아픔"],
        ["🤕", "머리 붕대 감은 얼굴", "hurt"],
        ["🤑", "돈이 보이는 얼굴", "money 돈 부자 rich"],
        ["👻", "유령", "ghost 유령"],
        ["💀", "해골", "skull 해골"],
        ["😈", "웃는 악마", "devil 악마"],
        ["🤖", "로봇", "robot 로봇"]
      ]
    },
    {
      id: "people", label: "사람·손짓",
      items: [
        ["👍", "좋아요 (엄지 척)", "thumbs up 좋아요 최고 엄지"],
        ["👎", "싫어요 (엄지 아래)", "thumbs down"],
        ["👌", "오케이", "ok"],
        ["✌️", "브이 (평화)", "peace victory 브이 승리"],
        ["🤞", "행운을 빌어요", "crossed fingers 행운"],
        ["🤟", "사랑해", "love 사랑"],
        ["🤘", "록 온", "rock"],
        ["👏", "박수", "clap 박수"],
        ["🙌", "만세", "raised hands 만세"],
        ["🙏", "부탁·감사 (합장)", "pray thanks 부탁 감사"],
        ["💪", "알통 (힘)", "muscle 힘 화이팅"],
        ["🤝", "악수", "handshake 악수 협력"],
        ["🫶", "하트 손", "heart hands 사랑 하트"],
        ["👉", "오른쪽 가리키기", "point right"],
        ["👈", "왼쪽 가리키기", "point left"],
        ["👆", "위쪽 가리키기", "point up"],
        ["👇", "아래쪽 가리키기", "point down"],
        ["☝️", "위를 가리키는 손", "index up"],
        ["✋", "손 들기", "raised hand"],
        ["🖖", "벌칸 경례", "vulcan"],
        ["🤙", "전화 신호", "call me 전화"],
        ["👀", "눈 (보고 있어)", "eyes 보고"],
        ["👁️", "눈 하나", "eye"],
        ["👂", "귀", "ear"],
        ["👃", "코", "nose"],
        ["👄", "입술", "lips"],
        ["🧠", "뇌", "brain 생각"],
        ["🫀", "심장", "heart organ"],
        ["👶", "아기", "baby"],
        ["🧒", "어린이", "child"],
        ["👦", "남자아이", "boy"],
        ["👧", "여자아이", "girl"],
        ["👨", "남자", "man"],
        ["👩", "여자", "woman"],
        ["🧑‍💻", "프로그래머", "developer programmer 코딩 컴퓨터"],
        ["🧑‍🏫", "선생님", "teacher 교사"],
        ["🧑‍⚕️", "의사", "doctor"],
        ["🧑‍🍳", "요리사", "chef"],
        ["🧑‍🚀", "우주비행사", "astronaut"],
        ["🕵️", "탐정", "detective"],
        ["🦸", "영웅", "superhero"],
        ["🧙", "마법사", "wizard"],
        ["👮", "경찰관", "police"],
        ["👷", "건설 노동자", "construction"],
        ["🙋", "손 들고 질문", "raising hand 질문"],
        ["🙅", "안 된다는 제스처", "no gesture"],
        ["💁", "안내하는 사람", "info 안내"],
        ["🤦", "이마를 짚는 사람", "facepalm"],
        ["🤷", "어깨를 으쓱하는 사람", "shrug 모르겠다"],
        ["👨‍👩‍👧‍👦", "가족", "family 가족"],
        ["💃", "춤추는 여자", "dance"],
        ["🕺", "춤추는 남자", "dance"],
        ["🏃", "뛰는 사람", "running 달리기"],
        ["🚶", "걷는 사람", "walking"],
        ["🫂", "포옹하는 사람들", "hug 포옹"]
      ]
    },
    {
      id: "animal", label: "동물·자연",
      items: [
        ["🐶", "강아지", "dog puppy 멍멍"],
        ["🐱", "고양이", "cat 냥이 야옹"],
        ["🐭", "쥐", "mouse"],
        ["🐹", "햄스터", "hamster"],
        ["🐰", "토끼", "rabbit"],
        ["🦊", "여우", "fox"],
        ["🐻", "곰", "bear"],
        ["🐼", "판다", "panda"],
        ["🐨", "코알라", "koala"],
        ["🐯", "호랑이", "tiger"],
        ["🦁", "사자", "lion"],
        ["🐮", "소", "cow"],
        ["🐷", "돼지", "pig"],
        ["🐸", "개구리", "frog"],
        ["🐵", "원숭이 얼굴", "monkey"],
        ["🙈", "눈을 가린 원숭이", "see no evil"],
        ["🙉", "귀를 막은 원숭이", "hear no evil"],
        ["🙊", "입을 막은 원숭이", "speak no evil"],
        ["🐔", "닭", "chicken"],
        ["🐥", "병아리", "chick"],
        ["🐧", "펭귄", "penguin"],
        ["🐦", "새", "bird"],
        ["🦆", "오리", "duck"],
        ["🦉", "부엉이", "owl"],
        ["🦇", "박쥐", "bat"],
        ["🐺", "늑대", "wolf"],
        ["🐴", "말", "horse"],
        ["🦄", "유니콘", "unicorn"],
        ["🐝", "꿀벌", "bee 벌"],
        ["🦋", "나비", "butterfly"],
        ["🐞", "무당벌레", "ladybug"],
        ["🐜", "개미", "ant"],
        ["🕷️", "거미", "spider"],
        ["🐢", "거북이", "turtle"],
        ["🐍", "뱀", "snake"],
        ["🐙", "문어", "octopus"],
        ["🦑", "오징어", "squid"],
        ["🦐", "새우", "shrimp"],
        ["🦀", "게", "crab"],
        ["🐟", "물고기", "fish"],
        ["🐬", "돌고래", "dolphin"],
        ["🐳", "고래", "whale"],
        ["🦈", "상어", "shark"],
        ["🐊", "악어", "crocodile"],
        ["🐘", "코끼리", "elephant"],
        ["🦒", "기린", "giraffe"],
        ["🦓", "얼룩말", "zebra"],
        ["🦌", "사슴", "deer"],
        ["🦥", "나무늘보", "sloth"],
        ["🦔", "고슴도치", "hedgehog"],
        ["🦅", "독수리", "eagle"],
        ["🕊️", "비둘기", "dove 평화"],
        ["🐉", "용", "dragon"],
        ["🦖", "티라노사우루스", "dinosaur 공룡"],
        ["🌵", "선인장", "cactus"],
        ["🌲", "소나무", "tree 나무"],
        ["🌳", "나무", "tree"],
        ["🌴", "야자수", "palm tree"],
        ["🌱", "새싹", "sprout"],
        ["🍀", "네잎클로버", "clover 행운"],
        ["🌸", "벚꽃", "cherry blossom 꽃"],
        ["🌹", "장미", "rose 꽃"],
        ["🌻", "해바라기", "sunflower 꽃"],
        ["🌷", "튤립", "tulip 꽃"],
        ["💐", "꽃다발", "bouquet 꽃"],
        ["🌈", "무지개", "rainbow"],
        ["☀️", "해", "sun 태양"],
        ["🌙", "초승달", "moon 달"],
        ["🔥", "불", "fire 뜨거움"],
        ["💧", "물방울", "droplet 물"],
        ["🌊", "파도", "wave 바다"],
        ["❄️", "눈송이", "snow 눈"],
        ["⛄", "눈사람", "snowman"],
        ["🌋", "화산", "volcano"],
        ["🌍", "지구", "earth globe 지구"]
      ]
    },
    {
      id: "food", label: "음식·음료",
      items: [
        ["🍎", "사과", "apple"],
        ["🍊", "귤", "tangerine 오렌지"],
        ["🍋", "레몬", "lemon"],
        ["🍌", "바나나", "banana"],
        ["🍉", "수박", "watermelon"],
        ["🍇", "포도", "grape"],
        ["🍓", "딸기", "strawberry"],
        ["🍒", "체리", "cherry"],
        ["🍑", "복숭아", "peach"],
        ["🥝", "키위", "kiwi"],
        ["🍍", "파인애플", "pineapple"],
        ["🥑", "아보카도", "avocado"],
        ["🍅", "토마토", "tomato"],
        ["🥕", "당근", "carrot"],
        ["🌽", "옥수수", "corn"],
        ["🥔", "감자", "potato"],
        ["🍞", "빵", "bread"],
        ["🥐", "크루아상", "croissant"],
        ["🥟", "만두", "dumpling"],
        ["🍙", "주먹밥", "rice ball"],
        ["🍚", "밥", "rice"],
        ["🍜", "라면", "ramen 국수"],
        ["🍝", "파스타", "pasta"],
        ["🍣", "초밥", "sushi"],
        ["🍕", "피자", "pizza"],
        ["🍔", "햄버거", "burger"],
        ["🍟", "감자튀김", "fries"],
        ["🌭", "핫도그", "hotdog"],
        ["🍗", "치킨", "chicken"],
        ["🥩", "고기", "steak meat"],
        ["🥗", "샐러드", "salad"],
        ["🍩", "도넛", "donut"],
        ["🍪", "쿠키", "cookie"],
        ["🎂", "생일 케이크", "birthday cake 생일"],
        ["🍰", "조각 케이크", "cake"],
        ["🧁", "컵케이크", "cupcake"],
        ["🍦", "아이스크림", "ice cream"],
        ["🍫", "초콜릿", "chocolate"],
        ["🍬", "사탕", "candy"],
        ["🍿", "팝콘", "popcorn"],
        ["🍯", "꿀", "honey"],
        ["☕", "커피", "coffee"],
        ["🍵", "녹차", "tea"],
        ["🧋", "버블티", "bubble tea"],
        ["🥤", "음료", "drink"],
        ["🍺", "맥주", "beer"],
        ["🍻", "맥주 건배", "cheers 건배"],
        ["🍷", "와인", "wine"],
        ["🥂", "샴페인 건배", "champagne cheers 건배"],
        ["🍶", "사케", "sake"]
      ]
    },
    {
      id: "object", label: "사물·업무·코딩",
      items: [
        ["💻", "노트북", "laptop computer 컴퓨터"],
        ["🖥️", "데스크톱 컴퓨터", "desktop 모니터"],
        ["⌨️", "키보드", "keyboard"],
        ["🖱️", "마우스", "mouse"],
        ["🖨️", "프린터", "printer"],
        ["📱", "스마트폰", "phone 휴대전화"],
        ["📞", "전화기", "telephone 전화"],
        ["✉️", "봉투", "mail envelope 편지"],
        ["📧", "이메일", "email 메일"],
        ["📝", "메모", "memo 메모"],
        ["📄", "문서", "page 문서"],
        ["📋", "클립보드", "clipboard"],
        ["📌", "압정", "pin"],
        ["📍", "위치 핀", "pin 위치"],
        ["📎", "클립", "paperclip"],
        ["📏", "자", "ruler"],
        ["📐", "삼각자", "triangle ruler"],
        ["✂️", "가위", "scissors"],
        ["🔒", "잠긴 자물쇠", "lock 잠금 보안"],
        ["🔓", "열린 자물쇠", "unlock"],
        ["🔑", "열쇠", "key"],
        ["🔨", "망치", "hammer"],
        ["🔧", "렌치", "wrench"],
        ["🛠️", "공구", "tools"],
        ["⚙️", "톱니바퀴", "gear 설정"],
        ["🗑️", "쓰레기통", "trash 휴지통"],
        ["📦", "상자", "package 박스 택배"],
        ["📅", "달력", "calendar"],
        ["⏰", "알람 시계", "alarm 시계"],
        ["⏱️", "스톱워치", "stopwatch"],
        ["⏳", "모래시계", "hourglass"],
        ["🔔", "종", "bell 알림"],
        ["🔕", "음소거 벨", "mute 알림 끄기"],
        ["💡", "전구", "idea 아이디어"],
        ["🔋", "배터리", "battery"],
        ["🔌", "플러그", "plug"],
        ["💾", "플로피디스크", "save 저장"],
        ["📷", "카메라", "camera"],
        ["📹", "캠코더", "video"],
        ["🎥", "영화 카메라", "movie 영화"],
        ["📺", "TV", "television 티비"],
        ["🎮", "게임 패드", "game 게임"],
        ["🎧", "헤드폰", "headphones"],
        ["🎤", "마이크", "microphone"],
        ["🔍", "돋보기", "search 검색 magnifier"],
        ["🔎", "오른쪽 돋보기", "search 검색"],
        ["💰", "돈주머니", "money 돈"],
        ["💵", "달러 지폐", "dollar money 돈"],
        ["💸", "날아가는 돈", "money 돈"],
        ["💳", "신용카드", "card 신용카드"],
        ["🧾", "영수증", "receipt"],
        ["💎", "보석", "diamond"],
        ["🏆", "트로피", "trophy 우승"],
        ["🥇", "금메달", "medal gold 1등"],
        ["🥈", "은메달", "medal silver 2등"],
        ["🥉", "동메달", "medal bronze 3등"],
        ["🎯", "과녁", "target 목표"],
        ["🎁", "선물", "gift 선물"],
        ["🎉", "축하 파티", "party 축하"],
        ["🎈", "풍선", "balloon"],
        ["👑", "왕관", "crown 왕"],
        ["📢", "확성기", "megaphone 공지"],
        ["📣", "메가폰", "megaphone 공지"],
        ["💬", "말풍선", "speech 채팅"],
        ["💭", "생각 풍선", "thought 생각"],
        ["🚀", "로켓", "rocket"],
        ["🛒", "쇼핑카트", "cart 쇼핑"],
        ["🛡️", "방패", "shield"],
        ["⚖️", "저울", "scale"],
        ["🔬", "현미경", "microscope"],
        ["🔭", "망원경", "telescope"],
        ["🧪", "시험관", "test tube 실험"],
        ["📡", "위성 안테나", "satellite"],
        ["✈️", "비행기", "airplane"],
        ["🚗", "자동차", "car"],
        ["🚕", "택시", "taxi"],
        ["🚌", "버스", "bus"],
        ["🚇", "지하철", "subway"],
        ["🚄", "고속열차", "train 기차"],
        ["🚲", "자전거", "bicycle"],
        ["🏠", "집", "house 집"],
        ["🏢", "빌딩", "office 빌딩"],
        ["🏫", "학교", "school"],
        ["🏥", "병원", "hospital"],
        ["⛺", "텐트", "tent 캠핑"]
      ]
    },
    {
      id: "symbol", label: "기호·하트·별·화살표",
      items: [
        ["❤️", "하트 (빨강)", "heart red 사랑 러브 빨강"],
        ["🧡", "주황 하트", "orange heart 사랑 주황"],
        ["💛", "노랑 하트", "yellow heart 사랑 노랑"],
        ["💚", "초록 하트", "green heart 사랑 초록"],
        ["💙", "파랑 하트", "blue heart 사랑 파랑"],
        ["💜", "보라 하트", "purple heart 사랑 보라"],
        ["🖤", "검정 하트", "black heart 사랑 검정"],
        ["🤍", "흰색 하트", "white heart 사랑 하양"],
        ["🤎", "갈색 하트", "brown heart 사랑 갈색"],
        ["💓", "두근거리는 하트", "beating heart 사랑"],
        ["💔", "깨진 하트", "broken heart 이별"],
        ["❣️", "하트 느낌표", "heart exclamation 사랑"],
        ["💕", "하트 두 개", "two hearts 사랑"],
        ["💞", "회전하는 하트", "revolving hearts 사랑"],
        ["💗", "커지는 하트", "growing heart 사랑"],
        ["💖", "반짝이는 하트", "sparkling heart 사랑"],
        ["💘", "화살 맞은 하트", "arrow heart 사랑"],
        ["💝", "리본 달린 하트", "heart ribbon 선물"],
        ["♥️", "하트 모양 (무늬)", "heart suit 사랑"],
        ["♡", "하트 기호 (흰색)", "heart outline 사랑"],
        ["✅", "체크 표시 (초록)", "check 완료 체크"],
        ["☑️", "체크박스", "ballot check 체크"],
        ["✔️", "진한 체크", "check 체크"],
        ["❌", "빨간 엑스", "cross x 틀림"],
        ["⭕", "빨간 원 (O)", "circle o"],
        ["🚫", "금지", "no prohibited 금지"],
        ["⛔", "진입 금지", "no entry 금지"],
        ["⚠️", "경고", "warning 주의"],
        ["❗", "느낌표", "exclamation"],
        ["❓", "물음표", "question"],
        ["‼️", "이중 느낌표", "exclamation"],
        ["💯", "백점", "100 hundred"],
        ["🔴", "빨간 원", "red circle 빨강"],
        ["🟠", "주황 원", "orange circle 주황"],
        ["🟡", "노랑 원", "yellow circle 노랑"],
        ["🟢", "초록 원", "green circle 초록"],
        ["🔵", "파랑 원", "blue circle 파랑"],
        ["🟣", "보라 원", "purple circle 보라"],
        ["⚫", "검은 원", "black circle 검정"],
        ["⚪", "흰 원", "white circle 하양"],
        ["🔺", "빨간 위쪽 삼각형", "triangle red 위"],
        ["🔻", "빨간 아래쪽 삼각형", "triangle red 아래"],
        ["⬆️", "위쪽 화살표", "arrow up 위"],
        ["⬇️", "아래쪽 화살표", "arrow down 아래"],
        ["⬅️", "왼쪽 화살표", "arrow left 왼쪽"],
        ["➡️", "오른쪽 화살표", "arrow right 오른쪽"],
        ["↗️", "오른쪽 위 화살표", "arrow upper right"],
        ["↘️", "오른쪽 아래 화살표", "arrow lower right"],
        ["↔️", "좌우 화살표", "arrow left right"],
        ["↕️", "상하 화살표", "arrow up down"],
        ["🔄", "새로고침", "refresh 새로고침 반복"],
        ["🔁", "반복", "repeat 반복"],
        ["🔀", "셔플", "shuffle 섞기"],
        ["▶️", "재생", "play 재생"],
        ["⏸️", "일시정지", "pause 정지"],
        ["⏹️", "정지", "stop 정지"],
        ["⭐", "별", "star 별"],
        ["🌟", "반짝이는 별", "star 별"],
        ["✨", "반짝임", "sparkles 반짝"],
        ["💫", "어지러운 별", "dizzy star 별"],
        ["💥", "충돌", "collision boom 충돌"],
        ["♻️", "재활용", "recycle 재활용"],
        ["➕", "더하기", "plus 더하기"],
        ["➖", "빼기", "minus 빼기"],
        ["✏️", "연필", "pencil 연필"],
        ["🎵", "음표", "music 음악"],
        ["🎶", "여러 음표", "music 음악"],
        ["☮️", "평화 기호", "peace 평화"],
        ["🆗", "OK 버튼", "ok"],
        ["🆕", "NEW", "new 새"],
        ["🆓", "무료", "free 무료"],
        ["🔊", "스피커", "speaker 소리"],
        ["🔇", "음소거 스피커", "mute 음소거"],
        ["📵", "휴대폰 금지", "no phones 금지"]
      ]
    }
  ];

  var STORAGE_KEY = "ascii_pe_kr_recent_emoji_v1";
  var MAX_RECENT = 30;

  function pad4(cp) {
    var h = cp.toString(16).toUpperCase();
    while (h.length < 4) h = "0" + h;
    return "U+" + h;
  }

  function codeLabel(emoji) {
    var out = [];
    var chars = Array.from(emoji);
    for (var i = 0; i < chars.length; i++) out.push(pad4(chars[i].codePointAt(0)));
    return out.join(" ");
  }

  function hexNoU(code) {
    return code.replace(/U\+/g, " ").replace(/\s+/g, " ").trim().toLowerCase();
  }

  function loadRecent() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      var arr = JSON.parse(raw);
      if (!Array.isArray(arr)) return [];
      return arr.filter(function (x) { return typeof x === "string" && x.length > 0; }).slice(-MAX_RECENT);
    } catch (e) {
      return [];
    }
  }

  function saveRecent(arr) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(arr));
    } catch (e) { /* 저장소를 쓸 수 없으면 무시 */ }
  }

  document.addEventListener("DOMContentLoaded", function () {
    var groupsEl = document.getElementById("emojiGroups");
    if (!groupsEl) return;

    var searchInput = document.getElementById("emojiSearch");
    var catsEl = document.getElementById("emojiCats");
    var countEl = document.getElementById("emojiCount");
    var emptyEl = document.getElementById("emojiEmpty");
    var recentList = document.getElementById("emojiRecentList");
    var recentPreview = document.getElementById("emojiRecentPreview");
    var recentCount = document.getElementById("emojiRecentCount");
    var btnRecentCopy = document.getElementById("emojiRecentCopyAll");
    var btnRecentUndo = document.getElementById("emojiRecentUndo");
    var btnRecentClear = document.getElementById("emojiRecentClear");

    var activeCat = "all";
    var query = "";
    var totalCount = 0;
    var recent = loadRecent();
    var cards = []; /* { btn, emoji, name, cat, haystack } */
    var sections = {}; /* catId -> { section, countEl } */

    function build() {
      CATEGORIES.forEach(function (cat) {
        var section = document.createElement("section");
        section.className = "sym-group emoji-section";
        section.setAttribute("data-cat", cat.id);

        var head = document.createElement("div");
        head.className = "sym-group-head";
        var h2 = document.createElement("h2");
        h2.textContent = cat.label;
        var countSpan = document.createElement("span");
        countSpan.className = "count em-sec-count";
        countSpan.textContent = cat.items.length + "개";
        head.appendChild(h2);
        head.appendChild(countSpan);
        section.appendChild(head);

        var grid = document.createElement("div");
        grid.className = "emoji-grid";

        cat.items.forEach(function (item) {
          var emoji = item[0];
          var name = item[1];
          var kw = item[2] || "";
          var code = codeLabel(emoji);

          var btn = document.createElement("button");
          btn.type = "button";
          btn.className = "emoji-card";
          btn.setAttribute("data-emoji", emoji);
          btn.setAttribute("data-cat", cat.id);
          btn.setAttribute("data-code", code);
          btn.setAttribute("aria-label", emoji + " " + name + " 복사");

          var glyph = document.createElement("span");
          glyph.className = "emoji-glyph";
          glyph.setAttribute("aria-hidden", "true");
          glyph.textContent = emoji;

          var nameEl = document.createElement("span");
          nameEl.className = "emoji-name";
          nameEl.textContent = name;

          var codeEl = document.createElement("span");
          codeEl.className = "emoji-code";
          codeEl.textContent = code;

          btn.appendChild(glyph);
          btn.appendChild(nameEl);
          btn.appendChild(codeEl);
          grid.appendChild(btn);

          var haystack = (name + " " + kw + " " + code + " " + hexNoU(code) + " " + cat.label).toLowerCase();
          cards.push({ btn: btn, emoji: emoji, name: name, cat: cat.id, haystack: haystack });
          totalCount++;
        });

        section.appendChild(grid);
        groupsEl.appendChild(section);
        sections[cat.id] = { section: section, countEl: countSpan, total: cat.items.length };
      });
    }

    function matchesQuery(card, tokens) {
      if (!tokens.length) return true;
      for (var i = 0; i < tokens.length; i++) {
        if (card.haystack.indexOf(tokens[i]) === -1) return false;
      }
      return true;
    }

    function applyFilter() {
      var tokens = query.trim().toLowerCase().split(/\s+/).filter(function (t) { return t.length > 0; });
      var shownTotal = 0;
      var visibleByCat = {};

      for (var i = 0; i < cards.length; i++) {
        var c = cards[i];
        var visible = (activeCat === "all" || c.cat === activeCat) && matchesQuery(c, tokens);
        c.btn.hidden = !visible;
        if (visible) {
          shownTotal++;
          visibleByCat[c.cat] = (visibleByCat[c.cat] || 0) + 1;
        }
      }

      Object.keys(sections).forEach(function (id) {
        var s = sections[id];
        var n = visibleByCat[id] || 0;
        s.section.hidden = n === 0;
        s.countEl.textContent = n + "개";
      });

      if (emptyEl) emptyEl.hidden = shownTotal !== 0;
      if (countEl) {
        if (activeCat === "all" && !tokens.length) {
          countEl.textContent = "전체 " + totalCount + "개";
        } else {
          countEl.textContent = "검색 결과 " + shownTotal + "개 / 전체 " + totalCount + "개";
        }
      }
    }

    function renderRecent() {
      if (recentList) {
        recentList.innerHTML = "";
        if (!recent.length) {
          var emptyMsg = document.createElement("span");
          emptyMsg.className = "emoji-recent-empty";
          emptyMsg.textContent = "아직 복사한 이모지가 없습니다. 아래 이모지를 클릭하면 차례로 쌓입니다.";
          recentList.appendChild(emptyMsg);
        } else {
          recent.forEach(function (em) {
            var chip = document.createElement("span");
            chip.className = "emoji-recent-chip";
            chip.textContent = em;
            chip.title = codeLabel(em);
            recentList.appendChild(chip);
          });
        }
      }
      if (recentPreview) recentPreview.textContent = recent.join("");
      if (recentCount) recentCount.textContent = String(recent.length);
    }

    function addRecent(emoji) {
      recent.push(emoji);
      if (recent.length > MAX_RECENT) recent = recent.slice(-MAX_RECENT);
      saveRecent(recent);
      renderRecent();
    }

    function onCardClick(card) {
      Clip.copyText(card.emoji).then(function (ok) {
        if (!ok) {
          Clip.showToast("복사에 실패했습니다. 직접 선택해 복사해 주세요.");
          return;
        }
        addRecent(card.emoji);
        card.btn.classList.add("copied");
        clearTimeout(card.btn._copyTimer);
        card.btn._copyTimer = setTimeout(function () { card.btn.classList.remove("copied"); }, 900);
        Clip.showToast(card.emoji + " " + card.name + " 복사 완료!");
      });
    }

    groupsEl.addEventListener("click", function (e) {
      var btn = e.target.closest ? e.target.closest(".emoji-card") : null;
      if (!btn) return;
      var emoji = btn.getAttribute("data-emoji");
      for (var i = 0; i < cards.length; i++) {
        if (cards[i].emoji === emoji && cards[i].btn === btn) {
          onCardClick(cards[i]);
          return;
        }
      }
    });

    if (searchInput) {
      searchInput.addEventListener("input", function () {
        query = searchInput.value;
        applyFilter();
      });
    }

    if (catsEl) {
      catsEl.querySelectorAll(".cat-pill").forEach(function (pill) {
        pill.addEventListener("click", function () {
          activeCat = pill.getAttribute("data-cat") || "all";
          catsEl.querySelectorAll(".cat-pill").forEach(function (p) {
            p.setAttribute("aria-pressed", p === pill ? "true" : "false");
          });
          applyFilter();
        });
      });
    }

    if (btnRecentCopy) {
      btnRecentCopy.addEventListener("click", function () {
        if (!recent.length) {
          Clip.showToast("최근 복사한 이모지가 없습니다.");
          return;
        }
        Clip.copyWithButton(recent.join(""), btnRecentCopy, "최근 이모지 " + recent.length + "개를 복사했습니다!");
      });
    }
    if (btnRecentUndo) {
      btnRecentUndo.addEventListener("click", function () {
        if (!recent.length) {
          Clip.showToast("취소할 이모지가 없습니다.");
          return;
        }
        recent.pop();
        saveRecent(recent);
        renderRecent();
        Clip.showToast("마지막 이모지를 뺐습니다.");
      });
    }
    if (btnRecentClear) {
      btnRecentClear.addEventListener("click", function () {
        if (!recent.length) {
          Clip.showToast("비울 이모지가 없습니다.");
          return;
        }
        recent = [];
        saveRecent(recent);
        renderRecent();
        Clip.showToast("최근 목록을 비웠습니다.");
      });
    }

    build();
    renderRecent();
    applyFilter();
  });
})();
