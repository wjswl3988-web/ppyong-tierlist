const STORAGE_KEY = 'ppyong_tierlist_v2_split';

export const CHARACTERS = [
  // ===== 🐱 고양이 진영 =====
  { id: 'ult_nero_wukong_trans', name: '검은고양이 네로 (제천대성)', img: 'cat_nero_wukong_trans.png', side: 'cat', cat: 'mythic' },
  { id: 'ult_mainecoon', name: '메인쿤 (붕어빵 대포)', img: 'cat_mainecoon_step1.png', side: 'cat', cat: 'mythic' },
  { id: 'ult_rusblue_empress', name: '러시안블루 (설원의 냉기 여제)', img: 'cat_rusblue_empress.png', side: 'cat', cat: 'mythic' },
  { id: 'ult_cheese_double_champ', name: '치즈냥이 (무패의 태그팀 챔피언)', img: 'cat_cheese_double_champ.png', side: 'cat', cat: 'mythic' },
  { id: 'ult_bengal_ninja', name: '벵갈 (그림자 닌자)', img: 'cat_bengal_ninja.png', side: 'cat', cat: 'mythic' },
  { id: 'ult_calico_drunken', name: '삼색이 (소림 취권사부)', img: 'cat_calico_drunken.png', side: 'cat', cat: 'mythic' },
  { id: 'ult_tuxedo_007_new', name: '턱시도 (007 비밀요원·신규)', img: 'cat_mythic_tuxedo_007_new.png', side: 'cat', cat: 'mythic' },
  { id: 'ult_bengal_ninja_new', name: '벵갈 (그림자 닌자·신규)', img: 'cat_mythic_bengal_ninja_new.png', side: 'cat', cat: 'mythic' },
  { id: 'ult_calico_gold', name: '삼색이 (황금 복고양이)', img: 'cat_mythic_calico_gold_fortune.png', side: 'cat', cat: 'mythic' },
  { id: 'ult_persian', name: '페르시안 (아라비아 술탄)', img: 'cat_ult_persian_sultan.png', side: 'cat', cat: 'mythic' },
  { id: 'ult_savannah', name: '사바나캣 (아즈텍 전사)', img: 'cat_ult_savannah_aztec.png', side: 'cat', cat: 'mythic' },
  { id: 'ult_sphynx', name: '스핑크스 (파라오 대주술사)', img: 'cat_ult_sphynx_pharaoh.png', side: 'cat', cat: 'mythic' },
  { id: 'ult_tuxedo_007', name: '턱시도 (007 비밀요원)', img: 'cat_ult_tuxedo_007.png', side: 'cat', cat: 'mythic' },

  { id: 'ult_sphynx_sun_pharaoh', name: '스핑크스 (태양신 파라오)', img: 'cat_sphynx_sun_pharaoh.png', side: 'cat', cat: 'mythic' },

  { id: 'job_tuxedo', name: '턱시도 (007 보급 생선총)', img: 'cat_tuxedo_gun1.png', side: 'cat', cat: 'job' },
  { id: 'job_scottish', name: '스코티시 (낚시꾼·골드)', img: 'cat_1_fisher.png', side: 'cat', cat: 'job' },
  { id: 'job_rusblue', name: '러시안블루 (얼음 마법사)', img: 'cat_3_ice.png', side: 'cat', cat: 'job' },
  { id: 'job_exotic', name: '엑조틱 (복서)', img: 'cat_exotic_boxer.png', side: 'cat', cat: 'job' },
  { id: 'job_exotic_champ', name: '엑조틱 (챔피언 복서)', img: 'cat_exotic_boxer_champ.png', side: 'cat', cat: 'job' },
  { id: 'job_sphynx', name: '스핑크스 (이집트 주술사)', img: 'cat_sphynx_buff.png', side: 'cat', cat: 'job' },
  { id: 'job_bengal', name: '벵갈 (누워서 찰싹찰싹)', img: 'cat_bengal_lounge_slap.png', side: 'cat', cat: 'job' },

  { id: 'job_abyssinian', name: '아비시니안 (천재 소년탐정)', img: 'cat_job_abyssinian_detective.png', side: 'cat', cat: 'job' },
  { id: 'job_siamese_cleaner', name: '샴 고양이 (해적 청소부)', img: 'cat_job_siamese_cleaner.png', side: 'cat', cat: 'job' },
  { id: 'job_american_curl', name: '아메리칸 컬 (레슬러)', img: 'cat_job_american_curl_wrestler.png', side: 'cat', cat: 'job' },
  { id: 'hero_american_curl_champ', name: '아메리칸 컬 (챔피언 레슬러)', img: 'cat_hero_american_curl_champ.png', side: 'cat', cat: 'job' },
  { id: 'job_persian_scholar', name: '페르시안 (안경 모범생)', img: 'cat_job_persian_scholar.png', side: 'cat', cat: 'job' },
  { id: 'job_cheese_mafia', name: '치즈냥이 (마피아 갱스터)', img: 'cat_job_cheese_mafia.png', side: 'cat', cat: 'job' },
  { id: 'hero_scottish_angler', name: '스코티시 (베테랑 낚시꾼)', img: 'cat_hero_scottish_angler.png', side: 'cat', cat: 'job' },
  { id: 'hero_siamese_captain', name: '샴 고양이 (해적 선장)', img: 'cat_hero_siamese_captain.png', side: 'cat', cat: 'job' },
  { id: 'hero_persian_allnighter', name: '페르시안 (밤샘 대학생)', img: 'cat_hero_persian_allnighter.png', side: 'cat', cat: 'job' },
  { id: 'myth_zeus_maine', name: '메인쿤 (번개의 제우스)', img: 'cat_myth_zeus_maine.png', side: 'cat', cat: 'mythic' },
  { id: 'myth_hades_sphynx', name: '스핑크스 (명계의 하데스)', img: 'cat_myth_hades_sphynx.png', side: 'cat', cat: 'mythic' },
  { id: 'myth_nezha_bengal', name: '벵갈 (불의 나타)', img: 'cat_myth_nezha_bengal.png', side: 'cat', cat: 'mythic' },
  { id: 'myth_dokkaebi_persian', name: '스코티시 폴드 (붉은 도깨비)', img: 'cat_myth_red_dokkaebi.png', side: 'cat', cat: 'mythic' },
  { id: 'myth_anubis_doberman', name: '도베르만 (사막의 아누비스)', img: 'dog_myth_anubis_doberman.png', side: 'dog', cat: 'mythic' },
  { id: 'myth_thor_husky', name: '허스키 (천둥의 토르)', img: 'dog_myth_thor_husky.png', side: 'dog', cat: 'mythic' },
  { id: 'myth_dokkaebi_corgi', name: '웰시코기 (도깨비 방망이)', img: 'dog_myth_dokkaebi_corgi.png', side: 'dog', cat: 'mythic' },
  { id: 'myth_vampire_tuxedo', name: '턱시도 (흡혈귀 백작)', img: 'cat_myth_vampire_tuxedo.png', side: 'cat', cat: 'mythic' },
  { id: 'myth_gumiho_angora', name: '터키시 앙고라 (구미호)', img: 'cat_myth_gumiho_white.png', side: 'cat', cat: 'mythic' },
  { id: 'myth_yeomra_mastiff', name: '티베탄 마스티프 (염라대왕)', img: 'dog_myth_yeomra_mastiff.png', side: 'dog', cat: 'mythic' },
  { id: 'myth_werewolf_shepherd', name: '저먼 셰퍼드 (달밤의 늑대인간)', img: 'dog_myth_werewolf_shepherd.png', side: 'dog', cat: 'mythic' },
  { id: 'myth_hades_rottweiler', name: '로트와일러 (지옥의 군주)', img: 'dog_myth_hades_rottweiler.png', side: 'dog', cat: 'mythic' },
  { id: 'myth_white_thorn_crown', name: '화이트 (가시 왕관)', img: 'cat_white_crown_redeye.png', side: 'cat', cat: 'mythic' },
  { id: 'job_bichon_red_hero', name: '비숑 (레드 히어로)', img: 'dog_job_bichon_red_hero.png', side: 'dog', cat: 'job' },
  { id: 'job_curl_blue_hero', name: '아메리칸 컬 (블루 히어로)', img: 'cat_job_curl_blue_hero.png', side: 'cat', cat: 'job' },
  { id: 'job_cornish', name: '코니시 렉스 (UFO 외계인 침략자)', img: 'cat_job_cornish_rex_ufo.png', side: 'cat', cat: 'job' },

  { id: 'cat_1', name: '스코티시폴드', img: 'cat_1.png', side: 'cat', cat: 'base' },
  { id: 'cat_2', name: '샴 고양이', img: 'cat_2.png', side: 'cat', cat: 'base' },
  { id: 'cat_3', name: '러시안블루', img: 'cat_3.png', side: 'cat', cat: 'base' },
  { id: 'cat_4', name: '먼치킨', img: 'cat_4.png', side: 'cat', cat: 'base' },
  { id: 'cat_5', name: '페르시안', img: 'cat_5.png', side: 'cat', cat: 'base' },
  { id: 'cat_6_base', name: '스핑크스', img: 'cat_6_base.png', side: 'cat', cat: 'base' },
  { id: 'cat_tuxedo', name: '턱시도', img: 'cat_tuxedo.png', side: 'cat', cat: 'base' },
  { id: 'cat_8', name: '치즈냥이', img: 'cat_8.png', side: 'cat', cat: 'base' },
  { id: 'cat_bengal', name: '벵갈', img: 'cat_ult_bengal.png', side: 'cat', cat: 'base' },
  { id: 'cat_mainecoon_base', name: '메인쿤 (기본)', img: 'cat_ult_mainecoon.png', side: 'cat', cat: 'base' },
  { id: 'cat_savannah_base', name: '사바나캣 (기본)', img: 'cat_ult_savannah.png', side: 'cat', cat: 'base' },
  { id: 'cat_7', name: '아메리칸 컬 (보류)', img: 'cat_7.png', side: 'cat', cat: 'base' },

  { id: 'hero_nyang', name: '냥아치 (P1)', img: 'nyangachi.png', side: 'cat', cat: 'etc' },

  // ===== 🐶 강아지 진영 =====
  { id: 'ult_doberman', name: '도베르만 (야쿠자 이레즈미)', img: 'dog_ult_doberman_yakuza.png', side: 'dog', cat: 'mythic' },
  { id: 'ult_bulldog_double_champ', name: '프렌치불독 (무패의 태그팀 챔피언)', img: 'dog_bulldog_double_champ.png', side: 'dog', cat: 'mythic' },
  { id: 'ult_shiba_samurai', name: '시바견 (방랑 사무라이)', img: 'dog_shiba_samurai.png', side: 'dog', cat: 'mythic' },
  { id: 'ult_sapsal_hwarang', name: '삽살개 (신라 화랑·전설)', img: 'dog_sapsal_hwarang.png', side: 'dog', cat: 'mythic' },
  { id: 'ult_sapsal_hwarang_trans', name: '삽살개 (신라 화랑·초월)', img: 'dog_sapsal_hwarang_trans.png', side: 'dog', cat: 'mythic' },
  { id: 'ult_baekgu', name: '백구 (조선 대장군)', img: 'dog_ult_baekgu_general.png', side: 'dog', cat: 'mythic' },
  { id: 'ult_husky', name: '허스키 (얼음 바이킹)', img: 'dog_ult_husky_viking.png', side: 'dog', cat: 'mythic' },
  { id: 'ult_collie_mecha', name: '보더콜리 (레드&골드 메카)', img: 'dog_ult_bordercollie_mecha.png', side: 'dog', cat: 'mythic' },
  { id: 'ult_sigor_sheriff_new', name: '시고르자브종 (서부 보안관·신규)', img: 'dog_mythic_sigor_sheriff_new.png', side: 'dog', cat: 'mythic' },
  { id: 'ult_collie_golden_mecha', name: '보더콜리 (골든 메카)', img: 'dog_mythic_collie_golden_mecha.png', side: 'dog', cat: 'mythic' },
  { id: 'ult_sigor_sheriff', name: '시고르자브종 (서부 보안관)', img: 'dog_ult_sigor_sheriff.png', side: 'dog', cat: 'mythic' },

  { id: 'ult_retriever', name: '골든 리트리버 (황금 거물)', img: 'dog_retriever.png', side: 'dog', cat: 'mythic' },

  { id: 'job_sigor', name: '시고르자브종 (서부 낡은 뼈총)', img: 'dog_sigor_gun1.png', side: 'dog', cat: 'job' },
  { id: 'job_corgi', name: '웰시코기 (제빵사·골드)', img: 'dog_2_baker.png', side: 'dog', cat: 'job' },
  { id: 'job_bulldog_nobelt', name: '프렌치불독 (복서)', img: 'dog_5_boxer_nobelt.png', side: 'dog', cat: 'job' },
  { id: 'job_bulldog', name: '프렌치불독 (챔피언 복서)', img: 'dog_5_boxer.png', side: 'dog', cat: 'job' },
  { id: 'job_collie', name: '보더콜리 (공대생 체크남방)', img: 'dog_ult_bordercollie.png', side: 'dog', cat: 'job' },

  { id: 'job_bloodhound', name: '블러드하운드 (명탐정 셜록)', img: 'dog_job_bloodhound_sherlock.png', side: 'dog', cat: 'job' },
  { id: 'job_dalmatian', name: '달마시안 (불도저 소방관)', img: 'dog_job_dalmatian_firefighter.png', side: 'dog', cat: 'job' },
  { id: 'job_poodle_pirate', name: '푸들 (꼬마 해적)', img: 'dog_job_poodle_pirate.png', side: 'dog', cat: 'job' },
  { id: 'job_bichon_wrestler', name: '비숑 (레슬러)', img: 'dog_job_bichon_wrestler.png', side: 'dog', cat: 'job' },
  { id: 'hero_bichon_champ', name: '비숑 (챔피언 레슬러)', img: 'dog_hero_bichon_champ.png', side: 'dog', cat: 'job' },
  { id: 'job_pomeranian_student', name: '포메라니안 (책가방 학생)', img: 'dog_job_pomeranian_student.png', side: 'dog', cat: 'job' },
  { id: 'job_dachshund_jiangshi', name: '닥스훈트 (강시)', img: 'dog_job_dachshund_jiangshi.png', side: 'dog', cat: 'job' },
  { id: 'hero_corgi_baker_master', name: '웰시코기 (황금 제빵 장인)', img: 'dog_hero_corgi_baker_master.png', side: 'dog', cat: 'job' },
  { id: 'hero_poodle_captain', name: '푸들 (애꾸눈 선장)', img: 'dog_hero_poodle_pirate_captain.png', side: 'dog', cat: 'job' },
  { id: 'hero_pomeranian_allnighter', name: '포메라니안 (아이스커피 대학생)', img: 'dog_hero_pomeranian_allnighter.png', side: 'dog', cat: 'job' },
  { id: 'job_bichon_napoleon', name: '비숑 (나폴레옹 제독)', img: 'dog_bichon_napoleon.png', side: 'dog', cat: 'job' },

  { id: 'dog_1', name: '시바견', img: 'dog_1.png', side: 'dog', cat: 'base' },
  { id: 'dog_2', name: '웰시코기', img: 'dog_2.png', side: 'dog', cat: 'base' },
  { id: 'dog_3', name: '푸들', img: 'dog_3.png', side: 'dog', cat: 'base' },
  { id: 'dog_4', name: '닥스훈트', img: 'dog_4.png', side: 'dog', cat: 'base' },
  { id: 'dog_5', name: '프렌치불독', img: 'dog_5.png', side: 'dog', cat: 'base' },
  { id: 'dog_6', name: '아기 허스키', img: 'dog_6.png', side: 'dog', cat: 'base' },
  { id: 'dog_7', name: '진돗개 (백구)', img: 'dog_7.png', side: 'dog', cat: 'base' },
  { id: 'dog_8', name: '포메라니안', img: 'dog_8.png', side: 'dog', cat: 'base' },
  { id: 'dog_bichon', name: '비숑 (기본)', img: 'dog_bichon_base.png', side: 'dog', cat: 'base' },
  { id: 'dog_sigor', name: '시고르자브종', img: 'dog_sigorjabjong.png', side: 'dog', cat: 'base' },
  { id: 'dog_doberman_base', name: '도베르만 (기본)', img: 'dog_ult_doberman.png', side: 'dog', cat: 'base' },
  { id: 'dog_husky_base', name: '진화 허스키 (기본)', img: 'dog_ult_husky.png', side: 'dog', cat: 'base' },

  { id: 'hero_gae', name: '개야치 (P2)', img: 'gaeyachi.png', side: 'dog', cat: 'etc' },

  { id: 'mob_mouse', name: '태엽 쥐 (적)', img: 'mob_mouse.png', side: 'cat', cat: 'etc' },
  { id: 'mob_vacuum', name: '로봇청소기 (적)', img: 'mob_vacuum.png', side: 'dog', cat: 'etc' },
  { id: 'mob_bath', name: '거품 괴물 (보스)', img: 'mob_bath_boss.png', side: 'cat', cat: 'etc' },
  { id: 'mob_snack', name: '황금 간식 (보너스)', img: 'mob_golden_snack.png', side: 'dog', cat: 'etc' },
];

