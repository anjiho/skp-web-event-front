import { computed, ref } from 'vue';
import { defineStore, storeToRefs } from 'pinia';
import { useLanguageStore } from './useLanguageStore';

export const useMainContentStore = defineStore('mainContent', () => {
  const { isKorean } = storeToRefs(useLanguageStore());
  const complateMainContentListRef = ref(JSON.parse(localStorage.getItem('complateMainContentList')) || []);
  const isDocentAllClear = computed(() => {
    return complateMainContentListRef.value.length === 5;
  });

  const onboardingContent = computed(() => {
    const content = {
      id: 0,
      contentType: 1,
      title: isKorean.value ? '임진각 평화누리 전체' : 'Imjingak Pyeong-Hwa Nuri',
      image: 'https://cdn.jsdelivr.net/gh/HEOJUNFO/paju/main_content_00.png',
      location: null,
      tts: isKorean.value
        ? 'https://cdn.jsdelivr.net/gh/HEOJUNFO/paju/peace-KOR-01-01-01.mp3'
        : 'https://cdn.jsdelivr.net/gh/ganggyunggyu/PAJU_RESOURCES/DOCENT_ENG/main/peace-ENG-01.mp3',
      docent: isKorean.value
        ? `안녕하세요. 임진각 평화누리 AI 도슨트 가이드입니다. 평화와 바람이 머무는 곳 '임진각 평화누리'에 오신 걸 환영합니다.
이곳은 연간 2백만 명이 방문하는 '한국에 가봐야 할 곳 50곳'에 선정된 우리나라 대표 관광지입니다. 여러분은 지금부터 여기서 볼 수 있는 3천여 개의 바람개비와 함께 일상 속의 평화로운 쉼을 누릴 수 있습니다.
임진각 평화누리는 다채로운 안보, 평화 시설과 다양한 문화공간, 아름다운 자연환경으로 구성되어 있습니다. 지금부터 제가 이곳에서 오늘 하루 재미있고 의미 있게 즐길만한 장소를 추천드릴게요.
그럼 아래 보이는 추천 장소의 도슨트 보기를 눌러주세요. 제가 다시 나와 자세히 소개드릴께요!`
        : `Hello! I'm your AI docent guide of Imjingak Pyeong-Hwa Nuri! Welcome to 'Imjingak Pyeong-Hwa Nuri,' a place where peace and wind reside. This site is one of Korea's top 50 must-visit tourist destinations, attracting 2 million visitors annually. Here, you can enjoy a peaceful break from your daily life alongside the 3,000 pinwheels.
Imjingak Pyeong-Hwa Nuri is a place rich with diverse peace-related facilities, various cultural spaces, and beautiful natural surroundings. From now on, I will recommend some interesting and meaningful places to explore during your visit today.
At each recommended location, you can scan the AI docent QR codes where I'll reappear to provide more detailed information. See you again soon!`,
      latLng: null,
    };

    return content;
  });

  const mainContentList = computed(() => [
    {
      id: 1,
      contentType: 1,
      title: isKorean.value ? '임진각 소개 도슨트' : 'Imjingak',
      enTitle: 'Imjingak',
      char: 'Green',
      image: 'https://cdn.jsdelivr.net/gh/HEOJUNFO/paju/main_content_00.png',
      location: null,
      tts: isKorean.value
        ? 'https://cdn.jsdelivr.net/gh/HEOJUNFO/paju/peace-KOR-02-01-01.mp3'
        : 'https://cdn.jsdelivr.net/gh/ganggyunggyu/PAJU_RESOURCES/DOCENT_ENG/main/peace-ENG-02-01.mp3',
      docent: isKorean.value
        ? `임진각은 1950년 6월 25일 발발한 한국전쟁과 그 이후의 민족대립으로 인한 비극이 그대로 남아 있는 대한민국 대표 평화관광지입니다.
이곳에서 바로 전쟁의 아픈 흔적을 살펴보면서 평화의 소중함을 배울 수 있는 곳이에요. 임진각은 휴전선에서 불과 7킬로미터 떨어진 곳으로 서울보다 개성이 더 가까운 우리나라 대표 평화관광지 입니다.
임진각 주변에는 임진강지구 전적비, 미국군 참전비 등 전적비가 있으며, 남북 분단 전 한반도 북쪽의 끝 신의주까지 달리던 기차가 이곳에 멈추어 전시되고 있습니다.
그리고 임진강 위에 보이는 임진철교는 2개의 다리가 나란히 있었으나 전쟁 시 하나는 파괴되어 철교의 교각만 남아 전쟁의 흔적을 그대로 보여주고 있어요. 
또 이곳에는 망배단이 있는데, 망배단은 휴전선 북쪽에 고향을 가진 실향민들이 매년 설날과 추석 때나 가족이 보고 싶을 때에 고향과 조금이라도 가까운 이곳에서 이북에 계신 부모, 조부모에게 배례하는 장소입니다.
소식이 끊겨 생사도 불명확한 가족을 애타게 찾는 이산가족의 아픔이 서려있는 곳이기도해요.
여기에 오시면 주변에 임진강 독개다리와 장단역 중기기관차를 방문하시는 것도 추천드려요.
독개다리는 육이오 전쟁때 폭격으로 파괴된 교각을 활용하여 전잰 전 철교의 형태를 재현해 만든 관광형 인도교 이고, 장단역 중기기관차는 전쟁때 후퇴하던 연합군이 운반 중이던 군수물자를 북한군에게 이용될 것을 우려하여 폭파한 열차를 복원 과정을 거친 후 임진강에 전시한 것이에요.
그리고 군사시설로 사용중인 지하벙커를 잭구성한 예술체험공간인 벙커전시관 BEAT 131도 있어 이곳에서는 다양한 영상자료와 미디어아트를 만날 수 있어요.
이곳은 분단의 아픔을 되새기며 통일을 염원하는 통일안보관광지로 매년 수백만명의 내·외국인이 방문하고 있어요. 이처럼 다양한 전쟁 유물이 산재되어 있으며, 전시관은 물론 주변에 평화누리, 임진각 평화 곤돌라, 6.25 전쟁 납북자 기념관, 어린이 놀이시설 등의 새로운 시설이 많이 있으니 이곳을 모두 보면서 즐거운 시간 되셨으면 좋겠습니다.`
        : `"Imjingak is a prominent tourism site in South Korea, symbolizing the tragic consequences of the Korean War, which broke out on June 25, 1950. Here, visitors can reflect on the painful remnants of the war and learn the importance of peace. Located just 7 kilometers from the armistice line, Imjingak is closer to Kaesong than to Seoul.
Around Imjingak, you will find several battle monuments, including the Imjin River District Battle Monument and the U.S. Army Participation Monument. There is also a train on display here that once ran all the way to Sinuiju, the northernmost part of the Korean Peninsula. before the division of North and South Korea. before being halted here due to the division. and The Imjin Railway Bridge, visible above the Imjin River, used to consist of two parallel bridges. However, one was destroyed during the war, leaving only the bridge's piers as a testament to the scars of war.
Here, you will also find Mangbaedan, an altar where displaced people, whose hometowns lie north of the armistice line, come to pay respects to their parents and grandparents who remain in the North. They visit during Lunar New Year, Chuseok, or whenever they long to see their families, as this is the closest place they can reach to their hometowns. Mangbaedan also holds the sorrow of divided families who desperately search for loved ones, with no news of their whereabouts or even their survival.
While you're here, I also recommend visiting the Imjin River Dokgae Bridge and the Jangdan Station Steam Locomotive. The Dokgae Bridge was destroyed during the Korean War but has since been restored as a tourist footbridge, recreating the original railroad bridge. The Jangdan Station Steam Locomotive was part of a military supply train that was blown up by retreating Allied forces to prevent its use by North Korean forces. It has since been restored and displayed here at Imjingak.
Additionally, there’s the Bunker Exhibition Hall BEAT 131, an artistic experience space built within a military bunker. Here, you can enjoy various video materials and media art.
Imjingak serves as a symbol of the pain of division and the hope for reunification, attracting millions of domestic and international visitors annually. The area is dotted with war relics, exhibition halls, and newer facilities such as Peace Nuri, the Imjingak Peace Gondola, the Korean War Abductees Memorial Hall, and children's play facilities. I hope you have a meaningful and enjoyable time exploring everything this area has to offer.
"`,
      latLng: {
        lat: 37.8897444,
        lng: 126.7402185,
      },
    },
    {
      id: 2,
      contentType: 1,
      title: isKorean.value ? '캠프그리브스 (갤러리그리브스) 도슨트' : 'Camp Greeves (Gallery Greeves)',
      enTitle: 'Camp Greeves (Gallery Greeves)',
      char: 'Red',
      image: 'https://paju.s3.ap-northeast-2.amazonaws.com/camp_gallay.jpeg',
      location: null,
      tts: isKorean.value
        ? 'https://cdn.jsdelivr.net/gh/HEOJUNFO/paju/peace-KOR-02-02.mp3'
        : 'https://cdn.jsdelivr.net/gh/ganggyunggyu/PAJU_RESOURCES/DOCENT_ENG/main/peace-ENG-02-02.mp3',
      docent: isKorean.value
        ? `캠프그리브스에 오신 여러분을 환영합니다. 
캠프그리브스는 1953년 7월 27일 한국전쟁 정전협정 이후부터 2004년 8월까지 50여 년간 6개의 미군 부대가 주둔했던 공간입니다.
마지막으로 주둔했던 미 육군 2사단 506연대가 2004년 이라크 파병을 계기로 미군은 철수하게 되었고, 그 후 캠프그리브스는 2007년 한국 정부에 반환되었습니다.
그리고 2012년 경기도, 1사단, 파주시, 경기관광공사의 노력으로, 2013년부터는 국내 유일한 민통선 내 유스호스텔과 전시관으로 운영되고 있습니다.
캠프그리브스는 국내에서 가장 오래된 미군기지 중 하나로, 1950년대부터 1990년대까지 미군의 다양한 건축양식과 생활의 흔적을 만나 보실 수 있습니다.
또한 여러 전시관에서 한국전쟁 역사와 예술작품을 관람하실 수 있어 DMZ의 역사, 문화, 예술이 집약된 숙박형 문화예술 체험 공간으로 DMZ 평화 관광 활성화를 위한 거점 시설로 활용되고 있습니다.
잠시 캠프그리브스의 어원을 소개하자면 미군은 해외파병 부대의 부대명에 '캠프(Camp)'를 붙이며, 전쟁이나 훈련 중 공로를 세운 군인의 이름을 사용합니다.
캠프그리브스의 '그리브스(Greaves)'는 클린턴 그리브스라는 인물의 이름에서 유래했습니다. 미국 남북전쟁 시기에 동료 기병을 구하기 위해 아파치(인디언) 부족을 물리친 클린턴 그리브스 하사를 기리기 위함입니다.
그럼 지금부터 캠프그리브스의 첫관문인 갤러리 그리브스에 대해서 소개해 드릴께요. 잘 들어주세요!
갤러리 그리브스는 미군 주둔 당시 볼링장으로 사용되었던 공간을 2020년에 리모델링하여 현재와 같이 파주임진각평화곤돌라를 방문하는 관람객을 위한 전시 및 휴게 공간으로 리뉴얼 되었습니다.
전시 주제인 ‘젊은 날의 초상, 우리들의 젊은 날’은 한국전쟁에서 젊은 날들을 보냈던 UN 파병 용사, 종군기자에 대한 이야기와 우리나라 학도병의 이야기를 담고 있습니다.
또한 중립국감독위원회 스위스로부터 제공받은 정전협정서 사본을 제공받아 정전 70년 특별전시 ‘세 개의 선’이 전시를 진행하고 있습니다.
갤러리 그리브스는 경기관광공사가 중립국 감독위원회 스위스로부터 정전협정서 사본을 제공받아 특별전을 진행하고 있는데, 협정문과 지도, DMZ 포토존으로 구성되어 정전협정에 대한 내용을 보실 수 있습니다.
그리고 안으로 들어가면 육이오 전쟁때 활약한 다양한 인물과 전투 그에 관련된 전시물들을 보실 수 있습니다. 특히 존리치가 찍은 한국전쟁에 대한 생생한 컬러사진들, 종군기자로써 한국전쟁을 전세계에 알린 마거릿 하긴스 이야기등 생생한 사진과 인물정보를 만나보실수 있으며, 미국 스미스 부대를 포함한 전세계 21개국의 파병 장병에 대한 자료로 관람 하실 수 있습니다.
그리고 군인 신분도 아닌 학도병 신분으로 전쟁에서 국가를 위해 헌신한 학도병에 대한 자료도 보실 수 있는데, 이들에 대한 자료를 자녀들과 함께 보면서 학도병들의 국가에 대한 희생과 헌신을 기려봤으면 좋겠습니다.
그럼 갤러리 그리브스에 들어가셔서 각 전시물들을 의미있게 관람하셨으면 좋겠습니다! 참고로 각 전시물 소개에 대한 내용을 전시물 옆에 QR로도 확인할 수 있으니 꼭 한번 들어보세요!`
        : `"After the Korean Armistice Agreement of July 27, 1953 US military units were stationed at Camp Greaves for 50 years until August 2004. With the deployment of the 506th Regiment of the US Army 2nd Infantry Division—the last US military unit to hold post at Camp Greaves—to Iraq in 2004, the US military withdrew from Camp Greaves. In 2007, Camp Greaves was returned to the Korean government. Following the efforts made by the Gyeonggi 
Provincial Government, Republic of Korea Army 1st Infantry Division, Paju City, and Gyeonggi Tourism Organization in 2012, Camp Greaves has been operating the only youth hostel and exhibit hall in the Civilian Control Line since 2013.
Camp Greaves, one of the oldest US military bases in Korea, is an example of US military architecture and living spanning the period from the 1950s to the 1990s. Comprising several exhibit halls that serve as a guide to the history of the Korean War and display artwork related to it, Camp Greaves is a destination for experiencing the history, culture, and art of the DMZ, offering on-site lodging. Today, Camp Greaves serves as a base for DMZ Peace tourism 
The US Army bowling club was remodeled into Gallery Greaves in 2020 for visitors to the Paju Imjingak Peace Gondola. Themed Portrait of the Days of Youth, Days of Our Youth, the permanent exhibition tells the story of the young men of the UN forces, war correspondents, and South Korean student soldiers who were active in the Korean War. At present, the special exhibition Three Lines is held in commemoration of 70 years of armistice. It features a copy of the Korean Armistice Agreement supplied by Switzerland."`,
      latLng: { lat: 37.8969, lng: 126.7309 },
    },
    {
      id: 3,
      contentType: 1,
      title: isKorean.value ? '캠프그리브스 추가개방지역' : 'Camp Greeves Extended Area',
      enTitle: 'Camp Greeves Extended Area',
      image: 'https://paju.s3.ap-northeast-2.amazonaws.com/camp_main.jpeg',
      location: null,
      char: 'Blue',
      tts: isKorean.value
        ? 'https://cdn.jsdelivr.net/gh/HEOJUNFO/paju/peace-KOR-02-03.mp3'
        : 'https://cdn.jsdelivr.net/gh/ganggyunggyu/PAJU_RESOURCES/DOCENT_ENG/main/peace-ENG-02-03.mp3',
      docent: isKorean.value
        ? `이번 10월부터 드디어 추가개방하는 캠프그리브스 2차 개방지역에 대해서 소개드리겠습니다.
들어가시면 왼쪽으로 스튜디오 BEQ를 만나보실 수 있어요. 1층은 중립국감독위원회 상설 전시 공간으로 스위스, 스웨덴, 체코슬로바키아, 폴란드 4개 국가와 스위스 중립국감독위원회 근무했던 다니엘 토마스 팔러 소령이 촬영한 도보다리 사진관으로 구성되어 있습니다. 스튜디오 BEQ 건물은 과거 미군 주둔 당시 독신 하사관 숙소로 사용되던 공간으로, 미국 복도식 건물의 특성을 잘 보여주고 있습니다.
스튜디오BEQ 를 보시고 아래 양쪽으로 기획전시관 시설을 만나실 수 있어요.  과거 중대사무실로 사용되었던 기획전시관 1은 현재 중립국감독위원회 박물관으로 사용되고 있습니다. 중립국감독위원회는 1953년 7월 정전협정 이후 한국전쟁에 전투부대를 파견하지 않았던 국가 중 4개국으로 구성된 위원회입니다. 당시 조선인민군과 중국인민지원군은 폴란드와 체코슬로바키아를, 국제연합군(유엔사)은 스웨덴과 스위스를 지명하였습니다.  현재 폴란드와 체코슬로바키아는 본국으로 철수하였으나, 스웨덴과 스위스는 각 5명씩 판문점에 주둔하며 중립국감독위원회의 역할을 수행하고 있습니다. 전시관은 중립국감독위원회의 회의실인 판문점 T1을 재현하여 책상, 의자 등 동일한 가구 배치와 물품들이 연출되어 있는 것이 특징이에요. 가시면 중립국감독위원회가 기증한 물품 및 사진을 감상하실 수 있습니다 
기획전시관 뒷편으로 다큐멘타 전시관이 있어요. 다큐멘타 1관은 미군 주둔 당시 교육실로 사용된 공간으로 현재는 한국전쟁을 다루는 역사 전시관입니다. 이 전시관은 숫자를 통해 보는 한국전쟁, 한국전쟁의 개괄, 그리고 정전협정 총 세 가지 섹션으로 나누어져 있습니다. 다큐멘타 2관은 과거에 화장실과 샤워실로 사용되던 벽돌 건물이에요. 현재는 DMZ 일원 주한 미군을 주제로 한 전시를 관람하실 수 있습니다. 다큐멘타 3관에서는 캠프그리브스의 기억을 담은 전시를 진행하고 있습니다. 1953년부터 2004년까지 캠프그리브스에 주둔했던 6개 부대의 미군들의 생활을 실제 사진과 영상을 통해 엿볼 수 있습니다
아래쪽으로 바로 정비고를 개조한 카페에서 시원한 음료를 즐기시고 잠쉬 여유를 즐기시면 좋습니다. 카페에서 바로 왼쪽으로 고객를 돌리시면 탄약고에서 다양한 작품을 만나실 수 있습니다.  탄약고 1동에는 이승근 작가의 미디어 아트 작품 ‘이 선을 넘지 마시오’를 전시하고 있어요.. 이 작품은 프로젝션 맵핑을 통해 관객과 함께 군사분계선을 상징하는 선을 따라 분단의 어두운 역사에서 밝은 평화와 희망의 DMZ 생태계로 향하는 메시지를 전달합니다. 탄약고 2동에는 김명범 작가의 작품인 '원(One)'이 설치되어 있습니다. 이 작품은 탄약고 내의 인공물과 자연물, 다양한 물질을 결합한 설치 미술 작품으로, 갈등과 화해의 에너지를 표현하고 있어요. 
이처럼 다양한 볼거리가 있는 캠프그리브스 2차 개방지역에서 재미있는 관람 되시길 바랄께요`
        : `"Starting this October, we are excited to introduce the newly opened second phase of Camp Greaves!
As you enter, you’ll see Studio BEQ on your left. The first floor features a permanent exhibition space for the Neutral Nations Supervisory Commission (NNSC), showcasing photos of the "Footbridge of Dialogue" taken by Major Daniel Thomas Faller, who served with the Swiss NNSC, as well as displays representing Switzerland, Sweden, Czechoslovakia, and Poland. Studio BEQ was once used as barracks for single U.S. Army non-commissioned officers and retains the distinctive characteristics of an American-style hallway building.
After viewing Studio BEQ, you’ll find the special exhibition facilities on either side. The first exhibition hall, formerly used as a company office, now houses the Neutral Nations Supervisory Commission Museum. The NNSC was established in July 1953, after the signing of the armistice agreement, and is composed of four countries that did not send combat troops during the Korean War.
At the time, North Korea and the Chinese People's Volunteer Army selected Poland and Czechoslovakia, while the United Nations Command (UNC) chose Sweden and Switzerland. Although Poland and Czechoslovakia have since withdrawn, Sweden and Switzerland still maintain a presence at Panmunjom, with five representatives each continuing the NNSC's role. The exhibition hall recreates the T1 conference room in Panmunjom, complete with the same furniture arrangement and items used during NNSC meetings. You can also view various artifacts and photos donated by the NNSC.
Behind the exhibition hall, you’ll find the Documentary Exhibition Hall. Documentary Hall 1, previously used as an education room during the U.S. military's time here, now serves as a historical exhibition space focused on the Korean War.
The exhibition is divided into three sections: "The Korean War in Numbers," "An Overview of the Korean War," and "The Armistice Agreement."
Documentary Hall 2, originally a brick building used as bathrooms and showers, now features an exhibition on U.S. Forces stationed in the DMZ area.
Documentary Hall 3 offers a look into Camp Greaves' history, showcasing the daily lives of U.S. soldiers from the six different units that were stationed here between 1953 and 2004 through photos and videos.
After exploring, I recommend enjoying a refreshing drink at the café, which was converted from a maintenance depot. If you turn left from the café, you’ll find the ammunition storage buildings where various artworks are displayed.
In Ammunition Storage 1, you can view media artist Lee Seung-geun's work titled "Do Not Cross This Line." This projection mapping piece conveys a message of moving from the dark history of division to the bright hope and peace represented by the DMZ’s ecosystem, symbolized by the military demarcation line.
In Ammunition Storage 2, artist Kim Myung-bum’s installation "One" is on display. This artwork, which combines both man-made and natural materials, represents the energy of conflict and reconciliation.
I hope you enjoy your visit to the newly opened second phase of Camp Greaves, filled with so many fascinating exhibits to explore!
"`,
      latLng: { lat: 37.8969, lng: 126.7309 },
    },
    {
      id: 4,
      contentType: 1,
      title: isKorean.value ? '평화누리 소개 도슨트' : 'Pyeonghwa Nuri',
      enTitle: 'Pyeonghwa Nuri',
      image: 'https://cdn.jsdelivr.net/gh/HEOJUNFO/paju/main_content_33.jpg',
      char: 'Yellow',
      location: null,
      tts: isKorean.value
        ? 'https://cdn.jsdelivr.net/gh/HEOJUNFO/paju/peace-KOR-02-04-01.mp3'
        : 'https://cdn.jsdelivr.net/gh/ganggyunggyu/PAJU_RESOURCES/DOCENT_ENG/main/peace-ENG-02-04.mp3',
      docent: isKorean.value
        ? `평화누리는 2005년에 세계평화축전을 계기로 면적 약 3만평의 넓은 잔디언덕에 분단과 냉전의 상징이었던 임진각을 화해와 상생, 평화와 희망, 통일의 상징으로 전환시키자는 취지에서 조성한 장소입니다. 이곳에서는 평화를 생각할 수있는 다양한 작품과 아름다운 자연 그리고 공연·전시·영화 등 다양한 문화예술 프로그램과 행사가 연중 운영되고 있어요. 
평화누리에 들어서면 야외공연장을 중심으로 부챗살처럼 펼쳐진 음악의 언덕을 보실 수 있어요. 야외 공연장쪽에서 보면 맑은 하늘과 흰 구름이 꼭 바탕화면처럼 펼쳐저 있습니다. 이곳을 눈에 담았다면 다음을 그림속을 걸어 보는 것도 추천드려요. 여름에는 그늘이 없어 매우 덥지만 봄, 가을에는 언덕으로 부는 바람도 우리들의 걸음을 가볍게 할꺼에요.
걷다보면 3천여개의 바람개비가 있는 바람의 언덕이 나오는데, 아마 이 바람의 언덕이 평화누리를 상징하는 가장 유명한 장소이지 않을까요!. 이 바람개비들은 한반도르 오가는 자유로운 바람의 노래를 표현한 작품이라고 해요. 아이들이 알록달록한 색감의 바람개비 사이를 이리저리 뛰어다니는 모습을 보면서 행복한 추억을 만들어 보세요! 또한 주변을 보시면 평화누리를 상징하는 4개의 사람 형상을 하고 있는 통일부르기라는 작품을 볼 수 있는데 이 작품은 대나무로 만들어 졌다고 해요. 통일을 향항 나지막하지만 강렬한 호소를 상징하고 있는 작품이라고도 하니 꼭 사진으로 담아보세요. 그리고 동남쪽으로 보이는 녹슨철로 만든 솟대 집이라는 작품도 있는데 작품안에서 밖을 보면 오려낸 솟대 모양의 창이 하늘과 겹쳐 흥미로우니 꼭 보셨으면 좋겠습니다. 그 곁의 소망나무는 이산가족의 애틋한 마음이 바람에 휘날린다는 평화의 메세지가 있는 곳이기도 합니다. 
바람의 언덕 한켠으로는 빨간색 대형 압정이 눈에 들어올텐데 이곳은 2018년 4월에 설치된 Pin project No.1로 '평화의 시작이 이곳에서'라는 부재가 붙었다고 해요. 'peace pin'이라고도 불리는데 모두 가보고 싶은 곳에서 하나씩 표시하고 싶다라는 바람이 담겼다고 합니다. 이곳을 사진찍을때 연출방향에 따라 재미난 사진을찍을 수 있습니다!
그리고 날씨가 더울때 햇볕을 피해 잠쉬 쉬고 싶을 때는 호수위에 있는 카페에서 잠시 여유를 즐기셔도 졸을 것 같습니다. 야외테이블에서 보이는 호수에서는 9월초까지는 노랑어리연꽃이 수상위로 곱게 보이고, 실내에서는 지붕위에서 자연광이 들어와서 화사한 기분을 느낄 수 있어요
그럼 평화누리 곳곳을 다니며 즐거고 재미있는 사진 많이 많이 찍어보세요!`
        : `Peace Nuri was established in 2005 as part of the World Peace Festival. Covering an area of approximately 30,000 pyeong, it was created with the aim of transforming Imjingak, a symbol of division and the Cold War, into a symbol of reconciliation, coexistence, peace, hope, and reunification. Here, visitors can enjoy a wide variety of art installations that encourage thoughts of peace, along with beautiful natural surroundings, cultural programs such as performances, exhibitions, and films, which are held year-round.
As you enter Peace Nuri, you will see Music Hill, fanning out from the outdoor performance stage like the rays of a fan. From the performance stage, the clear blue sky and white clouds stretch out like a backdrop. Once you've taken in this view, I recommend walking through what feels like a painting. Although it can get very hot in the summer without shade, the breeze that blows through the hills in spring and autumn will make your steps lighter.
As you walk, you'll come across Wind Hill, with its 3,000 pinwheels. This is perhaps the most iconic spot representing Peace Nuri! These colorful pinwheels symbolize the free-spirited wind that blows across the Korean Peninsula. Watching children run joyfully between the vibrant pinwheels is sure to create happy memories.
Nearby, you’ll also find Singing for Unification, a sculpture of four human figures made of bamboo. This artwork symbolizes a quiet but powerful call for reunification. Make sure to capture this meaningful artwork in your photos.
To the southeast, you'll see another artwork made of rusty iron, called Sotdae House. When you look outside through the sotdae-shaped windows, you'll see the sky merging with the artwork, creating an intriguing visual experience. I highly recommend checking it out. Beside it stands the Wishing Tree, a symbol of peace, where the heartfelt desires of divided families flutter in the wind.
On one side of Wind Hill, you’ll notice a large red pushpin installation, known as Pin Project No.1. Installed in April 2018, it carries the message “The Beginning of Peace Starts Here” and is often referred to as the "Peace Pin." It represents the desire to mark all the places we wish to visit. Depending on the angle, you can take some fun and creative photos with this installation!
When the weather is hot and you need a break from the sun, I recommend relaxing at the café located over the lake. From the outdoor tables, you can admire the delicate yellow water lilies blooming on the surface of the lake until early September. Inside the café, natural light streams in from the rooftop, creating a bright and cheerful atmosphere.
Enjoy your time exploring Peace Nuri and take lots of fun and memorable photos!
`,
      latLng: { lat: 37.8931521, lng: 126.7436025 },
    },
    {
      id: 5,
      contentType: 1,
      title: isKorean.value ? '수풀누리와 캠핑장 도슨트' : 'Supul Nuri and Camping Ground',
      enTitle: 'Supul Nuri and Camping Ground',
      char: 'Green',
      image: 'https://cdn.jsdelivr.net/gh/HEOJUNFO/paju/main_content_44.jpg',
      location: null,
      tts: isKorean.value
        ? 'https://cdn.jsdelivr.net/gh/HEOJUNFO/paju/peace-KOR-02-05-01.mp3'
        : 'https://cdn.jsdelivr.net/gh/ganggyunggyu/PAJU_RESOURCES/DOCENT_ENG/main/peace-ENG-02-05.mp3',
      docent: isKorean.value
        ? `수풀누리는 평화누리공원에 나무가 없어 방문객의 휴게 공간이 부족하고 임진각과 평화누리로 치중되는 관광객의 유입을 분산하기 위해 '임진각습지체험 학습원'으로 조성한 시설입니다.
여기에는 트렘라인(메타세쿼이아 길), 관찰데크, 창포섬, DMZ정원, 잔디동산, 잔디광장이 있습니다. 입구부터 펼쳐진 꽃밭에는 매년 봄, 가을로 다양한 꽃을 볼 수 있으며 바로 옆에는 평화누리 캠핑장이 자리해 있습니다.
또한 야간에 임진각과 비무장지대의 정취를 즐길 수 있도록 하기 위해 야간관광 시설을 조성했는데, 시설중에 가장 큰 볼거리는 13m 높이의 조형물인 하나그루 나무 입니다. 저녁에는 하나그루를 중심으로 희망의 꽃씨가 모여 하나의 나무가 된다는 영상쇼가 펼쳐지니 꼭 구경하시고 가시는걸 추천드립니다.
수풀누리 야간관광 콘텐츠는 6개의 코스로 이루어져 있습니다.. 희망의 꽃씨 , promirose no2맥동, 하나그루, 하나의메아리, 화합의길, 평화의꽃가루등으로 이루어져 있어요.
하나의 메아리는 데크 주변의 수변공간에 고강도 레이저를 쏴서 빛의 파장이 물결처럼 잔잔하게 퍼지는 신비한 느낌을 표현한 곳입니다. 동선을 따라 데크가 설치되어 있어 천천히 걸으며 감상할 수 있어서 좋습니다.
수풀누리의 메인이라고 할 수 있는 13M의 초대형 나무인 하나그루에는 무궁화와 함박꽃이 함께 피어나고 있어요. 참고로 함박꽃은 북한의 꽃이라고 하네요. 남북이 하나가 되는 염원을 담아서 만들었다고 해요. 하나그루 앞에는 벤치도 설치되어 있어서 편하게 앉아서 관람할 수 있고, 이곳의 미디어 스토리 역시 남북평화의 메시지를 담았다고 합니다. 여러분꼐서는 하나그루를 즐기는 8분이라는 짧은 시간 안에 긴장감 평온함 행복감 다 느껴볼 수 있습니다.
또한 평화의 꽃가루는 하나그루의 꽃가루로 물든 습지를 표현한 레이저아트를 만나볼 수 있어요. 마치 여러마리를 반딧불을 보는 것처럼 아름다우니 꼭 놓치지 마세요.
희망의 꽃씨는 북쪽에서 날아온 평화의 꽃씨가 모여드는 곳이라는 의미를 가진 곳으로 메타세쿼이아를 따라 이어진 곳이에요.. 평화의 꽃가루를 배경으로 하고 민들래씨를 모티브로 만든 조형물이 있습니다.
Promirose_no2 맥동은 사람이 다가가면 센서가 작동해서 꽃이 활짝 펴지는 조명물입니다. 그리고 화합의길에는 남자얼굴과 여자얼굴 조형물이 마주보고 있는데 남과 북을 표현했다고 하네요.
수풀누리를 즐기셨다면 평화누리 캠핑장도 가보시고 즐거운 캠핑과 함께 DMZ의 자연을 즐겨 보세요
캠핑장은 총 119면까지의 캠핑사이트를 가지고 있으며 계절에 구애받지 않는 타프존, 다양한 캠핑카의 진입이 가능한 오토 캠핑장, 초보 캠퍼를 위한 카라반 및 글램핑까지 다양한 테마의 캠핑을 즐길 수 있어요.
그리고 아이들과 함께 짚라인, 물총싸움 등 다양한 놀이를 즐길 수 있는 누리성 모험마을, 메타세쿼이아 길, 창포섬 등 DMZ의 생태환경을 엿볼 수 있는 수풀누리 등을 모두 캠핑장 도소 10분거리내에서 즐길 수 있습니다. 아이들과 함께 DMZ 탐험대가 되어 모험을 떠나보세요
그리고 캠핑장의 밤에는 드넓은 평야로 저물어 가는 태양과 붉은 노을, 맑고 투명한 DMZ의 밤하늘에서 쏟아져 내리는 별, 인근 수풀누리에서 평쳐지는 아름다운 야간 미디어쇼를 보며 평화누리 캠핑장에서 낭만적인 밤을 즐겨볼 수 있습니다.
캠핑장을 이용하기위해서는 포털사이트에서 평화누리 캠핑장을 검색하시고 예약하시면 되는데, 인기가 좋아서 이용전월 1일과 5일 8일에 추첨으로 예약가능합니다. 1일은 관광취약계층 및 다자녀가정 예약이 가능하며 관광취약계층의 경우 30% 할인이 가능해요!. 5일은 카라반과 글램핑 예약이가능하며 8일에는 캠핑사이트 예약이 가능해요. 혹시 잔여분이 있다면 11일부터 예약가능하니 참고하세요. 
캠핑장 예약에 성공하셨다면 캠핑장 이용안내에대해서 말씀드릴께요! 입실은 캠핑사이트 오후 1시, 글랩핑 카라반존은 오후 3시 입실이며 퇴실시간은 오후 11시로 동일합니다. 특히 캠핑을 즐기시다가 오후 10시부터 오전 8시까지는 매너타임인것을 아시고 계시죠! 입장할때는 반드시 웰컴센터에서 본인확인이 필요하며 이때 신분증이 꼭 필요합니다. 그리고 사이트별로 최대인원은 초과할 수 었으니 이점 꼭 유의하시고 방문하시길 바래요!
그럼 가족과 함께 평화누리 캠핑장에서도 즐거운 추억 꼭 만들어보시길 바랄께요!`
        : `Supul Nuri was created as part of the "Imjingak Wetland Experience and Learning Center" to address the lack of trees in Peace Nuri Park, which left visitors with limited rest areas, and to help distribute the influx of tourists that tend to concentrate around Imjingak and Peace Nuri.
Here, you can find various features such as the Tramline (Metasequoia Path), observation decks, Changpo Island, the DMZ Garden, Lawn Hill, and the Lawn Plaza. The flower garden that greets you at the entrance showcases a variety of flowers every spring and autumn. Right next to it is the Peace Nuri Camping Ground.
To allow visitors to enjoy the atmosphere of Imjingak and the DMZ at night, night tourism facilities have also been established. The highlight among these is a 13-meter-tall sculpture called One Tree. In the evening, a video show unfolds around One Tree, depicting how the seeds of hope come together to form one tree, and I highly recommend watching this spectacle before you leave.
The night content at Supul Nuri consists of six different courses: The Seed of Hope, Promirose No. 2 Pulsing, One Tree, One Echo, The Path of Harmony, and The Flower Dust of Peace.
One Echo is a mysterious installation where high-intensity lasers are projected across the water near the deck, creating ripples of light. A deck has been installed along the path, allowing you to take a leisurely walk while enjoying the view.
The centerpiece of Supul Nuri is the 13-meter-tall One Tree, which blooms with both hibiscus and magnolia flowers. The magnolia, by the way, is the national flower of North Korea. The tree symbolizes the hope for unification between North and South Korea. There are benches in front of One Tree where you can comfortably sit and take in the view, and the media story surrounding this installation also conveys a message of peace between the two Koreas. In just eight minutes, you’ll experience a full range of emotions—tension, calm, and happiness.
The Flower Dust of Peace is a laser art installation that depicts the wetland being colored by the flower pollen from One Tree. It resembles a scene filled with glowing fireflies, so don’t miss out on this beautiful sight!
The Seed of Hope represents a place where the seeds of peace, blown from the North, gather along the Metasequoia Path. There’s also a sculpture inspired by dandelion seeds in this area, with the backdrop of The Flower Dust of Peace.
Promirose No. 2 Pulsing is an interactive light installation that blooms when sensors detect someone approaching. Along the Path of Harmony, you'll find sculptures of a male and female face gazing at each other, symbolizing North and South Korea.
After exploring Supul Nuri, be sure to check out the Peace Nuri Camping Ground for a fun camping experience while enjoying the natural surroundings of the DMZ.
The camping ground has 119 camping sites, offering year-round access to tarp zones, auto camping areas for RVs, and options for beginners such as caravans and glamping. And for children, there are plenty of fun activities like ziplining and water gun fights at Nuri Castle Adventure Village, as well as exploring Supul Nuri's ecological environment, such as the Metasequoia Path and Changpo Island, all within a 10-minute walk from the camping ground. Become a DMZ explorer with your kids and embark on an adventure!
At night, you can enjoy the sunset, the stunning red sky over the plains, and the clear, starry night of the DMZ, as well as the beautiful nighttime media shows at Supul Nuri. All of this creates a romantic experience at the Peace Nuri Camping Ground.
To book a stay at the camping ground, simply search for "Peace Nuri Camping Ground" on any portal site and make a reservation. Due to its popularity, reservations are made through a lottery system on the 1st, 5th, and 8th of the month prior to your desired stay. On the 1st, reservations are available for families with multiple children and for socially disadvantaged groups, who can also enjoy a 30% discount. On the 5th, reservations are open for caravans and glamping, while on the 8th, camping site reservations are available. If there are any remaining spots, you can make a reservation starting on the 11th.
If you've successfully made a reservation, here's some information about the camping ground! Check-in for camping sites begins at 1 p.m., while check-in for glamping and caravan zones starts at 3 p.m., and check-out for all sites is by 11 a.m. Please note that quiet hours are from 10 p.m. to 8 a.m., so be mindful during those times. Upon arrival, you’ll need to check in at the Welcome Center, and don't forget to bring your ID. Also, make sure not to exceed the maximum number of people allowed per site.
I hope you and your family create wonderful memories at the Peace Nuri Camping Ground!
"`,
      latLng: { lat: 37.8954606, lng: 126.7473373 },
    },
  ]);

  // const getMainContentById = ({ id }) => {
  //   const content = mainContentList.value.find(
  //     (content) => content.id === id && !complateMainContentListRef.value.includes(content.id)
  //   );
  //   return content || null;
  // };

  const getMainContentById = ({ id }) => {
    const content = mainContentList.value.find((content) => content.id === id);
    if (content) return content;
    return null;
  };

  const getRandomMainContent = () => {
    const completedIds = complateMainContentListRef.value;

    const incompleteContentList = mainContentList.value.filter((content) => !completedIds.includes(content.id));

    if (incompleteContentList.length > 0) {
      const randomIndex = Math.floor(Math.random() * incompleteContentList.length);
      return incompleteContentList[randomIndex];
    } else {
      return null;
    }
  };
  const addContentToCompleted = ({ id }) => {
    if (!complateMainContentListRef.value.includes(id)) {
      complateMainContentListRef.value.push(id);

      localStorage.setItem('complateMainContentList', JSON.stringify(complateMainContentListRef.value));
    }
  };

  return {
    onboardingContent,
    mainContentList,
    complateMainContentListRef,
    isDocentAllClear,
    getMainContentById,
    getRandomMainContent,
    addContentToCompleted,
  };
});
