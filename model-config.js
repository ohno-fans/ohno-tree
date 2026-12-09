/**
 * Mochi Tree 模型配置
 *
 * 修改后刷新网页即可看到效果，不需要改动 index.html。
 * 原项目：xjsbx8/mochi-tree（MIT License）
 */
window.MOCHI_MODEL_CONFIG = {
  // 自定义树上角色透明 PNG；留空字符串可恢复原版角色
  characterImage: './assets/characters/olou-chibi-cutout.png?v=20261209-3',

  // 整棵树的高度、底部半径与灯带螺旋圈数
  treeHeight: 7.15,
  treeRadius: 3.28,
  treeBaseY: 0.18,
  spiralTurns: 6.5,

  // 麻薯角色整体尺寸；建议范围 0.4～0.65
  spriteScale: 0.5,

  // 最多允许挤出的麻薯数量
  maxMochis: 108,

  // 树叶粒子数量。手机想更流畅可改成 16000～20000
  foliageCount: 26500,

  // 初始 64 只麻薯的七层布局：高度比例、数量、相对大小
  mochiTiers: [
    { hNorm: 0.080, count: 15, scale: 1.24 },
    { hNorm: 0.205, count: 13, scale: 1.18 },
    { hNorm: 0.335, count: 11, scale: 1.12 },
    { hNorm: 0.465, count: 9,  scale: 1.06 },
    { hNorm: 0.595, count: 7,  scale: 1.00 },
    { hNorm: 0.720, count: 5,  scale: 0.94 },
    { hNorm: 0.835, count: 4,  scale: 0.88 }
  ]
};