const CHAR_MAP = Object.fromEntries(CHARACTERS.map((c) => [c.id, c]));

const PRESET_GRADE = [
  { id: 't0', name: '초월', color: '#f472b6' },
  { id: 't1', name: '신화', color: '#facc15' },
  { id: 't2', name: '전설', color: '#fb923c' },
  { id: 't3', name: '영웅', color: '#c084fc' },
  { id: 't4', name: '희귀', color: '#f472b6' },
  { id: 't5', name: '일반', color: '#cbd5e1' },
];

const PRESET_SABCD = [
  { id: 't1', name: 'S', color: '#ff7f7f' },
  { id: 't2', name: 'A', color: '#ffbf7f' },
  { id: 't3', name: 'B', color: '#ffff7f' },
  { id: 't4', name: 'C', color: '#7fff7f' },
  { id: 't5', name: 'D', color: '#7fbfff' },
];

const EXTRA_COLORS = ['#f472b6', '#a78bfa', '#34d399', '#fbbf24', '#94a3b8'];
const RECIPES_RESTORED_FLAG = 'ppyong_tierlist_recipes_restored_v8';
const RECIPES_ADDED_FLAG = 'ppyong_tierlist_recipes_added_v10';
const RECIPES_FORCE_FLAG = 'ppyong_tierlist_recipes_force_v11';
const RECIPES_CLEAR_FLAG = 'ppyong_tierlist_recipes_clear_v13'; // 조합식만 한 번 비움 (배치는 그대로)
const BOARD_RESET_FLAG = 'ppyong_tierlist_board_reset_v14'; // 최신 확정본(일반 4종·새 조합식)으로 보드를 한 번 새로 만듦
const RECIPES_FORCE_V11 = ['ult_nero_wukong_trans', 'ult_sapsal_hwarang_trans']; // 기본값으로 한 번 덮어쓰기
const RECIPES_ADDED_V9 = ['ult_collie_golden_mecha', 'ult_sapsal_hwarang_trans']; // 새로 추가된 기본 조합식 (이미 저장된 보드에도 비어 있으면 한 번 채움)

