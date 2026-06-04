import type { Hero } from '../types';

export const heroes: Hero[] = [
  // ===== 坦克 Tanks =====
  {
    id: 'zhangfei',
    name: '张飞',
    title: '禁血狂兽',
    role: 'tank',
    difficulty: 1,
    damageType: 'physical',
    strongAgainst: ['diaochan', 'ake', 'lanlingwang', 'libai'],
    weakAgainst: ['lvbu', 'makeboluo', 'direnjie', 'gongsunli'],
    goodWith: ['houyi', 'luban', 'angela', 'wangzhaojun'],
    builds: [
      {
        name: '标准坦克辅助',
        description: '主打保护和控制，为射手创造输出环境',
        playstyle: 'standard',
        coreItems: ['buzhihuoyi', 'bawangchongzhuang', 'buxiangzhengzhao'],
        boots: ['dikangzhixue', 'yingrenzhiwu'],
        situational: ['jidaohanbao', 'mofangnvdou', 'honglindoupeng', 'xianjiazhiren'],
      }
    ]
  },
  {
    id: 'xiahoudun',
    name: '夏侯惇',
    title: '不羁之风',
    role: 'tank',
    difficulty: 2,
    damageType: 'physical',
    strongAgainst: ['lanlingwang', 'ake', 'hanxin', 'libai'],
    weakAgainst: ['makeboluo', 'direnjie', 'lvbu', 'diaochan'],
    goodWith: ['houyi', 'angela', 'wangzhaojun', 'daji'],
    builds: [
      {
        name: '半肉战士',
        description: '能抗能打的前排坦克',
        playstyle: 'aggressive',
        coreItems: ['honglindoupeng', 'bawangchongzhuang', 'fanjia'],
        boots: ['dikangzhixue', 'yingrenzhiwu'],
        situational: ['buxiangzhengzhao', 'mofangnvdou', 'jidaohanbao', 'sunwukongzhiwu'],
      }
    ]
  },
  {
    id: 'lianpo',
    name: '廉颇',
    title: '正义爆轰',
    role: 'tank',
    difficulty: 1,
    damageType: 'physical',
    strongAgainst: ['lanlingwang', 'ake', 'hanxin', 'libai'],
    weakAgainst: ['makeboluo', 'lvbu', 'diaochan', 'direnjie'],
    goodWith: ['houyi', 'angela', 'daji', 'wangzhaojun'],
    builds: [
      {
        name: '纯肉控制',
        description: '前排开团，强力控制链',
        playstyle: 'defensive',
        coreItems: ['bawangchongzhuang', 'buxiangzhengzhao', 'jidaohanbao'],
        boots: ['dikangzhixue'],
        situational: ['fanjia', 'honglindoupeng', 'mofangnvdou', 'xianjiazhiren'],
      }
    ]
  },
  {
    id: 'dunshan',
    name: '盾山',
    title: '无尽之盾',
    role: 'tank',
    difficulty: 2,
    damageType: 'physical',
    strongAgainst: ['daji', 'angela', 'houyi', 'luban', 'wangzhaojun'],
    weakAgainst: ['wangzhaojun', 'diaochan', 'lvbu', 'makeboluo'],
    goodWith: ['huangzhong', 'luban', 'direnjie'],
    builds: [
      {
        name: '护盾格挡',
        description: '利用盾牌格挡飞行物，保护射手',
        playstyle: 'defensive',
        coreItems: ['bawangchongzhuang', 'buxiangzhengzhao', 'jidaohanbao'],
        boots: ['dikangzhixue'],
        situational: ['fanjia', 'mofangnvdou', 'honglindoupeng', 'sunchengzhili'],
      }
    ]
  },
  {
    id: 'niutou',
    name: '牛魔',
    title: '精英酋长',
    role: 'tank',
    difficulty: 1,
    damageType: 'physical',
    strongAgainst: ['lanlingwang', 'ake', 'daji', 'angela'],
    weakAgainst: ['makeboluo', 'direnjie', 'diaochan', 'lvbu'],
    goodWith: ['sunshangxiang', 'houyi', 'wangzhaojun'],
    builds: [
      {
        name: '开团坦克',
        description: '强力开团，范围控制',
        playstyle: 'standard',
        coreItems: ['bawangchongzhuang', 'buxiangzhengzhao', 'jidaohanbao'],
        boots: ['dikangzhixue'],
        situational: ['fanjia', 'honglindoupeng', 'mofangnvdou', 'xianjiazhiren'],
      }
    ]
  },

  // ===== 战士 Warriors =====
  {
    id: 'lvbu',
    name: '吕布',
    title: '无双之魔',
    role: 'warrior',
    difficulty: 2,
    damageType: 'mixed',
    strongAgainst: ['zhangfei', 'lianpo', 'dunshan', 'xiahoudun', 'niutou'],
    weakAgainst: ['makeboluo', 'gongsunli', 'direnjie', 'diaochan'],
    goodWith: ['guiguzi', 'daji', 'wangzhaojun'],
    builds: [
      {
        name: '半肉真伤流',
        description: '利用真实伤害克制坦克',
        playstyle: 'aggressive',
        coreItems: ['honglindoupeng', 'wujinzhanren', 'poxiao'],
        boots: ['dikangzhixue', 'yingrenzhiwu'],
        situational: ['bawangchongzhuang', 'fanjia', 'sunwukongzhiwu', 'mofangnvdou'],
      }
    ]
  },
  {
    id: 'kai',
    name: '铠',
    title: '破灭刃锋',
    role: 'warrior',
    difficulty: 1,
    damageType: 'physical',
    strongAgainst: ['daji', 'angela', 'houyi', 'luban', 'ake'],
    weakAgainst: ['makeboluo', 'gongsunli', 'diaochan', 'lvbu'],
    goodWith: ['guiguzi', 'wangzhaojun', 'zhangfei'],
    builds: [
      {
        name: '暴击输出',
        description: '高暴击伤害，秒杀脆皮',
        playstyle: 'aggressive',
        coreItems: ['honglindoupeng', 'wujinzhanren', 'zongshizhili'],
        boots: ['dikangzhixue'],
        situational: ['fanjia', 'sunwukongzhiwu', 'bawangchongzhuang', 'poxiao'],
      }
    ]
  },
  {
    id: 'huamulan',
    name: '花木兰',
    title: '传说之刃',
    role: 'warrior',
    difficulty: 3,
    damageType: 'physical',
    strongAgainst: ['houyi', 'luban', 'daji', 'angela', 'ake'],
    weakAgainst: ['diaochan', 'lvbu', 'makeboluo', 'gongsunli'],
    goodWith: ['guiguzi', 'lianpo', 'wangzhaojun'],
    builds: [
      {
        name: '穿透秒杀流',
        description: '双形态切换，高爆发',
        playstyle: 'aggressive',
        coreItems: ['honglindoupeng', 'wujinzhanren', 'poxiao'],
        boots: ['yingrenzhiwu', 'dikangzhixue'],
        situational: ['fanjia', 'sunwukongzhiwu', 'bawangchongzhuang', 'mofangnvdou'],
      }
    ]
  },
  {
    id: 'guanyu',
    name: '关羽',
    title: '一骑当千',
    role: 'warrior',
    difficulty: 3,
    damageType: 'physical',
    strongAgainst: ['houyi', 'luban', 'daji', 'angela', 'diaochan'],
    weakAgainst: ['lianpo', 'zhangfei', 'xiahoudun', 'niutou'],
    goodWith: ['guiguzi', 'wangzhaojun', 'makeboluo'],
    builds: [
      {
        name: '移速冲锋',
        description: '高移速冲锋，推人打乱阵型',
        playstyle: 'aggressive',
        coreItems: ['honglindoupeng', 'bawangchongzhuang', 'poxiao'],
        boots: ['dikangzhixue'],
        situational: ['fanjia', 'wujinzhanren', 'mofangnvdou', 'sunwukongzhiwu'],
      }
    ]
  },
  {
    id: 'caocao',
    name: '曹操',
    title: '鲜血枭雄',
    role: 'warrior',
    difficulty: 2,
    damageType: 'physical',
    strongAgainst: ['hanxin', 'libai', 'ake', 'lanlingwang'],
    weakAgainst: ['diaochan', 'lvbu', 'makeboluo', 'gongsunli'],
    goodWith: ['guiguzi', 'zhangfei', 'wangzhaojun'],
    builds: [
      {
        name: '吸血战士',
        description: '高额吸血，持续作战',
        playstyle: 'aggressive',
        coreItems: ['honglindoupeng', 'wujinzhanren', 'bawangchongzhuang'],
        boots: ['dikangzhixue'],
        situational: ['fanjia', 'sunwukongzhiwu', 'mofangnvdou', 'poxiao'],
      }
    ]
  },

  // ===== 刺客 Assassins =====
  {
    id: 'libai',
    name: '李白',
    title: '青莲剑仙',
    role: 'assassin',
    difficulty: 3,
    damageType: 'physical',
    strongAgainst: ['houyi', 'luban', 'daji', 'angela', 'wangzhaojun'],
    weakAgainst: ['zhangfei', 'lianpo', 'xiahoudun', 'kai', 'niutou'],
    goodWith: ['guiguzi', 'daji', 'wangzhaojun'],
    builds: [
      {
        name: '穿透爆发',
        description: '多段位移，大招收割',
        playstyle: 'aggressive',
        coreItems: ['honglindoupeng', 'zongshizhili', 'poxiao'],
        boots: ['jisuozhixue'],
        situational: ['wujinzhanren', 'sunwukongzhiwu', 'mingdaosimang', 'fanjia'],
      }
    ]
  },
  {
    id: 'hanxin',
    name: '韩信',
    title: '国士无双',
    role: 'assassin',
    difficulty: 3,
    damageType: 'physical',
    strongAgainst: ['houyi', 'luban', 'daji', 'angela'],
    weakAgainst: ['zhangfei', 'lianpo', 'kai', 'xiahoudun', 'niutou'],
    goodWith: ['guiguzi', 'wangzhaojun', 'daji'],
    builds: [
      {
        name: '攻速暴击',
        description: '高攻速高暴击，快速击杀',
        playstyle: 'aggressive',
        coreItems: ['honglindoupeng', 'wujinzhanren', 'zongshizhili'],
        boots: ['jisuozhixue'],
        situational: ['poxiao', 'sunwukongzhiwu', 'mingdaosimang', 'fanjia'],
      }
    ]
  },
  {
    id: 'lanlingwang',
    name: '兰陵王',
    title: '暗影刀锋',
    role: 'assassin',
    difficulty: 2,
    damageType: 'physical',
    strongAgainst: ['houyi', 'luban', 'daji', 'angela', 'wangzhaojun'],
    weakAgainst: ['zhangfei', 'lianpo', 'guiguzi', 'xiahoudun', 'niutou'],
    goodWith: ['guiguzi', 'daji', 'kai'],
    builds: [
      {
        name: '隐身秒杀',
        description: '隐身接近，一套秒杀脆皮',
        playstyle: 'aggressive',
        coreItems: ['honglindoupeng', 'wujinzhanren', 'zongshizhili'],
        boots: ['jisuozhixue'],
        situational: ['poxiao', 'sunwukongzhiwu', 'fanjia', 'mingdaosimang'],
      }
    ]
  },
  {
    id: 'ake',
    name: '阿轲',
    title: '信念之刃',
    role: 'assassin',
    difficulty: 2,
    damageType: 'physical',
    strongAgainst: ['houyi', 'luban', 'daji', 'angela'],
    weakAgainst: ['zhangfei', 'lianpo', 'kai', 'xiahoudun', 'niutou'],
    goodWith: ['guiguzi', 'wangzhaojun', 'daji'],
    builds: [
      {
        name: '背刺暴击',
        description: '背后攻击必暴击，收割残局',
        playstyle: 'aggressive',
        coreItems: ['honglindoupeng', 'wujinzhanren', 'zongshizhili'],
        boots: ['jisuozhixue'],
        situational: ['poxiao', 'sunwukongzhiwu', 'fanjia', 'mingdaosimang'],
      }
    ]
  },
  {
    id: 'lan',
    name: '澜',
    title: '鲨之猎刃',
    role: 'assassin',
    difficulty: 2,
    damageType: 'physical',
    strongAgainst: ['houyi', 'luban', 'daji', 'angela', 'wangzhaojun'],
    weakAgainst: ['zhangfei', 'lianpo', 'kai', 'xiahoudun'],
    goodWith: ['guiguzi', 'wangzhaojun', 'zhangfei'],
    builds: [
      {
        name: '移速收割',
        description: '高移速追击，残血收割',
        playstyle: 'aggressive',
        coreItems: ['honglindoupeng', 'zongshizhili', 'poxiao'],
        boots: ['jisuozhixue'],
        situational: ['wujinzhanren', 'sunwukongzhiwu', 'fanjia', 'mingdaosimang'],
      }
    ]
  },

  // ===== 法师 Mages =====
  {
    id: 'daji',
    name: '妲己',
    title: '魅力之狐',
    role: 'mage',
    difficulty: 1,
    damageType: 'magic',
    strongAgainst: ['libai', 'hanxin', 'lanlingwang', 'ake', 'lan'],
    weakAgainst: ['dunshan', 'kai', 'huamulan', 'guanyu', 'caocao'],
    goodWith: ['zhangfei', 'lianpo', 'kai', 'lvbu'],
    builds: [
      {
        name: '法强爆发',
        description: '一套技能秒杀脆皮',
        playstyle: 'aggressive',
        coreItems: ['huixiangzhiqi', 'boshifennuzhizhang', 'xuwushouzhang'],
        boots: ['fashizhixue'],
        situational: ['tianjiazhiren', 'shenshangzhishu', 'huiguxiang', 'tongzhemianju'],
      }
    ]
  },
  {
    id: 'angela',
    name: '安琪拉',
    title: '暗夜萝莉',
    role: 'mage',
    difficulty: 1,
    damageType: 'magic',
    strongAgainst: ['zhangfei', 'lianpo', 'xiahoudun', 'niutou'],
    weakAgainst: ['lanlingwang', 'guanyu', 'ake', 'lan', 'hanxin'],
    goodWith: ['zhangfei', 'lianpo', 'niutou', 'dunshan'],
    builds: [
      {
        name: '法术穿透',
        description: '高额法穿，打坦克也很疼',
        playstyle: 'standard',
        coreItems: ['huixiangzhiqi', 'boshifennuzhizhang', 'xuwushouzhang'],
        boots: ['fashizhixue'],
        situational: ['tianjiazhiren', 'shenshangzhishu', 'huiguxiang', 'tongzhemianju'],
      }
    ]
  },
  {
    id: 'wangzhaojun',
    name: '王昭君',
    title: '冰雪之华',
    role: 'mage',
    difficulty: 1,
    damageType: 'magic',
    strongAgainst: ['dunshan', 'huangzhong', 'luban', 'houyi'],
    weakAgainst: ['lanlingwang', 'guanyu', 'lan', 'hanxin', 'libai'],
    goodWith: ['zhangfei', 'guiguzi', 'lianpo', 'lvbu'],
    builds: [
      {
        name: '控制法师',
        description: '强控+范围伤害，团战核心',
        playstyle: 'standard',
        coreItems: ['huixiangzhiqi', 'boshifennuzhizhang', 'xuwushouzhang'],
        boots: ['fashizhixue', 'dikangzhixue'],
        situational: ['tianjiazhiren', 'shenshangzhishu', 'tongzhemianju', 'huiguxiang'],
      }
    ]
  },
  {
    id: 'diaochan',
    name: '貂蝉',
    title: '绝世舞姬',
    role: 'mage',
    difficulty: 3,
    damageType: 'magic',
    strongAgainst: ['zhangfei', 'lianpo', 'xiahoudun', 'lvbu', 'kai'],
    weakAgainst: ['dunshan', 'guanyu', 'zhugeliang'],
    goodWith: ['zhangfei', 'lianpo', 'niutou'],
    builds: [
      {
        name: '冷却回血',
        description: '短CD持续输出，灵活走位',
        playstyle: 'aggressive',
        coreItems: ['huixiangzhiqi', 'renzhijiandie', 'xuwushouzhang'],
        boots: ['fashizhixue', 'dikangzhixue'],
        situational: ['boshifennuzhizhang', 'tianjiazhiren', 'shenshangzhishu', 'huiguxiang'],
      }
    ]
  },
  {
    id: 'zhugeliang',
    name: '诸葛亮',
    title: '绝代智谋',
    role: 'mage',
    difficulty: 2,
    damageType: 'magic',
    strongAgainst: ['diaochan', 'daji', 'angela', 'wangzhaojun'],
    weakAgainst: ['lanlingwang', 'guanyu', 'lan', 'libai'],
    goodWith: ['zhangfei', 'guiguzi', 'lianpo'],
    builds: [
      {
        name: '法强收割',
        description: '大招刷新收割战场',
        playstyle: 'aggressive',
        coreItems: ['huixiangzhiqi', 'boshifennuzhizhang', 'xuwushouzhang'],
        boots: ['fashizhixue'],
        situational: ['tianjiazhiren', 'shenshangzhishu', 'tongzhemianju', 'huiguxiang'],
      }
    ]
  },
  {
    id: 'xiaoqiao',
    name: '小乔',
    title: '恋之微风',
    role: 'mage',
    difficulty: 1,
    damageType: 'magic',
    strongAgainst: ['huangzhong', 'luban', 'houyi', 'dunshan'],
    weakAgainst: ['lanlingwang', 'libai', 'hanxin', 'lan', 'guanyu'],
    goodWith: ['zhangfei', 'lianpo', 'dunshan'],
    builds: [
      {
        name: '范围爆发',
        description: '大范围AOE伤害',
        playstyle: 'standard',
        coreItems: ['huixiangzhiqi', 'boshifennuzhizhang', 'xuwushouzhang'],
        boots: ['fashizhixue'],
        situational: ['tianjiazhiren', 'shenshangzhishu', 'tongzhemianju', 'huiguxiang'],
      }
    ]
  },

  // ===== 射手 Marksmen =====
  {
    id: 'houyi',
    name: '后羿',
    title: '半神之弓',
    role: 'marksman',
    difficulty: 1,
    damageType: 'physical',
    strongAgainst: ['zhangfei', 'lianpo', 'niutou', 'xiahoudun'],
    weakAgainst: ['libai', 'hanxin', 'lanlingwang', 'guanyu', 'ake', 'lan', 'kai', 'huamulan'],
    goodWith: ['zhangfei', 'lianpo', 'niutou', 'dunshan'],
    builds: [
      {
        name: '攻速暴击',
        description: '高攻速持续输出',
        playstyle: 'standard',
        coreItems: ['wujinzhanren', 'zongshizhili', 'pojia'],
        boots: ['jisuozhixue'],
        situational: ['zhuxuemuhang', 'yingren', 'mingdaosimang', 'poxiao'],
      }
    ]
  },
  {
    id: 'luban',
    name: '鲁班七号',
    title: '机关造物',
    role: 'marksman',
    difficulty: 1,
    damageType: 'physical',
    strongAgainst: ['zhangfei', 'lianpo', 'niutou', 'xiahoudun'],
    weakAgainst: ['libai', 'hanxin', 'lanlingwang', 'guanyu', 'ake', 'lan', 'kai', 'huamulan'],
    goodWith: ['zhangfei', 'lianpo', 'dunshan', 'niutou'],
    builds: [
      {
        name: '暴击扫射',
        description: '被动扫射高额伤害',
        playstyle: 'standard',
        coreItems: ['wujinzhanren', 'zongshizhili', 'pojia'],
        boots: ['jisuozhixue'],
        situational: ['zhuxuemuhang', 'yingren', 'mingdaosimang', 'poxiao'],
      }
    ]
  },
  {
    id: 'makeboluo',
    name: '马可波罗',
    title: '远游之枪',
    role: 'marksman',
    difficulty: 2,
    damageType: 'mixed',
    strongAgainst: ['zhangfei', 'lianpo', 'xiahoudun', 'lvbu', 'kai', 'niutou'],
    weakAgainst: ['gongsunli', 'direnjie', 'sunshangxiang'],
    goodWith: ['guiguzi', 'zhangfei', 'wangzhaojun'],
    builds: [
      {
        name: '真伤射手',
        description: '被动真实伤害，克制坦克',
        playstyle: 'aggressive',
        coreItems: ['mosunzhili', 'poxiao', 'hanbingzhanqi'],
        boots: ['jisuozhixue', 'dikangzhixue'],
        situational: ['yingren', 'zhuxuemuhang', 'mingdaosimang', 'tianqiongzhiyu'],
      }
    ]
  },
  {
    id: 'gongsunli',
    name: '公孙离',
    title: '幻舞玲珑',
    role: 'marksman',
    difficulty: 3,
    damageType: 'physical',
    strongAgainst: ['makeboluo', 'direnjie', 'sunshangxiang'],
    weakAgainst: ['libai', 'guanyu', 'lanlingwang', 'kai', 'huamulan'],
    goodWith: ['guiguzi', 'zhangfei', 'daji'],
    builds: [
      {
        name: '灵活射手',
        description: '多段位移，高操作上限',
        playstyle: 'aggressive',
        coreItems: ['wujinzhanren', 'zongshizhili', 'pojia'],
        boots: ['jisuozhixue'],
        situational: ['yingren', 'zhuxuemuhang', 'mingdaosimang', 'poxiao'],
      }
    ]
  },
  {
    id: 'sunshangxiang',
    name: '孙尚香',
    title: '千金重弩',
    role: 'marksman',
    difficulty: 2,
    damageType: 'physical',
    strongAgainst: ['makeboluo', 'gongsunli', 'direnjie'],
    weakAgainst: ['libai', 'lanlingwang', 'guanyu', 'kai', 'huamulan'],
    goodWith: ['zhangfei', 'lianpo', 'niutou'],
    builds: [
      {
        name: '爆发射手',
        description: '技能+普攻高额爆发',
        playstyle: 'aggressive',
        coreItems: ['wujinzhanren', 'zongshizhili', 'poxiao'],
        boots: ['jisuozhixue'],
        situational: ['yingrenzhiwu', 'zhuxuemuhang', 'mingdaosimang', 'pojia'],
      }
    ]
  },
  {
    id: 'direnjie',
    name: '狄仁杰',
    title: '断案大师',
    role: 'marksman',
    difficulty: 1,
    damageType: 'physical',
    strongAgainst: ['makeboluo', 'gongsunli', 'sunshangxiang'],
    weakAgainst: ['libai', 'lanlingwang', 'guanyu', 'kai', 'huamulan'],
    goodWith: ['zhangfei', 'lianpo', 'niutou', 'dunshan'],
    builds: [
      {
        name: '持续输出',
        description: '稳定持续的物理输出',
        playstyle: 'standard',
        coreItems: ['wujinzhanren', 'zongshizhili', 'pojia'],
        boots: ['jisuozhixue', 'dikangzhixue'],
        situational: ['yingren', 'zhuxuemuhang', 'mingdaosimang', 'poxiao'],
      }
    ]
  },
  {
    id: 'huangzhong',
    name: '黄忠',
    title: '燃魂重炮',
    role: 'marksman',
    difficulty: 2,
    damageType: 'physical',
    strongAgainst: ['zhangfei', 'lianpo', 'niutou'],
    weakAgainst: ['libai', 'lanlingwang', 'guanyu', 'lan', 'hanxin', 'kai'],
    goodWith: ['zhangfei', 'dunshan', 'lianpo', 'niutou'],
    builds: [
      {
        name: '炮台射手',
        description: '大招超远射程炮台',
        playstyle: 'standard',
        coreItems: ['wujinzhanren', 'zongshizhili', 'pojia'],
        boots: ['jisuozhixue'],
        situational: ['yingren', 'zhuxuemuhang', 'mingdaosimang', 'poxiao'],
      }
    ]
  },

  // ===== 辅助 Supports =====
  {
    id: 'guiguzi',
    name: '鬼谷子',
    title: '万物有灵',
    role: 'support',
    difficulty: 2,
    damageType: 'magic',
    strongAgainst: ['libai', 'zhugeliang', 'diaochan'],
    weakAgainst: ['zhangfei', 'lianpo', 'niutou', 'dunshan'],
    goodWith: ['libai', 'lanlingwang', 'kai', 'lvbu', 'gaojianli'],
    builds: [
      {
        name: '节奏辅助',
        description: '隐身带队抓人，节奏大师',
        playstyle: 'aggressive',
        coreItems: ['buzhihuoyi', 'langwenzhizhang', 'jidaohanbao'],
        boots: ['jisuozhixue'],
        situational: ['buxiangzhengzhao', 'mofangnvdou', 'xianjiazhiren', 'sunchengzhili'],
      }
    ]
  },
  {
    id: 'yao',
    name: '瑶',
    title: '鹿灵守心',
    role: 'support',
    difficulty: 1,
    damageType: 'magic',
    strongAgainst: ['lanlingwang', 'ake', 'hanxin'],
    weakAgainst: ['guiguzi', 'zhangfei', 'lianpo', 'niutou'],
    goodWith: ['libai', 'makeboluo', 'gongsunli', 'kai', 'lan'],
    builds: [
      {
        name: '附身保护',
        description: '附身队友提供护盾和增益',
        playstyle: 'defensive',
        coreItems: ['buzhihuoyi', 'jidaohanbao', 'bawangchongzhuang'],
        boots: ['jisuozhixue'],
        situational: ['mofangnvdou', 'xianjiazhiren', 'sunchengzhili', 'honglindoupeng'],
      }
    ]
  },
  {
    id: 'caiwenji',
    name: '蔡文姬',
    title: '天籁弦音',
    role: 'support',
    difficulty: 1,
    damageType: 'magic',
    strongAgainst: ['lanlingwang', 'ake', 'hanxin'],
    weakAgainst: ['guiguzi', 'zhangfei', 'lianpo', 'niutou'],
    goodWith: ['houyi', 'luban', 'huangzhong', 'direnjie'],
    builds: [
      {
        name: '治疗辅助',
        description: '高额回血，保排能力强',
        playstyle: 'defensive',
        coreItems: ['buzhihuoyi', 'shengzhezhishu', 'jidaohanbao'],
        boots: ['jisuozhixue', 'dikangzhixue'],
        situational: ['buxiangzhengzhao', 'mofangnvdou', 'xianjiazhiren', 'sunchengzhili'],
      }
    ]
  },
  {
    id: 'sunbin',
    name: '孙膑',
    title: '逆流之时',
    role: 'support',
    difficulty: 2,
    damageType: 'magic',
    strongAgainst: ['guiguzi', 'lanlingwang'],
    weakAgainst: ['zhangfei', 'lianpo', 'dunshan', 'niutou'],
    goodWith: ['lvbu', 'kai', 'huamulan', 'caocao'],
    builds: [
      {
        name: '加速辅助',
        description: '团队加速和抬血',
        playstyle: 'standard',
        coreItems: ['buzhihuoyi', 'jidaohanbao', 'buxiangzhengzhao'],
        boots: ['jisuozhixue'],
        situational: ['mofangnvdou', 'langwenzhizhang', 'xianjiazhiren', 'sunchengzhili'],
      }
    ]
  },
  {
    id: 'daqiao',
    name: '大乔',
    title: '沧海之曜',
    role: 'support',
    difficulty: 3,
    damageType: 'magic',
    strongAgainst: ['guiguzi', 'lanlingwang'],
    weakAgainst: ['zhangfei', 'lianpo', 'dunshan', 'niutou'],
    goodWith: ['gongsunli', 'makeboluo', 'libai', 'laofuzi'],
    builds: [
      {
        name: '传送体系',
        description: '利用传送和大招打出人数差',
        playstyle: 'standard',
        coreItems: ['buzhihuoyi', 'jidaohanbao', 'buxiangzhengzhao'],
        boots: ['jisuozhixue'],
        situational: ['mofangnvdou', 'langwenzhizhang', 'sunchengzhili', 'xianjiazhiren'],
      }
    ]
  },
  {
    id: 'zhuangzhou',
    name: '庄周',
    title: '逍遥幻梦',
    role: 'support',
    difficulty: 1,
    damageType: 'magic',
    strongAgainst: ['guiguzi', 'wangzhaojun', 'daji', 'angela'],
    weakAgainst: ['zhangfei', 'lianpo', 'direnjie', 'houyi'],
    goodWith: ['houyi', 'luban', 'huangzhong'],
    builds: [
      {
        name: '解控辅助',
        description: '大招群体解控，克制控制阵容',
        playstyle: 'defensive',
        coreItems: ['buzhihuoyi', 'jidaohanbao', 'buxiangzhengzhao'],
        boots: ['dikangzhixue', 'jisuozhixue'],
        situational: ['mofangnvdou', 'bawangchongzhuang', 'fanjia', 'xianjiazhiren'],
      }
    ]
  },

  // ===== 更多英雄 =====
  {
    id: 'gaojianli',
    name: '高渐离',
    title: '叛逆吟游',
    role: 'mage',
    difficulty: 1,
    damageType: 'magic',
    strongAgainst: ['houyi', 'luban', 'huangzhong', 'direnjie'],
    weakAgainst: ['dunshan', 'guanyu', 'zhangfei', 'lianpo'],
    goodWith: ['guiguzi', 'zhangfei', 'lianpo'],
    builds: [
      {
        name: '进场法师',
        description: '大招进场，范围AOE',
        playstyle: 'aggressive',
        coreItems: ['huixiangzhiqi', 'boshifennuzhizhang', 'xuwushouzhang'],
        boots: ['fashizhixue', 'dikangzhixue'],
        situational: ['tianjiazhiren', 'shenshangzhishu', 'huiguxiang', 'tongzhemianju'],
      }
    ]
  },
  {
    id: 'laofuzi',
    name: '老夫子',
    title: '万古长明',
    role: 'warrior',
    difficulty: 2,
    damageType: 'physical',
    strongAgainst: ['libai', 'hanxin', 'guanyu', 'lan'],
    weakAgainst: ['diaochan', 'makeboluo', 'lvbu', 'gongsunli'],
    goodWith: ['daqiao', 'guiguzi', 'zhangfei'],
    builds: [
      {
        name: '单带战士',
        description: '单挑能力强，带线牵制',
        playstyle: 'aggressive',
        coreItems: ['honglindoupeng', 'wujinzhanren', 'bawangchongzhuang'],
        boots: ['dikangzhixue'],
        situational: ['fanjia', 'sunwukongzhiwu', 'mofangnvdou', 'poxiao'],
      }
    ]
  },
  {
    id: 'yingzheng',
    name: '嬴政',
    title: '王者独尊',
    role: 'mage',
    difficulty: 2,
    damageType: 'magic',
    strongAgainst: ['dunshan', 'huangzhong', 'houyi', 'luban'],
    weakAgainst: ['lanlingwang', 'libai', 'hanxin', 'lan', 'guanyu'],
    goodWith: ['zhangfei', 'lianpo', 'niutou'],
    builds: [
      {
        name: '远程消耗',
        description: '超远距离消耗，压制敌方',
        playstyle: 'standard',
        coreItems: ['huixiangzhiqi', 'boshifennuzhizhang', 'xuwushouzhang'],
        boots: ['fashizhixue'],
        situational: ['tianjiazhiren', 'shenshangzhishu', 'tongzhemianju', 'huiguxiang'],
      }
    ]
  },
];

// 便捷查找
export function getHeroById(id: string): Hero | undefined {
  return heroes.find(h => h.id === id);
}

export function getHeroesByRole(role: string): Hero[] {
  return heroes.filter(h => h.role === role);
}
