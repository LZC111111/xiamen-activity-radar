'use strict';
(() => {
  const SNAPSHOT=window.__RADAR_SNAPSHOT__;
  const BUILTIN_SOURCE={"name":"厦门核心景点数据表（扩充版）","asOf":"2026-12-15","note":"开放时间、门票、预约要求为参考值，请在出发前核对官方渠道。","records":50,"fields":["id","name","district","category","visitHours","openingHours","ticket","interests","reservation","booking","verification","notes"]};
  const BUILTIN_ATTRACTIONS=[{"id":"attr-1","name":"厦门大学（思明校区）","district":"思明","category":"历史人文/校园","visitHours":1.5,"openingHours":"以预约时段为准（约8:00-17:30）","ticket":"免费","interests":["人文","摄影","校园"],"reservation":"需预约","booking":"厦门大学访客预约系统公众号","verification":"较可靠","notes":"需提前约3天预约，名额有限，带身份证入校"},{"id":"attr-2","name":"南普陀寺","district":"思明","category":"宗教/历史人文","visitHours":1,"openingHours":"8:00-17:30（参考）","ticket":"免费","interests":["人文","宗教","素食"],"reservation":"需预约","booking":"厦门南普陀寺公众号","verification":"较可靠","notes":"免费但需实名预约，登五老峰需另行预约"},{"id":"attr-3","name":"厦门园林植物园","district":"思明","category":"自然风光","visitHours":2.5,"openingHours":"6:30-17:30（参考）","ticket":"30元","interests":["自然","摄影","亲子"],"reservation":"需预约","booking":"厦门园林植物园公众号","verification":"较可靠","notes":"雨林区定时喷雾，适合拍照，建议错峰"},{"id":"attr-4","name":"沙坡尾","district":"思明","category":"街区市井","visitHours":1.5,"openingHours":"全天","ticket":"免费","interests":["文艺","美食","摄影"],"reservation":"无需预约","booking":"现场","verification":"较可靠","notes":"老渔港改造，咖啡馆和文创店集中"},{"id":"attr-5","name":"八市（第八市场）","district":"思明","category":"街区市井","visitHours":1,"openingHours":"早市为主，约6:00-13:00","ticket":"免费","interests":["美食","市井"],"reservation":"无需预约","booking":"现场","verification":"较可靠","notes":"海鲜和小吃集中，上午最热闹"},{"id":"attr-6","name":"中山路步行街","district":"思明","category":"街区市井","visitHours":1.5,"openingHours":"全天，店铺约10:00-22:00","ticket":"免费","interests":["美食","购物","夜景"],"reservation":"无需预约","booking":"现场","verification":"较可靠","notes":"骑楼老街，晚上灯光更好看"},{"id":"attr-7","name":"环岛路","district":"思明","category":"海滨","visitHours":1.5,"openingHours":"全天","ticket":"免费","interests":["海景","骑行","摄影"],"reservation":"无需预约","booking":"现场","verification":"较可靠","notes":"可租自行车，日出日落时段最佳"},{"id":"attr-8","name":"曾厝垵","district":"思明","category":"街区市井","visitHours":1.5,"openingHours":"全天","ticket":"免费","interests":["美食","文创","民宿"],"reservation":"无需预约","booking":"现场","verification":"较可靠","notes":"小吃和民宿集中，节假日较拥挤"},{"id":"attr-9","name":"胡里山炮台","district":"思明","category":"历史人文","visitHours":1.5,"openingHours":"8:00-18:00（夏季延至19:00）","ticket":"25元","interests":["历史","亲子"],"reservation":"无需预约","booking":"现场或线上购票","verification":"较可靠","notes":"每天10:00、14:00有火炮演示"},{"id":"attr-10","name":"白城沙滩","district":"思明","category":"海滨","visitHours":1,"openingHours":"全天","ticket":"免费","interests":["海景","散步"],"reservation":"无需预约","booking":"现场","verification":"较可靠","notes":"紧邻厦大，适合看海发呆"},{"id":"attr-11","name":"华侨博物院","district":"思明","category":"艺术展馆","visitHours":1.5,"openingHours":"周二至周日9:00-18:00，周一闭馆","ticket":"免费","interests":["历史","华侨文化"],"reservation":"无需预约","booking":"现场","verification":"较可靠","notes":"17:30停止入馆，周一闭馆"},{"id":"attr-12","name":"厦门市博物馆","district":"思明","category":"艺术展馆","visitHours":1.5,"openingHours":"周二至周五9:00-17:30，周末至20:00，周一闭馆","ticket":"免费","interests":["历史","民俗"],"reservation":"无需预约","booking":"现场","verification":"较可靠","notes":"有闽台民俗和石雕展"},{"id":"attr-13","name":"厦门科技馆","district":"思明","category":"艺术展馆/亲子","visitHours":2,"openingHours":"9:00-17:00，周一闭馆","ticket":"主展厅40元，通票60元","interests":["亲子","科技"],"reservation":"无需预约","booking":"现场或线上购票","verification":"较可靠","notes":"16:00停止入场，周一闭馆"},{"id":"attr-14","name":"铁路文化公园","district":"思明","category":"公园绿地","visitHours":1,"openingHours":"全天","ticket":"免费","interests":["散步","摄影"],"reservation":"无需预约","booking":"现场","verification":"较可靠","notes":"老铁路改造的带状公园"},{"id":"attr-15","name":"猫街（顶澳仔）","district":"思明","category":"街区市井","visitHours":0.5,"openingHours":"全天","ticket":"免费","interests":["文创","拍照"],"reservation":"无需预约","booking":"现场","verification":"较可靠","notes":"猫咪主题涂鸦街，紧邻厦大"},{"id":"attr-16","name":"海湾公园","district":"思明","category":"公园绿地","visitHours":1,"openingHours":"全天","ticket":"免费","interests":["海景","日落","散步"],"reservation":"无需预约","booking":"现场","verification":"较可靠","notes":"看日落的好位置"},{"id":"attr-17","name":"鼓浪屿","district":"鼓浪屿","category":"历史人文/海岛","visitHours":4,"openingHours":"全天（船班约7:00-17:30）","ticket":"船票35元（往返）","interests":["人文","建筑","摄影"],"reservation":"需预约","booking":"厦门轮渡有限公司公众号","verification":"较可靠","notes":"游客从东渡邮轮中心或嵩屿码头上岛，岛上小景点另收费"},{"id":"attr-18","name":"五缘湾湿地公园","district":"湖里","category":"自然风光","visitHours":1.5,"openingHours":"全天","ticket":"免费","interests":["自然","亲子","散步"],"reservation":"无需预约","booking":"现场","verification":"较可靠","notes":"天鹅湖可看黑天鹅，适合慢慢走"},{"id":"attr-19","name":"惠和石文化园","district":"湖里","category":"艺术展馆","visitHours":1.5,"openingHours":"8:30-17:30（参考）","ticket":"60-70元","interests":["文化","亲子"],"reservation":"无需预约","booking":"现场或线上","verification":"较可靠","notes":"石雕文化主题，门票以景区公告为准"},{"id":"attr-20","name":"忠仑公园","district":"湖里","category":"公园绿地","visitHours":1,"openingHours":"全天","ticket":"免费","interests":["散步","亲子"],"reservation":"无需预约","booking":"现场","verification":"较可靠","notes":"花海和儿童游乐区"},{"id":"attr-21","name":"桥梁博物馆","district":"湖里","category":"艺术展馆","visitHours":1,"openingHours":"周二至周日9:00-11:30、13:30-16:00","ticket":"免费","interests":["工程","亲子"],"reservation":"无需预约","booking":"现场","verification":"较可靠","notes":"位于海沧大桥东岸锚碇内，周一闭馆"},{"id":"attr-22","name":"集美学村","district":"集美","category":"历史人文","visitHours":1.5,"openingHours":"全天（以开放区域为准）","ticket":"免费","interests":["人文","建筑","摄影"],"reservation":"无需预约","booking":"现场","verification":"较可靠","notes":"嘉庚建筑群，龙舟池一带适合散步"},{"id":"attr-23","name":"嘉庚公园（陈嘉庚纪念胜地）","district":"集美","category":"历史人文","visitHours":1.5,"openingHours":"8:00-24:00","ticket":"免费","interests":["人文","历史"],"reservation":"无需预约","booking":"现场","verification":"较可靠","notes":"含鳌园、陈嘉庚纪念馆"},{"id":"attr-24","name":"厦门园林博览苑（园博苑）","district":"集美","category":"公园绿地/园林","visitHours":3,"openingHours":"6:00-24:00","ticket":"免费开放，内有收费游玩项目","interests":["园林","亲子","摄影"],"reservation":"需预约","booking":"厦门园博苑公众号","verification":"较可靠","notes":"面积大，建议预留半天；园内儿童公园需预约"},{"id":"attr-25","name":"集美人文馆（集美塔）","district":"集美","category":"艺术展馆","visitHours":1.5,"openingHours":"周二至周日9:00-17:30，周一闭馆","ticket":"免费","interests":["人文","历史"],"reservation":"需预约","booking":"集美旅游公众号","verification":"较可靠","notes":"17:00停止入馆，需提前预约名额"},{"id":"attr-26","name":"厦门儿童公园","district":"海沧","category":"公园绿地/亲子","visitHours":2,"openingHours":"8:00-21:00","ticket":"免费（部分项目收费）","interests":["亲子"],"reservation":"无需预约","booking":"现场","verification":"较可靠","notes":"无动力游乐设施多，适合带娃"},{"id":"attr-27","name":"演武大桥观景平台","district":"思明","category":"海滨","visitHours":0.5,"openingHours":"全天","ticket":"免费","interests":["海景","夜景","散步","摄影"],"reservation":"无需预约","booking":"现场","verification":"较可靠","notes":"离双子塔近，晚上看海和灯光都合适"},{"id":"attr-28","name":"白鹭洲公园","district":"思明","category":"公园绿地","visitHours":1,"openingHours":"全天","ticket":"免费","interests":["散步","亲子","摄影"],"reservation":"无需预约","booking":"现场","verification":"较可靠","notes":"筼筜湖边，市民休闲地，傍晚很多本地人"},{"id":"attr-29","name":"上李水库公园","district":"思明","category":"公园绿地","visitHours":1,"openingHours":"全天","ticket":"免费","interests":["自然","散步","摄影"],"reservation":"无需预约","booking":"现场","verification":"较可靠","notes":"山水水库步道，人少清静"},{"id":"attr-30","name":"筼筜湖湖滨步道","district":"思明","category":"公园绿地","visitHours":0.5,"openingHours":"全天","ticket":"免费","interests":["散步","夜景","海景"],"reservation":"无需预约","booking":"现场","verification":"较可靠","notes":"环湖步道，夜景不错"},{"id":"attr-31","name":"厦门美术馆","district":"思明","category":"艺术展馆","visitHours":1,"openingHours":"周二至周日9:00-17:00，周一闭馆","ticket":"免费","interests":["人文","文艺","拍照"],"reservation":"无需预约","booking":"现场","verification":"较可靠","notes":"展览随档期变化，出发前看公告"},{"id":"attr-32","name":"鹭江道与轮渡码头","district":"思明","category":"街区市井","visitHours":0.5,"openingHours":"全天","ticket":"免费","interests":["海景","散步","夜景"],"reservation":"无需预约","booking":"现场","verification":"较可靠","notes":"可以看鼓浪屿全景，夜里灯光好看"},{"id":"attr-33","name":"鸿山公园","district":"思明","category":"公园绿地","visitHours":1,"openingHours":"全天","ticket":"免费","interests":["散步","摄影","日落"],"reservation":"无需预约","booking":"现场","verification":"较可靠","notes":"登高看海和老城区，爬坡不长"},{"id":"attr-34","name":"厦门海堤纪念公园","district":"湖里","category":"海滨/公园绿地","visitHours":0.5,"openingHours":"全天","ticket":"免费","interests":["海景","散步","历史"],"reservation":"无需预约","booking":"现场","verification":"较可靠","notes":"海边栈道，能看到跨海堤遗迹"},{"id":"attr-35","name":"五缘湾商业街","district":"湖里","category":"街区市井","visitHours":1,"openingHours":"全天","ticket":"免费","interests":["美食","购物","夜景"],"reservation":"无需预约","booking":"现场","verification":"较可靠","notes":"吃饭逛街都方便，晚上热闹"},{"id":"attr-36","name":"湖里公园","district":"湖里","category":"公园绿地","visitHours":1,"openingHours":"全天","ticket":"免费","interests":["散步","亲子"],"reservation":"无需预约","booking":"现场","verification":"较可靠","notes":"老牌社区公园，树荫多"},{"id":"attr-37","name":"杏林湾水库绿道","district":"集美","category":"公园绿地","visitHours":1,"openingHours":"全天","ticket":"免费","interests":["自然","散步","日落"],"reservation":"无需预约","booking":"现场","verification":"较可靠","notes":"沿水绿道，适合骑车散步"},{"id":"attr-38","name":"灵玲国际马戏城","district":"集美","category":"亲子","visitHours":2,"openingHours":"以演出场次为准，出发前查询","ticket":"演出票另计","interests":["亲子","文艺","科技"],"reservation":"需预约","booking":"景区官方渠道","verification":"一般","notes":"演出时间和票价按当天场次，需提前订票"},{"id":"attr-39","name":"海沧湾公园","district":"海沧","category":"海滨/公园绿地","visitHours":1,"openingHours":"全天","ticket":"免费","interests":["海景","日落","散步","亲子"],"reservation":"无需预约","booking":"现场","verification":"较可靠","notes":"看海和日落的好地方，有儿童活动区"},{"id":"attr-40","name":"青礁慈济祖宫","district":"海沧","category":"历史人文","visitHours":1,"openingHours":"全天","ticket":"免费","interests":["历史","人文","民俗"],"reservation":"无需预约","booking":"现场","verification":"较可靠","notes":"闽南民间信俗场所，保生大帝祖庙"},{"id":"attr-41","name":"海沧区文化中心","district":"海沧","category":"艺术展馆","visitHours":1,"openingHours":"周二至周日开放，周一闭馆（以现场为准）","ticket":"免费","interests":["人文","文化","亲子"],"reservation":"无需预约","booking":"现场","verification":"一般","notes":"展览和活动时间以现场公告为准"},{"id":"attr-42","name":"同安影视城","district":"同安","category":"历史人文","visitHours":2,"openingHours":"8:00-18:00（参考）","ticket":"约25元","interests":["历史","建筑","拍照"],"reservation":"无需预约","booking":"现场或线上","verification":"一般","notes":"仿古建筑群，适合拍照，门票以景区为准"},{"id":"attr-43","name":"梵天寺","district":"同安","category":"宗教/历史人文","visitHours":1,"openingHours":"全天","ticket":"免费","interests":["宗教","人文","历史"],"reservation":"无需预约","booking":"现场","verification":"较可靠","notes":"闽南古刹，进寺请保持安静"},{"id":"attr-44","name":"环东海域浪漫线","district":"同安","category":"海滨","visitHours":1,"openingHours":"全天","ticket":"免费","interests":["海景","骑行","日落","散步"],"reservation":"无需预约","booking":"现场","verification":"较可靠","notes":"海边慢行道，可租自行车"},{"id":"attr-45","name":"大嶝岛战地观光园","district":"翔安","category":"历史人文","visitHours":1.5,"openingHours":"8:00-18:00（参考）","ticket":"免费，部分项目收费","interests":["历史","人文","亲子"],"reservation":"无需预约","booking":"现场","verification":"一般","notes":"需坐车到岛上，留足路上时间"},{"id":"attr-46","name":"香山风景区","district":"翔安","category":"公园绿地","visitHours":1.5,"openingHours":"全天","ticket":"免费","interests":["自然","散步","摄影"],"reservation":"无需预约","booking":"现场","verification":"一般","notes":"山不高，适合慢慢走"},{"id":"attr-47","name":"澳头渔港","district":"翔安","category":"街区市井","visitHours":1,"openingHours":"全天","ticket":"免费","interests":["美食","海景","市井"],"reservation":"无需预约","booking":"现场","verification":"一般","notes":"渔港小镇，吃海鲜，看渔船"},{"id":"attr-48","name":"菽庄花园","district":"鼓浪屿","category":"园林/历史人文","visitHours":1,"openingHours":"8:00-18:00（参考）","ticket":"约30元","interests":["园林","人文","摄影"],"reservation":"无需预约","booking":"现场或线上","verification":"较可靠","notes":"在鼓浪屿岛上，需另留船程和门票"},{"id":"attr-49","name":"日光岩","district":"鼓浪屿","category":"自然风光","visitHours":1,"openingHours":"8:00-18:00（参考）","ticket":"约60元","interests":["摄影","自然","海景"],"reservation":"无需预约","booking":"现场或线上","verification":"较可靠","notes":"岛上制高点，需另留船程和门票"},{"id":"attr-50","name":"皓月园","district":"鼓浪屿","category":"历史人文","visitHours":0.5,"openingHours":"全天（以现场为准）","ticket":"免费","interests":["历史","海景","散步"],"reservation":"无需预约","booking":"现场","verification":"一般","notes":"郑成功像，海边雕塑园，需另留船程"}];
  // 数据内嵌：避免外部文件路径/缓存问题，保证行程规划一定能拿到景点
  const $ = selector => document.querySelector(selector);
  const $$ = selector => [...document.querySelectorAll(selector)];
  const CATEGORIES = [
    { id: 'all', label: '全部活动', icon: 'grid', word: '活动\n一览', english: '厦门活动' },
    { id: 'concert', label: '演唱会', icon: 'mic', word: '现场\n演唱', english: '演唱会' },
    { id: 'theatre', label: '话剧戏剧', icon: 'theatre', word: '戏剧\n演出', english: '话剧戏剧' },
    { id: 'exhibition', label: '展览看展', icon: 'art', word: '展览\n看展', english: '展览信息' },
    { id: 'music', label: '音乐现场', icon: 'music', word: '现场\n音乐', english: '音乐现场' },
    { id: 'culture', label: '文化活动', icon: 'culture', word: '文化\n体验', english: '文化活动' },
    { id: 'comedy', label: '喜剧脱口秀', icon: 'smile', word: '喜剧\n脱口秀', english: '喜剧演出' },
    { id: 'family', label: '亲子时光', icon: 'family', word: '亲子\n活动', english: '亲子活动' }
  ];
  const PERSONAS = [
    { id: 'family', name: '亲子家庭', emoji: '👨‍👩‍👧', desc: '带孩子慢慢逛', interests: ['family','culture','exhibition'], budget: '200' },
    { id: 'artsy', name: '文艺青年', emoji: '🎭', desc: '话剧展览音乐都要', interests: ['theatre','exhibition','music'], budget: '200' },
    { id: 'student', name: '学生党', emoji: '🎒', desc: '好玩又省钱', interests: ['comedy','music','concert'], budget: '100' },
    { id: 'parents', name: '带爸妈游', emoji: '🌿', desc: '舒服、有文化', interests: ['culture','exhibition'], budget: '200' },
    { id: 'all', name: '我全都要', emoji: '✨', desc: '随便逛，都看看', interests: [], budget: 'any' }
  ];
  const category = id => CATEGORIES.find(item => item.id === id) || CATEGORIES[5];
  const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
  const icon = name => `<svg class="icon" aria-hidden="true"><use href="#i-${esc(name)}"/></svg>`;
  const safeURL = value => { try { const url = new URL(value); return ['https:', 'http:'].includes(url.protocol) ? url.href : ''; } catch { return ''; } };
  const readStorage = (key, fallback) => { try { const value = JSON.parse(localStorage.getItem(key)); return value ?? fallback; } catch { return fallback; } };
  const storedFavorites = readStorage('radar:favorites:v1', {});
  const favorites = storedFavorites && typeof storedFavorites === 'object' && !Array.isArray(storedFavorites) ? storedFavorites : {};
  const savedPrefs = readStorage('radar:preferences:v1', {});
  const savedFilters = readStorage('radar:filters:v1', {});
  const FILTER_CHOICES = { range: ['all','weekend','week','month'], district: ['all','思明区','湖里区','集美区','海沧区','同安区','翔安区'], price: ['all','0','100','200','500'], sort: ['date','price','new'] };
  const pickFilter = (key, fallback) => FILTER_CHOICES[key].includes(savedFilters?.[key]) ? savedFilters[key] : fallback;
  const state = { events: [], meta: {}, attractions: [], attractionSource: null, attractionError: '', plannerResult: null, planner: { purpose: 'concert', title: '', date: '', area: '', venue: '', startTime: '', endTime: '', freeStart: '09:00', freeEnd: '16:00', budget: 'any', pace: 'easy', transferMinutes: 45, interests: [] }, attractionSearch: '', attractionArea: 'all', attractionInterest: 'all', attractionLimit: 8, persona: savedPrefs?.persona || '', page: 'discover', category: CATEGORIES.some(c => c.id === savedFilters?.category && c.id !== 'all') ? savedFilters.category : 'all', range: pickFilter('range','all'), district: pickFilter('district','all'), price: pickFilter('price','all'), search: '', sort: pickFilter('sort','date'), limit: 12, day: null, month: '', loading: true, error: '', refreshing: false, interests: Array.isArray(savedPrefs?.interests) ? savedPrefs.interests.filter(id => CATEGORIES.some(c => c.id === id && id !== 'all')) : [], budget: ['any','0','100','200','500'].includes(savedPrefs?.budget) ? savedPrefs.budget : 'any' };
  let lastFocus = null, toastTimer, refreshTimer, searchTimer, installPrompt, requestNumber = 0, plannerEventsKey = '';
  const localDay = value => {
    const date = new Date(value || Date.now());
    if (Number.isNaN(date.getTime())) return '';
    return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Shanghai', year: 'numeric', month: '2-digit', day: '2-digit' }).format(date);
  };
  const today = () => localDay();
  const dayAdd = (day, amount) => localDay(new Date(`${day}T12:00:00+08:00`).getTime() + amount * 86400000);
  const dayOfWeek = day => new Date(`${day}T12:00:00Z`).getUTCDay();
  const shortDay = day => day && /^\d{4}-\d{2}-\d{2}$/.test(day) ? `${Number(day.slice(5,7))}月${Number(day.slice(8,10))}日` : '日期待确认';
  const fullDay = day => day && /^\d{4}-\d{2}-\d{2}$/.test(day) ? `${day.slice(0,4)}年${shortDay(day)}` : '日期待确认';
  const time = value => {
    if (!value || Number.isNaN(new Date(value).getTime())) return '';
    return new Intl.DateTimeFormat('zh-CN', { timeZone: 'Asia/Shanghai', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date(value));
  };
  const eventStart = event => localDay(event.start);
  const eventEnd = event => localDay(event.end || event.start);
  const validEvent = event => event && typeof event.id === 'string' && typeof event.title === 'string' && event.start && !Number.isNaN(Date.parse(event.start));
  const eventPrice = event => typeof event.priceMin === 'number' && Number.isFinite(event.priceMin) && event.priceMin >= 0 ? event.priceMin : null;
  const expired = event => eventEnd(event) < today();
  const eventInRange = (event, from, to) => eventEnd(event) >= from && eventStart(event) <= to;
  const PURPOSES = {
    concert: {label:'演唱会',tags:['海景','夜景','摄影','文艺','散步'],types:['海滨','公园绿地','街区市井'],maxVisit:2.5},
    marathon: {label:'马拉松',tags:['散步','自然','海景','日落','休息'],types:['海滨','公园绿地','自然风光'],maxVisit:1.5},
    expo: {label:'会展',tags:['人文','历史','建筑','散步','海景'],types:['历史人文','街区市井','海滨'],maxVisit:1.5},
    business: {label:'商务活动',tags:['散步','海景','人文','夜景'],types:['公园绿地','街区市井','海滨'],maxVisit:1.5},
    theatre: {label:'话剧演出',tags:['人文','历史','文艺','建筑','摄影'],types:['艺术展馆','历史人文','街区市井'],maxVisit:2},
    exhibition: {label:'展览',tags:['历史','文化','人文','科技','建筑'],types:['艺术展馆','历史人文'],maxVisit:2.5},
    family: {label:'亲子出行',tags:['亲子','科技','自然','园林','散步'],types:['亲子','自然风光','公园绿地','园林'],maxVisit:3},
    culture: {label:'文化活动',tags:['人文','历史','建筑','民俗','文创'],types:['历史人文','艺术展馆','街区市井'],maxVisit:2.5},
    other: {label:'其他活动',tags:['散步','海景','人文','摄影'],types:['海滨','公园绿地','历史人文'],maxVisit:2}
  };
  const INTERESTS = ['历史','人文','建筑','摄影','自然','海景','夜景','散步','亲子','科技','美食','文艺','文创','园林','购物','日落','华侨文化','民俗','工程','校园','宗教','素食','骑行','市井','文化','民宿','拍照'];
  const PLACE_CLUSTERS = [
    {name:'厦大、南普陀与白城片区', ids:['attr-1','attr-2','attr-10','attr-9','attr-4','attr-15','attr-11']},
    {name:'中山路与八市片区', ids:['attr-5','attr-6']},
    {name:'集美学村与嘉庚公园片区', ids:['attr-22','attr-23']},
    {name:'文化艺术中心片区', ids:['attr-12','attr-13']},
    {name:'忠仑公园与惠和石文化园片区', ids:['attr-19','attr-20']},
    {name:'园博苑片区', ids:['attr-24','attr-25']}
  ];
  const purposeForEvent = event => {
    const title = `${event.title||''} ${event.category||''}`;
    if (/马拉松|跑步|路跑/.test(title)) return 'marathon';
    if (/会展|博览会|展销会|展览会/.test(title)) return 'expo';
    if (event.category==='concert') return 'concert';
    if (event.category==='theatre'||event.category==='comedy') return 'theatre';
    if (event.category==='exhibition') return 'exhibition';
    if (event.category==='family') return 'family';
    if (event.category==='culture') return 'culture';
    if (event.category==='music') return 'concert';
    return 'other';
  };
  const cleanDistrict = value => String(value||'').replace(/(市|区)$/,'').trim();
  const eventDistrict = event => cleanDistrict(event?.district || String(event?.address||'').match(/(思明|湖里|集美|海沧|同安|翔安|鼓浪屿)区?/)?.[1]);
  const attractionTicket = attraction => {
    const textValue=String(attraction?.ticket||'');
    if(/免费/.test(textValue))return 0;
    const match=textValue.match(/(?:¥|￥)?\s*(\d+(?:\.\d+)?)\s*(?:-|—|至|~|～)?\s*(\d+(?:\.\d+)?)?\s*元/);
    return match?Number(match[1]):null;
  };
  const minutesOf = value => {const match=String(value||'').match(/^(\d{1,2}):(\d{2})$/);return match?Number(match[1])*60+Number(match[2]):null;};
  const timeText = value => `${String(Math.floor(value/60)).padStart(2,'0')}:${String(value%60).padStart(2,'0')}`;
  const dateWeekday = day => day?new Date(`${day}T12:00:00+08:00`).getDay():null;
  const placeHours = (attraction, day, startMinute, endMinute, requiredHours=0) => {
    const opening=String(attraction.openingHours||'');
    const weekday=dateWeekday(day);
    if((/周一闭馆|每周一闭馆|周一休馆/.test(opening)&&weekday===1)||(/周二至周日/.test(opening)&&weekday===1))return {closed:true,fit:false,message:'景点表标注周一闭馆'};
    const ranges=[...opening.matchAll(/(\d{1,2}:\d{2})\s*[-—–至~～]\s*(\d{1,2}:\d{2})/g)].map(m=>[minutesOf(m[1]),minutesOf(m[2])]).filter(r=>r[0]!==null&&r[1]!==null);
    if(!ranges.length){const available=(endMinute-startMinute)/60;return {closed:false,fit:available>=requiredHours,available,message:/全天/.test(opening)?'全天开放时间以现场公告为准':'开放时段需再核对'};}
    const available=Math.max(...ranges.map(([open,close])=>Math.max(0,Math.min(endMinute,close)-Math.max(startMinute,open))))/60;
    const fits=available>=requiredHours;
    return {closed:false,fit:fits,available,message:fits?'所填时段内可安排':'所填时段内开放时间不足或不开放'};
  };
  function earliestOpenStart(item,day,cursor,duration,latestEnd){
    const opening=String(item.openingHours||''),weekday=dateWeekday(day);
    if((/周一闭馆|每周一闭馆|周一休馆/.test(opening)&&weekday===1)||(/周二至周日/.test(opening)&&weekday===1))return null;
    const ranges=[...opening.matchAll(/(\d{1,2}:\d{2})\s*[-—–至~～]\s*(\d{1,2}:\d{2})/g)].map(m=>[minutesOf(m[1]),minutesOf(m[2])]).filter(r=>r[0]!==null&&r[1]!==null);
    const lastEntry=String(item.notes||'').match(/(\d{1,2}:\d{2})\s*停止(?:入场|入馆)/);
    const entryLimit=lastEntry?minutesOf(lastEntry[1]):24*60;
    if(!ranges.length)return cursor+duration<=latestEnd&&cursor<entryLimit?{start:cursor,confirmed:/^全天(?:$|（)/.test(opening)}:null;
    for(const [open,close] of ranges){const start=Math.max(cursor,open);if(start<entryLimit&&start+duration<=close&&start+duration<=latestEnd)return {start,confirmed:!(/预约时段|船班|约|参考|左右|为主/.test(opening))&&item.reservation!=='需预约'};}
    return null;
  }
  function scheduleRoute(places,window){
    const reserveMinutes=state.planner.transferMinutes;
    // Reserve the same minimum travel/rest allowance for every displayed option.
    let cursor=window.slot.start+reserveMinutes;const schedule=[];
    const returnReserve=places.some(place=>place.fit.island)?30:0;
    if(returnReserve)cursor+=30;
    for(let index=0;index<places.length;index++){
      const item=places[index];if(index>0)cursor+=state.planner.transferMinutes;
      const duration=Math.round(item.fit.duration*60),opening=earliestOpenStart(item,state.planner.date,cursor,duration,window.slot.end-returnReserve);
      if(!opening)return null;
      const start=opening.start,end=start+duration;schedule.push({start,end,duration,openingConfirmed:opening.confirmed});cursor=end;
    }
    return {schedule,hours:(cursor+returnReserve-window.slot.start)/60,reserveMinutes:reserveMinutes*places.length+returnReserve*2};
  }
  function orderedRoute(places,window){
    const results=[];
    const permute=(remaining,current)=>{
      if(!remaining.length){const plan=scheduleRoute(current,window);if(plan)results.push({places:current,...plan});return;}
      remaining.forEach((item,index)=>permute([...remaining.slice(0,index),...remaining.slice(index+1)],[...current,item]));
    };
    permute(places,[]);
    return results.sort((a,b)=>a.hours-b.hours||a.places.map(item=>item.name).join('').localeCompare(b.places.map(item=>item.name).join(''),'zh-CN'))[0]||null;
  }
  function knapsackRoute(candidates,window){
    const maxStops=state.planner.pace==='easy'?2:3;
    const transfer=state.planner.transferMinutes;
    const capacity=window.hours*60;
    // The current candidate groups are small, so enumerate their 0/1 knapsack combinations exactly.
    // Keeping each combination also lets the next step verify that its stops fit their opening windows.
    let best=null;
    for(const cluster of PLACE_CLUSTERS){
      const items=candidates.filter(item=>cluster.ids.includes(item.id));
      const combinations=[];
      const collect=(start,places,stayMinutes,fare,value,island)=>{
        if(places.length>=2){
          const plannedMinutes=stayMinutes+transfer*places.length+(island?60:0);
          if(plannedMinutes<=capacity&&(state.planner.budget==='any'||fare<=Number(state.planner.budget)))combinations.push({places:[...places],stayMinutes,fare,value,plannedMinutes});
        }
        if(places.length>=maxStops)return;
        for(let index=start;index<items.length;index++){
          const item=items[index],price=item.fit.price;
          if(state.planner.budget!=='any'&&price===null)continue;
          const totalFare=fare+(price??0);
          if(state.planner.budget!=='any'&&totalFare>Number(state.planner.budget))continue;
          collect(index+1,[...places,item],stayMinutes+Math.round(item.fit.duration*60),totalFare,value+item.score,island||item.fit.island);
        }
      };
      collect(0,[],0,0,0,false);
      combinations.sort((a,b)=>b.value-a.value||a.plannedMinutes-b.plannedMinutes||a.fare-b.fare);
      for(const combination of combinations){
        const plan=orderedRoute(combination.places,window);if(!plan)continue;
        const candidate={...plan,value:combination.value,fare:combination.fare,cluster:cluster.name,stops:combination.count??combination.places.length,plannedMinutes:combination.plannedMinutes};
        if(!best||candidate.value>best.value||(candidate.value===best.value&&(candidate.plannedMinutes<best.plannedMinutes||(candidate.plannedMinutes===best.plannedMinutes&&candidate.fare<best.fare))))best=candidate;
        break;
      }
    }
    return best;
  }
  const windowStart = () => (state.meta.windowStart || today()).slice(0,10);
  const windowEnd = () => (state.meta.windowEnd || dayAdd(today(),62)).slice(0,10);
  const dateLabel = event => {
    const start = eventStart(event), end = eventEnd(event);
    if (start === end) return `${shortDay(start)}${time(event.start) && time(event.start) !== '00:00' ? ` · ${time(event.start)}` : ''}`;
    if(start.slice(0,4)!==end.slice(0,4))return `${start.replaceAll('-','.')} — ${end.replaceAll('-','.')}`;
    return `${shortDay(start)} — ${shortDay(end)}`;
  };
  const priceHTML = event => {
    const price = eventPrice(event);
    if (price === null) return '<span class="card-price unknown">票价待确认</span>';
    if (price === 0) return '<span class="card-price free">免费<small>以来源为准</small></span>';
    return `<span class="card-price">¥${esc(Number(price.toFixed(2)))}<small>起 / 人</small></span>`;
  };
  const toast = message => { clearTimeout(toastTimer); $('#toast').textContent = message; $('#toast').classList.add('visible'); toastTimer = setTimeout(() => $('#toast').classList.remove('visible'), 3200); };
  const store = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch { toast('当前浏览器无法保存，关闭页面后记录可能丢失'); return false; } };
  const savePrefs = () => store('radar:preferences:v1', { interests: state.interests, budget: state.budget, persona: state.persona });
  const saveFilters = () => store('radar:filters:v1', { category: state.category, range: state.range, district: state.district, price: state.price, sort: state.sort });
  const allEvents = () => { const byId = new Map(Object.values(favorites).filter(validEvent).map(event => [event.id, event])); state.events.forEach(event => byId.set(event.id,event)); return [...byId.values()]; };
  const findEvent = id => state.events.find(event => event.id === id) || (validEvent(favorites[id]) ? favorites[id] : null);
  const refreshFavoriteSnapshots = () => { let changed = false; state.events.forEach(event => { if (favorites[event.id]) { favorites[event.id] = event; changed = true; } }); if (changed) store('radar:favorites:v1', favorites); };
  const favoriteCount = () => Object.values(favorites).filter(validEvent).length;
  function toggleFavorite(id) {
    const event = findEvent(id); if (!event) return;
    const removing = Boolean(favorites[id]);
    if (removing) delete favorites[id]; else favorites[id] = event;
    store('radar:favorites:v1', favorites);
    $('#favorite-count').textContent = favoriteCount();
    if (state.page === 'favorites') render();
    $$(`[data-save="${CSS.escape(id)}"]`).forEach(button => { button.classList.toggle('saved', !removing); button.classList.add('pop'); button.setAttribute('aria-pressed', String(!removing)); button.setAttribute('aria-label', removing ? '收藏这个活动' : '取消收藏'); setTimeout(() => button.classList.remove('pop'),400); });
    const detailSave = $('#detail-save');
    if (detailSave?.dataset.id === id) { detailSave.innerHTML = `${icon('heart')}${removing ? '收藏活动' : '已收藏'}`; detailSave.setAttribute('aria-pressed',String(!removing)); }
    toast(removing ? '已取消收藏' : '已收藏这场活动');
  }
  function getRange() {
    if (state.day && state.page === 'calendar') return [state.day,state.day];
    const start = today();
    if (state.range === 'week') return [start,dayAdd(start,6)];
    if (state.range === 'month') return [start,dayAdd(start,29)];
    if (state.range === 'weekend') {
      const weekday = dayOfWeek(start);
      const saturday = weekday === 0 ? start : dayAdd(start,6-weekday);
      return [saturday,weekday === 0 ? start : dayAdd(saturday,1)];
    }
    return [windowStart(),windowEnd()];
  }
  function recommendation(event) {
    const reasons = []; let score = 0;
    if (state.interests.includes(event.category)) { score += 60; reasons.push(`符合你的${category(event.category).label}偏好`); }
    const price = eventPrice(event);
    if (state.budget !== 'any') {
      if (price !== null && price <= Number(state.budget)) { score += 25; reasons.push(price === 0 ? '免费活动' : '在你的预算内'); }
      else if (price === null) reasons.push('费用需进一步确认');
      else score -= 40;
    }
    if (eventInRange(event,today(),dayAdd(today(),6))) { score += 8; if (!reasons.length) reasons.push('近期就能安排'); }
    if (price === 0) score += 3;
    if (!reasons.length) reasons.push(state.interests.length ? '符合已选条件' : '按活动时间排序');
    return { score, reason: reasons.slice(0,2).join(' · ') };
  }
  function filteredEvents() {
    const range = getRange();
    let list = state.page === 'favorites' ? allEvents().filter(event => favorites[event.id]) : state.events.filter(event => eventInRange(event,...range));
    if (state.category !== 'all') list = list.filter(event => event.category === state.category);
    if (state.district !== 'all') list = list.filter(event => event.district === state.district || String(event.address || '').includes(state.district));
    if (state.price !== 'all') list = list.filter(event => eventPrice(event) !== null && eventPrice(event) <= Number(state.price));
    if (state.search) { const words = state.search.toLowerCase().split(/\s+/).filter(Boolean); list = list.filter(event => { const text = [event.title,event.venue,event.address,event.district,category(event.category).label,...(Array.isArray(event.tags)?event.tags:[])].join(' ').toLowerCase(); return words.every(word => text.includes(word)); }); }
    if (state.page === 'recommend') {
      if (state.interests.length) list = list.filter(event => state.interests.includes(event.category));
      if (state.budget !== 'any') list = list.filter(event => eventPrice(event) === null || eventPrice(event) <= Number(state.budget));
    }
    return list.sort((a,b) => {
      if (state.page === 'recommend') { const score = recommendation(b).score-recommendation(a).score; if (score) return score; }
      if (state.sort === 'price') { const difference = (eventPrice(a) ?? Infinity)-(eventPrice(b) ?? Infinity); if (Number.isFinite(difference) && difference) return difference; if(eventPrice(a)===null&&eventPrice(b)!==null)return 1;if(eventPrice(b)===null&&eventPrice(a)!==null)return -1; }
      if (state.sort === 'new') { const difference = Date.parse(b.updatedAt || 0)-Date.parse(a.updatedAt || 0); if (Number.isFinite(difference)&&difference) return difference; }
      const midnight=Date.parse(`${today()}T00:00:00+08:00`),aOngoing=Date.parse(a.start)<midnight,bOngoing=Date.parse(b.start)<midnight;
      if(aOngoing!==bOngoing)return aOngoing?1:-1;
      return (aOngoing?Date.parse(a.end||a.start)-Date.parse(b.end||b.start):Date.parse(a.start)-Date.parse(b.start)) || a.title.localeCompare(b.title,'zh-CN');
    });
  }
  function cardHTML(event,index) {
    const cat = category(event.category), price = eventPrice(event), start = eventStart(event), end = eventEnd(event);
    const tags = [...new Set([event.district,price===0?'免费体验':null,start<today()&&end>=today()&&event.category==='exhibition'?'展期进行中':null,...(Array.isArray(event.tags)?event.tags:[])].filter(Boolean))].slice(0,2);
    return `<article class="event-card category-${esc(cat.id)}" style="animation-delay:${Math.min(index,8)*35}ms"><button class="card-main" data-open="${esc(event.id)}" aria-label="查看活动：${esc(event.title)}"><div class="event-poster"><span class="poster-label">${cat.english}</span><div class="poster-word">${cat.word.replace('\n','<br>')}</div><svg class="icon poster-icon" aria-hidden="true"><use href="#i-${cat.icon}"/></svg><span class="poster-tiny-star" aria-hidden="true">✦</span><span class="poster-category">${cat.label}</span><span class="poster-source">${esc(event.sourceName || '公开活动信息')}</span></div><div class="card-body"><h3>${esc(event.title)}</h3><div class="card-meta">${icon('calendar')}<span>${esc(dateLabel(event))}</span></div><div class="card-meta">${icon('pin')}<span>${esc(event.venue || event.address || '地点待确认')}</span></div><div class="card-tags">${tags.map(tag=>`<span class="card-tag">${esc(tag)}</span>`).join('')}${expired(event)?'<span class="card-expired">已结束</span>':''}</div><div class="card-footer">${priceHTML(event)}<span class="card-arrow">${icon('arrow')}</span></div>${state.page==='recommend'?`<div class="card-reason">${icon('spark')}<span>${esc(recommendation(event).reason)}</span></div>`:''}</div></button><button class="card-save ${favorites[event.id]?'saved':''}" data-save="${esc(event.id)}" aria-label="${favorites[event.id]?'取消收藏':'收藏这个活动'}" aria-pressed="${Boolean(favorites[event.id])}">${icon('heart')}</button></article>`;
  }
  function renderOverview() {
    const panel = $('#overview-panel');
    if (!panel) return;
    panel.hidden = state.page !== 'discover';
    if (state.page !== 'discover') return;
    if (state.loading || !state.events.length) {
      panel.classList.add('overview-pending');
      if (state.loading) $('#overview-stats').innerHTML = '';
      return;
    }
    panel.classList.remove('overview-pending');
    const from = windowStart(), to = windowEnd(), todayDay = today();
    const active = state.events.filter(event => eventInRange(event, from, to));
    const weekCount = active.filter(event => eventInRange(event, todayDay, dayAdd(todayDay, 6))).length;
    const freeCount = active.filter(event => eventPrice(event) === 0).length;
    const typeRows = CATEGORIES.filter(cat => cat.id !== 'all')
      .map(cat => ({ ...cat, n: active.filter(event => event.category === cat.id).length }))
      .filter(row => row.n > 0)
      .sort((a, b) => b.n - a.n);
    const typeMax = Math.max(1, ...typeRows.map(row => row.n));
    $('#overview-stats').innerHTML = [
      { n: active.length, t: '项活动', s: '当前收录' },
      { n: typeRows.length, t: '类活动', s: '类型覆盖' },
      { n: freeCount, t: '场免费', s: '无需门票' },
      { n: weekCount, t: '场活动', s: '未来 7 天' }
    ].map(item => `<div class="overview-stat"><strong>${item.n}</strong><span>${item.t}</span><small>${item.s}</small></div>`).join('');
    $('#overview-types').innerHTML = typeRows.length ? typeRows.map(row =>
      `<button class="overview-type" data-overview-cat="${row.id}" title="筛选${esc(row.label)}"><span class="overview-type-name">${icon(row.icon)}${esc(row.label)}</span><span class="overview-type-track"><i style="width:${Math.round(row.n / typeMax * 100)}%"></i></span><b>${row.n}</b></button>`
    ).join('') : '<p class="overview-heat-note">暂时没有可统计的活动类型。</p>';
    const heatCounts = Array.from({ length: 30 }, (_, index) => {
      const day = dayAdd(todayDay, index);
      const outside = day > to;
      return { day, outside, n: outside ? 0 : active.filter(event => eventInRange(event, day, day)).length };
    });
    const peak = Math.max(1, ...heatCounts.map(item => item.n));
    const heat = heatCounts.map(item => {
      const ratio = item.n / peak;
      return { ...item, lvl: item.n === 0 ? 0 : ratio <= 0.35 ? 1 : ratio <= 0.55 ? 2 : ratio <= 0.78 ? 3 : 4 };
    });
    $('#overview-heat').innerHTML = heat.map(item =>
      `<button class="heat-cell heat-${item.lvl}${item.day === todayDay ? ' is-today' : ''}" data-overview-day="${item.day}"${item.outside ? ' disabled' : ''} title="${fullDay(item.day)}：${item.outside ? '超出当前窗口' : item.n + ' 项活动'}" aria-label="${fullDay(item.day)}，${item.outside ? '超出当前窗口' : item.n + ' 项活动'}"></button>`
    ).join('');
    const busiest = heat.filter(item => !item.outside && item.n > 0).sort((a, b) => b.n - a.n)[0];
    const topType = typeRows[0];
    let insight = '';
    if (topType) insight += `目前收录的活动里，<b>${esc(topType.label)}</b>最多，共 <b>${topType.n}</b> 项`;
    if (busiest) insight += `${insight ? '；' : ''}近 30 天里 <b>${shortDay(busiest.day)}</b>最热闹，当天有 <b>${busiest.n}</b> 项活动`;
    $('#overview-insight').innerHTML = insight ? insight + '。' : '数据还在整理中，稍后再来看看。';
  }
  function renderCategories() {
    const list = state.page==='favorites' ? allEvents().filter(event=>favorites[event.id]) : state.events;
    $('#category-tabs').innerHTML = CATEGORIES.map(cat => `<button class="category-tab ${cat.id===state.category?'selected':''}" data-category="${cat.id}" aria-pressed="${cat.id===state.category}">${icon(cat.icon)}<span>${cat.label}</span><span class="category-count">${cat.id==='all'?list.length:list.filter(event=>event.category===cat.id).length}</span></button>`).join('');
  }
  function renderCalendar() {
    if (state.page!=='calendar') return;
    if (!state.month) state.month=today().slice(0,7);
    const [year,month] = state.month.split('-').map(Number), first = `${state.month}-01`;
    const offset=(dayOfWeek(first)+6)%7;
    const count = new Date(Date.UTC(year,month,0)).getUTCDate();
    const gridStart=dayAdd(first,-offset), cellCount=Math.ceil((offset+count)/7)*7;
    $('#calendar-title').textContent=`${year}年 ${month}月`;
    const events=state.events.filter(event=>(state.category==='all'||event.category===state.category)&&(state.district==='all'||event.district===state.district)&&(state.price==='all'||(eventPrice(event)!==null&&eventPrice(event)<=Number(state.price)))&&(!state.search||[event.title,event.venue,event.address].join(' ').toLowerCase().includes(state.search.toLowerCase())));
    $('#calendar-grid').innerHTML=Array.from({length:cellCount},(_,index)=>{const day=dayAdd(gridStart,index),outside=day.slice(0,7)!==state.month,disabled=day<windowStart()||day>windowEnd(),count=events.filter(event=>eventInRange(event,day,day)).length;return `<button class="calendar-day ${outside?'outside':''} ${day===today()?'is-today':''} ${count?'has-events':''} ${state.day===day?'selected':''}" data-day="${day}" ${disabled?'disabled':''} aria-label="${fullDay(day)}，${count}项相关活动" aria-pressed="${state.day===day}"><span>${Number(day.slice(8,10))}</span><small>${count?`${count} 项活动`:'·'}</small></button>`;}).join('');
    $('#clear-calendar-date').hidden=!state.day;
    $('#calendar-prev').disabled=state.month<=windowStart().slice(0,7);
    $('#calendar-next').disabled=state.month>=windowEnd().slice(0,7);
  }
  function applyPersona(id) {
    const p = PERSONAS.find(item => item.id === id); if (!p) return;
    state.persona = (state.persona === id) ? '' : id;
    if (state.persona) { state.interests = [...p.interests]; state.budget = p.budget; }
    else { state.interests = []; state.budget = 'any'; }
    state.limit = 12; savePrefs();
    if (state.page !== 'recommend') setPage('recommend');
    else render();
    toast(state.persona ? `已切换为「${p.name}」，推荐已更新` : '已取消画像');
  }
  function renderPreferences() {
    $('#persona-options').innerHTML=PERSONAS.map(p=>`<button class="persona-card ${state.persona===p.id?'selected':''}" data-persona="${p.id}" aria-pressed="${state.persona===p.id}"><span class="persona-emoji">${p.emoji}</span><span class="persona-name">${p.name}</span><span class="persona-desc">${p.desc}</span></button>`).join('');
    $('#interest-options').innerHTML=CATEGORIES.filter(cat=>cat.id!=='all').map(cat=>`<button class="interest-option ${state.interests.includes(cat.id)?'selected':''}" data-interest="${cat.id}" aria-pressed="${state.interests.includes(cat.id)}">${icon(cat.icon)}${cat.label}</button>`).join('');
    $('#recommend-budget').value=state.budget;
  }
  function renderPlannerOptions() {
    const select=$('#planner-event-select');
    const future=state.events.filter(event=>!expired(event)).sort((a,b)=>Date.parse(a.start)-Date.parse(b.start));
    const key=JSON.stringify(future.map(event=>[event.id,event.title,event.start,event.end,event.venue]));
    if(key===plannerEventsKey)return;
    plannerEventsKey=key;const selected=select.value;
    select.innerHTML='<option value="">手动填写，或从活动列表选择</option>'+future.map(event=>`<option value="${esc(event.id)}">${esc(dateLabel(event))} · ${esc(event.title)}${event.venue?` · ${esc(event.venue)}`:''}</option>`).join('');
    if(future.some(event=>event.id===selected))select.value=selected;
  }
  function renderPlannerInterests() {
    $('#planner-interests').innerHTML=INTERESTS.map(name=>`<button type="button" class="planner-interest ${state.planner.interests.includes(name)?'selected':''}" data-planner-interest="${esc(name)}" aria-pressed="${state.planner.interests.includes(name)}">${esc(name)}</button>`).join('');
  }
  function renderAttractionLibrary() {
    const query=state.attractionSearch.toLowerCase();
    const filtered=state.attractions.filter(item=>{
      if(state.attractionArea!=='all'&&cleanDistrict(item.district)!==state.attractionArea)return false;
      if(state.attractionInterest!=='all'&&!(item.interests||[]).includes(state.attractionInterest))return false;
      if(query&&!Object.values(item).flatMap(value=>Array.isArray(value)?value:[value]).join(' ').toLowerCase().includes(query))return false;
      return true;
    });
    $('#attraction-count').textContent=`${filtered.length} 个景点`;
    $('#attraction-grid').innerHTML=filtered.slice(0,state.attractionLimit).map(item=>{
      const price=attractionTicket(item),tags=(item.interests||[]).slice(0,4);
      return `<button class="attraction-card" data-attraction="${esc(item.id)}" aria-label="查看景点：${esc(item.name)}"><span class="attraction-card-top"><span class="attraction-region">${esc(cleanDistrict(item.district))}</span><span class="attraction-number">${esc(item.id.replace('attr-','').padStart(2,'0'))}</span></span><strong class="attraction-name">${esc(item.name)}</strong><span class="attraction-category">${esc(item.category||'景点')}</span><span class="attraction-meta"><span>游览约 ${esc(item.visitHours??'—')} 小时</span><span>${price===0?'免费':price===null?'门票待确认':`约 ¥${esc(price)}`}</span></span><span class="attraction-tags">${tags.map(tag=>`<span>${esc(tag)}</span>`).join('')}</span><span class="attraction-open">${icon('calendar')}<span>${esc(item.openingHours||'开放时间待确认')}</span></span><span class="attraction-card-more"><span>预约和备注</span><span>查看详情 →</span></span></button>`;
    }).join('');
    $('#attraction-more').hidden=filtered.length<=state.attractionLimit;
    if(!state.attractions.length)$('#attraction-grid').innerHTML=`<div class="attraction-empty">${state.attractionError?`景点资料暂时没载入。${esc(state.attractionError)}`:'景点资料正在载入。'}</div>`;
    const facts=document.querySelectorAll('.side-note-facts span');
    if(facts[0])facts[0].textContent=state.attractions.length+' 个景点';
    if(facts[1])facts[1].textContent=new Set(state.attractions.map(a=>cleanDistrict(a.district))).size+' 个区域';
  }
  function attractionDetail(id) {
    const item=state.attractions.find(place=>place.id===id);if(!item)return;
    const fields=[['所在区域',cleanDistrict(item.district)||'未说明'],['景点类型',item.category||'未说明'],['建议游玩时长',item.visitHours==null?'未说明':`${item.visitHours} 小时（表格参考值）`],['开放时间',item.openingHours||'未说明'],['门票',item.ticket||'未说明'],['适合兴趣',(item.interests||[]).join('、')||'未说明'],['是否需要预约',item.reservation||'未说明'],['预约 / 购票渠道',item.booking||'未说明'],['核对状态',item.verification||'未说明'],['备注',item.notes||'未说明']];
    openDialog(`<div class="attraction-dialog"><button class="dialog-close" data-close aria-label="关闭景点详情">${icon('close')}</button><div class="section-kicker">景点资料 · ${esc(item.id.replace('attr-','').padStart(2,'0'))}</div><h2>${esc(item.name)}</h2><p class="attraction-dialog-sub">${esc(cleanDistrict(item.district))} · ${esc(item.category||'景点')}</p><div class="attraction-facts">${fields.map(([label,value])=>`<div class="attraction-fact"><span>${esc(label)}</span><strong>${esc(value)}</strong></div>`).join('')}</div><p class="attraction-source-note">资料整理于 ${esc(state.attractionSource?.asOf||'未注明')}。开放时间、门票和预约要求请以景点官方消息为准。${item.name.includes('鼓浪屿')?'鼓浪屿往返船票不包含岛上所有景点，出行前请确认船班和其他门票。':''}</p></div>`);
  }
  function initializePlanner() {
    const dateField=$('#planner-date');
    dateField.value=today();
    state.planner.date=dateField.value;
    const maxDate=dayAdd(today(),62);dateField.min=today();dateField.max=maxDate;
    $('#planner-purpose').value=state.planner.purpose;
    $('#planner-free-start').value=state.planner.freeStart;
    $('#planner-free-end').value=state.planner.freeEnd;
    $('#planner-budget').value=state.planner.budget;
    $('#planner-pace').value=state.planner.pace;
    $('#planner-transfer').value=String(state.planner.transferMinutes);
    renderPlannerInterests();
    renderPlannerOptions();
    $('#attraction-interest-filter').innerHTML='<option value="all">全部兴趣</option>'+INTERESTS.map(name=>`<option value="${esc(name)}">${esc(name)}</option>`).join('');
  }
  function selectedPlannerEvent() {const id=$('#planner-event-select').value;return state.events.find(event=>event.id===id)||null;}
  function selectPlannerEvent(event) {
    if(!event)return;
    const date=Math.max(Date.parse(`${today()}T00:00:00+08:00`),Date.parse(event.start));
    $('#planner-title').value=event.title||'';
    $('#planner-date').value=localDay(date);
    $('#planner-purpose').value=purposeForEvent(event);
    $('#planner-start-time').value=time(event.start)==='00:00'?'':time(event.start);
    $('#planner-end-time').value=time(event.end)==='00:00'||eventEnd(event)!==eventStart(event)?'':time(event.end);
    $('#planner-venue').value=event.venue||event.address||'';
    const area=eventDistrict(event);$('#planner-area').value=['思明','湖里','集美','海沧','鼓浪屿','同安','翔安'].includes(area)?area:'';
    syncPlannerForm();
    toast('已带入活动信息；日期和时间可以修改');
  }
  function syncPlannerForm() {
    state.planner={purpose:$('#planner-purpose').value,title:$('#planner-title').value.trim(),date:$('#planner-date').value,area:$('#planner-area').value,venue:$('#planner-venue').value.trim(),startTime:$('#planner-start-time').value,endTime:$('#planner-end-time').value,freeStart:$('#planner-free-start').value,freeEnd:$('#planner-free-end').value,budget:$('#planner-budget').value,pace:$('#planner-pace').value,transferMinutes:Number($('#planner-transfer').value)||45,interests:state.planner.interests};
  }
  function plannerWindow() {
    const p=state.planner,freeStart=minutesOf(p.freeStart),freeEnd=minutesOf(p.freeEnd);
    if(freeStart===null||freeEnd===null||freeEnd<=freeStart)return {error:'结束时间要晚于开始时间。'};
    let slots=[{start:freeStart,end:freeEnd,label:'你填写的空档'}];
    const eventStart=minutesOf(p.startTime),eventEnd=minutesOf(p.endTime);
    if(eventStart===null&&eventEnd!==null)return {error:'请补上活动开始时间，才能避开活动时段。'};
    if(eventStart!==null&&eventEnd!==null&&eventEnd<=eventStart)return {error:'活动结束时间要晚于开始时间。'};
    if(eventStart!==null){
      if(eventEnd===null&&eventStart<freeStart)return {error:'活动开始时间早于你的游览空档，但还没有填写活动结束时间。补上结束时间后，才能安排散场后的景点。'};
      const beforeEnd=eventStart-60,afterStart=eventEnd===null?null:eventEnd+60;
      const before=freeStart<beforeEnd?{start:freeStart,end:Math.min(freeEnd,beforeEnd),label:'活动前 · 预留 1 小时到场'}:null;
      const after=afterStart!==null&&freeEnd>afterStart?{start:Math.max(freeStart,afterStart),end:freeEnd,label:'活动后 · 预留 1 小时散场'}:null;
      const startBufferOverlap=eventStart-60<freeEnd&&eventStart+60>freeStart;
      const endBufferOverlap=eventEnd!==null&&eventEnd+60>freeStart&&eventEnd-60<freeEnd;
      const eventOverlaps=eventEnd!==null&&freeStart<eventEnd&&freeEnd>eventStart;
      const pointOverlaps=eventEnd===null&&eventStart>=freeStart&&eventStart<freeEnd;
      if(startBufferOverlap||endBufferOverlap||eventOverlaps||pointOverlaps)slots=[before,after].filter(slot=>slot&&slot.end>slot.start);
      if(!slots.length)return {error:'这段空档和活动时间太接近。请把游览时间提前，或填写活动结束时间后再试。'};
    }
    const slot=slots.sort((a,b)=>(b.end-b.start)-(a.end-a.start))[0];
    if(slot.end-slot.start<30)return {error:'这段空档不到半小时，建议把时间留给活动和交通。'};
    return {slot,hours:(slot.end-slot.start)/60,alternates:slots.length>1};
  }

  // 宽松排程：不卡开放时间，保证一定能给出一条带时间轴的路线
  function looseSchedule(places,window){
    const reserve=Math.min(state.planner.transferMinutes,15);
    let cursor=window.slot.start+reserve;const schedule=[];
    for(const place of places){
      const dur=Math.max(30,Math.round((Number(place.visitHours)||1)*60));
      const start=cursor,end=start+dur;
      schedule.push({start,end,duration:dur,openingConfirmed:false});
      cursor=end+reserve;
    }
    return {schedule,hours:(cursor-reserve-window.slot.start)/60,reserveMinutes:reserve*places.length,estimated:true};
  }
  // 第二级降级：忽略闭馆/开放时间/预算，只要求时长能塞进空档
  function rankAttractionsLoose(window) {
    const p=state.planner,profile=PURPOSES[p.purpose]||PURPOSES.other;
    return state.attractions.map(item=>{
      const duration=Number(item.visitHours);
      if(!Number.isFinite(duration)||duration<=0)return null;
      const need=duration+0.25;
      if(need>window.hours+0.01)return null;
      const price=attractionTicket(item),tags=item.interests||[],type=String(item.category||'');
      const purposeMatches=profile.tags.filter(tag=>tags.includes(tag)).length;
      const typeMatches=profile.types.some(tag=>type.includes(tag));
      const personalMatches=p.interests.filter(tag=>tags.includes(tag)).length;
      const areaScore=p.area?(cleanDistrict(item.district)===p.area?3:0):0;
      const score=Math.min(4,purposeMatches+(typeMatches?1:0))+Math.min(4,personalMatches*2)+areaScore+(price===0?2:0)+(window.hours>=duration*2?1:0);
      const reasons=[];
      if(personalMatches)reasons.push('符合你选的'+p.interests.filter(tag=>tags.includes(tag)).slice(0,2).join('、'));
      if(purposeMatches>=2)reasons.push('适合'+profile.label);
      if(areaScore)reasons.push('同在'+p.area+'区域');
      reasons.push('建议游玩约 '+duration+' 小时');
      if(price===0)reasons.push('免门票');
      return {...item,score,fit:{fit:true,opening:'开放时间需核对',duration,required:need,price,island:item.name.includes('鼓浪屿')},reasons};
    }).filter(Boolean).sort((a,b)=>b.score-a.score||a.fit.duration-b.fit.duration||a.name.localeCompare(b.name,'zh-CN'));
  }
  // 第三级兜底：不设时长门槛，推荐最短、最贴合兴趣的经典去处
  function rankAttractionsFallback(window){
    const p=state.planner;
    return state.attractions.slice().sort((a,b)=>{
      const pa=INTERESTS.filter(tag=>(a.interests||[]).includes(tag)&&p.interests.includes(tag)).length;
      const pb=INTERESTS.filter(tag=>(b.interests||[]).includes(tag)&&p.interests.includes(tag)).length;
      return pb-pa||Number(a.visitHours||9)-Number(b.visitHours||9);
    }).slice(0,6).map(item=>{
      const duration=Number(item.visitHours)||1,price=attractionTicket(item);
      return {...item,score:0,fit:{fit:true,opening:'开放时间需核对',duration,required:duration,price,island:item.name.includes('鼓浪屿')},reasons:['厦门经典去处','建议游玩约 '+duration+' 小时'].concat(price===0?['免门票']:[])};
    });
  }
  function fitAttraction(item,window) {
    const duration=Number(item.visitHours);if(!Number.isFinite(duration)||duration<=0)return {fit:false,reason:'表格没有建议游玩时长'};
    const hours=placeHours(item,state.planner.date,window.slot.start,window.slot.end,duration);
    if(hours.closed)return {fit:false,reason:hours.message};
    const island=item.name.includes('鼓浪屿'),extra=state.planner.transferMinutes/60+(island?1:0),required=duration+extra;
    if(!hours.fit)return {fit:false,reason:hours.message};
    if(window.hours<required)return {fit:false,reason:`建议至少留 ${required.toFixed(1)} 小时，含预留时间`};
    if(!earliestOpenStart(item,state.planner.date,window.slot.start+state.planner.transferMinutes+(island?30:0),Math.round(duration*60),window.slot.end-(island?30:0)))return {fit:false,reason:'预留交通后，无法放进景点开放时段'};
    const price=attractionTicket(item),budget=state.planner.budget==='any'?null:Number(state.planner.budget);
    if(budget!==null&&(price===null||price>budget))return {fit:false,reason:price===null?'票价未能从表格确认':`门票参考价约 ¥${price}，高于预算`};
    return {fit:true,opening:hours.message,duration,required,price,island};
  }
  function rankAttractions(window) {
    const p=state.planner,profile=PURPOSES[p.purpose]||PURPOSES.other;
    return state.attractions.map(item=>{
      const fit=fitAttraction(item,window);if(!fit.fit)return null;
      const tags=item.interests||[],type=String(item.category||'');
      const purposeMatches=profile.tags.filter(tag=>tags.includes(tag)).length;
      const typeMatches=profile.types.some(tag=>type.includes(tag));
      const purposeScore=Math.min(4,purposeMatches+(typeMatches&&purposeMatches<4?1:0));
      const personalMatches=p.interests.filter(tag=>tags.includes(tag)).length;
      const interestScore=Math.min(4,personalMatches*2);
      const areaScore=p.area?(cleanDistrict(item.district)===p.area?3:-1):0;
      const timeScore=/所填时段内可安排/.test(fit.opening)?4:/全天/.test(fit.opening)?3:2;
      const paceLimit=p.pace==='easy'?Math.min(profile.maxVisit,1.5):profile.maxVisit+0.5;
      const easyFit=fit.duration<=paceLimit?3:fit.duration<=paceLimit+0.5?2:1;
      const budgetScore=fit.price===0?2:p.budget==='any'?1:2;
      const score=purposeScore+interestScore+areaScore+timeScore+easyFit+budgetScore;
      const reasons=[];
      if(purposeScore>=2)reasons.push(`适合${profile.label}的空档`);
      if(p.pace==='easy'&&fit.duration<=1.5)reasons.push('游览时间较短，适合轻松走走');
      if(personalMatches)reasons.push(`符合你选的${p.interests.filter(tag=>tags.includes(tag)).slice(0,2).join('、')}`);
      if(areaScore>0)reasons.push(`同在${p.area}区域`);
      reasons.push(`建议游玩约 ${fit.duration} 小时`);
      if(fit.price===0)reasons.push(/部分项目收费|内有收费/.test(String(item.ticket))?'免门票，部分项目另收费':'免门票');
      if(item.reservation==='需预约')reasons.push('需要提前预约');
      if(fit.island)reasons.push('另留船程和候船时间');
      return {...item,score,fit,reasons};
    }).filter(Boolean).sort((a,b)=>b.score-a.score||a.fit.required-b.fit.required||a.name.localeCompare(b.name,'zh-CN'));
  }
  function buildPlannerResult() {
    syncPlannerForm();const p=state.planner;
    if(!p.date)return {error:'先选活动日期。'};
    if(!p.title&&!p.purpose)return {error:'先填写你要参加的活动。'};
    const notes=[];
    let win=plannerWindow();
    if(win.error){
      // 空档和活动挨太近或太短：不直接报错，改用整段空档排
      let fs=minutesOf(p.freeStart),fe=minutesOf(p.freeEnd);
      if(fs===null||fe===null||fe<=fs){fs=9*60;fe=16*60;notes.push('没读到有效的游览时间，这里先按 09:00–16:00 给你排，具体时间自己再调一下。');}
      else notes.push('你留的空档跟活动挨得比较近，这里先按整段空档给你排，具体到场时间自己再调一下。');
      win={slot:{start:fs,end:fe,label:'整段空档（已按可用时间调整）'},hours:(fe-fs)/60,alternates:false};
    }
    let candidates=rankAttractions(win);
    // 降级1：交通预留缩到15分钟
    if(!candidates.length&&p.transferMinutes>15){
      p.transferMinutes=15;
      candidates=rankAttractions(win);
      if(candidates.length)notes.push('原来的交通预留偏多，已经临时缩到 15 分钟才排出景点；实际路程请按地图留足时间。');
    }
    // 降级2：放宽开放时间和门票限制
    if(!candidates.length){
      candidates=rankAttractionsLoose(win);
      if(candidates.length)notes.push('按你填的条件没找到完全合适的，已经放宽开放时间和门票限制，先给你排几处能放进去的；出发前请再核对。');
    }
    // 降级3：兜底推荐经典去处
    if(!candidates.length){
      candidates=rankAttractionsFallback(win);
      if(candidates.length)notes.push('空档太短，连最短的景点也放不进去，这里给你推荐几处厦门经典去处作参考，具体时间自己安排。');
    }
    if(!candidates.length)return {error:'景点资料还没载入，请刷新页面再试。'};
    const routes=[];
    const single=candidates.map(place=>({place,plan:scheduleRoute([place],win)})).find(item=>item.plan);
    if(single)routes.push({label:'只逛一处，轻松一些',description:`挑一处符合你兴趣的景点，开始游览前留 ${p.transferMinutes} 分钟用于交通和休息。`,places:[single.place],...single.plan});
    const combo=knapsackRoute(candidates,win);
    if(combo&&(p.pace==='normal'||win.hours>=5.5))routes.push({label:`${combo.cluster} · ${combo.places.length} 个景点`,description:`在同一片区挑选 ${combo.places.length} 处景点，安排先后顺序。开始游览前、每两处景点之间各留 ${p.transferMinutes} 分钟，实际路程请查地图。`,places:combo.places,schedule:combo.schedule,hours:combo.hours,reserveMinutes:combo.reserveMinutes,algorithm:{method:'0/1 背包 + 同片区顺序比较',value:combo.value,budget:combo.fare,capacity:win.hours}});
    if(!routes.length){
      const picks=candidates.slice(0,2),loose=looseSchedule(picks,win);
      if(loose)routes.push({label:'参考路线',description:'按你选的兴趣排的参考安排，开放时间和实际路程出发前再核对。',places:picks,...loose});
    }
    return {window:win,routes,candidates:candidates.slice(0,6),activity:p,source:state.attractionSource,notes,relaxed:notes.length>0};
  }
  function attractionLine(item,schedule,order) {
    const itemPrice=attractionTicket(item),price=itemPrice===null?'门票待确认':itemPrice===0?item.ticket:`门票约 ¥${itemPrice}${item.ticket.includes('-')||item.ticket.includes('～')?'起':''}`;
    const startText=timeText(schedule.start),endText=timeText(schedule.end);
    return `<li class="route-stop"><div class="route-stop-time"><strong>${esc(startText)}</strong><span>${esc(endText)}</span></div><div class="route-stop-rail" aria-hidden="true"><span class="route-stop-dot">${order+1}</span></div><button class="route-place" data-attraction="${esc(item.id)}"><span class="route-place-copy"><strong>${esc(item.name)}</strong><small>${esc(cleanDistrict(item.district))} · ${esc(item.category)} · 游览约 ${esc(item.visitHours)} 小时${schedule.openingConfirmed?'':' · 开放时间及预约需核对'}</small><small>开放：${esc(item.openingHours)}</small></span><span class="route-place-price">${esc(price)}<small>${esc(item.reservation||'预约情况待确认')}</small></span></button></li>`;
  }
  function renderPlannerResults() {
    const section=$('#planner-results');
    if(!state.plannerResult){section.hidden=true;section.innerHTML='';return;}
    section.hidden=false;const result=state.plannerResult;
    if(result.error){section.innerHTML=`<div class="planner-error">${icon('info')}<span>${esc(result.error)}</span></div>`;return;}
    if(!result.candidates.length){section.innerHTML=`<div class="planner-result-heading"><div class="section-kicker">行程建议</div><h2>暂时没有符合条件的景点</h2><p>可以调整可游览时间、门票预算或兴趣标签，再试一次。</p></div><div class="planner-method-note">${esc(state.attractionSource?.note||'景点信息为参考值，出发前请查看官方消息。')}</div>`;return;}
    const {activity,window}=result;
    const notesHTML=(result.notes&&result.notes.length)?`<div style="margin:14px 0;padding:12px 16px;border-radius:12px;background:rgba(255,214,140,.30);border:1px solid rgba(180,120,40,.35);color:#6b5216;font-size:13px;line-height:1.7">${result.notes.map(n=>`<p style="margin:2px 0">${icon('info')} ${esc(n)}</p>`).join('')}</div>`:'';
    const eventTime=activity.startTime?`${activity.startTime}${activity.endTime?` — ${activity.endTime}`:''}`:'活动具体时间未填写';
    const routeCards=result.routes.map((route,index)=>{
      const prices=route.places.map(attractionTicket),known=prices.every(price=>price!==null);
      const totalFare=known?prices.reduce((sum,price)=>sum+price,0):null;
      const fare=totalFare===0?'基础门票免费':totalFare===null?'部分门票待确认':`基础门票约 ¥${totalFare} 起`;
      return `<article class="route-option"><div class="route-option-heading"><div><span class="route-option-label">路线 ${index+1}</span><h3>${esc(route.label)}</h3><p>${esc(route.description)}</p></div><span class="route-clock">约 ${esc(route.hours.toFixed(1))} 小时</span></div><div class="route-summary"><span>${esc(fare)}</span><span>交通与休息预留 ${esc(route.reserveMinutes)} 分钟</span></div><div class="route-places"><ol class="route-timeline">${route.places.map((place,placeIndex)=>attractionLine(place,route.schedule[placeIndex],placeIndex)).join('')}</ol></div><div class="route-reasons">${[...new Set(route.places.flatMap(place=>place.reasons).slice(0,5))].map(reason=>`<span>${esc(reason)}</span>`).join('')}</div><div class="route-actions"><button class="secondary-button route-download" data-download-route="${index}">${icon('calendar')}保存这份行程</button><button class="secondary-button route-copy" data-copy-route="${index}">复制行程文字</button></div></article>`;
    }).join('');
    const candidateCards=result.candidates.map(item=>`<article class="suggestion-card"><div class="suggestion-card-head"><span>${esc(cleanDistrict(item.district))}</span><span>游览约 ${esc(item.visitHours)} 小时</span></div><h3>${esc(item.name)}</h3><p>${esc(item.category)} · ${esc(item.ticket)}</p><div class="suggestion-reasons">${item.reasons.slice(0,3).map(reason=>`<span>${esc(reason)}</span>`).join('')}</div><button class="text-button" data-attraction="${esc(item.id)}">开放时间和预约情况</button></article>`).join('');
    section.innerHTML=`<div class="planner-result-heading"><div class="section-kicker">行程建议</div><h2>按你填的时间，推荐这几处</h2><p><strong>${esc(activity.title||PURPOSES[activity.purpose]?.label||'活动')}</strong> · ${esc(fullDay(activity.date))} · ${esc(eventTime)}${activity.venue?` · ${esc(activity.venue)}`:''}</p><div class="available-slot">${esc(window.slot.label)} · ${esc(timeText(window.slot.start))}–${esc(timeText(window.slot.end))} · 共约 ${esc(window.hours.toFixed(1))} 小时${window.alternates?' · 按较长的一段空档安排':''}</div>${notesHTML}</div><div class="route-options">${routeCards}</div><div class="planner-result-heading suggestions-heading"><div class="section-kicker">可选景点</div><h2>想换个地方？看看其他备选</h2><p>可以用这些景点替换上面的安排；每处都按你填写的条件筛选。</p></div><div class="suggestion-grid">${candidateCards}</div><details class="planner-method"><summary>这条路线怎么选出来的？</summary><div><p>先排除明确闭馆、时间不够或超过预算的景点，再按来厦目的和兴趣匹配。背包模型会在你留出的时间与门票预算内，选出更符合偏好的景点组合。门票只按表列基础参考价计算，不含餐饮、交通和另收费项目。</p><p>多景点方案目前只从网站预先整理的六个片区中选择。程序会尝试不同的游览顺序，并参考旅行商问题处理多地点先后顺序；开始游览前和景点间各留出你设置的交通、休息时间。同区景点优先，但不代表离场馆近；实际交通用时需要查地图。</p><p>景点表没有坐标和实时交通数据，所以不能算最短路线，也不代表实际导航。部分开放时间只有大致说明，出发前请查地图和景点官方信息。</p></div></details><div class="planner-method-note">${esc(result.source?.note||'景点资料为参考值，出发前请查看官方消息。')}${activity.purpose==='marathon'?' 目前没有马拉松赛道和终点位置，不能判断景点是否在赛道附近。':''}${result.candidates.some(item=>item.fit.island)?' 去鼓浪屿还要留出往返码头和候船时间，船票不包括岛上所有景点门票。':''}</div>`;
  }
  function renderPlanner() {
    renderPlannerOptions();renderPlannerInterests();renderPlannerResults();renderAttractionLibrary();
  }
  function routeText(result,route,index) {
    const {activity,window}=result;
    const prices=route.places.map(attractionTicket);
    const lines=['厦门活动雷达 · 我的行程',`${fullDay(activity.date)}｜路线 ${index+1}｜${route.label}`,'',
      `参加活动：${activity.title||PURPOSES[activity.purpose]?.label||'未填写'}`,
      `活动时间：${activity.startTime||'待确认'}${activity.endTime?`–${activity.endTime}`:''}`,
      `活动地点：${activity.venue||activity.area||'待确认'}`,
      `游览空档：${timeText(window.slot.start)}–${timeText(window.slot.end)}`,
      `预计用时：约 ${route.hours.toFixed(1)} 小时（含交通、休息预留和开门等待）`,'',
      ...route.places.flatMap((place,i)=>{const slot=route.schedule[i];return [
        `${i+1}. ${timeText(slot.start)}–${timeText(slot.end)} ${place.name}${slot.openingConfirmed?'':'（开放时间或预约时段需核对）'}`,
        `   门票：${place.ticket}；预约：${place.reservation}；渠道：${place.booking}`,
        `   开放时间：${place.openingHours}`,`   提醒：${place.notes}`,''];}),
      prices.every(price=>price!==null)?`表列基础门票合计：¥${prices.reduce((sum,price)=>sum+price,0)} 起`:'部分票价待确认',
      `交通与休息共预留 ${route.reserveMinutes} 分钟，实际路程请出发前查地图。`,
      '这是根据整理表生成的参考安排，尚未查询余票、预约名额和实时交通；门票不含餐饮、交通及另收费项目。',
      `景点资料日期：${result.source?.asOf||'以详情为准'}`];
    return lines.join('\r\n');
  }
  function saveRoute(index) {
    const result=state.plannerResult,route=result?.routes?.[index];if(!route)return;
    const {activity}=result;
    const url=URL.createObjectURL(new Blob(['\ufeff'+routeText(result,route,index)],{type:'text/plain;charset=utf-8'}));
    const link=document.createElement('a');link.href=url;link.download=`厦门行程_${activity.date}_路线${index+1}.txt`;link.click();
    setTimeout(()=>URL.revokeObjectURL(url),1000);toast('行程已保存，可以发给同行的人');
  }
  async function copyRoute(index) {
    const result=state.plannerResult,route=result?.routes?.[index];if(!route)return;
    const text=routeText(result,route,index);
    try { await navigator.clipboard.writeText(text); toast('行程文字已复制，可以直接粘贴发给同行的人'); return; } catch {}
    const area=document.createElement('textarea');area.value=text;area.setAttribute('readonly','');area.style.position='fixed';area.style.left='-9999px';document.body.appendChild(area);area.select();
    let ok=false;try{ok=document.execCommand('copy');}catch{}
    area.remove();toast(ok?'行程文字已复制，可以直接粘贴发给同行的人':'复制没成功，可以先点“保存这份行程”');
  }
  function renderStatus() {
    const meta=state.meta, sources=Array.isArray(meta.sources)?meta.sources:[], failed=sources.filter(source=>source.status==='error'||source.status==='failed'), partial=sources.filter(source=>source.status==='partial');
    $('#refresh-button').classList.toggle('busy',state.refreshing||Boolean(meta.refreshing));
    $('#refresh-button').disabled=state.refreshing||Boolean(meta.refreshing);
    $('#refresh-button span').textContent=state.refreshing||meta.refreshing?'正在检查':'更新活动';
    $('#hero-window').textContent=meta.windowStart&&meta.windowEnd?`${shortDay(windowStart())} — ${shortDay(windowEnd())}`:'未来两个月';
    const stamp=meta.collectedAt&&!Number.isNaN(Date.parse(meta.collectedAt))?`${shortDay(localDay(meta.collectedAt))} ${time(meta.collectedAt)}`:'';
    $('#updated-label').textContent=state.loading?'正在读取活动…':stamp?`更新于 ${stamp}`:'等待首次检查';
    let banner='';
    if(SNAPSHOT)banner=`转发预览 · 活动信息截至 ${esc(stamp||'文件生成时')}，共 ${state.events.length} 项。预览文件内的数据不会自动更新。`;
    else if(state.error||meta.refreshError) banner=state.events.length?`活动更新暂时未成功，当前保留上次读取的信息。${esc(state.error||meta.refreshError)}`:`暂时无法连接活动服务。${esc(state.error||meta.refreshError)}`;
    else if(failed.length||partial.length) banner=`部分来源暂时打不开，先显示上次保存的信息${stamp?`（${esc(stamp)}更新）`:''}。活动时间请以发布方消息为准。`;
    else if(!state.loading&&!state.events.length) banner=meta.refreshing?'正在检查活动，稍后再看。':'暂时没有找到未来两个月的活动。点“更新活动”再试试。';
    $('#service-banner').hidden=!banner;
    $('#service-banner').innerHTML=banner;
  }
  function render() {
    $('#hero').hidden=state.page!=='discover';
    $('#preference-panel').hidden=state.page!=='recommend';
    $('#planner-panel').hidden=state.page!=='planner';
    $('#favorites-heading').hidden=state.page!=='favorites';
    $('#calendar-panel').hidden=state.page!=='calendar';
    $('#search-section').hidden=state.page==='planner';
    $('.explore-section').hidden=state.page==='planner';
    $('#date-filters').hidden=state.page==='favorites'||state.page==='calendar';
    $('#loading-state').hidden=!state.loading;
    $('#favorite-count').textContent=favoriteCount();
    $$('[data-page]').forEach(button=>{button.classList.toggle('active',button.dataset.page===state.page);if(button.dataset.page===state.page)button.setAttribute('aria-current','page');else button.removeAttribute('aria-current');});
    $$('#date-filters [data-range]').forEach(button=>{button.classList.toggle('selected',button.dataset.range===state.range);button.setAttribute('aria-pressed',String(button.dataset.range===state.range));});
    renderOverview();renderCategories();renderCalendar();renderPreferences();renderPlanner();renderStatus();
    const list=filteredEvents();
    $('#result-count').textContent=`${list.length} 项`;
    const titles={discover:'发现活动',calendar:state.day?`${shortDay(state.day)}的活动`:'活动日历',planner:'活动前后去哪儿逛',recommend:state.interests.length?'按兴趣推荐的活动':'活动推荐',favorites:'收藏的活动'};
    $('#results-title').innerHTML=`${esc(titles[state.page]||titles.discover)} <span id="result-count" class="result-count">${list.length} 项</span>`;
    $('#results-kicker').textContent=({discover:'活动列表',calendar:'活动日历',planner:'活动前后去哪儿',recommend:'活动推荐',favorites:'已收藏'})[state.page]||'活动列表';
    $('#sort-select').hidden=state.page==='recommend';
    $('#events-grid').innerHTML=state.loading?'':list.slice(0,state.limit).map(cardHTML).join('');
    $('#empty-state').hidden=state.loading||list.length>0;
    $('#load-more').hidden=state.loading||list.length<=state.limit;
    $('#list-end').hidden=state.loading||!list.length||list.length>state.limit;
    if(state.error&&!state.events.length&&state.page!=='favorites'){$('#empty-title').textContent='暂时无法打开活动列表';$('#empty-message').textContent='确认网站已启动后，再试一次。';$('#empty-action').textContent='重新加载';}
    else if(state.page==='favorites'&&!favoriteCount()){$('#empty-title').textContent='你还没有收藏活动';$('#empty-message').textContent='点击活动旁边的爱心，收藏后可以在这里查看。';$('#empty-action').textContent='去看活动';}
    else{$('#empty-title').textContent='没有符合条件的活动';$('#empty-message').textContent=state.page==='recommend'?'再选几种兴趣，或调整预算看看。':'换个日期、区域或活动类型，再试试。';$('#empty-action').textContent='清除筛选';}
  }
  function resetFilters() {state.category='all';state.range='all';state.district='all';state.price='all';state.search='';state.day=null;state.limit=12;$('#search-input').value='';$('#district-filter').value='all';$('#price-filter').value='all';if(state.page==='recommend'){state.interests=[];state.budget='any';savePrefs();}saveFilters();render();}
  function setPage(page,writeHash=true,keepFilters=false) {
    if(!['discover','calendar','planner','recommend','favorites'].includes(page))page='discover';
    const changed=state.page!==page;state.page=page;state.limit=12;state.day=null;state.search='';$('#search-input').value='';
    if(!keepFilters){state.range='all';state.category='all';state.price='all';state.district='all';$('#price-filter').value='all';$('#district-filter').value='all';saveFilters();}
    if(writeHash&&location.hash!==`#${page}`)history.replaceState(null,'',`#${page}`);
    render();if(changed)window.scrollTo({top:0,behavior:'auto'});
  }
  function openDialog(html) {lastFocus=document.activeElement;$('#dialog-content').innerHTML=html;$('#detail-dialog').showModal();document.body.style.overflow='hidden';}
  function closeDialog() {$('#detail-dialog').close();}
  function detail(id) {
    const event=findEvent(id);if(!event)return;const cat=category(event.category),price=eventPrice(event),source=safeURL(event.sourceUrl),booking=safeURL(event.bookingUrl),start=eventStart(event),end=eventEnd(event);
    const dates=start===end?`${fullDay(start)}${time(event.start)&&time(event.start)!=='00:00'?` ${time(event.start)}${time(event.end)&&time(event.end)!==time(event.start)?` — ${time(event.end)}`:''}`:''}`:`${fullDay(start)} — ${fullDay(end)}`;
    const dateNote=event.dateNote||(start!==end?'这是活动日期范围，不代表每天都有场次。具体场次请看发布方页面。':'活动时间、票价或入场要求可能变动，参加前请看发布方的最新消息。');
    openDialog(`<div class="dialog-poster category-${cat.id}"><span class="poster-label">${cat.english}</span><div class="poster-word">${cat.word.replace('\n','<br>')}</div><svg class="icon poster-icon" aria-hidden="true"><use href="#i-${cat.icon}"/></svg><button class="dialog-close" data-close aria-label="关闭活动详情">${icon('close')}</button></div><div class="dialog-body"><div class="card-tags"><span class="card-tag">${cat.label}</span>${event.district?`<span class="card-tag">${esc(event.district)}</span>`:''}${expired(event)?'<span class="card-expired">活动已结束</span>':''}</div><h2 class="dialog-title">${esc(event.title)}</h2><div class="dialog-price">${price===null?'票价待确认':price===0?'免费':`¥${esc(Number(price.toFixed(2)))}`}<small>${price===null?'发布方未标明':price===0?'以现场说明为准':'起 / 人'}</small></div><div class="detail-facts"><div class="detail-fact">${icon('calendar')}<div><strong>${esc(dates)}</strong><small>${start===end?'北京时间':'日期范围 · 具体场次请看发布方页面'}</small></div></div><div class="detail-fact">${icon('pin')}<div><strong>${esc(event.venue||'活动地点待确认')}</strong><small>${esc(event.address||'详细地址请查看发布方页面')}</small></div></div>${event.priceText?`<div class="detail-fact">${icon('info')}<div><strong>票价说明</strong><small>${esc(event.priceText)}</small></div></div>`:''}</div>${event.summary?`<div class="detail-summary">${esc(event.summary)}</div>`:''}<p class="detail-date-note">${esc(dateNote)}</p><div class="detail-actions"><button id="detail-save" class="secondary-button" data-id="${esc(event.id)}" aria-pressed="${Boolean(favorites[event.id])}">${icon('heart')}${favorites[event.id]?'已收藏':'收藏活动'}</button><button id="add-calendar" class="secondary-button" data-id="${esc(event.id)}">${icon('calendar')}添加日历</button>${booking||source?`<a class="primary-button" href="${esc(booking||source)}" target="_blank" rel="noopener noreferrer">${icon('link')}${booking?'前往购票 / 预约':'查看发布方页面'}${icon('arrow')}</a>`:''}</div><div class="detail-source">来源： ${source?`<a href="${esc(source)}" target="_blank" rel="noopener noreferrer">${esc(event.sourceName||'原始页面')}</a>`:esc(event.sourceName||'公开活动信息')} · 最近检查 ${esc(event.updatedAt?`${shortDay(localDay(event.updatedAt))} ${time(event.updatedAt)}`:'时间未记录')}<br>票价和余票可能变化，购买前请查看购票页面。</div></div>`);
  }
  function showSources() {
    const sources=Array.isArray(state.meta.sources)?state.meta.sources:[];
    const sourceRows=sources.length?sources.map(source=>`<div class="source-row"><span class="source-status-dot ${source.status==='error'||source.status==='failed'||source.status==='partial'?'failed':''}"></span><div><strong>${esc(source.name||'活动来源')}</strong><p>${esc(source.message||({ok:'最近检查成功',partial:'有些内容没读到',error:'暂时无法打开'})[source.status]||'等待检查')}</p></div><small>${Number.isFinite(source.count)?`${source.count} 条`:''}</small></div>`).join(''):'<div class="source-row">来源状态暂未返回</div>';
    const updated=state.meta.collectedAt?`${fullDay(localDay(state.meta.collectedAt))} ${time(state.meta.collectedAt)}`:'尚无记录';
    openDialog(`<div class="source-dialog"><button class="dialog-close" data-close aria-label="关闭活动信息说明">${icon('close')}</button><div class="section-kicker">活动信息</div><h2>活动从哪里来？</h2><p>这里汇总已接入公开来源中的厦门演出、展览和文化活动。${SNAPSHOT?'这是可转发的预览，数据保存在文件中。':'网站服务运行时每6小时检查一次，更新时间会显示在列表上。'}公开来源之外的活动可能未被收录。</p><div class="source-list">${sourceRows}</div><p>最近成功更新：${esc(updated)}<br>${SNAPSHOT?'这是保存时的单页预览，活动资料不会自动变化。':'点页面上方的“更新活动”，可以再检查一次。'}</p><p class="source-legend">活动可能改期或取消。多日日期范围不代表每天都有场次。去之前请查看发布方信息。景点开放时间和门票来自整理表，请以官方消息为准。</p><p>收藏和兴趣设置保存在当前浏览器，换设备不会自动同步。</p></div>`);
  }
  function downloadCalendar(event) {
    const stamp=value=>new Date(value).toISOString().replace(/[-:]/g,'').replace(/\.\d{3}Z$/,'Z');
    const icsEscape=value=>String(value||'').replace(/\\/g,'\\\\').replace(/\r?\n/g,'\\n').replace(/;/g,'\\;').replace(/,/g,'\\,');
    const start=eventStart(event),end=eventEnd(event),multi=start!==end;
    const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Xiamen Activity Radar//ZH','CALSCALE:GREGORIAN','BEGIN:VEVENT',`UID:${icsEscape(event.id)}@xiamen-radar.local`,`DTSTAMP:${stamp(Date.now())}`];
    if(multi){lines.push(`DTSTART;VALUE=DATE:${start.replaceAll('-','')}`,`DTEND;VALUE=DATE:${dayAdd(end,1).replaceAll('-','')}`);}else{lines.push(`DTSTART:${stamp(event.start)}`,`DTEND:${stamp(event.end||new Date(Date.parse(event.start)+3600000).toISOString())}`);}
    lines.push(`SUMMARY:${icsEscape(event.title)}${multi?'（日期区间，需确认场次）':''}`,`LOCATION:${icsEscape(event.address||event.venue)}`,`DESCRIPTION:${icsEscape([event.dateNote||'请在参加前确认来源排期。',event.sourceUrl].filter(Boolean).join('\n'))}`,'END:VEVENT','END:VCALENDAR');
    const url=URL.createObjectURL(new Blob([lines.join('\r\n')+'\r\n'],{type:'text/calendar;charset=utf-8'}));const link=document.createElement('a');link.href=url;link.download=`${event.title.replace(/[\\/:*?"<>|]/g,'').slice(0,55)}.ics`;link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);toast(multi?'日历已生成，请核对区间内的具体场次':'日历文件已生成，可导入你的日历');
  }
  async function loadEvents({quiet=false}={}) {
    if(location.protocol==='file:'&&window.__RADAR_SNAPSHOT__){const S=window.__RADAR_SNAPSHOT__;state.events=(S.events||[]).filter(validEvent);state.meta=S.meta||{};state.loading=false;state.error='';state.refreshing=false;refreshFavoriteSnapshots();render();return;}
    const number=++requestNumber;if(!quiet){state.loading=true;render();}
    const paths=['./data/events.json','./events.json'];let payload=null,lastError=null;
    for(const path of paths){
      try{const response=await fetch(path,{cache:'no-store',signal:AbortSignal.timeout(10000)});if(!response.ok)throw new Error(`数据文件读取失败（${response.status}）`);const data=await response.json();if(!Array.isArray(data.events))throw new Error('活动数据格式暂时不正确');payload=data;break;}
      catch(error){lastError=error;}
    }
    if(number!==requestNumber)return;
    if(payload){state.events=payload.events.filter(validEvent);state.meta=payload.meta||{};state.refreshing=Boolean(state.meta.refreshing);state.error='';refreshFavoriteSnapshots();}
    else{state.error=lastError&&lastError.name==='TimeoutError'?'连接用时较长，请稍后重试。':(lastError&&lastError.message)||'请稍后重试。';}
    state.loading=false;render();
    if(state.meta.refreshing&&!refreshTimer)pollRefresh();
  }
  async function loadAttractions() {
    if(Array.isArray(BUILTIN_ATTRACTIONS)&&BUILTIN_ATTRACTIONS.length){state.attractions=BUILTIN_ATTRACTIONS;state.attractionSource=BUILTIN_SOURCE;state.attractionError='';render();return;}
    if(location.protocol==='file:'&&window.__RADAR_SNAPSHOT__){const S=window.__RADAR_SNAPSHOT__;state.attractions=Array.isArray(S.attractions)?S.attractions:[];state.attractionSource=S.attractionSource||null;state.attractionError=state.attractions.length?'':'预览文件没有附带景点资料。';render();return;}
    const paths=['./data/attractions.json','./attractions.json'];
    let payload=null,lastError=null;
    for(const path of paths){
      try{const response=await fetch(path,{cache:'no-store',signal:AbortSignal.timeout(15000)});if(!response.ok)throw new Error('HTTP '+response.status);const data=await response.json();if(Array.isArray(data.attractions)){payload=data;break;}throw new Error('景点资料格式不正确');}
      catch(error){lastError=error;}
    }
    if(payload){state.attractions=payload.attractions;state.attractionSource=payload.source||null;state.attractionError='';}
    else{state.attractions=[];state.attractionError='景点资料暂时不可用'+(lastError&&lastError.message?'（'+lastError.message+'）':'');}
    render();
  }
  function pollRefresh(attempt=0) {
    clearTimeout(refreshTimer);refreshTimer=setTimeout(async()=>{refreshTimer=null;try{await loadEvents({quiet:true});}catch{}},3000);
  }
  async function refreshEvents() {
    if(location.protocol==='file:'){showSources();return;}
    if(state.refreshing)return;state.refreshing=true;renderStatus();
    try {await loadEvents({quiet:true});toast('已重新读取最新活动数据');}
    catch(error){toast(error.message||'读取失败，请稍后再试');}
    finally{state.refreshing=false;renderStatus();}
  }
  document.addEventListener('click',event=>{
    const routeDownload=event.target.closest('[data-download-route]');if(routeDownload){saveRoute(Number(routeDownload.dataset.downloadRoute));return;}
    const routeCopy=event.target.closest('[data-copy-route]');if(routeCopy){copyRoute(Number(routeCopy.dataset.copyRoute));return;}
    const page=event.target.closest('[data-page]');if(page){setPage(page.dataset.page);return;}
    const save=event.target.closest('[data-save]');if(save){toggleFavorite(save.dataset.save);return;}
    const open=event.target.closest('[data-open]');if(open){detail(open.dataset.open);return;}
    const attraction=event.target.closest('[data-attraction]');if(attraction){attractionDetail(attraction.dataset.attraction);return;}
    const cat=event.target.closest('[data-category]');if(cat){state.category=cat.dataset.category;state.limit=12;saveFilters();render();return;}
    const overviewCat=event.target.closest('[data-overview-cat]');if(overviewCat){state.category=overviewCat.dataset.overviewCat;state.limit=12;saveFilters();render();$('#events-grid').scrollIntoView({behavior:'smooth',block:'start'});return;}
    const overviewDay=event.target.closest('[data-overview-day]');if(overviewDay){setPage('calendar');state.day=overviewDay.dataset.overviewDay;state.month=state.day.slice(0,7);render();return;}
    const range=event.target.closest('[data-range]');if(range){state.range=range.dataset.range;state.limit=12;saveFilters();render();return;}
    const personaBtn=event.target.closest('[data-persona]');if(personaBtn){applyPersona(personaBtn.dataset.persona);return;}
    const interest=event.target.closest('[data-interest]');if(interest){state.persona='';state.interests=state.interests.includes(interest.dataset.interest)?state.interests.filter(id=>id!==interest.dataset.interest):[...state.interests,interest.dataset.interest];state.limit=12;savePrefs();render();return;}
    const plannerInterest=event.target.closest('[data-planner-interest]');if(plannerInterest){const value=plannerInterest.dataset.plannerInterest;state.planner.interests=state.planner.interests.includes(value)?state.planner.interests.filter(item=>item!==value):[...state.planner.interests,value];state.plannerResult=null;renderPlannerInterests();renderPlannerResults();return;}
    const day=event.target.closest('[data-day]');if(day&&!day.disabled){state.day=state.day===day.dataset.day?null:day.dataset.day;state.limit=12;render();return;}
    if(event.target.closest('[data-close]'))closeDialog();
    const detailSave=event.target.closest('#detail-save');if(detailSave)toggleFavorite(detailSave.dataset.id);
    const calendarButton=event.target.closest('#add-calendar');if(calendarButton){const item=findEvent(calendarButton.dataset.id);if(item)downloadCalendar(item);}
  });
  $('#search-form').addEventListener('submit',event=>{event.preventDefault();clearTimeout(searchTimer);state.search=$('#search-input').value.trim();state.limit=12;render();});
  $('#search-input').addEventListener('input',()=>{clearTimeout(searchTimer);searchTimer=setTimeout(()=>{state.search=$('#search-input').value.trim();state.limit=12;render();},200);});
  $('#district-filter').addEventListener('change',event=>{state.district=event.target.value;state.limit=12;saveFilters();render();});
  $('#price-filter').addEventListener('change',event=>{state.price=event.target.value;state.limit=12;saveFilters();render();});
  $('#sort-select').addEventListener('change',event=>{state.sort=event.target.value;state.limit=12;saveFilters();render();});
  $('#recommend-budget').addEventListener('change',event=>{state.persona='';state.budget=event.target.value;state.limit=12;savePrefs();render();});
  $('#planner-event-select').addEventListener('change',event=>{const item=state.events.find(candidate=>candidate.id===event.target.value);if(item)selectPlannerEvent(item);else{state.plannerResult=null;renderPlannerResults();}});
  $('#planner-purpose').addEventListener('change',()=>{syncPlannerForm();state.plannerResult=null;renderPlannerResults();});
  ['planner-title','planner-date','planner-area','planner-start-time','planner-end-time','planner-venue','planner-free-start','planner-free-end','planner-budget','planner-pace','planner-transfer'].forEach(id=>$('#'+id).addEventListener('change',()=>{syncPlannerForm();state.plannerResult=null;renderPlannerResults();}));
  $('#planner-title').addEventListener('input',syncPlannerForm);
  $('#planner-venue').addEventListener('input',syncPlannerForm);
  $('#planner-form').addEventListener('submit',event=>{event.preventDefault();state.plannerResult=buildPlannerResult();renderPlannerResults();$('#planner-results').scrollIntoView({behavior:'smooth',block:'start'});});
  $('#attraction-search').addEventListener('input',event=>{state.attractionSearch=event.target.value.trim();state.attractionLimit=8;renderAttractionLibrary();});
  $('#attraction-area-filter').addEventListener('change',event=>{state.attractionArea=event.target.value;state.attractionLimit=8;renderAttractionLibrary();});
  $('#attraction-interest-filter').addEventListener('change',event=>{state.attractionInterest=event.target.value;state.attractionLimit=8;renderAttractionLibrary();});
  $('#attraction-more').addEventListener('click',()=>{state.attractionLimit+=8;renderAttractionLibrary();});
  $('#load-more').addEventListener('click',()=>{state.limit+=12;render();});
  $('#empty-action').addEventListener('click',()=>{if(state.error&&!state.events.length&&state.page!=='favorites')loadEvents();else if(state.page==='favorites'&&!favoriteCount())setPage('discover');else resetFilters();});
  $('#refresh-button').addEventListener('click',refreshEvents);
  $('#source-info').addEventListener('click',showSources);
  $('#calendar-prev').addEventListener('click',()=>{const date=new Date(`${state.month}-01T12:00:00Z`);date.setUTCMonth(date.getUTCMonth()-1);state.month=date.toISOString().slice(0,7);renderCalendar();});
  $('#calendar-next').addEventListener('click',()=>{const date=new Date(`${state.month}-01T12:00:00Z`);date.setUTCMonth(date.getUTCMonth()+1);state.month=date.toISOString().slice(0,7);renderCalendar();});
  $('#calendar-today').addEventListener('click',()=>{state.month=today().slice(0,7);state.day=null;render();});
  $('#clear-calendar-date').addEventListener('click',()=>{state.day=null;render();});
  $('#detail-dialog').addEventListener('click',event=>{if(event.target===$('#detail-dialog'))closeDialog();});
  $('#detail-dialog').addEventListener('close',()=>{document.body.style.overflow='';if(lastFocus?.isConnected)lastFocus.focus({preventScroll:true});});
  window.addEventListener('hashchange',()=>setPage(location.hash.slice(1),false));
  window.addEventListener('online',()=>loadEvents({quiet:true}));
  window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();installPrompt=event;$('#install-button').hidden=false;});
  $('#install-button').addEventListener('click',async()=>{if(!installPrompt)return;await installPrompt.prompt();await installPrompt.userChoice;installPrompt=null;$('#install-button').hidden=true;});
  if(!SNAPSHOT&&'serviceWorker'in navigator&&['https:','http:'].includes(location.protocol))navigator.serviceWorker.register('./sw.js').catch(()=>{});
  initializePlanner();
  const initialPage=location.hash.slice(1)||'discover';
  if(initialPage!=='discover'){state.category='all';state.range='all';state.district='all';state.price='all';state.sort='date';}
  $('#district-filter').value=state.district;$('#price-filter').value=state.price;$('#sort-select').value=state.sort;
  setPage(initialPage,false,true);
  loadEvents();loadAttractions();
})();