const AUTO_LEGEND_CAT = new Set([
  'ult_rusblue_empress',
  'ult_cheese_double_champ',
  'ult_bengal_ninja',
  'ult_calico_drunken',
]);
const AUTO_LEGEND_DOG = new Set([
  'ult_bulldog_double_champ',
  'ult_shiba_samurai',
  'ult_sapsal_hwarang',
]);
const AUTO_MYTH_CAT = new Set(['myth_zeus_maine', 'myth_hades_sphynx', 'myth_nezha_bengal', 'myth_dokkaebi_persian', 'myth_vampire_tuxedo', 'myth_gumiho_angora', 'myth_white_thorn_crown']);
const AUTO_MYTH_DOG = new Set(['myth_anubis_doberman', 'myth_thor_husky', 'myth_dokkaebi_corgi', 'myth_yeomra_mastiff', 'myth_werewolf_shepherd', 'myth_hades_rottweiler']);
const AUTO_EPIC_CAT = new Set(['hero_american_curl_champ', 'hero_scottish_angler', 'hero_siamese_captain', 'hero_persian_allnighter']);
const AUTO_EPIC_DOG = new Set(['hero_bichon_champ', 'hero_corgi_baker_master', 'hero_poodle_captain', 'hero_pomeranian_allnighter']);
const AUTO_RARE_CAT = new Set(['job_siamese_cleaner', 'job_american_curl', 'job_persian_scholar', 'job_cheese_mafia']);
const AUTO_RARE_DOG = new Set(['job_poodle_pirate', 'job_bichon_wrestler', 'job_pomeranian_student', 'job_dachshund_jiangshi']);
const AUTO_TRANS_CAT = new Set(['ult_nero_wukong_trans']);
const AUTO_TRANS_DOG = new Set(['ult_sapsal_hwarang_trans']);

// 기본 배치 (텍스트 복사로 받은 최신 보드). 순서 = 화면 표시 순서
const DEFAULT_LAYOUT = {
  t0: {
    cat: ['hero_nyang'],
    dog: ['hero_gae'],
  },
  t1: {
    cat: ['myth_white_thorn_crown',  'ult_nero_wukong_trans',  'ult_sphynx_sun_pharaoh',  'myth_zeus_maine',  'myth_nezha_bengal',  'myth_dokkaebi_persian',  'myth_vampire_tuxedo'],
    dog: ['myth_hades_rottweiler',  'ult_sapsal_hwarang_trans',  'ult_collie_golden_mecha',  'myth_thor_husky',  'myth_anubis_doberman',  'myth_dokkaebi_corgi',  'myth_yeomra_mastiff'],
  },
  t2: {
    cat: ['ult_cheese_double_champ',  'ult_bengal_ninja',  'ult_rusblue_empress',  'ult_mainecoon',  'ult_savannah',  'ult_sphynx',  'job_cornish',  'job_abyssinian',  'myth_gumiho_angora',  'ult_calico_gold'],
    dog: ['ult_bulldog_double_champ',  'ult_shiba_samurai',  'ult_husky',  'ult_doberman',  'ult_baekgu',  'ult_collie_mecha',  'job_dalmatian',  'job_bloodhound',  'myth_werewolf_shepherd',  'ult_retriever'],
  },
  t3: {
    cat: ['ult_tuxedo_007_new',  'hero_scottish_angler',  'job_exotic_champ',  'hero_american_curl_champ',  'hero_siamese_captain',  'hero_persian_allnighter',  'job_rusblue',  'cat_mainecoon_base',  'cat_savannah_base',  'job_sphynx'],
    dog: ['ult_sigor_sheriff_new',  'hero_corgi_baker_master',  'job_bulldog',  'hero_bichon_champ',  'hero_poodle_captain',  'hero_pomeranian_allnighter',  'job_collie',  'dog_husky_base',  'dog_doberman_base',  'dog_7'],
  },
  t4: {
    cat: ['job_tuxedo',  'job_scottish',  'job_exotic',  'cat_3',  'cat_bengal',  'job_siamese_cleaner',  'job_american_curl',  'job_persian_scholar',  'job_cheese_mafia'],
    dog: ['job_sigor',  'job_corgi',  'job_bulldog_nobelt',  'dog_6',  'dog_1',  'job_bichon_wrestler',  'job_pomeranian_student',  'job_dachshund_jiangshi',  'job_poodle_pirate'],
  },
  t5: {
    cat: ['cat_tuxedo',  'cat_4',  'cat_8',  'cat_5',  'cat_1',  'cat_7',  'cat_2'],
    dog: ['dog_sigor',  'dog_4',  'dog_5',  'dog_2',  'dog_8',  'dog_bichon',  'dog_3'],
  },
};

