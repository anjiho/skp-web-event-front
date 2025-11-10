import { computed } from 'vue';
import { defineStore } from 'pinia';

export const useCampContentStore = defineStore('campContent', () => {
  const campIntroContentListRef = computed(() => [
    {
      id: 0,
      title: { ko: '', en: '' },
      image: [],
      location: null,
      docent: {
        ko: [
          `반가워요!
저는 평화누리 가이드입니다.

캠프그리브스 도슨트에 오신 여러분을 환영합니다.
지금부터 캠프그리브스 여러 전시관 및 전시물에 대해서 안내 드리겠습니다!`,
        ],
        en: [
          `Hello! I'm your AI docent guide from Pyeonghwa-Nuri
Welcome to the Camp Greaves Docent Tour.`,
          `I'll be guiding you through the various exhibition halls and displays here at Camp Greaves!`,
        ],
      },
    },
  ]);
  const campContentListRef = computed(() => [
    {
      id: 0,
      title: { ko: '캠프 그리브스 둘러보기', en: 'Introduction of Camp Greaves' },
      image: [
        'https://dt-static.syrup.co.kr/docent/paju/camp_1.jpg',
        'https://dt-static.syrup.co.kr/docent/paju/camp_2.jpg',
        'https://dt-static.syrup.co.kr/docent/paju/camp_3.jpg',
        'https://dt-static.syrup.co.kr/docent/paju/camp_4.jpg',
      ],
      location: null,
      locationImage: null,
      docent: {
        ko: `캠프그리브스는 1953년 7월 27일 한국전쟁 정전협정 이후부터 2004년 8월까지 50여 년간 6개의 미군 부대가 주둔했던 공간입니다. 국내에서 가장 오래된 미군기지 중 하나로, 1950년대부터 1990년대까지 미군의 다양한 건축양식과 생활의 흔적을 만나 보실 수 있습니다. \n
          또한 여러 전시관에서 한국전쟁 역사와 예술 작품을 관람하실 수 있어 DMZ의 역사, 문화, 예술이 집약된 숙박형 문화예술 체험 공간으로 DMZ 평화 관광 활성화를 위한 거점 시설로 활용되고 있습니다. `,
        en: `Camp Greaves housed six U·S· military units for over 50 years, from July 27, 1953, 
          following the signing of the Korean War Armistice Agreement, until August 2004.As one of the oldest U·S· 
          military bases in Korea, it offers a glimpse into various architectural styles and traces of life spanning from the 1950s to the 1990s. \n
        Additionally, visitors can explore exhibitions on the Korean War’s history and various artworks, making it a cultural and artistic hub where the history, culture, and arts of the DMZ converge. It now serves as a vital facility for promoting DMZ peace tourism.`,
      },
    },
    {
      id: 1,
      title: { ko: '갤러리 그리브스 둘러보기', en: 'Introduction of Gallery Greaves' },
      image: [
        'https://dt-static.syrup.co.kr/docent/paju/gallery_1.jpg',
        'https://dt-static.syrup.co.kr/docent/paju/gallery_2.jpg',
        'https://dt-static.syrup.co.kr/docent/paju/gallery_3.jpg',
      ],
      location: null,
      locationImage: null,
      docent: {
        ko: `갤러리 그리브스에서는 한국전쟁 당시 활약한 다양한 인물 및 전투 그에 관련된 전시물들을 보실 수 있습니다. \n
          특히 존 리치가 찍은 한국전쟁에 대한 생생한 컬러사진들, 종군기자로써 한국전쟁을 전 세계에 알린 마거릿 하긴스 이야기 등 생생한 사진과 인물정보를 만나보실 수 있으며, 미국 스미스 부대를 포함한 전세계 21개국의 파병 장병에 대한 자료로 관람 하실 수 있습니다. \n
          그리고 군인 신분도 아닌 학도병 신분으로 전쟁에서 국가를 위해 헌신한 학도병에 대한 자료도 보실 수 있는데, 이들에 대한 자료를 자녀들과 함께 보면서 학도병들의 국가에 대한 희생과 헌신을 기려봤으면 좋겠습니다. \n
          그럼, 갤러리 그리브스에 들어가셔서 각 전시물을 의미있게 관람하셨으면 좋겠습니다! 참고로 각 전시물 소개에 대한 내용을 전시물 옆에 QR로도 확인할 수 있으니 꼭 한번 들어보세요!`,
        en: `At Gallery Greaves, you can explore a variety of exhibits highlighting key figures and battles from the Korean War.In particular, you’ll find vivid color photographs of the Korean War captured by John Rich, along with the story of Margaret Higgins, a war correspondent who reported the conflict to the world. These photographs and personal accounts vividly bring the era to life.You’ll also discover materials about soldiers from 21 countries, including the U·S· Smith Unit, who were dispatched to Korea. \n
Additionally, there are exhibits about student soldiers who, although not official military personnel, devoted themselves to their country during the war. I hope you and your children take time to reflect on the sacrifices and dedication of these brave students. \n
Enjoy your meaningful tour of the exhibits at Gallery Greaves! Don’t forget to scan the QR codes next to each exhibit for more detailed information!`,
      },
    },
    {
      tts: 'https://cdn.jsdelivr.net/gh/ganggyunggyu/PAJU_RESOURCES/KO_DOCENT/camp-KOR-01-01.wav',
      id: 2,
      title: { ko: '세 개의 선 접지 리플렛', en: 'Three Lines' },
      image: [],
      location: null,
      locationImage: null,
      docent: {
        ko: `세 개의 선 리플렛에서 볼 수 있는 이 사진은 대한민국 사진계의 대부이신 이명동 작가님의 사진입니다. \n
저희 세 개의 선 전시회의 목적을 설명드리고 작가님의 가족들의 양해를 구해 사진을 활용하게 되었습니다. \n
이 사진은 한국전쟁 이후 공모한 전육군사진콘테스트에서 1등상을 받은 작품입니다 여기에는 우리의 아픈 역사가 담겨져 있는데요. \n  
1953년 휴전 직전 당시에도 양측은 중동부 전선에서 여전히 치열하게 한 뼘의 땅을 더 확보하기 위해 고지전을 벌였습니다.\n
이명동작가님은 그 상황속에서도 목숨을 걸고 고지전의 참상을 담으셨고, 이 사진들은 당시 고지전 관련 유일한 사진으로 남아 영화 ‘고지전’의 모티브가 되었습니다. \n
더불어서, 이명동 작가님께서는 김구선생님의 초상사진을 촬영하셨다고 합니다. 촬영 3일 후 김구 선생은 피습을 당하셔서 그 사진이 김구 선생의 생전 마지막 사진으로 남겨졌고,\n
이후에 영정 사진으로 활용되었다고 합니다.`,
        en: `The photograph you see in the Three Lines leaflet is by Lee Myung-dong, considered a father figure in the Korean photography community. We sought permission from his family to use this photograph, in line with the purpose of the Three Lines exhibition.
This particular image won first prize in the All-Army Photography Contest held after the Korean War. It captures a painful chapter of our history. Even in the days leading up to the armistice in 1953, both sides fiercely fought hill battles along the central-eastern front to gain even a fraction more territory. Despite the peril, Mr. Lee risked his life to document the horrors of these battles. These photographs remain the only known images of the hill battles and later served as inspiration for the film The Front Line.
Additionally, it is said that Mr. Lee also took the last portrait of Kim Gu, a respected independence leader. Just three days after the photograph was taken, Kim Gu was tragically assassinated, making this portrait his final photograph. It was later used as his official memorial image.
`,
      },
    },
    {
      id: 3,
      title: { ko: 'DMZ 포토존', en: 'DMZ Photo spot' },
      image: ['https://dt-static.syrup.co.kr/docent/paju/1_1_1.jpg'],
      location: null,
      docent: {
        ko: `이 포토존은 정전협정서 지도의 첫 번째인 군사분계선 지도(1-1 ~ 1-9)를 이어붙인 것입니다. 이 지도를 근거로 우리나라에 최초로 3개의 선(군사분계선, 남방한계선, 북방한계선)이 그어졌습니다. \n
자세히 보시면, DMZ의 위치와 군사분계선의 위치, 그리고 지금 우리가 있는 캠프그리브스의 위치 등을 살펴보실 수 있습니다.`,
        en: `This photo zone features the first map of the Armistice Agreement, the Military Demarcation Line Map (1-1 to 1-9), stitched together. Based on this map, the first three lines in our country were drawn: the Military Demarcation Line, the Southern Limit Line, and the Northern Limit Line.
If you look closely, you can observe the location of the DMZ, the position of the Military Demarcation Line, and where we are currently standing, at Camp Greaves.
`,
      },
    },
    {
      id: 4,
      title: { ko: '볼링장 디오라마', en: 'Diorama of the Bowling Alley' },
      image: [
        'https://dt-static.syrup.co.kr/docent/paju/1_3_1.jpg',
        'https://dt-static.syrup.co.kr/docent/paju/1_3_2.jpg',
      ],
      location: null,
      docent: {
        ko: `갤러리 그리브스는 1987년 미군 휴게 시설로 세워진 볼링장이었습니다. \n 
과거 볼링장 모습을 재현한 디오라마를 통해 미군들의 볼링장에서의 여가 시간을 들여다 볼 수 있습니다. 동료들과 함께 볼링을 치고, 게임장에선 다트를 즐기며, 음료를 마시는 모습까지 다양한 미군 일상을 관찰해 보시길 바랍니다.`,
        en: `Gallery Greaves used to be the bowling alley for the US servicemen built in 1987.  \n
Here is a diorama of the bowling center to provide an idea of how the Americans spent their free time at the bowling alley. They bowled, played darts, and had drinks, among other activities.`,
      },
    },
    {
      id: 5,
      title: { ko: '스미스 특수 부대', en: 'Task Force Smith' },
      image: [
        'https://dt-static.syrup.co.kr/docent/paju/1_4_1.jpg',
        'https://dt-static.syrup.co.kr/docent/paju/1_4_2.jpg',
      ],
      location: null,
      docent: {
        ko: `스미스 특수 부대는 유엔이 파병 결정되기 전에 한국 전쟁에 첫 투입된 부대입니다 오산 죽미령 전투 당시 스미스 중위의 이름을 따서 지어졌어요. \n
이 전투는 처음으로 한국 전쟁에서 미군과 북한군이 싸운 전투입니다. 미군이 패배했던 대표적인 전투로 미군 역사에서도 회자되고 있다고 합니다. 특히 “준비태세”이라는 덕목을 미 육군에서 항상 상기시키는 이유이기도 합니다. \n
전투에 대해 간단하게 말씀드리자면 한국전 참전 전에 미 육군 21연대 1대대 인원들은 일본에서 있었고 전술 훈련에서 사격술은 매우 뛰어났다고 합니다. 그러다가 한국군과 미군이 북한의 격침에 남쪽으로 후퇴되는 시점에서 오산으로 투입됩니다.  그들의 주요 임무는 한국군들에게 사기를 북돋아주는 것이었습니다. 실제로 싸울 목적은 별로 없었다고 합니다. \n
맥아더 장군도 그들의 임무는 북한 병사들에게 힘을 과시하는 것 정도였다고 말했다고 해요. 그러던 중 1950년 7월 3일 오산 죽미령이라는 높은 고개에 진을 치고 있다가 아침 7시 30분에 37대 북한 탱크가 4키로 앞에 나타납니다. 이 탱크는 소련이 나치 독일을 무찌를 때 쓰던 탱크였습니다. 미군이 대응사격을 했으나 역부족이었다고 합니다 \n
1키로 앞까지 왔을 때 탱크들은 스미스 부대 수비 대형을 반으로 쪼개놓고 남쪽으로 진격했습니다. 11시 15분 북한군이 다시 나타나게 됩니다. 스미스 부대는 30분 만에 항복하게 됩니다. 맥아더 장군이 희망하던 “힘을 과시하는 것”은 온데 간데 없었던거죠. 결국 스미스 중위는 후퇴를 명령하고 전사한 동료들, 부상병, 곡사포 등을 두고 철수하게 됩니다. \n
미국 병사 150명 사망, 부상 등 사상자가 발생했다고 합니다. 전투 이후 상황을 돌이켜보면 전반적으로 스미스 부대는 전쟁 준비가 되어있지 않았습니다. 무기도 구식이었고, 수량도 부족했습니다  \n
이 전투 이후에 미 육군의 “준비태세”가 매우 중요한 이슈가 되었습니다. 미국 라이프 잡지는 이때 사망한 병사 사진을 올리기도 했고, 당시 해리 트루먼 미 대통령에 대한 비판이 거셌다고 합니다.  \n
하지만 1개 대대가 북한의 남진을 6시간 저지하기도 했다는 점은 높게 평가되고 있습니다. 이때 김일성 주석이 미군 참전을 뒤늦게 알게 되어 군사 전문가 배치를 위해 스탈린에게 편지를 쓰기도 했습니다. \n
현재 오산에는 죽미령평화공원이 조성되어 이들과 전투를 기리고 있습니다`,
        en: `The Smith Special Force was the first unit to be deployed in the Korean War, even before the UN made the decision to dispatch troops. The unit was named after Lieutenant Smith during the Battle of Jukmiryeong in Osan. This battle marked the first encounter between U·S· forces and North Korean forces during the Korean War.

It is remembered as a notable defeat for the U·S· forces and is often referenced in U·S· military history. In particular, it serves as a reminder of the importance of readiness, a key value emphasized in the U·S· Army.

To give a brief overview of the battle: Before the Korean War, the 1st Battalion of the 21st Regiment of the U·S· Army was stationed in Japan, where they excelled in marksmanship during tactical training. However, when both South Korean and U·S· forces were retreating south under the onslaught of North Korean forces, the Smith unit was deployed to Osan.

Their primary mission was to boost the morale of the South Korean troops, rather than to engage in direct combat. General MacArthur himself mentioned that their role was mainly to display U·S· strength to the North Korean soldiers.

On the morning of July 3, 1950, while the Smith unit was positioned on the high ridge of Jukmiryeong in Osan, 37 North Korean tanks appeared 4 kilometers away at 7:30 a.m. These tanks were the same Soviet-made tanks used to defeat Nazi Germany. The U·S· forces responded with fire but were outmatched.

When the tanks reached within a kilometer, they split the Smith unit's defensive formation in half and advanced south. By 11:15 a.m., North Korean forces reappeared, and the Smith unit surrendered within 30 minutes. The intended display of strength hoped for by General MacArthur had failed to materialize. Lieutenant Smith eventually ordered a retreat, leaving behind fallen comrades, the wounded, and artillery.

It’s reported that 150 American soldiers were killed or injured. In hindsight, the Smith unit was not adequately prepared for war. Their weapons were outdated, and they lacked sufficient supplies. Following this battle, the issue of readiness became a critical concern for the U·S· Army. Life magazine even published photos of the fallen soldiers, and President Harry Truman faced harsh criticism at the time.

However, the fact that a single battalion managed to delay the North Korean advance by six hours is considered a notable achievement. During this time, Kim Il-sung learned of U·S· involvement in the war and wrote to Stalin, requesting military advisors.

Today, the Jukmiryeong Peace Park in Osan honors the soldiers and commemorates the battle.
`,
      },
    },
    {
      id: 6,
      title: { ko: '존 리치', en: 'John Rich' },
      image: ['https://dt-static.syrup.co.kr/docent/paju/1_5_1.jpg'],
      location: null,
      docent: {
        ko: `존리치는 1942년 2차 세계 대전 때는 해군이었고 나중에 해병대에 입대했습니다. 도쿄에서 통신사에서 일하고 있다가 32살에 한국으로 급파되어 임무를 수행하게 됩니다.  \n
존 리치의 특징으로는 한국 전쟁 전에 일본에 오래 거주해서 일본어에 능숙했었으며, 당시에 카메라를 샀는데 니콘 카메라에 당시에는 드문 코닥 칼라필름을 가지고 있었습니다. \n
1950~53년 3년동안 한국 전쟁을 취재하면서 약 1,000장 정도 찍었고, 당시(지금도 있는) 미국 NBC 방송사에 취직하게 됩니다. 당시에는 그가 찍은 사진은 화제가 되거나 유행하지는 않았습니다. 은퇴하고 고향에서 본인 이웃에게 한국에서 찍은 사진을 보여줬는데, 사진 작가이자 한국 전쟁 마니아였던 이웃이 유심히 보면서 존 리치의 사진이 세상에 빛을 보게 되었습니다. \n
2000년대에 들어서 한국 등에서 그의 사진전이 열리기도 했습니다. 존 리치가 찍은 사진이 중요하다고 평가되는 이유는 컬러 사진이라는 점 때문입니다. 당시에는 흑백 사진이 일반적이었기 때문이죠. \n
갤러리그리브스에는 없지만 대한민국역사박물관에 가면 정전협정 당시의 사진들(회담장으로 향하고 있는 북한군과 중국군, 서명 후 공개된 정전협정문, 회담장 앞에 서 있는 국군과 미군 주요 인사)이 있는데 모두 존 리치가 찍은 사진들입니다.(파트장님 의견 추가)(관련 사진 위에 있음) \n
그가 가장 잘 기억하는 색은 두 가지인데 “하늘과 바다의 푸른색”과 모래 주머니, 흙 먼지길과 인삼밭의 갈색, 이 두가지라고 합니다. \n
아내는 도리스 리 (Doris Lee)인데 한국 대사관에서 일했었고 한국에서 만났다고 합니다. 한국 전쟁이후로 베를린, 베트남 전쟁 등 전쟁 종군 기자로 맹활약했으며 1974년상 미국의 권위있는 피바디상(방송상)을 수여하기도 했습니다 추후 2014년 별세하셨습니다`,
        en: `John Rich served in the Navy during World War II in 1942 and later enlisted in the Marine Corps. While working for a news agency in Tokyo, he was suddenly dispatched to Korea at the age of 32 to carry out his duties.

One of Rich’s notable characteristics was his fluency in Japanese, having lived in Japan for an extended period before the Korean War. At the time, he purchased a Nikon camera and owned rare Kodak color film, which was uncommon back then.

During the three years of the Korean War, from 1950 to 1953, Rich took approximately 1,000 photographs. Eventually, he was hired by NBC, a prominent American broadcasting company (still in existence today). At the time, his photographs did not gain widespread attention or become a trend. It was only after his retirement, when he showed the photographs to his neighbor back home, that they gained recognition. His neighbor, who was both a photographer and a Korean War enthusiast, helped bring John Rich’s photographs into the spotlight.

In the 2000s, exhibitions of his photographs were held in Korea and other countries. The significance of Rich’s photographs lies in the fact that they were in color, a rarity at the time when black-and-white photography was the norm.

Although not featured at Gallery Greaves, you can find some of his photos from the time of the Korean Armistice Agreement at the National Museum of Korean Contemporary History. These include images of North Korean and Chinese soldiers heading to the conference room, the revealed armistice document after it was signed, and key South Korean and U·S· military figures standing in front of the conference hall. All of these photographs were taken by John Rich (this opinion was added by the section chief).

Rich said the two colors he remembered most vividly were “the blue of the sky and the sea” and the “brown of the sandbags, dusty roads, and ginseng fields.”

His wife, Doris Lee, worked at the Korean Embassy, and they met in Korea.

After the Korean War, Rich continued his work as a war correspondent, covering conflicts in Berlin, the Vietnam War, and more. In 1974, he received the prestigious Peabody Award for journalism in the U·S· He passed away in 2014.
`,
      },
    },
    {
      id: 7,
      title: {
        ko: `전쟁의 목격자 :
        마거릿 히긴스 이야기`,
        en: 'Witness to the War — Marguerite Higgins',
      },
      image: [
        'https://dt-static.syrup.co.kr/docent/paju/1_6_1.jpg',
        'https://dt-static.syrup.co.kr/docent/paju/1_6_2.jpg',
        'https://dt-static.syrup.co.kr/docent/paju/1_6_3.jpg',
      ],
      location: null,

      docent: {
        ko: `마거릿 히긴스는 1920년대 태어났으며 여성 미국 종군기자로 한국전쟁과 베트남 전쟁에 종군했습니다 6·25 전쟁 2일 뒤인 6월 27일에 김포공항에 도착을 시작으로, 취재 기간의 대부분을 최전선에서 보내며 6·25 전쟁의 참상을 전 세계에 알린 분입니다. \n
맥아더 장군과 함께 인천상륙작전에도 참가하여 만방에 UN군의 인천상륙작전을 알리기도 했습니다. 특히 그녀는 우리 해병들이 귀신도 잡는다는 (They might even capture the devil) 표현을 사용하여 우리나라 해병대가 ‘귀신잡는 해병’이라는 별명을 얻게 되는 계기를 제공했습니다. \n
그녀는 여성 기자 최초로 퓰리처상을 수상하는 영예를 안았습니다.`,
        en: `Marguerite Higgins was a war correspondent in Korea who became the first woman to receive the Pulitzer Prize for Correspondence. In 1950, shortly after her assignment as chief of the Tribune's Tokyo bureau, the Korean War broke out. \n
Higgins arrived in Korea just two days later on June 27, 1950, and met with the Military Assistance Advisory Group of the Eighth US Army in Seoul. In the early hours of the following morning, Hangang Bridge was destroyed, and Higgins was on the scene providing accurate coverage. Higgins reported on the Korean War until December 1950.`,
      },
    },
    {
      id: 8,
      title: {
        ko: `우리들의 젊은 날 :
        파병 장병들의 젊은 날`,
        en: 'Days of Our Youth',
      },
      image: [
        'https://dt-static.syrup.co.kr/docent/paju/1_7_1.jpg',
        'https://dt-static.syrup.co.kr/docent/paju/1_7_2.jpg',
      ],
      location: null,
      docent: {
        ko: `유엔 21개국 (전투병력 16개국, 의료지원 5개국)은 유엔창설 이후 처음으로 자유와 평화를 수호하기 위해 6·25 전쟁에 참전했습니다. \n
총 195만여명이 유엔군으로 참전해 약 3만명 이상(37,902명)이 사망하였는데, 이들 중에서도 어린 나이의 유엔군들은 이름도 기록도 없이 전쟁에 참전했습니다. \n 
젊은나이에 참전했던 용사들은 전우들과 한국을 그리워하며, 한국에 묻히기를 희망하기도 했다고 해요. 그래서 고국으로 귀환했다가도 부산 유엔기념공원에 사후 안장되고 있습니다.`,
        en: `A total of 21 countries under the United Nations (16 combatant countries and 5 medical support countries) participated in the Korean War to defend freedom and peace, marking the first such involvement since the UN’s establishment. Approximately 1.95 million people served as UN forces, with more than 30,000 (37,902) losing their lives. Among them, many young UN soldiers fought in the war without their names or records being preserved.
Some of these young veterans, who fought at such a tender age, later longed for their comrades and for Korea, and even expressed the desire to be laid to rest in Korea. As a result, some who had returned to their home countries were later reinterred at the UN Memorial Cemetery in Busan after their passing.
`,
      },
    },
    {
      id: 9,
      title: { ko: '세미 모어 번스타인의 젊은 날', en: 'Seymour Bernstein' },
      image: ['https://dt-static.syrup.co.kr/docent/paju/1_8_1.jpg'],
      location: null,
      docent: {
        ko: `세이모어 번스타인은 미국의 피아노 거장입니다. \n
그는 23세에 입대하여 한국전쟁에 참전, 군인들에게 100회 넘는 위문 공연을 한 것으로 유명합니다. 최전방에서 공연을 하기도 하였으며, 많은 군인들은 그의 연주에 피아노 선율로 위로를 받았다고 합니다. 그는 한국 전쟁기간 동안 일기를 남겼는데, 생생하게 전쟁이 묘사되어 있습니다. `,
        en: `Seymour Bernstein is a renowned American pianist. At the age of 23, he enlisted and participated in the Korean War, where he became famous for performing over 100 morale-boosting concerts for soldiers. He even performed at the frontlines, and many soldiers found comfort in the melodies of his piano playing. During the Korean War, he kept a diary vividly describing the war.`,
      },
    },
    {
      id: 10,
      title: { ko: '프랭크 프레이터', en: 'Frank Praytor' },
      image: ['https://dt-static.syrup.co.kr/docent/paju/1_9_1.jpg'],
      location: null,
      docent: {
        ko: `1947년 그는 버밍엄 뉴스의 경찰 기자로써 저널리즘에 일하기 시작했습니다. 버밍엄 서던 칼리지에 다니는 동안 그는 버밍엄 에이지 헤럴드를 위해 글을 썼습니다. 그것은 뉴스 통신사 인터내셔널 뉴스 서비스의 북부 앨라배마 지국장 직위로 이어졌죠. \n
1950년 미 해병대에 입대하여, 그는 한반도에서의 제1해병사단의 교전 상황을 보고하는 임무를 맡았습니다. 1952년 주한 해병대 1사단에서 전투 특파원으로 근무하던 중 프레이터는 고아가 된 갓난 아기 고양이 두 마리를 자신의 보살핌 아래 데려가게 됩니다. 그는 잘못된 시간, 잘못된 장소에서 태어났다는 의미로 고양이에게 미스 합 이라는 이름을 붙였습니다. \n
이 고양이 중 한 마리에게 먹이(우유)를 먹이기 위해 스포이드를 사용하는 사진이 1,700개의 신문에 게재되었고 인기를 끌게 됩니다. 널리 배포된 아기 고양이와 함께 있는 프레이터의 사진은 잔인한 전쟁 중에 포착된 인간성의 사랑스러운 순간을 담고 있습니다. \n
몇몇 증언에 따르면 그의 친구이자 전우였던 차스 헨리(Chas Henry)는 프랭크는 선량하고 훌륭한 친구였다며 전쟁터에서 새끼 고양이를 돌보는 이 사진은 단지 귀여운 것이 아니라, 그의 성품을 보여주는 대목이라고 말하기도 했습니다. \n
프랭크 상사의 아내 캐서린(Katherine)은 남편이 개와 고양이를 정말 좋아했다며 1953년에는 한국에서 유기견을 입양하기도 했는데 전쟁 중에 잃어버렸다고 증언하기도 했고요. \n
1954년 해병대 제대 후, 프라이터는 텍사스주 휴스턴에 있는 공익 사업 회사들과 함께 기업 통신 일을 맡았고, 그 후 오클라호마로 이주하여 제너럴 다이내믹스의 우주 부문 대변인을 지내게 됩니다. 1962년 휴스턴으로 돌아온 그는 광고 대행사 Foot, Cone & Belding에서 회계 임원으로 일하다가 여러 해 동안 자신이 운영한 광고 및 홍보 회사를 설립하게 됩니다. 그리고 2018년 1월 10일 뉴멕시코주 앨버커키에서 별세하게 됩니다.`,
        en: `In 1947, he began his journalism career as a police reporter for the Birmingham News. While attending Birmingham-Southern College, he wrote for the Birmingham Age-Herald, which led to a position as the Northern Alabama bureau chief for the news agency International News Service.

In 1950, he enlisted in the U·S· Marine Corps and was tasked with reporting on the combat situations of the 1st Marine Division in Korea. While serving as a war correspondent with the 1st Marine Division in Korea in 1952, Prather took in two orphaned kittens under his care. He named one of them Miss Hap, meaning born at the wrong time and place.

A photo of him feeding one of the kittens milk using a dropper was published in 1,700 newspapers and became widely popular. The photo, showing Prather with the kitten, captured a touching moment of humanity amid the brutality of war.

According to some accounts, his friend and fellow soldier Chas Henry said, Frank was a kind and good friend, adding, The picture of him caring for the kitten in the middle of a battlefield wasn't just cute, it was a testament to his character.

Prather's wife, Katherine, testified, My husband really loved dogs and cats, and added, In 1953, he adopted a stray dog in Korea but lost it during the war.

After being discharged from the Marine Corps in 1954, Prather worked in corporate communications for public utility companies in Houston, Texas. He later moved to Oklahoma, where he became the spokesperson for the space division of General Dynamics. Returning to Houston in 1962, he worked as an account executive for the advertising agency Foot, Cone & Belding before establishing his own advertising and public relations firm, which he ran for many years. He passed away on January 10, 2018, in Albuquerque, New Mexico.
`,
      },
    },
    {
      id: 11,
      title: { ko: '지미 밴 플리트의 젊은 날', en: 'James Alward Van Fleet Jr' },
      image: ['https://dt-static.syrup.co.kr/docent/paju/1_10_1.jpg'],
      location: null,
      docent: {
        ko: `제임스 밴 플리트 장군은 제1,2차 세계대전에 모두 참전하였으며, 이후 그리스 군사고문까지 지낸 인물입니다. \n
아프리카 케냐에서 아들과 함께 휴가를 즐기던 중, 6·25전쟁 소식을 듣게 되었고, 중공군의 개입으로 남한과 미군의 상황이 안 좋아지자 미8군 사령관(연합군의 핵심 부대이면서 한반도 전체에 위치한 유엔군 사령부의 본부라고 할 수 있음)으로 한국전에 참전하게 됩니다.  \n
그렇게 1951년 4월 14일 제임스 밴 플리트 장군이 취임하게 되고 중공군 춘계 대공세(1951.4)에서 중공군은 전쟁의 주도권을 다시 잡을 요량이었으나, 밴 플리트 장군이 이끄는 연합군의 작전으로 중공군을 혼란에 빠지게 합니다. 그리고 춘계 대공세는 실패로 돌아갑니다. \n
지미 밴 플리트는 1952년 3월, 제임스 밴 플리트 장군의 외아들 지미도 아버지를 따라 자원하여 한국전에 참전합니다. 당시 지미는 해외 파병 대상자가 아니었으나, 탄원서를 제출하면서까지 참전을 원했습니다. 한국에 오면서 지미는 각오가 남달랐다고 합니다. 일례로 어머니에게 ‘어떤 순간에도 두려움 없이 최선을 다하겠다’는 편지를 썼다고 합니다. \n
그러나 지미 밴 플리트는 임무를 수행하다 실종되었습니다. 미국 언론은 밴 플리트의 아들인 지미를 수색해야 한다는 수많은 기사들을 내보냈지만, 제임스 밴 플리트 장군은 수색을 중단시켰습니다. 결국 지미 밴 플리트는 찾지 못했고, 2년 후엔 1954년에 사망 처리되었습니다.. 아버지이기도 하지만 이전에 한국전쟁 최고 사령관으로서 더 이상의 희생을 막기 위한 결단이었을 것으로 추측하고 있습니다. \n
정전 70주년을 맞아, 9월 19일 정부 최초로 국가보훈처(정부세종청사 9동) 5층 기존의 ‘평화실’을 ‘밴플리트홀’로 변경하고, 장군과 아들이 함께하는 모습의 액자도 부착했다고 합니다.`,
        en: `Here’s the English translation of your text for the museum docents:

General James Van Fleet fought in both World War I and World War II and later served as a military advisor to the Greek army. While vacationing in Kenya, Africa, with his son, he learned about the outbreak of the Korean War. As the situation for South Korea and U·S· forces worsened due to the involvement of Chinese forces, he was appointed commander of the U·S· Eighth Army, the core unit of the United Nations Command, headquartered across the Korean Peninsula.

On April 14, 1951, General James Van Fleet took command. During the Chinese Spring Offensive of April 1951, the Chinese forces aimed to regain the initiative in the war, but the operations led by Van Fleet confused the Chinese forces, ultimately causing their offensive to fail.

In March 1952, Van Fleet's only son, Jimmy Van Fleet, volunteered to join the Korean War, following in his father's footsteps. Jimmy was not initially eligible for deployment overseas but strongly desired to serve, even submitting a petition to join the war. He came to Korea with a determined mindset. In a letter to his mother, he wrote that he would do his best without fear in any situation.

However, while carrying out a mission, Jimmy Van Fleet went missing. Although U·S· media published numerous articles calling for the search for Jimmy, General James Van Fleet ordered the search to be halted. Jimmy was never found, and two years later, in 1954, he was officially declared dead. It is speculated that, although a father, Van Fleet made this decision as the highest-ranking commander in the Korean War, aiming to prevent further sacrifices.

In commemoration of the 70th anniversary of the armistice, on September 19, the Ministry of Patriots and Veterans Affairs renamed the existing Peace Room on the 5th floor of Building 9 at the Government Complex Sejong to the Van Fleet Hall. A portrait depicting General Van Fleet and his son together was also hung there.
`,
      },
    },
    {
      id: 12,
      title: {
        ko: `후크 고지,
        영국 장병들의 젊은 날`,
        en: 'Battle of the Hook',
      },
      image: ['https://dt-static.syrup.co.kr/docent/paju/1_11_1.jpg'],
      location: null,
      docent: {
        ko: `6·25전쟁 당시 유엔군의 일원이자 영국 연방군의 일원으로 미국에 이어 두 번째로 많은 병력을 파병해 대한민국을 지켜낸 영국군 장병들. \n 17~20세 나이의 청년(청소년)들이 징병 병사로 후크고지 전투에 참전했습니다. 이 지역은 임진강 북단 경기도 연천군 장남면 판부리 사미천 좌측 군사분계선을 끼고 형성된 해발 200미터 남짓한, 서북에서 동남으로 비스듬하게 걸쳐 있는 능선 고지입니다. \n
지형이 후크(hook) 모양으로 생겼다고 해서 후크고지라는 이름이 붙여졌습니다. 후크고지 전투는 1952년 10월부터 1953년 휴전 직전까지 미군과 영연방군이 4차에 걸쳐 중공군과 격전 끝에 사수함으로써 임진강 북단의 연천군 장남면, 백학면, 미산면, 왕징면 일대를 대한민국 영토로 귀속시킨 위대한 전투라고 할 수 있습니다. \n
추후 관이나 군이 아닌 한국 민간인의 힘으로 펴낸 책인 ‘후크고지의 영웅들’이라는 단행본이 출판되기도 했습니다. 이 책은 철저하게 병사 시점으로 기록되어 있는 것이 특징이라고 합니다.`,
        en: `During the Korean War, British soldiers, part of the United Nations forces and the British Commonwealth troops, contributed the second-largest contingent after the United States, defending South Korea. Young men, conscripts aged 17 to 20, participated in the Battle of the Hook. This area is located near the northern Imjin River in Paju-ri, Jangnam-myeon, Yeoncheon County, Gyeonggi Province, on the left side of the Military Demarcation Line, at an elevation of around 200 meters. The ridge, which stretches from northwest to southeast, is shaped like a hook, hence the name Hook Ridge.

The Battle of the Hook, from October 1952 until just before the armistice in 1953, was a fierce series of four engagements between U·S· and British Commonwealth forces against Chinese forces. The battle resulted in the successful defense of the northern Imjin River area in Jangnam-myeon, Baekhak-myeon, Misan-myeon, and Wangjing-myeon in Yeoncheon County, securing it as South Korean territory.

Later, a book titled Heroes of the Hook Ridge was published, not by the government or military, but by South Korean civilians. This book is notable for being written entirely from the soldiers' perspective.
`,
      },
    },
    {
      id: 13,
      title: { ko: '정전협정서 : 지도', en: 'Korean Armistice Agreement — Map' },
      image: [],
      location: null,
      docent: {
        ko: `여기는 군사분계선의 지도를 활용하여 전시체험을 경험할 수 있는 공간입니다. \n
본 전시에서는 정전협정서 제2권의 실물과 동일한 크기로 제작된 지도를 선보이고 있습니다. \n
총 155마일(248km) 길이의 군사분계선을 모두 담은 지도를 만져보고,  또 퍼즐맞추기를 통해 군사분계선과 그 주변의 정보를 자세하게 알 수 있는 체험활동을 제공하고 있습니다. \n
본 전시에 활용한 제2권 지도는 국문, 영문, 중문이 함께 통합된 사본입니다. 해당 지도는 지형을 상세하게 살필 수 있도록 군사용으로 크게 제작되었으며 책자 형태로 제작해 넘기기 편하게 만들어진 것이 특징입니다. \n
이 지도가 실질적으로 군사분계선(38선)과 비무장지대(DMZ)를 설정한 지도이구요, 뒤에를 더 넘겨보면 남북한의 주요 군사기지들이 자세히 표현되어있습니다. 우리에게 익숙한 지역들인 인천, 군산, 대구, 함흥, 신의주 등이 잘 그려져있으며, 한국전도 또한 그려져 있습니다.`,
        en: `The second part of the Korean Armistice Agreement is a collection of maps detailing the Military Demarcation Line (MDL) and Korean Demilitarized Zone (DMZ). \n 
The map of this exhibition is an integrated copy of three languages (Korean, English, and Chinese), enlarged for military purposes and book-bound for ease of turning the pages. \n 
You may note the strategic military bases of North and South Korea, such as Incheon, Daegu, Hamheung, and Sinuiju.`,
      },
    },
    {
      id: 14,
      title: { ko: '정전협정서 : 협정문', en: 'Korean Armistice Agreement — Document' },
      image: ['https://dt-static.syrup.co.kr/docent/paju/1_13_1.jpg'],
      location: null,
      docent: {
        ko: `이 곳은 정전협정문의 사본 (영문판)을 전시한 공간입니다. 본래 정전협정문은 정전협정 관련 언어인 국문, 영문, 중문 3가지 언어로 각각 작성되었으며, 각각의 협정문은 체결 당국인 (유엔사) 미국, 중국, 북한에서 보관하고 있는 걸로 알려져 있습니다. \n
해당 전시에 사용한 정전 협정문 사본의 크기는 원본보다는 크기가 작은데요. 이는 군부대, 예하부대 및 실무자들이 보기 쉽게 교육용으로 제작·배포되었기 때문입니다.
자세히 보시면, 정전협정문에 김일성 당시 조선인민군 최고사령관의 서명을 볼 수 있습니다. 본 전시의 정전협정문 사본은 타기관에서 보유하고 있는 사본보다 보존이 잘 되어있어 그 가치가 높다고 생각됩니다. \n
흥미로운 점은 이 협정은 7월 27일 오전 10시에 맺어졌는데, 효력은 12시간 이후인 오후 10시에 발생했다고 합니다. 따라서 12시간 동안 양 측은 적대행위를 유지하였는데, 지상 병력의 이동은 없이 포격행위는 오후 10시까지 지속되었다고 알려져 있습니다. \n
영상은 정전협정이 맺어진 1950년 7월 27일에 대한 영상입니다. 오전 10시에 미국 해리슨 중장과 북한군 남일 대장이 참석하였습니다. 12분 만에 끝난 이 서명식은 어떠한 악수도 대화도 없었을 정도로 긴장된 분위기었다고 합니다. 정전협정문 원본에 서명한 클라크 장군과, 김일성 원수의 경우는 따로 후방 사령부에서 각자 서명하였다고 합니다.`,
        en: `A copy of the Korean Armistice Agreement in English is presented here. The original Korean Armistice Agreement was drafted in Korean, English, and Chinese, with each version believed to be held by the UN (U·S·), China, and North Korea. \n 
Look closely and you can see the signature of Kim Il-sung, Supreme Commander of the Korean People's Army. The copy you see here is a version scaled down for easy viewing by members and workers of military units for educational purposes`,
      },
    },
    {
      id: 15,
      title: {
        ko: `1950년 학도병의 젊은 날
        (대한학도의용대)`,
        en: '1950. Days of youth of Student Volunteer Force',
      },
      image: ['https://dt-static.syrup.co.kr/docent/paju/1_14_1.jpg'],
      location: null,
      docent: {
        ko: `학도의용군은 1950년 6·25 전쟁 당시 북한의 기습 남침으로 국가총동원법에 의해 일방적으로 징집되거나 풍전등화의 위기에 처한 나라를 지켜내기 위해 학업을 중단하고 학생 신분으로 자진 참전하게 된 대한민국의 학생들을 말합니다. \n
대부분 나이가 14~17세에 불과했는데, 징집연령 18세에 미달해 학도의용군 또는 학도의용대, 학도호국단 등 다양한 명칭으로 칭했습니다. \n
이들은 제대로 된 훈련도 받지도 못한 채 계급장이나 군번도 없이, 오로지 이 나라를 지켜내야겠다는 일념으로 전장에 뛰어들어 악전고투하면서 싸우다 죽거나 다치는 것은 말할 것도 없었으며, 포로로 붙잡혀 간 학생의 수도 적지 않았다고 합니다. \n
한강방어선이 무너지자 수원에서 처음으로 조직을 갖춘 비상학도대가 결성되어, 500여 명이 후방지역 선무활동부터 시작하게 됩니다. 이후 대전에서 700여 명이 의용학도대를 조직하여 그 중 상당수가 병사로 입대합니다. \n
주요 전투로는 잠시 후 보실 화개전투, 장사상륙작전, 포항전투가 있습니다. \n
당시 국군의 모든 사단에 학도병이 없는 부대가 없었고, 그들은 군번이나 계급도 없이 백의종군하여 나라를 구하고자 했습니다. 특히 7월 중순에는 부산에서 700여 명의 학도의용대가 유엔군으로 편입되어 일본에서 특수훈련을 받고, 일부는 공수대원으로, 일부는 인천상륙작전에 정규부대원으로 참전하기도 하는 등 다양한 활약을 보였습니다. \n
안타까운 점으로는 한국전쟁이 끝나고 난 뒤 수습되지 못한 유해가 13만5000여 구에 이르고, 2000년 전사자 유해 발굴 사업이 시작된 이후 지금까지 고작 4100여구가 수습되었다고 합니다. \n
이들을 기리기 위한 기념비도 있습니다. 바로 ‘6·25 전쟁 60주년 참전 용사 기념비’입니다. 임진각에 오면 보실 수 있으며,  1950년 6월 25일 전쟁 발발 때부터 1953년 7월 27일 휴전 협정이 체결될 때까지의 1,341명의 이름 모두를 각인 기념비를 건립했습니다. 이후, 누락된 사람은 참전 확인 증빙을 확인 후 추가 각인을 진행하고 있습니다.
준공기(내용)을 보시면 육군 제1사단장 백선엽 장군과 장병들, 긴박하고 처절한 상황 속에서도 합동으로 진지를 구축한 지역주민과 중학생들(문산공립농업중학교, 현, 문산중학교와 제일고등학교)의 나라사랑 정신과 6·25 전쟁의 수난사를 기념비를 통해 후대에 전하고자 합니다`,
        en: `Student soldiers were South Korean students who volunteered to fight in the Korean War. \n 
Most of their ages ranged from just 14 to 17, with some of them reportedly fighting in their school uniforms. They were without proper military training, ranks, or military serial numbers but fought bravely to defend their country. \n 
This exhibit will give you an idea of how they spent the days of their precious youth in the war. In the Main Video Hall, you can watch a video on Unsent Letter, the theme of this exhibit inspired by student soldier Lee Woo-geun.`,
      },
    },
    {
      id: 16,
      title: { ko: '포항여중전투', en: `Battle of P'ohang-dong` },
      image: ['https://dt-static.syrup.co.kr/docent/paju/1_15_1.jpg'],
      location: null,
      docent: {
        ko: `71명의 학도병이 생사를 걸고 치른 포항여중전투는 장갑차와 기관포, 자동소총으로 무장한 대대급 저예 유격부대에 맞서 11시간 반 동안 항전했습니다. \n 
숫자, 탄약 등 모든 것이 열세인 학도병들은 실탄과 수류탄을 모두 소모한 이후에도 인민군이 던진 수류탄을 다시 집더던지고, 맨주먹으로 싸우는 등 끝까지 항전했다고 합니다. \n
학도병들이 치열하게 싸운 덕분에 3사단 요원들은 무사히 철수할 수 있었습니다. 학도병 71명 중 47명 전사, 4명 실종되었으며, 6명 부상, 13명이 포로가 되었습니다. \n
47명의 전사자들 중 10명의 신원만이 확인되었고, 포항여중 앞에 임시로 가매장 되었다가 1963년 국무회의에서 국립묘지 이장이 결의되어 1968년 국립현충원 학도의용군 무명용사탑의 석함에 안치되었습니다. \n
포항여중전투는 추후 영화 포화속으로의 모티브가 되기도 했습니다.`,
        en: `The Battle of Pohang Girls’ Middle School saw 71 student soldiers fight for their lives, resisting a battalion-level North Korean guerrilla unit armed with armored vehicles, machine guns, and automatic rifles for 11 and a half hours. Despite being outnumbered and short on ammunition, the student soldiers fought on, even after running out of bullets and grenades. They would throw back the grenades hurled by the enemy and continued to fight bare-handed.

Thanks to their fierce resistance, the 3rd Division personnel were able to retreat safely. Out of the 71 student soldiers, 47 were killed, 4 went missing, 6 were injured, and 13 were taken prisoner. Among the 47 fallen soldiers, only 10 were identified. They were temporarily buried in front of Pohang Girls’ Middle School until 1963, when the State Council decided to move them to a national cemetery. In 1968, they were enshrined in the stone box of the Memorial Tower for Unknown Student Soldiers at the National Cemetery.
The Battle of Pohang Girls’ Middle School later served as the inspiration for the film 71: Into the Fire.

`,
      },
    },
    {
      id: 17,
      title: { ko: '화개전투', en: 'Battle of Hwagae' },
      image: ['https://dt-static.syrup.co.kr/docent/paju/1_16_1.jpg'],
      location: null,
      docent: {
        ko: `화개전투는 1950년 7월25일 하동군 화개면에서 치러진 전투로 여수·순천·광양·보성·벌교·강진지역 17개 학교 183명의 학생들이 북한군 정예부대 6사단 1000여명과 섬진강을 사이에 두고 벌인 전투로써 6·25한국전쟁 최초의 학도병 전투입니다. \n
이날 전투로 학도병 70여명이 전사하거나 실종되는 피해를 입었지만, 덕분에 하동군민이 피난 갈 시간을 벌었고, 국군은 낙동강 방어선 구축을 마련할 시간을 갖게 되었습니다. 이는 향후 한국전쟁의 판도를 바꿔놓은 역사적인 전투가 되었습니다.`,
        en: `The Battle of Hwagae, fought on July 25, 1950, in Hwagae-myeon, Hadong County, was the first student soldier battle of the Korean War. A total of 183 students from 17 schools in the regions of Yeosu, Suncheon, Gwangyang, Boseong, Beolgyo, and Gangjin fought against the elite 6th Division of the North Korean Army, numbering about 1,000 soldiers, across the Seomjin River.

Though the battle resulted in the loss or disappearance of around 70 student soldiers, it gave the citizens of Hadong County time to evacuate and allowed the South Korean military to establish the Nakdong River defense line, which later became a pivotal point in changing the course of the Korean War.
`,
      },
    },
    {
      id: 18,
      title: { ko: '장사리전투', en: 'Battle of Jangsari' },
      image: ['https://dt-static.syrup.co.kr/docent/paju/1_17_1.jpg'],
      location: null,
      docent: {
        ko: `당시 배경을 말씀드리자면 6·25전쟁 때 거의 일방적으로 밀리던 상황에서 묘수가 필요했고, 그 묘수가 인천상륙작전이었습니다.  \n
하지만 인천상륙작전을 성공시키기 위해서는 북한군의 시선을 분산시킬 필요가 있었는데, 이 작전을 문산호 안에 있는 학도병들(명부대)이 수행하게 됩니다. 이들은 정식 군인이 아니었기에 군번줄 뿐만 아니라 기록 마저 없었습니다. \n
일부 학도병들은 전투중 구조선에 올라타 탈출에 성공 하였지만 대부분의 병사들이 죽거나 포로(30명)가 되었습니다. 포로로 붙잡힌 30명중 2명이 이동중에 도망을 쳤고 남한의 군측과 겨우 만나서 합류 하였지만 또다시 바로 전장으로 향했다고 합니다. 772명이라 알려 진 숫자는 이명훈 대위의 기억이 기반이며 명확한 정보는 알기 어렵습니다. \n
살아남아 현재 알려진 학도병들은 1953년 7월 정전협정 후 집을 떠난지 3년만에 가족의 품으로 돌아 올수 있었습니다. 도망치지 못한 28명의 포로들은 현재 어떻게 되었는지 알 수가 없다고 합니다. 참고로 유해 수습은 0명이고, 찾으려는 시도조차 하지 않았다고 합니다. \n
한국군 772명 중 718명이 학도병이었다고 합니다.`,
        en: `To provide some context, during the Korean War, the South Korean forces were being pushed back, and a strategic move was desperately needed. That strategy was the Incheon Landing Operation. However, for the operation to succeed, it was crucial to divert the North Korean army’s attention, and this task was assigned to student soldiers aboard the Munseonho (Munson) ship. Since they were not official soldiers, they had neither dog tags nor any formal records.

While some student soldiers managed to escape by boarding rescue ships during the battle, most were killed or taken as prisoners (30 soldiers). Of the 30 prisoners, two escaped during transport and were able to rejoin the South Korean military, but they were immediately sent back to the battlefield.

The reported number of 772 soldiers is based on Captain Lee Myung-hoon's memory, and clear information is difficult to verify. Those student soldiers who survived and are known today returned to their families three years later, after the signing of the Armistice Agreement in July 1953. The fate of the remaining 28 prisoners who were unable to escape is still unknown. Additionally, none of the bodies were recovered, and no attempts were made to do so.

Out of the 772 South Korean soldiers, 718 were student soldiers.
`,
      },
    },
    {
      id: 19,
      title: {
        ko: `이우근 주제관 : 
        학도병 이우근 이야기`,
        en: 'The Story of Woo-Geun Lee, a Student Soldier',
      },
      image: [
        'https://dt-static.syrup.co.kr/docent/paju/1_18_1.jpg',
        'https://dt-static.syrup.co.kr/docent/paju/1_18_2.jpg',
        'https://dt-static.syrup.co.kr/docent/paju/1_18_3.jpg',
      ],
      location: null,
      docent: {
        ko: `이우근 학도병은 6·25 전쟁에 16세의 나이에 학도병으로 참전하여 1950년 8월 11일, 포항여중 전투 중 포항여자중학교 앞 벌판에서 전사했습니다. 당시 동성중학교 3학년이던 이우근 학도병(1934 – 1950)의 옷 속 수첩에서 핏자국에 얼룩진 그의 일기와 어머니께 전하는 편지가 발견되었습니다. \n
이 편지는 2010년 개봉한 영화 <포화속으로>의 모티브가 되었으며 그의 일기와 편지는 전쟁이 가져오는 파괴에 대한 두려움, 언제 목숨을 잃을지 모른다는 불안감, 조국을 위해 담대히 전쟁 속에 몸을 던진 어린 학도병의 당시 심경을 고스란히 담고 있습니다. `,
        en: `Lee Woo-geun was a student soldier who joined the Korean War at the age of 16 and was killed in action on August 11, 1950, during the Battle of Pohang Girls' Middle School. At the time, Lee Woo-geun (1934-1950), a third-year student at Dongseong Middle School, was found dead in the field in front of Pohang Girls' Middle School. Inside his bloodstained clothes was a notebook containing his diary and a letter addressed to his mother.
This letter served as the inspiration for the 2010 film 71: Into the Fire, and his diary and letter capture the fear of the destruction brought by war, the anxiety of facing imminent death, and the brave resolve of a young student soldier who threw himself into battle for his country.
`,
      },
    },
    {
      id: 20,
      title: { ko: '퀀셋 막사', en: 'Quonset Hut' },
      image: [
        'https://dt-static.syrup.co.kr/docent/paju/2_1_1.jpg',
        'https://dt-static.syrup.co.kr/docent/paju/2_1_2.jpg',
        'https://dt-static.syrup.co.kr/docent/paju/2_1_3.jpg',
      ],
      location: null,
      docent: {
        ko: `퀀셋 막사 이름의 유래는 미국의 해군 기지 퀀셋 포인트라는 곳에서 시작되었습니다. 조립과 철거가 빠르다는 특징이 있으며, 내구성이 강한 아연도금 골 강판 등이 기본 재료로 사용되었습니다.  \n
퀀셋 막사는 제1차 세계대전 당시 영국군이 먼저 사용했으며, 제 2차 세계대전부터 미군도 사용했습니다. 사용 당시에는 숙소, 중대사무실, 비품실, 무기고, 식당 등 다양한 용도에 맞게 길어지거나 T자형으로 변형하여 사용되었습니다. 한국의 경우 추위를 견디기 위해 강판 위에 단열재를 도포해 만들어졌으며, 베트남 같은 고온 다습한 아열대성 기후에서는 베트남 전통 가옥같이 나무 기둥을 세우고 그 위에 막사를 설치하기도 하였다고 합니다. \n
현재 캠프그리브스의 퀀셋 막사는 외부의 모습은 그대로 보존하고 있으며, 내부는 최소한의 리모델링을 통해 전시관으로 사용하고 있습니다.`,
        en: `The Quonset hut (barracks) was named after Quonset Point, a former naval air station.  \n
The Quonset hut, made primarily of durable galvanized corrugated steel sheets, can be assembled and dismantled fast. It was first used by the British military in World War I, and the US military took up use of it starting in World War II. \n
Its layout can be elongated or modified to a T-shape or another shape for use as lodging, company office, supply room, armory, or mess hall. The steel sheets were insulated to provide warmth from the Korean cold. In a hot and humid subtropical climate like Vietnam’s, a Quonset hut could be installed on stilts. The Quonset huts at Camp Greaves—with its external appearance preserved and interior remodeled—are exhibit halls today.`,
      },
    },
    {
      id: 21,
      title: {
        ko: `다큐멘타 4관 :
        DMZ 생태전시관`,
        en: 'Documenta 4',
      },
      image: [],
      location: null,
      locationImage: 'https://paju.s3.ap-northeast-2.amazonaws.com/camp_location_image/16.jpg',
      docent: {
        ko: `이 곳은 과거 저장고와 비품실로 사용되었던 공간입니다. 현재는 버려진 1회용품과 재활용 소재를 활용해 만든 업사이클 예술작품 두 점을 관람하실 수 있습니다. 
두 작품을 통해 기후변화로 변화하고 있는 DMZ 생태계의 모습을 시각적으로 표현하고 있어, 기후변화에 대한 심각성을 일깨워 줄 수 있는 공간입니다.`,
        en: `This space was formerly used as a storage and supply room. Currently, two upcycled artworks made from discarded disposable products and recycled materials are on display here. \n
These two artworks visually represent the changing DMZ ecosystem due to climate change, and the space serves as a reminder of the seriousness of climate change.`,
      },
    },
    {
      id: 22,
      title: {
        ko: `다큐멘타 3관 :
        캠프그리브스의 기억`,
        en: 'Documenta 3: Memories of Camp Greaves',
      },

      image: [
        'https://dt-static.syrup.co.kr/docent/paju/2_3_1.jpg',
        'https://dt-static.syrup.co.kr/docent/paju/2_3_2.jpg',
        'https://dt-static.syrup.co.kr/docent/paju/2_3_3.jpg',
      ],
      location: null,
      locationImage: 'https://paju.s3.ap-northeast-2.amazonaws.com/camp_location_image/12.jpg',
      docent: {
        ko: `과거 중대 본부 사무실로 사용되었던 퀀셋막사입니다. 다큐멘타 3관에서는 캠프그리브스의 기억을 담은 전시를 진행하고 있습니다. \n 
1953년부터 2004년까지 캠프그리브스에 주둔했던 6개 부대의 미군들의 생활을 실제 사진과 영상을 통해 엿볼 수 있습니다. 또한 당시 중대 본부 사무실과 막사를 재현한 포토존이 있으며, 스트링아트를 체험해 볼 수 있습니다.`,
        en: `This Quonset hut served as a headquarters’ company office. \n
In Documenta 3, you will find an exhibition themed “Memories of Camp Greaves.” Here are photographs and videos showing how the members of the six US military units stationed at Camp Greaves from 1953 to 2004 lived. There is a photo zone recreating the facilities of that time, with string art in the relevant theme.`,
      },
    },
    {
      id: 23,
      title: {
        ko: `다큐멘타 2관 :
        DMZ 일원 주한미군`,
        en: 'Documenta 2: US Forces Korea in the DMZ',
      },
      image: [
        'https://dt-static.syrup.co.kr/docent/paju/2_4_1.jpg',
        'https://dt-static.syrup.co.kr/docent/paju/2_4_2.jpg',
        'https://dt-static.syrup.co.kr/docent/paju/2_4_3.jpg',
      ],
      location: null,
      locationImage: 'https://paju.s3.ap-northeast-2.amazonaws.com/camp_location_image/11.jpg',
      docent: {
        ko: `이곳은 과거에 화장실과 샤워실로 사용되던 벽돌 건물입니다. 현재는 DMZ 일원 주한 미군을 주제로 한 전시를 관람하실 수 있습니다. 이 전시는 1960년대부터 1990년대까지 DMZ 최전방에서 근무한 주한 미군의 모습을 사진과 영상으로 보여주고 있습니다. 안쪽에서는 당시 미군들이 불렀던 군가와 훈련 구호를 들을 수 있습니다. 이 군가와 훈련 구호는 주로 50~60명이 모여 오전에 훈련할 때 부르는 것으로, 훈련 동안 동기부여와 파이팅을 높이는 역할을 했습니다. 입구 좌측에 있는 화장실을 살펴보시면, 위아래가 넓게 뚫려있는 것을 발견하실 수 있습니다. 그 이유는 당시 주둔 군인들의 이상 행동을 방지하고, 신속한 조치를 하기 위함입니다.`,
        en: `This is a brick building that was once used as a bathroom and shower facility in the past. Today, it features an exhibition on the US military in the DMZ. \n 
Here are photographs and videos of US military personnel who served on the front line of the DMZ from the 1960s to the 1990s. Farther in, you can hear their military song and training motto. Some 50 to 60 military personnel would sing the song and shout out the training motto when they assembled for morning training, which boosted morale during training. \n 
The stalls in the toilet left of the entrance are exposed at the top and bottom to prevent undesirable behavior by personnel and for swift action to be taken if any undesirable behavior was detected.`,
      },
    },
    {
      id: 24,
      title: {
        ko: `다큐멘타 1관 :
        한국전쟁과 DMZ`,
        en: 'Documenta 1: The Korean War and the DMZ',
      },
      image: [
        'https://dt-static.syrup.co.kr/docent/paju/2_5_1.jpg',
        'https://dt-static.syrup.co.kr/docent/paju/2_5_2.jpg',
        'https://dt-static.syrup.co.kr/docent/paju/2_5_3.jpg',
        'https://dt-static.syrup.co.kr/docent/paju/2_5_4.jpg',
      ],
      location: null,
      locationImage: 'https://paju.s3.ap-northeast-2.amazonaws.com/camp_location_image/10.jpg',
      docent: {
        ko: `미군 주둔 당시 교육실로 사용된 이 공간은 다큐멘타 1관으로, 한국전쟁을 다루는 역사 전시관입니다. 이 전시관은 숫자를 통해 보는 한국전쟁, 한국전쟁의 개괄, 그리고 정전협정 총 세 가지 섹션으로 나누어져 있습니다. \n 
숫자를 통해 보는 한국전쟁에서는 한국전쟁 중 한국군을 비롯해 유엔군, 북한군, 중공군 등 참전 군인의 전사자 2,356,356명, 전쟁을 통해 발생한 이산가족 132,124명, 정전협정일로부터 오늘까지의 날짜 등 한국전쟁과 관련된 숫자를 보실 수 있습니다. \n
그리고 정전협정 포토존에서는 남한 측 대표의 서명란이 추가된 가상의 정전협정서가 있습니다. 남한 측 대표가 되어 정전협정문에 서명해 보세요.`,
        en: `Documenta 1 served as a training facility for the US military. Today, it is an exhibit hall dedicated to the history of the Korean War. \n
This exhibit hall is divided into three sections: Korean War in Figures, Overview of the Korean War, and Korean Armistice Agreement. In the “Korean War in Figures” section, you can find the scale and impact of the Korean War as represented in figures such as the 2,356,356 military personnel killed in action including those of South Korea, UN Forces, North Korea, and China, the 132,124 South Koreans displaced by the war, and the number of days that have passed since the Korean Armistice Agreement. \n 
In the “Korean Armistice Agreement” section is a photo zone where you can take photos of yourself signing the virtual agreement. You can act as the South Korean representative and sign the armistice agreement.`,
      },
    },
    {
      id: 25,
      title: { ko: '스튜디오 BEQ', en: 'Studio BEQ' },
      image: [
        'https://dt-static.syrup.co.kr/docent/paju/2_6_1.jpg',
        'https://dt-static.syrup.co.kr/docent/paju/2_6_2.jpg',
        'https://dt-static.syrup.co.kr/docent/paju/2_6_3.jpg',
      ],
      location: null,
      locationImage: 'https://paju.s3.ap-northeast-2.amazonaws.com/camp_location_image/15.jpg',
      docent: {
        ko: `스튜디오BEQ는 과거 미군 주둔 당시 독신 하사관 숙소로 사용되던 공간입니다. \n
이 건물은 미국서부영화에 흔히 등장하는 모텔, 그 건물과 같은 형태를 가지고 있습니다. 많은 미디어 창작자들에게 신선한 영감을 주는 건물이라 뮤직비디오나 아이돌 화보촬영 공간으로 인기가 많습니다. 로꼬와 쌈디 아시나요? 이곳에 ‘모텔’ 간판을 걸어두고 밤에 뮤직비디오 촬영을 하고 간 곳이기도 하고요. SM소속사의 NCT-DREAM이라는 아이돌 가수가 화보촬영을 하고 간 곳이기도 하고 2022년에는 레드벨벳슬기와 래퍼 비오의 뮤직비디오 촬영 현장이기도 했답니다. \n
현재 1층은 중립국감독위원회 국가별로 전시관을 조성하여 새로 태어난 역사문화공간입니다.  \n
이제 스튜디오BEQ 안의 전시관을 하나하나 안내해드리겠습니다.`,
        en: `Level 1 of Studio BEQ is the permanent exhibition on the Neutral Nations Supervisory Commission (NNSC), which includes exhibits on Switzerland, Sweden, Czechoslovakia, and Poland—the four members of the NNSC—and the photo exhibition Foot Bridge by Lieutenant Commander Daniel Thomas Faller, a Swiss representative who served on the NNSC. The Studio BEQ building served as lodging for single noncommissioned officers when the US military was stationed at Camp Greaves. Its structural characteristics, especially its hallways, are representative of American architecture. `,
      },
    },
    {
      id: 26,
      title: { ko: '폴란드 전시관', en: 'Polish Exhibit Hall' },
      image: [
        'https://dt-static.syrup.co.kr/docent/paju/2_7_1.jpg',
        'https://dt-static.syrup.co.kr/docent/paju/2_7_2.jpg',
      ],
      location: null,
      locationImage: 'https://paju.s3.ap-northeast-2.amazonaws.com/camp_location_image/15.jpg',
      docent: {
        ko: `다음 보실 관은 폴란드 전시관으로 폴란드로 간 북한 전쟁고아들의 모습을 볼 수 있습니다. \n 
김일성 주석은 바르샤바조약기구 가입국들에게 한국 전쟁의 피해 어린이들을 도와달라는 요청해 전쟁고아 1500명 폴란드에서 받아들였습니다. 북한 고아들은 폴란드 프와코비체역에 도착했을 당시에 가방 하나 달랑 들고 왔으며 그들의 형색은 너무나도 비참했다고 합니다. \n
폴란드는 이들을 잘 보살펴야 한다는 사명감에 최고의 의사, 선생님, 보모로 구성해 보살폈다고 합니다. 북한 고아들은 1959년 북한이 전쟁의 피해를 털고 일어나, 자립할 수 있게 되어 다시 북한으로 송환됩니다. 북한은 보모와 아이들이 연락하지 못하도록 연락망도 차단하자 아이들이 북한에 적응하기 힘들었다고 합니다. 또한 이 중에는 성장해 외교관으로 활동 한 아이도 있었다고 합니다. \n
폴란드는 70여 년 전, 한국전쟁의 고아들을 지극정성으로 보살폈던 국가였습니다. 2022년 2월 러시아가 우크라이나를 침공하여 지금까지 전쟁이 이어지고 있는 지금, 폴란드는 여성과 어린이, 노약자 등 난민을 안전하게 대피시키고, 이들의 의식주 문제를 해결하기 위해 막대한 재정과 자원을 쏟아붓는 등 우크라이나 난민을 적극적으로 돕고 있습니다. \n 
특히나 신문 스크랩을 통해 볼 수 있듯이 우크라이나 난민들을 폴란드 학교에서 품어주어 자국학생과 함께 교육받도록 하는 등, 70여 년 전의 발걸음을 지금도 이어 걸어가고 있음을 바라볼 수 있습니다.`,
        en: `Here are photographs documenting North Korean children orphaned in the war who had lived in Poland from 1951 to 1959. \n
Kim Il-sung, the North Korean leader at the time, requested assistance from the member countries of the Warsaw Pact for North Korean orphans in 1951. \n 
Poland agreed to assist and accepted 1,500 North Korean orphans. Poland took care of the children, organizing medical personnel, teaching staff, and foster parents. \n 
Once North Korea had gotten back on its feet by 1959, the children were returned to North Korea. It is known that some of them ended up working as diplomats.`,
      },
    },
    {
      id: 27,
      title: { ko: '체코슬로바키아 전시관', en: 'Czechoslovakian Exhibit Hall' },
      image: [
        'https://dt-static.syrup.co.kr/docent/paju/2_8_1.jpg',
        'https://dt-static.syrup.co.kr/docent/paju/2_8_2.jpg',
      ],
      location: null,
      locationImage: 'https://paju.s3.ap-northeast-2.amazonaws.com/camp_location_image/15.jpg',
      docent: {
        ko: `이 전시관은 체코슬로바키아 중립국감독위원단이 본 1950년대 북한의 일상을 담은 사진들을 전시하고 있습니다. \n 
개성의 한옥마을, 시장, 빨래터, 결혼식 함진아비의 모습을 흑백사진에서부터 컬러사진까지 다양한 역사적인 사진 작품을 감상하실 수 있습니다. \n 
체코슬로바키아에는 아마추어 사진작가들이 많아서 중립국감독위원회 대표단원 중에도 성능 좋은 카메라와 코닥 필름을 소지한 군인들도 있었던 것으로 전해집니다. 사진 촬영 기술이 뛰어난데다가 촬영이 허락되었기 때문에 이런 좋은 기록을 남길 수 있었습니다.`,
        en: `Here are photographs showing life in North Korea in the 1950s, as seen through the eyes of the Czechoslovakian delegation to the Neutral Nations Supervisory Commission (NNSC). \n 
There are black-and-white and color scenes from traditional Korean villages, markets, laundry, weddings, and other places and events in Kaesong. \n 
It is assumed that there were some amateur photographers from the Czechoslovakian delegation to the NNSC with quality cameras and film. Skilled photography combined with authorization of photography has resulted in such valuable records.`,
      },
    },
    {
      id: 28,
      title: { ko: '스웨덴 전시관', en: 'Swedish Exhibit Hall' },
      image: [
        'https://dt-static.syrup.co.kr/docent/paju/2_9_1.jpg',
        'https://dt-static.syrup.co.kr/docent/paju/2_9_2.jpg',
        'https://dt-static.syrup.co.kr/docent/paju/2_9_3.jpg',
      ],
      location: null,
      locationImage: 'https://paju.s3.ap-northeast-2.amazonaws.com/camp_location_image/15.jpg',
      docent: {
        ko: `스웨덴 전시관에서는 한국전쟁 동안 스웨덴이 한국에 기여한 역사와 중립국감독위원회 스웨덴 캠프를 간접적으로 경험할 수 있습니다. \n 
스웨덴은 한국전쟁 당시 남한에 의료 지원 부대를 최초로 파병한 부대입니다. 이는 서울의 국립의료원 창설에 도움을 주었다고 합니다. 한국전쟁 정전협정 당시, 스웨덴은 100여 명의 대표단을 파견하였으며, 이후 인원을 몇 차례 줄이면서 현재는 판문점에서 장교와 부사관 등 5명이 근무하고 있습니다. \n 
2018년에 스웨덴은 중립국감독위원회에 여성 대원을 최초로 파견하였고, 2023년에는 여성 장군을 대표로 파견하는 등, 여성 군인의 활동이 활발한 국가입니다.`,
        en: `Offered here is an experience of Sweden’s contributions to Korea during the Korean War, and the camp of the Swedish delegation to the Neutral Nations Supervisory Commission (NNSC). \n 
Sweden was the first country to dispatch medical support units to South Korea in the Korean War. Sweden’s medical assistance contributed to the formation of today’s National Medical Center. At the time of the signing of the Korean Armistice Agreement, Sweden sent a delegation of some 100 to South Korea. \n 
Their number has decreased over the years, and only five remain in Panmunjom today. Sweden has been noted for the activity of its female military personnel in its participation in the NNSC, having deployed a woman to the NNSC for the first time in 2018, which was followed by a delegation led by a female commander in 2023.`,
      },
    },
    {
      id: 29,
      title: { ko: '도보다리 전시관', en: 'Foot Bridge Exhibit Hall' },
      image: [
        'https://dt-static.syrup.co.kr/docent/paju/2_10_1.jpg',
        'https://dt-static.syrup.co.kr/docent/paju/2_10_2.jpg',
      ],
      location: null,
      locationImage: 'https://paju.s3.ap-northeast-2.amazonaws.com/camp_location_image/15.jpg',
      docent: {
        ko: `중립국감독위원회 스위스 파견단으로 근무했던 다니엘 토마스 팔러 소령이 촬영한 판문점 ‘THE BLUE BRIDGE - Feeling and Emotions’ 도보다리 야경 사진입니다. 그는 복무 중 밤낮없이 건너다니며 남과 북의 선전방송을 들었다고 합니다. 팔러 씨는 65년간 한국에 존재하지만, 한국인들은 건널 수 없는 다리이자 ‘분단의 상징’인 도보다리에서 희망의 싹을 틔운 ‘파란 다리’가 되길 바라고 있습니다. 이 다리는 확대 공사를 한 후 2018년 4월 27일 남한의 문재인 대통령과 북한의 김정은 국무위원장의 남북정상회담 장소로 사용되었습니다.`,
        en: `Lieutenant Commander Daniel Thomas Faller, a Swiss delegate who served on the Neutral Nations Supervisory Commission (NNSC), captured this night scene of the Foot Bridge, titled The Blue Bridge – Feeling and Emotions. \n
During his time in Panmunjom, Faller crossed the Foot Bridge frequently, where he could hear propaganda broadcast by North and South Korea. \n 
Faller hopes that the Foot Bridge—a 65-year-old symbol of Korea’s division—would become a “blue bridge,” a symbol of hope for the two Koreas’ reunification. \n 
The Foot Bridge had undergone expansion before it was used as a location for a summit between President Moon Jae-in and Supreme Leader Kim Jong-un on April 27, 2018.`,
      },
    },
    {
      id: 30,
      title: { ko: '스위스 전시관', en: 'Swiss Exhibit Hall' },
      image: [
        'https://dt-static.syrup.co.kr/docent/paju/2_11_1.jpg',
        'https://dt-static.syrup.co.kr/docent/paju/2_11_2.jpg',
        'https://dt-static.syrup.co.kr/docent/paju/2_11_3.jpg',
      ],
      location: null,
      locationImage: 'https://paju.s3.ap-northeast-2.amazonaws.com/camp_location_image/15.jpg',
      docent: {
        ko: `스위스 전시관에서는 ‘고향과 멀리 떨어진 나라를 연결하다’라는 주제로 판문점 근무 스위스 장교들의 긴 여정, 미지의 나라인 한국으로의 도착, 당시 통신실을 재현한 공간, 총 세 가지 섹션을 보실 수 있습니다. \n 
1953년 7월, 중립국감독위원회 스위스 대표단 146명은 본국을 떠나 8,300km 떨어진 한국으로 이동했습니다. 당시에는 한국과 스위스를 연결하는 직항편이 없었기 때문에, 민간항공기와 군용 항공기를 환승하며 20일 동안이나 긴 여행이 지속되었습니다.  \n
이 전시관에서는 스위스 대표단이 처음 출발할 때의 모습부터, 경유지였던 미국 본토와 하와이, 그리고 전쟁으로 폐허가 된 한국의 모습을 엿보실 수 있습니다. 더욱 특별한 점은 판문점을 건축하고 있는 사진과 판문점 도보다리의 최초 모습을 전시하고 있습니다`,
        en: `The Swiss Exhibit Hall, whose theme is Linking Switzerland (Home) to Panmunjom (Mission), consists of three sections: Long Journey of the Swiss Officers, Arrival: Unknown Nation Korea, and Communication Room. In July 1953, a Swiss delegation of 146 to the Neutral Nations Supervisory Commission (NNSC) traveled over 8,300km to Korea. \n 
At the time, there were no direct flights connecting Korea and Switzerland, making their journey a long one taking some 20 days with multiple transfers between civilian and military flights. \n 
Here, there are images of the Swiss delegation at their departure from home and in America and Hawaii on the way to Korea as well as images of a war-torn Korea. Also shown are images of the construction of Panmunjom including how the Foot Bridge originally looked.`,
      },
    },
    {
      id: 31,
      title: { ko: '기획전시관 1', en: 'Permanent Exhibition 1' },
      image: [
        'https://dt-static.syrup.co.kr/docent/paju/2_12_1.jpg',
        'https://dt-static.syrup.co.kr/docent/paju/2_12_2.jpg',
        'https://dt-static.syrup.co.kr/docent/paju/2_12_3.jpg',
        'https://dt-static.syrup.co.kr/docent/paju/2_12_4.jpg',
      ],
      location: null,
      locationImage: 'https://paju.s3.ap-northeast-2.amazonaws.com/camp_location_image/8.jpg',
      docent: {
        ko: `과거 중대사무실로 사용되었던 기획전시관 1은 현재 중립국감독위원회 박물관으로 사용되고 있습니다. \n 
중립국감독위원회는 1953년 7월 정전협정 이후 한국전쟁에 전투부대를 파견하지 않았던 국가 중 4개국으로 구성된 위원회입니다. 당시 조선인민군과 중국인민지원군은 폴란드와 체코슬로바키아를, 국제연합군(유엔사)은 스웨덴과 스위스를 지명하였습니다. \n 
이들의 주요 임무는 정전협정 준수를 위한 감독, 감시, 시찰 및 조사의 역할입니다. 현재 폴란드와 체코슬로바키아는 본국으로 철수하였으나, 스웨덴과 스위스는 각 5명씩 판문점에 주둔하며 중립국감독위원회의 역할을 수행하고 있습니다. \n
본 전시관은 중립국감독위원회의 회의실인 판문점 T1을 재현하여 책상, 의자 등 동일한 가구 배치와 물품들이 연출되어 있는 것이 특징입니다. 이번 전시에서는 중립국감독위원회가 기증한 물품 및 사진을 감상하실 수 있습니다.`,
        en: `Permanent Exhibition is the Neutral Nations Supervisory Commission Museum. \n 
This facility used to serve as a headquarters’ company office. The Neutral Nations Supervisory Commission (NNSC) was formed after the signing of the Korean Armistice Agreement in July 1953 by four countries that had not deployed military forces to partake in the Korean War. \n 
The four countries are Poland and Czechoslovakia—nominated by North Korea and China—and Sweden and Switzerland, nominated by the UN. Supervision, surveillance, inspection, and investigation are their major four roles for the observance of the Korean Armistice Agreement. Poland and Czechoslovakia have withdrawn their delegations, but Sweden and Switzerland to this day each post five representatives to Panmunjom to perform the function of the NNSC. \n
This exhibit hall features a reproduction including the same placement of furniture such as desks, chairs, and other items of Panmunjom T1, the conference room of the NNSC. You can find various items and photographs donated by the NNSC.
`,
      },
    },
    {
      id: 32,
      title: { ko: '탄약고', en: 'Powder Magazine' },
      image: [
        'https://dt-static.syrup.co.kr/docent/paju/2_13_1.jpg',
        'https://dt-static.syrup.co.kr/docent/paju/2_13_2.jpg',
      ],
      location: null,
      locationImage: 'https://paju.s3.ap-northeast-2.amazonaws.com/camp_location_image/5.jpg',
      docent: {
        ko: `탄약고는 미군 주둔 당시 문산 지역의 미군 부대에 탄약을 보급하기 위해 사용되었던 곳입니다. \n 
이 탄약고는 그 당시의 형태를 그대로 보존하고 있으며, 입구 나무 계단과 내부 조명을 제외하고는 미군이 사용한 그대로 모습을 간직하고 있습니다. \n 
탄약고의 외부 상부는 위장을 위해 나무를 심어 언덕처럼 보이도록 조성되어 있습니다. 내부 구조는 탄약 폭발 시 외부로의 피해를 방지하기 위해 견고하고 두꺼운 콘크리트로 만들어져 있으며, 자연 환기 시스템과 누수 방지를 위한 T자형 환기관이 설계되어 있습니다. \n 
탄약고의 바닥을 보시면, 미군 주둔 당시의 탄 보관 표식이 바닥에 그대로 남아 있습니다. 현재는 캠프그리브스에서 가장 인기 있는 전시관으로 활용되고 있으며 유사시에는 직원들의 대피 장소로도 활용됩니다.`,
        en: `The US military maintained a powder magazine—a storehouse where weapons and ammunition are stored—in Munsan. \n 
This powder magazine has been preserved in its original form. With the exception of the wooden stairs and the lighting inside, it stands just the way it used to be when the US Army was here using it. The top exterior is camouflaged in vegetation to appear like a hill. Inside, concrete reinforcement prevents damage from extending outside in the event of an explosion, with a T-shaped ventilation duct securing natural ventilation and preventing water leaks. Look down at the floors and you will see outlines indicating where items should be placed. \n
This is the most popular exhibit hall at Camp Greaves. In emergencies, it serves as the evacuation point for staff. `,
      },
    },
    {
      id: 33,
      title: { ko: '탄약고 1동 : 예술창작작품', en: 'Powder Magazine 1: Artwork' },
      image: [
        'https://dt-static.syrup.co.kr/docent/paju/2_14_1.jpg',
        'https://dt-static.syrup.co.kr/docent/paju/2_14_2.jpg',
        'https://dt-static.syrup.co.kr/docent/paju/2_14_3.jpg',
        'https://dt-static.syrup.co.kr/docent/paju/2_14_4.jpg',
      ],
      location: null,
      locationImage: 'https://paju.s3.ap-northeast-2.amazonaws.com/camp_location_image/5.jpg',
      docent: {
        ko: `탄약고 1동에는 이승근 작가의 미디어 아트 작품 ‘이 선을 넘지 마시오’를 전시하고 있습니다. \n 
이 작품은 프로젝션 맵핑을 통해 관객과 함께 군사분계선을 상징하는 선을 따라 분단의 어두운 역사에서 밝은 평화와 희망의 DMZ 생태계로 향하는 메시지를 전달합니다. 작가는 전쟁을 목표로 한 탄약고의 한 발이, 평화를 목표로 한 우리의 한발로 DMZ의 가치를 체득하길 바라고 있습니다.`,
        en: `Do Not Cross This Line by artist Lee Seung-geun is on display here. \n 
Projection mapping takes you on a walk along the Military Demarcation Line, a metaphor for departure from the dark times of war and division to a bright future of peace and hope. Lee wishes that every shot stored in the powder magazine would be replaced by one step closer to peace.`,
      },
    },
    {
      id: 34,
      title: { ko: '탄약고 2동 : 예술창작작품', en: 'Powder Magazine 2: Artwork' },
      image: [
        'https://dt-static.syrup.co.kr/docent/paju/2_15_1.jpg',
        'https://dt-static.syrup.co.kr/docent/paju/2_15_2.jpg',
        'https://dt-static.syrup.co.kr/docent/paju/2_15_3.jpg',
      ],
      location: null,
      locationImage: 'https://paju.s3.ap-northeast-2.amazonaws.com/camp_location_image/5.jpg',
      docent: {
        ko: `탄약고 2동에는 김명범 작가의 작품인 '원(One)'이 설치되어 있습니다. \n 
이 작품은 탄약고 내의 인공물과 자연물, 다양한 물질을 결합한 설치 미술 작품으로, 갈등과 화해의 에너지를 표현하고 있습니다. 작가는 주변 대상들이 어떻게 기억되고 있는지를 사물들의 속삭임을 통해 탐구하고, 친밀한 대화를 통해 성찰하고자 했습니다. \n 
작품은 단순히 인공물과 자연물, 또는 생과 사의 결합이라는 대립적인 측면을 강조하는 것이 아니라, 이러한 새로운 결합에서 탄생하는 만남과 교차점, 그리고 그 교집합에서 비롯되는 새로운 이야기와 에너지 생명력에 주목합니다. 이 작품을 통해 화해의 에너지가 평화와 희망을 상징적으로 보여줍니다.`,
        en: `One by artist Kim Myeong-beom is on display here. \n 
A work of installation art created from powder magazine contents, natural matter, and other materials, it is an expression of the energy of conflict and reconciliation. \n
Kim explored memories of the objects, finding inner dialog that inspired this piece, which is not an emphasis on the diametric opposition of the natural and artificial, life and death but a highlight of the encounter and crossing begotten by their coming together, and the ensuing stories and life energy that. One is symbolism for the role of the energy of reconciliation in peace and hope.`,
      },
    },
  ]);

  const getCampContentById = ({ id }) => {
    const content = campContentListRef.value.find((content) => content.id === id);

    return content;
  };
  return {
    campContentListRef,
    campIntroContentListRef,
    getCampContentById,
  };
});