// 기본 조합식 (텍스트 복사로 받은 최신 보드). { 완성 캐릭터: [[재료 id, 수량], ...] }
// 2분할 티어 & 전체 조합식 최신 확정본 (초월 1:1 · 신화 7:7 · 전설 10:10 · 영웅 10:10 · 희귀 9:9 · 일반 7:7)
const DEFAULT_RECIPES = {
  hero_nyang: [['myth_white_thorn_crown', 1], ['ult_nero_wukong_trans', 1], ['ult_calico_gold', 1]],
  hero_gae: [['myth_hades_rottweiler', 1], ['ult_sapsal_hwarang_trans', 1], ['ult_retriever', 1]],
  myth_white_thorn_crown: [['myth_gumiho_angora', 1], ['ult_sphynx', 1], ['job_sphynx', 1]],
  ult_nero_wukong_trans: [['ult_cheese_double_champ', 1], ['ult_bengal_ninja', 1], ['cat_tuxedo', 1]],
  ult_sphynx_sun_pharaoh: [['ult_sphynx', 1], ['ult_calico_gold', 1], ['job_persian_scholar', 1]],
  myth_zeus_maine: [['ult_mainecoon', 1], ['job_cornish', 1], ['cat_mainecoon_base', 1]],
  myth_nezha_bengal: [['ult_bengal_ninja', 1], ['ult_savannah', 1], ['cat_bengal', 1]],
  myth_dokkaebi_persian: [['ult_savannah', 1], ['ult_cheese_double_champ', 1], ['job_scottish', 1]],
  myth_vampire_tuxedo: [['job_abyssinian', 1], ['ult_rusblue_empress', 1], ['ult_tuxedo_007_new', 1]],
  myth_hades_rottweiler: [['myth_werewolf_shepherd', 1], ['ult_doberman', 1], ['dog_doberman_base', 1]],
  ult_sapsal_hwarang_trans: [['ult_baekgu', 1], ['ult_shiba_samurai', 1], ['dog_7', 1]],
  ult_collie_golden_mecha: [['ult_collie_mecha', 1], ['ult_retriever', 1], ['job_collie', 1]],
  myth_thor_husky: [['ult_husky', 1], ['ult_bulldog_double_champ', 1], ['dog_husky_base', 1]],
  myth_anubis_doberman: [['ult_doberman', 1], ['job_bloodhound', 1], ['job_dachshund_jiangshi', 1]],
  myth_dokkaebi_corgi: [['ult_retriever', 1], ['job_dalmatian', 1], ['hero_corgi_baker_master', 1]],
  myth_yeomra_mastiff: [['ult_baekgu', 1], ['myth_werewolf_shepherd', 1], ['job_dachshund_jiangshi', 1]],
  ult_cheese_double_champ: [['job_exotic_champ', 1], ['hero_american_curl_champ', 1]],
  ult_bengal_ninja: [['ult_tuxedo_007_new', 1], ['cat_bengal', 1], ['cat_tuxedo', 1]],
  ult_rusblue_empress: [['job_rusblue', 2], ['cat_3', 1]],
  ult_mainecoon: [['cat_mainecoon_base', 1], ['hero_scottish_angler', 1]],
  ult_savannah: [['cat_savannah_base', 1], ['hero_siamese_captain', 1]],
  ult_sphynx: [['job_sphynx', 2], ['job_cheese_mafia', 1]],
  job_cornish: [['hero_persian_allnighter', 1], ['job_tuxedo', 1], ['cat_4', 1]],
  job_abyssinian: [['ult_tuxedo_007_new', 1], ['hero_persian_allnighter', 1]],
  myth_gumiho_angora: [['job_sphynx', 1], ['job_rusblue', 1]],
  ult_calico_gold: [['hero_scottish_angler', 1], ['job_scottish', 1], ['job_cheese_mafia', 1]],
  ult_bulldog_double_champ: [['job_bulldog', 1], ['hero_bichon_champ', 1]],
  ult_shiba_samurai: [['dog_7', 1], ['dog_1', 1], ['dog_sigor', 1]],
  ult_husky: [['dog_husky_base', 1], ['hero_poodle_captain', 1]],
  ult_doberman: [['dog_doberman_base', 1], ['ult_sigor_sheriff_new', 1]],
  ult_baekgu: [['dog_7', 2], ['dog_1', 1]],
  ult_collie_mecha: [['job_collie', 1], ['hero_corgi_baker_master', 1]],
  job_dalmatian: [['ult_sigor_sheriff_new', 1], ['job_bulldog', 1]],
  job_bloodhound: [['job_collie', 1], ['hero_pomeranian_allnighter', 1]],
  myth_werewolf_shepherd: [['dog_doberman_base', 1], ['job_dachshund_jiangshi', 1], ['dog_6', 1]],
  ult_retriever: [['hero_corgi_baker_master', 1], ['job_corgi', 1], ['hero_pomeranian_allnighter', 1]],
  ult_tuxedo_007_new: [['job_tuxedo', 1], ['job_cheese_mafia', 1], ['cat_tuxedo', 1]],
  hero_scottish_angler: [['job_scottish', 2], ['cat_1', 1]],
  job_exotic_champ: [['job_exotic', 2], ['cat_8', 1]],
  hero_american_curl_champ: [['job_american_curl', 2], ['cat_7', 1]],
  hero_siamese_captain: [['job_siamese_cleaner', 2], ['job_scottish', 1]],
  hero_persian_allnighter: [['job_persian_scholar', 2], ['cat_5', 1]],
  job_rusblue: [['cat_3', 2], ['job_persian_scholar', 1]],
  cat_mainecoon_base: [['cat_bengal', 1], ['job_american_curl', 1], ['cat_4', 1]],
  cat_savannah_base: [['cat_bengal', 2], ['cat_8', 1]],
  job_sphynx: [['job_persian_scholar', 1], ['job_cheese_mafia', 1], ['cat_2', 1]],
  ult_sigor_sheriff_new: [['job_sigor', 1], ['job_poodle_pirate', 1], ['dog_sigor', 1]],
  hero_corgi_baker_master: [['job_corgi', 2], ['dog_2', 1]],
  job_bulldog: [['job_bulldog_nobelt', 2], ['dog_5', 1]],
  hero_bichon_champ: [['job_bichon_wrestler', 2], ['dog_bichon', 1]],
  hero_poodle_captain: [['job_poodle_pirate', 2], ['job_corgi', 1]],
  hero_pomeranian_allnighter: [['job_pomeranian_student', 2], ['dog_8', 1]],
  job_collie: [['job_pomeranian_student', 1], ['dog_1', 1], ['dog_bichon', 1]],
  dog_husky_base: [['dog_6', 2], ['dog_2', 1]],
  dog_doberman_base: [['job_dachshund_jiangshi', 1], ['job_bulldog_nobelt', 1], ['dog_5', 1]],
  dog_7: [['dog_1', 2], ['dog_sigor', 1]],
  job_tuxedo: [['cat_tuxedo', 2], ['cat_8', 1]],
  job_scottish: [['cat_1', 2], ['cat_4', 1]],
  job_exotic: [['cat_8', 2], ['cat_tuxedo', 1]],
  cat_3: [['cat_tuxedo', 1], ['cat_2', 1], ['cat_7', 1]],
  cat_bengal: [['cat_8', 1], ['cat_tuxedo', 1], ['cat_7', 1]],
  job_siamese_cleaner: [['cat_2', 2], ['cat_tuxedo', 1]],
  job_american_curl: [['cat_7', 2], ['cat_8', 1]],
  job_persian_scholar: [['cat_5', 2], ['cat_4', 1]],
  job_cheese_mafia: [['cat_4', 3]],
  job_sigor: [['dog_sigor', 2], ['dog_5', 1]],
  job_corgi: [['dog_2', 2], ['dog_4', 1]],
  job_bulldog_nobelt: [['dog_5', 2], ['dog_sigor', 1]],
  dog_6: [['dog_sigor', 1], ['dog_bichon', 1], ['dog_3', 1]],
  dog_1: [['dog_bichon', 1], ['dog_sigor', 1], ['dog_5', 1]],
  job_bichon_wrestler: [['dog_bichon', 2], ['dog_5', 1]],
  job_pomeranian_student: [['dog_8', 2], ['dog_4', 1]],
  job_dachshund_jiangshi: [['dog_4', 3]],
  job_poodle_pirate: [['dog_3', 2], ['dog_sigor', 1]],
};

function buildDefaultRecipes() {
  const out = {};
  for (const [target, ings] of Object.entries(DEFAULT_RECIPES)) {
    if (!CHAR_MAP[target]) continue;
    out[target] = ings.filter(([id]) => CHAR_MAP[id]).map(([id, count]) => ({ id, count }));
  }
  return out;
}

let state = loadState();
let currentFilter = 'all';
let draggedCharId = null;
let selectedCharId = null;

// 조합식 편집 모달 상태
let editingRecipeCharId = null;
let recipePickerSide = 'same';

const tierBoardEl = document.getElementById('tier-board');
const catPoolEl = document.getElementById('cat-pool');
const dogPoolEl = document.getElementById('dog-pool');
const catPoolCountEl = document.getElementById('cat-pool-count');
const dogPoolCountEl = document.getElementById('dog-pool-count');
const totalCatPlacedEl = document.getElementById('total-cat-placed');
const totalDogPlacedEl = document.getElementById('total-dog-placed');
const chkShowNames = document.getElementById('chk-show-names');
const toastEl = document.getElementById('toast');

// 모달 DOM
const recipeOverlay = document.getElementById('recipe-overlay');
const recipeTargetImg = document.getElementById('recipe-target-img');
const recipeTargetName = document.getElementById('recipe-target-name');
const recipeCurrentList = document.getElementById('recipe-current-list');
const recipePickerGrid = document.getElementById('recipe-picker-grid');

function createDefaultState(preset = PRESET_GRADE) {
  const tiers = preset.map((t) => ({ ...t, catItems: [], dogItems: [] }));
  const placed = new Set();
  for (const t of tiers) {
    const lay = DEFAULT_LAYOUT[t.id];
    if (!lay) continue;
    t.catItems = lay.cat.filter((id) => CHAR_MAP[id]?.side === 'cat');
    t.dogItems = lay.dog.filter((id) => CHAR_MAP[id]?.side === 'dog');
    [...t.catItems, ...t.dogItems].forEach((id) => placed.add(id));
  }
  return {
    tiers,
    catPool: CHARACTERS.filter((c) => c.side === 'cat' && !placed.has(c.id)).map((c) => c.id),
    dogPool: CHARACTERS.filter((c) => c.side === 'dog' && !placed.has(c.id)).map((c) => c.id),
    recipes: buildDefaultRecipes(), // { [charId]: [{ id: ingredientCharId, count: number }] }
  };
}

function loadState() {
  try {
    if (!localStorage.getItem(BOARD_RESET_FLAG)) {
      // 한 번만: 최신 기본 보드/조합식으로 새로 만들고, 예전 마이그레이션 플래그도 모두 완료 처리
      for (const f of [BOARD_RESET_FLAG, RECIPES_CLEAR_FLAG, RECIPES_RESTORED_FLAG, RECIPES_ADDED_FLAG, RECIPES_FORCE_FLAG]) localStorage.setItem(f, '1');
      const fresh = createDefaultState();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
      return fresh;
    }
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultState();
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.tiers)) return createDefaultState();

    const seen = new Set();
    for (const t of parsed.tiers) {
      t.catItems = (t.catItems || []).filter((id) => CHAR_MAP[id]?.side === 'cat' && !seen.has(id) && seen.add(id));
      t.dogItems = (t.dogItems || []).filter((id) => CHAR_MAP[id]?.side === 'dog' && !seen.has(id) && seen.add(id));
    }
    const catPool = (parsed.catPool || []).filter((id) => CHAR_MAP[id]?.side === 'cat' && !seen.has(id) && seen.add(id));
    const dogPool = (parsed.dogPool || []).filter((id) => CHAR_MAP[id]?.side === 'dog' && !seen.has(id) && seen.add(id));

    // 예전에 저장된 등급 보드(신화~일반)에는 '초월' 행이 없으므로 맨 위에 자동 추가
    const hasGradeBoard = parsed.tiers.some((t) => t.name === '신화');
    if (hasGradeBoard && !parsed.tiers.some((t) => t.id === 't0' || t.name === '초월')) {
      const mythicTier = parsed.tiers.find((t) => t.name === '신화');
      const newTrans = { id: 't0', name: '초월', color: '#ff4d4f', catItems: [], dogItems: [] };
      // 이전 버전에서 '신화' 칸으로 임시 배치됐던 초월 캐릭터들을 초월 행으로 이동
      if (mythicTier) {
        mythicTier.catItems = mythicTier.catItems.filter((id) => {
          if (AUTO_TRANS_CAT.has(id)) { newTrans.catItems.push(id); return false; }
          return true;
        });
        mythicTier.dogItems = mythicTier.dogItems.filter((id) => {
          if (AUTO_TRANS_DOG.has(id)) { newTrans.dogItems.push(id); return false; }
          return true;
        });
      }
      parsed.tiers.unshift(newTrans);
    }
    const transTier =
      parsed.tiers.find((t) => t.id === 't0' || t.name === '초월') ||
      parsed.tiers.find((t) => t.id === 't1' || t.name === '신화');
    const legendTier = parsed.tiers.find((t) => t.id === 't2' || t.name === '전설');
    const rareTier = parsed.tiers.find((t) => t.id === 't4' || t.name === '희귀');
    const epicTier = parsed.tiers.find((t) => t.id === 't3' || t.name === '영웅');
    const mythTier = parsed.tiers.find((t) => t.id === 't1' || t.name === '신화');
    for (const c of CHARACTERS) {
      if (!seen.has(c.id)) {
        if (AUTO_MYTH_CAT.has(c.id) && mythTier) {
          mythTier.catItems.push(c.id);
        } else if (AUTO_MYTH_DOG.has(c.id) && mythTier) {
          mythTier.dogItems.push(c.id);
        } else if (AUTO_EPIC_CAT.has(c.id) && epicTier) {
          epicTier.catItems.push(c.id);
        } else if (AUTO_EPIC_DOG.has(c.id) && epicTier) {
          epicTier.dogItems.push(c.id);
        } else if (AUTO_RARE_CAT.has(c.id) && rareTier) {
          rareTier.catItems.push(c.id);
        } else if (AUTO_RARE_DOG.has(c.id) && rareTier) {
          rareTier.dogItems.push(c.id);
        } else if (AUTO_LEGEND_CAT.has(c.id) && legendTier) {
          legendTier.catItems.push(c.id);
        } else if (AUTO_LEGEND_DOG.has(c.id) && legendTier) {
          legendTier.dogItems.push(c.id);
        } else if (AUTO_TRANS_CAT.has(c.id) && transTier) {
          transTier.catItems.push(c.id);
        } else if (AUTO_TRANS_DOG.has(c.id) && transTier) {
          transTier.dogItems.push(c.id);
        } else if (c.side === 'cat') {
          catPool.push(c.id);
        } else {
          dogPool.push(c.id);
        }
      }
    }

    let recipes = parsed.recipes && typeof parsed.recipes === 'object' ? parsed.recipes : {};
    // 한 번만: 조합식 전부 비우기 (카드 배치는 그대로 유지)
    if (!localStorage.getItem(RECIPES_CLEAR_FLAG)) {
      recipes = {};
      for (const f of [RECIPES_CLEAR_FLAG, RECIPES_RESTORED_FLAG, RECIPES_ADDED_FLAG, RECIPES_FORCE_FLAG]) localStorage.setItem(f, '1');
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ tiers: parsed.tiers, catPool, dogPool, recipes }));
    }
    // 예전 버전이 저장된 조합식을 지워버리던 문제 복구용 (딱 한 번): 조합식이 통째로 비어 있으면 기본 조합식으로 채움
    if (!localStorage.getItem(RECIPES_RESTORED_FLAG)) {
      if (Object.keys(recipes).length === 0) recipes = buildDefaultRecipes();
      localStorage.setItem(RECIPES_RESTORED_FLAG, '1');
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ tiers: parsed.tiers, catPool, dogPool, recipes }));
    }
    if (!localStorage.getItem(RECIPES_ADDED_FLAG)) {
      const defaults = buildDefaultRecipes();
      for (const id of RECIPES_ADDED_V9) {
        if (defaults[id] && (!Array.isArray(recipes[id]) || recipes[id].length === 0)) recipes[id] = defaults[id];
      }
      localStorage.setItem(RECIPES_ADDED_FLAG, '1');
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ tiers: parsed.tiers, catPool, dogPool, recipes }));
    }
    if (!localStorage.getItem(RECIPES_FORCE_FLAG)) {
      const defaults = buildDefaultRecipes();
      for (const id of RECIPES_FORCE_V11) {
        if (defaults[id]) recipes[id] = defaults[id];
      }
      localStorage.setItem(RECIPES_FORCE_FLAG, '1');
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ tiers: parsed.tiers, catPool, dogPool, recipes }));
    }
    return { tiers: parsed.tiers, catPool, dogPool, recipes };
  } catch {
    return createDefaultState();
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage errors
  }
}

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.remove('hidden');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toastEl.classList.add('hidden'), 2000);
}

function getRecipe(charId) {
  return Array.isArray(state.recipes[charId]) ? state.recipes[charId] : [];
}

function removeCharFromEverywhere(charId) {
  state.catPool = state.catPool.filter((id) => id !== charId);
  state.dogPool = state.dogPool.filter((id) => id !== charId);
  for (const t of state.tiers) {
    t.catItems = t.catItems.filter((id) => id !== charId);
    t.dogItems = t.dogItems.filter((id) => id !== charId);
  }
}

function moveCharToTier(charId, targetTierId, beforeCharId = null) {
  const ch = CHAR_MAP[charId];
  if (!ch) return;

  removeCharFromEverywhere(charId);

  let list;
  if (targetTierId === 'pool') {
    list = ch.side === 'cat' ? state.catPool : state.dogPool;
  } else {
    const tier = state.tiers.find((t) => t.id === targetTierId);
    list = tier ? (ch.side === 'cat' ? tier.catItems : tier.dogItems) : null;
  }

  if (!list) {
    (ch.side === 'cat' ? state.catPool : state.dogPool).push(charId);
  } else if (beforeCharId && list.includes(beforeCharId)) {
    list.splice(list.indexOf(beforeCharId), 0, charId);
  } else {
    list.push(charId);
  }

  selectedCharId = null;
  saveState();
  render();
}

/* ===== 조합식 모달 ===== */
function openRecipeModal(charId) {
  const ch = CHAR_MAP[charId];
  if (!ch) return;
  editingRecipeCharId = charId;
  recipeTargetImg.src = `./sprites/${ch.img}`;
  recipeTargetName.textContent = `${ch.name} · 조합식`;
  recipeOverlay.classList.remove('hidden');
  renderRecipeModal();
}

function closeRecipeModal() {
  editingRecipeCharId = null;
  recipeOverlay.classList.add('hidden');
  saveState();
  render();
}

function addIngredient(targetCharId, ingId) {
  if (!state.recipes[targetCharId]) state.recipes[targetCharId] = [];
  const list = state.recipes[targetCharId];
  const existing = list.find((item) => item.id === ingId);
  if (existing) {
    existing.count = Math.min(9, existing.count + 1);
  } else {
    list.push({ id: ingId, count: 1 });
  }
  saveState();
  renderRecipeModal();
}

function changeIngredientCount(targetCharId, ingId, delta) {
  const list = state.recipes[targetCharId];
  if (!list) return;
  const idx = list.findIndex((item) => item.id === ingId);
  if (idx === -1) return;
  list[idx].count += delta;
  if (list[idx].count <= 0) {
    list.splice(idx, 1);
  }
  if (list.length === 0) {
    delete state.recipes[targetCharId];
  }
  saveState();
  renderRecipeModal();
}

function renderRecipeModal() {
  if (!editingRecipeCharId) return;
  const targetChar = CHAR_MAP[editingRecipeCharId];
  const list = getRecipe(editingRecipeCharId);

  // 현재 조합식 칩들
  recipeCurrentList.innerHTML = '';
  if (list.length === 0) {
    recipeCurrentList.innerHTML = '<span class="recipe-empty-hint">아직 등록된 재료가 없습니다. 아래에서 재료 캐릭터를 클릭하세요.</span>';
  } else {
    list.forEach((item) => {
      const ing = CHAR_MAP[item.id];
      if (!ing) return;
      const row = document.createElement('div');
      row.className = 'recipe-ing-row';

      const img = document.createElement('img');
      img.src = `./sprites/${ing.img}`;
      img.alt = ing.name;

      const name = document.createElement('span');
      name.className = 'recipe-ing-name';
      name.textContent = ing.name;

      const btnMinus = document.createElement('button');
      btnMinus.type = 'button';
      btnMinus.className = 'qty-btn';
      btnMinus.textContent = '-';
      btnMinus.addEventListener('click', () => changeIngredientCount(editingRecipeCharId, item.id, -1));

      const qty = document.createElement('span');
      qty.className = 'qty-val';
      qty.textContent = `×${item.count}`;

      const btnPlus = document.createElement('button');
      btnPlus.type = 'button';
      btnPlus.className = 'qty-btn';
      btnPlus.textContent = '+';
      btnPlus.addEventListener('click', () => changeIngredientCount(editingRecipeCharId, item.id, 1));

      row.append(img, name, btnMinus, qty, btnPlus);
      recipeCurrentList.appendChild(row);
    });
  }

  // 재료 선택 그리드
  recipePickerGrid.innerHTML = '';
  const candidates = CHARACTERS.filter((c) => {
    if (c.cat === 'etc') return false;
    if (recipePickerSide === 'same') return c.side === targetChar.side;
    return true;
  });

  for (const c of candidates) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'picker-item';
    btn.innerHTML = `<img src="./sprites/${c.img}" alt="${c.name}" loading="lazy" /><span>${c.name}</span>`;
    btn.addEventListener('click', () => addIngredient(editingRecipeCharId, c.id));
    recipePickerGrid.appendChild(btn);
  }
}

document.getElementById('btn-recipe-close').addEventListener('click', closeRecipeModal);
document.getElementById('btn-recipe-done').addEventListener('click', closeRecipeModal);
document.getElementById('btn-recipe-clear').addEventListener('click', () => {
  if (!editingRecipeCharId) return;
  delete state.recipes[editingRecipeCharId];
  saveState();
  renderRecipeModal();
});
recipeOverlay.addEventListener('click', (e) => {
  if (e.target === recipeOverlay) closeRecipeModal();
});

document.querySelectorAll('.rside-tab').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.rside-tab').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    recipePickerSide = btn.dataset.rside;
    renderRecipeModal();
  });
});

/* ===== 캐릭터 카드 생성 ===== */
function createCharCard(charId) {
  const ch = CHAR_MAP[charId];
  const recipe = getRecipe(charId);

  const card = document.createElement('div');
  card.className = `char-card${ch.cat === 'mythic' ? ' mythic' : ''}${selectedCharId === charId ? ' selected' : ''}`;
  card.draggable = true;
  card.dataset.charId = charId;

  // 우상단 조합식 버튼
  const recipeBtn = document.createElement('button');
  recipeBtn.type = 'button';
  recipeBtn.className = `recipe-edit-btn${recipe.length > 0 ? ' has-recipe' : ''}`;
  recipeBtn.textContent = recipe.length > 0 ? '조합✎' : '+조합';
  recipeBtn.title = '조합식 편집';
  recipeBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    openRecipeModal(charId);
  });

  const img = document.createElement('img');
  img.src = `./sprites/${ch.img}`;
  img.alt = ch.name;
  img.loading = 'lazy';

  const name = document.createElement('div');
  name.className = 'char-name';
  name.textContent = ch.name;

  card.append(recipeBtn, img, name);

  // 하단 미니 조합식 칩 스트립 (예: [턱시도 ×3])
  if (recipe.length > 0) {
    const strip = document.createElement('div');
    strip.className = 'card-recipe-strip';
    for (const item of recipe) {
      const ing = CHAR_MAP[item.id];
      if (!ing) continue;
      const chip = document.createElement('div');
      chip.className = 'mini-ing-chip';
      chip.title = `${ing.name} ×${item.count} (클릭해서 편집)`;
      chip.innerHTML = `<img src="./sprites/${ing.img}" alt="${ing.name}" /><span class="mini-ing-qty">×${item.count}</span>`;
      chip.addEventListener('click', (e) => {
        e.stopPropagation();
        openRecipeModal(charId);
      });
      strip.appendChild(chip);
    }
    card.appendChild(strip);
  }

  card.addEventListener('dragstart', (e) => {
    draggedCharId = charId;
    card.classList.add('dragging');
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', charId);
  });

  card.addEventListener('dragend', () => {
    draggedCharId = null;
    card.classList.remove('dragging');
    document.querySelectorAll('.drag-over').forEach((el) => el.classList.remove('drag-over'));
  });

  card.addEventListener('dragover', (e) => e.preventDefault());

  card.addEventListener('drop', (e) => {
    e.preventDefault();
    e.stopPropagation();
    const id = draggedCharId || e.dataTransfer.getData('text/plain');
    if (!id || id === charId) return;
    const zone = card.closest('[data-tier-id]');
    if (zone) {
      moveCharToTier(id, zone.dataset.tierId, charId);
    }
  });

  card.addEventListener('click', (e) => {
    e.stopPropagation();
    selectedCharId = selectedCharId === charId ? null : charId;
    render();
  });

  return card;
}

function attachDropzoneEvents(zoneEl, tierId) {
  zoneEl.addEventListener('dragover', (e) => {
    e.preventDefault();
    zoneEl.classList.add('drag-over');
  });

  zoneEl.addEventListener('dragleave', () => {
    zoneEl.classList.remove('drag-over');
  });

  zoneEl.addEventListener('drop', (e) => {
    e.preventDefault();
    zoneEl.classList.remove('drag-over');
    const id = draggedCharId || e.dataTransfer.getData('text/plain');
    if (id) moveCharToTier(id, tierId);
  });

  zoneEl.addEventListener('click', () => {
    if (selectedCharId) {
      moveCharToTier(selectedCharId, tierId);
    }
  });
}

function render() {
  document.body.classList.toggle('hide-names', !chkShowNames.checked);

  let totalCat = 0;
  let totalDog = 0;

  tierBoardEl.innerHTML = '';
  state.tiers.forEach((tier, idx) => {
    const cCount = tier.catItems.length;
    const dCount = tier.dogItems.length;
    totalCat += cCount;
    totalDog += dCount;

    const row = document.createElement('div');
    row.className = 'tier-row';

    const labelCell = document.createElement('div');
    labelCell.className = 'tier-label-cell';
    labelCell.style.background = tier.color;

    const input = document.createElement('input');
    input.type = 'text';
    input.className = 'tier-name-input';
    input.value = tier.name;
    input.addEventListener('change', () => {
      tier.name = input.value.trim() || `T${idx + 1}`;
      saveState();
    });

    const ratio = document.createElement('div');
    const isBalanced = cCount === dCount && cCount > 0;
    const isEmpty = cCount === 0 && dCount === 0;
    ratio.className = `ratio-pill${isBalanced ? ' balanced' : (isEmpty ? ' empty' : '')}`;
    ratio.textContent = isBalanced ? `✓ ${cCount} : ${dCount}` : `${cCount} : ${dCount}`;

    labelCell.append(input, ratio);

    const catZone = document.createElement('div');
    const selectedSide = selectedCharId ? CHAR_MAP[selectedCharId]?.side : null;
    catZone.className = `tier-dropzone cat-zone${selectedSide === 'cat' ? ' tap-target' : ''}`;
    catZone.dataset.tierId = tier.id;
    catZone.dataset.side = 'cat';
    for (const id of tier.catItems) catZone.appendChild(createCharCard(id));
    attachDropzoneEvents(catZone, tier.id);

    const dogZone = document.createElement('div');
    dogZone.className = `tier-dropzone dog-zone${selectedSide === 'dog' ? ' tap-target' : ''}`;
    dogZone.dataset.tierId = tier.id;
    dogZone.dataset.side = 'dog';
    for (const id of tier.dogItems) dogZone.appendChild(createCharCard(id));
    attachDropzoneEvents(dogZone, tier.id);

    const controls = document.createElement('div');
    controls.className = 'tier-controls';

    const btnUp = document.createElement('button');
    btnUp.type = 'button';
    btnUp.className = 'tier-ctrl-btn';
    btnUp.textContent = '▲';
    btnUp.disabled = idx === 0;
    btnUp.addEventListener('click', () => {
      if (idx === 0) return;
      [state.tiers[idx - 1], state.tiers[idx]] = [state.tiers[idx], state.tiers[idx - 1]];
      saveState();
      render();
    });

    const btnDown = document.createElement('button');
    btnDown.type = 'button';
    btnDown.className = 'tier-ctrl-btn';
    btnDown.textContent = '▼';
    btnDown.disabled = idx === state.tiers.length - 1;
    btnDown.addEventListener('click', () => {
      if (idx === state.tiers.length - 1) return;
      [state.tiers[idx + 1], state.tiers[idx]] = [state.tiers[idx], state.tiers[idx + 1]];
      saveState();
      render();
    });

    const btnDel = document.createElement('button');
    btnDel.type = 'button';
    btnDel.className = 'tier-ctrl-btn del';
    btnDel.textContent = '✕';
    btnDel.addEventListener('click', () => {
      if (state.tiers.length <= 1) return;
      state.catPool.push(...tier.catItems);
      state.dogPool.push(...tier.dogItems);
      state.tiers.splice(idx, 1);
      saveState();
      render();
    });

    controls.append(btnUp, btnDown, btnDel);
    row.append(labelCell, catZone, dogZone, controls);
    tierBoardEl.appendChild(row);
  });

  totalCatPlacedEl.textContent = `${totalCat}마리`;
  totalDogPlacedEl.textContent = `${totalDog}마리`;

  catPoolEl.innerHTML = '';
  dogPoolEl.innerHTML = '';

  const visibleCats = state.catPool.filter(
    (id) => currentFilter === 'all' || CHAR_MAP[id]?.cat === currentFilter,
  );
  const visibleDogs = state.dogPool.filter(
    (id) => currentFilter === 'all' || CHAR_MAP[id]?.cat === currentFilter,
  );

  for (const id of visibleCats) catPoolEl.appendChild(createCharCard(id));
  for (const id of visibleDogs) dogPoolEl.appendChild(createCharCard(id));

  catPoolCountEl.textContent = `(남은 ${state.catPool.length}마리)`;
  dogPoolCountEl.textContent = `(남은 ${state.dogPool.length}마리)`;
}

attachDropzoneEvents(catPoolEl, 'pool');
attachDropzoneEvents(dogPoolEl, 'pool');

document.querySelectorAll('.filter-tab').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-tab').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    render();
  });
});

chkShowNames.addEventListener('change', () => render());

function applyPreset(preset, label) {
  const prev = state.tiers;
  state.tiers = preset.map((p, idx) => ({
    ...p,
    catItems: prev[idx]?.catItems || [],
    dogItems: prev[idx]?.dogItems || [],
  }));
  for (let i = preset.length; i < prev.length; i++) {
    state.catPool.push(...prev[i].catItems);
    state.dogPool.push(...prev[i].dogItems);
  }
  saveState();
  render();
  showToast(label);
}

document.getElementById('btn-preset-grade').addEventListener('click', () => {
  applyPreset(PRESET_GRADE, '신화~일반 등급 프리셋 적용!');
});

document.getElementById('btn-preset-sabcd').addEventListener('click', () => {
  applyPreset(PRESET_SABCD, 'S~D 프리셋 적용!');
});

document.getElementById('btn-add-tier').addEventListener('click', () => {
  const color = EXTRA_COLORS[state.tiers.length % EXTRA_COLORS.length];
  state.tiers.push({
    id: `t_${Date.now()}`,
    name: `T${state.tiers.length + 1}`,
    color,
    catItems: [],
    dogItems: [],
  });
  saveState();
  render();
});

document.getElementById('btn-reset').addEventListener('click', () => {
  for (const t of state.tiers) {
    t.catItems = [];
    t.dogItems = [];
  }
  state.catPool = CHARACTERS.filter((c) => c.side === 'cat').map((c) => c.id);
  state.dogPool = CHARACTERS.filter((c) => c.side === 'dog').map((c) => c.id);
  selectedCharId = null;
  saveState();
  render();
  showToast('티어 배치를 초기화했습니다. (조합식은 유지)');
});

// 텍스트 복사 (고양이 vs 강아지 + 조합식 포함)
document.getElementById('btn-copy-text').addEventListener('click', async () => {
  const formatChar = (id) => {
    const ch = CHAR_MAP[id];
    if (!ch) return id;
    const rec = getRecipe(id);
    if (rec.length === 0) return ch.name;
    const recStr = rec.map((r) => `${CHAR_MAP[r.id]?.name || r.id}×${r.count}`).join(' + ');
    return `${ch.name} [${recStr}]`;
  };

  const lines = ['[냥아치 vs 개야치 · 2분할 티어 & 조합식]'];
  for (const t of state.tiers) {
    const cats = t.catItems.map(formatChar).join(', ') || '없음';
    const dogs = t.dogItems.map(formatChar).join(', ') || '없음';
    lines.push(`\n■ ${t.name} (고양이 ${t.catItems.length} : 강아지 ${t.dogItems.length})`);
    lines.push(`  - 고양이: ${cats}`);
    lines.push(`  - 강아지: ${dogs}`);
  }
  try {
    await navigator.clipboard.writeText(lines.join('\n'));
    showToast('조합식 포함 티어리스트 텍스트를 복사했습니다!');
  } catch {
    showToast('복사 권한이 없습니다.');
  }
});

// PNG 이미지 내보내기 (카드 하단 미니 조합식 아이콘 + ×N 포함)
document.getElementById('btn-export-png').addEventListener('click', async () => {
  const showNames = chkShowNames.checked;
  const labelW = 116;
  const cardW = 104;
  const baseCardH = showNames ? 96 : 76;
  const recipeExtraH = 34;
  const gap = 8;
  const pad = 12;
  const sideCols = 5;
  const sideW = pad * 2 + sideCols * cardW + (sideCols - 1) * gap;
  const boardW = labelW + sideW * 2;

  const getTierCardH = (items) => {
    const hasAnyRecipe = items.some((id) => getRecipe(id).length > 0);
    return baseCardH + (hasAnyRecipe ? recipeExtraH : 0);
  };

  const tierCardHeights = state.tiers.map((t) =>
    Math.max(getTierCardH(t.catItems), getTierCardH(t.dogItems)),
  );

  const rowHeights = state.tiers.map((t, idx) => {
    const catRows = Math.max(1, Math.ceil(t.catItems.length / sideCols));
    const dogRows = Math.max(1, Math.ceil(t.dogItems.length / sideCols));
    const rows = Math.max(catRows, dogRows);
    const ch = tierCardHeights[idx];
    return pad * 2 + rows * ch + (rows - 1) * gap;
  });

  const headerH = 84;
  const totalH = headerH + rowHeights.reduce((a, b) => a + b, 0) + 10;

  const canvas = document.createElement('canvas');
  canvas.width = boardW;
  canvas.height = totalH;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#141724';
  ctx.fillRect(0, 0, boardW, totalH);

  ctx.fillStyle = '#ffffff';
  ctx.font = '900 22px sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('냥아치 vs 개야치 · 2분할 티어 & 조합식 보드', 16, 26);

  const colY = 50;
  const colH = 34;
  ctx.fillStyle = '#1d243b';
  ctx.fillRect(0, colY, labelW, colH);
  ctx.fillStyle = '#3b2439';
  ctx.fillRect(labelW, colY, sideW, colH);
  ctx.fillStyle = '#1c2f45';
  ctx.fillRect(labelW + sideW, colY, sideW, colH);

  ctx.font = '800 14px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = '#cbd5f5';
  ctx.fillText('티어 / 비율', labelW * 0.5, colY + colH * 0.5);
  ctx.fillStyle = '#fbcfe8';
  ctx.fillText('고양이 진영', labelW + sideW * 0.5, colY + colH * 0.5);
  ctx.fillStyle = '#bae6fd';
  ctx.fillText('강아지 진영', labelW + sideW * 1.5, colY + colH * 0.5);

  const imgCache = new Map();
  const loadImg = (src) => {
    if (imgCache.has(src)) return imgCache.get(src);
    const p = new Promise((resolve) => {
      const im = new Image();
      im.onload = () => resolve(im);
      im.onerror = () => resolve(null);
      im.src = src;
    });
    imgCache.set(src, p);
    return p;
  };

  const drawCards = async (items, baseX, baseY, cardH) => {
    for (let j = 0; j < items.length; j++) {
      const id = items[j];
      const ch = CHAR_MAP[id];
      const rec = getRecipe(id);
      const c = j % sideCols;
      const r = Math.floor(j / sideCols);
      const cx = baseX + pad + c * (cardW + gap);
      const cy = baseY + pad + r * (cardH + gap);

      ctx.fillStyle = ch.cat === 'mythic' ? '#fffbeb' : '#ffffff';
      ctx.strokeStyle = ch.cat === 'mythic' ? '#f59e0b' : '#242238';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(cx, cy, cardW, cardH, 10);
      ctx.fill();
      ctx.stroke();

      const im = await loadImg(`./sprites/${ch.img}`);
      if (im) {
        const imgBox = 58;
        const scale = Math.min(imgBox / im.width, imgBox / im.height);
        const dw = im.width * scale;
        const dh = im.height * scale;
        ctx.drawImage(im, cx + (cardW - dw) * 0.5, cy + 5 + (imgBox - dh) * 0.5, dw, dh);
      }

      if (showNames) {
        ctx.fillStyle = '#1e293b';
        ctx.font = '800 9.5px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        const shortName = ch.name.length > 11 ? ch.name.slice(0, 10) + '…' : ch.name;
        ctx.fillText(shortName, cx + cardW * 0.5, cy + 68);
      }

      // 하단 미니 조합식 칩 그리기
      if (rec.length > 0) {
        const stripY = cy + baseCardH - 4;
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(cx + 6, stripY);
        ctx.lineTo(cx + cardW - 6, stripY);
        ctx.stroke();

        const shown = rec.slice(0, 2);
        const chipW = Math.min(44, (cardW - 12 - (shown.length - 1) * 4) / shown.length);
        const totalStripW = shown.length * chipW + (shown.length - 1) * 4;
        let sx = cx + (cardW - totalStripW) * 0.5;

        for (const item of shown) {
          const ing = CHAR_MAP[item.id];
          if (!ing) continue;
          ctx.fillStyle = '#f1f5f9';
          ctx.strokeStyle = '#94a3b8';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.roundRect(sx, stripY + 4, chipW, 24, 6);
          ctx.fill();
          ctx.stroke();

          const ingIm = await loadImg(`./sprites/${ing.img}`);
          if (ingIm) {
            const sc = Math.min(18 / ingIm.width, 18 / ingIm.height);
            ctx.drawImage(ingIm, sx + 3, stripY + 7 + (18 - ingIm.height * sc) * 0.5, ingIm.width * sc, ingIm.height * sc);
          }

          ctx.fillStyle = '#0f172a';
          ctx.font = '900 10px sans-serif';
          ctx.textAlign = 'right';
          ctx.textBaseline = 'middle';
          ctx.fillText(`×${item.count}`, sx + chipW - 3, stripY + 16);

          sx += chipW + 4;
        }
      }
    }
  };

  let y = headerH;
  for (let i = 0; i < state.tiers.length; i++) {
    const tier = state.tiers[i];
    const rh = rowHeights[i];
    const ch = tierCardHeights[i];

    ctx.fillStyle = tier.color;
    ctx.fillRect(0, y, labelW, rh - 2);
    ctx.fillStyle = '#111827';
    ctx.font = '900 20px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(tier.name, labelW * 0.5, y + rh * 0.42);
    ctx.font = '800 12px sans-serif';
    ctx.fillText(`${tier.catItems.length} : ${tier.dogItems.length}`, labelW * 0.5, y + rh * 0.64);

    ctx.fillStyle = '#211c2d';
    ctx.fillRect(labelW, y, sideW - 1, rh - 2);
    ctx.fillStyle = '#192234';
    ctx.fillRect(labelW + sideW + 1, y, sideW - 1, rh - 2);

    await drawCards(tier.catItems, labelW, y, ch);
    await drawCards(tier.dogItems, labelW + sideW, y, ch);

    y += rh;
  }

  const link = document.createElement('a');
  link.download = 'ppyong_tierlist_recipes.png';
  link.href = canvas.toDataURL('image/png');
  link.click();
  showToast('조합식 포함 PNG 이미지를 저장했습니다!');
});

render();
