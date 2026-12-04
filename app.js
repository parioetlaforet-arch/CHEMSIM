

    /* parioetlaforet@Gmail.com  M.morimoto   04_12_2026  */
// ======================================================================
// 【第1章：基盤環境・幾何座標・システム設定 (Environment & Layout)】
// 2D作業キャンバス寸法、グリッド吸着ピッチ、3Dビューア基本定数
// ======================================================================
const CHEM_ENV = {
  GRID_PITCH: 32,
  WORKSPACE_COLS: 50,
  WORKSPACE_ROWS: 50,
  DRAG_THRESHOLD: 10,
  MAX_ATOMS: 120,
  HIT_RADIUS_ATOM: 28,
  HIT_DIST_BOND: 16,
  BASE_DISTANCE_3D: 600,
  NEAR_PLANE_3D: 10,
 ORBIT_RADIUS_3D: 5.5,
  ROTATE_SENSITIVITY: 0.007,
  AUTO_ROTATE_SPEED: 0.008,
  DEFAULT_ROT_X: 0.35,
  DEFAULT_ROT_Y: 0.55
};



// ======================================================================
// 【第2章：元素マスタ・レジストリ ＆ 実在分子辞書 (Elements & Molecule DB)】
// 元素データシート(原子価[手の数]・CPK配色・原子半径)
// および実在分子データベース(パターンB: 実在分子のみ / 3D立体座標付き)
// ======================================================================
const ELEMENTS = {
  H: { symbol: "H", name: "水素", valence: 1, color: "#f8fafc", strokeColor: "#94a3b8", textColor: "#0f172a", radius2D: 16, radius3D: 0.28 },
  C: { symbol: "C", name: "炭素", valence: 4, color: "#334155", strokeColor: "#94a3b8", textColor: "#f8fafc", radius2D: 22, radius3D: 0.48 },
  N: { symbol: "N", name: "窒素", valence: 3, color: "#2563eb", strokeColor: "#93c5fd", textColor: "#f8fafc", radius2D: 21, radius3D: 0.44 },
  O: { symbol: "O", name: "酸素", valence: 2, color: "#dc2626", strokeColor: "#fca5a5", textColor: "#f8fafc", radius2D: 20, radius3D: 0.42 },
  F: { symbol: "F", name: "フッ素", valence: 1, color: "#22c55e", strokeColor: "#86efac", textColor: "#0f172a", radius2D: 18, radius3D: 0.36 },
  P: { symbol: "P", name: "リン", valence: 3, color: "#f97316", strokeColor: "#fdba74", textColor: "#f8fafc", radius2D: 24, radius3D: 0.54 },
  S: { symbol: "S", name: "硫黄", valence: 2, color: "#eab308", strokeColor: "#fef08a", textColor: "#0f172a", radius2D: 23, radius3D: 0.52 },
 Cl: { symbol: "Cl", name: "塩素", valence: 1, color: "#10b981", strokeColor: "#6ee7b7", textColor: "#0f172a", radius2D: 21, radius3D: 0.46 },
  Br: { symbol: "Br", name: "臭素", valence: 1, color: "#991b1b", strokeColor: "#fca5a5", textColor: "#f8fafc", radius2D: 23, radius3D: 0.52 },
  I: { symbol: "I", name: "ヨウ素", valence: 1, color: "#6b21a8", strokeColor: "#d8b4fe", textColor: "#f8fafc", radius2D: 25, radius3D: 0.56 },
 Si: { symbol: "Si", name: "ケイ素", valence: 4, color: "#d97706", strokeColor: "#fcd34d", textColor: "#f8fafc", radius2D: 24, radius3D: 0.54 },
  B: { symbol: "B", name: "ホウ素", valence: 3, color: "#f472b6", strokeColor: "#fbcfe8", textColor: "#0f172a", radius2D: 20, radius3D: 0.43 },
  Na: { symbol: "Na", name: "ナトリウム", valence: 1, color: "#a855f7", strokeColor: "#e9d5ff", textColor: "#f8fafc", radius2D: 25, radius3D: 0.56 },
  Mg: { symbol: "Mg", name: "マグネシウム", valence: 2, color: "#84cc16", strokeColor: "#d9f99d", textColor: "#0f172a", radius2D: 24, radius3D: 0.54 },
 Al: { symbol: "Al", name: "アルミニウム", valence: 3, color: "#94a3b8", strokeColor: "#e2e8f0", textColor: "#0f172a", radius2D: 23, radius3D: 0.52 },
  Ca: { symbol: "Ca", name: "カルシウム", valence: 2, color: "#06b6d4", strokeColor: "#a5f3fc", textColor: "#0f172a", radius2D: 26, radius3D: 0.58 },
  Li: { symbol: "Li", name: "リチウム", valence: 1, color: "#c084fc", strokeColor: "#f3e8ff", textColor: "#0f172a", radius2D: 22, radius3D: 0.48 },
  K: { symbol: "K", name: "カリウム", valence: 1, color: "#7c3aed", strokeColor: "#ddd6fe", textColor: "#f8fafc", radius2D: 27, radius3D: 0.60 },
 Zn: { symbol: "Zn", name: "亜鉛", valence: 2, color: "#6366f1", strokeColor: "#c7d2fe", textColor: "#f8fafc", radius2D: 23, radius3D: 0.52 },
  Ag: { symbol: "Ag", name: "銀", valence: 1, color: "#cbd5e1", strokeColor: "#f8fafc", textColor: "#0f172a", radius2D: 25, radius3D: 0.56 },
  Ti: { symbol: "Ti", name: "チタン", valence: 4, color: "#64748b", strokeColor: "#cbd5e1", textColor: "#f8fafc", radius2D: 24, radius3D: 0.55 },
  Ni: { symbol: "Ni", name: "ニッケル", valence: 2, color: "#10b981", strokeColor: "#a7f3d0", textColor: "#0f172a", radius2D: 23, radius3D: 0.51 },
Cu: { symbol: "Cu", name: "銅", valence: 2, color: "#f97316", strokeColor: "#fed7aa", textColor: "#0f172a", radius2D: 23, radius3D: 0.52 },
  Fe: { symbol: "Fe", name: "鉄", valence: 3, color: "#b45309", strokeColor: "#fde68a", textColor: "#f8fafc", radius2D: 23, radius3D: 0.52 },
  Au: { symbol: "Au", name: "金", valence: 1, color: "#eab308", strokeColor: "#fef08a", textColor: "#0f172a", radius2D: 25, radius3D: 0.57 }
};

const MOLECULE_DB = [

  {
    id: "H2O",
    formula: "H2O",
    name: "水 (Water)",
    geometry: "折れ線形 (結合角 104.5度)",
    signature: "H(O-1)|H(O-1)|O(H-1,H-1)",
    desc: "生命維持の基盤となる万能溶媒だ。酸素の非共有電子対が結合を104.5度に折り曲げたおかげで強い極性が生まれ、氷が水に浮くという稀有な物理特性を獲得している。",
    model3D: {
      atoms: [
        { type: "O", x: 0.00, y: -0.20, z: 0.00 },
        { type: "H", x: 0.76, y: 0.39, z: 0.00 },
        { type: "H", x: -0.76, y: 0.39, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
{
    id: "H2",
    formula: "H2",
    name: "水素 (Hydrogen)",
    geometry: "直線構造 (二原子分子 / 単結合)",
    signature: "H(H-1)|H(H-1)",
    desc: "宇宙で最も多く存在する最も軽い分子だ。2つの水素原子が単結合（約436 kJ/mol）で結ばれており、燃焼すると水のみを生成するため次世代のクリーンエネルギーとして注目されている。",
    model3D: {
      atoms: [
        { type: "H", x: -0.37, y: 0.00, z: 0.00 },
        { type: "H", x: 0.37, y: 0.00, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }
      ]
    }
  },
  {
    id: "N2",
    formula: "N2",
    name: "窒素 (Nitrogen)",
    geometry: "直線構造 (二原子分子 / 三重結合)",
    signature: "N(N-3)|N(N-3)",
    desc: "地球大気の約78%を占める気体だ。2つの窒素原子が極めて強固な三重結合（約945 kJ/mol）で結ばれているため化学的に非常に安定しており、常温ではほとんど反応しない。",
    model3D: {
      atoms: [
        { type: "N", x: -0.55, y: 0.00, z: 0.00 },
        { type: "N", x: 0.55, y: 0.00, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 3 }
      ]
    }
  },
  {
    id: "F2",
    formula: "F2",
    name: "フッ素 (Fluorine)",
    geometry: "直線構造 (二原子分子 / 単結合)",
    signature: "F(F-1)|F(F-1)",
    desc: "淡黄色の気体で、全元素の中で最大の電気陰性度を持つ。孤立電子対同士の反発によりF-F結合が弱く（約155 kJ/mol）切れやすいため、極めて高い反応性と酸化力を示す。",
    model3D: {
      atoms: [
        { type: "F", x: -0.71, y: 0.00, z: 0.00 },
        { type: "F", x: 0.71, y: 0.00, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }
      ]
    }
  },
  {
    id: "Cl2",
    formula: "Cl2",
    name: "塩素 (Chlorine)",
    geometry: "直線構造 (二原子分子 / 単結合)",
    signature: "Cl(Cl-1)|Cl(Cl-1)",
    desc: "黄緑色で刺激臭のある気体だ。強い酸化作用を持ち、水道水の殺菌消毒や漂白剤、塩化ビニル樹脂などの工業原料として幅広く利用される。",
    model3D: {
      atoms: [
        { type: "Cl", x: -0.99, y: 0.00, z: 0.00 },
        { type: "Cl", x: 1.00, y: 0.00, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }
      ]
    }
  },
  {
    id: "Br2",
    formula: "Br2",
    name: "臭素 (Bromine)",
    geometry: "直線構造 (二原子分子 / 単結合)",
    signature: "Br(Br-1)|Br(Br-1)",
    desc: "非金属元素の中で唯一、常温・常圧で液体として存在する赤褐色の分子だ。揮発性が高く、難燃剤や医薬・農薬の中間体合成などに用いられる。",
    model3D: {
      atoms: [
        { type: "Br", x: -1.14, y: 0.00, z: 0.00 },
        { type: "Br", x: 1.14, y: 0.00, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }
      ]
    }
  },
  {
    id: "I2",
    formula: "I2",
    name: "ヨウ素 (Iodine)",
    geometry: "直線構造 (二原子分子 / 単結合)",
    signature: "I(I-1)|I(I-1)",
    desc: "常温では黒紫色の金属光沢を持つ固体で、加熱すると液体を経ずに紫色の気体へ昇華する。デンプンと反応して青紫色を示すヨウ素デンプン反応や、消毒薬・うがい薬として知られる。",
    model3D: {
      atoms: [
        { type: "I", x: -1.33, y: 0.00, z: 0.00 },
        { type: "I", x: 1.34, y: 0.00, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }
      ]
    }
  },
{
    id: "ClF",
    formula: "ClF",
    name: "一フッ化塩素 (Chlorine Monofluoride)",
    geometry: "直線構造 (二原子分子 / 単結合)",
    signature: "Cl(F-1)|F(Cl-1)",
    desc: "塩素とフッ素が結びついた無色の気体だ。ハロゲン間化合物の中で最も軽く、フッ素の強い電気陰性度によって極性を持つ。強力なフッ素化剤・酸化剤として反応する。",
    model3D: {
      atoms: [
        { type: "Cl", x: -0.81, y: 0.00, z: 0.00 },
        { type: "F", x: 0.82, y: 0.00, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }
      ]
    }
  },
  {
    id: "BrF",
    formula: "BrF",
    name: "一フッ化臭素 (Bromine Monofluoride)",
    geometry: "直線構造 (二原子分子 / 単結合)",
    signature: "Br(F-1)|F(Br-1)",
    desc: "臭素とフッ素からなる不安定な赤褐色の化合物だ。常温では不均化反応を起こして三フッ化臭素（BrF3）や臭素単体へ変化しやすいが、強いフッ素化能を持つ。",
    model3D: {
      atoms: [
        { type: "Br", x: -0.88, y: 0.00, z: 0.00 },
        { type: "F", x: 0.88, y: 0.00, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }
      ]
    }
  },
  {
    id: "IF",
    formula: "IF",
    name: "一フッ化ヨウ素 (Iodine Monofluoride)",
    geometry: "直線構造 (二原子分子 / 単結合)",
    signature: "F(I-1)|I(F-1)",
    desc: "ヨウ素とフッ素が結びついた極めて不安定なハロゲン間化合物だ。室温では速やかにヨウ素（I2）と五フッ化ヨウ素（IF5）へ分解するため、極低温下でのみ観測・利用される。",
    model3D: {
      atoms: [
        { type: "I", x: -0.95, y: 0.00, z: 0.00 },
        { type: "F", x: 0.96, y: 0.00, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }
      ]
    }
  },
  {
    id: "BrCl",
    formula: "BrCl",
    name: "一塩化臭素 (Bromine Monochloride)",
    geometry: "直線構造 (二原子分子 / 単結合)",
    signature: "Br(Cl-1)|Cl(Br-1)",
    desc: "臭素と塩素からなる赤黄色の気体（低温では液体）だ。強い酸化力を持ち、工業用の殺菌剤や水処理剤、有機合成における臭素化試薬として利用される。",
    model3D: {
      atoms: [
        { type: "Br", x: -1.07, y: 0.00, z: 0.00 },
        { type: "Cl", x: 1.07, y: 0.00, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }
      ]
    }
  },
  {
    id: "ICl",
    formula: "ICl",
    name: "一塩化ヨウ素 (Iodine Monochloride)",
    geometry: "直線構造 (二原子分子 / 単結合)",
    signature: "Cl(I-1)|I(Cl-1)",
    desc: "常温付近で赤褐色の液体または固体として存在するハロゲン間化合物だ。電気陰性度の差によりヨウ素側が正に帯電しているため、有機合成のヨウ素化試薬や油脂のヨウ素価測定（ウィイス試薬）に使われる。",
    model3D: {
      atoms: [
        { type: "I", x: -1.16, y: 0.00, z: 0.00 },
        { type: "Cl", x: 1.16, y: 0.00, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }
      ]
    }
  },
  {
    id: "IBr",
    formula: "IBr",
    name: "一臭化ヨウ素 (Iodine Monobromide)",
    geometry: "直線構造 (二原子分子 / 単結合)",
    signature: "Br(I-1)|I(Br-1)",
    desc: "ヨウ素と臭素が結びついた暗灰色の結晶（固体）だ。ヨウ素価の測定や有機合成におけるヨウ素化試薬として利用され、水と反応すると分解する性質を持つ。",
    model3D: {
      atoms: [
        { type: "I", x: -1.23, y: 0.00, z: 0.00 },
        { type: "Br", x: 1.24, y: 0.00, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }
      ]
    }
  },
{
    id: "HCN",
    formula: "HCN",
    name: "シアン化水素 (Hydrogen Cyanide)",
    geometry: "直線構造 (結合角 180度)",
    signature: "C(H-1,N-3)|H(C-1)|N(C-3)",
    desc: "炭素と窒素が強固な三重結合で結ばれた直線分子だ。極めて強い毒性を持つ一方、原始地球でのアミノ酸や核酸塩基の生成（化学進化）において重要な出発物質になったと考えられている。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.00, z: 0.00 },
        { type: "H", x: -1.07, y: 0.00, z: 0.00 },
        { type: "N", x: 1.15, y: 0.00, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 3 }
      ]
    }
  },
  {
    id: "COS",
    formula: "COS",
    name: "硫化カルボニル (Carbonyl Sulfide)",
    geometry: "直線構造 (結合角 180度)",
    signature: "C(O-2,S-2)|O(C-2)|S(C-2)",
    desc: "二酸化炭素（CO2）の酸素1つを硫黄に置き換えた直線分子だ。大気中に最も多く存在する硫黄化合物であり、火山ガスや海洋から放出されて成層圏のエアロゾル形成に関与している。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.00, z: 0.00 },
        { type: "O", x: -1.16, y: 0.00, z: 0.00 },
        { type: "S", x: 1.56, y: 0.00, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 2 }
      ]
    }
  },
  {
    id: "OF2",
    formula: "OF2",
    name: "二フッ化酸素 (Oxygen Difluoride)",
    geometry: "折れ線構造 (結合角 103.3度)",
    signature: "F(O-1)|F(O-1)|O(F-1,F-1)",
    desc: "水（H2O）の水素をすべてフッ素に置き換えた折れ線分子だ。フッ素の方が酸素より電気陰性度が高いため酸素の酸化数が+2という珍しい状態になり、極めて強い酸化力を示す。",
    model3D: {
      atoms: [
        { type: "O", x: 0.00, y: 0.44, z: 0.00 },
        { type: "F", x: -1.10, y: -0.43, z: 0.00 },
        { type: "F", x: 1.10, y: -0.43, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "Cl2O",
    formula: "Cl2O",
    name: "一酸化二塩素 (Dichlorine Monoxide)",
    geometry: "折れ線構造 (結合角 110.9度)",
    signature: "Cl(O-1)|Cl(O-1)|O(Cl-1,Cl-1)",
    desc: "酸素の両側に塩素が結びついた黄褐色の気体だ。水に溶けると次亜塩素酸（HOCl）を生成する酸無水物であり、漂白剤や殺菌剤の原料として工業的に利用される。",
    model3D: {
      atoms: [
        { type: "O", x: 0.00, y: 0.48, z: 0.00 },
        { type: "Cl", x: -1.40, y: -0.48, z: 0.00 },
        { type: "Cl", x: 1.40, y: -0.48, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "HOCl",
    formula: "HOCl",
    name: "次亜塩素酸 (Hypochlorous Acid)",
    geometry: "折れ線構造 (結合角 103度)",
    signature: "Cl(O-1)|H(O-1)|O(Cl-1,H-1)",
    desc: "水（H2O）の水素1つを塩素に置き換えた構造を持つ弱酸だ。強い酸化作用による殺菌・漂白効果を持ち、水道水の消毒や白血球が体内で病原体を攻撃する際にも生成される。",
    model3D: {
      atoms: [
        { type: "O", x: 0.00, y: 0.40, z: 0.00 },
        { type: "H", x: -0.76, y: -0.20, z: 0.00 },
        { type: "Cl", x: 1.32, y: -0.66, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "SCl2",
    formula: "SCl2",
    name: "二塩化硫黄 (Sulfur Dichloride)",
    geometry: "折れ線構造 (結合角 102.7度)",
    signature: "Cl(S-1)|Cl(S-1)|S(Cl-1,Cl-1)",
    desc: "硫化水素（H2S）の水素を塩素に置き換えた桜赤色の液体だ。ゴムの加硫（弾力性を高める処理）や有機硫黄化合物の合成試薬として広く利用される。",
    model3D: {
      atoms: [
        { type: "S", x: 0.00, y: 0.62, z: 0.00 },
        { type: "Cl", x: -1.57, y: -0.63, z: 0.00 },
        { type: "Cl", x: 1.57, y: -0.63, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
{
    id: "NOCl",
    formula: "NOCl",
    name: "塩化ニトロシル (Nitrosyl Chloride)",
    geometry: "折れ線構造 (結合角 113.3度)",
    signature: "Cl(N-1)|N(Cl-1,O-2)|O(N-2)",
    desc: "濃塩酸と濃硝酸を混ぜた「王水」が金や白金を溶かす際に発生する黄色の気体だ。窒素と酸素の二重結合（N=O）に塩素が結びついた折れ線構造を持ち、強い酸化力を示す。",
    model3D: {
      atoms: [
        { type: "N", x: 0.00, y: 0.35, z: 0.00 },
        { type: "O", x: -0.95, y: -0.28, z: 0.00 },
        { type: "Cl", x: 1.65, y: -0.73, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "NOF",
    formula: "NOF",
    name: "フッ化ニトロシル (Nitrosyl Fluoride)",
    geometry: "折れ線構造 (結合角 110度)",
    signature: "F(N-1)|N(F-1,O-2)|O(N-2)",
    desc: "窒素・酸素・フッ素からなる無色の気体だ。極めて反応性が高く、金属や非金属を激しくフッ素化・酸化する性質を持つため、ロケット推進剤の酸化剤として研究された歴史がある。",
    model3D: {
      atoms: [
        { type: "N", x: 0.00, y: 0.35, z: 0.00 },
        { type: "O", x: -0.93, y: -0.31, z: 0.00 },
        { type: "F", x: 1.25, y: -0.51, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "ClCN",
    formula: "ClCN",
    name: "塩化シアン (Cyanogen Chloride)",
    geometry: "直線構造 (結合角 180度)",
    signature: "C(Cl-1,N-3)|Cl(C-1)|N(C-3)",
    desc: "シアン化水素（HCN）の水素を塩素に置き換えた直線分子だ。擬ハロゲン化合物の一種であり、農薬や樹脂原料となる塩化シアヌルの工業的な中間体として合成される。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.00, z: 0.00 },
        { type: "Cl", x: -1.63, y: 0.00, z: 0.00 },
        { type: "N", x: 1.16, y: 0.00, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 3 }
      ]
    }
  },
  {
    id: "SF2",
    formula: "SF2",
    name: "二フッ化硫黄 (Sulfur Difluoride)",
    geometry: "折れ線構造 (結合角 98度)",
    signature: "F(S-1)|F(S-1)|S(F-1,F-1)",
    desc: "硫黄に2つのフッ素が結びついた折れ線分子だ。非常に不安定で、常温では速やかに二量化・分解して二フッ化二硫黄（S2F2）や四フッ化硫黄（SF4）へ変化しやすい過渡的な分子として知られる。",
    model3D: {
      atoms: [
        { type: "S", x: 0.00, y: 0.52, z: 0.00 },
        { type: "F", x: -1.20, y: -0.52, z: 0.00 },
        { type: "F", x: 1.20, y: -0.52, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },






  {
    id: "CH4",
    formula: "CH4",
    name: "メタン (Methane)",
    geometry: "正四面体構造 (結合角 109.5度)",
    signature: "C(H-1,H-1,H-1,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "都市ガスの主成分であり、最もシンプルな炭化水素だ。完全な正四面体の対称性ゆえ極性はゼロだが、実は二酸化炭素の約25倍もの温室効果を持つ一面がある。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.00, z: 0.00 },
        { type: "H", x: 0.63, y: 0.63, z: 0.63 },
        { type: "H", x: -0.63, y: -0.63, z: 0.63 },
        { type: "H", x: -0.63, y: 0.63, z: -0.63 },
        { type: "H", x: 0.63, y: -0.63, z: -0.63 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },
 {
    id: "CH2CL2",
    formula: "CH2Cl2",
    name: "ジクロロメタン (Dichloromethane)",
    geometry: "歪んだ四面体構造 (極性ハロゲン化アルキル)",
    signature: "C(Cl-1,Cl-1,H-1,H-1)|Cl(C-1)|Cl(C-1)|H(C-1)|H(C-1)",
    desc: "医薬品精製や塗料剥離剤として重宝される低沸点溶媒だ。水より重く燃えにくい性質を持ち、かつてはコーヒー豆からカフェインだけを抽出するデカフェ処理にも利用されていた。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.15, z: 0.00 },
        { type: "Cl", x: 1.45, y: -0.82, z: 0.00 },
        { type: "Cl", x: -1.45, y: -0.82, z: 0.00 },
        { type: "H", x: 0.00, y: 0.80, z: 0.89 },
        { type: "H", x: 0.00, y: 0.80, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },


{
id: "CHCl3",
    formula: "CHCl3",
    name: "トリクロロメタン / クロロホルム (Chloroform)",
    geometry: "歪んだ四面体構造 (C3v対称)",
    signature: "C(Cl-1,Cl-1,Cl-1,H-1)|Cl(C-1)|Cl(C-1)|Cl(C-1)|H(C-1)",
    desc: "メタンの水素3つが塩素に置き換わった分子で、クロロホルムの名で広く知られる有機溶媒だ。3つの塩素原子が電子を引き寄せるため分子全体に極性が生じ、水より重く揮発しやすい性質を持つ。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.00, z: 0.00 },
        { type: "H", x: 0.63, y: 0.63, z: 0.63 },
        { type: "Cl", x: -1.02, y: -1.02, z: 1.02 },
        { type: "Cl", x: -1.02, y: 1.02, z: -1.02 },
        { type: "Cl", x: 1.02, y: -1.02, z: -1.02 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "CCl4",
    formula: "CCl4",
    name: "テトラクロロメタン / 四塩化炭素 (Carbon Tetrachloride)",
    geometry: "正四面体構造 (結合角 109.5度)",
    signature: "C(Cl-1,Cl-1,Cl-1,Cl-1)|Cl(C-1)|Cl(C-1)|Cl(C-1)|Cl(C-1)",
    desc: "メタンの水素4つすべてが塩素に置き換わった分子だ。個々のC-Cl結合には強い極性があるものの、正四面体の完全な対称配置によって打ち消し合うため、メタンと同じく分子全体では無極性に戻る。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.00, z: 0.00 },
        { type: "Cl", x: 1.02, y: 1.02, z: 1.02 },
        { type: "Cl", x: -1.02, y: -1.02, z: 1.02 },
        { type: "Cl", x: -1.02, y: 1.02, z: -1.02 },
        { type: "Cl", x: 1.02, y: -1.02, z: -1.02 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },
{
    id: "CH3F",
    formula: "CH3F",
    name: "フルオロメタン (Fluoromethane)",
    geometry: "歪んだ四面体構造 (C3v対称)",
    signature: "C(F-1,H-1,H-1,H-1)|F(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "メタンの水素1つがフッ素に置き換わった気体分子だ。強固なC-F結合を持ち、フッ素の高い電気陰性度によって分子全体に強い極性が生じる。半導体のエッチングガスなどに利用される。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.00, z: 0.00 },
        { type: "F", x: 0.80, y: 0.80, z: 0.80 },
        { type: "H", x: -0.63, y: -0.63, z: 0.63 },
        { type: "H", x: -0.63, y: 0.63, z: -0.63 },
        { type: "H", x: 0.63, y: -0.63, z: -0.63 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "CH2F2",
    formula: "CH2F2",
    name: "ジフルオロメタン (Difluoromethane)",
    geometry: "歪んだ四面体構造 (C2v対称)",
    signature: "C(F-1,F-1,H-1,H-1)|F(C-1)|F(C-1)|H(C-1)|H(C-1)",
    desc: "メタンの水素2つがフッ素に置き換わった分子で、冷媒（HFC-32 / R-32）としてエアコンなどに広く使われている。オゾン層を破壊しない代替フロンとして実用化されている。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.00, z: 0.00 },
        { type: "F", x: 0.80, y: 0.80, z: 0.80 },
        { type: "F", x: -0.80, y: -0.80, z: 0.80 },
        { type: "H", x: -0.63, y: 0.63, z: -0.63 },
        { type: "H", x: 0.63, y: -0.63, z: -0.63 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "CHF3",
    formula: "CHF3",
    name: "トリフルオロメタン / フルオロホルム (Fluoroform)",
    geometry: "歪んだ四面体構造 (C3v対称)",
    signature: "C(F-1,F-1,F-1,H-1)|F(C-1)|F(C-1)|F(C-1)|H(C-1)",
    desc: "メタンの水素3つがフッ素に置き換わった分子だ。クロロホルムのフッ素版にあたり、非常に安定で不燃性だが、極めて高い温室効果係数を持つため排出管理が重視される。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.00, z: 0.00 },
        { type: "H", x: 0.63, y: 0.63, z: 0.63 },
        { type: "F", x: -0.80, y: -0.80, z: 0.80 },
        { type: "F", x: -0.80, y: 0.80, z: -0.80 },
        { type: "F", x: 0.80, y: -0.80, z: -0.80 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },
 {
    id: "CH3Br",
    formula: "CH3Br",
    name: "ブロモメタン / 臭化メチル (Bromomethane)",
    geometry: "歪んだ四面体構造 (C3v対称)",
    signature: "Br(C-1)|C(Br-1,H-1,H-1,H-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "メタンの水素1つが臭素に置き換わったハロゲン化アルキルだ。C-Br結合はC-ClやC-Fより長く切れやすいため反応性が高く、有機合成の中間体などとして知られる。オゾン層破壊物質としてモントリオール議定書で規制対象となっている。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.00, z: 0.00 },
        { type: "Br", x: 1.12, y: 1.12, z: 1.12 },
        { type: "H", x: -0.63, y: -0.63, z: 0.63 },
        { type: "H", x: -0.63, y: 0.63, z: -0.63 },
        { type: "H", x: 0.63, y: -0.63, z: -0.63 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },
{
    id: "CH2Br2",
    formula: "CH2Br2",
    name: "ジブロモメタン / 臭化メチレン (Dibromomethane)",
    geometry: "歪んだ四面体構造 (C2v対称)",
    signature: "Br(C-1)|Br(C-1)|C(Br-1,Br-1,H-1,H-1)|H(C-1)|H(C-1)",
    desc: "メタンの水素2つが臭素に置き換わった無色の液体だ。重い臭素原子を2つ持つため密度が水の約2.5倍と非常に高く、有機合成の試薬や溶媒として利用される。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.00, z: 0.00 },
        { type: "Br", x: 1.12, y: 1.12, z: 1.12 },
        { type: "Br", x: -1.12, y: -1.12, z: 1.12 },
        { type: "H", x: -0.63, y: 0.63, z: -0.63 },
        { type: "H", x: 0.63, y: -0.63, z: -0.63 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },
{
    id: "CHBr3",
    formula: "CHBr3",
    name: "トリブロモメタン / ブロモホルム (Bromoform)",
    geometry: "歪んだ四面体構造 (C3v対称)",
    signature: "Br(C-1)|Br(C-1)|Br(C-1)|C(Br-1,Br-1,Br-1,H-1)|H(C-1)",
    desc: "メタンの水素3つが臭素に置き換わった無色の液体だ。クロロホルムの臭素版にあたり、密度が約2.89 g/cm3と極めて高いため、鉱物の比重選別用の重液や有機合成の試薬として利用される。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.00, z: 0.00 },
        { type: "H", x: 0.63, y: 0.63, z: 0.63 },
        { type: "Br", x: -1.12, y: -1.12, z: 1.12 },
        { type: "Br", x: -1.12, y: 1.12, z: -1.12 },
        { type: "Br", x: 1.12, y: -1.12, z: -1.12 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "CBr4",
    formula: "CBr4",
    name: "テトラブロモメタン / 四臭化炭素 (Carbon Tetrabromide)",
    geometry: "正四面体構造 (結合角 109.5度)",
    signature: "Br(C-1)|Br(C-1)|Br(C-1)|Br(C-1)|C(Br-1,Br-1,Br-1,Br-1)",
    desc: "メタンの水素すべてが臭素に置き換わった分子だ。分子量が非常に大きいため常温では無色の結晶（固体）として存在し、正四面体の完全な対称性により分子全体としては無極性となる。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.00, z: 0.00 },
        { type: "Br", x: 1.12, y: 1.12, z: 1.12 },
        { type: "Br", x: -1.12, y: -1.12, z: 1.12 },
        { type: "Br", x: -1.12, y: 1.12, z: -1.12 },
        { type: "Br", x: 1.12, y: -1.12, z: -1.12 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },
{
    id: "CH3I",
    formula: "CH3I",
    name: "ヨードメタン / ヨウ化メチル (Iodomethane)",
    geometry: "歪んだ四面体構造 (C3v対称)",
    signature: "C(H-1,H-1,H-1,I-1)|H(C-1)|H(C-1)|H(C-1)|I(C-1)",
    desc: "メタンの水素1つがヨウ素に置き換わった無色の液体だ。C-I結合はハロゲン化アルキルの中で最も長く切れやすいため、有機合成でメチル基を導入する（メチル化）試薬として重宝される。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.00, z: 0.00 },
        { type: "I", x: 1.24, y: 1.24, z: 1.24 },
        { type: "H", x: -0.63, y: -0.63, z: 0.63 },
        { type: "H", x: -0.63, y: 0.63, z: -0.63 },
        { type: "H", x: 0.63, y: -0.63, z: -0.63 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "CH2I2",
    formula: "CH2I2",
    name: "ジヨードメタン / ヨウ化メチレン (Diiodomethane)",
    geometry: "歪んだ四面体構造 (C2v対称)",
    signature: "C(H-1,H-1,I-1,I-1)|H(C-1)|H(C-1)|I(C-1)|I(C-1)",
    desc: "メタンの水素2つがヨウ素に置き換わった液体だ。密度が約3.32 g/cm3と非常に高く屈折率も大きいため、宝石の鑑別や鉱物の比重選別用の重液として利用される。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.00, z: 0.00 },
        { type: "I", x: 1.24, y: 1.24, z: 1.24 },
        { type: "I", x: -1.24, y: -1.24, z: 1.24 },
        { type: "H", x: -0.63, y: 0.63, z: -0.63 },
        { type: "H", x: 0.63, y: -0.63, z: -0.63 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "CHI3",
    formula: "CHI3",
    name: "トリヨードメタン / ヨードホルム (Iodoform)",
    geometry: "歪んだ四面体構造 (C3v対称)",
    signature: "C(H-1,I-1,I-1,I-1)|H(C-1)|I(C-1)|I(C-1)|I(C-1)",
    desc: "特有の臭気を持つ黄色い結晶（固体）だ。高校化学でも有名な「ヨードホルム反応」の生成物であり、かつては殺菌・消毒薬としても広く使われていた。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.00, z: 0.00 },
        { type: "H", x: 0.63, y: 0.63, z: 0.63 },
        { type: "I", x: -1.24, y: -1.24, z: 1.24 },
        { type: "I", x: -1.24, y: 1.24, z: -1.24 },
        { type: "I", x: 1.24, y: -1.24, z: -1.24 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "CI4",
    formula: "CI4",
    name: "テトラヨードメタン / 四ヨウ化炭素 (Carbon Tetraiodide)",
    geometry: "正四面体構造 (結合角 109.5度)",
    signature: "C(I-1,I-1,I-1,I-1)|I(C-1)|I(C-1)|I(C-1)|I(C-1)",
    desc: "メタンの水素すべてが巨大なヨウ素原子に置き換わった暗赤色の結晶だ。正四面体の対称性を持つが、周囲のヨウ素同士が立体的に混み合っているため熱や光で分解しやすい性質を持つ。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.00, z: 0.00 },
        { type: "I", x: 1.24, y: 1.24, z: 1.24 },
        { type: "I", x: -1.24, y: -1.24, z: 1.24 },
        { type: "I", x: -1.24, y: 1.24, z: -1.24 },
        { type: "I", x: 1.24, y: -1.24, z: -1.24 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },








  {
    id: "NH3",
    formula: "NH3",
    name: "アンモニア (Ammonia)",
    geometry: "三角錐形 (結合角 107.0度)",
    signature: "H(N-1)|H(N-1)|H(N-1)|N(H-1,H-1,H-1)",
    desc: "化学肥料や医薬品の出発点となる極めて重要な窒素源だ。20世紀初頭にこの分子を空気と水素から大量合成する技術が確立され、人類の食糧生産は劇的に拡大した。",
    model3D: {
      atoms: [
        { type: "N", x: 0.00, y: -0.25, z: 0.00 },
        { type: "H", x: 0.94, y: 0.15, z: 0.00 },
        { type: "H", x: -0.47, y: 0.15, z: 0.81 },
        { type: "H", x: -0.47, y: 0.15, z: -0.81 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 }
      ]
    }
  },
{
    id: "BF3",
    formula: "BF3",
    name: "三フッ化ホウ素 (Boron Trifluoride)",
    geometry: "平面三角形構造 (結合角 120度)",
    signature: "B(F-1,F-1,F-1)|F(B-1)|F(B-1)|F(B-1)",
    desc: "ホウ素を中心に3つのフッ素が正三角形に並ぶ無色の気体だ。中心のホウ素はオクテット則に電子が2個足りないため、電子対を受け取りやすい強力なルイス酸として有機合成の触媒に広く使われる。",
    model3D: {
      atoms: [
        { type: "B", x: 0.00, y: 0.00, z: 0.00 },
        { type: "F", x: 0.00, y: 1.31, z: 0.00 },
        { type: "F", x: -1.13, y: -0.66, z: 0.00 },
        { type: "F", x: 1.13, y: -0.66, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 }
      ]
    }
  },
  {
    id: "BCl3",
    formula: "BCl3",
    name: "三塩化ホウ素 (Boron Trichloride)",
    geometry: "平面三角形構造 (結合角 120度)",
    signature: "B(Cl-1,Cl-1,Cl-1)|Cl(B-1)|Cl(B-1)|Cl(B-1)",
    desc: "ホウ素と塩素からなる平面三角形の分子だ。BF3と同様に強いルイス酸性を示し、半導体製造におけるアルミニウム配線のドライエッチングガスや有機合成試薬として利用される。",
    model3D: {
      atoms: [
        { type: "B", x: 0.00, y: 0.00, z: 0.00 },
        { type: "Cl", x: 0.00, y: 1.74, z: 0.00 },
        { type: "Cl", x: -1.51, y: -0.87, z: 0.00 },
        { type: "Cl", x: 1.51, y: -0.87, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 }
      ]
    }
  },
  {
    id: "NF3",
    formula: "NF3",
    name: "三フッ化窒素 (Nitrogen Trifluoride)",
    geometry: "三角錐構造 (結合角 102.2度)",
    signature: "F(N-1)|F(N-1)|F(N-1)|N(F-1,F-1,F-1)",
    desc: "アンモニアの水素をすべてフッ素に置き換えた三角錐分子だ。半導体や液晶パネル製造装置のクリーニングガスとして重要だが、極めて強い温室効果を持つため排出管理が厳格に行われている。",
    model3D: {
      atoms: [
        { type: "N", x: 0.00, y: 0.45, z: 0.00 },
        { type: "F", x: 0.00, y: -0.25, z: 1.18 },
        { type: "F", x: -1.02, y: -0.25, z: -0.59 },
        { type: "F", x: 1.02, y: -0.25, z: -0.59 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 }
      ]
    }
  },
  {
    id: "PF3",
    formula: "PF3",
    name: "三フッ化リン (Phosphorus Trifluoride)",
    geometry: "三角錐構造 (結合角 97.7度)",
    signature: "F(P-1)|F(P-1)|F(P-1)|P(F-1,F-1,F-1)",
    desc: "リンとフッ素からなる無色の気体だ。一酸化炭素（CO）に似た電子受容性を持つため、遷移金属錯体の配位子として金属カルボニルに匹敵する安定な錯体を形成する。",
    model3D: {
      atoms: [
        { type: "P", x: 0.00, y: 0.55, z: 0.00 },
        { type: "F", x: 0.00, y: -0.32, z: 1.30 },
        { type: "F", x: -1.13, y: -0.32, z: -0.65 },
        { type: "F", x: 1.13, y: -0.32, z: -0.65 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 }
      ]
    }
  },
  {
    id: "PBr3",
    formula: "PBr3",
    name: "三臭化リン (Phosphorus Tribromide)",
    geometry: "三角錐構造 (結合角 101度)",
    signature: "Br(P-1)|Br(P-1)|Br(P-1)|P(Br-1,Br-1,Br-1)",
    desc: "リンに3つの臭素が結びついた無色の液体だ。水と激しく反応して発煙する性質があり、有機合成においてアルコールの水酸基（-OH）を臭素（-Br）へ変換する臭素化試薬として定番の化合物だ。",
    model3D: {
      atoms: [
        { type: "P", x: 0.00, y: 0.72, z: 0.00 },
        { type: "Br", x: 0.00, y: -0.42, z: 1.90 },
        { type: "Br", x: -1.65, y: -0.42, z: -0.95 },
        { type: "Br", x: 1.65, y: -0.42, z: -0.95 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 }
      ]
    }
  },
  {
    id: "COF2",
    formula: "COF2",
    name: "フッ化カルボニル (Carbonyl Fluoride)",
    geometry: "平面三角形構造 (C2v対称)",
    signature: "C(F-1,F-1,O-2)|F(C-1)|F(C-1)|O(C-2)",
    desc: "ホルムアルデヒドの水素をすべてフッ素に置き換えた平面分子だ。フッ素系樹脂の高温分解などで生じることがあり、水と反応すると速やかに二酸化炭素とフッ化水素へ分解する。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.00, z: 0.00 },
        { type: "O", x: 0.00, y: 1.17, z: 0.00 },
        { type: "F", x: -1.07, y: -0.77, z: 0.00 },
        { type: "F", x: 1.07, y: -0.77, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 }
      ]
    }
  },
  {
    id: "H2S2",
    formula: "H2S2",
    name: "二硫化水素 (Hydrogen Disulfide)",
    geometry: "ねじれ鎖状構造 (二面角 約90度)",
    signature: "H(S-1)|H(S-1)|S(H-1,S-1)|S(H-1,S-1)",
    desc: "過酸化水素（H2O2）の酸素を硫黄に置き換えた黄色の液体だ。2つの硫黄が単結合でつながり、本を開いたような約90度のねじれ立体配置をとる。常温では硫化水素と硫黄へ徐々に分解しやすい。",
    model3D: {
      atoms: [
        { type: "S", x: -1.03, y: 0.00, z: 0.00 },
        { type: "S", x: 1.03, y: 0.00, z: 0.00 },
        { type: "H", x: -1.08, y: 1.35, z: 0.00 },
        { type: "H", x: 1.08, y: 0.00, z: 1.35 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 3, order: 1 }
      ]
    }
  },
  {
    id: "S2Cl2",
    formula: "S2Cl2",
    name: "一塩化硫黄 (Disulfur Dichloride)",
    geometry: "ねじれ鎖状構造 (二面角 約85度)",
    signature: "Cl(S-1)|Cl(S-1)|S(Cl-1,S-1)|S(Cl-1,S-1)",
    desc: "二硫化水素の水素を塩素に置き換えた黄赤色の液体だ。過酸化水素型のねじれ構造を持ち、ゴムの冷加硫や硫黄を含む有機化合物の合成試薬として工業的に利用される。",
    model3D: {
      atoms: [
        { type: "S", x: -0.97, y: 0.00, z: 0.00 },
        { type: "S", x: 0.97, y: 0.00, z: 0.00 },
        { type: "Cl", x: -1.58, y: 1.98, z: 0.00 },
        { type: "Cl", x: 1.58, y: 0.17, z: 1.97 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 3, order: 1 }
      ]
    }
  },
  {
    id: "C2N2",
    formula: "C2N2",
    name: "ジシアン (Cyanogen)",
    geometry: "直線構造 (結合角 180度)",
    signature: "C(C-1,N-3)|C(C-1,N-3)|N(C-3)|N(C-3)",
    desc: "2つのシアノ基（-CN）が単結合で結びついた対称な直線分子だ。ハロゲン単体に似た反応性を示す「擬ハロゲン」の代表格であり、酸素と混ぜて燃やすと約4500度を超える極めて高温の炎を生じる。",
    model3D: {
      atoms: [
        { type: "C", x: -0.69, y: 0.00, z: 0.00 },
        { type: "C", x: 0.69, y: 0.00, z: 0.00 },
        { type: "N", x: -1.85, y: 0.00, z: 0.00 },
        { type: "N", x: 1.85, y: 0.00, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 3 },
        { from: 1, to: 3, order: 3 }
      ]
    }
  },


{
    id: "O2",
    formula: "O2",
    name: "酸素 (Oxygen)",
    geometry: "直線構造 (二原子分子 / 二重結合)",
    signature: "O(O-2)|O(O-2)",
    desc: "2つの酸素原子が強固な二重結合（約498 kJ/mol）で結ばれた分子だ。地球大気の約21%を占めて好気性生物の呼吸を支える一方、分子軌道上に不対電子を持つため常磁性（磁石に引かれる性質）を示す。",
    model3D: {
      atoms: [
        { type: "O", x: -0.60, y: 0.00, z: 0.00 },
        { type: "O", x: 0.61, y: 0.00, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 }
      ]
    }
  },


  {
    id: "CO2",
    formula: "CO2",
    name: "二酸化炭素 (Carbon Dioxide)",
    geometry: "直線形 (結合角 180.0度)",
    signature: "C(O-2,O-2)|O(C-2)|O(C-2)",
    desc: "植物の光合成に不可欠な炭素の循環媒体だ。個々のC=O結合は強い極性を持つが、180度の直線配置が双極子を完全に打ち消すため、分子全体では無極性となる。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.00, z: 0.00 },
        { type: "O", x: -1.16, y: 0.00, z: 0.00 },
        { type: "O", x: 1.16, y: 0.00, z: 0.00 }
      ],
     bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 2 }
      ]
    }
  },
  {
    id: "B3N3H6",
    formula: "B3N3H6",
    name: "ボラジン (Borazine)",
    geometry: "正六角形平面構造 (無機ベンゼン)",
    signature: "B(H-1,N-1,N-1)|B(H-1,N-1,N-1)|B(H-1,N-1,N-1)|H(B-1)|H(B-1)|H(B-1)|H(N-1)|H(N-1)|H(N-1)|N(B-1,B-1,H-1)|N(B-1,B-1,H-1)|N(B-1,B-1,H-1)",
    desc: "ホウ素(B)と窒素(N)が交互に六員環を作る「無機ベンゼン」だ。ベンゼンと全く同じ等電子構造と平面対称性を持ちながら、B-N間の極性ゆえに反応性は大きく異なる。",
    model3D: {
      atoms: [
        { type: "B", x: 1.43, y: -0.00, z: 0.00 },
        { type: "N", x: 0.72, y: 1.24, z: 0.00 },
        { type: "B", x: -0.71, y: 1.24, z: 0.00 },
        { type: "N", x: -1.43, y: 0.00, z: 0.00 },
        { type: "B", x: -0.72, y: -1.24, z: 0.00 },
        { type: "N", x: 0.72, y: -1.24, z: 0.00 },
        { type: "H", x: 2.52, y: -0.00, z: 0.00 },
        { type: "H", x: 1.26, y: 2.18, z: 0.00 },
        { type: "H", x: -1.26, y: 2.18, z: 0.00 },
        { type: "H", x: -2.52, y: 0.00, z: 0.00 },
        { type: "H", x: -1.26, y: -2.18, z: 0.00 },
        { type: "H", x: 1.26, y: -2.18, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 1, to: 7, order: 1 },
        { from: 2, to: 3, order: 1 },
        { from: 2, to: 8, order: 1 },
        { from: 3, to: 4, order: 1 },
        { from: 3, to: 9, order: 1 },
        { from: 4, to: 5, order: 1 },
        { from: 4, to: 10, order: 1 },
        { from: 5, to: 0, order: 1 },
        { from: 5, to: 11, order: 1 }
      ]
    }
  },
  {
    id: "SiC4H12",
    formula: "C4H12Si",
    name: "テトラメチルシラン (TMS)",
    geometry: "正四面体構造 (ケイ素中心対称)",
    signature: "C(H-1,H-1,H-1,Si-1)|C(H-1,H-1,H-1,Si-1)|C(H-1,H-1,H-1,Si-1)|C(H-1,H-1,H-1,Si-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|Si(C-1,C-1,C-1,C-1)",
    desc: "核磁気共鳴(NMR)スペクトルで化学シフト0.00ppmの基準物質として使われる有機ケイ素化合物だ。ケイ素の低い電気陰性度により12個の水素が強く遮蔽されている。",
    model3D: {
      atoms: [
        { type: "Si", x: -0.00, y: 0.00, z: 0.00 },
        { type: "C", x: 1.08, y: 1.08, z: 1.08 },
        { type: "H", x: 1.71, y: 1.71, z: 0.45 },
        { type: "H", x: 1.71, y: 0.45, z: 1.71 },
        { type: "H", x: 0.45, y: 1.71, z: 1.71 },
        { type: "C", x: -1.08, y: -1.08, z: 1.08 },
        { type: "H", x: -1.71, y: -1.71, z: 0.45 },
        { type: "H", x: -0.45, y: -1.71, z: 1.71 },
        { type: "H", x: -1.71, y: -0.45, z: 1.71 },
        { type: "C", x: -1.08, y: 1.08, z: -1.08 },
        { type: "H", x: -1.71, y: 0.45, z: -1.71 },
        { type: "H", x: -0.45, y: 1.71, z: -1.71 },
        { type: "H", x: -1.71, y: 1.71, z: -0.45 },
        { type: "C", x: 1.08, y: -1.08, z: -1.08 },
        { type: "H", x: 0.45, y: -1.71, z: -1.71 },
        { type: "H", x: 1.71, y: -0.45, z: -1.71 },
        { type: "H", x: 1.71, y: -1.71, z: -0.45 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 1, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 },
        { from: 5, to: 6, order: 1 },
        { from: 5, to: 7, order: 1 },
        { from: 5, to: 8, order: 1 },
        { from: 0, to: 9, order: 1 },
        { from: 9, to: 10, order: 1 },
        { from: 9, to: 11, order: 1 },
        { from: 9, to: 12, order: 1 },
        { from: 0, to: 13, order: 1 },
        { from: 13, to: 14, order: 1 },
        { from: 13, to: 15, order: 1 },
        { from: 13, to: 16, order: 1 }
      ]
    }
  },
  {
    id: "C2HBrClF3",
    formula: "C2HBrClF3",
    name: "ハロタン (Halothane)",
    geometry: "エタン型四面体構造 (不斉炭素含有)",
    signature: "Br(C-1)|C(Br-1,C-1,Cl-1,H-1)|C(C-1,F-1,F-1,F-1)|Cl(C-1)|F(C-1)|F(C-1)|F(C-1)|H(C-1)",
    desc: "炭素・水素・フッ素・塩素・臭素の5元素が1分子に同居する吸入麻酔薬だ。強いC-F結合が分子全体の化学的安定性を高め、医療現場に革命をもたらした。",
    model3D: {
      atoms: [
        { type: "C", x: -0.77, y: 0.08, z: 0.00 },
        { type: "C", x: 0.75, y: 0.08, z: 0.00 },
        { type: "F", x: -1.26, y: 1.32, z: 0.00 },
        { type: "F", x: -1.26, y: -0.54, z: 1.07 },
        { type: "F", x: -1.26, y: -0.54, z: -1.07 },
        { type: "H", x: 1.14, y: 1.10, z: 0.00 },
        { type: "Cl", x: 1.34, y: -0.74, z: 1.42 },
        { type: "Br", x: 1.34, y: -0.74, z: -1.42 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 1, to: 7, order: 1 }
      ]
    }
  },
  {
    id: "PC3H9",
    formula: "C3H9P",
    name: "トリメチルホスフィン (Trimethylphosphine)",
    geometry: "三角錐形 (リン中心 + メチル基x3)",
    signature: "C(H-1,H-1,H-1,P-1)|C(H-1,H-1,H-1,P-1)|C(H-1,H-1,H-1,P-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|P(C-1,C-1,C-1)",
    desc: "3価のリン原子に3つのメチル基が結合した有機リン配位子だ。リンの非共有電子対が金属触媒へ強く配位するため、現代のクロスカップリング反応を支える重要試薬となっている。",
    model3D: {
      atoms: [
        { type: "P", x: 0.00, y: 0.73, z: -0.00 },
        { type: "C", x: 1.65, y: -0.07, z: -0.00 },
        { type: "H", x: 1.36, y: 0.38, z: -0.80 },
        { type: "H", x: 2.50, y: -0.92, z: -0.00 },
        { type: "H", x: 1.36, y: 0.38, z: 0.80 },
        { type: "C", x: -0.82, y: -0.07, z: 1.43 },
        { type: "H", x: 0.01, y: 0.38, z: 1.58 },
        { type: "H", x: -1.25, y: -0.92, z: 2.17 },
        { type: "H", x: -1.37, y: 0.38, z: 0.78 },
        { type: "C", x: -0.83, y: -0.07, z: -1.43 },
        { type: "H", x: -1.37, y: 0.38, z: -0.78 },
        { type: "H", x: -1.25, y: -0.92, z: -2.17 },
        { type: "H", x: 0.01, y: 0.38, z: -1.58 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 1, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 },
        { from: 5, to: 6, order: 1 },
        { from: 5, to: 7, order: 1 },
        { from: 5, to: 8, order: 1 },
        { from: 0, to: 9, order: 1 },
        { from: 9, to: 10, order: 1 },
        { from: 9, to: 11, order: 1 },
        { from: 9, to: 12, order: 1 }
      ]
    }
  },
  {
    id: "C2H6S",
    formula: "C2H6S",
    name: "ジメチルスルフィド (Dimethyl Sulfide)",
    geometry: "折れ線形 (C-S-C結合角 99度)",
    signature: "C(H-1,H-1,H-1,S-1)|C(H-1,H-1,H-1,S-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|S(C-1,C-1)",
    desc: "海洋の植物プランクトンが生成し、「磯の香り」の正体として知られる含硫有機化合物だ。大気中へ放出されると雲の凝結核を作り、地球の気候調節にも関わっている。",
    model3D: {
      atoms: [
        { type: "S", x: 0.00, y: 1.04, z: 0.00 },
        { type: "C", x: -1.42, y: 0.04, z: 0.00 },
        { type: "C", x: 1.42, y: 0.04, z: 0.00 },
        { type: "H", x: -2.32, y: 0.64, z: 0.00 },
        { type: "H", x: -1.42, y: -0.59, z: 0.89 },
        { type: "H", x: -1.42, y: -0.59, z: -0.89 },
        { type: "H", x: 2.32, y: 0.64, z: 0.00 },
        { type: "H", x: 1.42, y: -0.59, z: 0.89 },
        { type: "H", x: 1.42, y: -0.59, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 1, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 2, to: 6, order: 1 },
        { from: 2, to: 7, order: 1 },
        { from: 2, to: 8, order: 1 }
      ]
    }
  },
  {
    id: "CH4N2O",
    formula: "CH4N2O",
    name: "尿素 (Urea)",
    geometry: "平面三角形骨格 (アミド共鳴安定化)",
    signature: "C(N-1,N-1,O-2)|H(N-1)|H(N-1)|H(N-1)|H(N-1)|N(C-1,H-1,H-1)|N(C-1,H-1,H-1)|O(C-2)",
    desc: "1828年にヴェーラーが無機物から初めて人工合成し、「生命力説」を覆した歴史的分子だ。生体内では有害なアンモニアを無毒化して排出する代謝の要を担う。",
    model3D: {
      atoms: [
        { type: "C", x: -0.00, y: 0.50, z: 0.00 },
        { type: "O", x: -0.00, y: 1.75, z: 0.00 },
        { type: "N", x: -1.18, y: -0.20, z: 0.00 },
        { type: "N", x: 1.18, y: -0.20, z: 0.00 },
        { type: "H", x: -2.05, y: 0.30, z: 0.00 },
        { type: "H", x: -1.18, y: -1.21, z: 0.00 },
        { type: "H", x: 2.05, y: 0.30, z: 0.00 },
        { type: "H", x: 1.18, y: -1.21, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 2, to: 5, order: 1 },
        { from: 3, to: 6, order: 1 },
        { from: 3, to: 7, order: 1 }
      ]
    }
  },
  {
    id: "C2H5NO2",
    formula: "C2H5NO2",
    name: "グリシン (Glycine)",
    geometry: "四面体α炭素 + 平面カルボキシ基",
    signature: "C(C-1,H-1,H-1,N-1)|C(C-1,O-1,O-2)|H(C-1)|H(C-1)|H(N-1)|H(N-1)|H(O-1)|N(C-1,H-1,H-1)|O(C-1,H-1)|O(C-2)",
    desc: "タンパク質を構成する20種類のアミノ酸の中で最も小さく、唯一不斉炭素を持たない分子だ。コラーゲンの約3分の1を占め、中枢神経では抑制性神経伝達物質としても働く。",
    model3D: {
      atoms: [
        { type: "N", x: -1.61, y: -0.18, z: 0.26 },
        { type: "C", x: -0.31, y: 0.49, z: 0.01 },
        { type: "C", x: 0.89, y: -0.41, z: 0.01 },
        { type: "O", x: 0.89, y: -1.63, z: 0.01 },
        { type: "O", x: 2.06, y: 0.29, z: 0.01 },
        { type: "H", x: -2.34, y: 0.49, z: 0.01 },
        { type: "H", x: -1.71, y: -0.98, z: -0.37 },
        { type: "H", x: -0.31, y: 1.15, z: 0.88 },
        { type: "H", x: -0.31, y: 1.15, z: -0.86 },
        { type: "H", x: 2.79, y: -0.35, z: 0.01 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 2, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 1, to: 7, order: 1 },
        { from: 1, to: 8, order: 1 },
        { from: 4, to: 9, order: 1 }
      ]
    }
  },
  {
    id: "C3H7NO2S",
    formula: "C3H7NO2S",
    name: "システイン (Cysteine)",
    geometry: "キラル四面体骨格 (チオール側鎖 -SH)",
    signature: "C(C-1,C-1,H-1,N-1)|C(C-1,H-1,H-1,S-1)|C(C-1,O-1,O-2)|H(C-1)|H(C-1)|H(C-1)|H(N-1)|H(N-1)|H(O-1)|H(S-1)|N(C-1,H-1,H-1)|O(C-1,H-1)|O(C-2)|S(C-1,H-1)",
    desc: "側鎖に反応性の高いチオール基(-SH)を持つ含硫アミノ酸だ。システイン同士が酸化されて作るジスルフィド結合(S-S)は、タンパク質の立体構造を強固に固定する。",
    model3D: {
      atoms: [
        { type: "N", x: -1.52, y: -0.95, z: 0.12 },
        { type: "C", x: -0.22, y: -0.28, z: -0.33 },
        { type: "C", x: 0.98, y: -1.18, z: -0.48 },
        { type: "O", x: 0.98, y: -2.38, z: -0.68 },
        { type: "O", x: 2.15, y: -0.48, z: -0.28 },
        { type: "C", x: -0.22, y: 0.88, z: 0.65 },
        { type: "S", x: -0.22, y: 2.48, z: -0.21 },
        { type: "H", x: -2.25, y: -0.28, z: -0.11 },
        { type: "H", x: -1.62, y: -1.78, z: -0.45 },
        { type: "H", x: -0.22, y: 0.12, z: -1.35 },
        { type: "H", x: 2.88, y: -1.12, z: -0.38 },
        { type: "H", x: -1.09, y: 0.88, z: 1.32 },
        { type: "H", x: 0.65, y: 0.88, z: 1.32 },
        { type: "H", x: -0.22, y: 3.25, z: 0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 2, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 5, to: 6, order: 1 },
        { from: 0, to: 7, order: 1 },
        { from: 0, to: 8, order: 1 },
        { from: 1, to: 9, order: 1 },
        { from: 4, to: 10, order: 1 },
        { from: 5, to: 11, order: 1 },
        { from: 5, to: 12, order: 1 },
        { from: 6, to: 13, order: 1 }
      ]
    }
  },
  {
    id: "C8H8_CUBANE",
    formula: "C8H8",
    name: "キュバン (Cubane)",
    geometry: "正六面体 / 立方体構造 (結合角 90度)",
    signature: "C(C-1,C-1,C-1,H-1)|C(C-1,C-1,C-1,H-1)|C(C-1,C-1,C-1,H-1)|C(C-1,C-1,C-1,H-1)|C(C-1,C-1,C-1,H-1)|C(C-1,C-1,C-1,H-1)|C(C-1,C-1,C-1,H-1)|C(C-1,C-1,C-1,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "8個の炭素原子が完璧な立方体の頂点を形作るプラトン炭化水素だ。本来の正四面体角109.5度から90度へ極限まで曲げられた結合ひずみにより、極めて高いエネルギーを蓄えている。",
    model3D: {
      atoms: [
        { type: "C", x: -0.78, y: -0.78, z: -0.78 },
        { type: "C", x: 0.78, y: -0.78, z: -0.78 },
        { type: "C", x: 0.78, y: 0.78, z: -0.78 },
        { type: "C", x: -0.78, y: 0.78, z: -0.78 },
        { type: "C", x: -0.78, y: -0.78, z: 0.78 },
        { type: "C", x: 0.78, y: -0.78, z: 0.78 },
        { type: "C", x: 0.78, y: 0.78, z: 0.78 },
        { type: "C", x: -0.78, y: 0.78, z: 0.78 },
        { type: "H", x: -1.42, y: -1.42, z: -1.42 },
        { type: "H", x: 1.42, y: -1.42, z: -1.42 },
        { type: "H", x: 1.42, y: 1.42, z: -1.42 },
        { type: "H", x: -1.42, y: 1.42, z: -1.42 },
        { type: "H", x: -1.42, y: -1.42, z: 1.42 },
        { type: "H", x: 1.42, y: -1.42, z: 1.42 },
        { type: "H", x: 1.42, y: 1.42, z: 1.42 },
        { type: "H", x: -1.42, y: 1.42, z: 1.42 }
      ],
      bonds: [
        { from: 0, to: 8, order: 1 },
        { from: 1, to: 9, order: 1 },
        { from: 2, to: 10, order: 1 },
        { from: 3, to: 11, order: 1 },
        { from: 4, to: 12, order: 1 },
        { from: 5, to: 13, order: 1 },
        { from: 6, to: 14, order: 1 },
        { from: 7, to: 15, order: 1 },
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 1 },
        { from: 3, to: 0, order: 1 },
        { from: 4, to: 5, order: 1 },
        { from: 5, to: 6, order: 1 },
        { from: 6, to: 7, order: 1 },
        { from: 7, to: 4, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 2, to: 6, order: 1 },
        { from: 3, to: 7, order: 1 }
      ]
    }
  },
  {
    id: "C4H4N2O2",
    formula: "C4H4N2O2",
    name: "ウラシル (Uracil)",
    geometry: "ピリミジン平面六員環 (RNA塩基)",
    signature: "C(C-1,C-2,H-1)|C(C-1,N-1,O-2)|C(C-2,H-1,N-1)|C(N-1,N-1,O-2)|H(C-1)|H(C-1)|H(N-1)|H(N-1)|N(C-1,C-1,H-1)|N(C-1,C-1,H-1)|O(C-2)|O(C-2)",
    desc: "RNA(リボ核酸)を構成する4種の核酸塩基の一つで、アデニンと2本の水素結合で相補的に対合する。DNAでは化学的安定性を高めるためメチル化されたチミンに置き換わっている。",
    model3D: {
      atoms: [
        { type: "N", x: -1.19, y: -0.68, z: 0.00 },
        { type: "C", x: -0.01, y: -1.36, z: 0.00 },
        { type: "N", x: 1.17, y: -0.68, z: 0.00 },
        { type: "C", x: 1.17, y: 0.68, z: 0.00 },
        { type: "C", x: -0.01, y: 1.36, z: 0.00 },
        { type: "C", x: -1.19, y: 0.68, z: 0.00 },
        { type: "O", x: -0.01, y: -2.58, z: 0.00 },
        { type: "O", x: 2.23, y: 1.29, z: 0.00 },
        { type: "H", x: -2.06, y: -1.18, z: 0.00 },
        { type: "H", x: 2.04, y: -1.18, z: 0.00 },
        { type: "H", x: -0.01, y: 2.44, z: 0.00 },
        { type: "H", x: -2.13, y: 1.22, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 1 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 1, to: 6, order: 2 },
        { from: 3, to: 7, order: 2 },
        { from: 0, to: 8, order: 1 },
        { from: 2, to: 9, order: 1 },
        { from: 4, to: 10, order: 1 },
        { from: 5, to: 11, order: 1 }
      ]
    }
  },
  {
    id: "C8H10N4O2",
    formula: "C8H10N4O2",
    name: "カフェイン (Caffeine)",
    geometry: "プリン二環性平面骨格 + メチル基x3",
    signature: "C(C-1,C-2,N-1)|C(C-1,N-1,O-2)|C(C-2,N-1,N-1)|C(H-1,H-1,H-1,N-1)|C(H-1,H-1,H-1,N-1)|C(H-1,H-1,H-1,N-1)|C(H-1,N-1,N-2)|C(N-1,N-1,O-2)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|N(C-1,C-1,C-1)|N(C-1,C-1,C-1)|N(C-1,C-1,C-1)|N(C-1,C-2)|O(C-2)|O(C-2)",
    desc: "コーヒーや茶葉に含まれる代表的なプリンアルカロイドだ。睡眠を促すアデノシンと酷似した立体骨格を持つため、脳内のアデノシン受容体に先回りして結合し覚醒作用をもたらす。",
    model3D: {
      atoms: [
        { type: "N", x: -1.29, y: 1.24, z: 0.00 },
        { type: "C", x: -0.09, y: 1.94, z: 0.00 },
        { type: "N", x: 1.11, y: 1.24, z: 0.00 },
        { type: "C", x: 1.11, y: -0.16, z: 0.00 },
        { type: "C", x: -0.09, y: -0.86, z: 0.00 },
        { type: "C", x: -1.29, y: -0.16, z: 0.00 },
        { type: "N", x: 0.33, y: -2.18, z: 0.00 },
        { type: "C", x: 1.66, y: -2.18, z: 0.00 },
        { type: "N", x: 2.13, y: -0.94, z: 0.00 },
        { type: "O", x: -0.09, y: 3.16, z: 0.00 },
        { type: "O", x: -2.35, y: -0.78, z: 0.00 },
        { type: "C", x: -2.54, y: 1.96, z: 0.00 },
        { type: "C", x: 2.36, y: 1.96, z: 0.00 },
        { type: "C", x: -0.54, y: -3.34, z: 0.00 },
        { type: "H", x: 2.29, y: -3.06, z: 0.00 },
        { type: "H", x: -3.41, y: 1.30, z: 0.00 },
        { type: "H", x: -2.54, y: 2.59, z: 0.89 },
        { type: "H", x: -2.54, y: 2.59, z: -0.89 },
        { type: "H", x: 3.23, y: 1.30, z: 0.00 },
        { type: "H", x: 2.36, y: 2.59, z: 0.89 },
        { type: "H", x: 2.36, y: 2.59, z: -0.89 },
        { type: "H", x: -1.57, y: -3.01, z: 0.00 },
        { type: "H", x: -0.34, y: -3.94, z: 0.89 },
        { type: "H", x: -0.34, y: -3.94, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 1 },
        { from: 3, to: 4, order: 2 },
        { from: 4, to: 5, order: 1 },
        { from: 5, to: 0, order: 1 },
        { from: 4, to: 6, order: 1 },
        { from: 6, to: 7, order: 1 },
        { from: 7, to: 8, order: 2 },
        { from: 8, to: 3, order: 1 },
        { from: 1, to: 9, order: 2 },
        { from: 5, to: 10, order: 2 },
        { from: 0, to: 11, order: 1 },
        { from: 2, to: 12, order: 1 },
        { from: 6, to: 13, order: 1 },
        { from: 7, to: 14, order: 1 },
        { from: 11, to: 15, order: 1 },
        { from: 11, to: 16, order: 1 },
        { from: 11, to: 17, order: 1 },
        { from: 12, to: 18, order: 1 },
        { from: 12, to: 19, order: 1 },
        { from: 12, to: 20, order: 1 },
        { from: 13, to: 21, order: 1 },
        { from: 13, to: 22, order: 1 },
        { from: 13, to: 23, order: 1 }
      ]
    }
  },

  {
    id: "C7H6O",
    formula: "C7H6O",
    name: "ベンズアルデヒド (Benzaldehyde)",
    geometry: "芳香族平面構造 (フェニル基 + アルデヒド基)",
    signature: "C(C-1,C-1,C-2)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,H-1,O-2)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|O(C-2)",
    desc: "アーモンドや杏仁豆腐特有の甘い香りの主成分だ。ベンゼン環にアルデヒド基(-CHO)が直結した最もシンプルな芳香族アルデヒドであり、香料や医薬品の出発原料となる。",
    model3D: {
      atoms: [
        { type: "C", x: 0.87, y: -0.01, z: 0.00 },
        { type: "C", x: 0.17, y: 1.21, z: 0.00 },
        { type: "C", x: -1.23, y: 1.21, z: 0.00 },
        { type: "C", x: -1.93, y: -0.01, z: 0.00 },
        { type: "C", x: -1.23, y: -1.22, z: 0.00 },
        { type: "C", x: 0.17, y: -1.22, z: 0.00 },
        { type: "H", x: 0.71, y: 2.14, z: 0.00 },
        { type: "H", x: -1.77, y: 2.14, z: 0.00 },
        { type: "H", x: -3.01, y: -0.01, z: 0.00 },
        { type: "H", x: -1.77, y: -2.15, z: 0.00 },
        { type: "H", x: 0.71, y: -2.15, z: 0.00 },
        { type: "C", x: 2.35, y: -0.01, z: 0.00 },
        { type: "O", x: 3.02, y: 1.03, z: 0.00 },
        { type: "H", x: 2.89, y: -0.97, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 2, to: 7, order: 1 },
        { from: 3, to: 8, order: 1 },
        { from: 4, to: 9, order: 1 },
        { from: 5, to: 10, order: 1 },
        { from: 0, to: 11, order: 1 },
        { from: 11, to: 12, order: 2 },
        { from: 11, to: 13, order: 1 }
      ]
    }
  },
  {
    id: "C7H6O2",
    formula: "C7H6O2",
    name: "安息香酸 (Benzoic Acid)",
    geometry: "芳香族平面構造 (フェニル基 + カルボキシ基)",
    signature: "C(C-1,C-1,C-2)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,O-1,O-2)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(O-1)|O(C-1,H-1)|O(C-2)",
    desc: "ベリー類などの植物にも天然に含まれる最も基本的な芳香族カルボン酸だ。静菌作用を持つため食品保存料(安息香酸ナトリウム)としても広く利用されている。",
    model3D: {
      atoms: [
        { type: "C", x: 0.61, y: 0.06, z: 0.00 },
        { type: "C", x: -0.09, y: 1.27, z: 0.00 },
        { type: "C", x: -1.49, y: 1.27, z: 0.00 },
        { type: "C", x: -2.19, y: 0.06, z: 0.00 },
        { type: "C", x: -1.49, y: -1.15, z: 0.00 },
        { type: "C", x: -0.09, y: -1.15, z: 0.00 },
        { type: "H", x: 0.45, y: 2.21, z: 0.00 },
        { type: "H", x: -2.03, y: 2.21, z: 0.00 },
        { type: "H", x: -3.27, y: 0.06, z: 0.00 },
        { type: "H", x: -2.03, y: -2.09, z: 0.00 },
        { type: "H", x: 0.45, y: -2.09, z: 0.00 },
        { type: "C", x: 2.09, y: 0.06, z: 0.00 },
        { type: "O", x: 2.73, y: 1.12, z: 0.00 },
        { type: "O", x: 2.73, y: -1.00, z: 0.00 },
        { type: "H", x: 3.69, y: -0.86, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 2, to: 7, order: 1 },
        { from: 3, to: 8, order: 1 },
        { from: 4, to: 9, order: 1 },
        { from: 5, to: 10, order: 1 },
        { from: 0, to: 11, order: 1 },
        { from: 11, to: 12, order: 2 },
        { from: 11, to: 13, order: 1 },
        { from: 13, to: 14, order: 1 }
      ]
    }
  },
  {
    id: "C6H6S",
    formula: "C6H6S",
    name: "チオフェノール (Thiophenol)",
    geometry: "芳香族平面 + 折れ線形チオール基(-SH)",
    signature: "C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,S-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(S-1)|S(C-1,H-1)",
    desc: "フェノールの酸素原子を硫黄(S)に置き換えた芳香族チオールだ。O-H結合より弱いS-H結合ゆえにフェノールよりも強い酸性を示し、金属表面への自己組織化単分子膜にも使われる。",
    model3D: {
      atoms: [
        { type: "C", x: 1.07, y: -0.10, z: 0.00 },
        { type: "C", x: 0.37, y: 1.12, z: 0.00 },
        { type: "C", x: -1.03, y: 1.12, z: 0.00 },
        { type: "C", x: -1.73, y: -0.10, z: 0.00 },
        { type: "C", x: -1.03, y: -1.31, z: 0.00 },
        { type: "C", x: 0.37, y: -1.31, z: 0.00 },
        { type: "H", x: 0.91, y: 2.05, z: 0.00 },
        { type: "H", x: -1.57, y: 2.05, z: 0.00 },
        { type: "H", x: -2.81, y: -0.10, z: 0.00 },
        { type: "H", x: -1.57, y: -2.24, z: 0.00 },
        { type: "H", x: 0.91, y: -2.24, z: 0.00 },
        { type: "S", x: 2.83, y: -0.10, z: 0.00 },
        { type: "H", x: 3.32, y: 1.14, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 2, to: 7, order: 1 },
        { from: 3, to: 8, order: 1 },
        { from: 4, to: 9, order: 1 },
        { from: 5, to: 10, order: 1 },
        { from: 0, to: 11, order: 1 },
        { from: 11, to: 12, order: 1 }
      ]
    }
  },
  {
    id: "C7H6O3",
    formula: "C7H6O3",
    name: "サリチル酸 (Salicylic Acid)",
    geometry: "オルト二置換ベンゼン環 (分子内水素結合)",
    signature: "C(C-1,C-1,C-2)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,O-1)|C(C-1,O-1,O-2)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(O-1)|H(O-1)|O(C-1,H-1)|O(C-1,H-1)|O(C-2)",
    desc: "ヤナギの樹皮から見出された鎮痛・角質軟化成分だ。隣り合う-OH基と-COOH基が分子内で水素結合を形成して平面性を保ち、アスピリン合成の直接の原料となる。",
    model3D: {
      atoms: [
        { type: "C", x: 0.50, y: -0.09, z: 0.00 },
        { type: "C", x: -0.20, y: 1.12, z: 0.00 },
        { type: "C", x: -1.60, y: 1.12, z: 0.00 },
        { type: "C", x: -2.30, y: -0.09, z: 0.00 },
        { type: "C", x: -1.60, y: -1.30, z: 0.00 },
        { type: "C", x: -0.20, y: -1.30, z: 0.00 },
        { type: "H", x: -2.14, y: 2.06, z: 0.00 },
        { type: "H", x: -3.38, y: -0.09, z: 0.00 },
        { type: "H", x: -2.14, y: -2.24, z: 0.00 },
        { type: "H", x: 0.34, y: -2.24, z: 0.00 },
        { type: "C", x: 1.98, y: -0.09, z: 0.00 },
        { type: "O", x: 2.62, y: 0.97, z: 0.00 },
        { type: "O", x: 2.62, y: -1.15, z: 0.00 },
        { type: "H", x: 3.58, y: -1.01, z: 0.00 },
        { type: "O", x: 0.48, y: 2.30, z: 0.00 },
        { type: "H", x: 1.42, y: 2.06, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 2, to: 6, order: 1 },
        { from: 3, to: 7, order: 1 },
        { from: 4, to: 8, order: 1 },
        { from: 5, to: 9, order: 1 },
        { from: 0, to: 10, order: 1 },
        { from: 10, to: 11, order: 2 },
        { from: 10, to: 12, order: 1 },
        { from: 12, to: 13, order: 1 },
        { from: 1, to: 14, order: 1 },
        { from: 14, to: 15, order: 1 }
      ]
    }
  },
  {
    id: "C9H8O4",
    formula: "C9H8O4",
    name: "アスピリン (Aspirin)",
    geometry: "オルト置換芳香環 (カルボキシ基 + アセトキシ基)",
    signature: "C(C-1,C-1,C-2)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,O-1)|C(C-1,H-1,H-1,H-1)|C(C-1,O-1,O-2)|C(C-1,O-1,O-2)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(O-1)|O(C-1,C-1)|O(C-1,H-1)|O(C-2)|O(C-2)",
    desc: "サリチル酸のフェノール性水酸基をアセチル化して胃への刺激を和らげた世界初の合成医薬品だ。シクロオキシゲナーゼ酵素を阻害して痛みや炎症を鎮める。",
    model3D: {
      atoms: [
        { type: "C", x: 0.49, y: -1.36, z: 0.00 },
        { type: "C", x: -0.21, y: -0.15, z: 0.00 },
        { type: "C", x: -1.61, y: -0.15, z: 0.00 },
        { type: "C", x: -2.31, y: -1.36, z: 0.00 },
        { type: "C", x: -1.61, y: -2.57, z: 0.00 },
        { type: "C", x: -0.21, y: -2.57, z: 0.00 },
        { type: "H", x: -2.15, y: 0.79, z: 0.00 },
        { type: "H", x: -3.39, y: -1.36, z: 0.00 },
        { type: "H", x: -2.15, y: -3.51, z: 0.00 },
        { type: "H", x: 0.33, y: -3.51, z: 0.00 },
        { type: "C", x: 1.97, y: -1.36, z: 0.00 },
        { type: "O", x: 2.61, y: -2.42, z: 0.00 },
        { type: "O", x: 2.61, y: -0.30, z: 0.00 },
        { type: "H", x: 3.57, y: -0.44, z: 0.00 },
        { type: "O", x: 0.47, y: 1.03, z: 0.00 },
        { type: "C", x: -0.19, y: 2.22, z: 0.00 },
        { type: "O", x: -1.41, y: 2.29, z: 0.00 },
        { type: "C", x: 0.65, y: 3.46, z: 0.00 },
        { type: "H", x: 1.71, y: 3.19, z: 0.00 },
        { type: "H", x: 0.44, y: 4.06, z: 0.89 },
        { type: "H", x: 0.44, y: 4.06, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 2, to: 6, order: 1 },
        { from: 3, to: 7, order: 1 },
        { from: 4, to: 8, order: 1 },
        { from: 5, to: 9, order: 1 },
        { from: 0, to: 10, order: 1 },
        { from: 10, to: 11, order: 2 },
        { from: 10, to: 12, order: 1 },
        { from: 12, to: 13, order: 1 },
        { from: 1, to: 14, order: 1 },
        { from: 14, to: 15, order: 1 },
        { from: 15, to: 16, order: 2 },
        { from: 15, to: 17, order: 1 },
        { from: 17, to: 18, order: 1 },
        { from: 17, to: 19, order: 1 },
        { from: 17, to: 20, order: 1 }
      ]
    }
  },
  {
    id: "C8H8O3",
    formula: "C8H8O3",
    name: "バニリン (Vanillin)",
    geometry: "三置換ベンゼン環 (-CHO / -OCH3 / -OH)",
    signature: "C(C-1,C-1,C-2)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,O-1)|C(C-1,C-2,O-1)|C(C-1,H-1,O-2)|C(H-1,H-1,H-1,O-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(O-1)|O(C-1,C-1)|O(C-1,H-1)|O(C-2)",
    desc: "バニラビーンズの芳醇な甘い香りを決定づける天然芳香族アルデヒドだ。ベンゼン環上にアルデヒド基・メトキシ基・ヒドロキシ基が絶妙な位置関係で配置されている。",
    model3D: {
      atoms: [
        { type: "C", x: 1.32, y: -0.78, z: 0.00 },
        { type: "C", x: 0.62, y: 0.43, z: 0.00 },
        { type: "C", x: -0.78, y: 0.43, z: 0.00 },
        { type: "C", x: -1.48, y: -0.78, z: 0.00 },
        { type: "C", x: -0.78, y: -2.00, z: 0.00 },
        { type: "C", x: 0.62, y: -2.00, z: 0.00 },
        { type: "H", x: 1.16, y: 1.36, z: 0.00 },
        { type: "H", x: -1.32, y: -2.93, z: 0.00 },
        { type: "H", x: 1.16, y: -2.93, z: 0.00 },
        { type: "C", x: 2.80, y: -0.78, z: 0.00 },
        { type: "O", x: 3.47, y: 0.26, z: 0.00 },
        { type: "H", x: 3.34, y: -1.74, z: 0.00 },
        { type: "O", x: -2.84, y: -0.78, z: 0.00 },
        { type: "H", x: -3.30, y: -1.63, z: 0.00 },
        { type: "O", x: -1.46, y: 1.61, z: 0.00 },
        { type: "C", x: -0.76, y: 2.84, z: 0.00 },
        { type: "H", x: -1.50, y: 3.64, z: 0.00 },
        { type: "H", x: -0.13, y: 2.90, z: 0.89 },
        { type: "H", x: -0.13, y: 2.90, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 4, to: 7, order: 1 },
        { from: 5, to: 8, order: 1 },
        { from: 0, to: 9, order: 1 },
        { from: 9, to: 10, order: 2 },
        { from: 9, to: 11, order: 1 },
        { from: 3, to: 12, order: 1 },
        { from: 12, to: 13, order: 1 },
        { from: 2, to: 14, order: 1 },
        { from: 14, to: 15, order: 1 },
        { from: 15, to: 16, order: 1 },
        { from: 15, to: 17, order: 1 },
        { from: 15, to: 18, order: 1 }
      ]
    }
  },
  {
    id: "C8H9NO2",
    formula: "C8H9NO2",
    name: "アセトアミノフェン (Acetaminophen)",
    geometry: "パラ二置換ベンゼン環 (-OH / -NHCOCH3)",
    signature: "C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,N-1)|C(C-1,C-2,O-1)|C(C-1,H-1,H-1,H-1)|C(C-1,N-1,O-2)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(N-1)|H(O-1)|N(C-1,C-1,H-1)|O(C-1,H-1)|O(C-2)",
    desc: "世界で最も広く使われる解熱鎮痛薬の一つ(別名パラセタモール)だ。ベンゼン環の両端にヒドロキシ基とアセトアミド基が直線状に並ぶシンプルな分子構造を持つ。",
    model3D: {
      atoms: [
        { type: "C", x: -0.00, y: 0.28, z: 0.00 },
        { type: "C", x: -0.70, y: 1.50, z: 0.00 },
        { type: "C", x: -2.10, y: 1.50, z: 0.00 },
        { type: "C", x: -2.80, y: 0.28, z: 0.00 },
        { type: "C", x: -2.10, y: -0.93, z: 0.00 },
        { type: "C", x: -0.70, y: -0.93, z: 0.00 },
        { type: "H", x: -0.16, y: 2.43, z: 0.00 },
        { type: "H", x: -2.64, y: 2.43, z: 0.00 },
        { type: "H", x: -2.64, y: -1.86, z: 0.00 },
        { type: "H", x: -0.16, y: -1.86, z: 0.00 },
        { type: "O", x: -4.16, y: 0.28, z: 0.00 },
        { type: "H", x: -4.62, y: 1.13, z: 0.00 },
        { type: "N", x: 1.40, y: 0.28, z: 0.00 },
        { type: "H", x: 1.90, y: 1.16, z: 0.00 },
        { type: "C", x: 2.15, y: -0.88, z: 0.00 },
        { type: "O", x: 1.62, y: -2.00, z: 0.00 },
        { type: "C", x: 3.65, y: -0.74, z: 0.00 },
        { type: "H", x: 4.12, y: -1.73, z: 0.00 },
        { type: "H", x: 3.98, y: -0.18, z: 0.89 },
        { type: "H", x: 3.98, y: -0.18, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 2, to: 7, order: 1 },
        { from: 4, to: 8, order: 1 },
        { from: 5, to: 9, order: 1 },
        { from: 3, to: 10, order: 1 },
        { from: 10, to: 11, order: 1 },
        { from: 0, to: 12, order: 1 },
        { from: 12, to: 13, order: 1 },
        { from: 12, to: 14, order: 1 },
        { from: 14, to: 15, order: 2 },
        { from: 14, to: 16, order: 1 },
        { from: 16, to: 17, order: 1 },
        { from: 16, to: 18, order: 1 },
        { from: 16, to: 19, order: 1 }
      ]
    }
  },
  {
    id: "C8H11NO2",
    formula: "C8H11NO2",
    name: "ドーパミン (Dopamine)",
    geometry: "カテコール環 + エチルアミン側鎖",
    signature: "C(C-1,C-1,C-2)|C(C-1,C-1,H-1,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,O-1)|C(C-1,C-2,O-1)|C(C-1,H-1,H-1,N-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(N-1)|H(N-1)|H(O-1)|H(O-1)|N(C-1,H-1,H-1)|O(C-1,H-1)|O(C-1,H-1)",
    desc: "脳内で意欲・快感・運動調節を担うカテコールアミン系神経伝達物質だ。2つのヒドロキシ基を持つベンゼン環にエチルアミン鎖が伸びた構造を持つ。",
    model3D: {
      atoms: [
        { type: "C", x: 0.16, y: 0.37, z: 0.00 },
        { type: "C", x: -0.54, y: 1.58, z: 0.00 },
        { type: "C", x: -1.94, y: 1.58, z: 0.00 },
        { type: "C", x: -2.64, y: 0.37, z: 0.00 },
        { type: "C", x: -1.94, y: -0.84, z: 0.00 },
        { type: "C", x: -0.54, y: -0.84, z: 0.00 },
        { type: "H", x: -0.00, y: 2.52, z: 0.00 },
        { type: "H", x: -2.48, y: 2.52, z: 0.00 },
        { type: "H", x: -0.00, y: -1.78, z: 0.00 },
        { type: "O", x: -4.00, y: 0.37, z: 0.00 },
        { type: "H", x: -4.46, y: 1.22, z: 0.00 },
        { type: "O", x: -2.62, y: -2.02, z: 0.00 },
        { type: "H", x: -3.56, y: -1.78, z: 0.00 },
        { type: "C", x: 1.66, y: 0.37, z: 0.00 },
        { type: "H", x: 2.04, y: 0.99, z: 0.82 },
        { type: "H", x: 2.04, y: 0.99, z: -0.82 },
        { type: "C", x: 2.41, y: -0.95, z: 0.00 },
        { type: "H", x: 2.04, y: -1.57, z: 0.82 },
        { type: "H", x: 2.04, y: -1.57, z: -0.82 },
        { type: "N", x: 3.86, y: -0.88, z: 0.00 },
        { type: "H", x: 4.24, y: -0.31, z: 0.76 },
        { type: "H", x: 4.24, y: -0.31, z: -0.76 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 2, to: 7, order: 1 },
        { from: 5, to: 8, order: 1 },
        { from: 3, to: 9, order: 1 },
        { from: 9, to: 10, order: 1 },
        { from: 4, to: 11, order: 1 },
        { from: 11, to: 12, order: 1 },
        { from: 0, to: 13, order: 1 },
        { from: 13, to: 14, order: 1 },
        { from: 13, to: 15, order: 1 },
        { from: 13, to: 16, order: 1 },
        { from: 16, to: 17, order: 1 },
        { from: 16, to: 18, order: 1 },
        { from: 16, to: 19, order: 1 },
        { from: 19, to: 20, order: 1 },
        { from: 19, to: 21, order: 1 }
      ]
    }
  },
  {
    id: "C9H8O",
    formula: "C9H8O",
    name: "シンナムアルデヒド (Cinnamaldehyde)",
    geometry: "共役トランス平面構造 (フェニル基 + アクロレイン鎖)",
    signature: "C(C-1,C-1,C-2)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,H-1,O-2)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|O(C-2)",
    desc: "シナモン(桂皮)特有のスパイシーで甘い香りの主成分だ。ベンゼン環から二重結合とアルデヒド基まで共役系が一直線に伸びた平面構造をとる。",
    model3D: {
      atoms: [
        { type: "C", x: -0.08, y: 0.33, z: 0.00 },
        { type: "C", x: -0.78, y: 1.54, z: 0.00 },
        { type: "C", x: -2.18, y: 1.54, z: 0.00 },
        { type: "C", x: -2.88, y: 0.33, z: 0.00 },
        { type: "C", x: -2.18, y: -0.89, z: 0.00 },
        { type: "C", x: -0.78, y: -0.89, z: 0.00 },
        { type: "H", x: -0.24, y: 2.47, z: 0.00 },
        { type: "H", x: -2.72, y: 2.47, z: 0.00 },
        { type: "H", x: -3.96, y: 0.33, z: 0.00 },
        { type: "H", x: -2.72, y: -1.82, z: 0.00 },
        { type: "H", x: -0.24, y: -1.82, z: 0.00 },
        { type: "C", x: 1.38, y: 0.33, z: 0.00 },
        { type: "H", x: 1.92, y: 1.27, z: 0.00 },
        { type: "C", x: 2.08, y: -0.83, z: 0.00 },
        { type: "H", x: 1.54, y: -1.77, z: 0.00 },
        { type: "C", x: 3.54, y: -0.83, z: 0.00 },
        { type: "O", x: 4.20, y: -1.85, z: 0.00 },
        { type: "H", x: 4.08, y: 0.13, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 2, to: 7, order: 1 },
        { from: 3, to: 8, order: 1 },
        { from: 4, to: 9, order: 1 },
        { from: 5, to: 10, order: 1 },
        { from: 0, to: 11, order: 1 },
        { from: 11, to: 12, order: 1 },
        { from: 11, to: 13, order: 2 },
        { from: 13, to: 14, order: 1 },
        { from: 13, to: 15, order: 1 },
        { from: 15, to: 16, order: 2 },
        { from: 15, to: 17, order: 1 }
      ]
    }
  },

{
    id: "C6H6",
    formula: "C6H6",
    name: "ベンゼン (Benzene)",
    geometry: "正六角形平面構造 (6π電子芳香族)",
    signature: "C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "6個の炭素原子が正六角形に結合した最も基本的な芳香族炭化水素だ。6個のπ電子が環全体に非局在化しており、高い共鳴安定性を持つ。",
    model3D: {
      atoms: [
        { type: "C", x: 1.40, y: 0.00, z: 0.00 },
        { type: "C", x: 0.70, y: 1.21, z: 0.00 },
        { type: "C", x: -0.70, y: 1.21, z: 0.00 },
        { type: "C", x: -1.40, y: 0.00, z: 0.00 },
        { type: "C", x: -0.70, y: -1.21, z: 0.00 },
        { type: "C", x: 0.70, y: -1.21, z: 0.00 },
        { type: "H", x: 2.48, y: 0.00, z: 0.00 },
        { type: "H", x: 1.24, y: 2.15, z: 0.00 },
        { type: "H", x: -1.24, y: 2.15, z: 0.00 },
        { type: "H", x: -2.48, y: 0.00, z: 0.00 },
        { type: "H", x: -1.24, y: -2.15, z: 0.00 },
        { type: "H", x: 1.24, y: -2.15, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 1, to: 7, order: 1 },
        { from: 2, to: 8, order: 1 },
        { from: 3, to: 9, order: 1 },
        { from: 4, to: 10, order: 1 },
        { from: 5, to: 11, order: 1 }
      ]
    }
  },



  {
    id: "C10H8",
    formula: "C10H8",
    name: "ナフタレン (Naphthalene)",
    geometry: "縮合二環式芳香族平面構造 (10π電子系)",
    signature: "C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "2つのベンゼン環が一辺を共有して縮合した最も基本的な多環芳香族炭化水素だ。10個のπ電子が二環全体に非局在化しており、昇華性を持つ。",
    model3D: {
      atoms: [
        { type: "C", x: -2.45, y: 0.60, z: 0.00 },
        { type: "C", x: -1.75, y: 1.81, z: 0.00 },
        { type: "C", x: -0.35, y: 1.81, z: 0.00 },
        { type: "C", x: 0.35, y: 0.60, z: 0.00 },
        { type: "C", x: -0.35, y: -0.60, z: 0.00 },
        { type: "C", x: -1.75, y: -0.60, z: 0.00 },
        { type: "C", x: 1.75, y: 0.60, z: 0.00 },
        { type: "C", x: 2.45, y: -0.60, z: 0.00 },
        { type: "C", x: 1.75, y: -1.81, z: 0.00 },
        { type: "C", x: 0.35, y: -1.81, z: 0.00 },
        { type: "H", x: -3.53, y: 0.60, z: 0.00 },
        { type: "H", x: -2.29, y: 2.75, z: 0.00 },
        { type: "H", x: 0.19, y: 2.75, z: 0.00 },
        { type: "H", x: -2.29, y: -1.54, z: 0.00 },
        { type: "H", x: 2.29, y: 1.54, z: 0.00 },
        { type: "H", x: 3.53, y: -0.60, z: 0.00 },
        { type: "H", x: 2.29, y: -2.75, z: 0.00 },
        { type: "H", x: -0.19, y: -2.75, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 3, to: 6, order: 1 },
        { from: 6, to: 7, order: 2 },
        { from: 7, to: 8, order: 1 },
        { from: 8, to: 9, order: 2 },
        { from: 9, to: 4, order: 1 },
        { from: 0, to: 10, order: 1 },
        { from: 1, to: 11, order: 1 },
        { from: 2, to: 12, order: 1 },
        { from: 5, to: 13, order: 1 },
        { from: 6, to: 14, order: 1 },
        { from: 7, to: 15, order: 1 },
        { from: 8, to: 16, order: 1 },
        { from: 9, to: 17, order: 1 }
      ]
    }
  },
  {
    id: "C10H20O",
    formula: "C10H20O",
    name: "メントール (Menthol)",
    geometry: "いす型シクロヘキサン環 (環状モノテルペンアルコール)",
    signature: "C(C-1,C-1,C-1,H-1)|C(C-1,C-1,C-1,H-1)|C(C-1,C-1,C-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,O-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(O-1)|O(C-1,H-1)",
    desc: "ハッカ(ミント)の清涼感を生み出す環状アルコールだ。いす型六員環のエクアトリアル位にヒドロキシ基・イソプロピル基・メチル基の3つがすべて張り出した安定立体構造をとる。",
    model3D: {
      atoms: [
        { type: "C", x: 0.96, y: 0.39, z: -0.71 },
        { type: "C", x: 0.23, y: -0.05, z: 0.55 },
        { type: "C", x: -1.21, y: 0.39, z: 0.55 },
        { type: "C", x: -1.94, y: -0.05, z: -0.71 },
        { type: "C", x: -1.21, y: 0.39, z: -1.97 },
        { type: "C", x: 0.23, y: -0.05, z: -1.97 },
        { type: "O", x: 2.29, y: -0.08, z: -0.71 },
        { type: "H", x: 2.86, y: 0.69, z: -0.71 },
        { type: "H", x: 0.96, y: 1.47, z: -0.71 },
        { type: "C", x: 0.93, y: 0.42, z: 1.84 },
        { type: "H", x: 0.23, y: -1.13, z: 0.55 },
        { type: "H", x: 0.93, y: 1.50, z: 1.84 },
        { type: "C", x: 2.36, y: -0.08, z: 1.84 },
        { type: "C", x: 0.23, y: -0.08, z: 3.11 },
        { type: "H", x: 3.31, y: 0.27, z: 1.84 },
        { type: "H", x: 2.71, y: -1.03, z: 2.36 },
        { type: "H", x: 2.71, y: -1.03, z: 1.32 },
        { type: "H", x: 0.23, y: 0.27, z: 4.06 },
        { type: "H", x: -0.42, y: -0.93, z: 3.46 },
        { type: "H", x: 0.88, y: -0.93, z: 3.46 },
        { type: "H", x: -1.21, y: 1.47, z: 0.55 },
        { type: "H", x: -1.76, y: -0.06, z: 1.37 },
        { type: "H", x: -2.89, y: 0.40, z: -0.71 },
        { type: "H", x: -1.94, y: -1.13, z: -0.71 },
        { type: "H", x: 0.78, y: 0.40, z: -2.79 },
        { type: "H", x: 0.23, y: -1.13, z: -1.97 },
        { type: "C", x: -1.91, y: -0.08, z: -3.26 },
        { type: "H", x: -1.21, y: 1.47, z: -1.97 },
        { type: "H", x: -2.86, y: 0.27, z: -3.26 },
        { type: "H", x: -2.26, y: -1.03, z: -2.74 },
        { type: "H", x: -2.26, y: -1.03, z: -3.78 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 1 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 1 },
        { from: 5, to: 0, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 6, to: 7, order: 1 },
        { from: 0, to: 8, order: 1 },
        { from: 1, to: 9, order: 1 },
        { from: 1, to: 10, order: 1 },
        { from: 9, to: 11, order: 1 },
        { from: 9, to: 12, order: 1 },
        { from: 9, to: 13, order: 1 },
        { from: 12, to: 14, order: 1 },
        { from: 12, to: 15, order: 1 },
        { from: 12, to: 16, order: 1 },
        { from: 13, to: 17, order: 1 },
        { from: 13, to: 18, order: 1 },
        { from: 13, to: 19, order: 1 },
        { from: 2, to: 20, order: 1 },
        { from: 2, to: 21, order: 1 },
        { from: 3, to: 22, order: 1 },
        { from: 3, to: 23, order: 1 },
        { from: 5, to: 24, order: 1 },
        { from: 5, to: 25, order: 1 },
        { from: 4, to: 26, order: 1 },
        { from: 4, to: 27, order: 1 },
        { from: 26, to: 28, order: 1 },
        { from: 26, to: 29, order: 1 },
        { from: 26, to: 30, order: 1 }
      ]
    }
  },
  {
    id: "C10H16",
    formula: "C10H16",
    name: "リモネン (Limonene)",
    geometry: "シクロヘキセン環 (環状モノテルペン炭化水素)",
    signature: "C(C-1,C-1,C-1,H-1)|C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,C-2,H-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|C(C-2,H-1,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "レモンやオレンジなど柑橘類の果皮に豊富に含まれる爽やかな香気成分だ。2つの二重結合と不斉炭素を持つ天然テルペンで、植物の防御物質としても働く。",
    model3D: {
      atoms: [
        { type: "C", x: 2.19, y: 0.16, z: -0.06 },
        { type: "C", x: 1.48, y: 1.39, z: -0.06 },
        { type: "C", x: 0.04, y: 1.39, z: 0.18 },
        { type: "C", x: -0.68, y: 0.16, z: -0.30 },
        { type: "C", x: 0.04, y: -1.07, z: 0.18 },
        { type: "C", x: 1.48, y: -1.07, z: -0.24 },
        { type: "C", x: 3.67, y: 0.16, z: -0.06 },
        { type: "H", x: 4.19, y: 1.08, z: -0.06 },
        { type: "H", x: 4.19, y: -0.30, z: 0.74 },
        { type: "H", x: 4.19, y: -0.30, z: -0.86 },
        { type: "H", x: 2.02, y: 2.33, z: -0.06 },
        { type: "H", x: -0.41, y: 2.04, z: 0.93 },
        { type: "H", x: -0.41, y: 2.04, z: -0.57 },
        { type: "H", x: -1.13, y: 0.16, z: -1.28 },
        { type: "C", x: -2.11, y: 0.16, z: 0.19 },
        { type: "C", x: -2.78, y: 1.30, z: 0.19 },
        { type: "C", x: -2.81, y: -1.17, z: 0.19 },
        { type: "H", x: -3.86, y: 1.30, z: 0.19 },
        { type: "H", x: -2.24, y: 2.25, z: 0.19 },
        { type: "H", x: -3.86, y: -1.42, z: 0.19 },
        { type: "H", x: -3.06, y: -1.82, z: 1.04 },
        { type: "H", x: -3.06, y: -1.82, z: -0.66 },
        { type: "H", x: -0.41, y: -1.72, z: 0.93 },
        { type: "H", x: -0.41, y: -1.72, z: -0.57 },
        { type: "H", x: 1.93, y: -1.72, z: 0.51 },
        { type: "H", x: 1.93, y: -1.72, z: -0.99 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 1 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 1 },
        { from: 5, to: 0, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 6, to: 7, order: 1 },
        { from: 6, to: 8, order: 1 },
        { from: 6, to: 9, order: 1 },
        { from: 1, to: 10, order: 1 },
        { from: 2, to: 11, order: 1 },
        { from: 2, to: 12, order: 1 },
        { from: 3, to: 13, order: 1 },
        { from: 3, to: 14, order: 1 },
        { from: 14, to: 15, order: 2 },
        { from: 14, to: 16, order: 1 },
        { from: 15, to: 17, order: 1 },
        { from: 15, to: 18, order: 1 },
        { from: 16, to: 19, order: 1 },
        { from: 16, to: 20, order: 1 },
        { from: 16, to: 21, order: 1 },
        { from: 4, to: 22, order: 1 },
        { from: 4, to: 23, order: 1 },
       { from: 5, to: 24, order: 1 },
        { from: 5, to: 25, order: 1 }
      ]
    }
  },
  {
    id: "C3H7NO2",
    formula: "C3H7NO2",
    name: "アラニン (Alanine)",
    geometry: "キラル四面体骨格 (メチル側鎖アミノ酸)",
    signature: "C(C-1,C-1,H-1,N-1)|C(C-1,H-1,H-1,H-1)|C(C-1,O-1,O-2)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(N-1)|H(N-1)|H(O-1)|N(C-1,H-1,H-1)|O(C-1,H-1)|O(C-2)",
    desc: "グリシンの次にシンプルなタンパク質構成アミノ酸だ。側鎖にメチル基(-CH3)を持つ疎水性アミノ酸であり、筋肉のエネルギー代謝(グルコース・アラニン回路)でも重要な役割を果たす。",
    model3D: {
      atoms: [
        { type: "C", x: -0.23, y: -0.01, z: -0.25 },
        { type: "N", x: -1.58, y: -0.56, z: 0.10 },
        { type: "C", x: 0.92, y: -0.93, z: -0.40 },
        { type: "O", x: 0.92, y: -2.13, z: -0.60 },
        { type: "O", x: 2.09, y: -0.23, z: -0.20 },
        { type: "C", x: -0.18, y: 1.17, z: 0.70 },
        { type: "H", x: -0.23, y: 0.41, z: -1.27 },
        { type: "H", x: -2.31, y: 0.11, z: -0.13 },
        { type: "H", x: -1.68, y: -1.39, z: -0.47 },
        { type: "H", x: 2.82, y: -0.87, z: -0.30 },
        { type: "H", x: -1.08, y: 1.81, z: 0.60 },
        { type: "H", x: 0.69, y: 1.79, z: 0.47 },
        { type: "H", x: -0.11, y: 0.81, z: 1.73 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 2, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 1, to: 7, order: 1 },
        { from: 1, to: 8, order: 1 },
        { from: 4, to: 9, order: 1 },
        { from: 5, to: 10, order: 1 },
        { from: 5, to: 11, order: 1 },
        { from: 5, to: 12, order: 1 }
      ]
    }
  },
  {
    id: "C3H7NO3",
    formula: "C3H7NO3",
    name: "セリン (Serine)",
    geometry: "キラル四面体骨格 (ヒドロキシメチル側鎖)",
    signature: "C(C-1,C-1,H-1,N-1)|C(C-1,H-1,H-1,O-1)|C(C-1,O-1,O-2)|H(C-1)|H(C-1)|H(C-1)|H(N-1)|H(N-1)|H(O-1)|H(O-1)|N(C-1,H-1,H-1)|O(C-1,H-1)|O(C-1,H-1)|O(C-2)",
    desc: "側鎖にヒドロキシ基(-OH)を持つ極性アミノ酸だ。多くの消化酵素やシグナル伝達タンパク質の活性中心に位置し、リン酸化によって酵素のオン・オフを切り替えるスイッチとなる。",
    model3D: {
      atoms: [
        { type: "C", x: -0.22, y: -0.25, z: -0.29 },
        { type: "N", x: -1.57, y: -0.80, z: 0.06 },
        { type: "C", x: 0.93, y: -1.18, z: -0.44 },
        { type: "O", x: 0.93, y: -2.38, z: -0.64 },
        { type: "O", x: 2.10, y: -0.47, z: -0.24 },
        { type: "C", x: -0.17, y: 0.93, z: 0.66 },
        { type: "O", x: -0.17, y: 2.17, z: -0.07 },
        { type: "H", x: -0.22, y: 0.17, z: -1.31 },
        { type: "H", x: -2.30, y: -0.13, z: -0.17 },
        { type: "H", x: -1.67, y: -1.63, z: -0.51 },
        { type: "H", x: 2.83, y: -1.11, z: -0.34 },
        { type: "H", x: -1.04, y: 0.93, z: 1.33 },
        { type: "H", x: 0.70, y: 0.93, z: 1.33 },
        { type: "H", x: -0.17, y: 2.87, z: 0.60 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 2, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 },
        { from: 5, to: 6, order: 1 },
        { from: 0, to: 7, order: 1 },
        { from: 1, to: 8, order: 1 },
        { from: 1, to: 9, order: 1 },
        { from: 4, to: 10, order: 1 },
        { from: 5, to: 11, order: 1 },
        { from: 5, to: 12, order: 1 },
        { from: 6, to: 13, order: 1 }
      ]
    }
  },
  {
    id: "C3H6O3",
    formula: "C3H6O3",
    name: "乳酸 (Lactic Acid)",
    geometry: "キラルα-ヒドロキシ酸構造",
    signature: "C(C-1,C-1,H-1,O-1)|C(C-1,H-1,H-1,H-1)|C(C-1,O-1,O-2)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(O-1)|H(O-1)|O(C-1,H-1)|O(C-1,H-1)|O(C-2)",
    desc: "生体内の解糖系や乳酸菌の発酵によって生じる代表的なヒドロキシ酸だ。一つの炭素にヒドロキシ基・カルボキシ基・メチル基・水素の4種すべてが結合した不斉中心を持つ。",
    model3D: {
      atoms: [
        { type: "C", x: -0.39, y: -0.13, z: -0.29 },
        { type: "O", x: -1.67, y: -0.65, z: 0.06 },
        { type: "C", x: 0.76, y: -1.05, z: -0.44 },
        { type: "O", x: 0.76, y: -2.25, z: -0.64 },
        { type: "O", x: 1.93, y: -0.35, z: -0.24 },
        { type: "C", x: -0.34, y: 1.05, z: 0.66 },
        { type: "H", x: -0.39, y: 0.29, z: -1.31 },
        { type: "H", x: -2.34, y: 0.02, z: -0.17 },
        { type: "H", x: 2.66, y: -0.99, z: -0.34 },
        { type: "H", x: -1.24, y: 1.69, z: 0.56 },
        { type: "H", x: 0.53, y: 1.67, z: 0.43 },
        { type: "H", x: -0.27, y: 0.69, z: 1.69 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 2, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 1, to: 7, order: 1 },
        { from: 4, to: 8, order: 1 },
        { from: 5, to: 9, order: 1 },
        { from: 5, to: 10, order: 1 },
        { from: 5, to: 11, order: 1 }
      ]
    }
  },
  {
    id: "C6H8O7",
    formula: "C6H8O7",
    name: "クエン酸 (Citric Acid)",
    geometry: "対称トリカルボン酸分岐骨格",
    signature: "C(C-1,C-1,C-1,O-1)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,O-1,O-2)|C(C-1,O-1,O-2)|C(C-1,O-1,O-2)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(O-1)|H(O-1)|H(O-1)|H(O-1)|O(C-1,H-1)|O(C-1,H-1)|O(C-1,H-1)|O(C-1,H-1)|O(C-2)|O(C-2)|O(C-2)",
    desc: "レモンや梅干しに含まれる酸味の主成分であり、全好気性生物のエネルギー産生回路「クエン酸回路(TCAサイクル)」の出発物質だ。3つのカルボキシ基が放射状に広がる。",
    model3D: {
      atoms: [
        { type: "C", x: -0.05, y: 0.14, z: 0.05 },
        { type: "O", x: -0.05, y: 1.49, z: 0.50 },
        { type: "C", x: -0.05, y: -0.51, z: -1.33 },
        { type: "O", x: -1.10, y: -0.51, z: -1.97 },
        { type: "O", x: 1.07, y: -1.04, z: -1.80 },
        { type: "C", x: -1.33, y: -0.31, z: 0.80 },
        { type: "C", x: -2.60, y: 0.39, z: 0.30 },
        { type: "O", x: -2.67, y: 1.59, z: 0.03 },
        { type: "O", x: -3.70, y: -0.38, z: 0.20 },
        { type: "C", x: 1.23, y: -0.31, z: 0.80 },
        { type: "C", x: 2.50, y: 0.39, z: 0.30 },
        { type: "O", x: 2.57, y: 1.59, z: 0.03 },
        { type: "O", x: 3.60, y: -0.38, z: 0.20 },
        { type: "H", x: -0.05, y: 2.09, z: -0.27 },
        { type: "H", x: 1.00, y: -1.44, z: -2.69 },
        { type: "H", x: -1.40, y: -1.38, z: 0.67 },
        { type: "H", x: -1.23, y: -0.11, z: 1.87 },
        { type: "H", x: -4.47, y: 0.12, z: -0.13 },
        { type: "H", x: 1.30, y: -1.38, z: 0.67 },
        { type: "H", x: 1.13, y: -0.11, z: 1.87 },
        { type: "H", x: 4.37, y: 0.12, z: -0.13 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 13, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 2, to: 4, order: 1 },
        { from: 4, to: 14, order: 1 },
        { from: 0, to: 5, order: 1 },
        { from: 5, to: 15, order: 1 },
        { from: 5, to: 16, order: 1 },
        { from: 5, to: 6, order: 1 },
        { from: 6, to: 7, order: 2 },
        { from: 6, to: 8, order: 1 },
        { from: 8, to: 17, order: 1 },
        { from: 0, to: 9, order: 1 },
        { from: 9, to: 18, order: 1 },
        { from: 9, to: 19, order: 1 },
        { from: 9, to: 10, order: 1 },
        { from: 10, to: 11, order: 2 },
        { from: 10, to: 12, order: 1 },
        { from: 12, to: 20, order: 1 }
      ]
    }
  },
  {
    id: "C5H5N5",
    formula: "C5H5N5",
    name: "アデニン (Adenine)",
    geometry: "プリン二環性芳香族平面構造 (DNA/RNA塩基)",
    signature: "C(C-1,C-2,N-1)|C(C-1,N-1,N-2)|C(C-2,N-1,N-1)|C(H-1,N-1,N-2)|C(H-1,N-1,N-2)|H(C-1)|H(C-1)|H(N-1)|H(N-1)|H(N-1)|N(C-1,C-1,H-1)|N(C-1,C-2)|N(C-1,C-2)|N(C-1,C-2)|N(C-1,H-1,H-1)",
    desc: "DNAとRNAの遺伝暗号を構成するプリン塩基であり、生体のエネルギー通貨ATPの骨格でもある。酸素原子を一切含まず、シアン化水素5分子が重合した組成式(HCN)5を持つ。",
    model3D: {
      atoms: [
        { type: "N", x: -1.33, y: 1.62, z: 0.00 },
        { type: "C", x: -0.13, y: 2.32, z: 0.00 },
        { type: "N", x: 1.07, y: 1.62, z: 0.00 },
        { type: "C", x: 1.07, y: 0.22, z: 0.00 },
        { type: "C", x: -0.13, y: -0.48, z: 0.00 },
        { type: "C", x: -1.33, y: 0.22, z: 0.00 },
        { type: "N", x: 0.29, y: -1.80, z: 0.00 },
        { type: "C", x: 1.62, y: -1.80, z: 0.00 },
        { type: "N", x: 2.09, y: -0.56, z: 0.00 },
        { type: "N", x: -2.51, y: -0.46, z: 0.00 },
        { type: "H", x: -0.13, y: 3.40, z: 0.00 },
        { type: "H", x: 2.25, y: -2.68, z: 0.00 },
        { type: "H", x: 3.05, y: -0.23, z: 0.00 },
        { type: "H", x: -3.35, y: 0.10, z: 0.00 },
        { type: "H", x: -2.55, y: -1.46, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 4, to: 6, order: 1 },
        { from: 6, to: 7, order: 2 },
        { from: 7, to: 8, order: 1 },
        { from: 8, to: 3, order: 1 },
        { from: 5, to: 9, order: 1 },
        { from: 1, to: 10, order: 1 },
        { from: 7, to: 11, order: 1 },
        { from: 8, to: 12, order: 1 },
        { from: 9, to: 13, order: 1 },
        { from: 9, to: 14, order: 1 }
      ]
    }
  },
  {
    id: "C5H6N2O2",
    formula: "C5H6N2O2",
    name: "チミン (Thymine)",
    geometry: "ピリミジン平面六員環 (DNA固有塩基)",
    signature: "C(C-1,C-1,C-2)|C(C-1,H-1,H-1,H-1)|C(C-1,N-1,O-2)|C(C-2,H-1,N-1)|C(N-1,N-1,O-2)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(N-1)|H(N-1)|N(C-1,C-1,H-1)|N(C-1,C-1,H-1)|O(C-2)|O(C-2)",
    desc: "DNA二重らせんの中でアデニンと特異的に対合するピリミジン塩基だ。ウラシルの5位にメチル基が付いた構造を持ち、遺伝情報の長期保存に適した化学的安定性を備える。",
    model3D: {
      atoms: [
        { type: "N", x: -1.19, y: -1.36, z: 0.01 },
        { type: "C", x: -0.01, y: -2.04, z: 0.01 },
        { type: "N", x: 1.17, y: -1.36, z: 0.01 },
        { type: "C", x: 1.17, y: 0.00, z: 0.01 },
        { type: "C", x: -0.01, y: 0.68, z: 0.01 },
        { type: "C", x: -1.19, y: 0.00, z: 0.01 },
        { type: "O", x: -0.01, y: -3.26, z: 0.01 },
        { type: "O", x: 2.23, y: 0.61, z: 0.01 },
        { type: "C", x: -0.01, y: 2.18, z: 0.01 },
        { type: "H", x: -2.06, y: -1.86, z: 0.01 },
        { type: "H", x: 2.04, y: -1.86, z: 0.01 },
        { type: "H", x: -2.13, y: 0.54, z: 0.01 },
        { type: "H", x: -0.01, y: 2.70, z: 0.97 },
        { type: "H", x: 0.87, y: 2.50, z: -0.51 },
        { type: "H", x: -0.89, y: 2.50, z: -0.51 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 1 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 1, to: 6, order: 2 },
        { from: 3, to: 7, order: 2 },
        { from: 4, to: 8, order: 1 },
        { from: 0, to: 9, order: 1 },
        { from: 2, to: 10, order: 1 },
        { from: 5, to: 11, order: 1 },
        { from: 8, to: 12, order: 1 },
        { from: 8, to: 13, order: 1 },
        { from: 8, to: 14, order: 1 }
      ]
    }
  },
  {
    id: "C4H5N3O",
    formula: "C4H5N3O",
    name: "シトシン (Cytosine)",
    geometry: "ピリミジン平面六員環 (DNA/RNA塩基)",
    signature: "C(C-1,C-2,H-1)|C(C-1,N-1,N-2)|C(C-2,H-1,N-1)|C(N-1,N-1,O-2)|H(C-1)|H(C-1)|H(N-1)|H(N-1)|H(N-1)|N(C-1,C-1,H-1)|N(C-1,C-2)|N(C-1,H-1,H-1)|O(C-2)",
    desc: "DNAおよびRNAに共通して含まれるピリミジン塩基で、グアニンと3本の強い水素結合で対合する。真核生物ではC5位のメチル化が遺伝子発現のエピジェネティック制御を担う。",
    model3D: {
      atoms: [
        { type: "N", x: -1.47, y: -1.02, z: 0.00 },
        { type: "C", x: -0.29, y: -1.70, z: 0.00 },
        { type: "N", x: 0.89, y: -1.02, z: 0.00 },
        { type: "C", x: 0.89, y: 0.34, z: 0.00 },
        { type: "C", x: -0.29, y: 1.02, z: 0.00 },
        { type: "C", x: -1.47, y: 0.34, z: 0.00 },
        { type: "O", x: -0.29, y: -2.92, z: 0.00 },
        { type: "N", x: 2.07, y: 1.02, z: 0.00 },
        { type: "H", x: -2.34, y: -1.52, z: 0.00 },
        { type: "H", x: -0.29, y: 2.10, z: 0.00 },
        { type: "H", x: -2.41, y: 0.88, z: 0.00 },
        { type: "H", x: 2.93, y: 0.48, z: 0.00 },
        { type: "H", x: 2.09, y: 2.02, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 1, to: 6, order: 2 },
        { from: 3, to: 7, order: 1 },
        { from: 0, to: 8, order: 1 },
        { from: 4, to: 9, order: 1 },
        { from: 5, to: 10, order: 1 },
        { from: 7, to: 11, order: 1 },
        { from: 7, to: 12, order: 1 }
      ]
    }
  },
  {
    id: "C5H5N5O",
    formula: "C5H5N5O",
    name: "グアニン (Guanine)",
    geometry: "プリン二環性芳香族平面構造 (DNA/RNA塩基)",
    signature: "C(C-1,C-2,N-1)|C(C-1,N-1,O-2)|C(C-2,N-1,N-1)|C(H-1,N-1,N-2)|C(N-1,N-1,N-2)|H(C-1)|H(N-1)|H(N-1)|H(N-1)|H(N-1)|N(C-1,C-1,H-1)|N(C-1,C-1,H-1)|N(C-1,C-2)|N(C-1,C-2)|N(C-1,H-1,H-1)|O(C-2)",
    desc: "遺伝暗号のGを担うプリン塩基で、シトシンと3本の水素結合を形成してDNA二重らせんを強固に安定化する。魚のウロコやタチウオの銀白色の光沢結晶の正体でもある。",
    model3D: {
      atoms: [
        { type: "N", x: -1.55, y: 0.85, z: 0.00 },
        { type: "C", x: -0.35, y: 1.55, z: 0.00 },
        { type: "N", x: 0.85, y: 0.85, z: 0.00 },
        { type: "C", x: 0.85, y: -0.55, z: 0.00 },
        { type: "C", x: -0.35, y: -1.25, z: 0.00 },
        { type: "C", x: -1.55, y: -0.55, z: 0.00 },
        { type: "N", x: 0.07, y: -2.57, z: 0.00 },
        { type: "C", x: 1.40, y: -2.57, z: 0.00 },
        { type: "N", x: 1.87, y: -1.33, z: 0.00 },
        { type: "O", x: -2.61, y: -1.17, z: 0.00 },
        { type: "N", x: -0.35, y: 2.91, z: 0.00 },
        { type: "H", x: -2.41, y: 1.35, z: 0.00 },
        { type: "H", x: 2.03, y: -3.45, z: 0.00 },
        { type: "H", x: 2.83, y: -1.00, z: 0.00 },
        { type: "H", x: -1.21, y: 3.43, z: 0.00 },
        { type: "H", x: 0.51, y: 3.43, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 2 },
        { from: 2, to: 3, order: 1 },
        { from: 3, to: 4, order: 2 },
        { from: 4, to: 5, order: 1 },
        { from: 5, to: 0, order: 1 },
        { from: 4, to: 6, order: 1 },
        { from: 6, to: 7, order: 2 },
        { from: 7, to: 8, order: 1 },
        { from: 8, to: 3, order: 1 },
        { from: 5, to: 9, order: 2 },
        { from: 1, to: 10, order: 1 },
        { from: 0, to: 11, order: 1 },
        { from: 7, to: 12, order: 1 },
        { from: 8, to: 13, order: 1 },
        { from: 10, to: 14, order: 1 },
        { from: 10, to: 15, order: 1 }
      ]
    }
  },
  {
    id: "C5H10O5",
    formula: "C5H10O5",
    name: "リボース (Ribose)",
    geometry: "フラノース五員環構造 (五炭糖)",
    signature: "C(C-1,C-1,H-1,O-1)|C(C-1,C-1,H-1,O-1)|C(C-1,C-1,H-1,O-1)|C(C-1,H-1,H-1,O-1)|C(C-1,H-1,O-1,O-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(O-1)|H(O-1)|H(O-1)|H(O-1)|O(C-1,C-1)|O(C-1,H-1)|O(C-1,H-1)|O(C-1,H-1)|O(C-1,H-1)",
    desc: "RNA(リボ核酸)やATP・NADHなど生命の根幹分子の背骨を形作る五炭糖だ。酸素1個と炭素4個が作る五員環の周囲に4つのヒドロキシ基が立体的に配置されている。",
    model3D: {
      atoms: [
        { type: "O", x: 0.49, y: 1.53, z: 0.20 },
        { type: "C", x: 1.65, y: 0.71, z: 0.00 },
        { type: "C", x: 1.21, y: -0.69, z: 0.22 },
        { type: "C", x: -0.23, y: -0.69, z: -0.06 },
        { type: "C", x: -0.67, y: 0.71, z: 0.16 },
        { type: "C", x: -1.99, y: 1.17, z: -0.40 },
        { type: "O", x: 2.81, y: 1.10, z: 0.70 },
        { type: "H", x: 3.54, y: 0.50, z: 0.50 },
        { type: "H", x: 1.87, y: 0.80, z: -1.06 },
        { type: "O", x: 1.97, y: -1.63, z: -0.50 },
        { type: "H", x: 1.61, y: -2.50, z: -0.27 },
        { type: "H", x: 1.34, y: -0.90, z: 1.28 },
        { type: "O", x: -0.99, y: -1.63, z: 0.66 },
        { type: "H", x: -0.63, y: -2.50, z: 0.43 },
        { type: "H", x: -0.36, y: -0.90, z: -1.12 },
        { type: "H", x: -0.73, y: 0.83, z: 1.24 },
        { type: "O", x: -2.96, y: 0.17, z: -0.17 },
        { type: "H", x: -3.79, y: 0.50, z: -0.50 },
        { type: "H", x: -1.89, y: 1.33, z: -1.47 },
        { type: "H", x: -2.29, y: 2.10, z: 0.10 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 1 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 0, order: 1 },
        { from: 4, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 6, to: 7, order: 1 },
        { from: 1, to: 8, order: 1 },
        { from: 2, to: 9, order: 1 },
        { from: 9, to: 10, order: 1 },
        { from: 2, to: 11, order: 1 },
        { from: 3, to: 12, order: 1 },
        { from: 12, to: 13, order: 1 },
        { from: 3, to: 14, order: 1 },
        { from: 4, to: 15, order: 1 },
        { from: 5, to: 16, order: 1 },
        { from: 16, to: 17, order: 1 },
        { from: 5, to: 18, order: 1 },
        { from: 5, to: 19, order: 1 }
      ]
    }
  },
  {
    id: "C6H12O6",
    formula: "C6H12O6",
    name: "グルコース (Glucose)",
    geometry: "ピラノースいす型六員環構造 (六炭糖)",
    signature: "C(C-1,C-1,H-1,O-1)|C(C-1,C-1,H-1,O-1)|C(C-1,C-1,H-1,O-1)|C(C-1,C-1,H-1,O-1)|C(C-1,H-1,H-1,O-1)|C(C-1,H-1,O-1,O-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(O-1)|H(O-1)|H(O-1)|H(O-1)|H(O-1)|O(C-1,C-1)|O(C-1,H-1)|O(C-1,H-1)|O(C-1,H-1)|O(C-1,H-1)|O(C-1,H-1)",
    desc: "光合成によって作られ、地球上のほぼすべての生物がエネルギー源として利用するブドウ糖だ。すべての置換基がいす型六員環のエクアトリアル位に並ぶ極めて安定な立体構造をとる。",
    model3D: {
      atoms: [
        { type: "C", x: 1.86, y: 0.23, z: 0.14 },
        { type: "C", x: 1.15, y: -0.21, z: 1.38 },
        { type: "C", x: -0.27, y: 0.23, z: 1.38 },
        { type: "C", x: -0.98, y: -0.21, z: 0.14 },
        { type: "C", x: -0.27, y: 0.23, z: -1.10 },
        { type: "O", x: 1.12, y: -0.19, z: -1.06 },
        { type: "O", x: 3.19, y: -0.24, z: 0.14 },
        { type: "H", x: 3.76, y: 0.53, z: 0.14 },
        { type: "H", x: 1.86, y: 1.31, z: 0.14 },
        { type: "O", x: 1.82, y: 0.26, z: 2.56 },
        { type: "H", x: 2.76, y: 0.06, z: 2.49 },
        { type: "H", x: 1.15, y: -1.29, z: 1.38 },
        { type: "O", x: -0.94, y: -0.24, z: 2.56 },
        { type: "H", x: -1.88, y: -0.04, z: 2.49 },
        { type: "H", x: -0.27, y: 1.31, z: 1.38 },
        { type: "O", x: -2.31, y: 0.26, z: 0.14 },
        { type: "H", x: -2.88, y: -0.51, z: 0.14 },
        { type: "H", x: -0.98, y: -1.29, z: 0.14 },
        { type: "C", x: -0.98, y: -0.24, z: -2.38 },
        { type: "H", x: -0.27, y: 1.31, z: -1.10 },
        { type: "O", x: -2.34, y: 0.16, z: -2.38 },
        { type: "H", x: -2.81, y: -0.24, z: -3.14 },
        { type: "H", x: -0.91, y: -1.32, z: -2.44 },
        { type: "H", x: -0.48, y: 0.19, z: -3.24 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 1 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 1 },
        { from: 5, to: 0, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 6, to: 7, order: 1 },
        { from: 0, to: 8, order: 1 },
        { from: 1, to: 9, order: 1 },
        { from: 9, to: 10, order: 1 },
        { from: 1, to: 11, order: 1 },
        { from: 2, to: 12, order: 1 },
        { from: 12, to: 13, order: 1 },
        { from: 2, to: 14, order: 1 },
        { from: 3, to: 15, order: 1 },
        { from: 15, to: 16, order: 1 },
        { from: 3, to: 17, order: 1 },
        { from: 4, to: 18, order: 1 },
        { from: 4, to: 19, order: 1 },
        { from: 18, to: 20, order: 1 },
        { from: 20, to: 21, order: 1 },
        { from: 18, to: 22, order: 1 },
        { from: 18, to: 23, order: 1 }
      ]
    }
  },
  {
    id: "C10H16_ADAMANTANE",
    formula: "C10H16",
    name: "アダマンタン (Adamantane)",
    geometry: "ダイヤモンド格子かご型構造 (Td対称)",
    signature: "C(C-1,C-1,C-1,H-1)|C(C-1,C-1,C-1,H-1)|C(C-1,C-1,C-1,H-1)|C(C-1,C-1,C-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "ダイヤモンドの結晶格子から最小単位を切り出して水素で終端した「かご型炭化水素」だ。4つのいす型シクロヘキサン環が立体的に組み合わさった極めて美しい対称構造を持つ。",
    model3D: {
      atoms: [
        { type: "C", x: 0.88, y: 0.88, z: 0.88 },
        { type: "C", x: -0.88, y: -0.88, z: 0.88 },
        { type: "C", x: -0.88, y: 0.88, z: -0.88 },
        { type: "C", x: 0.88, y: -0.88, z: -0.88 },
        { type: "C", x: 0.00, y: 0.00, z: 1.76 },
        { type: "C", x: 0.00, y: 1.76, z: 0.00 },
        { type: "C", x: 1.76, y: 0.00, z: 0.00 },
        { type: "C", x: -1.76, y: 0.00, z: 0.00 },
        { type: "C", x: 0.00, y: -1.76, z: 0.00 },
        { type: "C", x: 0.00, y: 0.00, z: -1.76 },
        { type: "H", x: 1.51, y: 1.51, z: 1.51 },
        { type: "H", x: -1.51, y: -1.51, z: 1.51 },
        { type: "H", x: -1.51, y: 1.51, z: -1.51 },
        { type: "H", x: 1.51, y: -1.51, z: -1.51 },
        { type: "H", x: 0.63, y: -0.63, z: 2.39 },
        { type: "H", x: -0.63, y: 0.63, z: 2.39 },
        { type: "H", x: 0.63, y: 2.39, z: -0.63 },
        { type: "H", x: -0.63, y: 2.39, z: 0.63 },
        { type: "H", x: 2.39, y: 0.63, z: -0.63 },
        { type: "H", x: 2.39, y: -0.63, z: 0.63 },
        { type: "H", x: -2.39, y: 0.63, z: -0.63 },
        { type: "H", x: -2.39, y: -0.63, z: 0.63 },
        { type: "H", x: 0.63, y: -2.39, z: -0.63 },
        { type: "H", x: -0.63, y: -2.39, z: 0.63 },
        { type: "H", x: 0.63, y: 0.63, z: -2.39 },
        { type: "H", x: -0.63, y: -0.63, z: -2.39 }
      ],
      bonds: [
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 },
        { from: 2, to: 5, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 3, to: 6, order: 1 },
        { from: 1, to: 7, order: 1 },
        { from: 2, to: 7, order: 1 },
        { from: 1, to: 8, order: 1 },
        { from: 3, to: 8, order: 1 },
        { from: 2, to: 9, order: 1 },
        { from: 3, to: 9, order: 1 },
        { from: 0, to: 10, order: 1 },
        { from: 1, to: 11, order: 1 },
        { from: 2, to: 12, order: 1 },
        { from: 3, to: 13, order: 1 },
        { from: 4, to: 14, order: 1 },
        { from: 4, to: 15, order: 1 },
        { from: 5, to: 16, order: 1 },
        { from: 5, to: 17, order: 1 },
        { from: 6, to: 18, order: 1 },
        { from: 6, to: 19, order: 1 },
        { from: 7, to: 20, order: 1 },
        { from: 7, to: 21, order: 1 },
        { from: 8, to: 22, order: 1 },
        { from: 8, to: 23, order: 1 },
        { from: 9, to: 24, order: 1 },
        { from: 9, to: 25, order: 1 }
      ]
    }
  },
  {
    id: "C14H10",
    formula: "C14H10",
    name: "アントラセン (Anthracene)",
    geometry: "直線三環式芳香族平面構造 (14π電子系)",
    signature: "C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "3つのベンゼン環が直線状に縮合した多環芳香族炭化水素だ。14個のπ電子が分子全体にわたって非局在化しており、紫外線を当てると青紫色の美しい蛍光を発する。",
    model3D: {
      atoms: [
        { type: "C", x: -2.42, y: 1.40, z: 0.00 },
        { type: "C", x: -3.63, y: 0.70, z: 0.00 },
        { type: "C", x: -3.63, y: -0.70, z: 0.00 },
        { type: "C", x: -2.42, y: -1.40, z: 0.00 },
        { type: "C", x: -1.21, y: 0.70, z: 0.00 },
        { type: "C", x: -1.21, y: -0.70, z: 0.00 },
        { type: "C", x: -0.00, y: 1.40, z: 0.00 },
        { type: "C", x: -0.00, y: -1.40, z: 0.00 },
        { type: "C", x: 1.21, y: 0.70, z: 0.00 },
        { type: "C", x: 1.21, y: -0.70, z: 0.00 },
        { type: "C", x: 2.42, y: 1.40, z: 0.00 },
        { type: "C", x: 3.63, y: 0.70, z: 0.00 },
        { type: "C", x: 3.63, y: -0.70, z: 0.00 },
        { type: "C", x: 2.42, y: -1.40, z: 0.00 },
        { type: "H", x: -2.42, y: 2.48, z: 0.00 },
        { type: "H", x: -4.57, y: 1.24, z: 0.00 },
        { type: "H", x: -4.57, y: -1.24, z: 0.00 },
        { type: "H", x: -2.42, y: -2.48, z: 0.00 },
        { type: "H", x: -0.00, y: 2.48, z: 0.00 },
        { type: "H", x: -0.00, y: -2.48, z: 0.00 },
        { type: "H", x: 2.42, y: 2.48, z: 0.00 },
        { type: "H", x: 4.57, y: 1.24, z: 0.00 },
        { type: "H", x: 4.57, y: -1.24, z: 0.00 },
        { type: "H", x: 2.42, y: -2.48, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 5, order: 1 },
        { from: 5, to: 4, order: 2 },
        { from: 4, to: 0, order: 1 },
        { from: 4, to: 6, order: 1 },
        { from: 6, to: 8, order: 2 },
        { from: 8, to: 9, order: 1 },
        { from: 9, to: 7, order: 2 },
        { from: 7, to: 5, order: 1 },
        { from: 8, to: 10, order: 1 },
        { from: 10, to: 11, order: 2 },
        { from: 11, to: 12, order: 1 },
        { from: 12, to: 13, order: 2 },
        { from: 13, to: 9, order: 1 },
        { from: 0, to: 14, order: 1 },
        { from: 1, to: 15, order: 1 },
        { from: 2, to: 16, order: 1 },
        { from: 3, to: 17, order: 1 },
        { from: 6, to: 18, order: 1 },
        { from: 7, to: 19, order: 1 },
        { from: 10, to: 20, order: 1 },
        { from: 11, to: 21, order: 1 },
       { from: 12, to: 22, order: 1 },
        { from: 13, to: 23, order: 1 }
      ]
    }
  },
  {
    id: "C5H11NO2",
    formula: "C5H11NO2",
    name: "バリン (Valine)",
    geometry: "キラル四面体骨格 (イソプロピル側鎖必須アミノ酸)",
    signature: "C(C-1,C-1,C-1,H-1)|C(C-1,C-1,H-1,N-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|C(C-1,O-1,O-2)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(N-1)|H(N-1)|H(O-1)|N(C-1,H-1,H-1)|O(C-1,H-1)|O(C-2)",
    desc: "筋肉の修復やエネルギー代謝を支える分岐鎖アミノ酸(BCAA)の一つだ。側鎖に二股に分かれたイソプロピル基を持つ疎水性アミノ酸で、タンパク質の立体構造の内部を安定化する。",
    model3D: {
      atoms: [
        { type: "C", x: -0.19, y: -0.59, z: -0.42 },
        { type: "N", x: -1.54, y: -1.14, z: -0.07 },
        { type: "C", x: 0.96, y: -1.51, z: -0.57 },
        { type: "O", x: 0.96, y: -2.71, z: -0.77 },
        { type: "O", x: 2.13, y: -0.81, z: -0.37 },
        { type: "C", x: -0.14, y: 0.59, z: 0.53 },
        { type: "C", x: -1.34, y: 1.53, z: 0.43 },
        { type: "C", x: 1.13, y: 1.39, z: 0.33 },
        { type: "H", x: -0.19, y: -0.17, z: -1.44 },
        { type: "H", x: -2.27, y: -0.47, z: -0.30 },
        { type: "H", x: -1.64, y: -1.97, z: -0.64 },
        { type: "H", x: 2.86, y: -1.45, z: -0.47 },
        { type: "H", x: -0.11, y: 0.23, z: 1.56 },
        { type: "H", x: -2.29, y: 1.98, z: 0.43 },
        { type: "H", x: -1.69, y: 0.88, z: 1.21 },
        { type: "H", x: -1.69, y: 0.88, z: -0.35 },
        { type: "H", x: 2.08, y: 1.84, z: 0.33 },
        { type: "H", x: 1.48, y: 0.74, z: 1.11 },
        { type: "H", x: 1.48, y: 0.74, z: -0.45 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 2, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 },
        { from: 5, to: 6, order: 1 },
        { from: 5, to: 7, order: 1 },
        { from: 0, to: 8, order: 1 },
        { from: 1, to: 9, order: 1 },
        { from: 1, to: 10, order: 1 },
        { from: 4, to: 11, order: 1 },
        { from: 5, to: 12, order: 1 },
        { from: 6, to: 13, order: 1 },
        { from: 6, to: 14, order: 1 },
        { from: 6, to: 15, order: 1 },
        { from: 7, to: 16, order: 1 },
        { from: 7, to: 17, order: 1 },
        { from: 7, to: 18, order: 1 }
      ]
    }
  },
  {
    id: "C6H13NO2",
    formula: "C6H13NO2",
    name: "ロイシン (Leucine)",
    geometry: "キラル四面体骨格 (イソブチル側鎖必須アミノ酸)",
    signature: "C(C-1,C-1,C-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,N-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|C(C-1,O-1,O-2)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(N-1)|H(N-1)|H(O-1)|N(C-1,H-1,H-1)|O(C-1,H-1)|O(C-2)",
    desc: "タンパク質合成のスイッチ(mTOR経路)を直接活性化する重要な必須アミノ酸だ。側鎖に大きなイソブチル基を持ち、ロイシンジッパーと呼ばれるDNA結合タンパク質の立体構造を形成する。",
    model3D: {
      atoms: [
        { type: "C", x: -0.17, y: -1.25, z: -0.24 },
        { type: "N", x: -1.52, y: -1.80, z: 0.11 },
        { type: "C", x: 0.98, y: -2.17, z: -0.39 },
        { type: "O", x: 0.98, y: -3.37, z: -0.59 },
        { type: "O", x: 2.15, y: -1.47, z: -0.19 },
        { type: "C", x: -0.12, y: -0.07, z: 0.71 },
        { type: "C", x: -0.12, y: 1.23, z: -0.09 },
        { type: "C", x: -1.32, y: 2.10, z: 0.21 },
        { type: "C", x: 1.15, y: 2.00, z: 0.11 },
        { type: "H", x: -0.17, y: -0.83, z: -1.26 },
        { type: "H", x: -2.25, y: -1.13, z: -0.12 },
        { type: "H", x: -1.62, y: -2.63, z: -0.46 },
        { type: "H", x: 2.88, y: -2.11, z: -0.29 },
        { type: "H", x: -0.99, y: -0.07, z: 1.38 },
        { type: "H", x: 0.75, y: -0.07, z: 1.38 },
        { type: "H", x: -0.12, y: 0.97, z: -1.15 },
        { type: "H", x: -2.27, y: 2.55, z: 0.21 },
        { type: "H", x: -1.67, y: 1.45, z: 0.99 },
        { type: "H", x: -1.67, y: 1.45, z: -0.57 },
        { type: "H", x: 2.10, y: 2.45, z: 0.11 },
        { type: "H", x: 1.50, y: 1.35, z: 0.89 },
        { type: "H", x: 1.50, y: 1.35, z: -0.67 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 2, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 },
        { from: 5, to: 6, order: 1 },
        { from: 6, to: 7, order: 1 },
        { from: 6, to: 8, order: 1 },
        { from: 0, to: 9, order: 1 },
        { from: 1, to: 10, order: 1 },
        { from: 1, to: 11, order: 1 },
        { from: 4, to: 12, order: 1 },
        { from: 5, to: 13, order: 1 },
        { from: 5, to: 14, order: 1 },
        { from: 6, to: 15, order: 1 },
        { from: 7, to: 16, order: 1 },
        { from: 7, to: 17, order: 1 },
        { from: 7, to: 18, order: 1 },
        { from: 8, to: 19, order: 1 },
        { from: 8, to: 20, order: 1 },
        { from: 8, to: 21, order: 1 }
      ]
    }
  },
  {
    id: "C5H9NO2",
    formula: "C5H9NO2",
    name: "プロリン (Proline)",
    geometry: "ピロリジン五員環骨格 (環状アミノ酸)",
    signature: "C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,N-1)|C(C-1,H-1,H-1,N-1)|C(C-1,O-1,O-2)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(N-1)|H(O-1)|N(C-1,C-1,H-1)|O(C-1,H-1)|O(C-2)",
    desc: "側鎖が自身の窒素原子と繋がって五員環を作る唯一無二の環状アミノ酸だ。結合角が固定されているためタンパク質鎖に急な折れ曲がりを作り、コラーゲンの三重らせん構造を支える。",
    model3D: {
      atoms: [
        { type: "N", x: -0.80, y: 0.94, z: -0.03 },
        { type: "C", x: 0.53, y: 0.41, z: -0.33 },
        { type: "C", x: 0.27, y: -1.06, z: -0.00 },
        { type: "C", x: -1.20, y: -1.16, z: -0.36 },
        { type: "C", x: -1.80, y: 0.14, z: 0.07 },
        { type: "C", x: 1.70, y: 1.04, z: 0.37 },
        { type: "O", x: 1.77, y: 2.21, z: 0.70 },
        { type: "O", x: 2.73, y: 0.17, z: 0.54 },
        { type: "H", x: -1.00, y: 1.87, z: -0.36 },
        { type: "H", x: 0.70, y: 0.54, z: -1.40 },
        { type: "H", x: 0.90, y: -1.76, z: -0.56 },
        { type: "H", x: 0.43, y: -1.23, z: 1.07 },
        { type: "H", x: -1.37, y: -1.26, z: -1.43 },
        { type: "H", x: -1.63, y: -2.03, z: 0.14 },
        { type: "H", x: -2.70, y: 0.37, z: -0.50 },
        { type: "H", x: -2.03, y: 0.07, z: 1.14 },
        { type: "H", x: 3.43, y: 0.67, z: 0.97 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 1 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 0, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 5, to: 6, order: 2 },
        { from: 5, to: 7, order: 1 },
        { from: 0, to: 8, order: 1 },
        { from: 1, to: 9, order: 1 },
        { from: 2, to: 10, order: 1 },
        { from: 2, to: 11, order: 1 },
        { from: 3, to: 12, order: 1 },
        { from: 3, to: 13, order: 1 },
        { from: 4, to: 14, order: 1 },
        { from: 4, to: 15, order: 1 },
        { from: 7, to: 16, order: 1 }
      ]
    }
  },
  {
    id: "C6H9N3O2",
    formula: "C6H9N3O2",
    name: "ヒスチジン (Histidine)",
    geometry: "イミダゾール芳香環側鎖アミノ酸",
    signature: "C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,N-1)|C(C-1,C-2,N-1)|C(C-1,O-1,O-2)|C(C-2,H-1,N-1)|C(H-1,N-1,N-2)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(N-1)|H(N-1)|H(N-1)|H(O-1)|N(C-1,C-1,H-1)|N(C-1,C-2)|N(C-1,H-1,H-1)|O(C-1,H-1)|O(C-2)",
    desc: "側鎖に窒素を2個含むイミダゾール五員環を持つ塩基性アミノ酸だ。中性付近でプロトンを受け渡しできる性質ゆえに、多くの酵素の触媒中心やヘモグロビンの鉄結合部位で活躍する。",
    model3D: {
      atoms: [
        { type: "C", x: -0.24, y: -1.49, z: 0.02 },
        { type: "N", x: -1.59, y: -2.04, z: 0.37 },
        { type: "C", x: 0.91, y: -2.41, z: -0.13 },
        { type: "O", x: 0.91, y: -3.61, z: -0.33 },
        { type: "O", x: 2.08, y: -1.71, z: 0.07 },
        { type: "C", x: -0.19, y: -0.31, z: 0.97 },
        { type: "C", x: -0.19, y: 0.99, z: 0.17 },
        { type: "N", x: -1.32, y: 1.73, z: -0.10 },
        { type: "C", x: -0.96, y: 2.96, z: -0.56 },
        { type: "N", x: 0.34, y: 3.06, z: -0.60 },
        { type: "C", x: 0.86, y: 1.83, z: -0.16 },
        { type: "H", x: -0.24, y: -1.07, z: -1.00 },
        { type: "H", x: -2.32, y: -1.37, z: 0.14 },
        { type: "H", x: -1.69, y: -2.87, z: -0.20 },
        { type: "H", x: 2.81, y: -2.35, z: -0.03 },
        { type: "H", x: -1.06, y: -0.31, z: 1.64 },
        { type: "H", x: 0.68, y: -0.31, z: 1.64 },
        { type: "H", x: -1.66, y: 3.76, z: -0.86 },
        { type: "H", x: 0.88, y: 3.89, z: -0.90 },
        { type: "H", x: 1.90, y: 1.59, z: -0.06 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 2, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 },
        { from: 5, to: 6, order: 1 },
        { from: 6, to: 7, order: 1 },
        { from: 7, to: 8, order: 2 },
        { from: 8, to: 9, order: 1 },
        { from: 9, to: 10, order: 1 },
        { from: 10, to: 6, order: 2 },
        { from: 0, to: 11, order: 1 },
        { from: 1, to: 12, order: 1 },
        { from: 1, to: 13, order: 1 },
        { from: 4, to: 14, order: 1 },
        { from: 5, to: 15, order: 1 },
        { from: 5, to: 16, order: 1 },
        { from: 8, to: 17, order: 1 },
       { from: 9, to: 18, order: 1 },
        { from: 10, to: 19, order: 1 }
      ]
    }
  },
  {
    id: "C11H12N2O2",
    formula: "C11H12N2O2",
    name: "トリプトファン (Tryptophan)",
    geometry: "インドール二環性芳香族側鎖アミノ酸",
    signature: "C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,N-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,N-1)|C(C-1,O-1,O-2)|C(C-2,H-1,N-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(N-1)|H(N-1)|H(N-1)|H(O-1)|N(C-1,C-1,H-1)|N(C-1,H-1,H-1)|O(C-1,H-1)|O(C-2)",
    desc: "20種類のアミノ酸の中で最大のインドール二環骨格を持つ必須アミノ酸だ。脳内では幸福感や精神安定をもたらす神経伝達物質セロトニンや、睡眠ホルモンメラトニンの原料となる。",
    model3D: {
      atoms: [
        { type: "C", x: -1.76, y: -1.60, z: -0.03 },
        { type: "N", x: -3.06, y: -2.10, z: 0.32 },
        { type: "C", x: -0.66, y: -2.53, z: -0.18 },
        { type: "O", x: -0.66, y: -3.73, z: -0.38 },
        { type: "O", x: 0.51, y: -1.83, z: 0.02 },
        { type: "C", x: -1.66, y: -0.37, z: 0.89 },
        { type: "C", x: -0.76, y: 0.73, z: 0.32 },
        { type: "C", x: -1.23, y: 2.00, z: 0.09 },
        { type: "N", x: -0.16, y: 2.83, z: -0.28 },
        { type: "C", x: 0.97, y: 2.07, z: -0.28 },
        { type: "C", x: 0.61, y: 0.73, z: 0.09 },
        { type: "C", x: 1.54, y: -0.30, z: 0.19 },
        { type: "C", x: 2.87, y: 0.03, z: -0.08 },
        { type: "C", x: 3.24, y: 1.37, z: -0.45 },
        { type: "C", x: 2.31, y: 2.40, z: -0.55 },
        { type: "H", x: -1.76, y: -1.20, z: -1.05 },
        { type: "H", x: -3.79, y: -1.43, z: 0.09 },
        { type: "H", x: -3.16, y: -2.93, z: -0.25 },
        { type: "H", x: 1.24, y: -2.47, z: -0.08 },
        { type: "H", x: -2.63, y: 0.03, z: 1.12 },
        { type: "H", x: -1.26, y: -0.70, z: 1.85 },
        { type: "H", x: -2.26, y: 2.30, z: 0.19 },
        { type: "H", x: -0.19, y: 3.81, z: -0.51 },
        { type: "H", x: 1.25, y: -1.33, z: 0.47 },
        { type: "H", x: 3.61, y: -0.77, z: -0.01 },
        { type: "H", x: 4.27, y: 1.60, z: -0.65 },
        { type: "H", x: 2.61, y: 3.43, z: -0.83 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 2, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 },
        { from: 5, to: 6, order: 1 },
        { from: 6, to: 7, order: 2 },
        { from: 7, to: 8, order: 1 },
        { from: 8, to: 9, order: 1 },
        { from: 9, to: 10, order: 2 },
        { from: 10, to: 6, order: 1 },
        { from: 10, to: 11, order: 1 },
        { from: 11, to: 12, order: 2 },
        { from: 12, to: 13, order: 1 },
        { from: 13, to: 14, order: 2 },
        { from: 14, to: 9, order: 1 },
        { from: 0, to: 15, order: 1 },
        { from: 1, to: 16, order: 1 },
        { from: 1, to: 17, order: 1 },
        { from: 4, to: 18, order: 1 },
        { from: 5, to: 19, order: 1 },
        { from: 5, to: 20, order: 1 },
        { from: 7, to: 21, order: 1 },
        { from: 8, to: 22, order: 1 },
        { from: 11, to: 23, order: 1 },
        { from: 12, to: 24, order: 1 },
        { from: 13, to: 25, order: 1 },
        { from: 14, to: 26, order: 1 }
      ]
    }
  },
  {
    id: "C6H6N2O",
    formula: "C6H6N2O",
    name: "ニコチンアミド (Nicotinamide)",
    geometry: "ピリジン芳香環 + アミド平面構造 (ビタミンB3)",
    signature: "C(C-1,C-1,C-2)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,H-1,N-2)|C(C-1,N-1,O-2)|C(C-2,H-1,N-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(N-1)|H(N-1)|N(C-1,C-2)|N(C-1,H-1,H-1)|O(C-2)",
    desc: "ビタミンB3(ナイアシン)の一形態であり、細胞内の酸化還元反応を担う補酵素NAD+およびNADP+の核心パーツだ。ピリジン環にアミド基が結合した平面構造を持つ。",
    model3D: {
      atoms: [
        { type: "N", x: -1.88, y: -0.98, z: 0.00 },
        { type: "C", x: -1.18, y: 0.23, z: 0.00 },
        { type: "C", x: 0.22, y: 0.23, z: 0.00 },
        { type: "C", x: 0.92, y: -0.98, z: 0.00 },
        { type: "C", x: 0.22, y: -2.19, z: 0.00 },
        { type: "C", x: -1.18, y: -2.19, z: 0.00 },
        { type: "C", x: 0.97, y: 1.50, z: 0.00 },
        { type: "O", x: 2.20, y: 1.50, z: 0.00 },
        { type: "N", x: 0.27, y: 2.67, z: 0.00 },
        { type: "H", x: -1.72, y: 1.17, z: 0.00 },
        { type: "H", x: 2.00, y: -0.98, z: 0.00 },
        { type: "H", x: 0.76, y: -3.13, z: 0.00 },
        { type: "H", x: -1.72, y: -3.13, z: 0.00 },
        { type: "H", x: 0.80, y: 3.54, z: 0.00 },
        { type: "H", x: -0.74, y: 2.67, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 2, to: 6, order: 1 },
        { from: 6, to: 7, order: 2 },
        { from: 6, to: 8, order: 1 },
        { from: 1, to: 9, order: 1 },
        { from: 3, to: 10, order: 1 },
        { from: 4, to: 11, order: 1 },
        { from: 5, to: 12, order: 1 },
        { from: 8, to: 13, order: 1 },
        { from: 8, to: 14, order: 1 }
      ]
    }
  },
  {
    id: "C8H11NO3",
    formula: "C8H11NO3",
    name: "ピリドキシン (Pyridoxine)",
    geometry: "四置換ピリジン環構造 (ビタミンB6)",
    signature: "C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-1,N-2)|C(C-1,C-2,O-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,O-1)|C(C-1,H-1,H-1,O-1)|C(C-2,H-1,N-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(O-1)|H(O-1)|H(O-1)|N(C-1,C-2)|O(C-1,H-1)|O(C-1,H-1)|O(C-1,H-1)",
    desc: "アミノ酸の代謝や神経伝達物質の合成を助ける補酵素ピリドキサールリン酸の前駆体(ビタミンB6)だ。ピリジン環の周囲にメチル基・ヒドロキシ基・ヒドロキシメチル基が並ぶ。",
    model3D: {
      atoms: [
        { type: "N", x: -0.12, y: -2.31, z: 0.00 },
        { type: "C", x: -1.33, y: -1.61, z: 0.00 },
        { type: "C", x: -1.33, y: -0.21, z: 0.00 },
        { type: "C", x: -0.12, y: 0.49, z: 0.00 },
        { type: "C", x: 1.09, y: -0.21, z: 0.00 },
        { type: "C", x: 1.09, y: -1.61, z: 0.00 },
        { type: "C", x: -2.60, y: -2.36, z: 0.00 },
        { type: "H", x: -3.44, y: -1.67, z: 0.00 },
        { type: "H", x: -2.60, y: -2.99, z: 0.89 },
        { type: "H", x: -2.60, y: -2.99, z: -0.89 },
        { type: "O", x: -2.50, y: 0.47, z: 0.00 },
        { type: "H", x: -2.30, y: 1.41, z: 0.00 },
        { type: "C", x: -0.12, y: 1.97, z: 0.00 },
        { type: "O", x: 1.03, y: 2.64, z: 0.00 },
        { type: "H", x: 0.83, y: 3.57, z: 0.00 },
        { type: "H", x: -1.00, y: 2.34, z: 0.55 },
        { type: "H", x: -1.00, y: 2.34, z: -0.55 },
        { type: "C", x: 2.36, y: 0.54, z: 0.00 },
        { type: "O", x: 3.46, y: -0.26, z: 0.00 },
        { type: "H", x: 4.26, y: 0.27, z: 0.00 },
        { type: "H", x: 2.40, y: 1.21, z: 0.88 },
        { type: "H", x: 2.40, y: 1.21, z: -0.88 },
        { type: "H", x: 2.03, y: -2.15, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 6, to: 7, order: 1 },
        { from: 6, to: 8, order: 1 },
        { from: 6, to: 9, order: 1 },
        { from: 2, to: 10, order: 1 },
        { from: 10, to: 11, order: 1 },
        { from: 3, to: 12, order: 1 },
        { from: 12, to: 13, order: 1 },
        { from: 13, to: 14, order: 1 },
        { from: 12, to: 15, order: 1 },
        { from: 12, to: 16, order: 1 },
        { from: 4, to: 17, order: 1 },
        { from: 17, to: 18, order: 1 },
        { from: 18, to: 19, order: 1 },
        { from: 17, to: 20, order: 1 },
        { from: 17, to: 21, order: 1 },
        { from: 5, to: 22, order: 1 }
      ]
    }
  },
  {
    id: "C6H8O6",
    formula: "C6H8O6",
    name: "アスコルビン酸 (Ascorbic Acid)",
    geometry: "不飽和ラクトン五員環 + ジオール側鎖 (ビタミンC)",
    signature: "C(C-1,C-1,H-1,O-1)|C(C-1,C-1,H-1,O-1)|C(C-1,C-2,O-1)|C(C-1,C-2,O-1)|C(C-1,H-1,H-1,O-1)|C(C-1,O-1,O-2)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(O-1)|H(O-1)|H(O-1)|H(O-1)|O(C-1,C-1)|O(C-1,H-1)|O(C-1,H-1)|O(C-1,H-1)|O(C-1,H-1)|O(C-2)",
    desc: "コラーゲン合成や強力な抗酸化作用を担うビタミンCだ。五員環内のエンジオール構造(HO-C=C-OH)が電子を放出しやすいため、活性酸素を無毒化する優れた還元剤として働く。",
    model3D: {
      atoms: [
        { type: "O", x: 1.51, y: 1.17, z: -0.17 },
        { type: "C", x: 2.69, y: 0.41, z: -0.17 },
        { type: "C", x: 2.23, y: -0.96, z: -0.17 },
        { type: "C", x: 0.83, y: -0.96, z: -0.17 },
        { type: "C", x: 0.39, y: 0.41, z: -0.17 },
        { type: "O", x: 3.86, y: 0.83, z: -0.17 },
        { type: "O", x: 3.06, y: -2.04, z: -0.17 },
        { type: "H", x: 2.53, y: -2.83, z: -0.17 },
        { type: "O", x: -0.01, y: -2.04, z: -0.17 },
        { type: "H", x: -0.91, y: -1.69, z: -0.17 },
        { type: "H", x: 0.26, y: 0.60, z: -1.23 },
        { type: "C", x: -0.87, y: 0.86, z: 0.51 },
        { type: "O", x: -0.87, y: 2.26, z: 0.51 },
        { type: "H", x: -0.01, y: 2.63, z: 0.75 },
        { type: "H", x: -0.87, y: 0.51, z: 1.55 },
        { type: "C", x: -2.14, y: 0.24, z: -0.09 },
        { type: "O", x: -3.27, y: 0.70, z: 0.61 },
        { type: "H", x: -4.04, y: 0.24, z: 0.25 },
        { type: "H", x: -2.14, y: 0.51, z: -1.15 },
        { type: "H", x: -2.14, y: -0.83, z: 0.05 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 0, order: 1 },
        { from: 1, to: 5, order: 2 },
        { from: 2, to: 6, order: 1 },
        { from: 6, to: 7, order: 1 },
        { from: 3, to: 8, order: 1 },
        { from: 8, to: 9, order: 1 },
        { from: 4, to: 10, order: 1 },
        { from: 4, to: 11, order: 1 },
        { from: 11, to: 12, order: 1 },
        { from: 12, to: 13, order: 1 },
        { from: 11, to: 14, order: 1 },
        { from: 11, to: 15, order: 1 },
        { from: 15, to: 16, order: 1 },
        { from: 16, to: 17, order: 1 },
       { from: 15, to: 18, order: 1 },
        { from: 15, to: 19, order: 1 }
      ]
    }
  },
  {
    id: "C10H14O",
    formula: "C10H14O",
    name: "チモール (Thymol)",
    geometry: "三置換ベンゼン環 (芳香族モノテルペンフェノール)",
    signature: "C(C-1,C-1,C-1,H-1)|C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,O-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(O-1)|O(C-1,H-1)",
    desc: "ハーブのタイム(タチジャコウソウ)に含まれる爽やかでスパイシーな香気・殺菌成分だ。メントールと同じ炭素骨格を持ちながら、六員環が芳香族ベンゼン環になった構造をしている。",
    model3D: {
      atoms: [
        { type: "C", x: 0.91, y: -0.91, z: 0.00 },
        { type: "C", x: 0.21, y: 0.31, z: 0.00 },
        { type: "C", x: -1.19, y: 0.31, z: 0.00 },
        { type: "C", x: -1.89, y: -0.91, z: 0.00 },
        { type: "C", x: -1.19, y: -2.12, z: 0.00 },
        { type: "C", x: 0.21, y: -2.12, z: 0.00 },
        { type: "O", x: 2.27, y: -0.91, z: 0.00 },
        { type: "H", x: 2.73, y: -1.76, z: 0.00 },
        { type: "C", x: 0.93, y: 1.57, z: 0.00 },
        { type: "H", x: 1.99, y: 1.34, z: 0.00 },
        { type: "C", x: 0.56, y: 2.44, z: 1.20 },
        { type: "C", x: 0.56, y: 2.44, z: -1.20 },
        { type: "H", x: 0.56, y: 3.39, z: 1.65 },
        { type: "H", x: 1.44, y: 2.69, z: 1.75 },
        { type: "H", x: 1.11, y: 2.69, z: 0.32 },
        { type: "H", x: 0.56, y: 3.39, z: -1.65 },
        { type: "H", x: 1.44, y: 2.69, z: -1.75 },
        { type: "H", x: 1.11, y: 2.69, z: -0.32 },
        { type: "H", x: -1.73, y: 1.24, z: 0.00 },
        { type: "H", x: -2.97, y: -0.91, z: 0.00 },
        { type: "C", x: -1.94, y: -3.39, z: 0.00 },
        { type: "H", x: -3.01, y: -3.19, z: 0.00 },
        { type: "H", x: -1.67, y: -3.99, z: 0.89 },
        { type: "H", x: -1.67, y: -3.99, z: -0.89 },
        { type: "H", x: 0.75, y: -3.06, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 6, to: 7, order: 1 },
        { from: 1, to: 8, order: 1 },
        { from: 8, to: 9, order: 1 },
        { from: 8, to: 10, order: 1 },
        { from: 8, to: 11, order: 1 },
        { from: 10, to: 12, order: 1 },
        { from: 10, to: 13, order: 1 },
        { from: 10, to: 14, order: 1 },
        { from: 11, to: 15, order: 1 },
        { from: 11, to: 16, order: 1 },
        { from: 11, to: 17, order: 1 },
        { from: 2, to: 18, order: 1 },
        { from: 3, to: 19, order: 1 },
        { from: 4, to: 20, order: 1 },
        { from: 20, to: 21, order: 1 },
        { from: 20, to: 22, order: 1 },
        { from: 20, to: 23, order: 1 },
        { from: 5, to: 24, order: 1 }
      ]
    }
  },
  {
    id: "C10H12O2",
    formula: "C10H12O2",
    name: "オイゲノール (Eugenol)",
    geometry: "三置換ベンゼン環 (-OH / -OCH3 / アリル基)",
    signature: "C(C-1,C-1,C-2)|C(C-1,C-1,H-1,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,O-1)|C(C-1,C-2,O-1)|C(C-2,H-1,H-1)|C(H-1,H-1,H-1,O-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(O-1)|O(C-1,C-1)|O(C-1,H-1)",
    desc: "クローブ(丁子)やシナモンリーフに含まれる温かみのあるスパイシーな芳香成分だ。バニリンと非常によく似たベンゼン環骨格を持ち、歯科領域では鎮痛・消毒剤としても利用される。",
    model3D: {
      atoms: [
        { type: "C", x: 2.37, y: -0.34, z: 0.00 },
        { type: "C", x: 1.67, y: 0.87, z: 0.00 },
        { type: "C", x: 0.28, y: 0.87, z: 0.00 },
        { type: "C", x: -0.43, y: -0.34, z: 0.00 },
        { type: "C", x: 0.27, y: -1.55, z: 0.00 },
        { type: "C", x: 1.67, y: -1.55, z: 0.00 },
        { type: "O", x: 3.73, y: -0.34, z: 0.00 },
        { type: "H", x: 4.20, y: -1.19, z: 0.00 },
        { type: "O", x: 2.35, y: 2.05, z: 0.00 },
        { type: "C", x: 1.65, y: 3.28, z: 0.00 },
        { type: "H", x: 2.39, y: 4.08, z: 0.00 },
        { type: "H", x: 1.02, y: 3.34, z: 0.89 },
        { type: "H", x: 1.02, y: 3.34, z: -0.89 },
        { type: "H", x: -0.27, y: 1.81, z: 0.00 },
        { type: "C", x: -1.91, y: -0.34, z: 0.00 },
        { type: "H", x: -2.31, y: 0.28, z: 0.82 },
        { type: "H", x: -2.31, y: 0.28, z: -0.82 },
        { type: "C", x: -2.58, y: -1.66, z: 0.00 },
        { type: "H", x: -1.98, y: -2.56, z: 0.00 },
        { type: "C", x: -3.91, y: -1.76, z: 0.00 },
        { type: "H", x: -4.45, y: -2.70, z: 0.00 },
        { type: "H", x: -4.51, y: -0.86, z: 0.00 },
        { type: "H", x: -0.27, y: -2.49, z: 0.00 },
        { type: "H", x: 2.21, y: -2.49, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 6, to: 7, order: 1 },
        { from: 1, to: 8, order: 1 },
        { from: 8, to: 9, order: 1 },
        { from: 9, to: 10, order: 1 },
        { from: 9, to: 11, order: 1 },
        { from: 9, to: 12, order: 1 },
        { from: 2, to: 13, order: 1 },
        { from: 3, to: 14, order: 1 },
        { from: 14, to: 15, order: 1 },
        { from: 14, to: 16, order: 1 },
        { from: 14, to: 17, order: 1 },
        { from: 17, to: 18, order: 1 },
        { from: 17, to: 19, order: 2 },
        { from: 19, to: 20, order: 1 },
        { from: 19, to: 21, order: 1 },
        { from: 4, to: 22, order: 1 },
        { from: 5, to: 23, order: 1 }
      ]
    }
  },
  {
    id: "C14H10_PHENANTHRENE",
    formula: "C14H10",
    name: "フェナントレン (Phenanthrene)",
    geometry: "折れ曲がり三環式芳香族平面構造 (アントラセン異性体)",
    signature: "C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "3つのベンゼン環が「くの字」に折れ曲がって縮合した多環芳香族炭化水素だ。直線状のアントラセンの構造異性体であり、ステロイドやモルヒネなど多くの生体・天然物骨格の基本単位となる。",
    model3D: {
      atoms: [
        { type: "C", x: -1.97, y: 0.61, z: 0.00 },
        { type: "C", x: -3.18, y: -0.09, z: 0.00 },
        { type: "C", x: -3.18, y: -1.49, z: 0.00 },
        { type: "C", x: -1.97, y: -2.19, z: 0.00 },
        { type: "C", x: -0.76, y: -0.09, z: 0.00 },
        { type: "C", x: -0.76, y: -1.49, z: 0.00 },
        { type: "C", x: 0.45, y: 0.61, z: 0.00 },
        { type: "C", x: 0.45, y: -2.19, z: 0.00 },
        { type: "C", x: 1.66, y: -0.09, z: 0.00 },
        { type: "C", x: 1.66, y: -1.49, z: 0.00 },
        { type: "C", x: 0.45, y: 2.01, z: 0.00 },
        { type: "C", x: 1.66, y: 2.71, z: 0.00 },
        { type: "C", x: 2.87, y: 2.01, z: 0.00 },
        { type: "C", x: 2.87, y: 0.61, z: 0.00 },
        { type: "H", x: -1.97, y: 1.69, z: 0.00 },
        { type: "H", x: -4.12, y: 0.45, z: 0.00 },
        { type: "H", x: -4.12, y: -2.03, z: 0.00 },
        { type: "H", x: -1.97, y: -3.27, z: 0.00 },
        { type: "H", x: 0.45, y: -3.27, z: 0.00 },
        { type: "H", x: 2.60, y: -2.03, z: 0.00 },
        { type: "H", x: -0.49, y: 2.55, z: 0.00 },
        { type: "H", x: 1.66, y: 3.79, z: 0.00 },
        { type: "H", x: 3.81, y: 2.55, z: 0.00 },
        { type: "H", x: 3.81, y: 0.07, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 5, order: 1 },
        { from: 5, to: 4, order: 2 },
        { from: 4, to: 0, order: 1 },
        { from: 4, to: 6, order: 1 },
        { from: 6, to: 8, order: 1 },
        { from: 8, to: 9, order: 1 },
        { from: 9, to: 7, order: 2 },
        { from: 7, to: 5, order: 1 },
        { from: 6, to: 10, order: 2 },
        { from: 10, to: 11, order: 1 },
        { from: 11, to: 12, order: 2 },
        { from: 12, to: 13, order: 1 },
        { from: 13, to: 8, order: 2 },
        { from: 0, to: 14, order: 1 },
        { from: 1, to: 15, order: 1 },
        { from: 2, to: 16, order: 1 },
        { from: 3, to: 17, order: 1 },
        { from: 7, to: 18, order: 1 },
        { from: 9, to: 19, order: 1 },
        { from: 10, to: 20, order: 1 },
        { from: 11, to: 21, order: 1 },
        { from: 12, to: 22, order: 1 },
        { from: 13, to: 23, order: 1 }
      ]
    }
  },
  {
    id: "C18H15P",
    formula: "C18H15P",
    name: "トリフェニルホスフィン (Triphenylphosphine)",
    geometry: "プロペラ型三角錐構造 (リン中心 + フェニル基x3)",
    signature: "C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,P-1)|C(C-1,C-2,P-1)|C(C-1,C-2,P-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|P(C-1,C-1,C-1)",
    desc: "3価のリン原子に3つのベンゼン環がプロペラのように羽を広げて結合した有機リン化合物だ。ノーベル化学賞を受賞したウィッティヒ反応やパラジウム触媒反応に欠かせない代表的配位子である。",
    model3D: {
      atoms: [
        { type: "P", x: 0.00, y: 1.27, z: -0.00 },
        { type: "C", x: 1.83, y: 0.37, z: -0.00 },
        { type: "C", x: 2.53, y: 0.89, z: 0.99 },
        { type: "C", x: 3.93, y: 0.54, z: 0.99 },
        { type: "C", x: 4.63, y: -0.33, z: -0.00 },
        { type: "C", x: 3.93, y: -0.85, z: -0.99 },
        { type: "C", x: 2.53, y: -0.50, z: -0.99 },
        { type: "H", x: 1.99, y: 1.56, z: 1.76 },
        { type: "H", x: 4.47, y: 0.94, z: 1.76 },
        { type: "H", x: 5.71, y: -0.60, z: -0.00 },
        { type: "H", x: 4.47, y: -1.53, z: -1.76 },
        { type: "H", x: 1.99, y: -0.91, z: -1.76 },
        { type: "C", x: -0.91, y: 0.37, z: 1.58 },
        { type: "C", x: -2.12, y: 0.89, z: 1.70 },
        { type: "C", x: -2.82, y: 0.54, z: 2.91 },
        { type: "C", x: -2.31, y: -0.33, z: 4.01 },
        { type: "C", x: -1.11, y: -0.85, z: 3.90 },
        { type: "C", x: -0.41, y: -0.50, z: 2.69 },
        { type: "H", x: -2.52, y: 1.56, z: 0.84 },
        { type: "H", x: -3.76, y: 0.94, z: 2.99 },
        { type: "H", x: -2.85, y: -0.60, z: 4.95 },
        { type: "H", x: -0.71, y: -1.53, z: 4.75 },
        { type: "H", x: 0.53, y: -0.91, z: 2.60 },
        { type: "C", x: -0.92, y: 0.37, z: -1.58 },
        { type: "C", x: -0.41, y: 0.89, z: -2.69 },
        { type: "C", x: -1.11, y: 0.54, z: -3.90 },
        { type: "C", x: -2.32, y: -0.33, z: -4.01 },
        { type: "C", x: -2.82, y: -0.85, z: -2.91 },
        { type: "C", x: -2.12, y: -0.50, z: -1.70 },
        { type: "H", x: 0.53, y: 1.56, z: -2.60 },
        { type: "H", x: -0.71, y: 0.94, z: -4.75 },
        { type: "H", x: -2.86, y: -0.60, z: -4.95 },
        { type: "H", x: -3.76, y: -1.53, z: -2.99 },
        { type: "H", x: -2.52, y: -0.91, z: -0.84 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 2 },
        { from: 2, to: 3, order: 1 },
        { from: 3, to: 4, order: 2 },
        { from: 4, to: 5, order: 1 },
        { from: 5, to: 6, order: 2 },
        { from: 6, to: 1, order: 1 },
        { from: 2, to: 7, order: 1 },
        { from: 3, to: 8, order: 1 },
        { from: 4, to: 9, order: 1 },
        { from: 5, to: 10, order: 1 },
        { from: 6, to: 11, order: 1 },
        { from: 0, to: 12, order: 1 },
        { from: 12, to: 13, order: 2 },
        { from: 13, to: 14, order: 1 },
        { from: 14, to: 15, order: 2 },
        { from: 15, to: 16, order: 1 },
        { from: 16, to: 17, order: 2 },
        { from: 17, to: 12, order: 1 },
        { from: 13, to: 18, order: 1 },
        { from: 14, to: 19, order: 1 },
        { from: 15, to: 20, order: 1 },
        { from: 16, to: 21, order: 1 },
        { from: 17, to: 22, order: 1 },
        { from: 0, to: 23, order: 1 },
        { from: 23, to: 24, order: 2 },
        { from: 24, to: 25, order: 1 },
        { from: 25, to: 26, order: 2 },
        { from: 26, to: 27, order: 1 },
        { from: 27, to: 28, order: 2 },
        { from: 28, to: 23, order: 1 },
        { from: 24, to: 29, order: 1 },
        { from: 25, to: 30, order: 1 },
        { from: 26, to: 31, order: 1 },
       { from: 27, to: 32, order: 1 },
        { from: 28, to: 33, order: 1 }
      ]
    }
  },
  {
    id: "C4H4O",
    formula: "C4H4O",
    name: "フラン (Furan)",
    geometry: "含酸素五員環芳香族構造 (6π電子複素環)",
    signature: "C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-2,H-1,O-1)|C(C-2,H-1,O-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|O(C-1,C-1)",
    desc: "酸素原子1個と炭素原子4個が作る五員環芳香族化合物だ。酸素の非共有電子対が環のπ電子系に参加して芳香族性を獲得しており、多くの天然物や医薬品の基本骨格に含まれる。",
    model3D: {
      atoms: [
        { type: "O", x: 0.00, y: 1.41, z: 0.00 },
        { type: "C", x: 1.12, y: 0.61, z: 0.00 },
        { type: "C", x: 0.71, y: -0.70, z: 0.00 },
        { type: "C", x: -0.71, y: -0.70, z: 0.00 },
        { type: "C", x: -1.12, y: 0.61, z: 0.00 },
        { type: "H", x: 2.14, y: 0.96, z: 0.00 },
        { type: "H", x: 1.35, y: -1.57, z: 0.00 },
        { type: "H", x: -1.35, y: -1.57, z: 0.00 },
        { type: "H", x: -2.14, y: 0.96, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 2 },
        { from: 2, to: 3, order: 1 },
        { from: 3, to: 4, order: 2 },
        { from: 4, to: 0, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 2, to: 6, order: 1 },
        { from: 3, to: 7, order: 1 },
        { from: 4, to: 8, order: 1 }
      ]
    }
  },
  {
    id: "C4H4S",
    formula: "C4H4S",
    name: "チオフェン (Thiophene)",
    geometry: "含硫黄五員環芳香族構造 (6π電子複素環)",
    signature: "C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-2,H-1,S-1)|C(C-2,H-1,S-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|S(C-1,C-1)",
    desc: "硫黄原子を含む五員環芳香族化合物で、ベンゼンに極めて似た高い芳香族安定性と物性を持つ。導電性高分子(ポリチオフェン)や有機EL材料の重要な構成単位である。",
    model3D: {
      atoms: [
        { type: "S", x: 0.00, y: 1.55, z: 0.00 },
        { type: "C", x: 1.22, y: 0.59, z: 0.00 },
        { type: "C", x: 0.73, y: -0.71, z: 0.00 },
        { type: "C", x: -0.73, y: -0.71, z: 0.00 },
        { type: "C", x: -1.22, y: 0.59, z: 0.00 },
        { type: "H", x: 2.24, y: 0.93, z: 0.00 },
        { type: "H", x: 1.36, y: -1.58, z: 0.00 },
        { type: "H", x: -1.36, y: -1.58, z: 0.00 },
        { type: "H", x: -2.24, y: 0.93, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 2 },
        { from: 2, to: 3, order: 1 },
        { from: 3, to: 4, order: 2 },
        { from: 4, to: 0, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 2, to: 6, order: 1 },
        { from: 3, to: 7, order: 1 },
        { from: 4, to: 8, order: 1 }
      ]
    }
  },
  {
    id: "C4H4N2",
    formula: "C4H4N2",
    name: "ピリミジン (Pyrimidine)",
    geometry: "ジアジン六員環芳香族構造 (核酸塩基母核)",
    signature: "C(C-1,C-2,H-1)|C(C-1,H-1,N-2)|C(C-2,H-1,N-1)|C(H-1,N-1,N-2)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|N(C-1,C-2)|N(C-1,C-2)",
    desc: "ベンゼン環の1位と3位の炭素を窒素に置き換えた六員環複素芳香族化合物だ。DNAやRNAのシトシン・チミン・ウラシルの共通母核であり、ビタミンB1にも含まれる。",
    model3D: {
      atoms: [
        { type: "N", x: -1.18, y: -0.92, z: 0.00 },
        { type: "C", x: 0.00, y: -1.60, z: 0.00 },
        { type: "N", x: 1.18, y: -0.92, z: 0.00 },
        { type: "C", x: 1.18, y: 0.44, z: 0.00 },
        { type: "C", x: 0.00, y: 1.12, z: 0.00 },
        { type: "C", x: -1.18, y: 0.44, z: 0.00 },
        { type: "H", x: 0.00, y: -2.68, z: 0.00 },
        { type: "H", x: 2.12, y: 0.98, z: 0.00 },
        { type: "H", x: 0.00, y: 2.20, z: 0.00 },
        { type: "H", x: -2.12, y: 0.98, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 3, to: 7, order: 1 },
        { from: 4, to: 8, order: 1 },
        { from: 5, to: 9, order: 1 }
      ]
    }
  },
  {
    id: "C8H7N",
    formula: "C8H7N",
    name: "インドール (Indole)",
    geometry: "ベンゼン環・ピロール環縮合二環構造 (10π電子系)",
    signature: "C(C-1,C-1,C-2)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,N-1)|C(C-2,H-1,N-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(N-1)|N(C-1,C-1,H-1)",
    desc: "ベンゼン環とピロール五員環が縮合した芳香族複素環化合物だ。トリプトファンやセロトニン、植物ホルモンのオーキシンなど数多くの生理活性物質の核心骨格をなす。",
    model3D: {
      atoms: [
        { type: "C", x: -1.65, y: 1.11, z: 0.00 },
        { type: "C", x: -2.45, y: -0.01, z: 0.00 },
        { type: "N", x: -1.65, y: -1.12, z: 0.00 },
        { type: "C", x: -0.32, y: -0.71, z: 0.00 },
        { type: "C", x: -0.32, y: 0.69, z: 0.00 },
        { type: "C", x: 0.89, y: 1.40, z: 0.00 },
        { type: "C", x: 2.10, y: 0.69, z: 0.00 },
        { type: "C", x: 2.10, y: -0.71, z: 0.00 },
        { type: "C", x: 0.89, y: -1.41, z: 0.00 },
        { type: "H", x: -2.00, y: 2.13, z: 0.00 },
        { type: "H", x: -3.53, y: -0.01, z: 0.00 },
        { type: "H", x: -1.98, y: -2.06, z: 0.00 },
        { type: "H", x: 0.89, y: 2.48, z: 0.00 },
        { type: "H", x: 3.04, y: 1.23, z: 0.00 },
        { type: "H", x: 3.04, y: -1.25, z: 0.00 },
        { type: "H", x: 0.89, y: -2.48, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 1 },
        { from: 3, to: 4, order: 2 },
        { from: 4, to: 0, order: 1 },
        { from: 4, to: 5, order: 1 },
        { from: 5, to: 6, order: 2 },
        { from: 6, to: 7, order: 1 },
        { from: 7, to: 8, order: 2 },
        { from: 8, to: 3, order: 1 },
        { from: 0, to: 9, order: 1 },
        { from: 1, to: 10, order: 1 },
        { from: 2, to: 11, order: 1 },
        { from: 5, to: 12, order: 1 },
        { from: 6, to: 13, order: 1 },
        { from: 7, to: 14, order: 1 },
        { from: 8, to: 15, order: 1 }
      ]
    }
  },
  {
    id: "C9H7N",
    formula: "C9H7N",
    name: "キノリン (Quinoline)",
    geometry: "ベンゼン環・ピリジン環縮合二環構造 (10π電子系)",
    signature: "C(C-1,C-1,C-2)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,N-1)|C(C-1,H-1,N-2)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|N(C-1,C-2)",
    desc: "ナフタレンの1位の炭素を窒素に置き換えた二環性芳香族化合物だ。抗マラリア薬キニーネやキノロン系抗菌薬、有機EL発光材料など幅広い分野で重要な母核となっている。",
    model3D: {
      atoms: [
        { type: "N", x: -1.55, y: 1.28, z: 0.00 },
        { type: "C", x: -0.85, y: 2.49, z: 0.00 },
        { type: "C", x: 0.55, y: 2.49, z: 0.00 },
        { type: "C", x: 1.25, y: 1.28, z: 0.00 },
        { type: "C", x: 0.55, y: 0.07, z: 0.00 },
        { type: "C", x: -0.85, y: 0.07, z: 0.00 },
        { type: "C", x: 1.25, y: -1.14, z: 0.00 },
        { type: "C", x: 0.55, y: -2.35, z: 0.00 },
        { type: "C", x: -0.85, y: -2.35, z: 0.00 },
        { type: "C", x: -1.55, y: -1.14, z: 0.00 },
        { type: "H", x: -1.39, y: 3.43, z: 0.00 },
        { type: "H", x: 1.09, y: 3.43, z: 0.00 },
        { type: "H", x: 2.33, y: 1.28, z: 0.00 },
        { type: "H", x: 2.33, y: -1.14, z: 0.00 },
        { type: "H", x: 1.09, y: -3.29, z: 0.00 },
        { type: "H", x: -1.39, y: -3.29, z: 0.00 },
        { type: "H", x: -2.63, y: -1.14, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 4, to: 6, order: 1 },
        { from: 6, to: 7, order: 2 },
        { from: 7, to: 8, order: 1 },
        { from: 8, to: 9, order: 2 },
        { from: 9, to: 5, order: 1 },
        { from: 1, to: 10, order: 1 },
        { from: 2, to: 11, order: 1 },
        { from: 3, to: 12, order: 1 },
        { from: 6, to: 13, order: 1 },
        { from: 7, to: 14, order: 1 },
        { from: 8, to: 15, order: 1 },
        { from: 9, to: 16, order: 1 }
      ]
    }
  },
  {
    id: "C6H6O2",
    formula: "C6H6O2",
    name: "ヒドロキノン (Hydroquinone)",
    geometry: "パラ二置換ベンゼン環 (1,4-ジヒドロキシベンゼン)",
    signature: "C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,O-1)|C(C-1,C-2,O-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(O-1)|H(O-1)|O(C-1,H-1)|O(C-1,H-1)",
    desc: "ベンゼン環の対角線上(パラ位)に2つのヒドロキシ基を持つ二価フェノールだ。容易に酸化されてベンゾキノンへ変化する可逆的な酸化還元能を持ち、写真現像液や美白成分としても知られる。",
    model3D: {
      atoms: [
        { type: "C", x: 1.40, y: -0.00, z: 0.00 },
        { type: "C", x: 0.70, y: 1.21, z: 0.00 },
        { type: "C", x: -0.70, y: 1.21, z: 0.00 },
        { type: "C", x: -1.40, y: 0.00, z: 0.00 },
        { type: "C", x: -0.70, y: -1.21, z: 0.00 },
        { type: "C", x: 0.70, y: -1.21, z: 0.00 },
        { type: "O", x: 2.76, y: -0.00, z: 0.00 },
        { type: "H", x: 3.22, y: 0.85, z: 0.00 },
        { type: "O", x: -2.76, y: -0.00, z: 0.00 },
        { type: "H", x: -3.22, y: -0.85, z: 0.00 },
        { type: "H", x: 1.24, y: 2.15, z: 0.00 },
        { type: "H", x: -1.24, y: 2.15, z: 0.00 },
        { type: "H", x: -1.24, y: -2.15, z: 0.00 },
        { type: "H", x: 1.24, y: -2.15, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 6, to: 7, order: 1 },
        { from: 3, to: 8, order: 1 },
        { from: 8, to: 9, order: 1 },
        { from: 1, to: 10, order: 1 },
        { from: 2, to: 11, order: 1 },
       { from: 4, to: 12, order: 1 },
        { from: 5, to: 13, order: 1 }
      ]
    }
  },
  {
    id: "C4H5N",
    formula: "C4H5N",
    name: "ピロール (Pyrrole)",
    geometry: "含窒素五員環芳香族構造 (ヘム・クロロフィル構成単位)",
    signature: "C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-2,H-1,N-1)|C(C-2,H-1,N-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(N-1)|N(C-1,C-1,H-1)",
    desc: "窒素原子1個と炭素原子4個が作る五員環芳香族化合物だ。4つのピロール環が繋がったポルフィリン環は、血液のヘモグロビンや植物のクロロフィルの中心骨格を形成する。",
    model3D: {
      atoms: [
        { type: "N", x: 0.00, y: 1.17, z: 0.00 },
        { type: "C", x: 1.12, y: 0.37, z: 0.00 },
        { type: "C", x: 0.71, y: -0.94, z: 0.00 },
        { type: "C", x: -0.71, y: -0.94, z: 0.00 },
        { type: "C", x: -1.12, y: 0.37, z: 0.00 },
        { type: "H", x: 0.00, y: 2.18, z: 0.00 },
        { type: "H", x: 2.14, y: 0.72, z: 0.00 },
        { type: "H", x: 1.35, y: -1.81, z: 0.00 },
        { type: "H", x: -1.35, y: -1.81, z: 0.00 },
        { type: "H", x: -2.14, y: 0.72, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 2 },
        { from: 2, to: 3, order: 1 },
        { from: 3, to: 4, order: 2 },
        { from: 4, to: 0, order: 1 },
        { from: 0, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 2, to: 7, order: 1 },
        { from: 3, to: 8, order: 1 },
        { from: 4, to: 9, order: 1 }
      ]
    }
  },
  {
    id: "C10H14N2",
    formula: "C10H14N2",
    name: "ニコチン (Nicotine)",
    geometry: "ピリジン環 + N-メチルピロリジン環二環構造",
    signature: "C(C-1,C-1,C-2)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,N-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,H-1,H-1,N-1)|C(C-1,H-1,N-2)|C(C-2,H-1,N-1)|C(H-1,H-1,H-1,N-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|N(C-1,C-1,C-1)|N(C-1,C-2)",
    desc: "タバコ属植物が害虫から身を守るために生合成する天然アルカロイドだ。平面のピリジン環と立体的なピロリジン五員環が単結合で繋がった構造を持ち、神経系の受容体に強く作用する。",
    model3D: {
      atoms: [
        { type: "N", x: -3.03, y: -1.77, z: -0.20 },
        { type: "C", x: -2.33, y: -0.56, z: -0.20 },
        { type: "C", x: -0.93, y: -0.56, z: -0.20 },
        { type: "C", x: -0.23, y: -1.77, z: -0.20 },
        { type: "C", x: -0.93, y: -2.98, z: -0.20 },
        { type: "C", x: -2.33, y: -2.98, z: -0.20 },
        { type: "H", x: -2.87, y: 0.38, z: -0.20 },
        { type: "H", x: 0.85, y: -1.77, z: -0.20 },
        { type: "H", x: -0.39, y: -3.92, z: -0.20 },
        { type: "H", x: -2.87, y: -3.92, z: -0.20 },
        { type: "C", x: -0.16, y: 0.71, z: 0.05 },
        { type: "N", x: 1.24, y: 0.48, z: -0.35 },
        { type: "C", x: 1.87, y: 1.78, z: -0.05 },
        { type: "C", x: 0.74, y: 2.75, z: -0.35 },
        { type: "C", x: -0.50, y: 1.98, z: 0.05 },
        { type: "C", x: 1.84, y: -0.69, z: 0.32 },
        { type: "H", x: -0.30, y: 0.95, z: 1.11 },
        { type: "H", x: -1.36, y: 2.35, z: -0.52 },
        { type: "H", x: -0.76, y: 2.05, z: 1.11 },
        { type: "H", x: 0.87, y: 3.68, z: 0.22 },
        { type: "H", x: 0.70, y: 3.01, z: -1.41 },
        { type: "H", x: 2.77, y: 1.95, z: -0.65 },
        { type: "H", x: 2.14, y: 1.81, z: 1.01 },
        { type: "H", x: 2.90, y: -0.75, z: 0.05 },
        { type: "H", x: 1.74, y: -0.62, z: 1.41 },
        { type: "H", x: 1.34, y: -1.59, z: -0.05 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 3, to: 7, order: 1 },
        { from: 4, to: 8, order: 1 },
        { from: 5, to: 9, order: 1 },
        { from: 2, to: 10, order: 1 },
        { from: 10, to: 11, order: 1 },
        { from: 11, to: 12, order: 1 },
        { from: 12, to: 13, order: 1 },
        { from: 13, to: 14, order: 1 },
        { from: 14, to: 10, order: 1 },
        { from: 11, to: 15, order: 1 },
        { from: 10, to: 16, order: 1 },
        { from: 14, to: 17, order: 1 },
        { from: 14, to: 18, order: 1 },
        { from: 13, to: 19, order: 1 },
        { from: 13, to: 20, order: 1 },
        { from: 12, to: 21, order: 1 },
        { from: 12, to: 22, order: 1 },
        { from: 15, to: 23, order: 1 },
        { from: 15, to: 24, order: 1 },
        { from: 15, to: 25, order: 1 }
      ]
    }
  },
  {
    id: "C9H13NO3",
    formula: "C9H13NO3",
    name: "アドレナリン (Adrenaline)",
    geometry: "カテコール環 + キラルβ-ヒドロキシ側鎖",
    signature: "C(C-1,C-1,C-2)|C(C-1,C-1,H-1,O-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,O-1)|C(C-1,C-2,O-1)|C(C-1,H-1,H-1,N-1)|C(H-1,H-1,H-1,N-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(N-1)|H(O-1)|H(O-1)|H(O-1)|N(C-1,C-1,H-1)|O(C-1,H-1)|O(C-1,H-1)|O(C-1,H-1)",
    desc: "副腎髄質から分泌されるホルモン兼神経伝達物質(別名エピネフリン)だ。ドーパミンにヒドロキシ基とメチル基が加わった構造を持ち、心拍数や血糖値を高めて身体を臨戦態勢へ導く。",
    model3D: {
      atoms: [
        { type: "C", x: -0.53, y: 0.67, z: -0.08 },
        { type: "C", x: -1.23, y: 1.88, z: -0.08 },
        { type: "C", x: -2.63, y: 1.88, z: -0.08 },
        { type: "C", x: -3.33, y: 0.67, z: -0.08 },
        { type: "C", x: -2.63, y: -0.54, z: -0.08 },
        { type: "C", x: -1.23, y: -0.54, z: -0.08 },
        { type: "H", x: -0.69, y: 2.82, z: -0.08 },
        { type: "H", x: -3.17, y: 2.82, z: -0.08 },
        { type: "H", x: -0.69, y: -1.48, z: -0.08 },
        { type: "O", x: -4.69, y: 0.67, z: -0.08 },
        { type: "H", x: -5.15, y: 1.52, z: -0.08 },
        { type: "O", x: -3.31, y: -1.72, z: -0.08 },
        { type: "H", x: -4.25, y: -1.48, z: -0.08 },
        { type: "C", x: 0.97, y: 0.67, z: -0.08 },
        { type: "O", x: 1.42, y: 1.52, z: 0.97 },
        { type: "H", x: 2.37, y: 1.52, z: 0.97 },
        { type: "H", x: 1.35, y: 1.22, z: -0.96 },
        { type: "C", x: 1.72, y: -0.65, z: -0.08 },
        { type: "H", x: 1.35, y: -1.27, z: 0.74 },
        { type: "H", x: 1.35, y: -1.27, z: -0.90 },
        { type: "N", x: 3.17, y: -0.58, z: -0.08 },
        { type: "H", x: 3.55, y: -0.01, z: 0.68 },
        { type: "C", x: 3.92, y: -1.83, z: -0.08 },
        { type: "H", x: 4.99, y: -1.61, z: -0.08 },
        { type: "H", x: 3.65, y: -2.41, z: 0.81 },
        { type: "H", x: 3.65, y: -2.41, z: -0.97 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 2, to: 7, order: 1 },
        { from: 5, to: 8, order: 1 },
        { from: 3, to: 9, order: 1 },
        { from: 9, to: 10, order: 1 },
        { from: 4, to: 11, order: 1 },
        { from: 11, to: 12, order: 1 },
        { from: 0, to: 13, order: 1 },
        { from: 13, to: 14, order: 1 },
        { from: 14, to: 15, order: 1 },
        { from: 13, to: 16, order: 1 },
        { from: 13, to: 17, order: 1 },
        { from: 17, to: 18, order: 1 },
        { from: 17, to: 19, order: 1 },
        { from: 17, to: 20, order: 1 },
        { from: 20, to: 21, order: 1 },
        { from: 20, to: 22, order: 1 },
        { from: 22, to: 23, order: 1 },
        { from: 22, to: 24, order: 1 },
        { from: 22, to: 25, order: 1 }
      ]
    }
  },
  {
    id: "C6H18OSi2",
    formula: "C6H18OSi2",
    name: "ヘキサメチルジシロキサン (HMDSO)",
    geometry: "シロキサン架橋構造 (Si-O-Si + メチル基x6)",
    signature: "C(H-1,H-1,H-1,Si-1)|C(H-1,H-1,H-1,Si-1)|C(H-1,H-1,H-1,Si-1)|C(H-1,H-1,H-1,Si-1)|C(H-1,H-1,H-1,Si-1)|C(H-1,H-1,H-1,Si-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|O(Si-1,Si-1)|Si(C-1,C-1,C-1,O-1)|Si(C-1,C-1,C-1,O-1)",
    desc: "2つのケイ素原子が酸素原子を介して繋がるシロキサン結合(Si-O-Si)を持つ最も基本的な有機ケイ素化合物だ。シリコーン樹脂や撥水コーティングの最小モデル分子である。",
    model3D: {
      atoms: [
        { type: "O", x: -0.00, y: 0.57, z: -0.00 },
        { type: "Si", x: -1.55, y: -0.00, z: -0.00 },
        { type: "Si", x: 1.55, y: -0.00, z: -0.00 },
        { type: "C", x: -2.56, y: 1.55, z: -0.00 },
        { type: "H", x: -3.61, y: 1.30, z: -0.00 },
        { type: "H", x: -2.32, y: 2.13, z: 0.88 },
        { type: "H", x: -2.32, y: 2.13, z: -0.88 },
        { type: "C", x: -2.53, y: -0.81, z: 1.34 },
        { type: "H", x: -2.08, y: -1.75, z: 1.60 },
        { type: "H", x: -2.55, y: -0.16, z: 2.21 },
        { type: "H", x: -3.55, y: -0.98, z: 1.00 },
        { type: "C", x: -2.53, y: -0.81, z: -1.34 },
        { type: "H", x: -2.08, y: -1.75, z: -1.60 },
        { type: "H", x: -3.55, y: -0.98, z: -1.00 },
        { type: "H", x: -2.55, y: -0.16, z: -2.21 },
        { type: "C", x: 2.56, y: 1.55, z: -0.00 },
        { type: "H", x: 1.89, y: 2.41, z: -0.00 },
        { type: "H", x: 3.18, y: 1.58, z: 0.88 },
        { type: "H", x: 3.18, y: 1.58, z: -0.88 },
        { type: "C", x: 2.53, y: -0.81, z: 1.34 },
        { type: "H", x: 3.37, y: -0.17, z: 1.60 },
        { type: "H", x: 1.91, y: -0.95, z: 2.21 },
        { type: "H", x: 2.90, y: -1.76, z: 1.00 },
        { type: "C", x: 2.53, y: -0.81, z: -1.34 },
        { type: "H", x: 3.37, y: -0.17, z: -1.60 },
        { type: "H", x: 2.90, y: -1.76, z: -1.00 },
        { type: "H", x: 1.91, y: -0.95, z: -2.21 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 3, to: 4, order: 1 },
        { from: 3, to: 5, order: 1 },
        { from: 3, to: 6, order: 1 },
        { from: 1, to: 7, order: 1 },
        { from: 7, to: 8, order: 1 },
        { from: 7, to: 9, order: 1 },
        { from: 7, to: 10, order: 1 },
        { from: 1, to: 11, order: 1 },
        { from: 11, to: 12, order: 1 },
        { from: 11, to: 13, order: 1 },
        { from: 11, to: 14, order: 1 },
        { from: 2, to: 15, order: 1 },
        { from: 15, to: 16, order: 1 },
        { from: 15, to: 17, order: 1 },
        { from: 15, to: 18, order: 1 },
        { from: 2, to: 19, order: 1 },
        { from: 19, to: 20, order: 1 },
        { from: 19, to: 21, order: 1 },
        { from: 19, to: 22, order: 1 },
        { from: 2, to: 23, order: 1 },
        { from: 23, to: 24, order: 1 },
        { from: 23, to: 25, order: 1 },
        { from: 23, to: 26, order: 1 }
      ]
    }
  },
  {
    id: "C16H10",
    formula: "C16H10",
    name: "ピレン (Pyrene)",
    geometry: "四環式ペリ縮合芳香族平面構造 (16π電子系)",
    signature: "C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "4つのベンゼン環がひし形に密集縮合した多環芳香族炭化水素だ。16個のπ電子が平面全体に広がっており、分子同士が重なると緑色のエキシマー蛍光を放つ光機能材料の代表格である。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.70, z: 0.00 },
        { type: "C", x: 0.00, y: -0.70, z: 0.00 },
        { type: "C", x: -1.21, y: 1.40, z: 0.00 },
        { type: "C", x: 1.21, y: 1.40, z: 0.00 },
        { type: "C", x: -1.21, y: -1.40, z: 0.00 },
        { type: "C", x: 1.21, y: -1.40, z: 0.00 },
        { type: "C", x: -2.42, y: 0.70, z: 0.00 },
        { type: "C", x: -2.42, y: -0.70, z: 0.00 },
        { type: "C", x: 2.42, y: 0.70, z: 0.00 },
        { type: "C", x: 2.42, y: -0.70, z: 0.00 },
        { type: "C", x: -1.21, y: 2.80, z: 0.00 },
        { type: "C", x: 0.00, y: 3.50, z: 0.00 },
        { type: "C", x: 1.21, y: 2.80, z: 0.00 },
        { type: "C", x: -1.21, y: -2.80, z: 0.00 },
        { type: "C", x: 0.00, y: -3.50, z: 0.00 },
        { type: "C", x: 1.21, y: -2.80, z: 0.00 },
        { type: "H", x: -3.36, y: 1.24, z: 0.00 },
        { type: "H", x: -3.36, y: -1.24, z: 0.00 },
        { type: "H", x: 3.36, y: 1.24, z: 0.00 },
        { type: "H", x: 3.36, y: -1.24, z: 0.00 },
        { type: "H", x: -2.15, y: 3.34, z: 0.00 },
        { type: "H", x: 0.00, y: 4.58, z: 0.00 },
        { type: "H", x: 2.15, y: 3.34, z: 0.00 },
        { type: "H", x: -2.15, y: -3.34, z: 0.00 },
        { type: "H", x: 0.00, y: -4.58, z: 0.00 },
        { type: "H", x: 2.15, y: -3.34, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 2 },
        { from: 0, to: 3, order: 1 },
        { from: 1, to: 4, order: 2 },
        { from: 1, to: 5, order: 1 },
        { from: 2, to: 6, order: 1 },
        { from: 6, to: 7, order: 2 },
        { from: 7, to: 4, order: 1 },
        { from: 3, to: 8, order: 1 },
        { from: 8, to: 9, order: 2 },
        { from: 9, to: 5, order: 1 },
        { from: 2, to: 10, order: 1 },
        { from: 10, to: 11, order: 2 },
        { from: 11, to: 12, order: 1 },
        { from: 12, to: 3, order: 2 },
        { from: 4, to: 13, order: 1 },
        { from: 13, to: 14, order: 2 },
        { from: 14, to: 15, order: 1 },
        { from: 15, to: 5, order: 2 },
        { from: 6, to: 16, order: 1 },
        { from: 7, to: 17, order: 1 },
        { from: 8, to: 18, order: 1 },
        { from: 9, to: 19, order: 1 },
        { from: 10, to: 20, order: 1 },
        { from: 11, to: 21, order: 1 },
        { from: 12, to: 22, order: 1 },
        { from: 13, to: 23, order: 1 },
        { from: 14, to: 24, order: 1 },
        { from: 15, to: 25, order: 1 }
      ]
    }
  },






  {
    id: "CH2O",
    formula: "CH2O",
    name: "ホルムアルデヒド (Formaldehyde)",
    geometry: "平面三角形構造 (結合角 120度)",
    signature: "C(H-1,H-1,O-2)|H(C-1)|H(C-1)|O(C-2)",
    desc: "樹脂や接着剤の原料として産業界で広く使われる基礎化合物だ。反応性が高く生体標本を固定する防腐剤としても知られるが、実は遠い星間空間でも観測されている。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.10, z: 0.00 },
        { type: "O", x: 0.00, y: -1.11, z: 0.00 },
        { type: "H", x: -0.94, y: 0.69, z: 0.00 },
        { type: "H", x: 0.94, y: 0.69, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 }
      ]
    }
  },
  {
    id: "C2H6",
    formula: "C2H6",
    name: "エタン (Ethane)",
    geometry: "二重四面体・ねじれ形配置",
    signature: "C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "天然ガスに含まれる第2の炭化水素で、プラスチック原料であるエチレンの供給源だ。中央のC-C単結合は軸回転でき、電子雲の反発を避けるためプロペラのようにねじれて安定する。",
    model3D: {
      atoms: [
        { type: "C", x: -0.77, y: 0.00, z: 0.00 },
        { type: "C", x: 0.77, y: 0.00, z: 0.00 },
        { type: "H", x: -1.16, y: -1.02, z: 0.00 },
        { type: "H", x: -1.16, y: 0.51, z: 0.88 },
        { type: "H", x: -1.16, y: 0.51, z: -0.88 },
        { type: "H", x: 1.16, y: 1.02, z: 0.00 },
        { type: "H", x: 1.16, y: -0.51, z: -0.88 },
        { type: "H", x: 1.16, y: -0.51, z: 0.88 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 1, to: 7, order: 1 }
      ]
    }
  },
  {
    id: "C2H4",
    formula: "C2H4",
    name: "エチレン (Ethylene)",
    geometry: "同一平面構造 (結合角 120度)",
    signature: "C(C-2,H-1,H-1)|C(C-2,H-1,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "ポリエチレンなど現代のプラスチック製品の出発点となる有機化学の主役だ。植物自身が分泌する成熟ホルモンでもあり、青果物の追熟を促す働きを持つ。",
    model3D: {
      atoms: [
        { type: "C", x: -0.67, y: 0.00, z: 0.00 },
        { type: "C", x: 0.67, y: 0.00, z: 0.00 },
        { type: "H", x: -1.23, y: -0.93, z: 0.00 },
        { type: "H", x: -1.23, y: 0.93, z: 0.00 },
        { type: "H", x: 1.23, y: -0.93, z: 0.00 },
        { type: "H", x: 1.23, y: 0.93, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 1, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 }
      ]
    }
  },
  {
    id: "C2H2",
    formula: "C2H2",
    name: "アセチレン (Acetylene)",
    geometry: "直線形三重結合構造 (結合角 180度)",
    signature: "C(C-3,H-1)|C(C-3,H-1)|H(C-1)|H(C-1)",
    desc: "酸素と混ぜて燃焼させると3000度を超える高温炎を生むため、金属の溶接や切断に欠かせない。高密度な三重結合の電子雲には膨大な化学エネルギーが蓄えられている。",
    model3D: {
      atoms: [
        { type: "C", x: -0.60, y: 0.00, z: 0.00 },
        { type: "C", x: 0.60, y: 0.00, z: 0.00 },
        { type: "H", x: -1.66, y: 0.00, z: 0.00 },
        { type: "H", x: 1.66, y: 0.00, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 3 },
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 3, order: 1 }
      ]
    }
  },
  {
    id: "C2H5OH",
    formula: "C2H5OH",
    name: "エタノール (Ethanol)",
    geometry: "四面体鎖 ＋ ヒドロキシ基(-OH)",
    signature: "C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,O-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(O-1)|O(C-1,H-1)",
    desc: "消毒剤、溶媒、燃料、そして酒類の成分として古来より人類と密接に関わってきた分子だ。油になじむ炭素鎖と水になじむ-OH基を併せ持つため、水と油の双方に溶ける。",
    model3D: {
      atoms: [
        { type: "C", x: -1.20, y: 0.25, z: 0.00 },
        { type: "C", x: 0.25, y: -0.22, z: 0.00 },
        { type: "O", x: 1.15, y: 0.88, z: 0.00 },
        { type: "H", x: -1.85, y: -0.63, z: 0.00 },
        { type: "H", x: -1.40, y: 0.85, z: 0.89 },
        { type: "H", x: -1.40, y: 0.85, z: -0.89 },
        { type: "H", x: 0.43, y: -0.83, z: 0.89 },
        { type: "H", x: 0.43, y: -0.83, z: -0.89 },
        { type: "H", x: 2.04, y: 0.52, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 1, to: 7, order: 1 },
        { from: 2, to: 8, order: 1 }
      ]
    }
  },
  {
    id: "N_BUTANE",
    formula: "C4H10",
    name: "ノルマルブタン (n-Butane)",
    geometry: "直鎖ジグザグ炭素骨格 (構造異性体A)",
    signature: "C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "カセットコンロやライターの燃料として身近な炭化水素だ。わずかな加圧で簡単に液化するため携帯性に優れ、表面積が広い直鎖構造ゆえに枝分かれしたイソブタンより沸点が高い。",
    model3D: {
      atoms: [
        { type: "C", x: -1.90, y: 0.35, z: 0.00 },
        { type: "C", x: -0.63, y: -0.35, z: 0.00 },
        { type: "C", x: 0.63, y: 0.35, z: 0.00 },
        { type: "C", x: 1.90, y: -0.35, z: 0.00 },
        { type: "H", x: -2.78, y: -0.29, z: 0.00 },
        { type: "H", x: -1.95, y: 0.98, z: 0.89 },
        { type: "H", x: -1.95, y: 0.98, z: -0.89 },
        { type: "H", x: -0.63, y: -0.98, z: 0.89 },
        { type: "H", x: -0.63, y: -0.98, z: -0.89 },
        { type: "H", x: 0.63, y: 0.98, z: 0.89 },
        { type: "H", x: 0.63, y: 0.98, z: -0.89 },
        { type: "H", x: 2.78, y: 0.29, z: 0.00 },
        { type: "H", x: 1.95, y: -0.98, z: 0.89 },
        { type: "H", x: 1.95, y: -0.98, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }, { from: 1, to: 2, order: 1 }, { from: 2, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }, { from: 0, to: 5, order: 1 }, { from: 0, to: 6, order: 1 },
        { from: 1, to: 7, order: 1 }, { from: 1, to: 8, order: 1 },
        { from: 2, to: 9, order: 1 }, { from: 2, to: 10, order: 1 },
        { from: 3, to: 11, order: 1 }, { from: 3, to: 12, order: 1 }, { from: 3, to: 13, order: 1 }
      ]
    }
  },
  {
    id: "ISOBUTANE",
    formula: "C4H10",
    name: "イソブタン / 2-メチルプロパン (Isobutane)",
    geometry: "枝分かれ四面体骨格 (構造異性体B)",
    signature: "C(C-1,C-1,C-1,H-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "冷蔵庫の冷媒や寒冷地向けアウトドア燃料に重宝される構造異性体だ。球状にコンパクトにまとまっているため分子同士が絡みにくく、氷点下でも気化しやすい性質を持つ。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: -0.25, z: 0.00 },
        { type: "C", x: 1.42, y: 0.22, z: 0.00 },
        { type: "C", x: -0.71, y: 0.22, z: 1.23 },
        { type: "C", x: -0.71, y: 0.22, z: -1.23 },
        { type: "H", x: 0.00, y: -1.34, z: 0.00 },
        { type: "H", x: 2.12, y: -0.61, z: 0.00 },
        { type: "H", x: 1.61, y: 0.83, z: 0.89 },
        { type: "H", x: 1.61, y: 0.83, z: -0.89 },
        { type: "H", x: -1.78, y: -0.01, z: 1.15 },
        { type: "H", x: -0.58, y: 1.30, z: 1.35 },
        { type: "H", x: -0.32, y: -0.27, z: 2.12 },
        { type: "H", x: -1.78, y: -0.01, z: -1.15 },
        { type: "H", x: -0.58, y: 1.30, z: -1.35 },
        { type: "H", x: -0.32, y: -0.27, z: -2.12 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }, { from: 0, to: 2, order: 1 }, { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 }, { from: 1, to: 6, order: 1 }, { from: 1, to: 7, order: 1 },
        { from: 2, to: 8, order: 1 }, { from: 2, to: 9, order: 1 }, { from: 2, to: 10, order: 1 },
        { from: 3, to: 11, order: 1 }, { from: 3, to: 12, order: 1 }, { from: 3, to: 13, order: 1 }
      ]
    }
  },
  {
    id: "CH3OCH3",
    formula: "C2H6O",
    name: "ジメチルエーテル (Dimethyl Ether)",
    geometry: "折れ線形エーテル結合 C-O-C (エタノールの構造異性体)",
    signature: "C(H-1,H-1,H-1,O-1)|C(H-1,H-1,H-1,O-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|O(C-1,C-1)",
    desc: "黒煙を出さずにクリーンに燃焼する次世代ディーゼル代替燃料として注目されている。エタノールと全く同じ原子数でありながら、水素結合を作らないため常温では気体として振る舞う。",
    model3D: {
      atoms: [
        { type: "O", x: 0.00, y: -0.35, z: 0.00 },
        { type: "C", x: -1.16, y: 0.35, z: 0.00 },
        { type: "C", x: 1.16, y: 0.35, z: 0.00 },
        { type: "H", x: -2.04, y: -0.30, z: 0.00 },
        { type: "H", x: -1.18, y: 0.99, z: 0.89 },
        { type: "H", x: -1.18, y: 0.99, z: -0.89 },
        { type: "H", x: 2.04, y: -0.30, z: 0.00 },
        { type: "H", x: 1.18, y: 0.99, z: 0.89 },
        { type: "H", x: 1.18, y: 0.99, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }, { from: 0, to: 2, order: 1 },
        { from: 1, to: 3, order: 1 }, { from: 1, to: 4, order: 1 }, { from: 1, to: 5, order: 1 },
        { from: 2, to: 6, order: 1 }, { from: 2, to: 7, order: 1 }, { from: 2, to: 8, order: 1 }
      ]
    }
  },
  {
    id: "C3H6_PROPENE",
    formula: "C3H6",
    name: "プロペン (Propene)",
    geometry: "二重結合を含む鎖状不飽和炭化水素 (構造異性体A)",
    signature: "C(C-1,C-2,H-1)|C(C-1,H-1,H-1,H-1)|C(C-2,H-1,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "自動車部品や食品容器に使われるポリプロピレンの原料だ。1つの二重結合を持つだけで反応性が飛躍的に高まり、分子同士が連鎖的に繋がって強靭な高分子へと姿を変える。",
    model3D: {
      atoms: [
        { type: "C", x: -1.25, y: -0.25, z: 0.00 },
        { type: "C", x: 0.00, y: 0.35, z: 0.00 },
        { type: "C", x: 1.28, y: -0.35, z: 0.00 },
        { type: "H", x: -2.15, y: 0.35, z: 0.00 },
        { type: "H", x: -1.35, y: -1.33, z: 0.00 },
        { type: "H", x: 0.05, y: 1.43, z: 0.00 },
        { type: "H", x: 2.15, y: 0.30, z: 0.00 },
        { type: "H", x: 1.33, y: -0.99, z: 0.89 },
        { type: "H", x: 1.33, y: -0.99, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 }, { from: 1, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 }, { from: 0, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 2, to: 6, order: 1 }, { from: 2, to: 7, order: 1 }, { from: 2, to: 8, order: 1 }
      ]
    }
  },
  {
    id: "C3H6_CYCLOPROPANE",
    formula: "C3H6",
    name: "シクロプロパン (Cyclopropane)",
    geometry: "正三角形の炭素三員環構造 (構造異性体B)",
    signature: "C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "かつて吸入麻酔薬として医療現場で使われた環状分子だ。本来の結合角109.5度を無理やり60度の正三角形に押し込めているため、結合がバナナのように外へ湾曲し大きな歪みエネルギーを抱えている。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: -0.87, z: 0.00 },
        { type: "C", x: -0.76, y: 0.44, z: 0.00 },
        { type: "C", x: 0.76, y: 0.44, z: 0.00 },
        { type: "H", x: 0.00, y: -1.45, z: 0.91 },
        { type: "H", x: 0.00, y: -1.45, z: -0.91 },
        { type: "H", x: -1.26, y: 0.73, z: 0.91 },
        { type: "H", x: -1.26, y: 0.73, z: -0.91 },
        { type: "H", x: 1.26, y: 0.73, z: 0.91 },
        { type: "H", x: 1.26, y: 0.73, z: -0.91 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }, { from: 1, to: 2, order: 1 }, { from: 2, to: 0, order: 1 },
        { from: 0, to: 3, order: 1 }, { from: 0, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 }, { from: 1, to: 6, order: 1 },
        { from: 2, to: 7, order: 1 }, { from: 2, to: 8, order: 1 }
      ]
    }
  },
  {
    id: "HF",
    formula: "HF",
    name: "フッ化水素 (Hydrogen Fluoride)",
    geometry: "直線形二原子分子 (極限極性結合)",
    signature: "F(H-1)|H(F-1)",
    desc: "半導体製造の微細エッチングやフッ素樹脂の合成に不可欠な工業物質だ。全元素で最大の電気陰性度3.98を持つフッ素が電子を独占するうえ、ガラスすら溶かす特異な反応性を示す。",
    model3D: {
      atoms: [
        { type: "F", x: -0.46, y: 0.00, z: 0.00 },
        { type: "H", x: 0.46, y: 0.00, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }
      ]
    }
  },
  {
    id: "HCL",
    formula: "HCl",
    name: "塩化水素 (Hydrogen Chloride)",
    geometry: "直線形二原子分子 (強極性共有結合)",
    signature: "Cl(H-1)|H(Cl-1)",
    desc: "水に溶けて塩酸となり、金属精錬から医薬品合成まであらゆる化学工業を支える基礎酸だ。実は我々の胃液にも含まれており、食物の消化と殺菌を担う重要な生体防御因子でもある。",
    model3D: {
      atoms: [
        { type: "Cl", x: -0.63, y: 0.00, z: 0.00 },
        { type: "H", x: 0.64, y: 0.00, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }
      ]
    }
  },
  {
    id: "HBR",
    formula: "HBr",
    name: "臭化水素 (Hydrogen Bromide)",
    geometry: "直線形二原子分子 (N殻ハロゲン結合)",
    signature: "Br(H-1)|H(Br-1)",
    desc: "有機合成において炭素鎖へ臭素を導入する際の重要な試薬であり、難燃剤や医薬中間体の製造に活躍する。N殻まで広がる巨大な臭素の電子雲は、外部の電場に対して柔軟に変形しやすい。",
    model3D: {
      atoms: [
        { type: "Br", x: -0.70, y: 0.00, z: 0.00 },
        { type: "H", x: 0.71, y: 0.00, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }
      ]
    }
  },
{
    id: "HI",
    formula: "HI",
    name: "ヨウ化水素 (Hydrogen Iodide)",
    geometry: "直線構造 (二原子分子)",
    signature: "H(I-1)|I(H-1)",
    desc: "水素とヨウ素が単結合で結びついた無色の気体だ。ハロゲン化水素の中で最も結合が長く切れやすいため、水に溶かすと極めて強い酸（ヨウ化水素酸）となり、強い還元剤としても働く。",
    model3D: {
      atoms: [
        { type: "H", x: -0.80, y: 0.00, z: 0.00 },
        { type: "I", x: 0.81, y: 0.00, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }
      ]
    }
  },




  {
    id: "H2S",
    formula: "H2S",
    name: "硫化水素 (Hydrogen Sulfide)",
    geometry: "折れ線形 (結合角 92.1度)",
    signature: "H(S-1)|H(S-1)|S(H-1,H-1)",
    desc: "火山ガスや温泉地特有の腐卵臭の正体であり、金属イオンを沈殿分離する分析化学の定番試薬だ。近年の研究では、人間の体内でも微量に生成されて血圧調節などを担うガス状伝達物質だと判明している。",
    model3D: {
      atoms: [
        { type: "S", x: 0.00, y: -0.22, z: 0.00 },
        { type: "H", x: 0.96, y: 0.45, z: 0.00 },
        { type: "H", x: -0.96, y: 0.45, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "PH3",
    formula: "PH3",
    name: "ホスフィン (Phosphine)",
    geometry: "三角錐形 (結合角 93.5度)",
    signature: "H(P-1)|H(P-1)|H(P-1)|P(H-1,H-1,H-1)",
    desc: "半導体のシリコン結晶にリンを注入するドーピング工程で不可欠な電子材料ガスだ。地球上では嫌気性微生物や工業プロセスに由来するため、太陽系外惑星における生命存在の指標分子としても注目されている。",
    model3D: {
      atoms: [
        { type: "P", x: 0.00, y: -0.28, z: 0.00 },
        { type: "H", x: 1.18, y: 0.25, z: 0.00 },
        { type: "H", x: -0.59, y: 0.25, z: 1.02 },
        { type: "H", x: -0.59, y: 0.25, z: -1.02 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 }
      ]
    }
  },
  {
    id: "CF4",
    formula: "CF4",
    name: "四フッ化炭素 (Carbon Tetrafluoride)",
    geometry: "正四面体構造 (対称無極性分子)",
    signature: "C(F-1,F-1,F-1,F-1)|F(C-1)|F(C-1)|F(C-1)|F(C-1)",
    desc: "極めて強固なC-F結合で鎧われた化学的に不活性なガスで、半導体ウエハのプラズマ洗浄に欠かせない。あまりに安定すぎるため大気中での寿命は約5万年に達し、地球上で最も分解されにくい分子の一つだ。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.00, z: 0.00 },
        { type: "F", x: 0.76, y: 0.76, z: 0.76 },
        { type: "F", x: -0.76, y: -0.76, z: 0.76 },
        { type: "F", x: -0.76, y: 0.76, z: -0.76 },
        { type: "F", x: 0.76, y: -0.76, z: -0.76 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "CH3CL",
    formula: "CH3Cl",
    name: "クロロメタン (Chloromethane)",
    geometry: "歪んだ四面体構造 (非対称極性分子)",
    signature: "C(Cl-1,H-1,H-1,H-1)|Cl(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "シリコーン樹脂や医薬品のメチル化剤として重宝される工業原料だ。かつては冷蔵庫の冷媒として広く使われていたほか、海洋の藻類や森林火災からも自然に放出されている。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.20, z: 0.00 },
        { type: "Cl", x: 0.00, y: -1.58, z: 0.00 },
        { type: "H", x: 1.03, y: 0.56, z: 0.00 },
        { type: "H", x: -0.51, y: 0.56, z: 0.89 },
        { type: "H", x: -0.51, y: 0.56, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },

{
    id: "SiH4",
    formula: "SiH4",
    name: "シラン / モノシラン (Silane)",
    geometry: "正四面体構造 (結合角 109.5度)",
    signature: "H(Si-1)|H(Si-1)|H(Si-1)|H(Si-1)|Si(H-1,H-1,H-1,H-1)",
    desc: "メタンの炭素をケイ素に置き換えた無色の気体だ。メタンと異なりSi-H結合が切れやすいため空気中で自然発火するほど反応性が高く、半導体や太陽電池のシリコン薄膜形成（CVD）に欠かせない原料となっている。",
    model3D: {
      atoms: [
        { type: "Si", x: 0.00, y: 0.00, z: 0.00 },
        { type: "H", x: 0.85, y: 0.85, z: 0.85 },
        { type: "H", x: -0.85, y: -0.85, z: 0.85 },
        { type: "H", x: -0.85, y: 0.85, z: -0.85 },
        { type: "H", x: 0.85, y: -0.85, z: -0.85 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "SiF4",
    formula: "SiF4",
    name: "四フッ化ケイ素 (Silicon Tetrafluoride)",
    geometry: "正四面体構造 (結合角 109.5度)",
    signature: "F(Si-1)|F(Si-1)|F(Si-1)|F(Si-1)|Si(F-1,F-1,F-1,F-1)",
    desc: "ケイ素と4つのフッ素が強固なSi-F結合で結ばれた無色の気体だ。フッ化水素酸がガラス（二酸化ケイ素）を溶かす際に生成することでも知られ、火山の噴気ガスにも含まれる。",
    model3D: {
      atoms: [
        { type: "Si", x: 0.00, y: 0.00, z: 0.00 },
        { type: "F", x: 0.90, y: 0.90, z: 0.90 },
        { type: "F", x: -0.90, y: -0.90, z: 0.90 },
        { type: "F", x: -0.90, y: 0.90, z: -0.90 },
        { type: "F", x: 0.90, y: -0.90, z: -0.90 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "SiCl4",
    formula: "SiCl4",
    name: "四塩化ケイ素 (Silicon Tetrachloride)",
    geometry: "正四面体構造 (結合角 109.5度)",
    signature: "Cl(Si-1)|Cl(Si-1)|Cl(Si-1)|Cl(Si-1)|Si(Cl-1,Cl-1,Cl-1,Cl-1)",
    desc: "無色で揮発性の高い液体だ。四塩化炭素と違って水と激しく反応（加水分解）して塩化水素の白煙を生じる。高純度シリコンや光ファイバー用の石英ガラスを製造する重要な工業原料だ。",
    model3D: {
      atoms: [
        { type: "Si", x: 0.00, y: 0.00, z: 0.00 },
        { type: "Cl", x: 1.17, y: 1.17, z: 1.17 },
        { type: "Cl", x: -1.17, y: -1.17, z: 1.17 },
        { type: "Cl", x: -1.17, y: 1.17, z: -1.17 },
        { type: "Cl", x: 1.17, y: -1.17, z: -1.17 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "SiBr4",
    formula: "SiBr4",
    name: "四臭化ケイ素 (Silicon Tetrabromide)",
    geometry: "正四面体構造 (結合角 109.5度)",
    signature: "Br(Si-1)|Br(Si-1)|Br(Si-1)|Br(Si-1)|Si(Br-1,Br-1,Br-1,Br-1)",
    desc: "ケイ素に4つの臭素が結合した無色の液体だ。SiCl4と同様に水と激しく反応する性質を持ち、半導体材料の気相成長プロセスなどで利用される。",
    model3D: {
      atoms: [
        { type: "Si", x: 0.00, y: 0.00, z: 0.00 },
        { type: "Br", x: 1.24, y: 1.24, z: 1.24 },
        { type: "Br", x: -1.24, y: -1.24, z: 1.24 },
        { type: "Br", x: -1.24, y: 1.24, z: -1.24 },
        { type: "Br", x: 1.24, y: -1.24, z: -1.24 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },
{
    id: "CCl2F2",
    formula: "CCl2F2",
    name: "ジクロロジフルオロメタン / フロン12 (CFC-12)",
    geometry: "歪んだ四面体構造 (C2v対称)",
    signature: "C(Cl-1,Cl-1,F-1,F-1)|Cl(C-1)|Cl(C-1)|F(C-1)|F(C-1)",
    desc: "かつて冷蔵庫やエアコンの冷媒として世界中で使われた代表的な特定フロン（CFC-12）だ。極めて安定で毒性が低い一方、成層圏で紫外線により塩素ラジカルを放出してオゾン層を破壊するためモントリオール議定書で全廃された。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.00, z: 0.00 },
        { type: "Cl", x: 1.02, y: 1.02, z: 1.02 },
        { type: "Cl", x: -1.02, y: -1.02, z: 1.02 },
        { type: "F", x: -0.80, y: 0.80, z: -0.80 },
        { type: "F", x: 0.80, y: -0.80, z: -0.80 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "CCl3F",
    formula: "CCl3F",
    name: "トリクロロフルオロメタン / フロン11 (CFC-11)",
    geometry: "歪んだ四面体構造 (C3v対称)",
    signature: "C(Cl-1,Cl-1,Cl-1,F-1)|Cl(C-1)|Cl(C-1)|Cl(C-1)|F(C-1)",
    desc: "沸点が約23.8度と常温付近にある特定フロン（CFC-11）だ。かつては断熱材の発泡剤や精密部品の洗浄剤として大量生産されたが、オゾン破壊係数の基準（1.0）となるほど影響が大きいため規制対象となった。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.00, z: 0.00 },
        { type: "F", x: 0.80, y: 0.80, z: 0.80 },
        { type: "Cl", x: -1.02, y: -1.02, z: 1.02 },
        { type: "Cl", x: -1.02, y: 1.02, z: -1.02 },
        { type: "Cl", x: 1.02, y: -1.02, z: -1.02 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "CHClF2",
    formula: "CHClF2",
    name: "クロロジフルオロメタン / フロン22 (HCFC-22)",
    geometry: "歪んだ四面体構造 (Cs対称)",
    signature: "C(Cl-1,F-1,F-1,H-1)|Cl(C-1)|F(C-1)|F(C-1)|H(C-1)",
    desc: "水素を含むことで対流圏で分解されやすくした代替フロン（HCFC-22）だ。エアコンの冷媒やフッ素樹脂（テフロン）の原料であるテトラフルオロエチレンの合成中間体として広く利用されてきた。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.00, z: 0.00 },
        { type: "H", x: 0.63, y: 0.63, z: 0.63 },
        { type: "Cl", x: -1.02, y: -1.02, z: 1.02 },
        { type: "F", x: -0.80, y: 0.80, z: -0.80 },
        { type: "F", x: 0.80, y: -0.80, z: -0.80 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "CBrF3",
    formula: "CBrF3",
    name: "ブロモトリフルオロメタン / ハロン1301 (Halon 1301)",
    geometry: "歪んだ四面体構造 (C3v対称)",
    signature: "Br(C-1)|C(Br-1,F-1,F-1,F-1)|F(C-1)|F(C-1)|F(C-1)",
    desc: "燃焼の連鎖反応を化学的に断ち切る極めて高い消火能力を持つガス消火剤だ。電子機器を濡らさず消火できるため航空機やデータセンターで使われてきたが、臭素によるオゾン層破壊力が非常に強く新規生産は禁止されている。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.00, z: 0.00 },
        { type: "Br", x: 1.12, y: 1.12, z: 1.12 },
        { type: "F", x: -0.80, y: -0.80, z: 0.80 },
        { type: "F", x: -0.80, y: 0.80, z: -0.80 },
        { type: "F", x: 0.80, y: -0.80, z: -0.80 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "CBrClF2",
    formula: "CBrClF2",
    name: "ブロモクロロジフルオロメタン / ハロン1211 (Halon 1211)",
    geometry: "歪んだ四面体構造 (Cs対称)",
    signature: "Br(C-1)|C(Br-1,Cl-1,F-1,F-1)|Cl(C-1)|F(C-1)|F(C-1)",
    desc: "炭素に臭素・塩素・フッ素の3種類のハロゲンが同時に結びついた分子だ。液化ガスとして携帯用消火器などに使われたハロン消火剤の代表格であり、こちらもオゾン層保護のため厳しく規制されている。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.00, z: 0.00 },
        { type: "Br", x: 1.12, y: 1.12, z: 1.12 },
        { type: "Cl", x: -1.02, y: -1.02, z: 1.02 },
        { type: "F", x: -0.80, y: 0.80, z: -0.80 },
        { type: "F", x: 0.80, y: -0.80, z: -0.80 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },
{
    id: "SiH3Cl",
    formula: "SiH3Cl",
    name: "モノクロロシラン (Monochlorosilane)",
    geometry: "歪んだ四面体構造 (C3v対称)",
    signature: "Cl(Si-1)|H(Si-1)|H(Si-1)|H(Si-1)|Si(Cl-1,H-1,H-1,H-1)",
    desc: "シランの水素1つが塩素に置き換わった無色の気体だ。水と激しく反応して塩化水素を発生させる性質があり、半導体製造におけるシリコン薄膜の低温成膜材料として利用される。",
    model3D: {
      atoms: [
        { type: "Si", x: 0.00, y: 0.00, z: 0.00 },
        { type: "Cl", x: 1.17, y: 1.17, z: 1.17 },
        { type: "H", x: -0.85, y: -0.85, z: 0.85 },
        { type: "H", x: -0.85, y: 0.85, z: -0.85 },
        { type: "H", x: 0.85, y: -0.85, z: -0.85 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "SiH2Cl2",
    formula: "SiH2Cl2",
    name: "ジクロロシラン (Dichlorosilane)",
    geometry: "歪んだ四面体構造 (C2v対称)",
    signature: "Cl(Si-1)|Cl(Si-1)|H(Si-1)|H(Si-1)|Si(Cl-1,Cl-1,H-1,H-1)",
    desc: "シランの水素2つが塩素に置き換わった可燃性の気体だ。アンモニアと反応させて窒化ケイ素（Si3N4）の絶縁膜を形成するなど、最先端の半導体プロセスで広く使われている。",
    model3D: {
      atoms: [
        { type: "Si", x: 0.00, y: 0.00, z: 0.00 },
        { type: "Cl", x: 1.17, y: 1.17, z: 1.17 },
        { type: "Cl", x: -1.17, y: -1.17, z: 1.17 },
        { type: "H", x: -0.85, y: 0.85, z: -0.85 },
        { type: "H", x: 0.85, y: -0.85, z: -0.85 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "SiHCl3",
    formula: "SiHCl3",
    name: "トリクロロシラン (Trichlorosilane)",
    geometry: "歪んだ四面体構造 (C3v対称)",
    signature: "Cl(Si-1)|Cl(Si-1)|Cl(Si-1)|H(Si-1)|Si(Cl-1,Cl-1,Cl-1,H-1)",
    desc: "クロロホルムの炭素をケイ素に置き換えた無色の揮発性液体だ。金属シリコンと塩化水素から合成され、超高純度な多結晶シリコン（半導体ウェハの原料）を精製するシーメンス法の主原料となる。",
    model3D: {
      atoms: [
        { type: "Si", x: 0.00, y: 0.00, z: 0.00 },
        { type: "H", x: 0.85, y: 0.85, z: 0.85 },
        { type: "Cl", x: -1.17, y: -1.17, z: 1.17 },
        { type: "Cl", x: -1.17, y: 1.17, z: -1.17 },
        { type: "Cl", x: 1.17, y: -1.17, z: -1.17 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },
{
    id: "N2H4",
    formula: "N2H4",
    name: "ヒドラジン (Hydrazine)",
    geometry: "ねじれ構造 (ゴーシュ型 / 二面角 約90度)",
    signature: "H(N-1)|H(N-1)|H(N-1)|H(N-1)|N(H-1,H-1,N-1)|N(H-1,H-1,N-1)",
    desc: "2つのアミノ基（-NH2）が単結合で結ばれた無色の液体だ。強い還元性を持ち、ボイラーの防食剤や有機合成の還元剤、人工衛星の姿勢制御用推進剤などに利用される。",
    model3D: {
      atoms: [
        { type: "N", x: -0.72, y: 0.00, z: 0.00 },
        { type: "N", x: 0.72, y: 0.00, z: 0.00 },
        { type: "H", x: -1.08, y: 0.94, z: 0.00 },
        { type: "H", x: -1.08, y: -0.47, z: 0.81 },
        { type: "H", x: 1.08, y: 0.00, z: -0.94 },
        { type: "H", x: 1.08, y: -0.81, z: 0.47 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 1, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 }
      ]
    }
  },
  {
    id: "CH3CN",
    formula: "CH3CN",
    name: "アセトニトリル (Acetonitrile)",
    geometry: "直線＋四面体構造 (C3v対称)",
    signature: "C(C-1,H-1,H-1,H-1)|C(C-1,N-3)|H(C-1)|H(C-1)|H(C-1)|N(C-3)",
    desc: "メチル基とシアノ基（-CN）が結合した最もシンプルな有機ニトリルだ。高い極性を持ちながら水とも有機溶媒ともよく混ざるため、高速液体クロマトグラフィー（HPLC）などの分析溶媒として広く使われる。",
    model3D: {
      atoms: [
        { type: "C", x: -0.73, y: 0.00, z: 0.00 },
        { type: "C", x: 0.73, y: 0.00, z: 0.00 },
        { type: "N", x: 1.89, y: 0.00, z: 0.00 },
        { type: "H", x: -1.09, y: 1.03, z: 0.00 },
        { type: "H", x: -1.09, y: -0.51, z: 0.89 },
        { type: "H", x: -1.09, y: -0.51, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 3 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 }
      ]
    }
  },
  {
    id: "CH3SH",
    formula: "CH3SH",
    name: "メタンチオール (Methanethiol)",
    geometry: "四面体＋折れ線構造 (Cs対称)",
    signature: "C(H-1,H-1,H-1,S-1)|H(C-1)|H(C-1)|H(C-1)|H(S-1)|S(C-1,H-1)",
    desc: "メタノールの酸素を硫黄に置き換えた気体だ。腐ったキャベツのような強い特有臭を持ち、ガス漏れを検知するための付臭剤や、必須アミノ酸メチオニンの合成原料として利用される。",
    model3D: {
      atoms: [
        { type: "C", x: -0.91, y: 0.00, z: 0.00 },
        { type: "S", x: 0.91, y: 0.00, z: 0.00 },
        { type: "H", x: -1.27, y: 1.03, z: 0.00 },
        { type: "H", x: -1.27, y: -0.51, z: 0.89 },
        { type: "H", x: -1.27, y: -0.51, z: -0.89 },
        { type: "H", x: 1.06, y: 1.33, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 }
      ]
    }
  },
  {
    id: "HCONH2",
    formula: "HCONH2",
    name: "ホルムアミド (Formamide)",
    geometry: "平面構造 (共鳴によるsp2様配置)",
    signature: "C(H-1,N-1,O-2)|H(C-1)|H(N-1)|H(N-1)|N(C-1,H-1,H-1)|O(C-2)",
    desc: "ギ酸から誘導される最も単純なアミド化合物だ。タンパク質を構成するペプチド結合の最小モデルであり、高い誘電率を持つためイオン性物質をよく溶かす溶媒として使われる。",
    model3D: {
      atoms: [
        { type: "C", x: -0.60, y: 0.00, z: 0.00 },
        { type: "O", x: -1.21, y: 1.06, z: 0.00 },
        { type: "H", x: -1.15, y: -0.95, z: 0.00 },
        { type: "N", x: 0.75, y: 0.00, z: 0.00 },
        { type: "H", x: 1.25, y: 0.87, z: 0.00 },
        { type: "H", x: 1.25, y: -0.87, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 3, to: 4, order: 1 },
        { from: 3, to: 5, order: 1 }
      ]
    }
  },
{
    id: "C2F4",
    formula: "C2F4",
    name: "テトラフルオロエチレン (Tetrafluoroethylene)",
    geometry: "平面構造 (D2h対称 / 結合角 約120度)",
    signature: "C(C-2,F-1,F-1)|C(C-2,F-1,F-1)|F(C-1)|F(C-1)|F(C-1)|F(C-1)",
    desc: "エチレンの水素すべてがフッ素に置き換わった無色の気体だ。重合させることで耐熱性・非粘着性に優れたフッ素樹脂（ポリテトラフルオロエチレン / テフロン）の原料となる。",
    model3D: {
      atoms: [
        { type: "C", x: -0.66, y: 0.00, z: 0.00 },
        { type: "C", x: 0.66, y: 0.00, z: 0.00 },
        { type: "F", x: -1.32, y: 1.14, z: 0.00 },
        { type: "F", x: -1.32, y: -1.14, z: 0.00 },
        { type: "F", x: 1.32, y: 1.14, z: 0.00 },
        { type: "F", x: 1.32, y: -1.14, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 1, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 }
      ]
    }
  },
  {
    id: "C2Cl4",
    formula: "C2Cl4",
    name: "テトラクロロエチレン (Tetrachloroethylene)",
    geometry: "平面構造 (D2h対称 / 結合角 約120度)",
    signature: "C(C-2,Cl-1,Cl-1)|C(C-2,Cl-1,Cl-1)|Cl(C-1)|Cl(C-1)|Cl(C-1)|Cl(C-1)",
    desc: "エチレンの水素すべてが塩素に置き換わった不燃性の無色液体だ。油汚れをよく溶かす性質があるため、ドライクリーニングの溶剤や金属部品の脱脂洗浄剤として広く利用されている。",
    model3D: {
      atoms: [
        { type: "C", x: -0.68, y: 0.00, z: 0.00 },
        { type: "C", x: 0.68, y: 0.00, z: 0.00 },
        { type: "Cl", x: -1.54, y: 1.49, z: 0.00 },
        { type: "Cl", x: -1.54, y: -1.49, z: 0.00 },
        { type: "Cl", x: 1.54, y: 1.49, z: 0.00 },
        { type: "Cl", x: 1.54, y: -1.49, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 1, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 }
      ]
    }
  },
  {
    id: "C2H3Cl",
    formula: "C2H3Cl",
    name: "塩化ビニル / クロロエチレン (Vinyl Chloride)",
    geometry: "平面構造 (Cs対称 / 結合角 約120度)",
    signature: "C(C-2,Cl-1,H-1)|C(C-2,H-1,H-1)|Cl(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "エチレンの水素1つが塩素に置き換わった無色の気体だ。重合させることで水道管や建材、電線被覆などに欠かせないポリ塩化ビニル（PVC / 塩ビ樹脂）を製造するための重要なモノマーとなる。",
    model3D: {
      atoms: [
        { type: "C", x: -0.67, y: 0.00, z: 0.00 },
        { type: "C", x: 0.67, y: 0.00, z: 0.00 },
        { type: "Cl", x: -1.54, y: 1.50, z: 0.00 },
        { type: "H", x: -1.22, y: -0.94, z: 0.00 },
        { type: "H", x: 1.22, y: 0.94, z: 0.00 },
        { type: "H", x: 1.22, y: -0.94, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 1, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 }
      ]
    }
  },




  {
    id: "PCL3",
    formula: "PCl3",
    name: "三塩化リン (Phosphorus Trichloride)",
    geometry: "三角錐形 (結合角 100.3度)",
    signature: "Cl(P-1)|Cl(P-1)|Cl(P-1)|P(Cl-1,Cl-1,Cl-1)",
    desc: "除草剤、難燃剤、可塑剤など多様なリン化合物を生み出す化学工業の要だ。頂点に非共有電子対を持つ三角錐構造をしており、水と出会うと激しく反応して亜リン酸と塩化水素へ分解する。",
    model3D: {
      atoms: [
        { type: "P", x: 0.00, y: -0.35, z: 0.00 },
        { type: "Cl", x: 1.62, y: 0.30, z: 0.00 },
        { type: "Cl", x: -0.81, y: 0.30, z: 1.40 },
        { type: "Cl", x: -0.81, y: 0.30, z: -1.40 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 }
      ]
    }
  },
  {
    id: "CH3OH",
    formula: "CH3OH",
    name: "メタノール (Methanol)",
    geometry: "四面体メチル基 ＋ ヒドロキシ基(-OH)",
    signature: "C(H-1,H-1,H-1,O-1)|H(C-1)|H(C-1)|H(C-1)|H(O-1)|O(C-1,H-1)",
    desc: "ホルムアルデヒドや酢酸の原料であり、次世代のクリーン燃料や燃料電池の水素キャリアとしても期待されている。木材の乾留から得られた歴史から「木精」とも呼ばれ、エタノールと異なり強い視覚毒性を有する。",
    model3D: {
      atoms: [
        { type: "C", x: -0.71, y: 0.05, z: 0.00 },
        { type: "O", x: 0.68, y: -0.22, z: 0.00 },
        { type: "H", x: -1.12, y: -0.96, z: 0.00 },
        { type: "H", x: -1.04, y: 0.58, z: 0.89 },
        { type: "H", x: -1.04, y: 0.58, z: -0.89 },
        { type: "H", x: 1.14, y: 0.63, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 }
      ]
    }
  },
  {
    id: "HCOOH",
    formula: "HCOOH",
    name: "ギ酸 (Formic Acid)",
    geometry: "平面カルボキシ基 (-COOH)",
    signature: "C(H-1,O-1,O-2)|H(C-1)|H(O-1)|O(C-1,H-1)|O(C-2)",
    desc: "皮革のなめしや繊維の染色、さらには次世代の水素貯蔵媒体として研究される最小のカルボン酸だ。名前の由来はアリの毒腺から最初に単離されたことにあり、ハチやイラクサの防衛物質としても使われている。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.08, z: 0.00 },
        { type: "O", x: -1.08, y: -0.46, z: 0.00 },
        { type: "O", x: 1.12, y: -0.62, z: 0.00 },
        { type: "H", x: 0.08, y: 1.17, z: 0.00 },
        { type: "H", x: 1.88, y: -0.02, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "CH3COOH",
    formula: "CH3COOH",
    name: "酢酸 (Acetic Acid)",
    geometry: "四面体メチル基 ＋ 平面カルボキシ基",
    signature: "C(C-1,H-1,H-1,H-1)|C(C-1,O-1,O-2)|H(C-1)|H(C-1)|H(C-1)|H(O-1)|O(C-1,H-1)|O(C-2)",
    desc: "食酢の酸味の本体であり、繊維やペットボトル原料など工業的にも不可欠なカルボン酸だ。純度100%に近いものは16.7度で氷のように結晶化するため、古来より「氷酢酸」と呼ばれて区別されてきた。",
    model3D: {
      atoms: [
        { type: "C", x: -1.18, y: 0.12, z: 0.00 },
        { type: "C", x: 0.28, y: -0.15, z: 0.00 },
        { type: "O", x: 0.78, y: -1.26, z: 0.00 },
        { type: "O", x: 1.05, y: 0.96, z: 0.00 },
        { type: "H", x: -1.75, y: -0.81, z: 0.00 },
        { type: "H", x: -1.45, y: 0.70, z: 0.89 },
        { type: "H", x: -1.45, y: 0.70, z: -0.89 },
        { type: "H", x: 1.98, y: 0.68, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 2 },
        { from: 1, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 3, to: 7, order: 1 }
      ]
    }
  },
  {
    id: "CH3COCH3",
    formula: "C3H6O",
    name: "アセトン (Acetone)",
    geometry: "平面ケトン骨格 (C-CO-C)",
    signature: "C(C-1,C-1,O-2)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|O(C-2)",
    desc: "実験器具の洗浄から除光液、樹脂製造まで幅広く活躍する万能有機溶媒だ。中央のC=O基の強い極性と両端のメチル基の親油性により、水とも油とも自在に混ざり合う稀有な溶解力を持つ。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: -0.15, z: 0.00 },
        { type: "O", x: 0.00, y: -1.37, z: 0.00 },
        { type: "C", x: -1.28, y: 0.64, z: 0.00 },
        { type: "C", x: 1.28, y: 0.64, z: 0.00 },
        { type: "H", x: -2.15, y: -0.02, z: 0.00 },
        { type: "H", x: -1.32, y: 1.28, z: 0.89 },
        { type: "H", x: -1.32, y: 1.28, z: -0.89 },
        { type: "H", x: 2.15, y: -0.02, z: 0.00 },
        { type: "H", x: 1.32, y: 1.28, z: 0.89 },
        { type: "H", x: 1.32, y: 1.28, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 }, { from: 2, to: 5, order: 1 }, { from: 2, to: 6, order: 1 },
        { from: 3, to: 7, order: 1 }, { from: 3, to: 8, order: 1 }, { from: 3, to: 9, order: 1 }
      ]
    }
  },
  {
    id: "UREA",
    formula: "CH4N2O",
    name: "尿素 (Urea)",
    geometry: "平面ジアミド構造 (CO(NH2)2)",
    signature: "C(N-1,N-1,O-2)|H(N-1)|H(N-1)|H(N-1)|H(N-1)|N(C-1,H-1,H-1)|N(C-1,H-1,H-1)|O(C-2)",
    desc: "窒素肥料や保湿クリーム、さらにはディーゼル車の排ガス浄化剤として現代社会を支える分子だ。1828年に無機物から初めて人工合成されたことで「有機物は生命力なしには作れない」という当時の常識を打ち砕いた。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: -0.10, z: 0.00 },
        { type: "O", x: 0.00, y: -1.32, z: 0.00 },
        { type: "N", x: -1.18, y: 0.62, z: 0.00 },
        { type: "N", x: 1.18, y: 0.62, z: 0.00 },
        { type: "H", x: -2.04, y: 0.10, z: 0.00 },
        { type: "H", x: -1.18, y: 1.63, z: 0.00 },
        { type: "H", x: 2.04, y: 0.10, z: 0.00 },
        { type: "H", x: 1.18, y: 1.63, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 }, { from: 2, to: 5, order: 1 },
        { from: 3, to: 6, order: 1 }, { from: 3, to: 7, order: 1 }
      ]
    }
  },
   {
    id: "CH3NH2",
    formula: "CH5N",
    name: "メチルアミン (Methylamine)",
    geometry: "四面体メチル基 ＋ 三角錐アミノ基",
    signature: "C(H-1,H-1,H-1,N-1)|H(C-1)|H(C-1)|H(C-1)|H(N-1)|H(N-1)|N(C-1,H-1,H-1)",
    desc: "医薬品や農薬、界面活性剤の合成に欠かせない最も単純な第一級アミンだ。電子供与性のメチル基が窒素の非共有電子対を押し出すため、アンモニアよりもさらに強い塩基性を発揮する。",
    model3D: {
      atoms: [
        { type: "C", x: -0.72, y: 0.05, z: 0.00 },
        { type: "N", x: 0.72, y: -0.15, z: 0.00 },
        { type: "H", x: -1.15, y: -0.95, z: 0.00 },
        { type: "H", x: -1.05, y: 0.58, z: 0.89 },
        { type: "H", x: -1.05, y: 0.58, z: -0.89 },
        { type: "H", x: 1.15, y: 0.35, z: 0.82 },
        { type: "H", x: 1.15, y: 0.35, z: -0.82 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }, { from: 0, to: 3, order: 1 }, { from: 0, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 }, { from: 1, to: 6, order: 1 }
      ]
    }
  },
{
    id: "CH3CHO",
    formula: "C2H4O",
    name: "アセトアルデヒド (Acetaldehyde)",
    geometry: "四面体＋平面三角形構造 (Cs対称)",
    signature: "C(C-1,H-1,H-1,H-1)|C(C-1,H-1,O-2)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|O(C-2)",
    desc: "エタノールが体内で酸化されて生じる代表的なアルデヒドだ。リンゴなどの果実にも含まれるが、二日酔いの原因物質としても知られる。酢酸やプラスチック原料の合成中間体として工業的にも重要だ。",
    model3D: {
      atoms: [
        { type: "C", x: -0.76, y: -0.20, z: 0.00 },
        { type: "C", x: 0.74, y: -0.20, z: 0.00 },
        { type: "O", x: 1.41, y: 0.82, z: 0.00 },
        { type: "H", x: 1.24, y: -1.18, z: 0.00 },
        { type: "H", x: -1.13, y: 0.83, z: 0.00 },
        { type: "H", x: -1.13, y: -0.71, z: 0.89 },
        { type: "H", x: -1.13, y: -0.71, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 2 },
        { from: 1, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 },
        { from: 0, to: 6, order: 1 }
      ]
    }
  },
  {
    id: "C2H4O_OXIRANE",
    formula: "C2H4O",
    name: "エチレンオキシド / オキシラン (Ethylene Oxide)",
    geometry: "三員環構造 (環ひずみ内在 / C2v対称)",
    signature: "C(C-1,H-1,H-1,O-1)|C(C-1,H-1,H-1,O-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|O(C-1,C-1)",
    desc: "アセトアルデヒドの構造異性体で、炭素2つと酸素1つが三員環を作る最も小さな環状エーテルだ。大きな角度ひずみを持つため開環反応を起こしやすく、界面活性剤やエチレングリコールの原料、医療器具の滅菌ガスとして利用される。",
    model3D: {
      atoms: [
        { type: "C", x: -0.73, y: -0.42, z: 0.00 },
        { type: "C", x: 0.73, y: -0.42, z: 0.00 },
        { type: "O", x: 0.00, y: 0.82, z: 0.00 },
        { type: "H", x: -1.27, y: -0.62, z: 0.92 },
        { type: "H", x: -1.27, y: -0.62, z: -0.92 },
        { type: "H", x: 1.27, y: -0.62, z: 0.92 },
        { type: "H", x: 1.27, y: -0.62, z: -0.92 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 }
      ]
    }
  },
  {
    id: "CH3CCH",
    formula: "C3H4",
    name: "プロピン / メチルアセチレン (Propyne)",
    geometry: "直線＋四面体構造 (C3v対称)",
    signature: "C(C-1,C-3)|C(C-1,H-1,H-1,H-1)|C(C-3,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "アセチレンの水素1つをメチル基に置き換えたアルキンだ。炭素間の三重結合と単結合が一直線に並ぶ骨格を持ち、溶接用の燃料ガスや有機合成のビルディングブロックとして用いられる。",
    model3D: {
      atoms: [
        { type: "C", x: -1.33, y: 0.00, z: 0.00 },
        { type: "C", x: 0.13, y: 0.00, z: 0.00 },
        { type: "C", x: 1.33, y: 0.00, z: 0.00 },
        { type: "H", x: 2.39, y: 0.00, z: 0.00 },
        { type: "H", x: -1.70, y: 1.03, z: 0.00 },
        { type: "H", x: -1.70, y: -0.51, z: 0.89 },
        { type: "H", x: -1.70, y: -0.51, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 3 },
        { from: 2, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 },
        { from: 0, to: 6, order: 1 }
      ]
    }
  },
  {
    id: "CH2CCH2",
    formula: "C3H4",
    name: "プロパジエン / アレン (Allene)",
    geometry: "直交二重結合構造 (D2d対称)",
    signature: "C(C-2,C-2)|C(C-2,H-1,H-1)|C(C-2,H-1,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "プロピンの構造異性体で、中央の炭素が両側と連続して二重結合（C=C=C）を作る珍しい分子だ。中央炭素のπ結合が互いに直交するため、両端のCH2面が90度ねじれた立体構造をとる。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.00, z: 0.00 },
        { type: "C", x: -1.31, y: 0.00, z: 0.00 },
        { type: "C", x: 1.31, y: 0.00, z: 0.00 },
        { type: "H", x: -1.87, y: 0.93, z: 0.00 },
        { type: "H", x: -1.87, y: -0.93, z: 0.00 },
        { type: "H", x: 1.87, y: 0.00, z: 0.93 },
        { type: "H", x: 1.87, y: 0.00, z: -0.93 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 2 },
        { from: 1, to: 3, order: 1 },
        { from: 1, to: 4, order: 1 },
        { from: 2, to: 5, order: 1 },
        { from: 2, to: 6, order: 1 }
      ]
    }
  },
{
    id: "C3H3N",
    formula: "C3H3N",
    name: "アクリロニトリル (Acrylonitrile)",
    geometry: "平面構造 (ビニル基＋シアノ基 / Cs対称)",
    signature: "C(C-1,C-2,H-1)|C(C-1,N-3)|C(C-2,H-1,H-1)|H(C-1)|H(C-1)|H(C-1)|N(C-3)",
    desc: "炭素間の二重結合（C=C）とシアノ基（-C#N）が共役した平面分子だ。アクリル繊維やABS樹脂、耐油性に優れたニトリルゴム（NBR）を製造するための重要な工業モノマーとして大量生産されている。",
    model3D: {
      atoms: [
        { type: "C", x: -1.60, y: -0.45, z: 0.00 },
        { type: "C", x: -0.40, y: 0.15, z: 0.00 },
        { type: "C", x: 0.85, y: -0.55, z: 0.00 },
        { type: "N", x: 1.86, y: -1.11, z: 0.00 },
        { type: "H", x: -2.51, y: 0.13, z: 0.00 },
        { type: "H", x: -1.67, y: -1.53, z: 0.00 },
        { type: "H", x: -0.34, y: 1.23, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 3 },
        { from: 0, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 }
      ]
    }
  },
  {
    id: "C3H4_CYCLOPROPENE",
    formula: "C3H4",
    name: "シクロプロペン (Cyclopropene)",
    geometry: "不飽和三員環構造 (極大の環ひずみ内在 / C2v対称)",
    signature: "C(C-1,C-1,H-1,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "プロピンやアレンの構造異性体で、三員環の中に二重結合を押し込んだ最小のシクロアルケンだ。極めて大きな角度ひずみを抱えるため常温では重合しやすいが、その高い反応性を活かした生体直交化学などで注目されている。",
    model3D: {
      atoms: [
        { type: "C", x: -0.65, y: -0.45, z: 0.00 },
        { type: "C", x: 0.65, y: -0.45, z: 0.00 },
        { type: "C", x: 0.00, y: 0.91, z: 0.00 },
        { type: "H", x: -1.53, y: -1.07, z: 0.00 },
        { type: "H", x: 1.53, y: -1.07, z: 0.00 },
        { type: "H", x: 0.00, y: 1.48, z: 0.91 },
        { type: "H", x: 0.00, y: 1.48, z: -0.91 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 0, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 1, to: 4, order: 1 },
        { from: 2, to: 5, order: 1 },
        { from: 2, to: 6, order: 1 }
      ]
    }
  },
  {
    id: "C2H4O_VINYL_ALCOHOL",
    formula: "C2H4O",
    name: "ビニルアルコール / エテノール (Vinyl Alcohol)",
    geometry: "平面構造 (エノール型 / Cs対称)",
    signature: "C(C-2,H-1,H-1)|C(C-2,H-1,O-1)|H(C-1)|H(C-1)|H(C-1)|H(O-1)|O(C-1,H-1)",
    desc: "アセトアルデヒドの互変異性体（エノール型）だ。二重結合の炭素にヒドロキシ基が直接ついた構造は不安定なため、通常の条件下では速やかにアセトアルデヒドへ変化する。星間空間でも存在が観測されている。",
    model3D: {
      atoms: [
        { type: "C", x: -1.18, y: -0.35, z: 0.00 },
        { type: "C", x: 0.02, y: 0.25, z: 0.00 },
        { type: "O", x: 1.18, y: -0.46, z: 0.00 },
        { type: "H", x: -2.09, y: 0.23, z: 0.00 },
        { type: "H", x: -1.25, y: -1.43, z: 0.00 },
        { type: "H", x: 0.08, y: 1.33, z: 0.00 },
        { type: "H", x: 1.92, y: 0.15, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 2, to: 6, order: 1 }
      ]
    }
  },



  {
    id: "H2O2",
    formula: "H2O2",
    name: "過酸化水素 (Hydrogen Peroxide)",
    geometry: "開いた本のようなねじれ二面角構造 (約111度)",
    signature: "H(O-1)|H(O-1)|O(H-1,O-1)|O(H-1,O-1)",
    desc: "傷口の消毒や漂白剤として身近であり、分解後に水と酸素しか残さないクリーンな酸化剤だ。中央のO-O結合は146kJ/molと非常に弱く、ロケットの推進剤としても利用されるほどのエネルギーを秘めている。",
    model3D: {
      atoms: [
        { type: "O", x: -0.73, y: 0.00, z: 0.00 },
        { type: "O", x: 0.73, y: 0.00, z: 0.00 },
        { type: "H", x: -0.98, y: 0.92, z: 0.15 },
        { type: "H", x: 0.98, y: -0.35, z: -0.88 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 3, order: 1 }
      ]
    }
  },
  {
    id: "CS2",
    formula: "CS2",
    name: "二硫化炭素 (Carbon Disulfide)",
    geometry: "直線形二重結合構造 (結合角 180.0度)",
    signature: "C(S-2,S-2)|S(C-2)|S(C-2)",
    desc: "レーヨン繊維やセロファンの製造、さらに光学ガラスの屈折率測定用液体として重宝される無極性溶媒だ。硫黄やリン、ヨウ素といった単体元素を驚くほどよく溶かす特殊な溶解特性を備えている。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.00, z: 0.00 },
        { type: "S", x: -1.55, y: 0.00, z: 0.00 },
        { type: "S", x: 1.55, y: 0.00, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 2 }
      ]
    }
  },
  {
    id: "CH3SCH3",
    formula: "C2H6S",
    name: "ジメチルスルフィド (Dimethyl Sulfide)",
    geometry: "折れ線形チオエーテル結合 C-S-C",
    signature: "C(H-1,H-1,H-1,S-1)|C(H-1,H-1,H-1,S-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|S(C-1,C-1)",
    desc: "海辺の「磯の香り」やトウモロコシの風味を構成する主要な揮発性硫黄化合物だ。海洋の植物プランクトンが大量に放出しており、大気中で酸化されて雲の核となることで地球の気候調節にも一役買っている。",
    model3D: {
      atoms: [
        { type: "S", x: 0.00, y: -0.42, z: 0.00 },
        { type: "C", x: -1.38, y: 0.48, z: 0.00 },
        { type: "C", x: 1.38, y: 0.48, z: 0.00 },
        { type: "H", x: -2.28, y: -0.14, z: 0.00 },
        { type: "H", x: -1.38, y: 1.12, z: 0.89 },
        { type: "H", x: -1.38, y: 1.12, z: -0.89 },
        { type: "H", x: 2.28, y: -0.14, z: 0.00 },
        { type: "H", x: 1.38, y: 1.12, z: 0.89 },
        { type: "H", x: 1.38, y: 1.12, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }, { from: 0, to: 2, order: 1 },
        { from: 1, to: 3, order: 1 }, { from: 1, to: 4, order: 1 }, { from: 1, to: 5, order: 1 },
        { from: 2, to: 6, order: 1 }, { from: 2, to: 7, order: 1 }, { from: 2, to: 8, order: 1 }
      ]
    }
  },
   {
    id: "C2H5F",
    formula: "C2H5F",
    name: "フルオロエタン (Fluoroethane)",
    geometry: "ねじれ形四面体鎖 (C-F強極性結合)",
    signature: "C(C-1,F-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|F(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "オゾン層を破壊しない冷媒や発泡剤として開発されたフッ化アルキルだ。水素とほぼ同じ大きさのフッ素が1つ置換するだけで、代謝分解されにくくなり創薬化学でも重要な設計手法となっている。",
    model3D: {
      atoms: [
        { type: "C", x: -0.95, y: 0.22, z: 0.00 },
        { type: "C", x: 0.48, y: -0.25, z: 0.00 },
        { type: "F", x: 1.32, y: 0.82, z: 0.00 },
        { type: "H", x: -1.62, y: -0.64, z: 0.00 },
        { type: "H", x: -1.15, y: 0.82, z: 0.89 },
        { type: "H", x: -1.15, y: 0.82, z: -0.89 },
        { type: "H", x: 0.65, y: -0.86, z: 0.89 },
        { type: "H", x: 0.65, y: -0.86, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 }, { from: 0, to: 4, order: 1 }, { from: 0, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 }, { from: 1, to: 7, order: 1 }
      ]
    }
  },
  {
    id: "C2H5BR",
    formula: "C2H5Br",
    name: "ブロモエタン (Bromoethane)",
    geometry: "ねじれ形四面体鎖 (N殻臭素置換体)",
    signature: "Br(C-1)|C(Br-1,C-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "有機合成において分子骨格へエチル基(-C2H5)を自在に導入するための定番試薬だ。臭素は脱離能に優れているため反応の足がかりとして優秀で、医薬品や香料の合成経路で頻繁に活躍する。",
    model3D: {
      atoms: [
        { type: "C", x: -1.15, y: 0.25, z: 0.00 },
        { type: "C", x: 0.28, y: -0.22, z: 0.00 },
        { type: "Br", x: 1.52, y: 1.25, z: 0.00 },
        { type: "H", x: -1.82, y: -0.61, z: 0.00 },
        { type: "H", x: -1.35, y: 0.85, z: 0.89 },
        { type: "H", x: -1.35, y: 0.85, z: -0.89 },
        { type: "H", x: 0.45, y: -0.83, z: 0.89 },
        { type: "H", x: 0.45, y: -0.83, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 }, { from: 0, to: 4, order: 1 }, { from: 0, to: 5, order: 1 },
    { from: 1, to: 6, order: 1 }, { from: 1, to: 7, order: 1 }
      ]
    }
  },
  {
    id: "LACTIC_ACID",
    formula: "C3H6O3",
    name: "乳酸 (Lactic Acid)",
    geometry: "キラル中心を持つ不斉炭素骨格",
    signature: "C(C-1,H-1,H-1,H-1)|C(C-1,C-1,H-1,O-1)|C(C-1,O-1,O-2)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(O-1)|H(O-1)|O(C-1,H-1)|O(C-1,H-1)|O(C-2)",
    desc: "ヨーグルトの酸味成分であり、激しい運動時に人間の筋肉内でも生成されるエネルギー代謝の産物だ。中央の炭素は4つの異なるパーツ（-H, -OH, -CH3, -COOH）と結ばれた「不斉炭素原子」であり、右手と左手のような光学異性体を持つ。",
    model3D: {
      atoms: [
        { type: "C", x: -0.06, y: -0.22, z: 0.28 },
        { type: "C", x: -1.41, y: 0.44, z: -0.05 },
        { type: "C", x: 1.15, y: 0.58, z: -0.19 },
        { type: "O", x: 0.05, y: -1.44, z: -0.46 },
        { type: "O", x: 2.30, y: 0.21, z: 0.21 },
        { type: "O", x: 0.98, y: 1.54, z: -0.89 },
        { type: "H", x: -0.05, y: -0.45, z: 1.35 },
        { type: "H", x: -1.42, y: 1.39, z: 0.48 },
        { type: "H", x: -1.53, y: 0.65, z: -1.11 },
        { type: "H", x: -2.25, y: -0.19, z: 0.23 },
        { type: "H", x: 0.93, y: -1.78, z: -0.43 },
        { type: "H", x: 3.01, y: 0.77, z: -0.08 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }, { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 }, { from: 2, to: 4, order: 1 }, { from: 2, to: 5, order: 2 },
        { from: 0, to: 6, order: 1 }, { from: 1, to: 7, order: 1 }, { from: 1, to: 8, order: 1 },
        { from: 1, to: 9, order: 1 }, { from: 3, to: 10, order: 1 }, { from: 4, to: 11, order: 1 }
      ]
    }
  },
{
    id: "VANILLIN",
    formula: "C8H8O3",
    name: "バニリン (Vanillin)",
    geometry: "三置換ベンゼン環平面構造",
    signature: "C(C-1,C-1,C-2)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,O-1)|C(C-1,C-2,O-1)|C(C-1,H-1,O-2)|C(H-1,H-1,H-1,O-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(O-1)|O(C-1,C-1)|O(C-1,H-1)|O(C-2)",
    desc: "バニラビーンズの甘い香りの正体だ。強固なベンゼン環（フェニル基）をベースに、アルデヒド基（-CHO）、ヒドロキシ基（-OH）、メトキシ基（-OCH3）という3種類の異なる官能基が絶妙なバランスで配置されている。",
    model3D: {
      atoms: [
        { type: "C", x: 0.05, y: -0.32, z: 0.00 },
        { type: "C", x: -0.73, y: -1.48, z: 0.00 },
        { type: "C", x: -2.12, y: -1.33, z: 0.00 },
        { type: "C", x: -2.71, y: -0.05, z: 0.00 },
        { type: "C", x: -1.94, y: 1.11, z: 0.00 },
        { type: "C", x: -0.56, y: 0.98, z: 0.00 },
        { type: "C", x: 1.54, y: -0.52, z: 0.00 },
        { type: "O", x: 0.17, y: 2.15, z: 0.00 },
        { type: "O", x: -4.06, y: 0.07, z: 0.00 },
        { type: "O", x: 2.21, y: -1.53, z: 0.00 },
        { type: "C", x: 1.59, y: 2.10, z: 0.00 },
        { type: "H", x: -0.28, y: -2.46, z: 0.00 },
        { type: "H", x: -2.74, y: -2.21, z: 0.00 },
        { type: "H", x: -2.39, y: 2.09, z: 0.00 },
        { type: "H", x: 1.99, y: 0.49, z: 0.00 },
        { type: "H", x: -4.37, y: 0.98, z: 0.00 },
        { type: "H", x: 1.96, y: 1.58, z: -0.89 },
        { type: "H", x: 1.96, y: 1.58, z: 0.89 },
        { type: "H", x: 1.95, y: 3.12, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 }, { from: 1, to: 2, order: 1 }, { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 }, { from: 4, to: 5, order: 2 }, { from: 5, to: 0, order: 1 },
        { from: 0, to: 6, order: 1 }, { from: 5, to: 7, order: 1 }, { from: 3, to: 8, order: 1 },
        { from: 6, to: 9, order: 2 }, { from: 7, to: 10, order: 1 },
        { from: 1, to: 11, order: 1 }, { from: 2, to: 12, order: 1 }, { from: 4, to: 13, order: 1 },
        { from: 6, to: 14, order: 1 }, { from: 8, to: 15, order: 1 },
        { from: 10, to: 16, order: 1 }, { from: 10, to: 17, order: 1 }, { from: 10, to: 18, order: 1 }
      ]
    }
  },
  {
    id: "SALICYLIC_ACID",
    formula: "C7H6O3",
    name: "サリチル酸 (Salicylic Acid)",
    geometry: "分子内水素結合を形成する芳香族化合物",
    signature: "C(C-1,C-1,C-2)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,O-1)|C(C-1,O-1,O-2)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(O-1)|H(O-1)|O(C-1,H-1)|O(C-1,H-1)|O(C-2)",
    desc: "ヤナギの樹皮から発見され、古代から鎮痛解熱薬として使われてきた分子だ。隣り合う-OH基と-COOH基の間で強い「分子内水素結合」を形成しており、これが特有の酸性の強さと薬理作用を生み出している。",
    model3D: {
      atoms: [
        { type: "C", x: 0.17, y: 0.44, z: 0.00 },
        { type: "C", x: 0.81, y: -0.79, z: 0.00 },
        { type: "C", x: 0.07, y: -1.97, z: 0.00 },
        { type: "C", x: -1.32, y: -1.91, z: 0.00 },
        { type: "C", x: -1.97, y: -0.69, z: 0.00 },
        { type: "C", x: -1.22, y: 0.48, z: 0.00 },
        { type: "C", x: 0.98, y: 1.70, z: 0.00 },
        { type: "O", x: 2.15, y: -0.91, z: 0.00 },
        { type: "O", x: 2.19, y: 1.63, z: 0.00 },
        { type: "O", x: 0.36, y: 2.89, z: 0.00 },
        { type: "H", x: 0.59, y: -2.92, z: 0.00 },
        { type: "H", x: -1.89, y: -2.83, z: 0.00 },
        { type: "H", x: -3.05, y: -0.66, z: 0.00 },
        { type: "H", x: -1.72, y: 1.44, z: 0.00 },
        { type: "H", x: 2.60, y: -0.06, z: 0.00 },
        { type: "H", x: 0.99, y: 3.61, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 }, { from: 1, to: 2, order: 1 }, { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 }, { from: 4, to: 5, order: 2 }, { from: 5, to: 0, order: 1 },
        { from: 0, to: 6, order: 1 }, { from: 1, to: 7, order: 1 },
        { from: 6, to: 8, order: 2 }, { from: 6, to: 9, order: 1 },
        { from: 2, to: 10, order: 1 }, { from: 3, to: 11, order: 1 },
        { from: 4, to: 12, order: 1 }, { from: 5, to: 13, order: 1 },
        { from: 7, to: 14, order: 1 }, { from: 9, to: 15, order: 1 }
      ]
    }
  },
  {
    id: "MENTHOL",
    formula: "C10H20O",
    name: "メントール (Menthol)",
    geometry: "いす型シクロヘキサン誘導体",
    signature: "C(C-1,C-1,C-1,H-1)|C(C-1,C-1,C-1,H-1)|C(C-1,C-1,C-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,O-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(O-1)|O(C-1,H-1)",
    desc: "ハッカやミントの爽快感をもたらす成分だ。シクロヘキサン（六角形の単結合リング）を基本骨格とし、そこにメチル基、イソプロピル基、ヒドロキシ基が立体的に配置された、パズルとして非常に組みがいのある中規模分子である。",
    model3D: {
      atoms: [
        { type: "C", x: 0.12, y: -0.66, z: 0.19 },
        { type: "C", x: 1.10, y: 0.44, z: -0.23 },
        { type: "C", x: 0.45, y: 1.83, z: -0.06 },
        { type: "C", x: -0.89, y: 1.81, z: -0.80 },
        { type: "C", x: -1.86, y: 0.71, z: -0.38 },
        { type: "C", x: -1.22, y: -0.68, z: -0.56 },
        { type: "C", x: 0.77, y: -2.01, z: -0.16 },
        { type: "C", x: -2.85, y: 0.78, z: 0.78 },
        { type: "C", x: -2.31, y: 0.81, z: 2.21 },
        { type: "C", x: -3.95, y: 1.81, z: 0.56 },
        { type: "O", x: 1.40, y: 0.28, z: -1.63 },
        { type: "H", x: 0.00, y: -0.55, z: 1.28 },
        { type: "H", x: 2.05, y: 0.38, z: 0.31 },
        { type: "H", x: 1.15, y: 2.62, z: -0.37 },
        { type: "H", x: 0.28, y: 2.02, z: 1.01 },
        { type: "H", x: -0.72, y: 1.68, z: -1.88 },
        { type: "H", x: -1.33, y: 2.80, z: -0.65 },
        { type: "H", x: -1.05, y: -0.87, z: -1.63 },
        { type: "H", x: -1.93, y: -1.45, z: -0.25 },
        { type: "H", x: 1.76, y: -2.06, z: 0.29 },
        { type: "H", x: 0.16, y: -2.81, z: 0.26 },
        { type: "H", x: 0.88, y: -2.17, z: -1.24 },
        { type: "H", x: -3.28, y: -0.21, z: 0.68 },
        { type: "H", x: -3.05, y: 0.01, z: 2.21 },
        { type: "H", x: -2.78, y: 1.77, z: 2.30 },
        { type: "H", x: -1.45, y: 0.67, z: 2.74 },
        { type: "H", x: -4.75, y: 1.78, z: 1.29 },
        { type: "H", x: -3.56, y: 2.82, z: 0.66 },
        { type: "H", x: -4.39, y: 1.66, z: -0.43 },
        { type: "H", x: 2.22, y: 0.77, z: -1.78 },
        { type: "H", x: -2.41, y: 0.83, z: -1.31 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }, { from: 1, to: 2, order: 1 }, { from: 2, to: 3, order: 1 },
        { from: 3, to: 4, order: 1 }, { from: 4, to: 5, order: 1 }, { from: 5, to: 0, order: 1 },
        { from: 0, to: 6, order: 1 }, { from: 4, to: 7, order: 1 }, { from: 7, to: 8, order: 1 },
        { from: 7, to: 9, order: 1 }, { from: 1, to: 10, order: 1 },
        { from: 0, to: 11, order: 1 }, { from: 1, to: 12, order: 1 }, { from: 2, to: 13, order: 1 },
        { from: 2, to: 14, order: 1 }, { from: 3, to: 15, order: 1 }, { from: 3, to: 16, order: 1 },
        { from: 5, to: 17, order: 1 }, { from: 5, to: 18, order: 1 }, { from: 6, to: 19, order: 1 },
        { from: 6, to: 20, order: 1 }, { from: 6, to: 21, order: 1 }, { from: 7, to: 22, order: 1 },
        { from: 8, to: 23, order: 1 }, { from: 8, to: 24, order: 1 }, { from: 8, to: 25, order: 1 },
        { from: 9, to: 26, order: 1 }, { from: 9, to: 27, order: 1 }, { from: 9, to: 28, order: 1 },
        { from: 10, to: 29, order: 1 }, { from: 4, to: 30, order: 1 }
      ]
    }
  },

{
    id: "C4H7NO4",
    formula: "C4H7NO4",
    name: "アスパラギン酸 (Aspartic Acid)",
    geometry: "主鎖アミノ酸骨格 + カルボキシメチル側鎖",
   signature: "C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,N-1)|C(C-1,O-1,O-2)|C(C-1,O-1,O-2)|H(C-1)|H(C-1)|H(C-1)|H(N-1)|H(N-1)|H(O-1)|H(O-1)|N(C-1,H-1,H-1)|O(C-1,H-1)|O(C-1,H-1)|O(C-2)|O(C-2)",
    desc: "側鎖にカルボキシ基(-COOH)を持つ酸性アミノ酸だ。生体内の窒素代謝やクエン酸回路とも深く関わり、タンパク質中でも電荷や水素結合のネットワークを作る。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.00, z: 0.00 },
        { type: "C", x: -1.25, y: 0.85, z: 0.00 },
        { type: "C", x: 1.25, y: 0.85, z: 0.00 },
        { type: "N", x: 0.00, y: -1.40, z: 0.00 },
        { type: "H", x: 0.00, y: 0.45, z: 1.00 },
        { type: "C", x: -2.50, y: 0.00, z: 0.00 },
        { type: "H", x: -1.25, y: 1.50, z: 0.88 },
        { type: "H", x: -1.25, y: 1.50, z: -0.88 },
        { type: "O", x: -3.60, y: 0.65, z: 0.00 },
        { type: "O", x: -2.50, y: -1.30, z: 0.00 },
        { type: "H", x: -4.35, y: 0.12, z: 0.00 },
        { type: "O", x: 2.35, y: 0.25, z: 0.00 },
        { type: "O", x: 1.25, y: 2.15, z: 0.00 },
        { type: "H", x: 1.25, y: 2.65, z: 0.82 },
        { type: "H", x: 0.85, y: -1.85, z: 0.40 },
        { type: "H", x: -0.85, y: -1.85, z: -0.40 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 1, to: 7, order: 1 },
        { from: 5, to: 8, order: 1 },
        { from: 5, to: 9, order: 2 },
        { from: 8, to: 10, order: 1 },
        { from: 2, to: 11, order: 2 },
        { from: 2, to: 12, order: 1 },
        { from: 12, to: 13, order: 1 },
        { from: 3, to: 14, order: 1 },
        { from: 3, to: 15, order: 1 }
      ]
    }
  },

{
    id: "C5H9NO4",
    formula: "C5H9NO4",
    name: "グルタミン酸 (Glutamic Acid)",
    geometry: "主鎖アミノ酸骨格 + カルボキシエチル側鎖",
    signature: "C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,N-1)|C(C-1,O-1,O-2)|C(C-1,O-1,O-2)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(N-1)|H(N-1)|H(O-1)|H(O-1)|N(C-1,H-1,H-1)|O(C-1,H-1)|O(C-1,H-1)|O(C-2)|O(C-2)",
    desc: "側鎖にカルボキシ基(-COOH)を持つ酸性アミノ酸だ。うまみ成分として知られ、脳内の主要な興奮性神経伝達物質や代謝の要としても働く。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.00, z: 0.00 },
        { type: "C", x: 1.25, y: 0.85, z: 0.00 },
        { type: "C", x: -1.25, y: 0.85, z: 0.00 },
        { type: "N", x: 0.00, y: -1.40, z: 0.00 },
        { type: "H", x: 0.00, y: 0.45, z: 1.00 },
        { type: "O", x: 2.35, y: 0.25, z: 0.00 },
        { type: "O", x: 1.25, y: 2.15, z: 0.00 },
        { type: "C", x: -2.50, y: 0.00, z: 0.00 },
        { type: "H", x: -1.25, y: 1.50, z: 0.88 },
        { type: "H", x: -1.25, y: 1.50, z: -0.88 },
        { type: "H", x: 0.85, y: -1.85, z: 0.40 },
        { type: "H", x: -0.85, y: -1.85, z: -0.40 },
        { type: "H", x: 1.25, y: 2.65, z: 0.82 },
        { type: "C", x: -3.75, y: 0.85, z: 0.00 },
        { type: "H", x: -2.50, y: -0.65, z: 0.88 },
        { type: "H", x: -2.50, y: -0.65, z: -0.88 },
        { type: "O", x: -4.85, y: 0.25, z: 0.00 },
        { type: "O", x: -3.75, y: 2.15, z: 0.00 },
        { type: "H", x: -3.75, y: 2.65, z: 0.82 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 5, order: 2 },
        { from: 1, to: 6, order: 1 },
        { from: 2, to: 7, order: 1 },
        { from: 2, to: 8, order: 1 },
        { from: 2, to: 9, order: 1 },
        { from: 3, to: 10, order: 1 },
        { from: 3, to: 11, order: 1 },
        { from: 6, to: 12, order: 1 },
        { from: 7, to: 13, order: 1 },
        { from: 7, to: 14, order: 1 },
        { from: 7, to: 15, order: 1 },
        { from: 13, to: 16, order: 2 },
        { from: 13, to: 17, order: 1 },
        { from: 17, to: 18, order: 1 }
      ]
    }
  },

{
    id: "C6H14N2O2",
    formula: "C6H14N2O2",
    name: "リシン (Lysine)",
    geometry: "主鎖アミノ酸骨格 + 4-アミノブチル側鎖",
   signature: "C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,N-1)|C(C-1,H-1,H-1,N-1)|C(C-1,O-1,O-2)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(N-1)|H(N-1)|H(N-1)|H(N-1)|H(O-1)|N(C-1,H-1,H-1)|N(C-1,H-1,H-1)|O(C-1,H-1)|O(C-2)",
    desc: "側鎖末端にアミノ基(-NH2)を持つ塩基性アミノ酸だ。正電荷を帯びやすく、タンパク質中で酸性残基やDNAなどとの相互作用にも関わる。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.00, z: 0.00 },
        { type: "C", x: 1.25, y: 0.85, z: 0.00 },
        { type: "C", x: -1.25, y: 0.85, z: 0.00 },
        { type: "N", x: 0.00, y: -1.40, z: 0.00 },
        { type: "H", x: 0.00, y: 0.45, z: 1.00 },
        { type: "O", x: 2.35, y: 0.25, z: 0.00 },
        { type: "O", x: 1.25, y: 2.15, z: 0.00 },
        { type: "C", x: -2.50, y: 0.00, z: 0.00 },
        { type: "H", x: -1.25, y: 1.50, z: 0.88 },
        { type: "H", x: -1.25, y: 1.50, z: -0.88 },
        { type: "H", x: 0.85, y: -1.85, z: 0.40 },
        { type: "H", x: -0.85, y: -1.85, z: -0.40 },
        { type: "H", x: 1.25, y: 2.65, z: 0.82 },
        { type: "C", x: -3.75, y: 0.85, z: 0.00 },
        { type: "H", x: -2.50, y: -0.65, z: 0.88 },
        { type: "H", x: -2.50, y: -0.65, z: -0.88 },
        { type: "C", x: -5.00, y: 0.00, z: 0.00 },
        { type: "H", x: -3.75, y: 1.50, z: 0.88 },
        { type: "H", x: -3.75, y: 1.50, z: -0.88 },
        { type: "N", x: -6.25, y: 0.85, z: 0.00 },
        { type: "H", x: -5.00, y: -0.65, z: 0.88 },
        { type: "H", x: -5.00, y: -0.65, z: -0.88 },
        { type: "H", x: -7.05, y: 0.35, z: 0.40 },
        { type: "H", x: -6.25, y: 1.75, z: -0.40 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 5, order: 2 },
        { from: 1, to: 6, order: 1 },
        { from: 2, to: 7, order: 1 },
        { from: 2, to: 8, order: 1 },
        { from: 2, to: 9, order: 1 },
        { from: 3, to: 10, order: 1 },
        { from: 3, to: 11, order: 1 },
        { from: 6, to: 12, order: 1 },
        { from: 7, to: 13, order: 1 },
        { from: 7, to: 14, order: 1 },
        { from: 7, to: 15, order: 1 },
        { from: 13, to: 16, order: 1 },
        { from: 13, to: 17, order: 1 },
        { from: 13, to: 18, order: 1 },
        { from: 16, to: 19, order: 1 },
        { from: 16, to: 20, order: 1 },
        { from: 16, to: 21, order: 1 },
        { from: 19, to: 22, order: 1 },
        { from: 19, to: 23, order: 1 }
      ]
    }
  },

{
    id: "C3H4O3",
    formula: "C3H4O3",
    name: "ピルビン酸 (Pyruvic Acid)",
    geometry: "α-ケト酸骨格（メチル基 + カルボニル基 + カルボキシ基）",
    signature: "C(C-1,C-1,O-2)|C(C-1,H-1,H-1,H-1)|C(C-1,O-1,O-2)|H(C-1)|H(C-1)|H(C-1)|H(O-1)|O(C-1,H-1)|O(C-2)|O(C-2)",
    desc: "解糖系とクエン酸回路をつなぐ代謝の要となるα-ケト酸だ。エネルギー代謝の中継点として働き、アミノ酸や乳酸などの生合成にも関わる。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.00, z: 0.00 },
        { type: "C", x: -1.30, y: 0.70, z: 0.00 },
        { type: "C", x: 1.30, y: 0.70, z: 0.00 },
        { type: "O", x: 0.00, y: -1.30, z: 0.00 },
        { type: "O", x: 2.38, y: 0.10, z: 0.00 },
        { type: "O", x: 1.30, y: 2.02, z: 0.00 },
        { type: "H", x: -1.30, y: 1.78, z: 0.00 },
        { type: "H", x: -1.85, y: 0.35, z: 0.88 },
        { type: "H", x: -1.85, y: 0.35, z: -0.88 },
        { type: "H", x: 2.18, y: 2.42, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 2 },
        { from: 1, to: 6, order: 1 },
        { from: 1, to: 7, order: 1 },
        { from: 1, to: 8, order: 1 },
        { from: 2, to: 4, order: 2 },
        { from: 2, to: 5, order: 1 },
        { from: 5, to: 9, order: 1 }
      ]
    }
  },

{
    id: "C3H7NO2",
    formula: "C3H7NO2",
    name: "アラニン (Alanine)",
    geometry: "主鎖アミノ酸骨格 + メチル側鎖",
    signature: "C(C-1,C-1,H-1,N-1)|C(C-1,H-1,H-1,H-1)|C(C-1,O-1,O-2)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(N-1)|H(N-1)|H(O-1)|N(C-1,H-1,H-1)|O(C-1,H-1)|O(C-2)",
    desc: "メチル基(-CH3)を側鎖に持つシンプルな中性アミノ酸だ。タンパク質合成だけでなく、ピルビン酸と行き来しながら糖や窒素の代謝にも関わる。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.00, z: 0.00 },
        { type: "C", x: 1.25, y: 0.85, z: 0.00 },
        { type: "C", x: -1.25, y: 0.85, z: 0.00 },
        { type: "N", x: 0.00, y: -1.40, z: 0.00 },
        { type: "H", x: 0.00, y: 0.45, z: 1.00 },
        { type: "O", x: 2.35, y: 0.25, z: 0.00 },
        { type: "O", x: 1.25, y: 2.15, z: 0.00 },
        { type: "H", x: -2.15, y: 0.25, z: 0.00 },
        { type: "H", x: -1.25, y: 1.50, z: 0.88 },
        { type: "H", x: -1.25, y: 1.50, z: -0.88 },
        { type: "H", x: 0.85, y: -1.85, z: 0.40 },
        { type: "H", x: -0.85, y: -1.85, z: -0.40 },
        { type: "H", x: 1.25, y: 2.65, z: 0.82 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 5, order: 2 },
        { from: 1, to: 6, order: 1 },
        { from: 2, to: 7, order: 1 },
        { from: 2, to: 8, order: 1 },
        { from: 2, to: 9, order: 1 },
        { from: 3, to: 10, order: 1 },
        { from: 3, to: 11, order: 1 },
        { from: 6, to: 12, order: 1 }
      ]
    }
  },

{
    id: "C3H6O3",
    formula: "C3H6O3",
    name: "乳酸 (Lactic Acid)",
    geometry: "α-ヒドロキシ酸骨格（メチル基 + ヒドロキシ基 + カルボキシ基）",
    signature: "C(C-1,C-1,H-1,O-1)|C(C-1,H-1,H-1,H-1)|C(C-1,O-1,O-2)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(O-1)|H(O-1)|O(C-1,H-1)|O(C-1,H-1)|O(C-2)",
    desc: "ピルビン酸とも関わるα-ヒドロキシ酸だ。嫌気的代謝や発酵などの文脈で知られ、生体内でのエネルギー代謝や酸塩基バランスにも関わる。",
    model3D: {
      atoms: [
        { type: "C", x: -1.30, y: 0.70, z: 0.00 },
        { type: "C", x: 0.00, y: 0.00, z: 0.00 },
        { type: "C", x: 1.30, y: 0.70, z: 0.00 },
        { type: "O", x: 0.00, y: -1.30, z: 0.00 },
        { type: "O", x: 2.38, y: 0.10, z: 0.00 },
        { type: "O", x: 1.30, y: 2.02, z: 0.00 },
        { type: "H", x: -1.30, y: 1.78, z: 0.00 },
        { type: "H", x: -1.85, y: 0.35, z: 0.88 },
        { type: "H", x: -1.85, y: 0.35, z: -0.88 },
        { type: "H", x: 0.00, y: 0.45, z: 1.00 },
        { type: "H", x: -0.85, y: -1.75, z: 0.00 },
        { type: "H", x: 2.18, y: 2.42, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 2, to: 4, order: 2 },
        { from: 2, to: 5, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 0, to: 7, order: 1 },
        { from: 0, to: 8, order: 1 },
        { from: 1, to: 9, order: 1 },
        { from: 3, to: 10, order: 1 },
        { from: 5, to: 11, order: 1 }
      ]
    }
  },

{
    id: "C5H10N2O3",
    formula: "C5H10N2O3",
    name: "グルタミン (Glutamine)",
    geometry: "主鎖アミノ酸骨格 + カルバモイルエチル側鎖",
    signature: "C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,N-1)|C(C-1,N-1,O-2)|C(C-1,O-1,O-2)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(N-1)|H(N-1)|H(N-1)|H(N-1)|H(O-1)|N(C-1,H-1,H-1)|N(C-1,H-1,H-1)|O(C-1,H-1)|O(C-2)|O(C-2)",
    desc: "側鎖にアミド基(-CONH2)を持つ中性アミノ酸だ。グルタミン酸と深く結びつき、生体内の窒素輸送や代謝ネットワークで重要な役割を担う。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.00, z: 0.00 },
        { type: "C", x: 1.25, y: 0.85, z: 0.00 },
        { type: "C", x: -1.25, y: 0.85, z: 0.00 },
        { type: "N", x: 0.00, y: -1.40, z: 0.00 },
        { type: "H", x: 0.00, y: 0.45, z: 1.00 },
        { type: "O", x: 2.35, y: 0.25, z: 0.00 },
        { type: "O", x: 1.25, y: 2.15, z: 0.00 },
        { type: "C", x: -2.50, y: 0.00, z: 0.00 },
        { type: "H", x: -1.25, y: 1.50, z: 0.88 },
        { type: "H", x: -1.25, y: 1.50, z: -0.88 },
        { type: "H", x: 0.85, y: -1.85, z: 0.40 },
        { type: "H", x: -0.85, y: -1.85, z: -0.40 },
        { type: "H", x: 1.25, y: 2.65, z: 0.82 },
        { type: "C", x: -3.75, y: 0.85, z: 0.00 },
        { type: "H", x: -2.50, y: -0.65, z: 0.88 },
        { type: "H", x: -2.50, y: -0.65, z: -0.88 },
        { type: "O", x: -4.85, y: 0.25, z: 0.00 },
        { type: "N", x: -3.75, y: 2.15, z: 0.00 },
        { type: "H", x: -4.60, y: 2.60, z: 0.40 },
        { type: "H", x: -2.90, y: 2.60, z: -0.40 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 5, order: 2 },
        { from: 1, to: 6, order: 1 },
        { from: 2, to: 7, order: 1 },
        { from: 2, to: 8, order: 1 },
        { from: 2, to: 9, order: 1 },
        { from: 3, to: 10, order: 1 },
        { from: 3, to: 11, order: 1 },
        { from: 6, to: 12, order: 1 },
        { from: 7, to: 13, order: 1 },
        { from: 7, to: 14, order: 1 },
        { from: 7, to: 15, order: 1 },
        { from: 13, to: 16, order: 2 },
        { from: 13, to: 17, order: 1 },
        { from: 17, to: 18, order: 1 },
        { from: 17, to: 19, order: 1 }
      ]
    }
  },

{
    id: "C3H7NO2S",
    formula: "C3H7NO2S",
    name: "システイン (Cysteine)",
    geometry: "主鎖アミノ酸骨格 + メルカプトメチル側鎖",
    signature: "C(C-1,C-1,H-1,N-1)|C(C-1,H-1,H-1,S-1)|C(C-1,O-1,O-2)|H(C-1)|H(C-1)|H(C-1)|H(N-1)|H(N-1)|H(O-1)|H(S-1)|N(C-1,H-1,H-1)|O(C-1,H-1)|O(C-2)|S(C-1,H-1)",
    desc: "側鎖にチオール基(-SH)を持つ含硫アミノ酸だ。酸化還元や金属配位に関わり、タンパク質中でジスルフィド結合(-S-S-)を作る要にもなる。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.00, z: 0.00 },
        { type: "C", x: 1.25, y: 0.85, z: 0.00 },
        { type: "C", x: -1.25, y: 0.85, z: 0.00 },
        { type: "N", x: 0.00, y: -1.40, z: 0.00 },
        { type: "H", x: 0.00, y: 0.45, z: 1.00 },
        { type: "O", x: 2.35, y: 0.25, z: 0.00 },
        { type: "O", x: 1.25, y: 2.15, z: 0.00 },
        { type: "S", x: -2.65, y: 0.00, z: 0.00 },
        { type: "H", x: -1.25, y: 1.50, z: 0.88 },
        { type: "H", x: -1.25, y: 1.50, z: -0.88 },
        { type: "H", x: 0.85, y: -1.85, z: 0.40 },
        { type: "H", x: -0.85, y: -1.85, z: -0.40 },
        { type: "H", x: 1.25, y: 2.65, z: 0.82 },
        { type: "H", x: -3.55, y: 0.85, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 5, order: 2 },
        { from: 1, to: 6, order: 1 },
        { from: 2, to: 7, order: 1 },
        { from: 2, to: 8, order: 1 },
        { from: 2, to: 9, order: 1 },
        { from: 3, to: 10, order: 1 },
        { from: 3, to: 11, order: 1 },
        { from: 6, to: 12, order: 1 },
        { from: 7, to: 13, order: 1 }
      ]
    }
  },

{
    id: "C4H8N2O3",
    formula: "C4H8N2O3",
    name: "アスパラギン (Asparagine)",
    geometry: "主鎖アミノ酸骨格 + カルバモイルメチル側鎖",
   signature: "C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,N-1)|C(C-1,N-1,O-2)|C(C-1,O-1,O-2)|H(C-1)|H(C-1)|H(C-1)|H(N-1)|H(N-1)|H(N-1)|H(N-1)|H(O-1)|N(C-1,H-1,H-1)|N(C-1,H-1,H-1)|O(C-1,H-1)|O(C-2)|O(C-2)",
    desc: "側鎖にアミド基(-CONH2)を持つ中性アミノ酸だ。アスパラギン酸と深く関わり、タンパク質中の糖鎖結合サイトや窒素代謝にも顔を出す。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.00, z: 0.00 },
        { type: "C", x: 1.25, y: 0.85, z: 0.00 },
        { type: "C", x: -1.25, y: 0.85, z: 0.00 },
        { type: "N", x: 0.00, y: -1.40, z: 0.00 },
        { type: "H", x: 0.00, y: 0.45, z: 1.00 },
        { type: "O", x: 2.35, y: 0.25, z: 0.00 },
        { type: "O", x: 1.25, y: 2.15, z: 0.00 },
        { type: "C", x: -2.50, y: 0.00, z: 0.00 },
        { type: "H", x: -1.25, y: 1.50, z: 0.88 },
        { type: "H", x: -1.25, y: 1.50, z: -0.88 },
        { type: "H", x: 0.85, y: -1.85, z: 0.40 },
        { type: "H", x: -0.85, y: -1.85, z: -0.40 },
        { type: "H", x: 1.25, y: 2.65, z: 0.82 },
        { type: "O", x: -3.60, y: -0.60, z: 0.00 },
        { type: "N", x: -2.50, y: 1.30, z: 0.00 },
        { type: "H", x: -3.35, y: 1.75, z: 0.40 },
        { type: "H", x: -1.65, y: 1.75, z: -0.40 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 5, order: 2 },
        { from: 1, to: 6, order: 1 },
        { from: 2, to: 7, order: 1 },
        { from: 2, to: 8, order: 1 },
        { from: 2, to: 9, order: 1 },
        { from: 3, to: 10, order: 1 },
        { from: 3, to: 11, order: 1 },
        { from: 6, to: 12, order: 1 },
        { from: 7, to: 13, order: 2 },
        { from: 7, to: 14, order: 1 },
        { from: 14, to: 15, order: 1 },
        { from: 14, to: 16, order: 1 }
      ]
    }
  },

{
    id: "C3H7NO3",
    formula: "C3H7NO3",
    name: "セリン (Serine)",
    geometry: "主鎖アミノ酸骨格 + ヒドロキシメチル側鎖",
    signature: "C(C-1,C-1,H-1,N-1)|C(C-1,H-1,H-1,O-1)|C(C-1,O-1,O-2)|H(C-1)|H(C-1)|H(C-1)|H(N-1)|H(N-1)|H(O-1)|H(O-1)|N(C-1,H-1,H-1)|O(C-1,H-1)|O(C-1,H-1)|O(C-2)",
    desc: "側鎖にヒドロキシ基(-OH)を持つ中性アミノ酸だ。タンパク質中のリン酸化サイトや一炭素代謝、生体膜成分の合成など幅広い役割を担う。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.00, z: 0.00 },
        { type: "C", x: 1.25, y: 0.85, z: 0.00 },
        { type: "C", x: -1.25, y: 0.85, z: 0.00 },
        { type: "N", x: 0.00, y: -1.40, z: 0.00 },
        { type: "H", x: 0.00, y: 0.45, z: 1.00 },
        { type: "O", x: 2.35, y: 0.25, z: 0.00 },
        { type: "O", x: 1.25, y: 2.15, z: 0.00 },
        { type: "O", x: -2.40, y: 0.15, z: 0.00 },
        { type: "H", x: -1.25, y: 1.50, z: 0.88 },
        { type: "H", x: -1.25, y: 1.50, z: -0.88 },
        { type: "H", x: 0.85, y: -1.85, z: 0.40 },
        { type: "H", x: -0.85, y: -1.85, z: -0.40 },
        { type: "H", x: 1.25, y: 2.65, z: 0.82 },
        { type: "H", x: -3.15, y: 0.72, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 5, order: 2 },
        { from: 1, to: 6, order: 1 },
        { from: 2, to: 7, order: 1 },
        { from: 2, to: 8, order: 1 },
        { from: 2, to: 9, order: 1 },
        { from: 3, to: 10, order: 1 },
        { from: 3, to: 11, order: 1 },
        { from: 6, to: 12, order: 1 },
        { from: 7, to: 13, order: 1 }
      ]
    }
  },

{
    id: "C4H9NO3",
    formula: "C4H9NO3",
    name: "トレオニン (Threonine)",
    geometry: "主鎖アミノ酸骨格 + 1-ヒドロキシエチル側鎖",
    signature: "C(C-1,C-1,H-1,N-1)|C(C-1,C-1,H-1,O-1)|C(C-1,H-1,H-1,H-1)|C(C-1,O-1,O-2)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(N-1)|H(N-1)|H(O-1)|H(O-1)|N(C-1,H-1,H-1)|O(C-1,H-1)|O(C-1,H-1)|O(C-2)",
    desc: "側鎖にヒドロキシ基(-OH)とメチル基を持つ必須アミノ酸だ。セリンと並ぶ代表的なリン酸化サイトであり、タンパク質の立体構造や免疫関連タンパク質の機能にも関わる。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.00, z: 0.00 },
        { type: "N", x: 0.00, y: -1.42, z: 0.00 },
        { type: "C", x: 1.32, y: 0.72, z: 0.00 },
        { type: "C", x: -1.32, y: 0.72, z: 0.00 },
        { type: "H", x: 0.00, y: 0.42, z: 1.01 },
        { type: "H", x: 0.88, y: -1.90, z: 0.00 },
        { type: "H", x: -0.84, y: -1.94, z: 0.00 },
        { type: "O", x: 2.38, y: 0.12, z: 0.00 },
        { type: "O", x: 1.24, y: 2.06, z: 0.00 },
        { type: "O", x: -1.32, y: 2.12, z: 0.00 },
        { type: "C", x: -2.56, y: 0.12, z: 0.00 },
        { type: "H", x: -1.32, y: 0.42, z: -1.04 },
        { type: "H", x: 2.08, y: 2.51, z: 0.00 },
        { type: "H", x: -2.22, y: 2.51, z: 0.00 },
        { type: "H", x: -3.45, y: 0.74, z: 0.00 },
        { type: "H", x: -2.58, y: -0.51, z: 0.89 },
        { type: "H", x: -2.58, y: -0.51, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 2, to: 7, order: 2 },
        { from: 2, to: 8, order: 1 },
        { from: 3, to: 9, order: 1 },
        { from: 3, to: 10, order: 1 },
        { from: 3, to: 11, order: 1 },
        { from: 8, to: 12, order: 1 },
        { from: 9, to: 13, order: 1 },
        { from: 10, to: 14, order: 1 },
        { from: 10, to: 15, order: 1 },
        { from: 10, to: 16, order: 1 }
      ]
    }
  },

{
    id: "C4H9NO2",
    formula: "C4H9NO2",
    name: "GABA / γ-アミノ酪酸 (GABA)",
    geometry: "柔軟な直鎖γ-アミノ酸骨格 (アミノ基 + 酪酸鎖)",
    signature: "C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,H-1,H-1,N-1)|C(C-1,O-1,O-2)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(N-1)|H(N-1)|H(O-1)|N(C-1,H-1,H-1)|O(C-1,H-1)|O(C-2)",
    desc: "中枢神経系で働く代表的な抑制性神経伝達物質だ。グルタミン酸から作られ、神経の過剰な興奮を抑えてリラックスや睡眠調節などに関わり、食品成分としても親しまれている。",
    model3D: {
      atoms: [
        { type: "N", x: -2.45, y: 0.25, z: 0.00 },
        { type: "C", x: -1.25, y: -0.55, z: 0.00 },
        { type: "C", x: 0.00, y: 0.25, z: 0.00 },
        { type: "C", x: 1.25, y: -0.55, z: 0.00 },
        { type: "C", x: 2.50, y: 0.25, z: 0.00 },
        { type: "O", x: 2.50, y: 1.48, z: 0.00 },
        { type: "O", x: 3.60, y: -0.45, z: 0.00 },
        { type: "H", x: -3.28, y: -0.32, z: 0.00 },
        { type: "H", x: -2.45, y: 0.85, z: 0.82 },
        { type: "H", x: -1.25, y: -1.18, z: 0.89 },
        { type: "H", x: -1.25, y: -1.18, z: -0.89 },
        { type: "H", x: 0.00, y: 0.88, z: 0.89 },
        { type: "H", x: 0.00, y: 0.88, z: -0.89 },
        { type: "H", x: 1.25, y: -1.18, z: 0.89 },
        { type: "H", x: 1.25, y: -1.18, z: -0.89 },
        { type: "H", x: 4.35, y: 0.15, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 1 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 4, to: 6, order: 1 },
        { from: 0, to: 7, order: 1 },
        { from: 0, to: 8, order: 1 },
        { from: 1, to: 9, order: 1 },
        { from: 1, to: 10, order: 1 },
        { from: 2, to: 11, order: 1 },
        { from: 2, to: 12, order: 1 },
        { from: 3, to: 13, order: 1 },
        { from: 3, to: 14, order: 1 },
        { from: 6, to: 15, order: 1 }
      ]
    }
  },

{
    id: "C4H4O4",
    formula: "C4H4O4",
    name: "フマル酸 (Fumaric Acid)",
    geometry: "トランス不飽和ジカルボン酸骨格 (C=C二重結合)",
    signature: "C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,O-1,O-2)|C(C-1,O-1,O-2)|H(C-1)|H(C-1)|H(O-1)|H(O-1)|O(C-1,H-1)|O(C-1,H-1)|O(C-2)|O(C-2)",
    desc: "クエン酸回路(TCAサイクル)や尿素回路の中間体として働く不飽和ジカルボン酸だ。コハク酸の酸化で生じ、さらにリンゴ酸へと変換されるエネルギー代謝の要の一つであり、酸味料などにも利用される。",
    model3D: {
      atoms: [
        { type: "C", x: -1.85, y: 0.25, z: 0.00 },
        { type: "C", x: -0.67, y: -0.45, z: 0.00 },
        { type: "C", x: 0.67, y: 0.45, z: 0.00 },
        { type: "C", x: 1.85, y: -0.25, z: 0.00 },
        { type: "O", x: -1.85, y: 1.48, z: 0.00 },
        { type: "O", x: -2.98, y: -0.45, z: 0.00 },
        { type: "H", x: -0.67, y: -1.53, z: 0.00 },
        { type: "H", x: 0.67, y: 1.53, z: 0.00 },
        { type: "O", x: 1.85, y: -1.48, z: 0.00 },
        { type: "O", x: 2.98, y: 0.45, z: 0.00 },
        { type: "H", x: -3.72, y: 0.18, z: 0.00 },
        { type: "H", x: 3.72, y: -0.18, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 4, order: 2 },
        { from: 0, to: 5, order: 1 },
        { from: 1, to: 2, order: 2 },
        { from: 1, to: 6, order: 1 },
        { from: 2, to: 3, order: 1 },
        { from: 2, to: 7, order: 1 },
        { from: 3, to: 8, order: 2 },
        { from: 3, to: 9, order: 1 },
        { from: 5, to: 10, order: 1 },
        { from: 9, to: 11, order: 1 }
      ]
    }
  },


{
    id: "C3H8",
    formula: "C3H8",
    name: "プロパン (Propane)",
    geometry: "鎖式飽和炭化水素 (sp3ジグザグ構造)",
    signature: "C(C-1,C-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "炭素原子3個が単結合で連なった直鎖アルカンだ。常温常圧では無色の気体であり、加圧して液化しやすい性質からLPガス（プロパンガス）の主成分として広く利用される。",
    model3D: {
      atoms: [
        { type: "C", x: -1.26, y: -0.44, z: 0.00 },
        { type: "C", x: 0.00, y: 0.45, z: 0.00 },
        { type: "C", x: 1.26, y: -0.44, z: 0.00 },
        { type: "H", x: -2.15, y: 0.19, z: 0.00 },
        { type: "H", x: -1.26, y: -1.07, z: 0.89 },
        { type: "H", x: -1.26, y: -1.07, z: -0.89 },
        { type: "H", x: 0.00, y: 1.08, z: 0.89 },
        { type: "H", x: 0.00, y: 1.08, z: -0.89 },
        { type: "H", x: 2.15, y: 0.19, z: 0.00 },
        { type: "H", x: 1.26, y: -1.07, z: 0.89 },
        { type: "H", x: 1.26, y: -1.07, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 1, to: 7, order: 1 },
        { from: 2, to: 8, order: 1 },
        { from: 2, to: 9, order: 1 },
        { from: 2, to: 10, order: 1 }
      ]
    }
  },
  {
    id: "C6H14",
    formula: "C6H14",
    name: "ヘキサン (Hexane)",
    geometry: "直鎖飽和炭化水素 (オールトランス・ジグザグ構造)",
    signature: "C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "炭素原子6個が直鎖状に連なったアルカンだ。極性が極めて低い無色の揮発性液体で、油脂の抽出や有機合成における代表的な無極性溶媒として用いられる。",
    model3D: {
      atoms: [
        { type: "C", x: -3.15, y: -0.45, z: 0.00 },
        { type: "C", x: -1.89, y: 0.45, z: 0.00 },
        { type: "C", x: -0.63, y: -0.45, z: 0.00 },
        { type: "C", x: 0.63, y: 0.45, z: 0.00 },
        { type: "C", x: 1.89, y: -0.45, z: 0.00 },
        { type: "C", x: 3.15, y: 0.45, z: 0.00 },
        { type: "H", x: -4.04, y: 0.18, z: 0.00 },
        { type: "H", x: -3.15, y: -1.08, z: 0.89 },
        { type: "H", x: -3.15, y: -1.08, z: -0.89 },
        { type: "H", x: -1.89, y: 1.08, z: 0.89 },
        { type: "H", x: -1.89, y: 1.08, z: -0.89 },
        { type: "H", x: -0.63, y: -1.08, z: 0.89 },
        { type: "H", x: -0.63, y: -1.08, z: -0.89 },
        { type: "H", x: 0.63, y: 1.08, z: 0.89 },
        { type: "H", x: 0.63, y: 1.08, z: -0.89 },
        { type: "H", x: 1.89, y: -1.08, z: 0.89 },
        { type: "H", x: 1.89, y: -1.08, z: -0.89 },
        { type: "H", x: 4.04, y: -0.18, z: 0.00 },
        { type: "H", x: 3.15, y: 1.08, z: 0.89 },
        { type: "H", x: 3.15, y: 1.08, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 1 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 0, to: 7, order: 1 },
        { from: 0, to: 8, order: 1 },
        { from: 1, to: 9, order: 1 },
        { from: 1, to: 10, order: 1 },
        { from: 2, to: 11, order: 1 },
        { from: 2, to: 12, order: 1 },
        { from: 3, to: 13, order: 1 },
        { from: 3, to: 14, order: 1 },
        { from: 4, to: 15, order: 1 },
        { from: 4, to: 16, order: 1 },
        { from: 5, to: 17, order: 1 },
        { from: 5, to: 18, order: 1 },
        { from: 5, to: 19, order: 1 }
      ]
    }
  },
  {
    id: "C6H12",
    formula: "C6H12",
    name: "シクロヘキサン (Cyclohexane)",
    geometry: "六員環脂環式飽和構造 (イス型配座)",
    signature: "C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "6個の炭素原子が単結合で環状に結ばれた代表的なシクロアルカンだ。結合角ひずみとねじれひずみを完全に解消した「イス型配座」をとることで極めて安定している。",
    model3D: {
      atoms: [
        { type: "C", x: 1.45, y: 0.00, z: 0.25 },
        { type: "C", x: 0.73, y: 1.26, z: -0.25 },
        { type: "C", x: -0.73, y: 1.26, z: 0.25 },
        { type: "C", x: -1.45, y: 0.00, z: -0.25 },
        { type: "C", x: -0.73, y: -1.26, z: 0.25 },
        { type: "C", x: 0.73, y: -1.26, z: -0.25 },
        { type: "H", x: 1.45, y: 0.00, z: 1.34 },
        { type: "H", x: 0.73, y: 1.26, z: -1.34 },
        { type: "H", x: -0.73, y: 1.26, z: 1.34 },
        { type: "H", x: -1.45, y: 0.00, z: -1.34 },
        { type: "H", x: -0.73, y: -1.26, z: 1.34 },
        { type: "H", x: 0.73, y: -1.26, z: -1.34 },
        { type: "H", x: 2.48, y: 0.00, z: -0.11 },
        { type: "H", x: 1.24, y: 2.15, z: 0.11 },
        { type: "H", x: -1.24, y: 2.15, z: -0.11 },
        { type: "H", x: -2.48, y: 0.00, z: 0.11 },
        { type: "H", x: -1.24, y: -2.15, z: -0.11 },
        { type: "H", x: 1.24, y: -2.15, z: 0.11 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 1 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 1 },
        { from: 5, to: 0, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 1, to: 7, order: 1 },
        { from: 2, to: 8, order: 1 },
        { from: 3, to: 9, order: 1 },
        { from: 4, to: 10, order: 1 },
        { from: 5, to: 11, order: 1 },
        { from: 0, to: 12, order: 1 },
        { from: 1, to: 13, order: 1 },
        { from: 2, to: 14, order: 1 },
        { from: 3, to: 15, order: 1 },
        { from: 4, to: 16, order: 1 },
        { from: 5, to: 17, order: 1 }
      ]
    }
  },

{
    id: "C10H18",
    formula: "C10H18",
    name: "デカヒドロナフタレン (Decalin)",
    geometry: "縮合二環式飽和炭化水素 (トランス-イス型配座)",
    signature: "C(C-1,C-1,C-1,H-1)|C(C-1,C-1,C-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "ナフタレンに水素を完全付加して得られる二環式飽和炭化水素（通称デカリン）だ。2つのイス型シクロヘキサン環が縮合したトランス体は極めて高い構造安定性を持つ。",
    model3D: {
      atoms: [
        { type: "C", x: -2.52, y: -0.73, z: -0.25 },
        { type: "C", x: -2.52, y: 0.73, z: 0.25 },
        { type: "C", x: -1.26, y: 1.46, z: -0.25 },
        { type: "C", x: 0.00, y: 0.73, z: 0.25 },
        { type: "C", x: 0.00, y: -0.73, z: -0.25 },
        { type: "C", x: -1.26, y: -1.46, z: 0.25 },
        { type: "C", x: 1.26, y: 1.46, z: -0.25 },
        { type: "C", x: 2.52, y: 0.73, z: 0.25 },
        { type: "C", x: 2.52, y: -0.73, z: -0.25 },
        { type: "C", x: 1.26, y: -1.46, z: 0.25 },
        { type: "H", x: 0.00, y: 0.73, z: 1.34 },
        { type: "H", x: 0.00, y: -0.73, z: -1.34 },
        { type: "H", x: -2.52, y: -0.73, z: -1.34 },
        { type: "H", x: -3.41, y: -1.24, z: 0.11 },
        { type: "H", x: -2.52, y: 0.73, z: 1.34 },
        { type: "H", x: -3.41, y: 1.24, z: -0.11 },
        { type: "H", x: -1.26, y: 1.46, z: -1.34 },
        { type: "H", x: -1.26, y: 2.49, z: 0.11 },
        { type: "H", x: -1.26, y: -1.46, z: 1.34 },
        { type: "H", x: -1.26, y: -2.49, z: -0.11 },
        { type: "H", x: 1.26, y: 1.46, z: -1.34 },
        { type: "H", x: 1.26, y: 2.49, z: 0.11 },
        { type: "H", x: 2.52, y: 0.73, z: 1.34 },
        { type: "H", x: 3.41, y: 1.24, z: -0.11 },
        { type: "H", x: 2.52, y: -0.73, z: -1.34 },
        { type: "H", x: 3.41, y: -1.24, z: 0.11 },
        { type: "H", x: 1.26, y: -1.46, z: 1.34 },
        { type: "H", x: 1.26, y: -2.49, z: -0.11 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 1 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 1 },
        { from: 5, to: 0, order: 1 },
        { from: 3, to: 6, order: 1 },
        { from: 6, to: 7, order: 1 },
        { from: 7, to: 8, order: 1 },
        { from: 8, to: 9, order: 1 },
        { from: 9, to: 4, order: 1 },
        { from: 3, to: 10, order: 1 },
        { from: 4, to: 11, order: 1 },
        { from: 0, to: 12, order: 1 },
        { from: 0, to: 13, order: 1 },
        { from: 1, to: 14, order: 1 },
        { from: 1, to: 15, order: 1 },
        { from: 2, to: 16, order: 1 },
        { from: 2, to: 17, order: 1 },
        { from: 5, to: 18, order: 1 },
        { from: 5, to: 19, order: 1 },
        { from: 6, to: 20, order: 1 },
        { from: 6, to: 21, order: 1 },
        { from: 7, to: 22, order: 1 },
        { from: 7, to: 23, order: 1 },
        { from: 8, to: 24, order: 1 },
        { from: 8, to: 25, order: 1 },
        { from: 9, to: 26, order: 1 },
        { from: 9, to: 27, order: 1 }
      ]
    }
  },
  {
    id: "C7H8",
    formula: "C7H8",
    name: "トルエン (Toluene)",
    geometry: "一置換芳香族炭化水素 (ベンゼン環＋メチル基)",
    signature: "C(C-1,C-1,C-2)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,H-1,H-1,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "ベンゼン環の水素原子1個がメチル基に置換された最も代表的な芳香族炭化水素だ。工業的な有機溶媒や化学製品の原料として極めて広く利用される。",
    model3D: {
      atoms: [
        { type: "C", x: 1.40, y: 0.00, z: 0.00 },
        { type: "C", x: 0.70, y: 1.21, z: 0.00 },
        { type: "C", x: -0.70, y: 1.21, z: 0.00 },
        { type: "C", x: -1.40, y: 0.00, z: 0.00 },
        { type: "C", x: -0.70, y: -1.21, z: 0.00 },
        { type: "C", x: 0.70, y: -1.21, z: 0.00 },
        { type: "C", x: 2.91, y: 0.00, z: 0.00 },
        { type: "H", x: 1.24, y: 2.15, z: 0.00 },
        { type: "H", x: -1.24, y: 2.15, z: 0.00 },
        { type: "H", x: -2.48, y: 0.00, z: 0.00 },
        { type: "H", x: -1.24, y: -2.15, z: 0.00 },
        { type: "H", x: 1.24, y: -2.15, z: 0.00 },
        { type: "H", x: 3.27, y: 1.03, z: 0.00 },
        { type: "H", x: 3.27, y: -0.51, z: 0.89 },
        { type: "H", x: 3.27, y: -0.51, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 1, to: 7, order: 1 },
        { from: 2, to: 8, order: 1 },
        { from: 3, to: 9, order: 1 },
        { from: 4, to: 10, order: 1 },
        { from: 5, to: 11, order: 1 },
        { from: 6, to: 12, order: 1 },
        { from: 6, to: 13, order: 1 },
        { from: 6, to: 14, order: 1 }
      ]
    }
  },
  {
    id: "C8H10",
    formula: "C8H10",
    name: "p-キシレン (p-Xylene)",
    geometry: "パラ位二置換芳香族炭化水素 (高対称構造)",
    signature: "C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "ベンゼン環の対向する位置（パラ位）に2つのメチル基が結合した分子だ。高い対称性ゆえ結晶化しやすく、ペットボトルの原料となるテレフタル酸の出発物質として重要だ。",
    model3D: {
      atoms: [
        { type: "C", x: 1.40, y: 0.00, z: 0.00 },
        { type: "C", x: 0.70, y: 1.21, z: 0.00 },
        { type: "C", x: -0.70, y: 1.21, z: 0.00 },
        { type: "C", x: -1.40, y: 0.00, z: 0.00 },
        { type: "C", x: -0.70, y: -1.21, z: 0.00 },
        { type: "C", x: 0.70, y: -1.21, z: 0.00 },
        { type: "C", x: 2.91, y: 0.00, z: 0.00 },
        { type: "C", x: -2.91, y: 0.00, z: 0.00 },
        { type: "H", x: 1.24, y: 2.15, z: 0.00 },
        { type: "H", x: -1.24, y: 2.15, z: 0.00 },
        { type: "H", x: -1.24, y: -2.15, z: 0.00 },
        { type: "H", x: 1.24, y: -2.15, z: 0.00 },
        { type: "H", x: 3.27, y: 1.03, z: 0.00 },
        { type: "H", x: 3.27, y: -0.51, z: 0.89 },
        { type: "H", x: 3.27, y: -0.51, z: -0.89 },
        { type: "H", x: -3.27, y: -1.03, z: 0.00 },
        { type: "H", x: -3.27, y: 0.51, z: 0.89 },
        { type: "H", x: -3.27, y: 0.51, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 3, to: 7, order: 1 },
        { from: 1, to: 8, order: 1 },
        { from: 2, to: 9, order: 1 },
        { from: 4, to: 10, order: 1 },
        { from: 5, to: 11, order: 1 },
        { from: 6, to: 12, order: 1 },
        { from: 6, to: 13, order: 1 },
        { from: 6, to: 14, order: 1 },
        { from: 7, to: 15, order: 1 },
        { from: 7, to: 16, order: 1 },
        { from: 7, to: 17, order: 1 }
      ]
    }
  },

{
    id: "C9H12",
    formula: "C9H12",
    name: "クメン (Cumene)",
    geometry: "一置換芳香族炭化水素 (ベンゼン環＋イソプロピル基)",
    signature: "C(C-1,C-1,C-1,H-1)|C(C-1,C-1,C-2)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "ベンゼン環にイソプロピル基が結合した芳香族炭化水素だ。クメン法によってフェノールとアセトンを同時に工業生産するための極めて重要な中間原料として知られる。",
    model3D: {
      atoms: [
        { type: "C", x: 1.40, y: 0.00, z: 0.00 },
        { type: "C", x: 0.70, y: 1.21, z: 0.00 },
        { type: "C", x: -0.70, y: 1.21, z: 0.00 },
        { type: "C", x: -1.40, y: 0.00, z: 0.00 },
        { type: "C", x: -0.70, y: -1.21, z: 0.00 },
        { type: "C", x: 0.70, y: -1.21, z: 0.00 },
        { type: "C", x: 2.91, y: 0.00, z: 0.00 },
        { type: "C", x: 3.42, y: 1.26, z: 0.72 },
        { type: "C", x: 3.42, y: -1.26, z: 0.72 },
        { type: "H", x: 1.24, y: 2.15, z: 0.00 },
        { type: "H", x: -1.24, y: 2.15, z: 0.00 },
        { type: "H", x: -2.48, y: 0.00, z: 0.00 },
        { type: "H", x: -1.24, y: -2.15, z: 0.00 },
        { type: "H", x: 1.24, y: -2.15, z: 0.00 },
        { type: "H", x: 3.27, y: 0.00, z: -1.03 },
        { type: "H", x: 4.51, y: 1.26, z: 0.72 },
        { type: "H", x: 3.06, y: 2.15, z: 0.21 },
        { type: "H", x: 3.06, y: 1.26, z: 1.75 },
        { type: "H", x: 4.51, y: -1.26, z: 0.72 },
        { type: "H", x: 3.06, y: -2.15, z: 0.21 },
        { type: "H", x: 3.06, y: -1.26, z: 1.75 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 6, to: 7, order: 1 },
        { from: 6, to: 8, order: 1 },
        { from: 1, to: 9, order: 1 },
        { from: 2, to: 10, order: 1 },
        { from: 3, to: 11, order: 1 },
        { from: 4, to: 12, order: 1 },
        { from: 5, to: 13, order: 1 },
        { from: 6, to: 14, order: 1 },
        { from: 7, to: 15, order: 1 },
        { from: 7, to: 16, order: 1 },
        { from: 7, to: 17, order: 1 },
        { from: 8, to: 18, order: 1 },
        { from: 8, to: 19, order: 1 },
        { from: 8, to: 20, order: 1 }
      ]
    }
  },
  {
    id: "C12H10",
    formula: "C12H10",
    name: "ビフェニル (Biphenyl)",
    geometry: "二環連結芳香族構造 (ねじれ二面角配座)",
    signature: "C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "2つのベンゼン環が単結合で直接結ばれた芳香族炭化水素だ。オルト位の水素同士の立体反発を避けるため、2つの環が互いにねじれた立体配座をとる。",
    model3D: {
      atoms: [
        { type: "C", x: -0.74, y: 0.00, z: 0.00 },
        { type: "C", x: -1.44, y: 1.21, z: 0.00 },
        { type: "C", x: -2.84, y: 1.21, z: 0.00 },
        { type: "C", x: -3.54, y: 0.00, z: 0.00 },
        { type: "C", x: -2.84, y: -1.21, z: 0.00 },
        { type: "C", x: -1.44, y: -1.21, z: 0.00 },
        { type: "C", x: 0.74, y: 0.00, z: 0.00 },
        { type: "C", x: 1.44, y: 0.86, z: 0.86 },
        { type: "C", x: 2.84, y: 0.86, z: 0.86 },
        { type: "C", x: 3.54, y: 0.00, z: 0.00 },
        { type: "C", x: 2.84, y: -0.86, z: -0.86 },
        { type: "C", x: 1.44, y: -0.86, z: -0.86 },
        { type: "H", x: -0.90, y: 2.15, z: 0.00 },
        { type: "H", x: -3.38, y: 2.15, z: 0.00 },
        { type: "H", x: -4.62, y: 0.00, z: 0.00 },
        { type: "H", x: -3.38, y: -2.15, z: 0.00 },
        { type: "H", x: -0.90, y: -2.15, z: 0.00 },
        { type: "H", x: 0.90, y: 1.52, z: 1.52 },
        { type: "H", x: 3.38, y: 1.52, z: 1.52 },
        { type: "H", x: 4.62, y: 0.00, z: 0.00 },
        { type: "H", x: 3.38, y: -1.52, z: -1.52 },
        { type: "H", x: 0.90, y: -1.52, z: -1.52 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 6, to: 7, order: 2 },
        { from: 7, to: 8, order: 1 },
        { from: 8, to: 9, order: 2 },
        { from: 9, to: 10, order: 1 },
        { from: 10, to: 11, order: 2 },
        { from: 11, to: 6, order: 1 },
        { from: 1, to: 12, order: 1 },
        { from: 2, to: 13, order: 1 },
        { from: 3, to: 14, order: 1 },
        { from: 4, to: 15, order: 1 },
        { from: 5, to: 16, order: 1 },
        { from: 7, to: 17, order: 1 },
        { from: 8, to: 18, order: 1 },
        { from: 9, to: 19, order: 1 },
        { from: 10, to: 20, order: 1 },
        { from: 11, to: 21, order: 1 }
      ]
    }
  },

{
    id: "C3H8O_1PROPANOL",
    formula: "C3H8O",
    name: "1-プロパノール (1-Propanol)",
    geometry: "直鎖第一級アルコール (sp3ジグザグ構造)",
    signature: "C(C-1,C-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,O-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(O-1)|O(C-1,H-1)",
    desc: "炭素数3の直鎖末端にヒドロキシ基が結合した第一級アルコールだ。水にも有機溶媒にもよく溶け、樹脂や塗料の溶剤、化学合成の中間体として広く使われる。",
    model3D: {
      atoms: [
        { type: "C", x: -1.89, y: -0.45, z: 0.00 },
        { type: "C", x: -0.63, y: 0.45, z: 0.00 },
        { type: "C", x: 0.63, y: -0.45, z: 0.00 },
        { type: "O", x: 1.80, y: 0.37, z: 0.00 },
        { type: "H", x: -2.78, y: 0.18, z: 0.00 },
        { type: "H", x: -1.89, y: -1.08, z: 0.89 },
        { type: "H", x: -1.89, y: -1.08, z: -0.89 },
        { type: "H", x: -0.63, y: 1.08, z: 0.89 },
        { type: "H", x: -0.63, y: 1.08, z: -0.89 },
        { type: "H", x: 0.63, y: -1.08, z: 0.89 },
        { type: "H", x: 0.63, y: -1.08, z: -0.89 },
        { type: "H", x: 2.58, y: -0.19, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 1, to: 7, order: 1 },
        { from: 1, to: 8, order: 1 },
        { from: 2, to: 9, order: 1 },
        { from: 2, to: 10, order: 1 },
        { from: 3, to: 11, order: 1 }
      ]
    }
  },
  {
    id: "C4H10O_TBUTANOL",
    formula: "C4H10O",
    name: "2-メチル-2-プロパノール (tert-Butanol)",
    geometry: "分岐第三級アルコール (正四面体球状構造)",
    signature: "C(C-1,C-1,C-1,O-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(O-1)|O(C-1,H-1)",
    desc: "中心炭素に3つのメチル基と1つのヒドロキシ基が結合した最も単純な第三級アルコールだ。球に近い高い対称性を持つため、ブタノール異性体の中で唯一常温付近で固体になる。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.00, z: 0.00 },
        { type: "C", x: 1.45, y: -0.51, z: 0.00 },
        { type: "C", x: -0.73, y: -0.51, z: 1.26 },
        { type: "C", x: -0.73, y: -0.51, z: -1.26 },
        { type: "O", x: 0.00, y: 1.43, z: 0.00 },
        { type: "H", x: 1.45, y: -1.60, z: 0.00 },
        { type: "H", x: 1.97, y: -0.15, z: 0.89 },
        { type: "H", x: 1.97, y: -0.15, z: -0.89 },
        { type: "H", x: -0.73, y: -1.60, z: 1.26 },
        { type: "H", x: -1.75, y: -0.15, z: 1.26 },
        { type: "H", x: -0.21, y: -0.15, z: 2.15 },
        { type: "H", x: -0.73, y: -1.60, z: -1.26 },
        { type: "H", x: -1.75, y: -0.15, z: -1.26 },
        { type: "H", x: -0.21, y: -0.15, z: -2.15 },
        { type: "H", x: 0.91, y: 1.75, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 1, to: 7, order: 1 },
        { from: 2, to: 8, order: 1 },
        { from: 2, to: 9, order: 1 },
        { from: 2, to: 10, order: 1 },
        { from: 3, to: 11, order: 1 },
        { from: 3, to: 12, order: 1 },
        { from: 3, to: 13, order: 1 },
        { from: 4, to: 14, order: 1 }
      ]
    }
  },
  {
    id: "C5H12O_1PENTANOL",
    formula: "C5H12O",
    name: "1-ペンタノール (1-Pentanol)",
    geometry: "直鎖第一級アルコール (sp3ジグザグ構造)",
    signature: "C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,O-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(O-1)|O(C-1,H-1)",
    desc: "炭素数5の直鎖アルコール（アミルアルコールの一種）だ。炭素鎖が長くなることで疎水性が増し、水にはわずかしか溶けなくなる。香料エステルの原料や溶剤に用いられる。",
    model3D: {
      atoms: [
        { type: "C", x: -3.15, y: -0.45, z: 0.00 },
        { type: "C", x: -1.89, y: 0.45, z: 0.00 },
        { type: "C", x: -0.63, y: -0.45, z: 0.00 },
        { type: "C", x: 0.63, y: 0.45, z: 0.00 },
        { type: "C", x: 1.89, y: -0.45, z: 0.00 },
        { type: "O", x: 3.06, y: 0.37, z: 0.00 },
        { type: "H", x: -4.04, y: 0.18, z: 0.00 },
        { type: "H", x: -3.15, y: -1.08, z: 0.89 },
        { type: "H", x: -3.15, y: -1.08, z: -0.89 },
        { type: "H", x: -1.89, y: 1.08, z: 0.89 },
        { type: "H", x: -1.89, y: 1.08, z: -0.89 },
        { type: "H", x: -0.63, y: -1.08, z: 0.89 },
        { type: "H", x: -0.63, y: -1.08, z: -0.89 },
        { type: "H", x: 0.63, y: 1.08, z: 0.89 },
        { type: "H", x: 0.63, y: 1.08, z: -0.89 },
        { type: "H", x: 1.89, y: -1.08, z: 0.89 },
        { type: "H", x: 1.89, y: -1.08, z: -0.89 },
        { type: "H", x: 3.84, y: -0.19, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 1 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 0, to: 7, order: 1 },
        { from: 0, to: 8, order: 1 },
        { from: 1, to: 9, order: 1 },
        { from: 1, to: 10, order: 1 },
        { from: 2, to: 11, order: 1 },
        { from: 2, to: 12, order: 1 },
        { from: 3, to: 13, order: 1 },
        { from: 3, to: 14, order: 1 },
        { from: 4, to: 15, order: 1 },
        { from: 4, to: 16, order: 1 },
        { from: 5, to: 17, order: 1 }
      ]
    }
  },

{
    id: "C3H8O3_GLYCEROL",
    formula: "C3H8O3",
    name: "グリセリン (Glycerol)",
    geometry: "三価アルコール (sp3ジグザグ骨格＋3つのOH基)",
    signature: "C(C-1,C-1,H-1,O-1)|C(C-1,H-1,H-1,O-1)|C(C-1,H-1,H-1,O-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(O-1)|H(O-1)|H(O-1)|O(C-1,H-1)|O(C-1,H-1)|O(C-1,H-1)",
    desc: "3個の炭素原子それぞれにヒドロキシ基が結合した代表的な三価アルコールだ。強い水素結合による高い粘性と吸湿性を持ち、油脂の構成成分や保湿剤として広く利用される。",
    model3D: {
      atoms: [
        { type: "C", x: -1.26, y: -0.45, z: 0.00 },
        { type: "C", x: 0.00, y: 0.45, z: 0.00 },
        { type: "C", x: 1.26, y: -0.45, z: 0.00 },
        { type: "O", x: -2.43, y: 0.37, z: 0.00 },
        { type: "O", x: 0.00, y: 1.28, z: 1.17 },
        { type: "O", x: 2.43, y: 0.37, z: 0.00 },
        { type: "H", x: -1.26, y: -1.08, z: 0.89 },
        { type: "H", x: -1.26, y: -1.08, z: -0.89 },
        { type: "H", x: 0.00, y: 1.08, z: -0.89 },
        { type: "H", x: 1.26, y: -1.08, z: 0.89 },
        { type: "H", x: 1.26, y: -1.08, z: -0.89 },
        { type: "H", x: -3.21, y: -0.19, z: 0.00 },
        { type: "H", x: 0.78, y: 1.84, z: 1.17 },
        { type: "H", x: 3.21, y: -0.19, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 1, to: 4, order: 1 },
        { from: 2, to: 5, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 0, to: 7, order: 1 },
        { from: 1, to: 8, order: 1 },
        { from: 2, to: 9, order: 1 },
        { from: 2, to: 10, order: 1 },
        { from: 3, to: 11, order: 1 },
        { from: 4, to: 12, order: 1 },
        { from: 5, to: 13, order: 1 }
      ]
    }
  },
  {
    id: "C3H4O_PROPARGYL",
    formula: "C3H4O",
    name: "プロパルギルアルコール (Propargyl Alcohol)",
    geometry: "不飽和第一級アルコール (sp直線三重結合＋CH2OH)",
    signature: "C(C-1,C-3)|C(C-1,H-1,H-1,O-1)|C(C-3,H-1)|H(C-1)|H(C-1)|H(C-1)|H(O-1)|O(C-1,H-1)",
    desc: "炭素間三重結合とヒドロキシ基をあわせ持つ最も単純なアルキニルアルコールだ。高い反応性を持ち、金属の腐食防止剤や有機合成の重要なビルディングブロックとして使われる。",
    model3D: {
      atoms: [
        { type: "C", x: -2.06, y: 0.00, z: 0.00 },
        { type: "C", x: -0.86, y: 0.00, z: 0.00 },
        { type: "C", x: 0.60, y: 0.00, z: 0.00 },
        { type: "O", x: 1.08, y: 1.35, z: 0.00 },
        { type: "H", x: -3.12, y: 0.00, z: 0.00 },
        { type: "H", x: 0.96, y: -0.51, z: 0.89 },
        { type: "H", x: 0.96, y: -0.51, z: -0.89 },
        { type: "H", x: 2.04, y: 1.35, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 3 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 2, to: 5, order: 1 },
        { from: 2, to: 6, order: 1 },
        { from: 3, to: 7, order: 1 }
      ]
    }
  },
  {
    id: "C8H10O_PHENETHYL",
    formula: "C8H10O",
    name: "フェネチルアルコール (Phenethyl Alcohol)",
    geometry: "芳香族第一級アルコール (ベンゼン環＋2-ヒドロキシエチル基)",
    signature: "C(C-1,C-1,C-2)|C(C-1,C-1,H-1,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,H-1,H-1,O-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(O-1)|O(C-1,H-1)",
    desc: "ベンゼン環にエタノール骨格が結合した芳香族アルコールだ。バラの花の精油に含まれる代表的な芳香成分であり、穏やかで上品なフローラル香を持つため香料に広く使われる。",
    model3D: {
      atoms: [
        { type: "C", x: 0.40, y: 0.00, z: 0.00 },
        { type: "C", x: -0.30, y: 1.21, z: 0.00 },
        { type: "C", x: -1.70, y: 1.21, z: 0.00 },
        { type: "C", x: -2.40, y: 0.00, z: 0.00 },
        { type: "C", x: -1.70, y: -1.21, z: 0.00 },
        { type: "C", x: -0.30, y: -1.21, z: 0.00 },
        { type: "C", x: 1.91, y: 0.00, z: 0.00 },
        { type: "C", x: 2.42, y: 1.45, z: 0.00 },
        { type: "O", x: 3.85, y: 1.45, z: 0.00 },
        { type: "H", x: 0.24, y: 2.15, z: 0.00 },
        { type: "H", x: -2.24, y: 2.15, z: 0.00 },
        { type: "H", x: -3.48, y: 0.00, z: 0.00 },
        { type: "H", x: -2.24, y: -2.15, z: 0.00 },
        { type: "H", x: 0.24, y: -2.15, z: 0.00 },
        { type: "H", x: 2.27, y: -0.51, z: 0.89 },
        { type: "H", x: 2.27, y: -0.51, z: -0.89 },
        { type: "H", x: 2.06, y: 1.96, z: 0.89 },
        { type: "H", x: 2.06, y: 1.96, z: -0.89 },
        { type: "H", x: 4.17, y: 2.36, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 6, to: 7, order: 1 },
        { from: 7, to: 8, order: 1 },
        { from: 1, to: 9, order: 1 },
        { from: 2, to: 10, order: 1 },
        { from: 3, to: 11, order: 1 },
        { from: 4, to: 12, order: 1 },
        { from: 5, to: 13, order: 1 },
        { from: 6, to: 14, order: 1 },
        { from: 6, to: 15, order: 1 },
        { from: 7, to: 16, order: 1 },
        { from: 7, to: 17, order: 1 },
        { from: 8, to: 18, order: 1 }
      ]
    }
  },

{
    id: "C6H6O_PHENOL",
    formula: "C6H6O",
    name: "フェノール (Phenol)",
    geometry: "一価フェノール (平面芳香環＋OH基)",
    signature: "C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,O-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(O-1)|O(C-1,H-1)",
    desc: "ベンゼン環にヒドロキシ基が直接結合した最も基本的なフェノール類だ。弱い酸性を示し、フェノール樹脂や医薬品、消毒薬の原料として工業的に極めて重要である。",
    model3D: {
      atoms: [
        { type: "C", x: 1.40, y: 0.00, z: 0.00 },
        { type: "C", x: 0.70, y: 1.21, z: 0.00 },
        { type: "C", x: -0.70, y: 1.21, z: 0.00 },
        { type: "C", x: -1.40, y: 0.00, z: 0.00 },
        { type: "C", x: -0.70, y: -1.21, z: 0.00 },
        { type: "C", x: 0.70, y: -1.21, z: 0.00 },
        { type: "O", x: 2.76, y: 0.00, z: 0.00 },
        { type: "H", x: 1.24, y: 2.15, z: 0.00 },
        { type: "H", x: -1.24, y: 2.15, z: 0.00 },
        { type: "H", x: -2.48, y: 0.00, z: 0.00 },
        { type: "H", x: -1.24, y: -2.15, z: 0.00 },
        { type: "H", x: 1.24, y: -2.15, z: 0.00 },
        { type: "H", x: 3.08, y: 0.90, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 1, to: 7, order: 1 },
        { from: 2, to: 8, order: 1 },
        { from: 3, to: 9, order: 1 },
        { from: 4, to: 10, order: 1 },
        { from: 5, to: 11, order: 1 },
        { from: 6, to: 12, order: 1 }
      ]
    }
  },
  {
    id: "C6H6O2_CATECHOL",
    formula: "C6H6O2",
    name: "カテコール (Catechol)",
    geometry: "オルト位二価フェノール (平面芳香環＋隣接2OH基)",
    signature: "C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,O-1)|C(C-1,C-2,O-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(O-1)|H(O-1)|O(C-1,H-1)|O(C-1,H-1)",
    desc: "ベンゼン環の隣り合う位置（オルト位）に2つのヒドロキシ基を持つ二価フェノールだ。強い還元性を持ち、バニリンなどの香料合成や生体内の神経伝達物質の骨格として知られる。",
    model3D: {
      atoms: [
        { type: "C", x: 1.40, y: 0.00, z: 0.00 },
        { type: "C", x: 0.70, y: 1.21, z: 0.00 },
        { type: "C", x: -0.70, y: 1.21, z: 0.00 },
        { type: "C", x: -1.40, y: 0.00, z: 0.00 },
        { type: "C", x: -0.70, y: -1.21, z: 0.00 },
        { type: "C", x: 0.70, y: -1.21, z: 0.00 },
        { type: "O", x: 2.76, y: 0.00, z: 0.00 },
        { type: "O", x: 1.38, y: 2.39, z: 0.00 },
        { type: "H", x: -1.24, y: 2.15, z: 0.00 },
        { type: "H", x: -2.48, y: 0.00, z: 0.00 },
        { type: "H", x: -1.24, y: -2.15, z: 0.00 },
        { type: "H", x: 1.24, y: -2.15, z: 0.00 },
        { type: "H", x: 3.08, y: -0.90, z: 0.00 },
        { type: "H", x: 2.30, y: 2.10, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 1, to: 7, order: 1 },
        { from: 2, to: 8, order: 1 },
        { from: 3, to: 9, order: 1 },
        { from: 4, to: 10, order: 1 },
        { from: 5, to: 11, order: 1 },
        { from: 6, to: 12, order: 1 },
        { from: 7, to: 13, order: 1 }
      ]
    }
  },
  {
    id: "C6H6O3_PYROGALLOL",
    formula: "C6H6O3",
    name: "1,2,3-トリヒドロキシベンゼン (Pyrogallol)",
    geometry: "三価フェノール (平面芳香環＋連続3OH基)",
    signature: "C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,O-1)|C(C-1,C-2,O-1)|C(C-1,C-2,O-1)|H(C-1)|H(C-1)|H(C-1)|H(O-1)|H(O-1)|H(O-1)|O(C-1,H-1)|O(C-1,H-1)|O(C-1,H-1)",
    desc: "ベンゼン環に3つのヒドロキシ基が連続して並んだ三価フェノール（通称ピロガロール）だ。アルカリ性溶液中で酸素を極めてよく吸収する性質があり、ガス分析や写真の現像液に使われる。",
    model3D: {
      atoms: [
        { type: "C", x: 1.40, y: 0.00, z: 0.00 },
        { type: "C", x: 0.70, y: 1.21, z: 0.00 },
        { type: "C", x: -0.70, y: 1.21, z: 0.00 },
        { type: "C", x: -1.40, y: 0.00, z: 0.00 },
        { type: "C", x: -0.70, y: -1.21, z: 0.00 },
        { type: "C", x: 0.70, y: -1.21, z: 0.00 },
        { type: "O", x: 2.76, y: 0.00, z: 0.00 },
        { type: "O", x: 1.38, y: 2.39, z: 0.00 },
        { type: "O", x: -1.38, y: 2.39, z: 0.00 },
        { type: "H", x: -2.48, y: 0.00, z: 0.00 },
        { type: "H", x: -1.24, y: -2.15, z: 0.00 },
        { type: "H", x: 1.24, y: -2.15, z: 0.00 },
        { type: "H", x: 3.08, y: -0.90, z: 0.00 },
        { type: "H", x: 2.30, y: 2.10, z: 0.00 },
        { type: "H", x: -0.46, y: 2.68, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 1, to: 7, order: 1 },
        { from: 2, to: 8, order: 1 },
        { from: 3, to: 9, order: 1 },
        { from: 4, to: 10, order: 1 },
        { from: 5, to: 11, order: 1 },
        { from: 6, to: 12, order: 1 },
        { from: 7, to: 13, order: 1 },
        { from: 8, to: 14, order: 1 }
      ]
    }
  },

{
    id: "C6H6O3_PHLOROGLUCINOL",
    formula: "C6H6O3",
    name: "1,3,5-トリヒドロキシベンゼン (Phloroglucinol)",
    geometry: "対称三価フェノール (1,3,5-三置換芳香環)",
    signature: "C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,O-1)|C(C-1,C-2,O-1)|C(C-1,C-2,O-1)|H(C-1)|H(C-1)|H(C-1)|H(O-1)|H(O-1)|H(O-1)|O(C-1,H-1)|O(C-1,H-1)|O(C-1,H-1)",
    desc: "ベンゼン環の1, 3, 5位に3つのヒドロキシ基が等間隔に並んだ三価フェノール（通称フロログルシノール）だ。高い対称性を持ち、医薬品や染料、試薬の合成原料として利用される。",
    model3D: {
      atoms: [
        { type: "C", x: 1.40, y: 0.00, z: 0.00 },
        { type: "C", x: 0.70, y: 1.21, z: 0.00 },
        { type: "C", x: -0.70, y: 1.21, z: 0.00 },
        { type: "C", x: -1.40, y: 0.00, z: 0.00 },
        { type: "C", x: -0.70, y: -1.21, z: 0.00 },
        { type: "C", x: 0.70, y: -1.21, z: 0.00 },
        { type: "O", x: 2.76, y: 0.00, z: 0.00 },
        { type: "O", x: -1.38, y: 2.39, z: 0.00 },
        { type: "O", x: -1.38, y: -2.39, z: 0.00 },
        { type: "H", x: 1.24, y: 2.15, z: 0.00 },
        { type: "H", x: -2.48, y: 0.00, z: 0.00 },
        { type: "H", x: 1.24, y: -2.15, z: 0.00 },
        { type: "H", x: 3.08, y: 0.90, z: 0.00 },
        { type: "H", x: -2.34, y: 2.10, z: 0.00 },
        { type: "H", x: -0.74, y: -3.12, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 2, to: 7, order: 1 },
        { from: 4, to: 8, order: 1 },
        { from: 1, to: 9, order: 1 },
        { from: 3, to: 10, order: 1 },
        { from: 5, to: 11, order: 1 },
        { from: 6, to: 12, order: 1 },
        { from: 7, to: 13, order: 1 },
        { from: 8, to: 14, order: 1 }
      ]
    }
  },
 {
    id: "C10H8O_2NAPHTHOL",
    formula: "C10H8O",
    name: "2-ナフトール (2-Naphthol)",
    geometry: "二環式芳香族フェノール (ナフタレン環＋2-OH基)",
    signature: "C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,O-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(O-1)|O(C-1,H-1)",
    desc: "ナフタレンの2位（β位）にヒドロキシ基が結合した縮合芳香族フェノールだ。アゾ染料や酸化防止剤、香料などの重要な合成中間体として広く用いられる。",
    model3D: {
      atoms: [
        { type: "C", x: -0.70, y: 1.21, z: 0.00 },
        { type: "C", x: 0.70, y: 1.21, z: 0.00 },
        { type: "C", x: 1.40, y: 0.00, z: 0.00 },
        { type: "C", x: 0.70, y: -1.21, z: 0.00 },
        { type: "C", x: -0.70, y: -1.21, z: 0.00 },
        { type: "C", x: -1.40, y: 0.00, z: 0.00 },
        { type: "C", x: 2.81, y: 0.00, z: 0.00 },
        { type: "C", x: 3.51, y: 1.21, z: 0.00 },
        { type: "C", x: 2.81, y: 2.42, z: 0.00 },
        { type: "C", x: 1.40, y: 2.42, z: 0.00 },
        { type: "O", x: 4.87, y: 1.21, z: 0.00 },
        { type: "H", x: -1.24, y: -2.15, z: 0.00 },
        { type: "H", x: -2.48, y: 0.00, z: 0.00 },
        { type: "H", x: 1.24, y: -2.15, z: 0.00 },
        { type: "H", x: 3.35, y: -0.94, z: 0.00 },
        { type: "H", x: 3.35, y: 3.36, z: 0.00 },
        { type: "H", x: 0.86, y: 3.36, z: 0.00 },
        { type: "H", x: -1.24, y: 2.15, z: 0.00 },
        { type: "H", x: 5.19, y: 2.11, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 2 },
        { from: 2, to: 3, order: 1 },
        { from: 3, to: 4, order: 2 },
        { from: 4, to: 5, order: 1 },
        { from: 5, to: 0, order: 2 },
        { from: 2, to: 6, order: 1 },
        { from: 6, to: 7, order: 2 },
        { from: 7, to: 8, order: 1 },
        { from: 8, to: 9, order: 2 },
        { from: 9, to: 1, order: 1 },
        { from: 7, to: 10, order: 1 },
        { from: 4, to: 11, order: 1 },
        { from: 5, to: 12, order: 1 },
        { from: 3, to: 13, order: 1 },
        { from: 6, to: 14, order: 1 },
        { from: 8, to: 15, order: 1 },
        { from: 9, to: 16, order: 1 },
        { from: 0, to: 17, order: 1 },
        { from: 10, to: 18, order: 1 }
      ]
    }
  },
  {
   id: "C7H8O_PCRESOL",
    formula: "C7H8O",
    name: "p-クレゾール (p-Cresol)",
    geometry: "パラ位置換フェノール (ベンゼン環＋CH3基＋OH基)",
    signature: "C(C-1,C-1,C-2)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,O-1)|C(C-1,H-1,H-1,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(O-1)|O(C-1,H-1)",
    desc: "ベンゼン環のパラ位（対向位置）にメチル基とヒドロキシ基を持つクレゾール異性体だ。殺菌消毒剤や酸化防止剤、樹脂原料などに幅広く利用される。",
    model3D: {
      atoms: [
        { type: "C", x: 1.40, y: 0.00, z: 0.00 },
        { type: "C", x: 0.70, y: 1.21, z: 0.00 },
        { type: "C", x: -0.70, y: 1.21, z: 0.00 },
        { type: "C", x: -1.40, y: 0.00, z: 0.00 },
        { type: "C", x: -0.70, y: -1.21, z: 0.00 },
        { type: "C", x: 0.70, y: -1.21, z: 0.00 },
        { type: "C", x: 2.91, y: 0.00, z: 0.00 },
        { type: "O", x: -2.76, y: 0.00, z: 0.00 },
        { type: "H", x: 1.24, y: 2.15, z: 0.00 },
        { type: "H", x: -1.24, y: 2.15, z: 0.00 },
        { type: "H", x: -1.24, y: -2.15, z: 0.00 },
        { type: "H", x: 1.24, y: -2.15, z: 0.00 },
        { type: "H", x: 3.27, y: 1.03, z: 0.00 },
        { type: "H", x: 3.27, y: -0.51, z: 0.89 },
        { type: "H", x: 3.27, y: -0.51, z: -0.89 },
        { type: "H", x: -3.08, y: 0.90, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 3, to: 7, order: 1 },
        { from: 1, to: 8, order: 1 },
        { from: 2, to: 9, order: 1 },
        { from: 4, to: 10, order: 1 },
        { from: 5, to: 11, order: 1 },
        { from: 6, to: 12, order: 1 },
        { from: 6, to: 13, order: 1 },
        { from: 6, to: 14, order: 1 },
        { from: 7, to: 15, order: 1 }
      ]
    }
  },

{
    id: "C14H8O4_ALIZARIN",
    formula: "C14H8O4",
 name: "1,2-ジヒドロキシアントラキノン (Alizarin)",
    geometry: "三環式キノンフェノール (アントラキノン骨格＋1,2-ジオール)",
    signature: "C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-1,O-2)|C(C-1,C-1,O-2)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,O-1)|C(C-1,C-2,O-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(O-1)|H(O-1)|O(C-1,H-1)|O(C-1,H-1)|O(C-2)|O(C-2)",
    desc: "アントラキノンの1位と2位にヒドロキシ基を持つ代表的な赤色天然色素（アリザリン）だ。古くから茜染めの染料として用いられ、金属イオンと錯体を作って鮮やかな色調を示す。",
    model3D: {
      atoms: [
        { type: "C", x: -3.51, y: 1.21, z: 0.00 },
        { type: "C", x: -2.81, y: 2.42, z: 0.00 },
        { type: "C", x: -1.40, y: 2.42, z: 0.00 },
        { type: "C", x: -0.70, y: 1.21, z: 0.00 },
        { type: "C", x: -1.40, y: 0.00, z: 0.00 },
        { type: "C", x: -2.81, y: 0.00, z: 0.00 },
        { type: "C", x: 0.70, y: 1.21, z: 0.00 },
        { type: "C", x: 1.40, y: 0.00, z: 0.00 },
        { type: "C", x: 2.81, y: 0.00, z: 0.00 },
        { type: "C", x: 3.51, y: 1.21, z: 0.00 },
        { type: "C", x: 2.81, y: 2.42, z: 0.00 },
        { type: "C", x: 1.40, y: 2.42, z: 0.00 },
        { type: "C", x: 0.70, y: -1.21, z: 0.00 },
        { type: "C", x: -0.70, y: -1.21, z: 0.00 },
        { type: "O", x: 1.26, y: -2.32, z: 0.00 },
        { type: "O", x: -1.26, y: -2.32, z: 0.00 },
        { type: "O", x: -4.87, y: 1.21, z: 0.00 },
        { type: "O", x: -3.51, y: 3.63, z: 0.00 },
    { type: "H", x: -0.86, y: 3.36, z: 0.00 },
        { type: "H", x: 0.86, y: 3.36, z: 0.00 },
        { type: "H", x: -3.35, y: -0.94, z: 0.00 },
        { type: "H", x: 3.35, y: -0.94, z: 0.00 },
        { type: "H", x: 4.59, y: 1.21, z: 0.00 },
        { type: "H", x: 3.35, y: 3.36, z: 0.00 },
        { type: "H", x: -5.19, y: 2.11, z: 0.00 },
        { type: "H", x: -2.97, y: 4.42, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 3, to: 6, order: 1 },
        { from: 6, to: 11, order: 2 },
        { from: 11, to: 10, order: 1 },
        { from: 10, to: 9, order: 2 },
        { from: 9, to: 8, order: 1 },
        { from: 8, to: 7, order: 2 },
        { from: 7, to: 6, order: 1 },
        { from: 7, to: 12, order: 1 },
        { from: 12, to: 13, order: 1 },
        { from: 13, to: 4, order: 1 },
        { from: 12, to: 14, order: 2 },
        { from: 13, to: 15, order: 2 },
        { from: 0, to: 16, order: 1 },
        { from: 1, to: 17, order: 1 },
        { from: 2, to: 18, order: 1 },
        { from: 11, to: 19, order: 1 },
        { from: 5, to: 20, order: 1 },
        { from: 8, to: 21, order: 1 },
        { from: 9, to: 22, order: 1 },
        { from: 10, to: 23, order: 1 },
        { from: 16, to: 24, order: 1 },
        { from: 17, to: 25, order: 1 }
      ]
    }
  },
{
id: "C17H21NO4_COCAINE",
    formula: "C17H21NO4",
    name: "コカイン (Cocaine)",
    geometry: "二環性トロパン骨格 (8-アザビシクロ[3.2.1]オクタン＋ベンゾイルエステル＋メチルエステル)",
    signature: "C(C-1,C-1,C-1,H-1)|C(C-1,C-1,C-2)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,N-1)|C(C-1,C-1,H-1,N-1)|C(C-1,C-1,H-1,O-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,O-1,O-2)|C(C-1,O-1,O-2)|C(H-1,H-1,H-1,N-1)|C(H-1,H-1,H-1,O-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|N(C-1,C-1,C-1)|O(C-1,C-1)|O(C-1,C-1)|O(C-2)|O(C-2)",
   desc: "8-メチル-8-アザビシクロ[3.2.1]オクタン（トロパン）骨格を基盤とし、ベンゾイルオキシ基とメトキシカルボニル基を持つアルカロイド構造の分子。",
    model3D: {
      atoms: [
        { type: "O", x: -0.692, y: -0.155, z: 0.407 },
        { type: "O", x: 2.150, y: 2.760, z: 0.322 },
        { type: "O", x: 0.398, y: 1.795, z: -0.834 },
        { type: "O", x: -1.455, y: -2.310, z: 0.141 },
        { type: "N", x: 3.200, y: -0.346, z: -0.810 },
        { type: "C", x: 3.091, y: 0.124, z: 0.587 },
        { type: "C", x: 2.579, y: -1.681, z: -0.757 },
        { type: "C", x: 1.616, y: 0.533, z: 0.825 },
        { type: "C", x: 3.475, y: -1.104, z: 1.422 },
        { type: "C", x: 3.126, y: -2.302, z: 0.533 },
        { type: "C", x: 1.056, y: -1.450, z: -0.688 },
        { type: "C", x: 0.642, y: -0.628, z: 0.543 },
        { type: "C", x: 4.578, y: -0.377, z: -1.294 },
        { type: "C", x: 1.295, y: 1.749, z: -0.003 },
        { type: "C", x: -1.646, y: -1.106, z: 0.210 },
        { type: "C", x: 1.957, y: 3.983, z: -0.395 },
        { type: "C", x: -2.989, y: -0.486, z: 0.082 },
        { type: "C", x: -3.940, y: -1.108, z: -0.701 },
        { type: "C", x: -3.246, y: 0.693, z: 0.752 },
        { type: "C", x: -5.201, y: -0.526, z: -0.821 },
        { type: "C", x: -4.507, y: 1.276, z: 0.633 },
        { type: "C", x: -5.485, y: 0.666, z: -0.154 },
        { type: "H", x: 3.763, y: 0.964, z: 0.797 },
        { type: "H", x: 2.809, y: -2.292, z: -1.638 },
        { type: "H", x: 1.471, y: 0.839, z: 1.871 },
        { type: "H", x: 2.952, y: -1.144, z: 2.384 },
        { type: "H", x: 4.551, y: -1.108, z: 1.634 },
        { type: "H", x: 4.035, y: -2.880, z: 0.329 },
        { type: "H", x: 2.411, y: -2.975, z: 1.017 },
        { type: "H", x: 0.713, y: -0.953, z: -1.605 },
        { type: "H", x: 0.592, y: -2.440, z: -0.693 },
        { type: "H", x: 0.662, y: -1.286, z: 1.423 },
        { type: "H", x: 4.603, y: -0.739, z: -2.328 },
        { type: "H", x: 5.244, y: -1.010, z: -0.699 },
        { type: "H", x: 4.994, y: 0.636, z: -1.306 },
        { type: "H", x: 0.956, y: 4.382, z: -0.201 },
        { type: "H", x: 2.107, y: 3.821, z: -1.467 },
        { type: "H", x: 2.697, y: 4.705, z: -0.042 },
        { type: "H", x: -3.729, y: -2.034, z: -1.228 },
        { type: "H", x: -2.506, y: 1.181, z: 1.380 },
        { type: "H", x: -5.963, y: -0.999, z: -1.434 },
        { type: "H", x: -4.730, y: 2.202, z: 1.154 },
        { type: "H", x: -6.468, y: 1.120, z: -0.246 }
      ],
      bonds: [
        { from: 0, to: 11, order: 1 },
        { from: 0, to: 14, order: 1 },
        { from: 1, to: 13, order: 1 },
        { from: 1, to: 15, order: 1 },
        { from: 2, to: 13, order: 2 },
        { from: 3, to: 14, order: 2 },
        { from: 4, to: 5, order: 1 },
        { from: 4, to: 6, order: 1 },
        { from: 4, to: 12, order: 1 },
        { from: 5, to: 7, order: 1 },
        { from: 5, to: 8, order: 1 },
        { from: 5, to: 22, order: 1 },
        { from: 6, to: 9, order: 1 },
        { from: 6, to: 10, order: 1 },
        { from: 6, to: 23, order: 1 },
        { from: 7, to: 11, order: 1 },
        { from: 7, to: 13, order: 1 },
        { from: 7, to: 24, order: 1 },
        { from: 8, to: 9, order: 1 },
        { from: 8, to: 25, order: 1 },
        { from: 8, to: 26, order: 1 },
        { from: 9, to: 27, order: 1 },
        { from: 9, to: 28, order: 1 },
        { from: 10, to: 11, order: 1 },
        { from: 10, to: 29, order: 1 },
        { from: 10, to: 30, order: 1 },
        { from: 11, to: 31, order: 1 },
        { from: 12, to: 32, order: 1 },
        { from: 12, to: 33, order: 1 },
        { from: 12, to: 34, order: 1 },
        { from: 14, to: 16, order: 1 },
        { from: 15, to: 35, order: 1 },
        { from: 15, to: 36, order: 1 },
        { from: 15, to: 37, order: 1 },
        { from: 16, to: 17, order: 2 },
        { from: 16, to: 18, order: 1 },
        { from: 17, to: 19, order: 1 },
        { from: 17, to: 38, order: 1 },
        { from: 18, to: 20, order: 2 },
        { from: 18, to: 39, order: 1 },
        { from: 19, to: 21, order: 2 },
        { from: 19, to: 40, order: 1 },
        { from: 20, to: 21, order: 1 },
        { from: 20, to: 41, order: 1 },
        { from: 21, to: 42, order: 1 }
      ]
    }
  },

{
    id: "C21H30O2_THC",
    formula: "C21H30O2",
    name: "Δ9-テトラヒドロカンナビノール (Δ9-THC)",
    geometry: "三環性カンナビノイド骨格 (フェノール環＋ピラン環＋シクロヘキセン環＋ペンチル基)",
   signature: "C(C-1,C-1,C-1,H-1)|C(C-1,C-1,C-1,H-1)|C(C-1,C-1,C-1,O-1)|C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,O-1)|C(C-1,C-2,O-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(O-1)|O(C-1,C-1)|O(C-1,H-1)",
   desc: "芳香環（ヒドロキシ基・ペンチル基置換）とピラン環、シクロヘキセン環が縮合した三環性構造を持つ分子。",
    model3D: {
      atoms: [
        { type: "O", x: -0.579, y: -1.992, z: 0.499 },
        { type: "O", x: -0.395, y: 2.696, z: -0.829 },
        { type: "C", x: -2.763, y: -0.928, z: 0.168 },
        { type: "C", x: -2.121, y: 0.316, z: -0.494 },
        { type: "C", x: -1.890, y: -2.183, z: -0.074 },
        { type: "C", x: -4.226, y: -1.036, z: -0.283 },
        { type: "C", x: -0.663, y: 0.392, z: -0.081 },
        { type: "C", x: -5.024, y: 0.184, z: 0.193 },
        { type: "C", x: -2.965, y: 1.543, z: -0.220 },
        { type: "C", x: -4.273, y: 1.488, z: 0.093 },
        { type: "C", x: 0.001, y: -0.757, z: 0.376 },
        { type: "C", x: -2.478, y: -3.492, z: 0.475 },
        { type: "C", x: -1.631, y: -2.389, z: -1.577 },
        { type: "C", x: 0.089, y: 1.571, z: -0.228 },
        { type: "C", x: 1.350, y: -0.704, z: 0.750 },
        { type: "C", x: -5.079, y: 2.726, z: 0.364 },
        { type: "C", x: 2.065, y: 0.484, z: 0.635 },
        { type: "C", x: 1.437, y: 1.619, z: 0.136 },
        { type: "C", x: 3.504, y: 0.533, z: 1.023 },
        { type: "C", x: 4.482, y: 0.183, z: -0.113 },
        { type: "C", x: 5.945, y: 0.180, z: 0.343 },
        { type: "C", x: 6.882, y: -0.197, z: -0.806 },
        { type: "C", x: 8.332, y: -0.239, z: -0.350 },
        { type: "H", x: -2.768, y: -0.769, z: 1.260 },
        { type: "H", x: -2.124, y: 0.208, z: -1.587 },
        { type: "H", x: -4.703, y: -1.936, z: 0.117 },
        { type: "H", x: -4.283, y: -1.102, z: -1.377 },
        { type: "H", x: -5.310, y: 0.034, z: 1.242 },
        { type: "H", x: -5.952, y: 0.242, z: -0.388 },
        { type: "H", x: -2.538, y: 2.534, z: -0.299 },
        { type: "H", x: -2.707, y: -3.386, z: 1.541 },
        { type: "H", x: -3.391, y: -3.790, z: -0.050 },
        { type: "H", x: -1.753, y: -4.310, z: 0.396 },
        { type: "H", x: -1.045, y: -3.304, z: -1.734 },
        { type: "H", x: -2.563, y: -2.501, z: -2.139 },
        { type: "H", x: -1.036, y: -1.599, z: -2.046 },
        { type: "H", x: 1.842, y: -1.602, z: 1.117 },
        { type: "H", x: -5.502, y: 2.689, z: 1.373 },
        { type: "H", x: -5.901, y: 2.808, z: -0.355 },
        { type: "H", x: -4.478, y: 3.638, z: 0.288 },
        { type: "H", x: 2.008, y: 2.537, z: 0.011 },
        { type: "H", x: 3.744, y: 1.532, z: 1.412 },
        { type: "H", x: 3.671, y: -0.149, z: 1.867 },
        { type: "H", x: 4.356, y: 0.900, z: -0.935 },
        { type: "H", x: 4.228, y: -0.805, z: -0.518 },
        { type: "H", x: 0.287, y: 3.388, z: -0.843 },
        { type: "H", x: 6.211, y: 1.171, z: 0.729 },
        { type: "H", x: 6.068, y: -0.533, z: 1.167 },
        { type: "H", x: 6.780, y: 0.529, z: -1.621 },
        { type: "H", x: 6.604, y: -1.178, z: -1.207 },
        { type: "H", x: 8.472, y: -0.981, z: 0.443 },
        { type: "H", x: 8.984, y: -0.509, z: -1.187 },
        { type: "H", x: 8.652, y: 0.736, z: 0.030 }
      ],
      bonds: [
        { from: 0, to: 4, order: 1 },
        { from: 0, to: 10, order: 1 },
        { from: 1, to: 13, order: 1 },
        { from: 1, to: 45, order: 1 },
        { from: 2, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 2, to: 5, order: 1 },
        { from: 2, to: 23, order: 1 },
        { from: 3, to: 6, order: 1 },
        { from: 3, to: 8, order: 1 },
        { from: 3, to: 24, order: 1 },
        { from: 4, to: 11, order: 1 },
        { from: 4, to: 12, order: 1 },
        { from: 5, to: 7, order: 1 },
        { from: 5, to: 25, order: 1 },
        { from: 5, to: 26, order: 1 },
        { from: 6, to: 10, order: 1 },
        { from: 6, to: 13, order: 2 },
        { from: 7, to: 9, order: 1 },
        { from: 7, to: 27, order: 1 },
        { from: 7, to: 28, order: 1 },
        { from: 8, to: 9, order: 2 },
        { from: 8, to: 29, order: 1 },
        { from: 9, to: 15, order: 1 },
        { from: 10, to: 14, order: 2 },
        { from: 11, to: 30, order: 1 },
        { from: 11, to: 31, order: 1 },
        { from: 11, to: 32, order: 1 },
        { from: 12, to: 33, order: 1 },
        { from: 12, to: 34, order: 1 },
        { from: 12, to: 35, order: 1 },
        { from: 13, to: 17, order: 1 },
        { from: 14, to: 16, order: 1 },
        { from: 14, to: 36, order: 1 },
        { from: 15, to: 37, order: 1 },
        { from: 15, to: 38, order: 1 },
        { from: 15, to: 39, order: 1 },
        { from: 16, to: 17, order: 2 },
        { from: 16, to: 18, order: 1 },
        { from: 17, to: 40, order: 1 },
        { from: 18, to: 19, order: 1 },
        { from: 18, to: 41, order: 1 },
        { from: 18, to: 42, order: 1 },
        { from: 19, to: 20, order: 1 },
        { from: 19, to: 43, order: 1 },
        { from: 19, to: 44, order: 1 },
        { from: 20, to: 21, order: 1 },
        { from: 20, to: 46, order: 1 },
        { from: 20, to: 47, order: 1 },
        { from: 21, to: 22, order: 1 },
        { from: 21, to: 48, order: 1 },
        { from: 21, to: 49, order: 1 },
        { from: 22, to: 50, order: 1 },
        { from: 22, to: 51, order: 1 },
        { from: 22, to: 52, order: 1 }
      ]
    }
  },

{
    id: "NaCl",
    formula: "NaCl",
    name: "塩化ナトリウム (Sodium Chloride)",
    geometry: "直線構造 (2原子イオン対 / 結合長 2.36 Å)",
    signature: "Cl(Na-1)|Na(Cl-1)",
    desc: "食塩の主成分である代表的なイオン結晶だ。海水中に豊富に存在し、生体の浸透圧維持や神経伝達に不可欠であるほか、ソーダ工業の基礎原料として広く使われる。",
    model3D: {
      atoms: [
        { type: "Na", x: -1.18, y: 0.0, z: 0.0 },
        { type: "Cl", x: 1.18, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }
      ]
    }
  },
  {
    id: "NaF",
    formula: "NaF",
    name: "フッ化ナトリウム (Sodium Fluoride)",
    geometry: "直線構造 (2原子イオン対 / 結合長 1.93 Å)",
    signature: "F(Na-1)|Na(F-1)",
    desc: "ナトリウムとフッ素からなる無色のイオン化合物だ。歯のエナメル質を強化する作用があるため歯磨き粉に配合されるほか、工業的なフッ素化剤としても利用される。",
    model3D: {
      atoms: [
        { type: "Na", x: -0.965, y: 0.0, z: 0.0 },
        { type: "F", x: 0.965, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }
      ]
    }
  },
  {
    id: "NaBr",
    formula: "NaBr",
    name: "臭化ナトリウム (Sodium Bromide)",
    geometry: "直線構造 (2原子イオン対 / 結合長 2.50 Å)",
    signature: "Br(Na-1)|Na(Br-1)",
    desc: "塩化ナトリウムに似た白色の結晶性粉末だ。水によく溶け、写真乳剤の原料や有機合成における臭素源、油田掘削用の高密度塩水などに用いられる。",
    model3D: {
      atoms: [
        { type: "Na", x: -1.25, y: 0.0, z: 0.0 },
        { type: "Br", x: 1.25, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }
      ]
    }
  },
  {
    id: "NaI",
    formula: "NaI",
    name: "ヨウ化ナトリウム (Sodium Iodide)",
    geometry: "直線構造 (2原子イオン対 / 結合長 2.71 Å)",
    signature: "I(Na-1)|Na(I-1)",
    desc: "吸湿性の高い白色のイオン結晶だ。タリウムを微量添加した結晶は放射線検出用のシンチレーターとして使われ、有機化学ではフィンケルシュタイン反応の試薬として知られる。",
    model3D: {
      atoms: [
        { type: "Na", x: -1.355, y: 0.0, z: 0.0 },
        { type: "I", x: 1.355, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }
      ]
    }
  },
  {
    id: "NaH",
    formula: "NaH",
    name: "水素化ナトリウム (Sodium Hydride)",
    geometry: "直線構造 (2原子イオン対 / 結合長 1.89 Å)",
    signature: "H(Na-1)|Na(H-1)",
    desc: "ナトリウムと水素からなる塩型水素化物だ。水と激しく反応して水素ガスを発生するため、有機合成では強力な脱プロトン化試薬（強塩基）として扱われる。",
    model3D: {
      atoms: [
        { type: "Na", x: -0.945, y: 0.0, z: 0.0 },
        { type: "H", x: 0.945, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }
      ]
    }
  },
{
    id: "NaOH",
    formula: "NaOH",
    name: "水酸化ナトリウム (Sodium Hydroxide)",
    geometry: "直線構造 (気相モノマー / Na-O 1.95 Å, O-H 0.96 Å)",
    signature: "H(O-1)|Na(O-1)|O(H-1,Na-1)",
    desc: "苛性ソーダとも呼ばれる代表的な強塩基だ。空気中の水分や二酸化炭素を吸収しやすい潮解性を持ち、石鹸の製造や化学工業の中和剤・試薬として不可欠な物質である。",
    model3D: {
      atoms: [
        { type: "Na", x: -1.95, y: 0.0, z: 0.0 },
        { type: "O", x: 0.0, y: 0.0, z: 0.0 },
        { type: "H", x: 0.96, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "Na2O",
    formula: "Na2O",
    name: "酸化ナトリウム (Sodium Oxide)",
    geometry: "直線構造 (対称型 / Na-O 1.95 Å)",
    signature: "Na(O-1)|Na(O-1)|O(Na-1,Na-1)",
    desc: "ナトリウムの塩基性酸化物だ。水と激しく反応して水酸化ナトリウムを生成する性質を持ち、ソーダ石灰ガラスやセラミックスの融剤として重要な役割を果たす。",
    model3D: {
      atoms: [
        { type: "Na", x: -1.95, y: 0.0, z: 0.0 },
        { type: "O", x: 0.0, y: 0.0, z: 0.0 },
        { type: "Na", x: 1.95, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "Na2O2",
    formula: "Na2O2",
    name: "過酸化ナトリウム (Sodium Peroxide)",
    geometry: "トランス折れ曲がり構造 (O-O 1.49 Å, Na-O 2.00 Å)",
    signature: "Na(O-1)|Na(O-1)|O(Na-1,O-1)|O(Na-1,O-1)",
    desc: "酸素-酸素単結合（ペルオキシ基）を持つ淡黄色の強力な酸化剤だ。二酸化炭素を吸収して酸素を放出する性質があるため、潜水艦や宇宙船の空気再生剤としても利用される。",
    model3D: {
      atoms: [
        { type: "Na", x: -1.26, y: 1.93, z: 0.0 },
        { type: "O", x: -0.745, y: 0.0, z: 0.0 },
        { type: "O", x: 0.745, y: 0.0, z: 0.0 },
        { type: "Na", x: 1.26, y: -1.93, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 1 }
      ]
    }
  },
  {
    id: "Na2S",
    formula: "Na2S",
    name: "硫化ナトリウム (Sodium Sulfide)",
    geometry: "折れ線構造 (結合角 約115度 / Na-S 2.45 Å)",
    signature: "Na(S-1)|Na(S-1)|S(Na-1,Na-1)",
    desc: "水に溶けて強いアルカリ性を示す硫化物だ。製紙業のクラフトパルプ製造工程や、皮革の脱毛処理、重金属イオンの沈殿除去剤など工業分野で幅広く使われる。",
    model3D: {
      atoms: [
        { type: "Na", x: -2.07, y: -0.67, z: 0.0 },
        { type: "S", x: 0.0, y: 0.65, z: 0.0 },
        { type: "Na", x: 2.07, y: -0.67, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "NaHS",
    formula: "NaHS",
    name: "硫化水素ナトリウム (Sodium Hydrosulfide)",
    geometry: "折れ線構造 (結合角 約90度 / Na-S 2.45 Å, S-H 1.34 Å)",
    signature: "H(S-1)|Na(S-1)|S(H-1,Na-1)",
    desc: "硫化水素の水素1つをナトリウムで置換した酸性塩だ。有機合成におけるチオール合成試薬や、鉱石の浮遊選鉱剤、廃水中の重金属処理剤として利用される。",
    model3D: {
      atoms: [
        { type: "Na", x: -2.38, y: -0.08, z: 0.0 },
        { type: "S", x: 0.0, y: 0.50, z: 0.0 },
        { type: "H", x: 0.32, y: -0.80, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 }
      ]
    }
  },
{
    id: "NaHCO3",
    formula: "NaHCO3",
    name: "炭酸水素ナトリウム (Sodium Bicarbonate)",
    geometry: "平面三角形炭酸骨格 (Na-O-C(=O)-OH)",
    signature: "C(O-1,O-1,O-2)|H(O-1)|Na(O-1)|O(C-1,H-1)|O(C-1,Na-1)|O(C-2)",
    desc: "重曹として広く知られる白色の粉末だ。加熱や酸との反応で二酸化炭素を発生するため、ベーキングパウダーや胃腸薬、掃除用の弱アルカリ洗浄剤として身近に使われる。",
    model3D: {
      atoms: [
        { type: "Na", x: -2.90, y: -0.50, z: 0.0 },
        { type: "O", x: -1.18, y: -0.68, z: 0.0 },
        { type: "C", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: 0.0, y: 1.22, z: 0.0 },
        { type: "O", x: 1.18, y: -0.68, z: 0.0 },
        { type: "H", x: 1.95, y: -0.10, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 2, to: 4, order: 1 },
        { from: 4, to: 5, order: 1 }
      ]
    }
  },
  {
    id: "Na2CO3",
    formula: "Na2CO3",
    name: "炭酸ナトリウム (Sodium Carbonate)",
    geometry: "平面三角形炭酸骨格 (Na-O-C(=O)-O-Na)",
    signature: "C(O-1,O-1,O-2)|Na(O-1)|Na(O-1)|O(C-1,Na-1)|O(C-1,Na-1)|O(C-2)",
    desc: "ソーダ灰とも呼ばれる代表的な工業用アルカリだ。水に溶けて強い塩基性を示し、板ガラスの製造原料や洗剤、水軟化剤として世界中で大量に生産されている。",
    model3D: {
      atoms: [
        { type: "Na", x: -2.90, y: -0.50, z: 0.0 },
        { type: "O", x: -1.18, y: -0.68, z: 0.0 },
        { type: "C", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: 0.0, y: 1.22, z: 0.0 },
        { type: "O", x: 1.18, y: -0.68, z: 0.0 },
        { type: "Na", x: 2.90, y: -0.50, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 2, to: 4, order: 1 },
        { from: 4, to: 5, order: 1 }
      ]
    }
  },
  {
    id: "NaClO",
    formula: "NaClO",
    name: "次亜塩素酸ナトリウム (Sodium Hypochlorite)",
    geometry: "折れ線構造 (Na-O-Cl / 結合角 約105度)",
    signature: "Cl(O-1)|Na(O-1)|O(Cl-1,Na-1)",
    desc: "塩素系漂白剤や水道水の殺菌剤として利用される酸化剤だ。強力な酸化作用により色素の分解や殺菌を行うが、酸性の洗剤と混ぜると塩素ガスが発生するため注意が必要である。",
    model3D: {
      atoms: [
        { type: "Na", x: -1.60, y: -0.60, z: 0.0 },
        { type: "O", x: 0.0, y: 0.50, z: 0.0 },
        { type: "Cl", x: 1.40, y: -0.45, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "NaCN",
    formula: "NaCN",
    name: "シアン化ナトリウム (Sodium Cyanide)",
    geometry: "直線構造 (Na-C≡N / 三重結合)",
    signature: "C(N-3,Na-1)|N(C-3)|Na(C-1)",
    desc: "青酸ソーダとも呼ばれる白色の結晶だ。金や銀と安定な錯イオンを形成するため鉱業の精錬に用いられるほか、有機合成におけるニトリル化試薬としても知られる。",
    model3D: {
      atoms: [
        { type: "Na", x: -2.20, y: 0.0, z: 0.0 },
        { type: "C", x: 0.0, y: 0.0, z: 0.0 },
        { type: "N", x: 1.16, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 3 }
      ]
    }
  },
  {
    id: "NaNH2",
    formula: "NaNH2",
    name: "ナトリウムアミド (Sodium Amide)",
    geometry: "平面・三角錐型アミド構造 (Na-NH2)",
    signature: "H(N-1)|H(N-1)|N(H-1,H-1,Na-1)|Na(N-1)",
    desc: "アンモニアの水素1つをナトリウムで置換した極めて強い塩基だ。有機化学では末端アルキンの脱プロトン化や、インジゴ染料の工業合成などに利用される。",
    model3D: {
      atoms: [
        { type: "Na", x: -2.15, y: 0.0, z: 0.0 },
        { type: "N", x: 0.0, y: 0.0, z: 0.0 },
        { type: "H", x: 0.55, y: 0.85, z: 0.0 },
        { type: "H", x: 0.55, y: -0.85, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 1, to: 3, order: 1 }
      ]
    }
  },
{
    id: "CH3ONa",
    formula: "CH3ONa",
    name: "ナトリウムメトキシド (Sodium Methoxide)",
    geometry: "四面体メチル基＋アルコキシド構造 (CH3-O-Na)",
    signature: "C(H-1,H-1,H-1,O-1)|H(C-1)|H(C-1)|H(C-1)|Na(O-1)|O(C-1,Na-1)",
    desc: "メタノールのヒドロキシ基の水素をナトリウムで置換した強塩基だ。有機合成における脱プロトン化やウィリアムソンエーテル合成、バイオディーゼル製造の触媒として広く用いられる。",
    model3D: {
      atoms: [
        { type: "C", x: -1.42, y: 0.0, z: 0.0 },
        { type: "O", x: 0.0, y: 0.0, z: 0.0 },
        { type: "Na", x: 1.95, y: 0.0, z: 0.0 },
        { type: "H", x: -1.78, y: 1.03, z: 0.0 },
        { type: "H", x: -1.78, y: -0.51, z: 0.89 },
        { type: "H", x: -1.78, y: -0.51, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 }
      ]
    }
  },
  {
    id: "C2H5ONa",
    formula: "C2H5ONa",
    name: "ナトリウムエトキシド (Sodium Ethoxide)",
    geometry: "ジグザグ鎖状アルコキシド構造 (CH3-CH2-O-Na)",
    signature: "C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,O-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|Na(O-1)|O(C-1,Na-1)",
    desc: "エタノールと金属ナトリウムの反応で得られる代表的なアルコキシド強塩基だ。クライゼン縮合やマロン酸エステル合成など、有機化学の炭素-炭素結合形成反応の定番試薬である。",
    model3D: {
      atoms: [
        { type: "C", x: -2.65, y: -0.50, z: 0.0 },
        { type: "C", x: -1.32, y: 0.25, z: 0.0 },
        { type: "O", x: 0.0, y: -0.25, z: 0.0 },
        { type: "Na", x: 1.90, y: 0.15, z: 0.0 },
        { type: "H", x: -3.48, y: 0.20, z: 0.0 },
        { type: "H", x: -2.72, y: -1.13, z: 0.89 },
        { type: "H", x: -2.72, y: -1.13, z: -0.89 },
        { type: "H", x: -1.25, y: 0.88, z: 0.89 },
        { type: "H", x: -1.25, y: 0.88, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 1, to: 7, order: 1 },
        { from: 1, to: 8, order: 1 }
      ]
    }
  },
  {
    id: "HCOONa",
    formula: "HCOONa",
    name: "ギ酸ナトリウム (Sodium Formate)",
    geometry: "平面三角形カルボキシラート構造 (H-C(=O)-O-Na)",
    signature: "C(H-1,O-1,O-2)|H(C-1)|Na(O-1)|O(C-1,Na-1)|O(C-2)",
    desc: "最も単純なカルボン酸塩であるギ酸のナトリウム塩だ。皮革のなめし工程や染色助剤、さらに滑走路などで金属を腐食させにくい環境に優しい融雪剤としても利用される。",
    model3D: {
      atoms: [
        { type: "C", x: -0.30, y: 0.0, z: 0.0 },
        { type: "O", x: -0.30, y: 1.22, z: 0.0 },
        { type: "O", x: 0.88, y: -0.68, z: 0.0 },
        { type: "Na", x: 2.65, y: -0.25, z: 0.0 },
        { type: "H", x: -1.25, y: -0.55, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 1 },
        { from: 2, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "CH3COONa",
    formula: "CH3COONa",
    name: "酢酸ナトリウム (Sodium Acetate)",
    geometry: "四面体メチル基＋平面カルボキシラート構造 (CH3-C(=O)-O-Na)",
    signature: "C(C-1,H-1,H-1,H-1)|C(C-1,O-1,O-2)|H(C-1)|H(C-1)|H(C-1)|Na(O-1)|O(C-1,Na-1)|O(C-2)",
    desc: "酢酸と水酸化ナトリウムの中和で得られる白色結晶だ。過冷却状態から結晶化する際に大きな潜熱を放出するため、繰り返し使えるエコカイロ（ホットパック）の主成分として有名である。",
    model3D: {
      atoms: [
        { type: "C", x: -1.80, y: 0.0, z: 0.0 },
        { type: "C", x: -0.30, y: 0.0, z: 0.0 },
        { type: "O", x: 0.30, y: 1.08, z: 0.0 },
        { type: "O", x: 0.35, y: -1.15, z: 0.0 },
        { type: "Na", x: 2.25, y: -1.15, z: 0.0 },
        { type: "H", x: -2.16, y: 1.03, z: 0.0 },
        { type: "H", x: -2.16, y: -0.51, z: 0.89 },
        { type: "H", x: -2.16, y: -0.51, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 2 },
        { from: 1, to: 3, order: 1 },
        { from: 3, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 0, to: 7, order: 1 }
      ]
    }
  },
  {
    id: "C6H5ONa",
    formula: "C6H5ONa",
    name: "ナトリウムフェノキシド (Sodium Phenoxide)",
    geometry: "平面芳香環＋フェノキシド構造 (C6H5-O-Na)",
    signature: "C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,O-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|Na(O-1)|O(C-1,Na-1)",
    desc: "フェノールと水酸化ナトリウムの中和で生じる塩だ。二酸化炭素と高温高圧で反応させるコルベ・シュミット反応の原料となり、アスピリンの前駆体であるサリチル酸の工業合成に使われる。",
    model3D: {
      atoms: [
        { type: "C", x: 0.70, y: 0.0, z: 0.0 },
        { type: "C", x: 0.0, y: 1.21, z: 0.0 },
        { type: "C", x: -1.40, y: 1.21, z: 0.0 },
        { type: "C", x: -2.10, y: 0.0, z: 0.0 },
        { type: "C", x: -1.40, y: -1.21, z: 0.0 },
        { type: "C", x: 0.0, y: -1.21, z: 0.0 },
        { type: "O", x: 2.06, y: 0.0, z: 0.0 },
        { type: "Na", x: 4.01, y: 0.0, z: 0.0 },
        { type: "H", x: 0.54, y: 2.15, z: 0.0 },
        { type: "H", x: -1.94, y: 2.15, z: 0.0 },
        { type: "H", x: -3.19, y: 0.0, z: 0.0 },
        { type: "H", x: -1.94, y: -2.15, z: 0.0 },
        { type: "H", x: 0.54, y: -2.15, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 6, to: 7, order: 1 },
        { from: 1, to: 8, order: 1 },
        { from: 2, to: 9, order: 1 },
        { from: 3, to: 10, order: 1 },
        { from: 4, to: 11, order: 1 },
        { from: 5, to: 12, order: 1 }
      ]
    }
  },
  {
    id: "C6H5COONa",
    formula: "C6H5COONa",
    name: "安息香酸ナトリウム (Sodium Benzoate)",
    geometry: "平面芳香環＋カルボキシラート構造 (C6H5-C(=O)-O-Na)",
    signature: "C(C-1,C-1,C-2)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,O-1,O-2)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|Na(O-1)|O(C-1,Na-1)|O(C-2)",
    desc: "安息香酸のナトリウム塩で、水溶性に優れた白色粉末だ。酸性条件下で強い静菌作用を示すため、清涼飲料水や調味料などの食品保存料として世界中で広く利用されている。",
    model3D: {
      atoms: [
        { type: "C", x: 0.40, y: 0.0, z: 0.0 },
        { type: "C", x: -0.30, y: 1.21, z: 0.0 },
        { type: "C", x: -1.70, y: 1.21, z: 0.0 },
        { type: "C", x: -2.40, y: 0.0, z: 0.0 },
        { type: "C", x: -1.70, y: -1.21, z: 0.0 },
        { type: "C", x: -0.30, y: -1.21, z: 0.0 },
        { type: "C", x: 1.88, y: 0.0, z: 0.0 },
        { type: "O", x: 2.50, y: 1.08, z: 0.0 },
        { type: "O", x: 2.55, y: -1.15, z: 0.0 },
        { type: "Na", x: 4.45, y: -1.15, z: 0.0 },
        { type: "H", x: 0.24, y: 2.15, z: 0.0 },
        { type: "H", x: -2.24, y: 2.15, z: 0.0 },
        { type: "H", x: -3.49, y: 0.0, z: 0.0 },
        { type: "H", x: -2.24, y: -2.15, z: 0.0 },
        { type: "H", x: 0.24, y: -2.15, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 6, to: 7, order: 2 },
        { from: 6, to: 8, order: 1 },
        { from: 8, to: 9, order: 1 },
        { from: 1, to: 10, order: 1 },
        { from: 2, to: 11, order: 1 },
        { from: 3, to: 12, order: 1 },
        { from: 4, to: 13, order: 1 },
        { from: 5, to: 14, order: 1 }
      ]
    }
  },

{
    id: "MgCl2",
    formula: "MgCl2",
    name: "塩化マグネシウム (Magnesium Chloride)",
    geometry: "直線構造 (結合角 180度 / Mg-Cl 2.18 Å)",
    signature: "Cl(Mg-1)|Cl(Mg-1)|Mg(Cl-1,Cl-1)",
    desc: "海水中に多く含まれ、豆腐を固める「にがり」の主成分として知られる塩だ。金属マグネシウムの電解精錬の原料や、道路の凍結防止剤・防塵剤としても広く使われる。",
    model3D: {
      atoms: [
        { type: "Mg", x: 0.0, y: 0.0, z: 0.0 },
        { type: "Cl", x: -2.18, y: 0.0, z: 0.0 },
        { type: "Cl", x: 2.18, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "MgF2",
    formula: "MgF2",
    name: "フッ化マグネシウム (Magnesium Fluoride)",
    geometry: "直線構造 (結合角 180度 / Mg-F 1.77 Å)",
    signature: "F(Mg-1)|F(Mg-1)|Mg(F-1,F-1)",
    desc: "屈折率が低く紫外線から赤外線まで幅広い波長の光を透過する白色結晶だ。カメラレンズや光学機器の反射防止コーティング材（ARコート）として欠かせない材料である。",
    model3D: {
      atoms: [
        { type: "Mg", x: 0.0, y: 0.0, z: 0.0 },
        { type: "F", x: -1.77, y: 0.0, z: 0.0 },
        { type: "F", x: 1.77, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "MgBr2",
    formula: "MgBr2",
    name: "臭化マグネシウム (Magnesium Bromide)",
    geometry: "直線構造 (結合角 180度 / Mg-Br 2.34 Å)",
    signature: "Br(Mg-1)|Br(Mg-1)|Mg(Br-1,Br-1)",
    desc: "吸湿性の高い白色のイオン結晶だ。有機化学では温和なルイス酸触媒として利用されるほか、グリニャール試薬の調製過程や平衡反応（シュレンク平衡）にも深く関わる。",
    model3D: {
      atoms: [
        { type: "Mg", x: 0.0, y: 0.0, z: 0.0 },
        { type: "Br", x: -2.34, y: 0.0, z: 0.0 },
        { type: "Br", x: 2.34, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "MgI2",
    formula: "MgI2",
    name: "ヨウ化マグネシウム (Magnesium Iodide)",
    geometry: "直線構造 (結合角 180度 / Mg-I 2.52 Å)",
    signature: "I(Mg-1)|I(Mg-1)|Mg(I-1,I-1)",
    desc: "マグネシウムとヨウ素からなる白色の結晶性粉末だ。水やアルコールによく溶け、有機合成におけるルイス酸試薬や、特定の環化・開環反応の促進剤として用いられる。",
    model3D: {
      atoms: [
        { type: "Mg", x: 0.0, y: 0.0, z: 0.0 },
        { type: "I", x: -2.52, y: 0.0, z: 0.0 },
        { type: "I", x: 2.52, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "MgH2",
    formula: "MgH2",
    name: "水素化マグネシウム (Magnesium Hydride)",
    geometry: "直線構造 (結合角 180度 / Mg-H 1.72 Å)",
    signature: "H(Mg-1)|H(Mg-1)|Mg(H-1,H-1)",
    desc: "重量あたりの水素貯蔵密度が非常に高い金属水素化物だ。加熱によって可逆的に水素を放出・吸収できるため、次世代の水素エネルギー貯蔵材料として研究が進められている。",
    model3D: {
      atoms: [
        { type: "Mg", x: 0.0, y: 0.0, z: 0.0 },
        { type: "H", x: -1.72, y: 0.0, z: 0.0 },
        { type: "H", x: 1.72, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
{
    id: "MgO",
    formula: "MgO",
    name: "酸化マグネシウム (Magnesium Oxide)",
    geometry: "直線構造 (2原子 / Mg=O 1.75 Å)",
    signature: "Mg(O-2)|O(Mg-2)",
    desc: "苦土とも呼ばれる高融点の白色酸化物だ。極めて高い耐熱性を持つため製鉄炉の耐火レンガに使われるほか、穏やかな塩基性を活かして胃薬（制酸剤）や緩下剤にも広く用いられる。",
    model3D: {
      atoms: [
        { type: "Mg", x: -0.875, y: 0.0, z: 0.0 },
        { type: "O", x: 0.875, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 }
      ]
    }
  },
  {
    id: "Mg(OH)2",
    formula: "Mg(OH)2",
    name: "水酸化マグネシウム (Magnesium Hydroxide)",
    geometry: "直線構造 (気相モノマー / H-O-Mg-O-H)",
    signature: "H(O-1)|H(O-1)|Mg(O-1,O-1)|O(H-1,Mg-1)|O(H-1,Mg-1)",
    desc: "水に難溶性の白色粉末で、懸濁液は「マグネシア乳」と呼ばれる。加熱すると吸熱分解して水蒸気を放出するため、ハロゲンを含まない安全なプラスチック用難燃剤として重宝される。",
    model3D: {
      atoms: [
        { type: "Mg", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: -1.80, y: 0.0, z: 0.0 },
        { type: "O", x: 1.80, y: 0.0, z: 0.0 },
        { type: "H", x: -2.76, y: 0.0, z: 0.0 },
        { type: "H", x: 2.76, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "MgS",
    formula: "MgS",
    name: "硫化マグネシウム (Magnesium Sulfide)",
    geometry: "直線構造 (2原子 / Mg=S 2.14 Å)",
    signature: "Mg(S-2)|S(Mg-2)",
    desc: "マグネシウムと硫黄からなる無機化合物だ。バンドギャップの広い半導体としての性質を持ち、青緑色LEDや蛍光体材料の研究対象となるほか、製鋼工程の脱硫反応でも生成する。",
    model3D: {
      atoms: [
        { type: "Mg", x: -1.07, y: 0.0, z: 0.0 },
        { type: "S", x: 1.07, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 }
      ]
    }
  },
  {
    id: "MgO2",
    formula: "MgO2",
    name: "過酸化マグネシウム (Magnesium Peroxide)",
    geometry: "平面3員環構造 (Mg-O-O ペルオキシ環)",
    signature: "Mg(O-1,O-1)|O(Mg-1,O-1)|O(Mg-1,O-1)",
    desc: "水と反応してゆっくりと酸素を放出する無臭の白色粉末だ。持続的な酸素供給源として、土壌や地下水のバイオレメディエーション（微生物による浄化）や養殖池の酸素補給に使われる。",
    model3D: {
      atoms: [
        { type: "Mg", x: 0.0, y: 1.25, z: 0.0 },
        { type: "O", x: -0.745, y: -0.50, z: 0.0 },
        { type: "O", x: 0.745, y: -0.50, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "MgCO3",
    formula: "MgCO3",
    name: "炭酸マグネシウム (Magnesium Carbonate)",
    geometry: "平面4員環炭酸塩構造 (Mg-O-C(=O)-O-)",
    signature: "C(O-1,O-1,O-2)|Mg(O-1,O-1)|O(C-1,Mg-1)|O(C-1,Mg-1)|O(C-2)",
    desc: "天然には菱苦土鉱（マグネサイト）として産出する白色粉末だ。吸湿性と摩擦調整作用に優れるため、体操競技やボルダリング、ウェイトリフティングの滑り止めチョークとして定番である。",
    model3D: {
      atoms: [
        { type: "C", x: 0.0, y: 0.30, z: 0.0 },
        { type: "O", x: 0.0, y: 1.52, z: 0.0 },
        { type: "O", x: -1.12, y: -0.45, z: 0.0 },
        { type: "O", x: 1.12, y: -0.45, z: 0.0 },
        { type: "Mg", x: 0.0, y: -1.95, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 3, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "Mg(CN)2",
    formula: "Mg(CN)2",
    name: "シアン化マグネシウム (Magnesium Cyanide)",
    geometry: "直線構造 (N≡C-Mg-C≡N / 三重結合)",
    signature: "C(Mg-1,N-3)|C(Mg-1,N-3)|Mg(C-1,C-1)|N(C-3)|N(C-3)",
    desc: "マグネシウムに2つのシアノ基が結合した直線型分子だ。水や酸と反応してシアン化水素を生じる強い毒性を持つため厳重な管理が必要だが、無機錯体化学の基準構造として知られる。",
    model3D: {
      atoms: [
        { type: "Mg", x: 0.0, y: 0.0, z: 0.0 },
        { type: "C", x: -2.05, y: 0.0, z: 0.0 },
        { type: "N", x: -3.21, y: 0.0, z: 0.0 },
        { type: "C", x: 2.05, y: 0.0, z: 0.0 },
        { type: "N", x: 3.21, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 3 },
        { from: 0, to: 3, order: 1 },
        { from: 3, to: 4, order: 3 }
      ]
    }
  },
{
    id: "CH3MgBr",
    formula: "CH3MgBr",
    name: "臭化メチルマグネシウム (Methylmagnesium Bromide)",
    geometry: "四面体メチル基＋直線Mg-Br構造 (CH3-Mg-Br)",
    signature: "Br(Mg-1)|C(H-1,H-1,H-1,Mg-1)|H(C-1)|H(C-1)|H(C-1)|Mg(Br-1,C-1)",
    desc: "最も代表的なグリニャール試薬だ。炭素-マグネシウム結合の強い分極によりメチル基が求核剤として働き、カルボニル化合物と反応して新しい炭素-炭素結合を形成する。",
    model3D: {
      atoms: [
        { type: "C", x: -2.10, y: 0.0, z: 0.0 },
        { type: "Mg", x: 0.0, y: 0.0, z: 0.0 },
        { type: "Br", x: 2.34, y: 0.0, z: 0.0 },
        { type: "H", x: -2.46, y: 1.03, z: 0.0 },
        { type: "H", x: -2.46, y: -0.51, z: 0.89 },
        { type: "H", x: -2.46, y: -0.51, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 }
      ]
    }
  },
  {
    id: "CH3MgCl",
    formula: "CH3MgCl",
    name: "塩化メチルマグネシウム (Methylmagnesium Chloride)",
    geometry: "四面体メチル基＋直線Mg-Cl構造 (CH3-Mg-Cl)",
    signature: "C(H-1,H-1,H-1,Mg-1)|Cl(Mg-1)|H(C-1)|H(C-1)|H(C-1)|Mg(C-1,Cl-1)",
    desc: "塩素を含むメチル系グリニャール試薬だ。臭化メチルマグネシウムと同様に強力な求核剤・強塩基として機能し、工業的な医薬品や香料の合成で広く利用される。",
    model3D: {
      atoms: [
        { type: "C", x: -2.10, y: 0.0, z: 0.0 },
        { type: "Mg", x: 0.0, y: 0.0, z: 0.0 },
        { type: "Cl", x: 2.18, y: 0.0, z: 0.0 },
        { type: "H", x: -2.46, y: 1.03, z: 0.0 },
        { type: "H", x: -2.46, y: -0.51, z: 0.89 },
        { type: "H", x: -2.46, y: -0.51, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 }
      ]
    }
  },
  {
    id: "C2H5MgBr",
    formula: "C2H5MgBr",
    name: "臭化エチルマグネシウム (Ethylmagnesium Bromide)",
    geometry: "ジグザグエチル鎖＋直線Mg-Br構造 (CH3-CH2-Mg-Br)",
    signature: "Br(Mg-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,Mg-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|Mg(Br-1,C-1)",
    desc: "ブロモエタンと金属マグネシウムから容易に調製できる定番のグリニャール試薬だ。有機合成の実験室において、エチル基の導入や強塩基としての脱プロトン化に頻用される。",
    model3D: {
      atoms: [
        { type: "C", x: -3.20, y: -0.55, z: 0.0 },
        { type: "C", x: -1.85, y: 0.15, z: 0.0 },
        { type: "Mg", x: 0.15, y: 0.0, z: 0.0 },
        { type: "Br", x: 2.49, y: -0.15, z: 0.0 },
        { type: "H", x: -4.02, y: 0.16, z: 0.0 },
        { type: "H", x: -3.28, y: -1.18, z: 0.89 },
        { type: "H", x: -3.28, y: -1.18, z: -0.89 },
        { type: "H", x: -1.78, y: 0.78, z: 0.89 },
        { type: "H", x: -1.78, y: 0.78, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 1, to: 7, order: 1 },
        { from: 1, to: 8, order: 1 }
      ]
    }
  },
  {
    id: "C6H5MgBr",
    formula: "C6H5MgBr",
    name: "臭化フェニルマグネシウム (Phenylmagnesium Bromide)",
    geometry: "平面芳香環＋直線Mg-Br構造 (C6H5-Mg-Br)",
    signature: "Br(Mg-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,Mg-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|Mg(Br-1,C-1)",
    desc: "ブロモベンゼンとマグネシウムから得られる芳香族グリニャール試薬だ。ベンゼン環（フェニル基）を直接アルデヒドやケトンへ付加でき、トリフェニルメタノールなどの合成に用いられる。",
    model3D: {
      atoms: [
        { type: "C", x: -0.40, y: 0.0, z: 0.0 },
        { type: "C", x: -1.10, y: 1.21, z: 0.0 },
        { type: "C", x: -2.50, y: 1.21, z: 0.0 },
        { type: "C", x: -3.20, y: 0.0, z: 0.0 },
        { type: "C", x: -2.50, y: -1.21, z: 0.0 },
        { type: "C", x: -1.10, y: -1.21, z: 0.0 },
        { type: "Mg", x: 1.70, y: 0.0, z: 0.0 },
        { type: "Br", x: 4.04, y: 0.0, z: 0.0 },
        { type: "H", x: -0.56, y: 2.15, z: 0.0 },
        { type: "H", x: -3.04, y: 2.15, z: 0.0 },
        { type: "H", x: -4.29, y: 0.0, z: 0.0 },
        { type: "H", x: -3.04, y: -2.15, z: 0.0 },
        { type: "H", x: -0.56, y: -2.15, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 6, to: 7, order: 1 },
        { from: 1, to: 8, order: 1 },
        { from: 2, to: 9, order: 1 },
        { from: 3, to: 10, order: 1 },
        { from: 4, to: 11, order: 1 },
        { from: 5, to: 12, order: 1 }
      ]
    }
  },
  {
    id: "Mg(CH3)2",
    formula: "Mg(CH3)2",
    name: "ジメチルマグネシウム (Dimethylmagnesium)",
    geometry: "直線C-Mg-C骨格＋両端四面体メチル基 (CH3-Mg-CH3)",
    signature: "C(H-1,H-1,H-1,Mg-1)|C(H-1,H-1,H-1,Mg-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|Mg(C-1,C-1)",
    desc: "マグネシウムに2つのメチル基が結合した対称な有機金属化合物だ。グリニャール試薬の溶液中でシュレンク平衡によって生成し、ハロゲンを含まない強力なメチル化剤として機能する。",
    model3D: {
      atoms: [
        { type: "Mg", x: 0.0, y: 0.0, z: 0.0 },
        { type: "C", x: -2.10, y: 0.0, z: 0.0 },
        { type: "C", x: 2.10, y: 0.0, z: 0.0 },
        { type: "H", x: -2.46, y: 1.03, z: 0.0 },
        { type: "H", x: -2.46, y: -0.51, z: 0.89 },
        { type: "H", x: -2.46, y: -0.51, z: -0.89 },
        { type: "H", x: 2.46, y: -1.03, z: 0.0 },
        { type: "H", x: 2.46, y: 0.51, z: 0.89 },
        { type: "H", x: 2.46, y: 0.51, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 1, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 2, to: 6, order: 1 },
        { from: 2, to: 7, order: 1 },
        { from: 2, to: 8, order: 1 }
      ]
    }
  },
  {
    id: "Mg(OCH3)2",
    formula: "Mg(OCH3)2",
    name: "マグネシウムメトキシド (Magnesium Methoxide)",
    geometry: "対称アルコキシド構造 (CH3-O-Mg-O-CH3)",
    signature: "C(H-1,H-1,H-1,O-1)|C(H-1,H-1,H-1,O-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|Mg(O-1,O-1)|O(C-1,Mg-1)|O(C-1,Mg-1)",
    desc: "金属マグネシウムとメタノールの反応で得られる金属アルコキシドだ。有機合成の縮合触媒として使われるほか、古い酸性紙の劣化を防ぐ脱酸処理剤としても文化財保存に利用される。",
    model3D: {
      atoms: [
        { type: "Mg", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: -1.85, y: 0.0, z: 0.0 },
        { type: "O", x: 1.85, y: 0.0, z: 0.0 },
        { type: "C", x: -3.27, y: 0.0, z: 0.0 },
        { type: "C", x: 3.27, y: 0.0, z: 0.0 },
        { type: "H", x: -3.63, y: 1.03, z: 0.0 },
        { type: "H", x: -3.63, y: -0.51, z: 0.89 },
        { type: "H", x: -3.63, y: -0.51, z: -0.89 },
        { type: "H", x: 3.63, y: -1.03, z: 0.0 },
        { type: "H", x: 3.63, y: 0.51, z: 0.89 },
        { type: "H", x: 3.63, y: 0.51, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 3, to: 5, order: 1 },
        { from: 3, to: 6, order: 1 },
        { from: 3, to: 7, order: 1 },
        { from: 4, to: 8, order: 1 },
        { from: 4, to: 9, order: 1 },
        { from: 4, to: 10, order: 1 }
      ]
    }
  },
{
    id: "CaCl2",
    formula: "CaCl2",
    name: "塩化カルシウム (Calcium Chloride)",
    geometry: "直線構造 (結合角 180度 / Ca-Cl 2.51 Å)",
    signature: "Ca(Cl-1,Cl-1)|Cl(Ca-1)|Cl(Ca-1)",
    desc: "極めて高い吸湿性・潮解性を持つ白色の塩だ。押入れ用の除湿剤や実験室の乾燥剤、さらに水に溶ける際の発熱と凝固点降下を活かした道路の融雪剤として広く使われる。",
    model3D: {
      atoms: [
        { type: "Ca", x: 0.0, y: 0.0, z: 0.0 },
        { type: "Cl", x: -2.51, y: 0.0, z: 0.0 },
        { type: "Cl", x: 2.51, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "CaF2",
    formula: "CaF2",
    name: "フッ化カルシウム (Calcium Fluoride)",
    geometry: "直線構造 (結合角 180度 / Ca-F 2.10 Å)",
    signature: "Ca(F-1,F-1)|F(Ca-1)|F(Ca-1)",
    desc: "天然には蛍石（フローライト）として産出する鉱物だ。異常部分分散という優れた光学特性を持つため、高級カメラレンズや天体望遠鏡の色収差を補正するレンズ材料として重宝される。",
    model3D: {
      atoms: [
        { type: "Ca", x: 0.0, y: 0.0, z: 0.0 },
        { type: "F", x: -2.10, y: 0.0, z: 0.0 },
        { type: "F", x: 2.10, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "CaBr2",
    formula: "CaBr2",
    name: "臭化カルシウム (Calcium Bromide)",
    geometry: "直線構造 (結合角 180度 / Ca-Br 2.67 Å)",
    signature: "Br(Ca-1)|Br(Ca-1)|Ca(Br-1,Br-1)",
    desc: "水によく溶けて高密度の水溶液を作る吸湿性の白色粉末だ。主に石油・天然ガス採掘時の坑井制御用ブライン（高比重塩水）や、難燃剤・写真材料の原料として利用される。",
    model3D: {
      atoms: [
        { type: "Ca", x: 0.0, y: 0.0, z: 0.0 },
        { type: "Br", x: -2.67, y: 0.0, z: 0.0 },
        { type: "Br", x: 2.67, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "CaI2",
    formula: "CaI2",
    name: "ヨウ化カルシウム (Calcium Iodide)",
    geometry: "直線構造 (結合角 180度 / Ca-I 2.88 Å)",
    signature: "Ca(I-1,I-1)|I(Ca-1)|I(Ca-1)",
    desc: "空気中の水分や二酸化炭素を吸収しやすい無色のイオン結晶だ。写真工業の増感剤や特殊なシンチレーター結晶の母体材料、無機合成のヨウ素源として用いられる。",
    model3D: {
      atoms: [
        { type: "Ca", x: 0.0, y: 0.0, z: 0.0 },
        { type: "I", x: -2.88, y: 0.0, z: 0.0 },
        { type: "I", x: 2.88, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "CaH2",
    formula: "CaH2",
    name: "水素化カルシウム (Calcium Hydride)",
    geometry: "直線構造 (結合角 180度 / Ca-H 2.05 Å)",
    signature: "Ca(H-1,H-1)|H(Ca-1)|H(Ca-1)",
    desc: "水と反応して水素ガスを発生する灰白色の金属水素化物だ。有機化学の実験室において、アミンや炭化水素などの溶媒から微量の水分を除去する強力な乾燥剤として定番である。",
    model3D: {
      atoms: [
        { type: "Ca", x: 0.0, y: 0.0, z: 0.0 },
        { type: "H", x: -2.05, y: 0.0, z: 0.0 },
        { type: "H", x: 2.05, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
{
    id: "CaO",
    formula: "CaO",
    name: "酸化カルシウム (Calcium Oxide)",
    geometry: "直線構造 (2原子 / Ca=O 1.82 Å)",
    signature: "Ca(O-2)|O(Ca-2)",
    desc: "生石灰とも呼ばれる白色の塩基性酸化物だ。水と反応すると強い発熱を伴って水酸化カルシウムになる性質を活かし、海苔の乾燥剤や駅弁の発熱ユニット、製鉄の脱リン剤として広く使われる。",
    model3D: {
      atoms: [
        { type: "Ca", x: -0.91, y: 0.0, z: 0.0 },
        { type: "O", x: 0.91, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 }
      ]
    }
  },
  {
    id: "Ca(OH)2",
    formula: "Ca(OH)2",
    name: "水酸化カルシウム (Calcium Hydroxide)",
    geometry: "直線構造 (気相モノマー / H-O-Ca-O-H)",
    signature: "Ca(O-1,O-1)|H(O-1)|H(O-1)|O(Ca-1,H-1)|O(Ca-1,H-1)",
    desc: "消石灰として知られる白色粉末で、水溶液は二酸化炭素を検出する「石灰水」となる。酸性土壌の中和剤や漆喰の原料、こんにゃくの凝固剤など幅広い用途を持つ。",
    model3D: {
      atoms: [
        { type: "Ca", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: -2.10, y: 0.0, z: 0.0 },
        { type: "O", x: 2.10, y: 0.0, z: 0.0 },
        { type: "H", x: -3.06, y: 0.0, z: 0.0 },
        { type: "H", x: 3.06, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "CaS",
    formula: "CaS",
    name: "硫化カルシウム (Calcium Sulfide)",
    geometry: "直線構造 (2原子 / Ca=S 2.32 Å)",
    signature: "Ca(S-2)|S(Ca-2)",
    desc: "カルシウムと硫黄からなる淡黄色の無機化合物だ。微量の重金属を添加すると強い蓄光性（リン光）を示すため、古くから夜光塗料や蛍光体の母体材料として研究されてきた。",
    model3D: {
      atoms: [
        { type: "Ca", x: -1.16, y: 0.0, z: 0.0 },
        { type: "S", x: 1.16, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 }
      ]
    }
  },
  {
    id: "CaO2",
    formula: "CaO2",
    name: "過酸化カルシウム (Calcium Peroxide)",
    geometry: "平面3員環構造 (Ca-O-O ペルオキシ環)",
    signature: "Ca(O-1,O-1)|O(Ca-1,O-1)|O(Ca-1,O-1)",
    desc: "水と接触すると穏やかに酸素を発生し続ける白色粉末だ。水田の稲の種もみコーティング（酸素供給）や、養殖池の水質改善、土壌浄化用の酸素発生剤として利用される。",
    model3D: {
      atoms: [
        { type: "Ca", x: 0.0, y: 1.50, z: 0.0 },
        { type: "O", x: -0.745, y: -0.50, z: 0.0 },
        { type: "O", x: 0.745, y: -0.50, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "CaCO3",
    formula: "CaCO3",
    name: "炭酸カルシウム (Calcium Carbonate)",
    geometry: "平面4員環炭酸塩構造 (Ca-O-C(=O)-O-)",
    signature: "C(O-1,O-1,O-2)|Ca(O-1,O-1)|O(C-1,Ca-1)|O(C-1,Ca-1)|O(C-2)",
    desc: "石灰石、大理石、貝殻、卵の殻などの主成分として自然界に極めて豊富に存在する。セメントやガラスの原料、紙の填料、チョークなど産業と生活のあらゆる場面を支えている。",
    model3D: {
      atoms: [
        { type: "C", x: 0.0, y: 0.35, z: 0.0 },
        { type: "O", x: 0.0, y: 1.57, z: 0.0 },
        { type: "O", x: -1.12, y: -0.40, z: 0.0 },
        { type: "O", x: 1.12, y: -0.40, z: 0.0 },
        { type: "Ca", x: 0.0, y: -2.25, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 3, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "CaC2",
    formula: "CaC2",
    name: "炭化カルシウム (Calcium Carbide)",
    geometry: "平面3員環構造 (Ca と C≡C の環状結合)",
    signature: "C(C-3,Ca-1)|C(C-3,Ca-1)|Ca(C-1,C-1)",
    desc: "カーバイドの名で知られる工業原料だ。水と反応して可燃性のアセチレンガスを発生するため、かつては鉱山や夜店のカーバイドランプに使われ、現在も製鉄の脱硫剤や化学合成に用いられる。",
    model3D: {
      atoms: [
        { type: "Ca", x: 0.0, y: 1.65, z: 0.0 },
        { type: "C", x: -0.60, y: -0.55, z: 0.0 },
        { type: "C", x: 0.60, y: -0.55, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 2, order: 3 }
      ]
    }
  },
  {
    id: "Ca(CN)2",
    formula: "Ca(CN)2",
    name: "シアン化カルシウム (Calcium Cyanide)",
    geometry: "直線構造 (N≡C-Ca-C≡N / 三重結合)",
    signature: "C(Ca-1,N-3)|C(Ca-1,N-3)|Ca(C-1,C-1)|N(C-3)|N(C-3)",
    desc: "黒色シアン化物とも呼ばれる無機塩だ。金鉱石から金を浸出・回収するシアン化法（青化法）において、シアン化ナトリウムの代替試薬として鉱業分野で利用される。",
    model3D: {
      atoms: [
        { type: "Ca", x: 0.0, y: 0.0, z: 0.0 },
        { type: "C", x: -2.35, y: 0.0, z: 0.0 },
        { type: "N", x: -3.51, y: 0.0, z: 0.0 },
        { type: "C", x: 2.35, y: 0.0, z: 0.0 },
        { type: "N", x: 3.51, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 3 },
        { from: 0, to: 3, order: 1 },
        { from: 3, to: 4, order: 3 }
      ]
    }
  },
{
    id: "Ca(HCOO)2",
    formula: "Ca(HCOO)2",
    name: "ギ酸カルシウム (Calcium Formate)",
    geometry: "対称カルボキシラート構造 (H-C(=O)-O-Ca-O-C(=O)-H)",
    signature: "C(H-1,O-1,O-2)|C(H-1,O-1,O-2)|Ca(O-1,O-1)|H(C-1)|H(C-1)|O(C-1,Ca-1)|O(C-1,Ca-1)|O(C-2)|O(C-2)",
    desc: "ギ酸のカルシウム塩で、白色の結晶性粉末だ。セメントの硬化を促進するコンクリート混和剤として建設分野で広く使われるほか、家畜用飼料の保存料や酸性化剤としても利用される。",
    model3D: {
      atoms: [
        { type: "Ca", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: -2.10, y: 0.0, z: 0.0 },
        { type: "O", x: 2.10, y: 0.0, z: 0.0 },
        { type: "C", x: -3.28, y: 0.68, z: 0.0 },
        { type: "C", x: 3.28, y: -0.68, z: 0.0 },
        { type: "O", x: -3.28, y: 1.90, z: 0.0 },
        { type: "O", x: 3.28, y: -1.90, z: 0.0 },
        { type: "H", x: -4.23, y: 0.13, z: 0.0 },
        { type: "H", x: 4.23, y: -0.13, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 3, to: 5, order: 2 },
        { from: 4, to: 6, order: 2 },
        { from: 3, to: 7, order: 1 },
        { from: 4, to: 8, order: 1 }
      ]
    }
  },
  {
    id: "Ca(CH3COO)2",
    formula: "Ca(CH3COO)2",
    name: "酢酸カルシウム (Calcium Acetate)",
    geometry: "対称アセタート構造 (CH3-C(=O)-O-Ca-O-C(=O)-CH3)",
    signature: "C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|C(C-1,O-1,O-2)|C(C-1,O-1,O-2)|Ca(O-1,O-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|O(C-1,Ca-1)|O(C-1,Ca-1)|O(C-2)|O(C-2)",
    desc: "酢酸のカルシウム塩だ。食品の安定剤やカルシウム強化剤として使われるほか、医療分野では腎不全患者の血中リン濃度を下げるリン吸着薬としても利用されている。",
    model3D: {
      atoms: [
        { type: "Ca", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: -2.10, y: 0.0, z: 0.0 },
        { type: "O", x: 2.10, y: 0.0, z: 0.0 },
        { type: "C", x: -3.28, y: 0.68, z: 0.0 },
        { type: "C", x: 3.28, y: -0.68, z: 0.0 },
        { type: "O", x: -3.28, y: 1.90, z: 0.0 },
        { type: "O", x: 3.28, y: -1.90, z: 0.0 },
        { type: "C", x: -4.58, y: -0.07, z: 0.0 },
        { type: "C", x: 4.58, y: 0.07, z: 0.0 },
        { type: "H", x: -5.42, y: 0.63, z: 0.0 },
        { type: "H", x: -4.64, y: -0.70, z: 0.89 },
        { type: "H", x: -4.64, y: -0.70, z: -0.89 },
        { type: "H", x: 5.42, y: -0.63, z: 0.0 },
        { type: "H", x: 4.64, y: 0.70, z: 0.89 },
        { type: "H", x: 4.64, y: 0.70, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 3, to: 5, order: 2 },
        { from: 4, to: 6, order: 2 },
        { from: 3, to: 7, order: 1 },
        { from: 4, to: 8, order: 1 },
        { from: 7, to: 9, order: 1 },
        { from: 7, to: 10, order: 1 },
        { from: 7, to: 11, order: 1 },
        { from: 8, to: 12, order: 1 },
        { from: 8, to: 13, order: 1 },
        { from: 8, to: 14, order: 1 }
      ]
    }
  },
  {
    id: "Ca(OCH3)2",
    formula: "Ca(OCH3)2",
    name: "カルシウムメトキシド (Calcium Methoxide)",
    geometry: "対称アルコキシド構造 (CH3-O-Ca-O-CH3)",
    signature: "C(H-1,H-1,H-1,O-1)|C(H-1,H-1,H-1,O-1)|Ca(O-1,O-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|O(C-1,Ca-1)|O(C-1,Ca-1)",
    desc: "金属カルシウムとメタノールの反応で得られる白色の金属アルコキシドだ。植物油からバイオディーゼル燃料を製造する際の固体塩基触媒として、再利用性の高さから注目されている。",
    model3D: {
      atoms: [
        { type: "Ca", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: -2.10, y: 0.0, z: 0.0 },
        { type: "O", x: 2.10, y: 0.0, z: 0.0 },
        { type: "C", x: -3.52, y: 0.0, z: 0.0 },
        { type: "C", x: 3.52, y: 0.0, z: 0.0 },
        { type: "H", x: -3.88, y: 1.03, z: 0.0 },
        { type: "H", x: -3.88, y: -0.51, z: 0.89 },
        { type: "H", x: -3.88, y: -0.51, z: -0.89 },
        { type: "H", x: 3.88, y: -1.03, z: 0.0 },
        { type: "H", x: 3.88, y: 0.51, z: 0.89 },
        { type: "H", x: 3.88, y: 0.51, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 3, to: 5, order: 1 },
        { from: 3, to: 6, order: 1 },
        { from: 3, to: 7, order: 1 },
        { from: 4, to: 8, order: 1 },
        { from: 4, to: 9, order: 1 },
        { from: 4, to: 10, order: 1 }
      ]
    }
  },
{
    id: "AlCl3",
    formula: "AlCl3",
    name: "塩化アルミニウム (Aluminum Chloride)",
    geometry: "平面三角形構造 (結合角 120度 / Al-Cl 2.06 Å)",
    signature: "Al(Cl-1,Cl-1,Cl-1)|Cl(Al-1)|Cl(Al-1)|Cl(Al-1)",
    desc: "アルミニウムと塩素からなる代表的なルイス酸だ。有機化学におけるフリーデル・クラフツ反応（芳香環のアルキル化・アシル化）の定番触媒として、石油化学や医薬品合成で広く用いられる。",
    model3D: {
      atoms: [
        { type: "Al", x: 0.0, y: 0.0, z: 0.0 },
        { type: "Cl", x: 0.0, y: 2.06, z: 0.0 },
        { type: "Cl", x: -1.78, y: -1.03, z: 0.0 },
        { type: "Cl", x: 1.78, y: -1.03, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 }
      ]
    }
  },
  {
    id: "AlF3",
    formula: "AlF3",
    name: "フッ化アルミニウム (Aluminum Fluoride)",
    geometry: "平面三角形構造 (結合角 120度 / Al-F 1.63 Å)",
    signature: "Al(F-1,F-1,F-1)|F(Al-1)|F(Al-1)|F(Al-1)",
    desc: "高い熱的安定性を持つ白色の無機化合物だ。アルミニウムを工業生産するホール・エルー法において、氷晶石の融点を下げて電解効率を高める重要な添加剤として不可欠である。",
    model3D: {
      atoms: [
        { type: "Al", x: 0.0, y: 0.0, z: 0.0 },
        { type: "F", x: 0.0, y: 1.63, z: 0.0 },
        { type: "F", x: -1.41, y: -0.82, z: 0.0 },
        { type: "F", x: 1.41, y: -0.82, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 }
      ]
    }
  },
  {
    id: "AlBr3",
    formula: "AlBr3",
    name: "臭化アルミニウム (Aluminum Bromide)",
    geometry: "平面三角形構造 (結合角 120度 / Al-Br 2.22 Å)",
    signature: "Al(Br-1,Br-1,Br-1)|Br(Al-1)|Br(Al-1)|Br(Al-1)",
    desc: "塩化アルミニウムよりもさらに強いルイス酸性を示す試薬だ。有機溶媒への溶解性が高いため、低温でのフリーデル・クラフツ反応や炭化水素の異性化触媒として利用される。",
    model3D: {
      atoms: [
        { type: "Al", x: 0.0, y: 0.0, z: 0.0 },
        { type: "Br", x: 0.0, y: 2.22, z: 0.0 },
        { type: "Br", x: -1.92, y: -1.11, z: 0.0 },
        { type: "Br", x: 1.92, y: -1.11, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 }
      ]
    }
  },
  {
    id: "AlI3",
    formula: "AlI3",
    name: "ヨウ化アルミニウム (Aluminum Iodide)",
    geometry: "平面三角形構造 (結合角 120度 / Al-I 2.45 Å)",
    signature: "Al(I-1,I-1,I-1)|I(Al-1)|I(Al-1)|I(Al-1)",
    desc: "金属アルミニウムとヨウ素の直接反応で得られる強いルイス酸だ。有機合成では特定のエーテル結合やエステル結合を選択的に開裂させる脱保護試薬として使われる。",
    model3D: {
      atoms: [
        { type: "Al", x: 0.0, y: 0.0, z: 0.0 },
        { type: "I", x: 0.0, y: 2.45, z: 0.0 },
        { type: "I", x: -2.12, y: -1.23, z: 0.0 },
        { type: "I", x: 2.12, y: -1.23, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 }
      ]
    }
  },
  {
    id: "AlH3",
    formula: "AlH3",
    name: "水素化アルミニウム (Aluminum Hydride)",
    geometry: "平面三角形構造 (結合角 120度 / Al-H 1.58 Å)",
    signature: "Al(H-1,H-1,H-1)|H(Al-1)|H(Al-1)|H(Al-1)",
    desc: "アランとも呼ばれるアルミニウムの水素化物だ。高い水素含有率と強力な還元作用を持ち、有機合成における選択的還元剤や、ロケット推進剤・水素貯蔵材料として研究されている。",
    model3D: {
      atoms: [
        { type: "Al", x: 0.0, y: 0.0, z: 0.0 },
        { type: "H", x: 0.0, y: 1.58, z: 0.0 },
        { type: "H", x: -1.37, y: -0.79, z: 0.0 },
        { type: "H", x: 1.37, y: -0.79, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 }
      ]
    }
  },
{
    id: "Al2O3",
    formula: "Al2O3",
    name: "酸化アルミニウム (Aluminum Oxide)",
    geometry: "対称直線架橋構造 (O=Al-O-Al=O / Al-O 1.68 Å)",
    signature: "Al(O-1,O-2)|Al(O-1,O-2)|O(Al-1,Al-1)|O(Al-2)|O(Al-2)",
    desc: "アルミナとも呼ばれる高硬度・高融点の白色酸化物だ。天然の単結晶はコランダムと呼ばれ、微量の不純物を含むとルビーやサファイアになるほか、研磨剤やセラミックス原料として広く使われる。",
    model3D: {
      atoms: [
        { type: "O", x: 0.0, y: 0.0, z: 0.0 },
        { type: "Al", x: -1.68, y: 0.0, z: 0.0 },
        { type: "Al", x: 1.68, y: 0.0, z: 0.0 },
        { type: "O", x: -3.28, y: 0.0, z: 0.0 },
        { type: "O", x: 3.28, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 3, order: 2 },
        { from: 2, to: 4, order: 2 }
      ]
    }
  },
  {
    id: "Al(OH)3",
    formula: "Al(OH)3",
    name: "水酸化アルミニウム (Aluminum Hydroxide)",
    geometry: "平面三角形水酸化物構造 (Al(-O-H)3 / 結合角 120度)",
    signature: "Al(O-1,O-1,O-1)|H(O-1)|H(O-1)|H(O-1)|O(Al-1,H-1)|O(Al-1,H-1)|O(Al-1,H-1)",
    desc: "酸にも強塩基にも溶ける代表的な両性水酸化物だ。胃酸を中和する制酸剤として医薬品に配合されるほか、加熱で水を放出する性質を活かしてプラスチックの難燃剤にも利用される。",
    model3D: {
      atoms: [
        { type: "Al", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: 0.0, y: 1.72, z: 0.0 },
        { type: "O", x: -1.49, y: -0.86, z: 0.0 },
        { type: "O", x: 1.49, y: -0.86, z: 0.0 },
        { type: "H", x: 0.83, y: 2.20, z: 0.0 },
        { type: "H", x: -2.32, y: -0.38, z: 0.0 },
        { type: "H", x: 1.49, y: -1.82, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 1, to: 4, order: 1 },
        { from: 2, to: 5, order: 1 },
        { from: 3, to: 6, order: 1 }
      ]
    }
  },
  {
    id: "Al2S3",
    formula: "Al2S3",
    name: "硫化アルミニウム (Aluminum Sulfide)",
    geometry: "対称直線架橋構造 (S=Al-S-Al=S / Al-S 2.15 Å)",
    signature: "Al(S-1,S-2)|Al(S-1,S-2)|S(Al-1,Al-1)|S(Al-2)|S(Al-2)",
    desc: "アルミニウムと硫黄の高温反応で得られる灰白色の固体だ。水分に対して非常に敏感で、空気中の湿気や水と速やかに加水分解して水酸化アルミニウムと硫化水素を生成する。",
    model3D: {
      atoms: [
        { type: "S", x: 0.0, y: 0.0, z: 0.0 },
        { type: "Al", x: -2.15, y: 0.0, z: 0.0 },
        { type: "Al", x: 2.15, y: 0.0, z: 0.0 },
        { type: "S", x: -4.15, y: 0.0, z: 0.0 },
        { type: "S", x: 4.15, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 3, order: 2 },
        { from: 2, to: 4, order: 2 }
      ]
    }
  },
  {
    id: "AlN",
    formula: "AlN",
    name: "窒化アルミニウム (Aluminum Nitride)",
    geometry: "直線構造 (2原子 / Al≡N 1.79 Å)",
    signature: "Al(N-3)|N(Al-3)",
    desc: "電気絶縁体でありながら金属に匹敵する極めて高い熱伝導率を持つセラミックス材料だ。その特殊な物性から、パワー半導体や高出力LEDの放熱基板・ヒートシンク材料として重宝される。",
    model3D: {
      atoms: [
        { type: "Al", x: -0.895, y: 0.0, z: 0.0 },
        { type: "N", x: 0.895, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 3 }
      ]
    }
  },
  {
    id: "AlP",
    formula: "AlP",
    name: "リン化アルミニウム (Aluminum Phosphide)",
    geometry: "直線構造 (2原子 / Al≡P 2.10 Å)",
    signature: "Al(P-3)|P(Al-3)",
    desc: "III-V族のワイドギャップ半導体材料として知られる無機化合物だ。他のIII-V族半導体と混晶を作ることで発光ダイオード（LED）などの光電子デバイス材料に応用される。",
    model3D: {
      atoms: [
        { type: "Al", x: -1.05, y: 0.0, z: 0.0 },
        { type: "P", x: 1.05, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 3 }
      ]
    }
  },
{
    id: "Al(CH3)3",
    formula: "Al(CH3)3",
    name: "トリメチルアルミニウム (Trimethylaluminum)",
    geometry: "平面三角形Al-C3骨格＋四面体メチル基 (Al(-CH3)3)",
    signature: "Al(C-1,C-1,C-1)|C(Al-1,H-1,H-1,H-1)|C(Al-1,H-1,H-1,H-1)|C(Al-1,H-1,H-1,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "最も基本的な有機アルミニウム化合物だ。空気や水と激しく反応する自然発火性を持つが、半導体製造における原子層堆積（ALD）法で高品質なアルミナ薄膜を形成するための重要な前駆体として使われる。",
    model3D: {
      atoms: [
        { type: "Al", x: 0.0, y: 0.0, z: 0.0 },
        { type: "C", x: 0.0, y: 1.96, z: 0.0 },
        { type: "C", x: -1.70, y: -0.98, z: 0.0 },
        { type: "C", x: 1.70, y: -0.98, z: 0.0 },
        { type: "H", x: 1.03, y: 2.32, z: 0.0 },
        { type: "H", x: -0.51, y: 2.32, z: 0.89 },
        { type: "H", x: -0.51, y: 2.32, z: -0.89 },
        { type: "H", x: -2.52, y: -0.27, z: 0.0 },
        { type: "H", x: -1.75, y: -1.61, z: 0.89 },
        { type: "H", x: -1.75, y: -1.61, z: -0.89 },
        { type: "H", x: 2.52, y: -0.27, z: 0.0 },
        { type: "H", x: 1.75, y: -1.61, z: 0.89 },
        { type: "H", x: 1.75, y: -1.61, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 1, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 2, to: 7, order: 1 },
        { from: 2, to: 8, order: 1 },
        { from: 2, to: 9, order: 1 },
        { from: 3, to: 10, order: 1 },
        { from: 3, to: 11, order: 1 },
        { from: 3, to: 12, order: 1 }
      ]
    }
  },
  {
    id: "Al(C2H5)3",
    formula: "Al(C2H5)3",
    name: "トリエチルアルミニウム (Triethylaluminum)",
    geometry: "平面三角形Al-C3骨格＋エチル鎖 (Al(-CH2-CH3)3)",
    signature: "Al(C-1,C-1,C-1)|C(Al-1,C-1,H-1,H-1)|C(Al-1,C-1,H-1,H-1)|C(Al-1,C-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "ポリエチレンやポリプロピレンを工業生産するチーグラー・ナッタ触媒の助触媒として不可欠な有機金属化合物だ。現代のプラスチック産業を支える基礎試薬の一つである。",
    model3D: {
      atoms: [
        { type: "Al", x: 0.0, y: 0.0, z: 0.0 },
        { type: "C", x: 0.0, y: 1.96, z: 0.0 },
        { type: "C", x: 1.32, y: 2.72, z: 0.0 },
        { type: "C", x: -1.70, y: -0.98, z: 0.0 },
        { type: "C", x: -3.02, y: -0.22, z: 0.0 },
        { type: "C", x: 1.70, y: -0.98, z: 0.0 },
        { type: "C", x: 1.70, y: -2.50, z: 0.0 },
        { type: "H", x: -0.54, y: 2.27, z: 0.89 },
        { type: "H", x: -0.54, y: 2.27, z: -0.89 },
        { type: "H", x: 1.32, y: 3.81, z: 0.0 },
        { type: "H", x: 1.86, y: 2.41, z: 0.89 },
        { type: "H", x: 1.86, y: 2.41, z: -0.89 },
        { type: "H", x: -1.70, y: -1.61, z: 0.89 },
        { type: "H", x: -1.70, y: -1.61, z: -0.89 },
        { type: "H", x: -3.96, y: -0.76, z: 0.0 },
        { type: "H", x: -3.02, y: 0.41, z: 0.89 },
        { type: "H", x: -3.02, y: 0.41, z: -0.89 },
        { type: "H", x: 2.24, y: -0.67, z: 0.89 },
        { type: "H", x: 2.24, y: -0.67, z: -0.89 },
        { type: "H", x: 2.64, y: -3.04, z: 0.0 },
        { type: "H", x: 1.16, y: -2.81, z: 0.89 },
        { type: "H", x: 1.16, y: -2.81, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 3, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 },
        { from: 5, to: 6, order: 1 },
        { from: 1, to: 7, order: 1 },
        { from: 1, to: 8, order: 1 },
        { from: 2, to: 9, order: 1 },
        { from: 2, to: 10, order: 1 },
        { from: 2, to: 11, order: 1 },
        { from: 3, to: 12, order: 1 },
        { from: 3, to: 13, order: 1 },
        { from: 4, to: 14, order: 1 },
        { from: 4, to: 15, order: 1 },
        { from: 4, to: 16, order: 1 },
        { from: 5, to: 17, order: 1 },
        { from: 5, to: 18, order: 1 },
        { from: 6, to: 19, order: 1 },
        { from: 6, to: 20, order: 1 },
        { from: 6, to: 21, order: 1 }
      ]
    }
  },
  {
    id: "Al(CH3)2Cl",
    formula: "Al(CH3)2Cl",
    name: "塩化ジメチルアルミニウム (Dimethylaluminum Chloride)",
    geometry: "平面三角形構造 (Al(CH3)2Cl)",
    signature: "Al(C-1,C-1,Cl-1)|C(Al-1,H-1,H-1,H-1)|C(Al-1,H-1,H-1,H-1)|Cl(Al-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "トリメチルアルミニウムのメチル基1つを塩素に置き換えた有機金属試薬だ。適度なルイス酸性と求核性を併せ持ち、有機合成におけるエン反応やディールス・アルダー反応の触媒として利用される。",
    model3D: {
      atoms: [
        { type: "Al", x: 0.0, y: 0.0, z: 0.0 },
        { type: "Cl", x: 0.0, y: 2.06, z: 0.0 },
        { type: "C", x: -1.70, y: -0.98, z: 0.0 },
        { type: "C", x: 1.70, y: -0.98, z: 0.0 },
        { type: "H", x: -2.52, y: -0.27, z: 0.0 },
        { type: "H", x: -1.75, y: -1.61, z: 0.89 },
        { type: "H", x: -1.75, y: -1.61, z: -0.89 },
        { type: "H", x: 2.52, y: -0.27, z: 0.0 },
        { type: "H", x: 1.75, y: -1.61, z: 0.89 },
        { type: "H", x: 1.75, y: -1.61, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 2, to: 5, order: 1 },
        { from: 2, to: 6, order: 1 },
        { from: 3, to: 7, order: 1 },
        { from: 3, to: 8, order: 1 },
        { from: 3, to: 9, order: 1 }
      ]
    }
  },
  {
    id: "Al(OCH3)3",
    formula: "Al(OCH3)3",
    name: "アルミニウムメトキシド (Aluminum Methoxide)",
    geometry: "平面三角形アルコキシド構造 (Al(-O-CH3)3)",
    signature: "Al(O-1,O-1,O-1)|C(H-1,H-1,H-1,O-1)|C(H-1,H-1,H-1,O-1)|C(H-1,H-1,H-1,O-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|O(Al-1,C-1)|O(Al-1,C-1)|O(Al-1,C-1)",
    desc: "アルミニウムに3つのメトキシ基が結合した金属アルコキシドだ。加水分解と重縮合を制御するゾル・ゲル法において、高純度なアルミナ薄膜や多孔質セラミックスの出発原料として用いられる。",
    model3D: {
      atoms: [
        { type: "Al", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: 0.0, y: 1.72, z: 0.0 },
        { type: "C", x: 1.23, y: 2.43, z: 0.0 },
        { type: "O", x: -1.49, y: -0.86, z: 0.0 },
        { type: "C", x: -2.72, y: -0.15, z: 0.0 },
        { type: "O", x: 1.49, y: -0.86, z: 0.0 },
        { type: "C", x: 1.49, y: -2.28, z: 0.0 },
        { type: "H", x: 1.23, y: 3.52, z: 0.0 },
        { type: "H", x: 1.77, y: 2.12, z: 0.89 },
        { type: "H", x: 1.77, y: 2.12, z: -0.89 },
        { type: "H", x: -3.66, y: -0.69, z: 0.0 },
        { type: "H", x: -2.72, y: 0.48, z: 0.89 },
        { type: "H", x: -2.72, y: 0.48, z: -0.89 },
        { type: "H", x: 2.43, y: -2.82, z: 0.0 },
        { type: "H", x: 0.95, y: -2.59, z: 0.89 },
        { type: "H", x: 0.95, y: -2.59, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 3, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 },
        { from: 5, to: 6, order: 1 },
        { from: 2, to: 7, order: 1 },
        { from: 2, to: 8, order: 1 },
        { from: 2, to: 9, order: 1 },
        { from: 4, to: 10, order: 1 },
        { from: 4, to: 11, order: 1 },
        { from: 4, to: 12, order: 1 },
        { from: 6, to: 13, order: 1 },
        { from: 6, to: 14, order: 1 },
        { from: 6, to: 15, order: 1 }
      ]
    }
  },
  {
    id: "Al(OC2H5)3",
    formula: "Al(OC2H5)3",
    name: "アルミニウムエトキシド (Aluminum Ethoxide)",
    geometry: "平面三角形アルコキシド構造 (Al(-O-CH2-CH3)3)",
    signature: "Al(O-1,O-1,O-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,O-1)|C(C-1,H-1,H-1,O-1)|C(C-1,H-1,H-1,O-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|O(Al-1,C-1)|O(Al-1,C-1)|O(Al-1,C-1)",
    desc: "アルミニウムのエトキシド塩だ。アルデヒド2分子からエステルを合成するティシチェンコ反応や、ケトンを選択的にアルコールへ還元する反応の触媒として有機化学で広く知られる。",
    model3D: {
      atoms: [
        { type: "Al", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: 0.0, y: 1.72, z: 0.0 },
        { type: "C", x: 1.23, y: 2.43, z: 0.0 },
        { type: "C", x: 1.23, y: 3.95, z: 0.0 },
        { type: "O", x: -1.49, y: -0.86, z: 0.0 },
        { type: "C", x: -2.72, y: -0.15, z: 0.0 },
        { type: "C", x: -4.04, y: -0.91, z: 0.0 },
        { type: "O", x: 1.49, y: -0.86, z: 0.0 },
        { type: "C", x: 1.49, y: -2.28, z: 0.0 },
        { type: "C", x: 2.81, y: -3.04, z: 0.0 },
        { type: "H", x: 1.77, y: 2.12, z: 0.89 },
        { type: "H", x: 1.77, y: 2.12, z: -0.89 },
        { type: "H", x: 2.17, y: 4.49, z: 0.0 },
        { type: "H", x: 0.69, y: 4.26, z: 0.89 },
        { type: "H", x: 0.69, y: 4.26, z: -0.89 },
        { type: "H", x: -2.72, y: 0.48, z: 0.89 },
        { type: "H", x: -2.72, y: 0.48, z: -0.89 },
        { type: "H", x: -4.98, y: -0.37, z: 0.0 },
        { type: "H", x: -4.04, y: -1.54, z: 0.89 },
        { type: "H", x: -4.04, y: -1.54, z: -0.89 },
        { type: "H", x: 0.95, y: -2.59, z: 0.89 },
        { type: "H", x: 0.95, y: -2.59, z: -0.89 },
        { type: "H", x: 2.81, y: -4.13, z: 0.0 },
        { type: "H", x: 3.35, y: -2.73, z: 0.89 },
        { type: "H", x: 3.35, y: -2.73, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 4, to: 5, order: 1 },
        { from: 5, to: 6, order: 1 },
        { from: 0, to: 7, order: 1 },
        { from: 7, to: 8, order: 1 },
        { from: 8, to: 9, order: 1 },
        { from: 2, to: 10, order: 1 },
        { from: 2, to: 11, order: 1 },
        { from: 3, to: 12, order: 1 },
        { from: 3, to: 13, order: 1 },
        { from: 3, to: 14, order: 1 },
        { from: 5, to: 15, order: 1 },
        { from: 5, to: 16, order: 1 },
        { from: 6, to: 17, order: 1 },
        { from: 6, to: 18, order: 1 },
        { from: 6, to: 19, order: 1 },
        { from: 8, to: 20, order: 1 },
        { from: 8, to: 21, order: 1 },
        { from: 9, to: 22, order: 1 },
        { from: 9, to: 23, order: 1 },
        { from: 9, to: 24, order: 1 }
      ]
    }
  },
{
    id: "LiH",
    formula: "LiH",
    name: "水素化リチウム (Lithium Hydride)",
    geometry: "直線構造 (2原子 / Li-H 1.60 Å)",
    signature: "H(Li-1)|Li(H-1)",
    desc: "最も軽い金属水素化物だ。水と激しく反応して大量の水素ガスを発生させる性質を持ち、携帯用の水素発生剤や有機合成の還元剤、さらには原子炉の中性子遮蔽材としても利用される。",
    model3D: {
      atoms: [
        { type: "Li", x: -0.80, y: 0.0, z: 0.0 },
        { type: "H", x: 0.80, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }
      ]
    }
  },
  {
    id: "LiF",
    formula: "LiF",
    name: "フッ化リチウム (Lithium Fluoride)",
    geometry: "直線構造 (2原子 / Li-F 1.56 Å)",
    signature: "F(Li-1)|Li(F-1)",
    desc: "紫外線から赤外線まで極めて広い波長域の光を透過する無色のイオン結晶だ。その優れた光学特性から真空紫外線用のレンズやプリズム、さらに放射線量を測定する熱ルミネッセンス線量計（TLD）の素子に使われる。",
    model3D: {
      atoms: [
        { type: "Li", x: -0.78, y: 0.0, z: 0.0 },
        { type: "F", x: 0.78, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }
      ]
    }
  },
  {
    id: "LiCl",
    formula: "LiCl",
    name: "塩化リチウム (Lithium Chloride)",
    geometry: "直線構造 (2原子 / Li-Cl 2.02 Å)",
    signature: "Cl(Li-1)|Li(Cl-1)",
    desc: "極めて強い吸湿性（潮解性）を持つ白色の塩だ。空気中の水分を効率よく吸収するため業務用デシカント除湿機のローターに用いられるほか、金属リチウムを溶融塩電解で製造する際の原料にもなる。",
    model3D: {
      atoms: [
        { type: "Li", x: -1.01, y: 0.0, z: 0.0 },
        { type: "Cl", x: 1.01, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }
      ]
    }
  },
  {
    id: "LiBr",
    formula: "LiBr",
    name: "臭化リチウム (Lithium Bromide)",
    geometry: "直線構造 (2原子 / Li-Br 2.17 Å)",
    signature: "Br(Li-1)|Li(Br-1)",
    desc: "塩化リチウムと同様に非常に強い吸湿性を持つハロゲン化リチウムだ。水蒸気を吸収する性質を活かして、フロンを使わない大型ビルの吸収式冷凍機・空調システムの吸収液として広く利用されている。",
    model3D: {
      atoms: [
        { type: "Li", x: -1.085, y: 0.0, z: 0.0 },
        { type: "Br", x: 1.085, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }
      ]
    }
  },
  {
    id: "LiI",
    formula: "LiI",
    name: "ヨウ化リチウム (Lithium Iodide)",
    geometry: "直線構造 (2原子 / Li-I 2.39 Å)",
    signature: "I(Li-1)|Li(I-1)",
    desc: "高いイオン伝導性を持つハロゲン化リチウムだ。長寿命・高信頼性が求められる心臓ペースメーカー用の固体電解質電池に採用されてきた歴史があり、高温電池や有機合成の試薬としても活躍する。",
    model3D: {
      atoms: [
        { type: "Li", x: -1.195, y: 0.0, z: 0.0 },
        { type: "I", x: 1.195, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }
      ]
    }
  },
{
    id: "Li2O",
    formula: "Li2O",
    name: "酸化リチウム (Lithium Oxide)",
    geometry: "直線構造 (Li-O-Li / Li-O 1.60 Å)",
    signature: "Li(O-1)|Li(O-1)|O(Li-1,Li-1)",
    desc: "金属リチウムを酸素中で燃焼させると生成する白色の塩基性酸化物だ。低膨張ガラスやセラミックスの融剤として用いられるほか、核融合炉でトリチウムを増殖するブランケット材料の候補としても研究されている。",
    model3D: {
      atoms: [
        { type: "O", x: 0.0, y: 0.0, z: 0.0 },
        { type: "Li", x: -1.60, y: 0.0, z: 0.0 },
        { type: "Li", x: 1.60, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "LiOH",
    formula: "LiOH",
    name: "水酸化リチウム (Lithium Hydroxide)",
    geometry: "直線構造 (Li-O-H / Li-O 1.58 Å)",
    signature: "H(O-1)|Li(O-1)|O(H-1,Li-1)",
    desc: "軽量でありながら単位質量あたりの二酸化炭素吸収能力が極めて高い強塩基だ。宇宙船や潜水艦の生命維持装置におけるCO2除去剤として活躍し、リチウムイオン電池正極材の原料としても重要である。",
    model3D: {
      atoms: [
        { type: "O", x: 0.0, y: 0.0, z: 0.0 },
        { type: "Li", x: -1.58, y: 0.0, z: 0.0 },
        { type: "H", x: 0.96, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "Li2S",
    formula: "Li2S",
    name: "硫化リチウム (Lithium Sulfide)",
    geometry: "直線構造 (Li-S-Li / Li-S 2.05 Å)",
    signature: "Li(S-1)|Li(S-1)|S(Li-1,Li-1)",
    desc: "次世代の全固体リチウムイオン電池における硫化物系固体電解質の主要原料であり、高エネルギー密度を誇るリチウム硫黄電池の放電生成物としても注目される無機化合物だ。",
    model3D: {
      atoms: [
        { type: "S", x: 0.0, y: 0.0, z: 0.0 },
        { type: "Li", x: -2.05, y: 0.0, z: 0.0 },
        { type: "Li", x: 2.05, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "Li3N",
    formula: "Li3N",
    name: "窒化リチウム (Lithium Nitride)",
    geometry: "平面三角形構造 (N(-Li)3 / Li-N 1.76 Å)",
    signature: "Li(N-1)|Li(N-1)|Li(N-1)|N(Li-1,Li-1,Li-1)",
    desc: "アルカリ金属の中で唯一、室温でも窒素ガスと直接反応して生成する赤褐色の安定な窒化物だ。高いリチウムイオン伝導性を示し、水素吸蔵材料や固体電解質の研究対象として知られる。",
    model3D: {
      atoms: [
        { type: "N", x: 0.0, y: 0.0, z: 0.0 },
        { type: "Li", x: 0.0, y: 1.76, z: 0.0 },
        { type: "Li", x: -1.52, y: -0.88, z: 0.0 },
        { type: "Li", x: 1.52, y: -0.88, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 }
      ]
    }
  },
  {
    id: "Li2CO3",
    formula: "Li2CO3",
    name: "炭酸リチウム (Lithium Carbonate)",
    geometry: "平面炭酸骨格構造 (O=C(-O-Li)2)",
    signature: "C(O-1,O-1,O-2)|Li(O-1)|Li(O-1)|O(C-1,Li-1)|O(C-1,Li-1)|O(C-2)",
    desc: "リチウムイオン電池の正極材料を製造するための最も基礎的な原料であり、現代の電動化社会を支える重要物質だ。耐熱ガラスの添加剤や、医療分野では双極性障害の気分安定薬としても用いられる。",
    model3D: {
      atoms: [
        { type: "C", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: 0.0, y: 1.22, z: 0.0 },
        { type: "O", x: -1.16, y: -0.67, z: 0.0 },
        { type: "O", x: 1.16, y: -0.67, z: 0.0 },
        { type: "Li", x: -2.65, y: -0.05, z: 0.0 },
        { type: "Li", x: 2.65, y: -0.05, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 3, to: 5, order: 1 }
      ]
    }
  },
{
    id: "CH3Li",
    formula: "CH3Li",
    name: "メチルリチウム (Methyllithium)",
    geometry: "四面体構造 (Li-CH3 / C-Li 2.00 Å)",
    signature: "C(H-1,H-1,H-1,Li-1)|H(C-1)|H(C-1)|H(C-1)|Li(C-1)",
    desc: "最も単純な有機リチウム試薬だ。炭素-リチウム結合が強く分極しているため極めて高い求核性と強塩基性を持ち、有機合成でメチル基を導入する際の定番試薬として活躍する。",
    model3D: {
      atoms: [
        { type: "C", x: 0.0, y: 0.0, z: 0.0 },
        { type: "Li", x: -2.00, y: 0.0, z: 0.0 },
        { type: "H", x: 0.36, y: 1.03, z: 0.0 },
        { type: "H", x: 0.36, y: -0.51, z: 0.89 },
        { type: "H", x: 0.36, y: -0.51, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "C2H5Li",
    formula: "C2H5Li",
    name: "エチルリチウム (Ethyllithium)",
    geometry: "四面体鎖状構造 (Li-CH2-CH3)",
    signature: "C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,Li-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|Li(C-1)",
    desc: "エチル基にリチウムが直接結合した有機金属化合物だ。高い反応性を持ち、合成ゴムや機能性ポリマーを製造するアニオン重合の開始剤や有機合成試薬として利用される。",
    model3D: {
      atoms: [
        { type: "C", x: 0.0, y: 0.0, z: 0.0 },
        { type: "C", x: 1.32, y: 0.76, z: 0.0 },
        { type: "Li", x: -1.73, y: 1.00, z: 0.0 },
        { type: "H", x: 0.0, y: -0.63, z: 0.89 },
        { type: "H", x: 0.0, y: -0.63, z: -0.89 },
        { type: "H", x: 2.18, y: 0.10, z: 0.0 },
        { type: "H", x: 1.37, y: 1.39, z: 0.89 },
        { type: "H", x: 1.37, y: 1.39, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 1, to: 7, order: 1 }
      ]
    }
  },
  {
    id: "C4H9Li",
    formula: "C4H9Li",
    name: "n-ブチルリチウム (n-Butyllithium)",
    geometry: "ジグザグ炭素鎖＋末端Li (Li-(CH2)3-CH3)",
    signature: "C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,Li-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|Li(C-1)",
    desc: "有機化学の研究室や工場で最も広く使われる超強塩基・有機リチウム試薬だ。スチレン・ブタジエンゴム（SBR）の工業的重合開始剤として大量に消費されるほか、医薬品合成の脱プロトン化に欠かせない。",
    model3D: {
      atoms: [
        { type: "C", x: -1.90, y: -0.38, z: 0.0 },
        { type: "C", x: -0.64, y: 0.38, z: 0.0 },
        { type: "C", x: 0.64, y: -0.38, z: 0.0 },
        { type: "C", x: 1.90, y: 0.38, z: 0.0 },
        { type: "Li", x: -3.60, y: 0.62, z: 0.0 },
        { type: "H", x: -1.90, y: -1.01, z: 0.89 },
        { type: "H", x: -1.90, y: -1.01, z: -0.89 },
        { type: "H", x: -0.64, y: 1.01, z: 0.89 },
        { type: "H", x: -0.64, y: 1.01, z: -0.89 },
        { type: "H", x: 0.64, y: -1.01, z: 0.89 },
        { type: "H", x: 0.64, y: -1.01, z: -0.89 },
        { type: "H", x: 2.81, y: -0.22, z: 0.0 },
        { type: "H", x: 1.90, y: 1.01, z: 0.89 },
        { type: "H", x: 1.90, y: 1.01, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 1, to: 7, order: 1 },
        { from: 1, to: 8, order: 1 },
        { from: 2, to: 9, order: 1 },
        { from: 2, to: 10, order: 1 },
        { from: 3, to: 11, order: 1 },
        { from: 3, to: 12, order: 1 },
        { from: 3, to: 13, order: 1 }
      ]
    }
  },
  {
    id: "LiOCH3",
    formula: "LiOCH3",
    name: "リチウムメトキシド (Lithium Methoxide)",
    geometry: "折れ線O骨格＋四面体メチル基 (Li-O-CH3)",
    signature: "C(H-1,H-1,H-1,O-1)|H(C-1)|H(C-1)|H(C-1)|Li(O-1)|O(C-1,Li-1)",
    desc: "メタノールの水素をリチウムに置き換えた金属アルコキシドだ。有機合成において穏やかで扱いやすい塩基触媒として、エステル交換反応や縮合反応などに広く利用される。",
    model3D: {
      atoms: [
        { type: "O", x: 0.0, y: 0.0, z: 0.0 },
        { type: "Li", x: -1.62, y: 0.0, z: 0.0 },
        { type: "C", x: 1.23, y: 0.71, z: 0.0 },
        { type: "H", x: 2.08, y: 0.03, z: 0.0 },
        { type: "H", x: 1.28, y: 1.34, z: 0.89 },
        { type: "H", x: 1.28, y: 1.34, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 2, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 2, to: 5, order: 1 }
      ]
    }
  },
  {
    id: "CH3COOLi",
    formula: "CH3COOLi",
    name: "酢酸リチウム (Lithium Acetate)",
    geometry: "平面カルボキシ骨格＋メチル基 (CH3-C(=O)-O-Li)",
    signature: "C(C-1,H-1,H-1,H-1)|C(C-1,O-1,O-2)|H(C-1)|H(C-1)|H(C-1)|Li(O-1)|O(C-1,Li-1)|O(C-2)",
    desc: "酢酸のリチウム塩だ。分子生物学の実験において酵母へDNAを導入する形質転換（酢酸リチウム法）の必須試薬として知られ、DNA電気泳動の緩衝液としても使われる。",
    model3D: {
      atoms: [
        { type: "C", x: -1.50, y: 0.0, z: 0.0 },
        { type: "C", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: 0.61, y: 1.06, z: 0.0 },
        { type: "O", x: 0.67, y: -1.16, z: 0.0 },
        { type: "Li", x: 2.27, y: -1.16, z: 0.0 },
        { type: "H", x: -1.86, y: 1.03, z: 0.0 },
        { type: "H", x: -1.86, y: -0.51, z: 0.89 },
        { type: "H", x: -1.86, y: -0.51, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 2 },
        { from: 1, to: 3, order: 1 },
        { from: 3, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 0, to: 7, order: 1 }
      ]
    }
  },

{
    id: "KH",
    formula: "KH",
    name: "水素化カリウム (Potassium Hydride)",
    geometry: "直線構造 (2原子 / K-H 2.24 Å)",
    signature: "H(K-1)|K(H-1)",
    desc: "水素化ナトリウムよりもさらに強力な塩基性を持つ金属水素化物だ。水と極めて激しく反応して水素ガスを発生させるため、通常は鉱油に分散させて保管され、有機合成の脱プロトン化試薬として利用される。",
    model3D: {
      atoms: [
        { type: "K", x: -1.12, y: 0.0, z: 0.0 },
        { type: "H", x: 1.12, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }
      ]
    }
  },
  {
    id: "KF",
    formula: "KF",
    name: "フッ化カリウム (Potassium Fluoride)",
    geometry: "直線構造 (2原子 / K-F 2.17 Å)",
    signature: "F(K-1)|K(F-1)",
    desc: "有機合成において塩素などをフッ素に置き換えるフッ素化剤として広く用いられる無色の塩だ。ガラスのエッチング加工やはんだ付けのフラックス（融剤）の成分としても活躍する。",
    model3D: {
      atoms: [
        { type: "K", x: -1.085, y: 0.0, z: 0.0 },
        { type: "F", x: 1.085, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }
      ]
    }
  },
  {
    id: "KCl",
    formula: "KCl",
    name: "塩化カリウム (Potassium Chloride)",
    geometry: "直線構造 (2原子 / K-Cl 2.67 Å)",
    signature: "Cl(K-1)|K(Cl-1)",
    desc: "植物の生育に不可欠なカリウム肥料の最も主要な原料だ。食塩の代替となる減塩調味料や、医療分野での電解質補給液など、農業から食品・医療まで極めて幅広い用途を持つ。",
    model3D: {
      atoms: [
        { type: "K", x: -1.335, y: 0.0, z: 0.0 },
        { type: "Cl", x: 1.335, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }
      ]
    }
  },
  {
    id: "KBr",
    formula: "KBr",
    name: "臭化カリウム (Potassium Bromide)",
    geometry: "直線構造 (2原子 / K-Br 2.82 Å)",
    signature: "Br(K-1)|K(Br-1)",
    desc: "赤外線をよく透過する性質を持つため、赤外分光法（IR）で固体試料を測定する際のKBr錠剤法のマトリックスとして化学分析に欠かせない。古くは鎮静剤や写真フィルムの現像抑制剤としても使われた。",
    model3D: {
      atoms: [
        { type: "K", x: -1.41, y: 0.0, z: 0.0 },
        { type: "Br", x: 1.41, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }
      ]
    }
  },
  {
    id: "KI",
    formula: "KI",
    name: "ヨウ化カリウム (Potassium Iodide)",
    geometry: "直線構造 (2原子 / K-I 3.05 Å)",
    signature: "I(K-1)|K(I-1)",
    desc: "ヨウ素を水に溶けやすくする性質があり、ヨウ素デンプン反応の試薬（ルゴール液）の調整に必須の塩だ。医療分野では原子力災害時に甲状腺を保護する安定ヨウ素剤としても知られる。",
    model3D: {
      atoms: [
        { type: "K", x: -1.525, y: 0.0, z: 0.0 },
        { type: "I", x: 1.525, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }
      ]
    }
  },
{
    id: "K2O",
    formula: "K2O",
    name: "酸化カリウム (Potassium Oxide)",
    geometry: "直線構造 (K-O-K / K-O 2.18 Å)",
    signature: "K(O-1)|K(O-1)|O(K-1,K-1)",
    desc: "水と激しく反応して水酸化カリウムを生成する強い塩基性酸化物だ。農業用のカリウム肥料の成分表示では酸化カリウム換算（K2O%）が標準指標として用いられるほか、ガラスや陶磁器の釉薬の原料にもなる。",
    model3D: {
      atoms: [
        { type: "O", x: 0.0, y: 0.0, z: 0.0 },
        { type: "K", x: -2.18, y: 0.0, z: 0.0 },
        { type: "K", x: 2.18, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "KOH",
    formula: "KOH",
    name: "水酸化カリウム (Potassium Hydroxide)",
    geometry: "直線構造 (K-O-H / K-O 2.20 Å)",
    signature: "H(O-1)|K(O-1)|O(H-1,K-1)",
    desc: "別名「苛性カリ」と呼ばれる代表的な強塩基だ。水への溶解度とイオン伝導率が非常に高いため、アルカリ乾電池の電解液として広く使われるほか、液体石鹸（カリ石鹸）の製造原料としても欠かせない。",
    model3D: {
      atoms: [
        { type: "O", x: 0.0, y: 0.0, z: 0.0 },
        { type: "K", x: -2.20, y: 0.0, z: 0.0 },
        { type: "H", x: 0.96, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "K2S",
    formula: "K2S",
    name: "硫化カリウム (Potassium Sulfide)",
    geometry: "直線構造 (K-S-K / K-S 2.65 Å)",
    signature: "K(S-1)|K(S-1)|S(K-1,K-1)",
    desc: "空気中の水分や酸素と反応しやすい無色〜淡黄色の硫化物だ。金属表面の着色（いぶし銀加工など）や分析化学の試薬として利用される。",
    model3D: {
      atoms: [
        { type: "S", x: 0.0, y: 0.0, z: 0.0 },
        { type: "K", x: -2.65, y: 0.0, z: 0.0 },
        { type: "K", x: 2.65, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "KCN",
    formula: "KCN",
    name: "シアン化カリウム (Potassium Cyanide)",
    geometry: "直線構造 (K-C≡N / K-C 2.50 Å)",
    signature: "C(K-1,N-3)|K(C-1)|N(C-3)",
    desc: "シアン化物イオン（CN-）が金や銀と安定な錯体を形成する性質を持つため、工業分野では鉱石からの金・銀の精錬や貴金属の電気めっきなどに厳重な管理のもとで利用される。",
    model3D: {
      atoms: [
        { type: "C", x: 0.0, y: 0.0, z: 0.0 },
        { type: "K", x: -2.50, y: 0.0, z: 0.0 },
        { type: "N", x: 1.16, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 3 }
      ]
    }
  },
  {
    id: "K2CO3",
    formula: "K2CO3",
    name: "炭酸カリウム (Potassium Carbonate)",
    geometry: "平面炭酸骨格構造 (O=C(-O-K)2)",
    signature: "C(O-1,O-1,O-2)|K(O-1)|K(O-1)|O(C-1,K-1)|O(C-1,K-1)|O(C-2)",
    desc: "古くから草木灰（ポタッシュ）の主成分として知られ、英語でカリウムを意味するPotassiumの語源にもなった塩だ。光学ガラスやクリスタルガラスの原料、さらには中華麺のコシを生む「かんすい」の主成分として活躍する。",
    model3D: {
      atoms: [
        { type: "C", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: 0.0, y: 1.22, z: 0.0 },
        { type: "O", x: -1.16, y: -0.67, z: 0.0 },
        { type: "O", x: 1.16, y: -0.67, z: 0.0 },
        { type: "K", x: -3.15, y: 0.15, z: 0.0 },
        { type: "K", x: 3.15, y: 0.15, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 3, to: 5, order: 1 }
      ]
    }
  },
{
    id: "KHCO3",
    formula: "KHCO3",
    name: "炭酸水素カリウム (Potassium Bicarbonate)",
    geometry: "平面炭酸水素骨格 (O=C(-OH)(-OK))",
    signature: "C(O-1,O-1,O-2)|H(O-1)|K(O-1)|O(C-1,H-1)|O(C-1,K-1)|O(C-2)",
    desc: "重曹（炭酸水素ナトリウム）のカリウム版にあたる弱塩基性の塩だ。加熱すると二酸化炭素を放出するため、ナトリウムを控えたい食品の膨張剤や、油火災・電気火災向けの粉末消火剤（パープルK）の主成分として活躍する。",
    model3D: {
      atoms: [
        { type: "C", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: 0.0, y: 1.22, z: 0.0 },
        { type: "O", x: -1.16, y: -0.67, z: 0.0 },
        { type: "O", x: 1.16, y: -0.67, z: 0.0 },
        { type: "H", x: -1.98, y: -0.17, z: 0.0 },
        { type: "K", x: 3.15, y: 0.15, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 3, to: 5, order: 1 }
      ]
    }
  },
  {
    id: "HCOOK",
    formula: "HCOOK",
    name: "ギ酸カリウム (Potassium Formate)",
    geometry: "平面カルボキシ骨格 (H-C(=O)-O-K)",
    signature: "C(H-1,O-1,O-2)|H(C-1)|K(O-1)|O(C-1,K-1)|O(C-2)",
    desc: "ギ酸のカリウム塩だ。塩化物イオンを含まず金属腐食性が極めて低いため、寒冷地の空港滑走路で使われる環境に優しい凍結防止剤（融雪剤）や、油田掘削用の高密度ブライン液として広く利用される。",
    model3D: {
      atoms: [
        { type: "C", x: 0.0, y: 0.0, z: 0.0 },
        { type: "H", x: -1.09, y: 0.0, z: 0.0 },
        { type: "O", x: 0.61, y: 1.06, z: 0.0 },
        { type: "O", x: 0.67, y: -1.16, z: 0.0 },
        { type: "K", x: 2.85, y: -1.16, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 2 },
        { from: 0, to: 3, order: 1 },
        { from: 3, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "CH3COOK",
    formula: "CH3COOK",
    name: "酢酸カリウム (Potassium Acetate)",
    geometry: "平面カルボキシ骨格＋メチル基 (CH3-C(=O)-O-K)",
    signature: "C(C-1,H-1,H-1,H-1)|C(C-1,O-1,O-2)|H(C-1)|H(C-1)|H(C-1)|K(O-1)|O(C-1,K-1)|O(C-2)",
    desc: "酢酸のカリウム塩だ。生分解性が高く腐食性も少ないため空港滑走路の凍結防止剤として定番であるほか、厨房の天ぷら油火災を消火する強化液消火剤や、分子生物学のDNA抽出試薬としても欠かせない。",
    model3D: {
      atoms: [
        { type: "C", x: -1.50, y: 0.0, z: 0.0 },
        { type: "C", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: 0.61, y: 1.06, z: 0.0 },
        { type: "O", x: 0.67, y: -1.16, z: 0.0 },
        { type: "K", x: 2.85, y: -1.16, z: 0.0 },
        { type: "H", x: -1.86, y: 1.03, z: 0.0 },
        { type: "H", x: -1.86, y: -0.51, z: 0.89 },
        { type: "H", x: -1.86, y: -0.51, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 2 },
        { from: 1, to: 3, order: 1 },
        { from: 3, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 0, to: 7, order: 1 }
      ]
    }
  },
  {
    id: "KOCH3",
    formula: "KOCH3",
    name: "カリウムメトキシド (Potassium Methoxide)",
    geometry: "折れ線O骨格＋四面体メチル基 (K-O-CH3)",
    signature: "C(H-1,H-1,H-1,O-1)|H(C-1)|H(C-1)|H(C-1)|K(O-1)|O(C-1,K-1)",
    desc: "メタノールの水素をカリウムに置き換えた強塩基性のアルコキシドだ。植物油からバイオディーゼル燃料（BDF）を製造するエステル交換反応の工業触媒として高い活性を発揮する。",
    model3D: {
      atoms: [
        { type: "O", x: 0.0, y: 0.0, z: 0.0 },
        { type: "K", x: -2.20, y: 0.0, z: 0.0 },
        { type: "C", x: 1.23, y: 0.71, z: 0.0 },
        { type: "H", x: 2.08, y: 0.03, z: 0.0 },
        { type: "H", x: 1.28, y: 1.34, z: 0.89 },
        { type: "H", x: 1.28, y: 1.34, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 2, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 2, to: 5, order: 1 }
      ]
    }
  },
  {
    id: "KOC2H5",
    formula: "KOC2H5",
    name: "カリウムエトキシド (Potassium Ethoxide)",
    geometry: "折れ線O骨格＋エチル鎖 (K-O-CH2-CH3)",
    signature: "C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,O-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|K(O-1)|O(C-1,K-1)",
    desc: "エタノール由来のカリウムアルコキシドだ。ナトリウムエトキシドよりもさらに強い塩基性を示し、有機合成におけるクライゼン縮合や脱離反応などの強塩基触媒として利用される。",
    model3D: {
      atoms: [
        { type: "O", x: 0.0, y: 0.0, z: 0.0 },
        { type: "K", x: -2.20, y: 0.0, z: 0.0 },
        { type: "C", x: 1.23, y: 0.71, z: 0.0 },
        { type: "C", x: 2.55, y: -0.05, z: 0.0 },
        { type: "H", x: 1.23, y: 1.34, z: 0.89 },
        { type: "H", x: 1.23, y: 1.34, z: -0.89 },
        { type: "H", x: 3.49, y: 0.49, z: 0.0 },
        { type: "H", x: 2.55, y: -0.68, z: 0.89 },
        { type: "H", x: 2.55, y: -0.68, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 2, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 2, to: 5, order: 1 },
        { from: 3, to: 6, order: 1 },
        { from: 3, to: 7, order: 1 },
        { from: 3, to: 8, order: 1 }
      ]
    }
  },

{
    id: "ZnH2",
    formula: "ZnH2",
    name: "水素化亜鉛 (Zinc Hydride)",
    geometry: "直線構造 (H-Zn-H / Zn-H 1.53 Å)",
    signature: "H(Zn-1)|H(Zn-1)|Zn(H-1,H-1)",
    desc: "亜鉛と水素からなる無色の金属水素化物だ。水や空気と反応してゆっくり水素を発生させる性質を持ち、有機合成における穏やかな還元剤や金属錯体合成の原料として利用される。",
    model3D: {
      atoms: [
        { type: "Zn", x: 0.0, y: 0.0, z: 0.0 },
        { type: "H", x: -1.53, y: 0.0, z: 0.0 },
        { type: "H", x: 1.53, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "ZnF2",
    formula: "ZnF2",
    name: "フッ化亜鉛 (Zinc Fluoride)",
    geometry: "直線構造 (F-Zn-F / Zn-F 1.74 Å)",
    signature: "F(Zn-1)|F(Zn-1)|Zn(F-1,F-1)",
    desc: "他のハロゲン化亜鉛に比べて水に溶けにくく、高い融点を持つイオン性の強い化合物だ。光学ガラスの屈折率調整剤や蛍光体の母材、金属表面のめっき処理剤として使われる。",
    model3D: {
      atoms: [
        { type: "Zn", x: 0.0, y: 0.0, z: 0.0 },
        { type: "F", x: -1.74, y: 0.0, z: 0.0 },
        { type: "F", x: 1.74, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "ZnCl2",
    formula: "ZnCl2",
    name: "塩化亜鉛 (Zinc Chloride)",
    geometry: "直線構造 (Cl-Zn-Cl / Zn-Cl 2.07 Å)",
    signature: "Cl(Zn-1)|Cl(Zn-1)|Zn(Cl-1,Cl-1)",
    desc: "強い吸湿性とルイス酸性を併せ持つ代表的な亜鉛塩だ。マンガン乾電池の電解液や、はんだ付け時の金属酸化膜を除去するフラックス、さらには有機合成の酸触媒として幅広く活躍する。",
    model3D: {
      atoms: [
        { type: "Zn", x: 0.0, y: 0.0, z: 0.0 },
        { type: "Cl", x: -2.07, y: 0.0, z: 0.0 },
        { type: "Cl", x: 2.07, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "ZnBr2",
    formula: "ZnBr2",
    name: "臭化亜鉛 (Zinc Bromide)",
    geometry: "直線構造 (Br-Zn-Br / Zn-Br 2.20 Å)",
    signature: "Br(Zn-1)|Br(Zn-1)|Zn(Br-1,Br-1)",
    desc: "水への溶解度が極めて高く、高密度の透明な水溶液を作るハロゲン化亜鉛だ。その高い密度を活かして油田掘削の仕上げ液や、放射線遮蔽用の透明窓液、亜鉛臭素レドックスフロー電池の電解液に用いられる。",
    model3D: {
      atoms: [
        { type: "Zn", x: 0.0, y: 0.0, z: 0.0 },
        { type: "Br", x: -2.20, y: 0.0, z: 0.0 },
        { type: "Br", x: 2.20, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "ZnI2",
    formula: "ZnI2",
    name: "ヨウ化亜鉛 (Zinc Iodide)",
    geometry: "直線構造 (I-Zn-I / Zn-I 2.38 Å)",
    signature: "I(Zn-1)|I(Zn-1)|Zn(I-1,I-1)",
    desc: "光に当たると分解してヨウ素を遊離しやすい無色の結晶だ。有機合成におけるルイス酸触媒として用いられるほか、X線撮影の造影剤や電子顕微鏡での生体試料染色試薬としても利用される。",
    model3D: {
      atoms: [
        { type: "Zn", x: 0.0, y: 0.0, z: 0.0 },
        { type: "I", x: -2.38, y: 0.0, z: 0.0 },
        { type: "I", x: 2.38, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
{
    id: "ZnO",
    formula: "ZnO",
    name: "酸化亜鉛 (Zinc Oxide)",
    geometry: "直線構造 (Zn=O / 1.70 Å)",
    signature: "O(Zn-2)|Zn(O-2)",
    desc: "紫外線を強く吸収・散乱する白色の半導体酸化物だ。日焼け止め化粧品や軟膏（亜鉛華軟膏）の主成分として身近であるほか、ゴムの加硫促進剤や透明導電膜・LED材料としても幅広く活躍する。",
    model3D: {
      atoms: [
        { type: "Zn", x: -0.85, y: 0.0, z: 0.0 },
        { type: "O", x: 0.85, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 }
      ]
    }
  },
  {
    id: "ZnS",
    formula: "ZnS",
    name: "硫化亜鉛 (Zinc Sulfide)",
    geometry: "直線構造 (Zn=S / 2.05 Å)",
    signature: "S(Zn-2)|Zn(S-2)",
    desc: "閃亜鉛鉱やウルツ鉱の主成分であり、微量の金属を添加することで鮮やかな蛍光や蓄光を発する化合物だ。夜光塗料やブラウン管・X線スクリーンの蛍光体、赤外線光学窓の材料として利用される。",
    model3D: {
      atoms: [
        { type: "Zn", x: -1.025, y: 0.0, z: 0.0 },
        { type: "S", x: 1.025, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 }
      ]
    }
  },
  {
    id: "Zn(OH)2",
    formula: "Zn(OH)2",
    name: "水酸化亜鉛 (Zinc Hydroxide)",
    geometry: "直線Zn中心＋折れ線OH構造 (H-O-Zn-O-H)",
    signature: "H(O-1)|H(O-1)|O(H-1,Zn-1)|O(H-1,Zn-1)|Zn(O-1,O-1)",
    desc: "酸にも強塩基にも溶ける両性水酸化物の代表格だ。亜鉛イオンを含む水溶液に塩基を加えると白色沈殿として生じ、さらに過剰の塩基を加えると錯イオンを作って再び溶解する性質を持つ。",
    model3D: {
      atoms: [
        { type: "Zn", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: -1.80, y: 0.0, z: 0.0 },
        { type: "O", x: 1.80, y: 0.0, z: 0.0 },
        { type: "H", x: -2.42, y: 0.73, z: 0.0 },
        { type: "H", x: 2.42, y: -0.73, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "ZnCO3",
    formula: "ZnCO3",
    name: "炭酸亜鉛 (Zinc Carbonate)",
    geometry: "平面キレート環状構造 (O=C(-O-)2Zn)",
    signature: "C(O-1,O-1,O-2)|O(C-1,Zn-1)|O(C-1,Zn-1)|O(C-2)|Zn(O-1,O-1)",
    desc: "自然界では菱亜鉛鉱（スミソナイト）として産出する白色の無機塩だ。皮膚を保護する収れん作用があるためカラミンローションなどの外用薬に配合されるほか、脱硫剤やゴム添加剤としても使われる。",
    model3D: {
      atoms: [
        { type: "C", x: 0.0, y: 0.55, z: 0.0 },
        { type: "O", x: 0.0, y: 1.77, z: 0.0 },
        { type: "O", x: -1.14, y: -0.15, z: 0.0 },
        { type: "O", x: 1.14, y: -0.15, z: 0.0 },
        { type: "Zn", x: 0.0, y: -1.65, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 3, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "Zn(CN)2",
    formula: "Zn(CN)2",
    name: "シアン化亜鉛 (Zinc Cyanide)",
    geometry: "直線構造 (N≡C-Zn-C≡N)",
    signature: "C(N-3,Zn-1)|C(N-3,Zn-1)|N(C-3)|N(C-3)|Zn(C-1,C-1)",
    desc: "亜鉛めっきの電解浴や有機合成におけるホルミル化反応（ガッターマン反応）の試薬として知られる無機化合物だ。結晶中では温度が上がると収縮する「負の熱膨張」を示す特異な性質でも研究されている。",
    model3D: {
      atoms: [
        { type: "Zn", x: 0.0, y: 0.0, z: 0.0 },
        { type: "C", x: -1.90, y: 0.0, z: 0.0 },
        { type: "C", x: 1.90, y: 0.0, z: 0.0 },
        { type: "N", x: -3.06, y: 0.0, z: 0.0 },
        { type: "N", x: 3.06, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 3, order: 3 },
        { from: 2, to: 4, order: 3 }
      ]
    }
  },
{
    id: "Zn(CH3)2",
    formula: "Zn(CH3)2",
    name: "ジメチル亜鉛 (Dimethylzinc)",
    geometry: "直線Zn中心＋両端メチル基 (CH3-Zn-CH3)",
    signature: "C(H-1,H-1,H-1,Zn-1)|C(H-1,H-1,H-1,Zn-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|Zn(C-1,C-1)",
    desc: "空気中で自然発火するほど反応性が高い有機亜鉛化合物だ。半導体製造における有機金属気相成長法（MOCVD）で酸化亜鉛薄膜などを成膜する際の原料や、有機合成のメチル化試薬として利用される。",
    model3D: {
      atoms: [
        { type: "Zn", x: 0.0, y: 0.0, z: 0.0 },
        { type: "C", x: -1.93, y: 0.0, z: 0.0 },
        { type: "C", x: 1.93, y: 0.0, z: 0.0 },
        { type: "H", x: -2.29, y: 1.03, z: 0.0 },
        { type: "H", x: -2.29, y: -0.51, z: 0.89 },
        { type: "H", x: -2.29, y: -0.51, z: -0.89 },
        { type: "H", x: 2.29, y: -1.03, z: 0.0 },
        { type: "H", x: 2.29, y: 0.51, z: 0.89 },
        { type: "H", x: 2.29, y: 0.51, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 1, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 2, to: 6, order: 1 },
        { from: 2, to: 7, order: 1 },
        { from: 2, to: 8, order: 1 }
      ]
    }
  },
  {
    id: "Zn(C2H5)2",
    formula: "Zn(C2H5)2",
    name: "ジエチル亜鉛 (Diethylzinc)",
    geometry: "直線Zn中心＋両端エチル鎖 (C2H5-Zn-C2H5)",
    signature: "C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,Zn-1)|C(C-1,H-1,H-1,Zn-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|Zn(C-1,C-1)",
    desc: "1848年に世界で初めて合成された有機金属化合物の1つだ。有機合成におけるシモンズ・スミス反応（シクロプロパン環の合成）や不斉付加反応の試薬として重要であり、太陽電池用透明電極の成膜原料にも使われる。",
    model3D: {
      atoms: [
        { type: "Zn", x: 0.0, y: 0.0, z: 0.0 },
        { type: "C", x: -1.95, y: 0.0, z: 0.0 },
        { type: "C", x: -2.71, y: 1.32, z: 0.0 },
        { type: "C", x: 1.95, y: 0.0, z: 0.0 },
        { type: "C", x: 2.71, y: -1.32, z: 0.0 },
        { type: "H", x: -2.31, y: -0.54, z: 0.89 },
        { type: "H", x: -2.31, y: -0.54, z: -0.89 },
        { type: "H", x: -3.79, y: 1.18, z: 0.0 },
        { type: "H", x: -2.43, y: 1.91, z: 0.89 },
        { type: "H", x: -2.43, y: 1.91, z: -0.89 },
        { type: "H", x: 2.31, y: 0.54, z: 0.89 },
        { type: "H", x: 2.31, y: 0.54, z: -0.89 },
        { type: "H", x: 3.79, y: -1.18, z: 0.0 },
        { type: "H", x: 2.43, y: -1.91, z: 0.89 },
        { type: "H", x: 2.43, y: -1.91, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 3, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 2, to: 7, order: 1 },
        { from: 2, to: 8, order: 1 },
        { from: 2, to: 9, order: 1 },
        { from: 3, to: 10, order: 1 },
        { from: 3, to: 11, order: 1 },
        { from: 4, to: 12, order: 1 },
        { from: 4, to: 13, order: 1 },
        { from: 4, to: 14, order: 1 }
      ]
    }
  },
  {
    id: "Zn(OCH3)2",
    formula: "Zn(OCH3)2",
    name: "亜鉛メトキシド (Zinc Methoxide)",
    geometry: "直線Zn中心＋両端メトキシ基 (CH3-O-Zn-O-CH3)",
    signature: "C(H-1,H-1,H-1,O-1)|C(H-1,H-1,H-1,O-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|O(C-1,Zn-1)|O(C-1,Zn-1)|Zn(O-1,O-1)",
    desc: "亜鉛の金属アルコキシドだ。ゾル・ゲル法による高純度な酸化亜鉛ナノ粒子や機能性薄膜の合成前駆体として、材料化学の分野で広く利用される。",
    model3D: {
      atoms: [
        { type: "Zn", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: -1.80, y: 0.0, z: 0.0 },
        { type: "O", x: 1.80, y: 0.0, z: 0.0 },
        { type: "C", x: -2.65, y: 1.14, z: 0.0 },
        { type: "C", x: 2.65, y: -1.14, z: 0.0 },
        { type: "H", x: -3.69, y: 0.81, z: 0.0 },
        { type: "H", x: -2.47, y: 1.75, z: 0.89 },
        { type: "H", x: -2.47, y: 1.75, z: -0.89 },
        { type: "H", x: 3.69, y: -0.81, z: 0.0 },
        { type: "H", x: 2.47, y: -1.75, z: 0.89 },
        { type: "H", x: 2.47, y: -1.75, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 3, to: 5, order: 1 },
        { from: 3, to: 6, order: 1 },
        { from: 3, to: 7, order: 1 },
        { from: 4, to: 8, order: 1 },
        { from: 4, to: 9, order: 1 },
        { from: 4, to: 10, order: 1 }
      ]
    }
  },
  {
    id: "Zn(HCOO)2",
    formula: "Zn(HCOO)2",
    name: "ギ酸亜鉛 (Zinc Formate)",
    geometry: "直線Zn中心＋両端ギ酸基 (H-C(=O)-O-Zn-O-C(=O)-H)",
    signature: "C(H-1,O-1,O-2)|C(H-1,O-1,O-2)|H(C-1)|H(C-1)|O(C-1,Zn-1)|O(C-1,Zn-1)|O(C-2)|O(C-2)|Zn(O-1,O-1)",
    desc: "ギ酸の亜鉛塩だ。繊維の防水加工剤や防腐剤として用いられるほか、熱分解すると高純度の酸化亜鉛が得られるため、触媒や電子材料の前駆体としても注目される。",
    model3D: {
      atoms: [
        { type: "Zn", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: -1.85, y: 0.0, z: 0.0 },
        { type: "C", x: -2.65, y: 1.05, z: 0.0 },
        { type: "O", x: -2.15, y: 2.18, z: 0.0 },
        { type: "H", x: -3.74, y: 0.90, z: 0.0 },
        { type: "O", x: 1.85, y: 0.0, z: 0.0 },
        { type: "C", x: 2.65, y: -1.05, z: 0.0 },
        { type: "O", x: 2.15, y: -2.18, z: 0.0 },
        { type: "H", x: 3.74, y: -0.90, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 2, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 },
        { from: 5, to: 6, order: 1 },
        { from: 6, to: 7, order: 2 },
        { from: 6, to: 8, order: 1 }
      ]
    }
  },
  {
    id: "Zn(CH3COO)2",
    formula: "Zn(CH3COO)2",
    name: "酢酸亜鉛 (Zinc Acetate)",
    geometry: "直線Zn中心＋両端酢酸基 (CH3-C(=O)-O-Zn-O-C(=O)-CH3)",
    signature: "C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|C(C-1,O-1,O-2)|C(C-1,O-1,O-2)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|O(C-1,Zn-1)|O(C-1,Zn-1)|O(C-2)|O(C-2)|Zn(O-1,O-1)",
    desc: "酢酸の亜鉛塩だ。医療分野では亜鉛欠乏症の治療薬や風邪ののど飴（トローチ）の有効成分として使われ、工業的には木材の防腐剤や金属有機構造体（MOF）合成の出発原料としても重要である。",
    model3D: {
      atoms: [
        { type: "Zn", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: -1.85, y: 0.0, z: 0.0 },
        { type: "C", x: -2.65, y: 1.05, z: 0.0 },
        { type: "O", x: -2.15, y: 2.18, z: 0.0 },
        { type: "C", x: -4.15, y: 0.85, z: 0.0 },
        { type: "H", x: -4.60, y: 1.84, z: 0.0 },
        { type: "H", x: -4.48, y: 0.31, z: 0.89 },
        { type: "H", x: -4.48, y: 0.31, z: -0.89 },
        { type: "O", x: 1.85, y: 0.0, z: 0.0 },
        { type: "C", x: 2.65, y: -1.05, z: 0.0 },
        { type: "O", x: 2.15, y: -2.18, z: 0.0 },
        { type: "C", x: 4.15, y: -0.85, z: 0.0 },
        { type: "H", x: 4.60, y: -1.84, z: 0.0 },
        { type: "H", x: 4.48, y: -0.31, z: 0.89 },
        { type: "H", x: 4.48, y: -0.31, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 2, to: 4, order: 1 },
        { from: 4, to: 5, order: 1 },
        { from: 4, to: 6, order: 1 },
        { from: 4, to: 7, order: 1 },
        { from: 0, to: 8, order: 1 },
        { from: 8, to: 9, order: 1 },
        { from: 9, to: 10, order: 2 },
        { from: 9, to: 11, order: 1 },
        { from: 11, to: 12, order: 1 },
        { from: 11, to: 13, order: 1 },
        { from: 11, to: 14, order: 1 }
      ]
    }
  },

{
    id: "AgH",
    formula: "AgH",
    name: "水素化銀 (Silver Hydride)",
    geometry: "直線構造 (2原子 / Ag-H 1.62 Å)",
    signature: "Ag(H-1)|H(Ag-1)",
    desc: "銀と水素からなる二原子分子だ。常温常圧の固体としては不安定で分解しやすいが、高温の気相中や極低温マトリックス中、さらには太陽や恒星の大気スペクトル中にも観測される分子として分光学的に研究されている。",
    model3D: {
      atoms: [
        { type: "Ag", x: -0.81, y: 0.0, z: 0.0 },
        { type: "H", x: 0.81, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }
      ]
    }
  },
  {
    id: "AgF",
    formula: "AgF",
    name: "フッ化銀(I) (Silver(I) Fluoride)",
    geometry: "直線構造 (2原子 / Ag-F 1.98 Å)",
    signature: "Ag(F-1)|F(Ag-1)",
    desc: "他のハロゲン化銀が水にほとんど溶けないのに対し、例外的に水へ極めてよく溶ける性質を持つ銀塩だ。有機合成におけるフッ素化剤として用いられるほか、歯科医療では虫歯の進行を抑える塗布剤としても利用される。",
    model3D: {
      atoms: [
        { type: "Ag", x: -0.99, y: 0.0, z: 0.0 },
        { type: "F", x: 0.99, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }
      ]
    }
  },
  {
    id: "AgCl",
    formula: "AgCl",
    name: "塩化銀 (Silver Chloride)",
    geometry: "直線構造 (2原子 / Ag-Cl 2.28 Å)",
    signature: "Ag(Cl-1)|Cl(Ag-1)",
    desc: "水に極めて溶けにくい白色沈殿として分析化学の塩化物イオン検出に欠かせない化合物だ。光を受けると分解して銀を析出する感光性を持ち、写真印画紙や調光レンズ（フォトクロミックレンズ）、pH測定用の参照電極に広く使われる。",
    model3D: {
      atoms: [
        { type: "Ag", x: -1.14, y: 0.0, z: 0.0 },
        { type: "Cl", x: 1.14, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }
      ]
    }
  },
  {
    id: "AgBr",
    formula: "AgBr",
    name: "臭化銀 (Silver Bromide)",
    geometry: "直線構造 (2原子 / Ag-Br 2.39 Å)",
    signature: "Ag(Br-1)|Br(Ag-1)",
    desc: "ハロゲン化銀の中でも特に優れた感光性を持つ淡黄色の結晶だ。銀塩写真フィルムの感光乳剤の主成分として写真史を支えてきた物質であり、赤外線を透過する光学材料としても利用される。",
    model3D: {
      atoms: [
        { type: "Ag", x: -1.195, y: 0.0, z: 0.0 },
        { type: "Br", x: 1.195, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }
      ]
    }
  },
  {
    id: "AgI",
    formula: "AgI",
    name: "ヨウ化銀 (Silver Iodide)",
    geometry: "直線構造 (2原子 / Ag-I 2.54 Å)",
    signature: "Ag(I-1)|I(Ag-1)",
    desc: "結晶構造が氷と非常によく似ているため、雲の中に散布して氷晶の核を作る「人工降雨（クラウドシーディング）」の薬剤として有名な黄色の塩だ。高温相では極めて高い銀イオン伝導性を示す超イオン伝導体としても知られる。",
    model3D: {
      atoms: [
        { type: "Ag", x: -1.27, y: 0.0, z: 0.0 },
        { type: "I", x: 1.27, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }
      ]
    }
  },
{
    id: "Ag2O",
    formula: "Ag2O",
    name: "酸化銀(I) (Silver(I) Oxide)",
    geometry: "直線/折れ線O中心構造 (Ag-O-Ag / Ag-O 2.05 Å)",
    signature: "Ag(O-1)|Ag(O-1)|O(Ag-1,Ag-1)",
    desc: "暗褐色の固体で、小型の酸化銀ボタン電池の正極活物質として広く利用される化合物だ。穏やかな酸化剤や有機合成の触媒としても使われ、加熱すると約200℃以上で銀と酸素に分解する。",
    model3D: {
      atoms: [
        { type: "O", x: 0.0, y: 0.0, z: 0.0 },
        { type: "Ag", x: -2.05, y: 0.0, z: 0.0 },
        { type: "Ag", x: 2.05, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "Ag2S",
    formula: "Ag2S",
    name: "硫化銀(I) (Silver(I) Sulfide)",
    geometry: "直線/折れ線S中心構造 (Ag-S-Ag / Ag-S 2.45 Å)",
    signature: "Ag(S-1)|Ag(S-1)|S(Ag-1,Ag-1)",
    desc: "銀製品が空気中の微量な硫化水素などと反応して黒ずむときの主成分となる黒色の硫化物だ。自然界では輝銀鉱（アキャンサイト）として産出し、写真乳剤の感光核形成やイオン選択性電極の材料としても知られる。",
    model3D: {
      atoms: [
        { type: "S", x: 0.0, y: 0.0, z: 0.0 },
        { type: "Ag", x: -2.45, y: 0.0, z: 0.0 },
        { type: "Ag", x: 2.45, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "Ag2CO3",
    formula: "Ag2CO3",
    name: "炭酸銀 (Silver Carbonate)",
    geometry: "平面炭酸骨格構造 (O=C(-O-Ag)2)",
    signature: "Ag(O-1)|Ag(O-1)|C(O-1,O-1,O-2)|O(Ag-1,C-1)|O(Ag-1,C-1)|O(C-2)",
    desc: "淡黄色の粉末で、光や熱に対して敏感な炭酸塩だ。有機合成においてはアルコールをアルデヒドやケトンへ酸化するフェチゾン試薬の成分や、カップリング反応の試薬として利用される。",
    model3D: {
      atoms: [
        { type: "C", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: 0.0, y: 1.22, z: 0.0 },
        { type: "O", x: -1.16, y: -0.67, z: 0.0 },
        { type: "O", x: 1.16, y: -0.67, z: 0.0 },
        { type: "Ag", x: -3.05, y: 0.10, z: 0.0 },
        { type: "Ag", x: 3.05, y: 0.10, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 3, to: 5, order: 1 }
      ]
    }
  },
  {
    id: "AgCN",
    formula: "AgCN",
    name: "シアン化銀 (Silver Cyanide)",
    geometry: "直線構造 (Ag-C≡N / Ag-C 2.06 Å)",
    signature: "Ag(C-1)|C(Ag-1,N-3)|N(C-3)",
    desc: "銀イオン水溶液にシアン化物イオンを加えると生じる白色の沈殿だ。銀めっき浴の調製や、ハロゲン化アルキルをイソニトリルへ変換する有機合成の試薬として利用される。",
    model3D: {
      atoms: [
        { type: "C", x: 0.0, y: 0.0, z: 0.0 },
        { type: "Ag", x: -2.06, y: 0.0, z: 0.0 },
        { type: "N", x: 1.16, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 3 }
      ]
    }
  },
  {
    id: "AgOCN",
    formula: "AgOCN",
    name: "シアン酸銀 (Silver Cyanate)",
    geometry: "折れ線O骨格構造 (Ag-O-C≡N)",
    signature: "Ag(O-1)|C(N-3,O-1)|N(C-3)|O(Ag-1,C-1)",
    desc: "シアン酸の銀塩だ。1828年にフリードリヒ・ヴェーラーがシアン酸アンモニウム（異性体）から尿素を合成し、無機物から有機物が作られることを示した近代有機化学の転換点とも深く関わる化合物群の一角である。",
    model3D: {
      atoms: [
        { type: "O", x: 0.0, y: 0.0, z: 0.0 },
        { type: "Ag", x: -2.05, y: 0.0, z: 0.0 },
        { type: "C", x: 1.38, y: 0.0, z: 0.0 },
        { type: "N", x: 2.54, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 2, to: 3, order: 3 }
      ]
    }
  },
{
    id: "HCOOAg",
    formula: "HCOOAg",
    name: "ギ酸銀 (Silver Formate)",
    geometry: "平面カルボキシ骨格 (H-C(=O)-O-Ag)",
    signature: "Ag(O-1)|C(H-1,O-1,O-2)|H(C-1)|O(Ag-1,C-1)|O(C-2)",
    desc: "ギ酸の銀塩だ。光や加熱によって金属銀と二酸化炭素・水素へ分解しやすい性質を持ち、銀鏡反応のモデル系や導電性銀ペースト・微細銀パターンの前駆体として研究・利用される。",
    model3D: {
      atoms: [
        { type: "C", x: 0.0, y: 0.0, z: 0.0 },
        { type: "H", x: -1.09, y: 0.0, z: 0.0 },
        { type: "O", x: 0.61, y: 1.06, z: 0.0 },
        { type: "O", x: 0.67, y: -1.16, z: 0.0 },
        { type: "Ag", x: 2.72, y: -1.16, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 2 },
        { from: 0, to: 3, order: 1 },
        { from: 3, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "CH3COOAg",
    formula: "CH3COOAg",
    name: "酢酸銀 (Silver Acetate)",
    geometry: "平面カルボキシ骨格＋メチル基 (CH3-C(=O)-O-Ag)",
    signature: "Ag(O-1)|C(C-1,H-1,H-1,H-1)|C(C-1,O-1,O-2)|H(C-1)|H(C-1)|H(C-1)|O(Ag-1,C-1)|O(C-2)",
    desc: "酢酸の銀塩だ。有機合成における脱ハロゲン化や炭素-炭素結合形成反応の試薬として利用されるほか、ハロゲン化銀の除去や分析化学の試薬としても使われる白色の結晶性粉末だ。",
    model3D: {
      atoms: [
        { type: "C", x: -1.50, y: 0.0, z: 0.0 },
        { type: "C", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: 0.61, y: 1.06, z: 0.0 },
        { type: "O", x: 0.67, y: -1.16, z: 0.0 },
        { type: "Ag", x: 2.72, y: -1.16, z: 0.0 },
        { type: "H", x: -1.86, y: 1.03, z: 0.0 },
        { type: "H", x: -1.86, y: -0.51, z: 0.89 },
        { type: "H", x: -1.86, y: -0.51, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 2 },
        { from: 1, to: 3, order: 1 },
        { from: 3, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 0, to: 7, order: 1 }
      ]
    }
  },
  {
    id: "AgOCH3",
    formula: "AgOCH3",
    name: "銀メトキシド (Silver Methoxide)",
    geometry: "折れ線O骨格＋四面体メチル基 (Ag-O-CH3)",
    signature: "Ag(O-1)|C(H-1,H-1,H-1,O-1)|H(C-1)|H(C-1)|H(C-1)|O(Ag-1,C-1)",
    desc: "メタノール由来の銀アルコキシドだ。有機合成における触媒や銀含有材料の前駆体として扱われ、銀-酸素結合の反応性を活かした錯体化学・材料化学の研究対象となる。",
    model3D: {
      atoms: [
        { type: "O", x: 0.0, y: 0.0, z: 0.0 },
        { type: "Ag", x: -2.05, y: 0.0, z: 0.0 },
        { type: "C", x: 1.23, y: 0.71, z: 0.0 },
        { type: "H", x: 2.08, y: 0.03, z: 0.0 },
        { type: "H", x: 1.28, y: 1.34, z: 0.89 },
        { type: "H", x: 1.28, y: 1.34, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 2, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 2, to: 5, order: 1 }
      ]
    }
  },
  {
    id: "AgOC2H5",
    formula: "AgOC2H5",
    name: "銀エトキシド (Silver Ethoxide)",
    geometry: "折れ線O骨格＋エチル鎖 (Ag-O-CH2-CH3)",
    signature: "Ag(O-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,O-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|O(Ag-1,C-1)",
    desc: "エタノールと銀成分から得られる銀アルコキシドだ。有機金属化学や薄膜形成プロセスにおける前駆体として検討されるほか、アルコキシド骨格の比較対象として有用な化合物である。",
    model3D: {
      atoms: [
        { type: "O", x: 0.0, y: 0.0, z: 0.0 },
        { type: "Ag", x: -2.05, y: 0.0, z: 0.0 },
        { type: "C", x: 1.23, y: 0.71, z: 0.0 },
        { type: "C", x: 2.55, y: -0.05, z: 0.0 },
        { type: "H", x: 1.23, y: 1.34, z: 0.89 },
        { type: "H", x: 1.23, y: 1.34, z: -0.89 },
        { type: "H", x: 3.49, y: 0.49, z: 0.0 },
        { type: "H", x: 2.55, y: -0.68, z: 0.89 },
        { type: "H", x: 2.55, y: -0.68, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 2, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 2, to: 5, order: 1 },
        { from: 3, to: 6, order: 1 },
        { from: 3, to: 7, order: 1 },
        { from: 3, to: 8, order: 1 }
      ]
    }
  },
  {
    id: "C2H5Ag",
    formula: "C2H5Ag",
    name: "エチル銀 (Ethylsilver)",
    geometry: "四面体鎖状構造 (Ag-CH2-CH3)",
    signature: "Ag(C-1)|C(Ag-1,C-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "エチル基が銀原子に直接結合した単純な有機銀化合物だ。熱的安定性が低く分解しやすい特性を持つため、有機金属化合物の安定性や結合解離の挙動を学ぶうえで興味深い分子である。",
    model3D: {
      atoms: [
        { type: "C", x: 0.0, y: 0.0, z: 0.0 },
        { type: "C", x: 1.32, y: 0.76, z: 0.0 },
        { type: "Ag", x: -2.06, y: 0.0, z: 0.0 },
        { type: "H", x: 0.0, y: -0.63, z: 0.89 },
        { type: "H", x: 0.0, y: -0.63, z: -0.89 },
        { type: "H", x: 2.18, y: 0.10, z: 0.0 },
        { type: "H", x: 1.37, y: 1.39, z: 0.89 },
        { type: "H", x: 1.37, y: 1.39, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 1, to: 7, order: 1 }
      ]
    }
  },
{
    id: "TiH4",
    formula: "TiH4",
    name: "水素化チタン(IV) (Titanium(IV) Hydride)",
    geometry: "四面体構造 (Ti-H / 1.71 Å)",
    signature: "H(Ti-1)|H(Ti-1)|H(Ti-1)|H(Ti-1)|Ti(H-1,H-1,H-1,H-1)",
    desc: "4価のチタン原子に4つの水素が結合した基本の水素化物だ。金属チタンの水素貯蔵や水素化関連の文脈とも結びつきやすく、4価の結合手の広がりを直感的に確かめられる分子である。",
    model3D: {
      atoms: [
        { type: "Ti", x: 0.0, y: 0.0, z: 0.0 },
        { type: "H", x: 0.99, y: 0.99, z: 0.99 },
        { type: "H", x: -0.99, y: -0.99, z: 0.99 },
        { type: "H", x: -0.99, y: 0.99, z: -0.99 },
        { type: "H", x: 0.99, y: -0.99, z: -0.99 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "TiF4",
    formula: "TiF4",
    name: "フッ化チタン(IV) (Titanium(IV) Fluoride)",
    geometry: "四面体構造 (Ti-F / 1.75 Å)",
    signature: "F(Ti-1)|F(Ti-1)|F(Ti-1)|F(Ti-1)|Ti(F-1,F-1,F-1,F-1)",
    desc: "吸湿性の高い白色固体で、強いルイス酸性を示す4価のフッ化物だ。有機合成におけるフッ素導入や重合・反応の触媒、特殊光学ガラスやフッ化物材料の原料として扱われる。",
    model3D: {
      atoms: [
        { type: "Ti", x: 0.0, y: 0.0, z: 0.0 },
        { type: "F", x: 1.01, y: 1.01, z: 1.01 },
        { type: "F", x: -1.01, y: -1.01, z: 1.01 },
        { type: "F", x: -1.01, y: 1.01, z: -1.01 },
        { type: "F", x: 1.01, y: -1.01, z: -1.01 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "TiCl4",
    formula: "TiCl4",
    name: "四塩化チタン (Titanium(IV) Tetrachloride)",
    geometry: "四面体構造 (Ti-Cl / 2.17 Å)",
    signature: "Cl(Ti-1)|Cl(Ti-1)|Cl(Ti-1)|Cl(Ti-1)|Ti(Cl-1,Cl-1,Cl-1,Cl-1)",
    desc: "金属チタン精錬の重要な中間体であり、湿った空気中で白煙を生じる代表的な4価塩化物だ。チーグラー・ナッタ系触媒の成分や有機合成のルイス酸試薬、酸化チタン顔料の出発原料としても広く利用される。",
    model3D: {
      atoms: [
        { type: "Ti", x: 0.0, y: 0.0, z: 0.0 },
        { type: "Cl", x: 1.25, y: 1.25, z: 1.25 },
        { type: "Cl", x: -1.25, y: -1.25, z: 1.25 },
        { type: "Cl", x: -1.25, y: 1.25, z: -1.25 },
        { type: "Cl", x: 1.25, y: -1.25, z: -1.25 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "TiO2",
    formula: "TiO2",
    name: "酸化チタン(IV) (Titanium(IV) Oxide)",
    geometry: "直線構造 (O=Ti=O / Ti=O 1.62 Å)",
    signature: "O(Ti-2)|O(Ti-2)|Ti(O-2,O-2)",
    desc: "非常に高い屈折率と隠蔽力を持ち、白色顔料の王道として塗料・プラスチック・紙・化粧品などに広く使われる酸化物だ。紫外線を受けると強い酸化力を示す光触媒としても有名である。",
    model3D: {
      atoms: [
        { type: "Ti", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: -1.62, y: 0.0, z: 0.0 },
        { type: "O", x: 1.62, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 2 }
      ]
    }
  },
  {
    id: "TiS2",
    formula: "TiS2",
    name: "二硫化チタン (Titanium(IV) Disulfide)",
    geometry: "直線構造 (S=Ti=S / Ti=S 2.08 Å)",
    signature: "S(Ti-2)|S(Ti-2)|Ti(S-2,S-2)",
    desc: "層状構造と電気伝導性を併せ持つ4価の硫化物だ。リチウムイオン電池や固体電池の電極材料研究、さらには潤滑や機能性材料の文脈でも注目される化合物である。",
    model3D: {
      atoms: [
        { type: "Ti", x: 0.0, y: 0.0, z: 0.0 },
        { type: "S", x: -2.08, y: 0.0, z: 0.0 },
        { type: "S", x: 2.08, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 2 }
      ]
    }
  },
{
    id: "Ti(OH)4",
    formula: "Ti(OH)4",
    name: "水酸化チタン(IV) (Titanium(IV) Hydroxide)",
    geometry: "四面体Ti中心＋ヒドロキシ基 (Ti(-OH)4)",
    signature: "H(O-1)|H(O-1)|H(O-1)|H(O-1)|O(H-1,Ti-1)|O(H-1,Ti-1)|O(H-1,Ti-1)|O(H-1,Ti-1)|Ti(O-1,O-1,O-1,O-1)",
    desc: "4価のチタン原子に4つのヒドロキシ基が結びついた含水酸化物・水酸化物モデルだ。加水分解や脱水縮合を経て酸化チタン網目へ変化する前駆体イメージを掴みやすい分子である。",
    model3D: {
      atoms: [
        { type: "Ti", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: 1.05, y: 1.05, z: 1.05 },
        { type: "O", x: -1.05, y: -1.05, z: 1.05 },
        { type: "O", x: -1.05, y: 1.05, z: -1.05 },
        { type: "O", x: 1.05, y: -1.05, z: -1.05 },
        { type: "H", x: 1.65, y: 1.65, z: 0.45 },
        { type: "H", x: -1.65, y: -1.65, z: 0.45 },
        { type: "H", x: -1.65, y: 1.65, z: -0.45 },
        { type: "H", x: 1.65, y: -1.65, z: -0.45 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 2, to: 6, order: 1 },
        { from: 3, to: 7, order: 1 },
        { from: 4, to: 8, order: 1 }
      ]
    }
  },
  {
    id: "Ti(OCH3)4",
    formula: "Ti(OCH3)4",
    name: "チタン(IV)メトキシド (Titanium(IV) Methoxide)",
    geometry: "四面体Ti中心＋メトキシ基 (Ti(-OCH3)4)",
    signature: "C(H-1,H-1,H-1,O-1)|C(H-1,H-1,H-1,O-1)|C(H-1,H-1,H-1,O-1)|C(H-1,H-1,H-1,O-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|O(C-1,Ti-1)|O(C-1,Ti-1)|O(C-1,Ti-1)|O(C-1,Ti-1)|Ti(O-1,O-1,O-1,O-1)",
    desc: "4つのメトキシ基を持つチタンアルコキシドだ。ゾル・ゲル法による薄膜形成や酸化チタン微粒子合成の原料群の一角として扱われ、加水分解反応のモデルとしてもよく知られる。",
    model3D: {
      atoms: [
        { type: "Ti", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: 1.05, y: 1.05, z: 1.05 },
        { type: "O", x: -1.05, y: -1.05, z: 1.05 },
        { type: "O", x: -1.05, y: 1.05, z: -1.05 },
        { type: "O", x: 1.05, y: -1.05, z: -1.05 },
        { type: "C", x: 2.25, y: 1.35, z: 0.65 },
        { type: "C", x: -2.25, y: -1.35, z: 0.65 },
        { type: "C", x: -2.25, y: 1.35, z: -0.65 },
        { type: "C", x: 2.25, y: -1.35, z: -0.65 },
        { type: "H", x: 2.95, y: 0.52, z: 0.65 },
        { type: "H", x: 2.15, y: 1.75, z: -0.35 },
        { type: "H", x: 2.65, y: 2.12, z: 1.32 },
        { type: "H", x: -2.95, y: -0.52, z: 0.65 },
        { type: "H", x: -2.15, y: -1.75, z: -0.35 },
        { type: "H", x: -2.65, y: -2.12, z: 1.32 },
        { type: "H", x: -2.95, y: 0.52, z: -0.65 },
        { type: "H", x: -2.15, y: 1.75, z: 0.35 },
        { type: "H", x: -2.65, y: 2.12, z: -1.32 },
        { type: "H", x: 2.95, y: -0.52, z: -0.65 },
        { type: "H", x: 2.15, y: -1.75, z: 0.35 },
        { type: "H", x: 2.65, y: -2.12, z: -1.32 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 2, to: 6, order: 1 },
        { from: 3, to: 7, order: 1 },
        { from: 4, to: 8, order: 1 },
        { from: 5, to: 9, order: 1 },
        { from: 5, to: 10, order: 1 },
        { from: 5, to: 11, order: 1 },
        { from: 6, to: 12, order: 1 },
        { from: 6, to: 13, order: 1 },
        { from: 6, to: 14, order: 1 },
        { from: 7, to: 15, order: 1 },
        { from: 7, to: 16, order: 1 },
        { from: 7, to: 17, order: 1 },
        { from: 8, to: 18, order: 1 },
        { from: 8, to: 19, order: 1 },
        { from: 8, to: 20, order: 1 }
      ]
    }
  },
  {
    id: "Ti(OC2H5)4",
    formula: "Ti(OC2H5)4",
    name: "チタン(IV)エトキシド (Titanium(IV) Ethoxide)",
    geometry: "四面体Ti中心＋エトキシ基 (Ti(-OC2H5)4)",
    signature: "C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,O-1)|C(C-1,H-1,H-1,O-1)|C(C-1,H-1,H-1,O-1)|C(C-1,H-1,H-1,O-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|O(C-1,Ti-1)|O(C-1,Ti-1)|O(C-1,Ti-1)|O(C-1,Ti-1)|Ti(O-1,O-1,O-1,O-1)",
    desc: "エタノール由来の代表的なチタンアルコキシドだ。コーティング剤や酸化チタン薄膜・ナノ粒子の作製、さらには有機合成におけるルイス酸・反応制御試薬としても広く利用される。",
    model3D: {
      atoms: [
        { type: "Ti", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: 1.05, y: 1.05, z: 1.05 },
        { type: "O", x: -1.05, y: -1.05, z: 1.05 },
        { type: "O", x: -1.05, y: 1.05, z: -1.05 },
        { type: "O", x: 1.05, y: -1.05, z: -1.05 },
        { type: "C", x: 2.25, y: 1.35, z: 0.65 },
        { type: "C", x: -2.25, y: -1.35, z: 0.65 },
        { type: "C", x: -2.25, y: 1.35, z: -0.65 },
        { type: "C", x: 2.25, y: -1.35, z: -0.65 },
        { type: "C", x: 3.45, y: 0.45, z: 0.85 },
        { type: "C", x: -3.45, y: -0.45, z: 0.85 },
        { type: "C", x: -3.45, y: 0.45, z: -0.85 },
        { type: "C", x: 3.45, y: -0.45, z: -0.85 },
        { type: "H", x: 2.15, y: 1.75, z: -0.35 },
        { type: "H", x: 2.45, y: 2.22, z: 1.28 },
        { type: "H", x: -2.15, y: -1.75, z: -0.35 },
        { type: "H", x: -2.45, y: -2.22, z: 1.28 },
        { type: "H", x: -2.15, y: 1.75, z: 0.35 },
        { type: "H", x: -2.45, y: 2.22, z: -1.28 },
        { type: "H", x: 2.15, y: -1.75, z: 0.35 },
        { type: "H", x: 2.45, y: -2.22, z: -1.28 },
        { type: "H", x: 4.35, y: 0.85, z: 0.38 },
        { type: "H", x: 3.65, y: 0.35, z: 1.92 },
        { type: "H", x: 3.25, y: -0.55, z: 0.45 },
        { type: "H", x: -4.35, y: -0.85, z: 0.38 },
        { type: "H", x: -3.65, y: -0.35, z: 1.92 },
        { type: "H", x: -3.25, y: 0.55, z: 0.45 },
        { type: "H", x: -4.35, y: 0.85, z: -0.38 },
        { type: "H", x: -3.65, y: -0.35, z: -1.92 },
        { type: "H", x: -3.25, y: -0.55, z: -0.45 },
        { type: "H", x: 4.35, y: -0.85, z: -0.38 },
        { type: "H", x: 3.65, y: 0.35, z: -1.92 },
        { type: "H", x: 3.25, y: -0.55, z: -0.45 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 2, to: 6, order: 1 },
        { from: 3, to: 7, order: 1 },
        { from: 4, to: 8, order: 1 },
        { from: 5, to: 9, order: 1 },
        { from: 6, to: 10, order: 1 },
        { from: 7, to: 11, order: 1 },
        { from: 8, to: 12, order: 1 },
        { from: 5, to: 13, order: 1 },
        { from: 5, to: 14, order: 1 },
        { from: 6, to: 15, order: 1 },
        { from: 6, to: 16, order: 1 },
        { from: 7, to: 17, order: 1 },
        { from: 7, to: 18, order: 1 },
        { from: 8, to: 19, order: 1 },
        { from: 8, to: 20, order: 1 },
        { from: 9, to: 21, order: 1 },
        { from: 9, to: 22, order: 1 },
        { from: 9, to: 23, order: 1 },
        { from: 10, to: 24, order: 1 },
        { from: 10, to: 25, order: 1 },
        { from: 10, to: 26, order: 1 },
        { from: 11, to: 27, order: 1 },
        { from: 11, to: 28, order: 1 },
        { from: 11, to: 29, order: 1 },
        { from: 12, to: 30, order: 1 },
        { from: 12, to: 31, order: 1 },
        { from: 12, to: 32, order: 1 }
      ]
    }
  },
  {
    id: "Ti(CH3)4",
    formula: "Ti(CH3)4",
    name: "テトラメチルチタン (Tetramethyltitanium)",
    geometry: "四面体Ti中心＋4つのメチル基 (Ti(CH3)4)",
    signature: "C(H-1,H-1,H-1,Ti-1)|C(H-1,H-1,H-1,Ti-1)|C(H-1,H-1,H-1,Ti-1)|C(H-1,H-1,H-1,Ti-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|Ti(C-1,C-1,C-1,C-1)",
    desc: "4価のチタン中心に4つのメチル基が直接結合した有機チタン化合物だ。熱分解や反応性の高さを示す遷移金属アルキルの代表例であり、炭素-金属結合の性質を学ぶうえでも興味深い分子である。",
    model3D: {
      atoms: [
        { type: "Ti", x: 0.0, y: 0.0, z: 0.0 },
        { type: "C", x: 1.22, y: 1.22, z: 1.22 },
        { type: "C", x: -1.22, y: -1.22, z: 1.22 },
        { type: "C", x: -1.22, y: 1.22, z: -1.22 },
        { type: "C", x: 1.22, y: -1.22, z: -1.22 },
        { type: "H", x: 1.98, y: 0.58, z: 1.62 },
        { type: "H", x: 1.58, y: 1.98, z: 0.52 },
        { type: "H", x: 0.72, y: 1.68, z: 2.08 },
        { type: "H", x: -1.98, y: -0.58, z: 1.62 },
        { type: "H", x: -1.58, y: -1.98, z: 0.52 },
        { type: "H", x: -0.72, y: -1.68, z: 2.08 },
        { type: "H", x: -1.98, y: 0.58, z: -1.62 },
        { type: "H", x: -1.58, y: 1.98, z: -0.52 },
        { type: "H", x: -0.72, y: 1.68, z: -2.08 },
        { type: "H", x: 1.98, y: -0.58, z: -1.62 },
        { type: "H", x: 1.58, y: -1.98, z: -0.52 },
        { type: "H", x: 0.72, y: -1.68, z: -2.08 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 1, to: 7, order: 1 },
        { from: 2, to: 8, order: 1 },
        { from: 2, to: 9, order: 1 },
        { from: 2, to: 10, order: 1 },
        { from: 3, to: 11, order: 1 },
        { from: 3, to: 12, order: 1 },
        { from: 3, to: 13, order: 1 },
        { from: 4, to: 14, order: 1 },
        { from: 4, to: 15, order: 1 },
        { from: 4, to: 16, order: 1 }
      ]
    }
  },
  {
    id: "Ti(C2H5)4",
    formula: "Ti(C2H5)4",
    name: "テトラエチルチタン (Tetraethyltitanium)",
    geometry: "四面体Ti中心＋4つのエチル基 (Ti(C2H5)4)",
    signature: "C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,Ti-1)|C(C-1,H-1,H-1,Ti-1)|C(C-1,H-1,H-1,Ti-1)|C(C-1,H-1,H-1,Ti-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|Ti(C-1,C-1,C-1,C-1)",
    desc: "4価のチタン原子に4つのエチル基が結合した有機チタン分子だ。4方向へ伸びるアルキル鎖の立体的な広がりを3Dビューアで眺めると、四面体中心の存在感が際立つ。",
    model3D: {
      atoms: [
        { type: "Ti", x: 0.0, y: 0.0, z: 0.0 },
        { type: "C", x: 1.22, y: 1.22, z: 1.22 },
        { type: "C", x: -1.22, y: -1.22, z: 1.22 },
        { type: "C", x: -1.22, y: 1.22, z: -1.22 },
        { type: "C", x: 1.22, y: -1.22, z: -1.22 },
        { type: "C", x: 2.38, y: 0.42, z: 1.82 },
        { type: "C", x: -2.38, y: -0.42, z: 1.82 },
        { type: "C", x: -2.38, y: 0.42, z: -1.82 },
        { type: "C", x: 2.38, y: -0.42, z: -1.82 },
        { type: "H", x: 1.58, y: 1.98, z: 0.52 },
        { type: "H", x: 0.72, y: 1.68, z: 2.08 },
        { type: "H", x: -1.58, y: -1.98, z: 0.52 },
        { type: "H", x: -0.72, y: -1.68, z: 2.08 },
        { type: "H", x: -1.58, y: 1.98, z: -0.52 },
        { type: "H", x: -0.72, y: 1.68, z: -2.08 },
        { type: "H", x: 1.58, y: -1.98, z: -0.52 },
        { type: "H", x: 0.72, y: -1.68, z: -2.08 },
        { type: "H", x: 3.18, y: 1.05, z: 2.22 },
        { type: "H", x: 2.78, y: -0.22, z: 1.02 },
        { type: "H", x: 1.98, y: -0.22, z: 2.62 },
       { type: "H", x: -3.18, y: -1.05, z: 2.22 },
        { type: "H", x: -2.78, y: 0.22, z: 1.02 },
        { type: "H", x: -1.98, y: 0.22, z: 2.62 },
        { type: "H", x: -3.18, y: 1.05, z: -2.22 },
        { type: "H", x: -2.78, y: -0.22, z: -1.02 },
        { type: "H", x: -1.98, y: -0.22, z: -2.62 },
        { type: "H", x: 3.18, y: -1.05, z: -2.22 },
        { type: "H", x: 2.78, y: 0.22, z: -1.02 },
        { type: "H", x: 1.98, y: 0.22, z: -2.62 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 2, to: 6, order: 1 },
        { from: 3, to: 7, order: 1 },
        { from: 4, to: 8, order: 1 },
        { from: 1, to: 9, order: 1 },
        { from: 1, to: 10, order: 1 },
        { from: 2, to: 11, order: 1 },
        { from: 2, to: 12, order: 1 },
        { from: 3, to: 13, order: 1 },
        { from: 3, to: 14, order: 1 },
        { from: 4, to: 15, order: 1 },
        { from: 4, to: 16, order: 1 },
        { from: 5, to: 17, order: 1 },
        { from: 5, to: 18, order: 1 },
        { from: 5, to: 19, order: 1 },
        { from: 6, to: 20, order: 1 },
        { from: 6, to: 21, order: 1 },
        { from: 6, to: 22, order: 1 },
        { from: 7, to: 23, order: 1 },
        { from: 7, to: 24, order: 1 },
        { from: 7, to: 25, order: 1 },
        { from: 8, to: 26, order: 1 },
        { from: 8, to: 27, order: 1 },
        { from: 8, to: 28, order: 1 }
      ]
    }
  },
{
    id: "NiH2",
    formula: "NiH2",
    name: "水素化ニッケル(II) (Nickel(II) Hydride)",
    geometry: "折れ線構造 (H-Ni-H)",
    signature: "H(Ni-1)|H(Ni-1)|Ni(H-1,H-1)",
    desc: "2価のニッケル原子に2つの水素が結合した基本の水素化物モデルだ。ニッケル系蓄電池や水素関連反応の文脈と結びつきやすく、2価の結合手のシンプルさを確かめられる分子である。",
    model3D: {
      atoms: [
        { type: "Ni", x: 0.0, y: 0.0, z: 0.0 },
        { type: "H", x: -1.15, y: -0.75, z: 0.0 },
        { type: "H", x: 1.15, y: -0.75, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "NiF2",
    formula: "NiF2",
    name: "フッ化ニッケル(II) (Nickel(II) Fluoride)",
    geometry: "折れ線構造 (F-Ni-F / Ni-F 1.73 Å)",
    signature: "F(Ni-1)|F(Ni-1)|Ni(F-1,F-1)",
    desc: "淡緑色〜黄緑色の結晶性を示す2価のフッ化物だ。フッ素化反応の試薬や特殊光学・フッ化物材料の文脈で扱われ、高い電気陰性度を持つフッ素との組み合わせを分かりやすく見られる。",
    model3D: {
      atoms: [
        { type: "Ni", x: 0.0, y: 0.0, z: 0.0 },
        { type: "F", x: -1.25, y: -0.82, z: 0.0 },
        { type: "F", x: 1.25, y: -0.82, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "NiCl2",
    formula: "NiCl2",
    name: "塩化ニッケル(II) (Nickel(II) Chloride)",
    geometry: "折れ線構造 (Cl-Ni-Cl / Ni-Cl 2.08 Å)",
    signature: "Cl(Ni-1)|Cl(Ni-1)|Ni(Cl-1,Cl-1)",
    desc: "ニッケルめっきやニッケル化合物合成の定番出発物質としてよく知られる2価の塩化物だ。無水物と水和物で色調や扱いが変わる点も特徴的で、遷移金属塩の代表格のひとつである。",
    model3D: {
      atoms: [
        { type: "Ni", x: 0.0, y: 0.0, z: 0.0 },
        { type: "Cl", x: -1.52, y: -0.95, z: 0.0 },
        { type: "Cl", x: 1.52, y: -0.95, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "NiO",
    formula: "NiO",
    name: "酸化ニッケル(II) (Nickel(II) Oxide)",
    geometry: "二原子直線構造 (Ni=O / 1.63 Å)",
    signature: "Ni(O-2)|O(Ni-2)",
    desc: "緑色〜黒色の固体として知られ、触媒・ガスセンサ・電池材料やセラミックス・顔料などの分野で幅広く登場する2価の酸化物だ。二重結合1本で完結するシンプルな構造を持つ。",
    model3D: {
      atoms: [
        { type: "Ni", x: -0.82, y: 0.0, z: 0.0 },
        { type: "O", x: 0.81, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 }
      ]
    }
  },
  {
    id: "NiS",
    formula: "NiS",
    name: "硫化ニッケル(II) (Nickel(II) Sulfide)",
    geometry: "二原子直線構造 (Ni=S / 1.98 Å)",
    signature: "Ni(S-2)|S(Ni-2)",
    desc: "硫黄とニッケルが2価の結合で結ばれた代表的な硫化物だ。鉱物・触媒・電気化学や硫化物系材料の文脈で顔を出すことがあり、酸化ニッケル（NiO）との対比でも見やすい分子である。",
    model3D: {
      atoms: [
        { type: "Ni", x: -0.99, y: 0.0, z: 0.0 },
        { type: "S", x: 0.99, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 }
      ]
    }
  },
{
    id: "Ni(OH)2",
    formula: "Ni(OH)2",
    name: "水酸化ニッケル(II) (Nickel(II) Hydroxide)",
    geometry: "折れ線Ni中心＋ヒドロキシ基 (Ni(-OH)2)",
    signature: "H(O-1)|H(O-1)|Ni(O-1,O-1)|O(H-1,Ni-1)|O(H-1,Ni-1)",
    desc: "淡緑色の固体として知られ、ニッケル水素電池やニッケルカドミウム電池の正極活物質として広く使われる2価の水酸化物だ。加熱すると脱水して酸化ニッケル(II)へ変化する。",
    model3D: {
      atoms: [
        { type: "Ni", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: -1.32, y: -0.78, z: 0.0 },
        { type: "O", x: 1.32, y: -0.78, z: 0.0 },
        { type: "H", x: -2.05, y: -0.15, z: 0.0 },
        { type: "H", x: 2.05, y: -0.15, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "Ni(OCH3)2",
    formula: "Ni(OCH3)2",
    name: "ニッケル(II)メトキシド (Nickel(II) Methoxide)",
    geometry: "折れ線Ni中心＋メトキシ基 (Ni(-OCH3)2)",
    signature: "C(H-1,H-1,H-1,O-1)|C(H-1,H-1,H-1,O-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|Ni(O-1,O-1)|O(C-1,Ni-1)|O(C-1,Ni-1)",
    desc: "2価のニッケル原子に2つのメトキシ基が結合した金属アルコキシドだ。酸化ニッケル薄膜や触媒担持体のゾル・ゲル前駆体モデルとして扱われる化合物である。",
    model3D: {
      atoms: [
        { type: "Ni", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: -1.32, y: -0.78, z: 0.0 },
        { type: "O", x: 1.32, y: -0.78, z: 0.0 },
        { type: "C", x: -2.55, y: -0.10, z: 0.0 },
        { type: "C", x: 2.55, y: -0.10, z: 0.0 },
        { type: "H", x: -3.35, y: -0.82, z: 0.0 },
        { type: "H", x: -2.62, y: 0.52, z: 0.89 },
        { type: "H", x: -2.62, y: 0.52, z: -0.89 },
        { type: "H", x: 3.35, y: -0.82, z: 0.0 },
        { type: "H", x: 2.62, y: 0.52, z: 0.89 },
        { type: "H", x: 2.62, y: 0.52, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 3, to: 5, order: 1 },
        { from: 3, to: 6, order: 1 },
        { from: 3, to: 7, order: 1 },
        { from: 4, to: 8, order: 1 },
        { from: 4, to: 9, order: 1 },
        { from: 4, to: 10, order: 1 }
      ]
    }
  },
  {
    id: "Ni(OC2H5)2",
    formula: "Ni(OC2H5)2",
    name: "ニッケル(II)エトキシド (Nickel(II) Ethoxide)",
    geometry: "折れ線Ni中心＋エトキシ基 (Ni(-OC2H5)2)",
    signature: "C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,O-1)|C(C-1,H-1,H-1,O-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|Ni(O-1,O-1)|O(C-1,Ni-1)|O(C-1,Ni-1)",
    desc: "エタノール由来の2つのエトキシ基を持つニッケルアルコキシドだ。有機溶媒へのなじみやすさを活かした薄膜形成や酸化物ナノ材料合成の前駆体として位置づけられる。",
    model3D: {
      atoms: [
        { type: "Ni", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: -1.32, y: -0.78, z: 0.0 },
        { type: "O", x: 1.32, y: -0.78, z: 0.0 },
        { type: "C", x: -2.55, y: -0.10, z: 0.0 },
        { type: "C", x: 2.55, y: -0.10, z: 0.0 },
        { type: "C", x: -3.72, y: -1.06, z: 0.0 },
        { type: "C", x: 3.72, y: -1.06, z: 0.0 },
        { type: "H", x: -2.62, y: 0.52, z: 0.89 },
        { type: "H", x: -2.62, y: 0.52, z: -0.89 },
        { type: "H", x: 2.62, y: 0.52, z: 0.89 },
        { type: "H", x: 2.62, y: 0.52, z: -0.89 },
        { type: "H", x: -4.65, y: -0.50, z: 0.0 },
        { type: "H", x: -3.68, y: -1.68, z: 0.89 },
        { type: "H", x: -3.68, y: -1.68, z: -0.89 },
        { type: "H", x: 4.65, y: -0.50, z: 0.0 },
        { type: "H", x: 3.68, y: -1.68, z: 0.89 },
        { type: "H", x: 3.68, y: -1.68, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 3, to: 5, order: 1 },
        { from: 4, to: 6, order: 1 },
        { from: 3, to: 7, order: 1 },
        { from: 3, to: 8, order: 1 },
        { from: 4, to: 9, order: 1 },
        { from: 4, to: 10, order: 1 },
        { from: 5, to: 11, order: 1 },
        { from: 5, to: 12, order: 1 },
        { from: 5, to: 13, order: 1 },
        { from: 6, to: 14, order: 1 },
        { from: 6, to: 15, order: 1 },
        { from: 6, to: 16, order: 1 }
      ]
    }
  },
  {
    id: "Ni(CH3)2",
    formula: "Ni(CH3)2",
    name: "ジメチルニッケル (Dimethylnickel)",
    geometry: "折れ線Ni中心＋2つのメチル基 (Ni(CH3)2)",
    signature: "C(H-1,H-1,H-1,Ni-1)|C(H-1,H-1,H-1,Ni-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|Ni(C-1,C-1)",
    desc: "2価のニッケル原子に2つのメチル基が直接結合した有機ニッケルモデルだ。クロスカップリングや有機金属触媒の中間体イメージを掴みやすいシンプルな分子である。",
    model3D: {
      atoms: [
        { type: "Ni", x: 0.0, y: 0.0, z: 0.0 },
        { type: "C", x: -1.55, y: -0.88, z: 0.0 },
        { type: "C", x: 1.55, y: -0.88, z: 0.0 },
        { type: "H", x: -2.42, y: -0.22, z: 0.0 },
        { type: "H", x: -1.58, y: -1.50, z: 0.89 },
        { type: "H", x: -1.58, y: -1.50, z: -0.89 },
        { type: "H", x: 2.42, y: -0.22, z: 0.0 },
        { type: "H", x: 1.58, y: -1.50, z: 0.89 },
        { type: "H", x: 1.58, y: -1.50, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 1, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 2, to: 6, order: 1 },
        { from: 2, to: 7, order: 1 },
        { from: 2, to: 8, order: 1 }
      ]
    }
  },
  {
    id: "Ni(C2H5)2",
    formula: "Ni(C2H5)2",
    name: "ジエチルニッケル (Diethylnickel)",
    geometry: "折れ線Ni中心＋2つのエチル基 (Ni(C2H5)2)",
    signature: "C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,Ni-1)|C(C-1,H-1,H-1,Ni-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|Ni(C-1,C-1)",
    desc: "2価のニッケル中心に2つのエチル基が伸びた有機ニッケル分子だ。ジメチルニッケルと比べて炭素鎖が1段伸びた立体感の違いを3Dビューアで分かりやすく比べられる。",
    model3D: {
      atoms: [
        { type: "Ni", x: 0.0, y: 0.0, z: 0.0 },
        { type: "C", x: -1.55, y: -0.88, z: 0.0 },
        { type: "C", x: 1.55, y: -0.88, z: 0.0 },
        { type: "C", x: -2.82, y: -0.04, z: 0.0 },
        { type: "C", x: 2.82, y: -0.04, z: 0.0 },
        { type: "H", x: -1.58, y: -1.50, z: 0.89 },
        { type: "H", x: -1.58, y: -1.50, z: -0.89 },
        { type: "H", x: 1.58, y: -1.50, z: 0.89 },
        { type: "H", x: 1.58, y: -1.50, z: -0.89 },
        { type: "H", x: -3.72, y: -0.66, z: 0.0 },
        { type: "H", x: -2.82, y: 0.58, z: 0.89 },
        { type: "H", x: -2.82, y: 0.58, z: -0.89 },
        { type: "H", x: 3.72, y: -0.66, z: 0.0 },
        { type: "H", x: 2.82, y: 0.58, z: 0.89 },
        { type: "H", x: 2.82, y: 0.58, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 2, to: 7, order: 1 },
        { from: 2, to: 8, order: 1 },
        { from: 3, to: 9, order: 1 },
        { from: 3, to: 10, order: 1 },
        { from: 3, to: 11, order: 1 },
        { from: 4, to: 12, order: 1 },
        { from: 4, to: 13, order: 1 },
        { from: 4, to: 14, order: 1 }
      ]
    }
  },
{
    id: "CuH2",
    formula: "CuH2",
    name: "水素化銅(II) (Copper(II) Hydride)",
    geometry: "折れ線構造 (H-Cu-H)",
    signature: "Cu(H-1,H-1)|H(Cu-1)|H(Cu-1)",
    desc: "2価の銅原子に2つの水素が結合した水素化物モデルだ。固定価数ルールのもとで、2本の単結合が作る折れ線骨格をシンプルに確かめられる分子である。",
    model3D: {
      atoms: [
        { type: "Cu", x: 0.0, y: 0.0, z: 0.0 },
        { type: "H", x: -1.18, y: -0.78, z: 0.0 },
        { type: "H", x: 1.18, y: -0.78, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "CuF2",
    formula: "CuF2",
    name: "フッ化銅(II) (Copper(II) Fluoride)",
    geometry: "折れ線構造 (F-Cu-F / Cu-F 1.72 Å)",
    signature: "Cu(F-1,F-1)|F(Cu-1)|F(Cu-1)",
    desc: "白色〜淡青色の結晶性を示す2価のフッ化物だ。フッ素化反応の試薬やフッ化物系材料・電池関連の文脈で扱われ、高い電気陰性度を持つフッ素と銅の結合を直感的に見られる。",
    model3D: {
      atoms: [
        { type: "Cu", x: 0.0, y: 0.0, z: 0.0 },
        { type: "F", x: -1.24, y: -0.82, z: 0.0 },
        { type: "F", x: 1.24, y: -0.82, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "CuCl2",
    formula: "CuCl2",
    name: "塩化銅(II) (Copper(II) Chloride)",
    geometry: "折れ線構造 (Cl-Cu-Cl / Cu-Cl 2.05 Å)",
    signature: "Cl(Cu-1)|Cl(Cu-1)|Cu(Cl-1,Cl-1)",
    desc: "無水物は黄褐色、水和物は青緑色を呈することでよく知られる2価の塩化物だ。有機合成や触媒反応、花火・炎色反応や電気化学の文脈でもなじみ深い定番化合物である。",
    model3D: {
      atoms: [
        { type: "Cu", x: 0.0, y: 0.0, z: 0.0 },
        { type: "Cl", x: -1.50, y: -0.94, z: 0.0 },
        { type: "Cl", x: 1.50, y: -0.94, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "CuO",
    formula: "CuO",
    name: "酸化銅(II) (Copper(II) Oxide)",
    geometry: "二原子直線構造 (Cu=O / 1.72 Å)",
    signature: "Cu(O-2)|O(Cu-2)",
    desc: "黒色の固体としてよく知られる2価の酸化物だ。酸化剤や触媒、顔料・ガラス・セラミックス着色、さらには半導体や電池関連材料の文脈でも頻繁に登場する代表的な分子である。",
    model3D: {
      atoms: [
        { type: "Cu", x: -0.86, y: 0.0, z: 0.0 },
        { type: "O", x: 0.86, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 }
      ]
    }
  },
  {
    id: "CuS",
    formula: "CuS",
    name: "硫化銅(II) (Copper(II) Sulfide)",
    geometry: "二原子直線構造 (Cu=S / 2.05 Å)",
    signature: "Cu(S-2)|S(Cu-2)",
    desc: "濃青色〜黒色の硫化物で、天然のコベリン（銅藍）とも結びつく2価の化合物だ。硫化物の沈殿反応や触媒・機能性材料の文脈で登場し、酸化銅(II)との対比でも見やすい分子である。",
    model3D: {
      atoms: [
        { type: "Cu", x: -1.03, y: 0.0, z: 0.0 },
        { type: "S", x: 1.02, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 }
      ]
    }
  },
{
    id: "Cu(OH)2",
    formula: "Cu(OH)2",
    name: "水酸化銅(II) (Copper(II) Hydroxide)",
    geometry: "折れ線Cu中心＋ヒドロキシ基 (Cu(-OH)2)",
    signature: "Cu(O-1,O-1)|H(O-1)|H(O-1)|O(Cu-1,H-1)|O(Cu-1,H-1)",
    desc: "鮮やかな淡青色の沈殿としてよく知られる2価の水酸化物だ。加熱すると容易に脱水して黒色の酸化銅(II)へ変化し、農薬（ボルドー液系）や顔料・銅塩合成の中間体としても登場する。",
    model3D: {
      atoms: [
        { type: "Cu", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: -1.35, y: -0.80, z: 0.0 },
        { type: "O", x: 1.35, y: -0.80, z: 0.0 },
        { type: "H", x: -2.08, y: -0.16, z: 0.0 },
        { type: "H", x: 2.08, y: -0.16, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "Cu(OCH3)2",
    formula: "Cu(OCH3)2",
    name: "銅(II)メトキシド (Copper(II) Methoxide)",
    geometry: "折れ線Cu中心＋メトキシ基 (Cu(-OCH3)2)",
    signature: "C(H-1,H-1,H-1,O-1)|C(H-1,H-1,H-1,O-1)|Cu(O-1,O-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|O(C-1,Cu-1)|O(C-1,Cu-1)",
    desc: "2価の銅原子に2つのメトキシ基が結合した銅アルコキシドだ。有機合成における銅触媒・試薬の前駆体や、酸化銅薄膜のゾル・ゲル原料モデルとして扱われる化合物である。",
    model3D: {
      atoms: [
        { type: "Cu", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: -1.35, y: -0.80, z: 0.0 },
        { type: "O", x: 1.35, y: -0.80, z: 0.0 },
        { type: "C", x: -2.58, y: -0.12, z: 0.0 },
        { type: "C", x: 2.58, y: -0.12, z: 0.0 },
        { type: "H", x: -3.38, y: -0.84, z: 0.0 },
        { type: "H", x: -2.65, y: 0.50, z: 0.89 },
        { type: "H", x: -2.65, y: 0.50, z: -0.89 },
        { type: "H", x: 3.38, y: -0.84, z: 0.0 },
        { type: "H", x: 2.65, y: 0.50, z: 0.89 },
        { type: "H", x: 2.65, y: 0.50, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 3, to: 5, order: 1 },
        { from: 3, to: 6, order: 1 },
        { from: 3, to: 7, order: 1 },
        { from: 4, to: 8, order: 1 },
        { from: 4, to: 9, order: 1 },
        { from: 4, to: 10, order: 1 }
      ]
    }
  },
  {
    id: "Cu(OC2H5)2",
    formula: "Cu(OC2H5)2",
    name: "銅(II)エトキシド (Copper(II) Ethoxide)",
    geometry: "折れ線Cu中心＋エトキシ基 (Cu(-OC2H5)2)",
    signature: "C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,O-1)|C(C-1,H-1,H-1,O-1)|Cu(O-1,O-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|O(C-1,Cu-1)|O(C-1,Cu-1)",
    desc: "エタノール由来の2つのエトキシ基を持つ銅アルコキシドだ。銅酸化物系材料や機能性薄膜の調製において、アルコキシ鎖の長さによる溶解性や反応性の違いを見るモデルになる。",
    model3D: {
      atoms: [
        { type: "Cu", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: -1.35, y: -0.80, z: 0.0 },
        { type: "O", x: 1.35, y: -0.80, z: 0.0 },
        { type: "C", x: -2.58, y: -0.12, z: 0.0 },
        { type: "C", x: 2.58, y: -0.12, z: 0.0 },
        { type: "C", x: -3.75, y: -1.08, z: 0.0 },
        { type: "C", x: 3.75, y: -1.08, z: 0.0 },
        { type: "H", x: -2.65, y: 0.50, z: 0.89 },
        { type: "H", x: -2.65, y: 0.50, z: -0.89 },
        { type: "H", x: 2.65, y: 0.50, z: 0.89 },
        { type: "H", x: 2.65, y: 0.50, z: -0.89 },
        { type: "H", x: -4.68, y: -0.52, z: 0.0 },
        { type: "H", x: -3.71, y: -1.70, z: 0.89 },
        { type: "H", x: -3.71, y: -1.70, z: -0.89 },
        { type: "H", x: 4.68, y: -0.52, z: 0.0 },
        { type: "H", x: 3.71, y: -1.70, z: 0.89 },
        { type: "H", x: 3.71, y: -1.70, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 3, to: 5, order: 1 },
        { from: 4, to: 6, order: 1 },
        { from: 3, to: 7, order: 1 },
        { from: 3, to: 8, order: 1 },
        { from: 4, to: 9, order: 1 },
        { from: 4, to: 10, order: 1 },
        { from: 5, to: 11, order: 1 },
        { from: 5, to: 12, order: 1 },
        { from: 5, to: 13, order: 1 },
        { from: 6, to: 14, order: 1 },
        { from: 6, to: 15, order: 1 },
        { from: 6, to: 16, order: 1 }
      ]
    }
  },
  {
    id: "Cu(CH3)2",
    formula: "Cu(CH3)2",
    name: "ジメチル銅 (Dimethylcopper)",
    geometry: "折れ線Cu中心＋2つのメチル基 (Cu(CH3)2)",
    signature: "C(Cu-1,H-1,H-1,H-1)|C(Cu-1,H-1,H-1,H-1)|Cu(C-1,C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "2価の銅原子に2つのメチル基が直接結合した有機銅モデルだ。ギルマン試薬などの有機銅反応の骨格イメージとつながりやすく、炭素-銅結合のシンプルさを確かめられる。",
    model3D: {
      atoms: [
        { type: "Cu", x: 0.0, y: 0.0, z: 0.0 },
        { type: "C", x: -1.58, y: -0.90, z: 0.0 },
        { type: "C", x: 1.58, y: -0.90, z: 0.0 },
        { type: "H", x: -2.45, y: -0.24, z: 0.0 },
        { type: "H", x: -1.61, y: -1.52, z: 0.89 },
        { type: "H", x: -1.61, y: -1.52, z: -0.89 },
        { type: "H", x: 2.45, y: -0.24, z: 0.0 },
        { type: "H", x: 1.61, y: -1.52, z: 0.89 },
        { type: "H", x: 1.61, y: -1.52, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 1, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 2, to: 6, order: 1 },
        { from: 2, to: 7, order: 1 },
        { from: 2, to: 8, order: 1 }
      ]
    }
  },
  {
    id: "Cu(C2H5)2",
    formula: "Cu(C2H5)2",
    name: "ジエチル銅 (Diethylcopper)",
    geometry: "折れ線Cu中心＋2つのエチル基 (Cu(C2H5)2)",
    signature: "C(C-1,Cu-1,H-1,H-1)|C(C-1,Cu-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|Cu(C-1,C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "2価の銅中心に2つのエチル基が伸びた有機銅分子だ。ジメチル銅から炭素鎖が1段伸びた立体的な広がりを、ジエチルニッケルとも並べて見比べられる。",
    model3D: {
      atoms: [
        { type: "Cu", x: 0.0, y: 0.0, z: 0.0 },
        { type: "C", x: -1.58, y: -0.90, z: 0.0 },
        { type: "C", x: 1.58, y: -0.90, z: 0.0 },
        { type: "C", x: -2.85, y: -0.06, z: 0.0 },
        { type: "C", x: 2.85, y: -0.06, z: 0.0 },
        { type: "H", x: -1.61, y: -1.52, z: 0.89 },
        { type: "H", x: -1.61, y: -1.52, z: -0.89 },
        { type: "H", x: 1.61, y: -1.52, z: 0.89 },
        { type: "H", x: 1.61, y: -1.52, z: -0.89 },
        { type: "H", x: -3.75, y: -0.68, z: 0.0 },
        { type: "H", x: -2.85, y: 0.56, z: 0.89 },
        { type: "H", x: -2.85, y: 0.56, z: -0.89 },
        { type: "H", x: 3.75, y: -0.68, z: 0.0 },
        { type: "H", x: 2.85, y: 0.56, z: 0.89 },
        { type: "H", x: 2.85, y: 0.56, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 2, to: 7, order: 1 },
        { from: 2, to: 8, order: 1 },
        { from: 3, to: 9, order: 1 },
        { from: 3, to: 10, order: 1 },
        { from: 3, to: 11, order: 1 },
        { from: 4, to: 12, order: 1 },
        { from: 4, to: 13, order: 1 },
        { from: 4, to: 14, order: 1 }
      ]
    }
  },
{
    id: "FeH3",
    formula: "FeH3",
    name: "水素化鉄(III) (Iron(III) Hydride)",
    geometry: "三角平面構造 (FeH3 / Fe-H 1.56 Å)",
    signature: "Fe(H-1,H-1,H-1)|H(Fe-1)|H(Fe-1)|H(Fe-1)",
    desc: "3価の鉄原子に3つの水素が結合した基本の水素化物モデルだ。4価（Ti）や2価（Ni, Cu）とは異なる3本手の三角平面バランスを直感的に確かめられる。",
    model3D: {
      atoms: [
        { type: "Fe", x: 0.0, y: 0.0, z: 0.0 },
        { type: "H", x: 0.0, y: 1.56, z: 0.0 },
        { type: "H", x: -1.35, y: -0.78, z: 0.0 },
        { type: "H", x: 1.35, y: -0.78, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 }
      ]
    }
  },
  {
    id: "FeF3",
    formula: "FeF3",
    name: "フッ化鉄(III) (Iron(III) Fluoride)",
    geometry: "三角平面構造 (FeF3 / Fe-F 1.76 Å)",
    signature: "F(Fe-1)|F(Fe-1)|F(Fe-1)|Fe(F-1,F-1,F-1)",
    desc: "淡緑色〜白色の結晶性を示す3価のフッ化物だ。有機合成におけるフッ素化・触媒反応や、リチウムイオン電池向け正極材料の研究文脈でも登場する化合物である。",
    model3D: {
      atoms: [
        { type: "Fe", x: 0.0, y: 0.0, z: 0.0 },
        { type: "F", x: 0.0, y: 1.76, z: 0.0 },
        { type: "F", x: -1.52, y: -0.88, z: 0.0 },
        { type: "F", x: 1.52, y: -0.88, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 }
      ]
    }
  },
  {
    id: "FeCl3",
    formula: "FeCl3",
    name: "塩化鉄(III) (Iron(III) Chloride)",
    geometry: "三角平面構造 (FeCl3 / Fe-Cl 2.14 Å)",
    signature: "Cl(Fe-1)|Cl(Fe-1)|Cl(Fe-1)|Fe(Cl-1,Cl-1,Cl-1)",
    desc: "プリント基板の銅エッチング液や水処理の凝集剤、さらには有機合成のルイス酸触媒・フェノール類の呈色試薬として幅広く活躍する代表的な3価塩化物だ。",
    model3D: {
      atoms: [
        { type: "Fe", x: 0.0, y: 0.0, z: 0.0 },
        { type: "Cl", x: 0.0, y: 2.14, z: 0.0 },
        { type: "Cl", x: -1.85, y: -1.07, z: 0.0 },
        { type: "Cl", x: 1.85, y: -1.07, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 }
      ]
    }
  },
  {
    id: "Fe2O3",
    formula: "Fe2O3",
    name: "酸化鉄(III) (Iron(III) Oxide)",
    geometry: "酸素架橋構造 (O=Fe-O-Fe=O)",
    signature: "Fe(O-1,O-2)|Fe(O-1,O-2)|O(Fe-1,Fe-1)|O(Fe-2)|O(Fe-2)",
    desc: "赤鉄鉱や赤錆・弁柄（べんがら）顔料の主成分として極めて身近な3価の酸化物だ。製鉄原料や磁性材料・触媒としても重要で、2つの鉄原子を酸素が橋渡しする骨格を持つ。",
    model3D: {
      atoms: [
        { type: "Fe", x: -1.55, y: -0.25, z: 0.0 },
        { type: "Fe", x: 1.55, y: -0.25, z: 0.0 },
        { type: "O", x: -3.05, y: 0.45, z: 0.0 },
        { type: "O", x: 0.0, y: 0.65, z: 0.0 },
        { type: "O", x: 3.05, y: 0.45, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 2, order: 2 },
        { from: 0, to: 3, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 1, to: 4, order: 2 }
      ]
    }
  },
  {
    id: "Fe2S3",
    formula: "Fe2S3",
    name: "硫化鉄(III) (Iron(III) Sulfide)",
    geometry: "硫黄架橋構造 (S=Fe-S-Fe=S)",
    signature: "Fe(S-1,S-2)|Fe(S-1,S-2)|S(Fe-1,Fe-1)|S(Fe-2)|S(Fe-2)",
    desc: "3価の鉄と硫黄からなる黒褐色の硫化物だ。酸化鉄(III)と同じ架橋骨格を持ち、鉄-硫黄系の鉱物化学や脱硫反応の文脈で酸化物と対比しながら見られる分子である。",
    model3D: {
      atoms: [
        { type: "Fe", x: -1.85, y: -0.30, z: 0.0 },
        { type: "Fe", x: 1.85, y: -0.30, z: 0.0 },
        { type: "S", x: -3.65, y: 0.55, z: 0.0 },
        { type: "S", x: 0.0, y: 0.80, z: 0.0 },
        { type: "S", x: 3.65, y: 0.55, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 2, order: 2 },
        { from: 0, to: 3, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 1, to: 4, order: 2 }
      ]
    }
  },
{
    id: "AuH",
    formula: "AuH",
    name: "水素化金(I) (Gold(I) Hydride)",
    geometry: "二原子直線構造 (Au-H / 1.52 Å)",
    signature: "Au(H-1)|H(Au-1)",
    desc: "1価の金原子と水素原子が単結合で結ばれたシンプルな二原子分子だ。相対論効果による金-水素結合の短さや、貴金属水素化物のモデルとして物理化学の文脈で注目される。",
    model3D: {
      atoms: [
        { type: "Au", x: -0.76, y: 0.0, z: 0.0 },
        { type: "H", x: 0.76, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }
      ]
    }
  },
  {
    id: "AuF",
    formula: "AuF",
    name: "フッ化金(I) (Gold(I) Fluoride)",
    geometry: "二原子直線構造 (Au-F / 1.92 Å)",
    signature: "Au(F-1)|F(Au-1)",
    desc: "1価の金とフッ素からなる二原子分子だ。電気陰性度が非常に高いフッ素と貴金属である金の組み合わせとして、気相分光学や理論化学の研究対象として知られる。",
    model3D: {
      atoms: [
        { type: "Au", x: -0.96, y: 0.0, z: 0.0 },
        { type: "F", x: 0.96, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }
      ]
    }
  },
  {
    id: "AuCl",
    formula: "AuCl",
    name: "塩化金(I) (Gold(I) Chloride)",
    geometry: "二原子直線構造 (Au-Cl / 2.20 Å)",
    signature: "Au(Cl-1)|Cl(Au-1)",
    desc: "淡黄色の固体として知られる1価の塩化金だ。有機合成における金触媒反応の前駆体や、各種金錯体を合成する際の出発物質として利用される定番化合物である。",
    model3D: {
      atoms: [
        { type: "Au", x: -1.10, y: 0.0, z: 0.0 },
        { type: "Cl", x: 1.10, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }
      ]
    }
  },
  {
    id: "Au2O",
    formula: "Au2O",
    name: "酸化金(I) (Gold(I) Oxide)",
    geometry: "折れ線構造 (Au-O-Au / Au-O 2.02 Å)",
    signature: "Au(O-1)|Au(O-1)|O(Au-1,Au-1)",
    desc: "酸素原子を2つの1価金原子が挟む折れ線構造の酸化物だ。酸化銀(I)と同じ骨格を持ち、金ナノ粒子の表面酸化や触媒活性点のモデルとして対比しやすい分子である。",
    model3D: {
      atoms: [
        { type: "O", x: 0.0, y: 0.65, z: 0.0 },
        { type: "Au", x: -1.65, y: -0.52, z: 0.0 },
        { type: "Au", x: 1.65, y: -0.52, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "Au2S",
    formula: "Au2S",
    name: "硫化金(I) (Gold(I) Sulfide)",
    geometry: "折れ線構造 (Au-S-Au / Au-S 2.28 Å)",
    signature: "Au(S-1)|Au(S-1)|S(Au-1,Au-1)",
    desc: "金と硫黄の強い親和性を反映した1価の硫化物だ。金表面へのチオール自己組織化単分子膜（SAM）や金ナノ材料の化学とも縁が深く、硫化銀(I)との比較も面白い。",
    model3D: {
      atoms: [
        { type: "S", x: 0.0, y: 0.78, z: 0.0 },
        { type: "Au", x: -1.85, y: -0.58, z: 0.0 },
        { type: "Au", x: 1.85, y: -0.58, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
{
    id: "Fe(OH)3",
    formula: "Fe(OH)3",
    name: "水酸化鉄(III) (Iron(III) Hydroxide)",
    geometry: "三角平面Fe中心＋ヒドロキシ基 (Fe(-OH)3)",
    signature: "Fe(O-1,O-1,O-1)|H(O-1)|H(O-1)|H(O-1)|O(Fe-1,H-1)|O(Fe-1,H-1)|O(Fe-1,H-1)",
    desc: "赤褐色の沈殿としてよく知られる3価の水酸化物だ。水処理における凝集沈殿や、加熱脱水によって酸化鉄(III)へ変化する過程を学ぶうえでも定番の化合物である。",
    model3D: {
      atoms: [
        { type: "Fe", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: 0.0, y: 1.82, z: 0.0 },
        { type: "O", x: -1.58, y: -0.91, z: 0.0 },
        { type: "O", x: 1.58, y: -0.91, z: 0.0 },
        { type: "H", x: 0.78, y: 2.38, z: 0.0 },
        { type: "H", x: -2.45, y: -0.45, z: 0.0 },
        { type: "H", x: 1.68, y: -1.88, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 1, to: 4, order: 1 },
        { from: 2, to: 5, order: 1 },
        { from: 3, to: 6, order: 1 }
      ]
    }
  },
  {
    id: "Fe(OCH3)3",
    formula: "Fe(OCH3)3",
    name: "鉄(III)メトキシド (Iron(III) Methoxide)",
    geometry: "三角平面Fe中心＋メトキシ基 (Fe(-OCH3)3)",
    signature: "C(H-1,H-1,H-1,O-1)|C(H-1,H-1,H-1,O-1)|C(H-1,H-1,H-1,O-1)|Fe(O-1,O-1,O-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|O(C-1,Fe-1)|O(C-1,Fe-1)|O(C-1,Fe-1)",
    desc: "3価の鉄原子に3つのメトキシ基が結合した鉄アルコキシドだ。ゾル・ゲル法による酸化鉄薄膜や磁性ナノ粒子合成の前駆体モデルとして位置づけられる。",
    model3D: {
      atoms: [
        { type: "Fe", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: 0.0, y: 1.82, z: 0.0 },
        { type: "O", x: -1.58, y: -0.91, z: 0.0 },
        { type: "O", x: 1.58, y: -0.91, z: 0.0 },
        { type: "C", x: 1.15, y: 2.65, z: 0.0 },
        { type: "C", x: -2.88, y: -0.32, z: 0.0 },
        { type: "C", x: 1.72, y: -2.32, z: 0.0 },
        { type: "H", x: 0.92, y: 3.72, z: 0.0 },
        { type: "H", x: 1.75, y: 2.42, z: 0.89 },
        { type: "H", x: 1.75, y: 2.42, z: -0.89 },
        { type: "H", x: -3.65, y: -1.10, z: 0.0 },
        { type: "H", x: -3.02, y: 0.30, z: 0.89 },
        { type: "H", x: -3.02, y: 0.30, z: -0.89 },
        { type: "H", x: 2.78, y: -2.58, z: 0.0 },
        { type: "H", x: 1.25, y: -2.75, z: 0.89 },
        { type: "H", x: 1.25, y: -2.75, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 1, to: 4, order: 1 },
        { from: 2, to: 5, order: 1 },
        { from: 3, to: 6, order: 1 },
        { from: 4, to: 7, order: 1 },
        { from: 4, to: 8, order: 1 },
        { from: 4, to: 9, order: 1 },
        { from: 5, to: 10, order: 1 },
        { from: 5, to: 11, order: 1 },
        { from: 5, to: 12, order: 1 },
        { from: 6, to: 13, order: 1 },
        { from: 6, to: 14, order: 1 },
        { from: 6, to: 15, order: 1 }
      ]
    }
  },
  {
    id: "Fe(OC2H5)3",
    formula: "Fe(OC2H5)3",
    name: "鉄(III)エトキシド (Iron(III) Ethoxide)",
    geometry: "三角平面Fe中心＋エトキシ基 (Fe(-OC2H5)3)",
    signature: "C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,O-1)|C(C-1,H-1,H-1,O-1)|C(C-1,H-1,H-1,O-1)|Fe(O-1,O-1,O-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|O(C-1,Fe-1)|O(C-1,Fe-1)|O(C-1,Fe-1)",
    desc: "エタノール由来の3つのエトキシ基を持つ鉄アルコキシドだ。酸化鉄コーティングや触媒担体作製の前駆体として扱われ、3方向へ伸びるエトキシ鎖の広がりが特徴的である。",
    model3D: {
      atoms: [
        { type: "Fe", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: 0.0, y: 1.82, z: 0.0 },
        { type: "O", x: -1.58, y: -0.91, z: 0.0 },
        { type: "O", x: 1.58, y: -0.91, z: 0.0 },
        { type: "C", x: 1.15, y: 2.65, z: 0.0 },
        { type: "C", x: -2.88, y: -0.32, z: 0.0 },
        { type: "C", x: 1.72, y: -2.32, z: 0.0 },
        { type: "C", x: 0.85, y: 4.14, z: 0.0 },
        { type: "C", x: -4.02, y: -1.32, z: 0.0 },
        { type: "C", x: 3.16, y: -2.82, z: 0.0 },
        { type: "H", x: 1.75, y: 2.42, z: 0.89 },
        { type: "H", x: 1.75, y: 2.42, z: -0.89 },
        { type: "H", x: -3.02, y: 0.30, z: 0.89 },
        { type: "H", x: -3.02, y: 0.30, z: -0.89 },
        { type: "H", x: 1.25, y: -2.75, z: 0.89 },
        { type: "H", x: 1.25, y: -2.75, z: -0.89 },
        { type: "H", x: 1.78, y: 4.72, z: 0.0 },
        { type: "H", x: 0.25, y: 4.42, z: 0.89 },
        { type: "H", x: 0.25, y: 4.42, z: -0.89 },
        { type: "H", x: -4.98, y: -0.80, z: 0.0 },
        { type: "H", x: -3.98, y: -1.94, z: 0.89 },
        { type: "H", x: -3.98, y: -1.94, z: -0.89 },
        { type: "H", x: 3.22, y: -3.91, z: 0.0 },
        { type: "H", x: 3.68, y: -2.42, z: 0.89 },
        { type: "H", x: 3.68, y: -2.42, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 1, to: 4, order: 1 },
        { from: 2, to: 5, order: 1 },
        { from: 3, to: 6, order: 1 },
        { from: 4, to: 7, order: 1 },
        { from: 5, to: 8, order: 1 },
        { from: 6, to: 9, order: 1 },
        { from: 4, to: 10, order: 1 },
        { from: 4, to: 11, order: 1 },
        { from: 5, to: 12, order: 1 },
        { from: 5, to: 13, order: 1 },
        { from: 6, to: 14, order: 1 },
        { from: 6, to: 15, order: 1 },
        { from: 7, to: 16, order: 1 },
        { from: 7, to: 17, order: 1 },
        { from: 7, to: 18, order: 1 },
        { from: 8, to: 19, order: 1 },
        { from: 8, to: 20, order: 1 },
        { from: 8, to: 21, order: 1 },
        { from: 9, to: 22, order: 1 },
        { from: 9, to: 23, order: 1 },
        { from: 9, to: 24, order: 1 }
      ]
    }
  },
  {
    id: "Fe(CH3)3",
    formula: "Fe(CH3)3",
    name: "トリメチル鉄 (Trimethyliron)",
    geometry: "三角平面Fe中心＋3つのメチル基 (Fe(CH3)3)",
    signature: "C(Fe-1,H-1,H-1,H-1)|C(Fe-1,H-1,H-1,H-1)|C(Fe-1,H-1,H-1,H-1)|Fe(C-1,C-1,C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "3価の鉄原子に3つのメチル基が直接結合した有機鉄モデルだ。鉄触媒によるクロスカップリング反応の活性種イメージを掴みやすいシンプルな骨格を持つ。",
    model3D: {
      atoms: [
        { type: "Fe", x: 0.0, y: 0.0, z: 0.0 },
        { type: "C", x: 0.0, y: 1.98, z: 0.0 },
        { type: "C", x: -1.71, y: -0.99, z: 0.0 },
        { type: "C", x: 1.71, y: -0.99, z: 0.0 },
        { type: "H", x: 0.0, y: 2.52, z: 0.95 },
        { type: "H", x: 0.89, y: 2.35, z: -0.52 },
        { type: "H", x: -0.89, y: 2.35, z: -0.52 },
        { type: "H", x: -2.62, y: -0.40, z: 0.0 },
        { type: "H", x: -1.75, y: -1.62, z: 0.89 },
        { type: "H", x: -1.75, y: -1.62, z: -0.89 },
        { type: "H", x: 2.62, y: -0.40, z: 0.0 },
        { type: "H", x: 1.75, y: -1.62, z: 0.89 },
        { type: "H", x: 1.75, y: -1.62, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 1, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 2, to: 7, order: 1 },
        { from: 2, to: 8, order: 1 },
        { from: 2, to: 9, order: 1 },
        { from: 3, to: 10, order: 1 },
        { from: 3, to: 11, order: 1 },
        { from: 3, to: 12, order: 1 }
      ]
    }
  },
  {
    id: "Fe(C2H5)3",
    formula: "Fe(C2H5)3",
    name: "トリエチル鉄 (Triethyliron)",
    geometry: "三角平面Fe中心＋3つのエチル基 (Fe(C2H5)3)",
    signature: "C(C-1,Fe-1,H-1,H-1)|C(C-1,Fe-1,H-1,H-1)|C(C-1,Fe-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|Fe(C-1,C-1,C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "3価の鉄中心から3方向へエチル基が伸びる有機鉄分子だ。トリメチル鉄と比べると腕が1段長くなり、3回対称の立体シルエットが3Dビューアで際立つ。",
    model3D: {
      atoms: [
        { type: "Fe", x: 0.0, y: 0.0, z: 0.0 },
        { type: "C", x: 0.0, y: 1.98, z: 0.0 },
        { type: "C", x: -1.71, y: -0.99, z: 0.0 },
        { type: "C", x: 1.71, y: -0.99, z: 0.0 },
        { type: "C", x: 1.25, y: 2.86, z: 0.0 },
        { type: "C", x: -3.10, y: -0.35, z: 0.0 },
        { type: "C", x: 1.85, y: -2.51, z: 0.0 },
        { type: "H", x: -0.62, y: 2.25, z: 0.89 },
        { type: "H", x: -0.62, y: 2.25, z: -0.89 },
        { type: "H", x: -1.65, y: -1.62, z: 0.89 },
        { type: "H", x: -1.65, y: -1.62, z: -0.89 },
        { type: "H", x: 2.28, y: -0.68, z: 0.89 },
        { type: "H", x: 2.28, y: -0.68, z: -0.89 },
        { type: "H", x: 1.25, y: 3.95, z: 0.0 },
        { type: "H", x: 1.85, y: 2.58, z: 0.89 },
        { type: "H", x: 1.85, y: 2.58, z: -0.89 },
        { type: "H", x: -3.95, y: -1.04, z: 0.0 },
        { type: "H", x: -3.18, y: 0.28, z: 0.89 },
        { type: "H", x: -3.18, y: 0.28, z: -0.89 },
        { type: "H", x: 2.91, y: -2.78, z: 0.0 },
        { type: "H", x: 1.38, y: -2.95, z: 0.89 },
        { type: "H", x: 1.38, y: -2.95, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 1, to: 4, order: 1 },
        { from: 2, to: 5, order: 1 },
        { from: 3, to: 6, order: 1 },
        { from: 1, to: 7, order: 1 },
        { from: 1, to: 8, order: 1 },
        { from: 2, to: 9, order: 1 },
        { from: 2, to: 10, order: 1 },
        { from: 3, to: 11, order: 1 },
        { from: 3, to: 12, order: 1 },
        { from: 4, to: 13, order: 1 },
        { from: 4, to: 14, order: 1 },
        { from: 4, to: 15, order: 1 },
        { from: 5, to: 16, order: 1 },
        { from: 5, to: 17, order: 1 },
        { from: 5, to: 18, order: 1 },
        { from: 6, to: 19, order: 1 },
        { from: 6, to: 20, order: 1 },
        { from: 6, to: 21, order: 1 }
      ]
    }
  },
{
    id: "AuOH",
    formula: "AuOH",
    name: "水酸化金(I) (Gold(I) Hydroxide)",
    geometry: "折れ線構造 (Au-O-H)",
    signature: "Au(O-1)|H(O-1)|O(Au-1,H-1)",
    desc: "1価の金原子にヒドロキシ基が結合したシンプルな水酸化物モデルだ。金触媒表面での水酸基種や、酸化金(I)へ脱水する前駆体イメージを掴みやすい分子である。",
    model3D: {
      atoms: [
        { type: "O", x: 0.0, y: 0.0, z: 0.0 },
        { type: "Au", x: -2.02, y: 0.0, z: 0.0 },
        { type: "H", x: 0.35, y: 0.90, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "AuOCH3",
    formula: "AuOCH3",
    name: "金(I)メトキシド (Gold(I) Methoxide)",
    geometry: "折れ線O骨格＋四面体メチル基 (Au-O-CH3)",
    signature: "Au(O-1)|C(H-1,H-1,H-1,O-1)|H(C-1)|H(C-1)|H(C-1)|O(Au-1,C-1)",
    desc: "メタノール由来の1価金アルコキシドだ。有機合成における金触媒反応の中間体や、銀メトキシド（AgOCH3）との貴金属比較モデルとして見やすい構造を持つ。",
    model3D: {
      atoms: [
        { type: "O", x: 0.0, y: 0.0, z: 0.0 },
        { type: "Au", x: -2.02, y: 0.0, z: 0.0 },
        { type: "C", x: 1.23, y: 0.71, z: 0.0 },
        { type: "H", x: 2.08, y: 0.03, z: 0.0 },
        { type: "H", x: 1.28, y: 1.34, z: 0.89 },
        { type: "H", x: 1.28, y: 1.34, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 2, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 2, to: 5, order: 1 }
      ]
    }
  },
  {
    id: "AuOC2H5",
    formula: "AuOC2H5",
    name: "金(I)エトキシド (Gold(I) Ethoxide)",
    geometry: "折れ線O骨格＋エチル鎖 (Au-O-CH2-CH3)",
    signature: "Au(O-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,O-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|O(Au-1,C-1)",
    desc: "エタノール由来の1価金アルコキシドだ。酸素を介した金-有機鎖のつながりを3Dビューアで確認でき、銀エトキシド（AgOC2H5）と対比しやすい分子である。",
    model3D: {
      atoms: [
        { type: "O", x: 0.0, y: 0.0, z: 0.0 },
        { type: "Au", x: -2.02, y: 0.0, z: 0.0 },
        { type: "C", x: 1.23, y: 0.71, z: 0.0 },
        { type: "C", x: 2.55, y: -0.05, z: 0.0 },
        { type: "H", x: 1.23, y: 1.34, z: 0.89 },
        { type: "H", x: 1.23, y: 1.34, z: -0.89 },
        { type: "H", x: 3.49, y: 0.49, z: 0.0 },
        { type: "H", x: 2.55, y: -0.68, z: 0.89 },
        { type: "H", x: 2.55, y: -0.68, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 2, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 2, to: 5, order: 1 },
        { from: 3, to: 6, order: 1 },
        { from: 3, to: 7, order: 1 },
        { from: 3, to: 8, order: 1 }
      ]
    }
  },
  {
    id: "CH3Au",
    formula: "CH3Au",
    name: "メチル金 (Methylgold)",
    geometry: "四面体メチル基＋Au単結合 (Au-CH3)",
    signature: "Au(C-1)|C(Au-1,H-1,H-1,H-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "1価の金原子にメチル基が直接結合した単純な有機金化合物だ。有機金属化学における金-炭素結合の基本骨格として、配位子付き錯体の土台イメージを掴みやすい。",
    model3D: {
      atoms: [
        { type: "C", x: 0.0, y: 0.0, z: 0.0 },
        { type: "Au", x: -2.05, y: 0.0, z: 0.0 },
        { type: "H", x: 0.36, y: 1.03, z: 0.0 },
        { type: "H", x: 0.36, y: -0.51, z: 0.89 },
        { type: "H", x: 0.36, y: -0.51, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "C2H5Au",
    formula: "C2H5Au",
    name: "エチル金 (Ethylgold)",
    geometry: "四面体鎖状構造 (Au-CH2-CH3)",
    signature: "Au(C-1)|C(Au-1,C-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "エチル基が1価の金原子に直接結合した有機金分子だ。エチル銀（C2H5Ag）と同じ骨格を持ち、貴金属とアルキル鎖の組み合わせを3Dビューアで比べられる。",
    model3D: {
      atoms: [
        { type: "C", x: 0.0, y: 0.0, z: 0.0 },
        { type: "C", x: 1.32, y: 0.76, z: 0.0 },
        { type: "Au", x: -2.05, y: 0.0, z: 0.0 },
        { type: "H", x: 0.0, y: -0.63, z: 0.89 },
        { type: "H", x: 0.0, y: -0.63, z: -0.89 },
        { type: "H", x: 2.18, y: 0.10, z: 0.0 },
        { type: "H", x: 1.37, y: 1.39, z: 0.89 },
        { type: "H", x: 1.37, y: 1.39, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 1, to: 7, order: 1 }
      ]
    }
  },

{
    id: "SiO2",
    formula: "SiO2",
    name: "水晶 / クォーツ (Quartz)",
    geometry: "直線構造 (O=Si=O)",
    signature: "O(Si-2)|O(Si-2)|Si(O-2,O-2)",
    desc: "二酸化ケイ素からなる最も代表的な宝石鉱物だ。ケイ素原子の両側に酸素が二重結合する基本骨格を持ち、水晶や石英の出発点となる。",
    model3D: {
      atoms: [
        { type: "Si", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: -1.60, y: 0.0, z: 0.0 },
        { type: "O", x: 1.60, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 2 }
      ]
    }
  },
  {
    id: "Si3O6",
    formula: "Si3O6",
    name: "アメジスト骨格 / 環状石英 (Cyclotrisiloxane Quartz)",
    geometry: "平面6員環構造 (Si-O 環状骨格)",
    signature: "O(Si-1,Si-1)|O(Si-1,Si-1)|O(Si-1,Si-1)|O(Si-2)|O(Si-2)|O(Si-2)|Si(O-1,O-1,O-2)|Si(O-1,O-1,O-2)|Si(O-1,O-1,O-2)",
    desc: "ケイ素と酸素が交互に連なる6員環に、3つの末端酸素が二重結合した環状シリカ骨格だ。水晶の結晶ネットワークを3Dビューアで観察できる。",
    model3D: {
      atoms: [
        { type: "Si", x: 1.60, y: 0.0, z: 0.0 },
        { type: "O", x: 0.80, y: 1.39, z: 0.0 },
        { type: "Si", x: -0.80, y: 1.39, z: 0.0 },
        { type: "O", x: -1.60, y: 0.0, z: 0.0 },
        { type: "Si", x: -0.80, y: -1.39, z: 0.0 },
        { type: "O", x: 0.80, y: -1.39, z: 0.0 },
        { type: "O", x: 3.15, y: 0.0, z: 0.0 },
        { type: "O", x: -1.58, y: 2.73, z: 0.0 },
        { type: "O", x: -1.58, y: -2.73, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 1 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 1 },
        { from: 5, to: 0, order: 1 },
        { from: 0, to: 6, order: 2 },
        { from: 2, to: 7, order: 2 },
        { from: 4, to: 8, order: 2 }
      ]
    }
  },
  {
    id: "Si2C2",
    formula: "Si2C2",
    name: "モアッサナイト骨格 (Moissanite Unit)",
    geometry: "平面4員環構造 (Si=C 環状骨格)",
    signature: "C(Si-2,Si-2)|C(Si-2,Si-2)|Si(C-2,C-2)|Si(C-2,C-2)",
    desc: "ダイヤモンドに匹敵する屈折率と輝きを持つ炭化ケイ素（SiC）の環状結晶ユニットだ。4価のケイ素と炭素が二重結合で交互に閉じた高対称構造をとる。",
    model3D: {
      atoms: [
        { type: "Si", x: 1.24, y: 0.0, z: 0.0 },
        { type: "C", x: 0.0, y: 1.24, z: 0.0 },
        { type: "Si", x: -1.24, y: 0.0, z: 0.0 },
        { type: "C", x: 0.0, y: -1.24, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 2 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 0, order: 2 }
      ]
    }
  },
  {
    id: "AlOOH",
    formula: "AlO(OH)",
    name: "ズルタナイト / ダイアスポア (Zultanite)",
    geometry: "折れ線鎖状構造 (O=Al-O-H)",
    signature: "Al(O-1,O-2)|H(O-1)|O(Al-1,H-1)|O(Al-2)",
    desc: "光源によってグリーンからピンク系へ劇的に変色する希少宝石ダイアスポアの基本分子だ。3価のアルミニウムにオキソ酸素とヒドロキシ基が結合する。",
    model3D: {
      atoms: [
        { type: "Al", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: -1.65, y: 0.0, z: 0.0 },
        { type: "O", x: 1.75, y: 0.0, z: 0.0 },
        { type: "H", x: 2.35, y: 0.78, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 1 },
        { from: 2, to: 3, order: 1 }
      ]
    }
  },
  {
    id: "Mg2SiO4",
    formula: "Mg2SiO4",
    name: "ペリドット / 苦土カンラン石 (Peridot)",
    geometry: "スピロ四面体構造 (Mg-O2-Si-O2-Mg)",
    signature: "Mg(O-1,O-1)|Mg(O-1,O-1)|O(Mg-1,Si-1)|O(Mg-1,Si-1)|O(Mg-1,Si-1)|O(Mg-1,Si-1)|Si(O-1,O-1,O-1,O-1)",
    desc: "地球のマントルや隕石にも含まれる鮮やかな黄緑色の8月の誕生石だ。中央のSiO4四面体を2つのマグネシウム原子が直交する面で架橋している。",
    model3D: {
      atoms: [
        { type: "Si", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: -1.05, y: 1.15, z: 0.0 },
        { type: "O", x: -1.05, y: -1.15, z: 0.0 },
        { type: "O", x: 1.05, y: 0.0, z: 1.15 },
        { type: "O", x: 1.05, y: 0.0, z: -1.15 },
        { type: "Mg", x: -2.55, y: 0.0, z: 0.0 },
        { type: "Mg", x: 2.55, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 5, to: 1, order: 1 },
        { from: 5, to: 2, order: 1 },
        { from: 6, to: 3, order: 1 },
        { from: 6, to: 4, order: 1 }
      ]
    }
  },
{
    id: "MgAl2O4",
    formula: "MgAl2O4",
    name: "レッドスピネル母体 (Spinel)",
    geometry: "縮合環骨格 (Mg-O2-Al2-O2)",
    signature: "Al(O-1,O-1,O-1)|Al(O-1,O-1,O-1)|Mg(O-1,O-1)|O(Al-1,Al-1)|O(Al-1,Al-1)|O(Al-1,Mg-1)|O(Al-1,Mg-1)",
    desc: "かつてルビーと混同された歴史を持つ代表的な宝石スピネルの基本骨格だ。2つのアルミニウムを酸素が二重架橋し、マグネシウムと環を閉じる。",
    model3D: {
      atoms: [
        { type: "Mg", x: -2.40, y: 0.0, z: 0.0 },
        { type: "O", x: -1.10, y: 1.25, z: 0.0 },
        { type: "O", x: -1.10, y: -1.25, z: 0.0 },
        { type: "Al", x: 0.65, y: 1.20, z: 0.0 },
        { type: "Al", x: 0.65, y: -1.20, z: 0.0 },
        { type: "O", x: 1.75, y: 0.0, z: 0.95 },
        { type: "O", x: 1.75, y: 0.0, z: -0.95 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 3, to: 5, order: 1 },
        { from: 4, to: 5, order: 1 },
        { from: 3, to: 6, order: 1 },
        { from: 4, to: 6, order: 1 }
      ]
    }
  },
  {
    id: "ZnAl2O4",
    formula: "ZnAl2O4",
    name: "ブルースピネル / ガーナイト (Gahnite)",
    geometry: "縮合環骨格 (Zn-O2-Al2-O2)",
    signature: "Al(O-1,O-1,O-1)|Al(O-1,O-1,O-1)|O(Al-1,Al-1)|O(Al-1,Al-1)|O(Al-1,Zn-1)|O(Al-1,Zn-1)|Zn(O-1,O-1)",
    desc: "スピネルのマグネシウムが亜鉛に置き換わった亜鉛スピネルだ。深い青や緑の結晶として産出し、Mg体と同じ骨格で元素の違いを比較できる。",
    model3D: {
      atoms: [
        { type: "Zn", x: -2.42, y: 0.0, z: 0.0 },
        { type: "O", x: -1.10, y: 1.25, z: 0.0 },
        { type: "O", x: -1.10, y: -1.25, z: 0.0 },
        { type: "Al", x: 0.65, y: 1.20, z: 0.0 },
        { type: "Al", x: 0.65, y: -1.20, z: 0.0 },
        { type: "O", x: 1.75, y: 0.0, z: 0.95 },
        { type: "O", x: 1.75, y: 0.0, z: -0.95 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 3, to: 5, order: 1 },
        { from: 4, to: 5, order: 1 },
        { from: 3, to: 6, order: 1 },
        { from: 4, to: 6, order: 1 }
      ]
    }
  },
  {
    id: "Al2SiO5",
    formula: "Al2SiO5",
    name: "カイヤナイト / 藍晶石 (Kyanite)",
    geometry: "架橋ケージ構造 (Al-O-Al + SiO4)",
    signature: "Al(O-1,O-1,O-1)|Al(O-1,O-1,O-1)|O(Al-1,Al-1)|O(Al-1,Si-1)|O(Al-1,Si-1)|O(Al-1,Si-1)|O(Al-1,Si-1)|Si(O-1,O-1,O-1,O-1)",
    desc: "深いサファイアブルーで知られるケイ酸アルミニウム宝石だ。SiO4四面体を2つのアルミニウムが挟み、さらに頂点の酸素で橋渡しされた立体ケージ構造をとる。",
    model3D: {
      atoms: [
        { type: "Si", x: 0.0, y: -0.35, z: 0.0 },
        { type: "O", x: -1.05, y: -1.35, z: 0.65 },
        { type: "O", x: -1.05, y: -1.35, z: -0.65 },
        { type: "O", x: 1.05, y: -1.35, z: 0.65 },
        { type: "O", x: 1.05, y: -1.35, z: -0.65 },
        { type: "Al", x: -1.65, y: 0.35, z: 0.0 },
        { type: "Al", x: 1.65, y: 0.35, z: 0.0 },
        { type: "O", x: 0.0, y: 1.45, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 5, to: 1, order: 1 },
        { from: 5, to: 2, order: 1 },
        { from: 6, to: 3, order: 1 },
        { from: 6, to: 4, order: 1 },
        { from: 5, to: 7, order: 1 },
        { from: 6, to: 7, order: 1 }
      ]
    }
  },
  {
    id: "CaTiSiO5",
    formula: "CaTiSiO5",
    name: "スフェーン / チタン石 (Sphene)",
    geometry: "チタニル架橋四面体 (Ca-O2-Si-O2-Ti=O)",
    signature: "Ca(O-1,O-1)|O(Ca-1,Si-1)|O(Ca-1,Si-1)|O(Si-1,Ti-1)|O(Si-1,Ti-1)|O(Ti-2)|Si(O-1,O-1,O-1,O-1)|Ti(O-1,O-1,O-2)",
    desc: "ダイヤモンドを超える強い虹色の分散光（ファイア）を放つ希少宝石だ。SiO4四面体の片側にカルシウム、反対側にチタニル基（Ti=O）が結合する。",
    model3D: {
      atoms: [
        { type: "Si", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: -1.05, y: 1.15, z: 0.0 },
        { type: "O", x: -1.05, y: -1.15, z: 0.0 },
        { type: "O", x: 1.05, y: 0.0, z: 1.15 },
        { type: "O", x: 1.05, y: 0.0, z: -1.15 },
        { type: "Ca", x: -2.65, y: 0.0, z: 0.0 },
        { type: "Ti", x: 2.55, y: 0.0, z: 0.0 },
        { type: "O", x: 4.18, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 5, to: 1, order: 1 },
        { from: 5, to: 2, order: 1 },
        { from: 6, to: 3, order: 1 },
        { from: 6, to: 4, order: 1 },
        { from: 6, to: 7, order: 2 }
      ]
    }
  },
  {
    id: "Al2SiO4F2",
    formula: "Al2SiO4F2",
    name: "フッ素トパーズ (Fluorotopaz)",
    geometry: "フッ素末端スピロ構造 (F-Al-O2-Si-O2-Al-F)",
    signature: "Al(F-1,O-1,O-1)|Al(F-1,O-1,O-1)|F(Al-1)|F(Al-1)|O(Al-1,Si-1)|O(Al-1,Si-1)|O(Al-1,Si-1)|O(Al-1,Si-1)|Si(O-1,O-1,O-1,O-1)",
    desc: "11月の誕生石として親しまれるトパーズのフッ素端成分だ。中央のSiO4四面体を2つのアルミニウムが挟み、両端をフッ素原子がキャップしている。",
    model3D: {
      atoms: [
        { type: "Si", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: -1.05, y: 1.15, z: 0.0 },
        { type: "O", x: -1.05, y: -1.15, z: 0.0 },
        { type: "O", x: 1.05, y: 0.0, z: 1.15 },
        { type: "O", x: 1.05, y: 0.0, z: -1.15 },
        { type: "Al", x: -2.45, y: 0.0, z: 0.0 },
        { type: "Al", x: 2.45, y: 0.0, z: 0.0 },
        { type: "F", x: -4.15, y: 0.0, z: 0.0 },
        { type: "F", x: 4.15, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 5, to: 1, order: 1 },
        { from: 5, to: 2, order: 1 },
        { from: 6, to: 3, order: 1 },
        { from: 6, to: 4, order: 1 },
        { from: 5, to: 7, order: 1 },
        { from: 6, to: 8, order: 1 }
      ]
    }
  },
  {
    id: "Al2SiO4OH2",
    formula: "Al2SiO4(OH)2",
    name: "インペリアルトパーズ (Imperial Topaz)",
    geometry: "ヒドロキシ末端スピロ構造 (HO-Al-O2-Si-O2-Al-OH)",
    signature: "Al(O-1,O-1,O-1)|Al(O-1,O-1,O-1)|H(O-1)|H(O-1)|O(Al-1,H-1)|O(Al-1,H-1)|O(Al-1,Si-1)|O(Al-1,Si-1)|O(Al-1,Si-1)|O(Al-1,Si-1)|Si(O-1,O-1,O-1,O-1)",
    desc: "シェリー酒のような気品ある黄金色を帯びる最高級トパーズのOH端成分だ。フッ素トパーズの両端Fをヒドロキシ基に置換した構造を比較できる。",
    model3D: {
      atoms: [
        { type: "Si", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: -1.05, y: 1.15, z: 0.0 },
        { type: "O", x: -1.05, y: -1.15, z: 0.0 },
        { type: "O", x: 1.05, y: 0.0, z: 1.15 },
        { type: "O", x: 1.05, y: 0.0, z: -1.15 },
        { type: "Al", x: -2.45, y: 0.0, z: 0.0 },
        { type: "Al", x: 2.45, y: 0.0, z: 0.0 },
        { type: "O", x: -4.18, y: 0.0, z: 0.0 },
        { type: "O", x: 4.18, y: 0.0, z: 0.0 },
        { type: "H", x: -4.78, y: 0.78, z: 0.0 },
        { type: "H", x: 4.78, y: 0.0, z: 0.78 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 5, to: 1, order: 1 },
        { from: 5, to: 2, order: 1 },
        { from: 6, to: 3, order: 1 },
        { from: 6, to: 4, order: 1 },
        { from: 5, to: 7, order: 1 },
        { from: 6, to: 8, order: 1 },
        { from: 7, to: 9, order: 1 },
        { from: 8, to: 10, order: 1 }
      ]
    }
  },

{
    id: "CuSiO3",
    formula: "CuSiO3",
    name: "クリソコラ / 珪孔雀石 (Chrysocolla)",
    geometry: "4員環オキソ骨格 (O=Si-O2-Cu)",
    signature: "Cu(O-1,O-1)|O(Cu-1,Si-1)|O(Cu-1,Si-1)|O(Si-2)|Si(O-1,O-1,O-2)",
    desc: "ターコイズに似た鮮やかな青緑色を帯びる銅のケイ酸塩宝石だ。銅とケイ素が2つの酸素で4員環を結び、末端にSi=O二重結合を持つ。",
    model3D: {
      atoms: [
        { type: "Si", x: 0.70, y: 0.0, z: 0.0 },
        { type: "O", x: -0.40, y: 1.15, z: 0.0 },
        { type: "O", x: -0.40, y: -1.15, z: 0.0 },
        { type: "O", x: 2.28, y: 0.0, z: 0.0 },
        { type: "Cu", x: -1.85, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 2 },
        { from: 4, to: 1, order: 1 },
        { from: 4, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "Zn2SiO4",
    formula: "Zn2SiO4",
    name: "ウィレマイト / 蛍光珪亜鉛鉱 (Willemite)",
    geometry: "スピロ四面体構造 (Zn-O2-Si-O2-Zn)",
    signature: "O(Si-1,Zn-1)|O(Si-1,Zn-1)|O(Si-1,Zn-1)|O(Si-1,Zn-1)|Si(O-1,O-1,O-1,O-1)|Zn(O-1,O-1)|Zn(O-1,O-1)",
    desc: "紫外線を当てると強烈なネオングリーンに発光する希少な蛍光鉱物だ。ペリドット（Mg2SiO4）のマグネシウムを亜鉛に置き換えたスピロ骨格を持つ。",
    model3D: {
      atoms: [
        { type: "Si", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: -1.05, y: 1.15, z: 0.0 },
        { type: "O", x: -1.05, y: -1.15, z: 0.0 },
        { type: "O", x: 1.05, y: 0.0, z: 1.15 },
        { type: "O", x: 1.05, y: 0.0, z: -1.15 },
        { type: "Zn", x: -2.58, y: 0.0, z: 0.0 },
        { type: "Zn", x: 2.58, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 5, to: 1, order: 1 },
        { from: 5, to: 2, order: 1 },
        { from: 6, to: 3, order: 1 },
        { from: 6, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "CaSiO3",
    formula: "CaSiO3",
    name: "ウォラストナイト / 珪灰石 (Wollastonite)",
    geometry: "4員環オキソ骨格 (O=Si-O2-Ca)",
    signature: "Ca(O-1,O-1)|O(Ca-1,Si-1)|O(Ca-1,Si-1)|O(Si-2)|Si(O-1,O-1,O-2)",
    desc: "絹糸のような光沢を持つ白色の繊維状ケイ酸塩鉱物だ。カルシウムとケイ素が酸素架橋で結ばれ、工業用セラミックスの原料としても重要である。",
    model3D: {
      atoms: [
        { type: "Si", x: 0.72, y: 0.0, z: 0.0 },
        { type: "O", x: -0.38, y: 1.16, z: 0.0 },
        { type: "O", x: -0.38, y: -1.16, z: 0.0 },
        { type: "O", x: 2.30, y: 0.0, z: 0.0 },
        { type: "Ca", x: -2.02, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 2 },
        { from: 4, to: 1, order: 1 },
        { from: 4, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "MgSiO3",
    formula: "MgSiO3",
    name: "エンスタタイト / 頑火輝石 (Enstatite)",
    geometry: "4員環オキソ骨格 (O=Si-O2-Mg)",
    signature: "Mg(O-1,O-1)|O(Mg-1,Si-1)|O(Mg-1,Si-1)|O(Si-2)|Si(O-1,O-1,O-2)",
    desc: "深い緑や茶褐色の結晶として産出し、隕石や地球下部マントルの主要構成鉱物でもある輝石族の宝石だ。",
    model3D: {
      atoms: [
        { type: "Si", x: 0.70, y: 0.0, z: 0.0 },
        { type: "O", x: -0.40, y: 1.15, z: 0.0 },
        { type: "O", x: -0.40, y: -1.15, z: 0.0 },
        { type: "O", x: 2.28, y: 0.0, z: 0.0 },
        { type: "Mg", x: -1.90, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 2 },
        { from: 4, to: 1, order: 1 },
        { from: 4, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "CaTiO3",
    formula: "CaTiO3",
    name: "ペロブスカイト / 灰チタン石 (Perovskite)",
    geometry: "4員環チタニル骨格 (O=Ti-O2-Ca)",
    signature: "Ca(O-1,O-1)|O(Ca-1,Ti-1)|O(Ca-1,Ti-1)|O(Ti-2)|Ti(O-1,O-1,O-2)",
    desc: "次世代太陽電池の結晶構造名としても有名なチタン酸カルシウム鉱物だ。ウォラストナイトのケイ素を4価のチタンに置換した構造をとる。",
    model3D: {
      atoms: [
        { type: "Ti", x: 0.78, y: 0.0, z: 0.0 },
        { type: "O", x: -0.42, y: 1.22, z: 0.0 },
        { type: "O", x: -0.42, y: -1.22, z: 0.0 },
        { type: "O", x: 2.42, y: 0.0, z: 0.0 },
        { type: "Ca", x: -2.08, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 2 },
        { from: 4, to: 1, order: 1 },
        { from: 4, to: 2, order: 1 }
      ]
    }
  },
{
    id: "NaAlSi2O6",
    formula: "NaAlSi2O6",
    name: "ジェダイト / 本翡翠・硬玉 (Jadeite)",
    geometry: "架橋6員環骨格 (Na-O-Si2-Al-O5)",
    signature: "Al(O-1,O-1,O-1)|Na(O-1)|O(Al-1,Si-1)|O(Al-1,Si-1)|O(Al-1,Si-1)|O(Na-1,Si-1)|O(Si-1,Si-1)|O(Si-2)|Si(O-1,O-1,O-1,O-1)|Si(O-1,O-1,O-2)",
    desc: "東洋を代表する深い緑の宝石、本翡翠（硬玉）の基本分子だ。ケイ素とアルミニウムが酸素を介して立体的に架橋し、末端にナトリウムが結合する。",
    model3D: {
      atoms: [
        { type: "Si", x: -1.35, y: 0.95, z: 0.0 },
        { type: "O", x: 0.0, y: 1.65, z: 0.0 },
        { type: "Si", x: 1.35, y: 0.95, z: 0.0 },
        { type: "O", x: 1.35, y: -0.65, z: 0.85 },
        { type: "Al", x: 0.0, y: -1.45, z: 0.0 },
        { type: "O", x: -1.35, y: -0.65, z: 0.0 },
        { type: "O", x: -2.75, y: 1.70, z: 0.0 },
        { type: "O", x: 2.75, y: 1.65, z: 0.0 },
        { type: "Na", x: 4.35, y: 0.85, z: 0.0 },
        { type: "O", x: 1.35, y: -0.65, z: -0.85 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 1 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 1 },
        { from: 5, to: 0, order: 1 },
        { from: 0, to: 6, order: 2 },
        { from: 2, to: 7, order: 1 },
        { from: 7, to: 8, order: 1 },
        { from: 2, to: 9, order: 1 },
        { from: 4, to: 9, order: 1 }
      ]
    }
  },
  {
    id: "LiAlSi2O6",
    formula: "LiAlSi2O6",
    name: "クンツァイト / リシア輝石 (Kunzite)",
    geometry: "架橋6員環骨格 (Li-O-Si2-Al-O5)",
    signature: "Al(O-1,O-1,O-1)|Li(O-1)|O(Al-1,Si-1)|O(Al-1,Si-1)|O(Al-1,Si-1)|O(Li-1,Si-1)|O(Si-1,Si-1)|O(Si-2)|Si(O-1,O-1,O-1,O-1)|Si(O-1,O-1,O-2)",
    desc: "優美なライラックピンクを帯びる宝石クンツァイトの基本骨格だ。本翡翠（NaAlSi2O6）のナトリウムがリチウムに置き換わった同型構造を持つ。",
    model3D: {
      atoms: [
        { type: "Si", x: -1.35, y: 0.95, z: 0.0 },
        { type: "O", x: 0.0, y: 1.65, z: 0.0 },
        { type: "Si", x: 1.35, y: 0.95, z: 0.0 },
        { type: "O", x: 1.35, y: -0.65, z: 0.85 },
        { type: "Al", x: 0.0, y: -1.45, z: 0.0 },
        { type: "O", x: -1.35, y: -0.65, z: 0.0 },
        { type: "O", x: -2.75, y: 1.70, z: 0.0 },
        { type: "O", x: 2.75, y: 1.65, z: 0.0 },
        { type: "Li", x: 4.18, y: 0.95, z: 0.0 },
        { type: "O", x: 1.35, y: -0.65, z: -0.85 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 1 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 1 },
        { from: 5, to: 0, order: 1 },
        { from: 0, to: 6, order: 2 },
        { from: 2, to: 7, order: 1 },
        { from: 7, to: 8, order: 1 },
        { from: 2, to: 9, order: 1 },
        { from: 4, to: 9, order: 1 }
      ]
    }
  },
  {
    id: "CaMgSi2O6",
    formula: "CaMgSi2O6",
    name: "クロムダイオプサイド母体 (Diopside)",
    geometry: "3連スピロ環骨格 (Ca-O2-Si-O2-Si-O2-Mg)",
    signature: "Ca(O-1,O-1)|Mg(O-1,O-1)|O(Ca-1,Si-1)|O(Ca-1,Si-1)|O(Mg-1,Si-1)|O(Mg-1,Si-1)|O(Si-1,Si-1)|O(Si-1,Si-1)|Si(O-1,O-1,O-1,O-1)|Si(O-1,O-1,O-1,O-1)",
    desc: "エメラルドに匹敵する深い緑を放つ宝石ダイオプサイドの母体だ。中央のSi2O2環を挟んでカルシウムとマグネシウムが直交するスピロ環を連ねる。",
    model3D: {
      atoms: [
        { type: "Si", x: -1.15, y: 0.0, z: 0.0 },
        { type: "Si", x: 1.15, y: 0.0, z: 0.0 },
        { type: "O", x: 0.0, y: 1.12, z: 0.0 },
        { type: "O", x: 0.0, y: -1.12, z: 0.0 },
        { type: "O", x: -2.25, y: 0.0, z: 1.12 },
        { type: "O", x: -2.25, y: 0.0, z: -1.12 },
        { type: "Ca", x: -3.85, y: 0.0, z: 0.0 },
        { type: "O", x: 2.25, y: 0.0, z: 1.12 },
        { type: "O", x: 2.25, y: 0.0, z: -1.12 },
        { type: "Mg", x: 3.72, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 },
        { from: 6, to: 4, order: 1 },
        { from: 6, to: 5, order: 1 },
        { from: 1, to: 7, order: 1 },
        { from: 1, to: 8, order: 1 },
        { from: 9, to: 7, order: 1 },
        { from: 9, to: 8, order: 1 }
      ]
    }
  },
  {
    id: "Cu2OH2CO3",
    formula: "Cu2(OH)2CO3",
    name: "マラカイト / 孔雀石 (Malachite)",
    geometry: "対称鎖状炭酸銅構造 (HO-Cu-O-CO-O-Cu-OH)",
    signature: "C(O-1,O-1,O-2)|Cu(O-1,O-1)|Cu(O-1,O-1)|H(O-1)|H(O-1)|O(C-1,Cu-1)|O(C-1,Cu-1)|O(C-2)|O(Cu-1,H-1)|O(Cu-1,H-1)",
    desc: "孔雀の羽のような深い緑の縞模様で知られる塩基性炭酸銅の宝石だ。中央の炭酸基の両側を2つの銅原子とヒドロキシ基が対称に挟んでいる。",
    model3D: {
      atoms: [
        { type: "C", x: 0.0, y: 0.45, z: 0.0 },
        { type: "O", x: 0.0, y: 1.72, z: 0.0 },
        { type: "O", x: -1.18, y: -0.22, z: 0.0 },
        { type: "O", x: 1.18, y: -0.22, z: 0.0 },
        { type: "Cu", x: -2.88, y: 0.35, z: 0.0 },
        { type: "Cu", x: 2.88, y: 0.35, z: 0.0 },
        { type: "O", x: -4.55, y: -0.25, z: 0.0 },
        { type: "O", x: 4.55, y: -0.25, z: 0.0 },
        { type: "H", x: -5.18, y: 0.52, z: 0.0 },
        { type: "H", x: 5.18, y: 0.52, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 3, to: 5, order: 1 },
        { from: 4, to: 6, order: 1 },
        { from: 5, to: 7, order: 1 },
        { from: 6, to: 8, order: 1 },
        { from: 7, to: 9, order: 1 }
      ]
    }
  },
  {
    id: "Cu3CO32OH2",
    formula: "Cu3(CO3)2(OH)2",
    name: "アズライト / 藍銅鉱 (Azurite)",
    geometry: "長鎖状複炭酸銅構造 (HO-Cu-CO3-Cu-CO3-Cu-OH)",
    signature: "C(O-1,O-1,O-2)|C(O-1,O-1,O-2)|Cu(O-1,O-1)|Cu(O-1,O-1)|Cu(O-1,O-1)|H(O-1)|H(O-1)|O(C-1,Cu-1)|O(C-1,Cu-1)|O(C-1,Cu-1)|O(C-1,Cu-1)|O(C-2)|O(C-2)|O(Cu-1,H-1)|O(Cu-1,H-1)",
    desc: "マラカイトと対をなす深い群青色の宝石、藍銅鉱だ。中央の銅原子が2つの炭酸基を橋渡しし、両端にさらに銅とヒドロキシ基が連なる15原子構造をとる。",
    model3D: {
      atoms: [
        { type: "Cu", x: 0.0, y: -0.45, z: 0.0 },
        { type: "O", x: -1.68, y: -0.15, z: 0.0 },
        { type: "O", x: 1.68, y: -0.15, z: 0.0 },
        { type: "C", x: -2.75, y: 0.65, z: 0.0 },
        { type: "C", x: 2.75, y: 0.65, z: 0.0 },
        { type: "O", x: -2.65, y: 1.92, z: 0.0 },
        { type: "O", x: 2.65, y: 1.92, z: 0.0 },
        { type: "O", x: -3.95, y: 0.0, z: 0.0 },
        { type: "O", x: 3.95, y: 0.0, z: 0.0 },
        { type: "Cu", x: -5.58, y: 0.62, z: 0.0 },
        { type: "Cu", x: 5.58, y: 0.62, z: 0.0 },
        { type: "O", x: -7.22, y: 0.0, z: 0.0 },
        { type: "O", x: 7.22, y: 0.0, z: 0.0 },
        { type: "H", x: -7.85, y: 0.78, z: 0.0 },
        { type: "H", x: 7.85, y: 0.78, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 3, to: 5, order: 2 },
        { from: 4, to: 6, order: 2 },
        { from: 3, to: 7, order: 1 },
        { from: 4, to: 8, order: 1 },
        { from: 7, to: 9, order: 1 },
        { from: 8, to: 10, order: 1 },
        { from: 9, to: 11, order: 1 },
        { from: 10, to: 12, order: 1 },
        { from: 11, to: 13, order: 1 },
        { from: 12, to: 14, order: 1 }
      ]
    }
  },
  {
    id: "CaB2Si2O8",
    formula: "CaB2Si2O8",
    name: "ダンビュライト / ダンブリ石 (Danburite)",
    geometry: "ホウケイ酸塩ケージ構造 (Ca + B2O + Si2O)",
    signature: "B(O-1,O-1,O-1)|B(O-1,O-1,O-1)|Ca(O-1,O-1)|O(B-1,B-1)|O(B-1,Si-1)|O(B-1,Si-1)|O(B-1,Si-1)|O(B-1,Si-1)|O(Ca-1,Si-1)|O(Ca-1,Si-1)|O(Si-1,Si-1)|Si(O-1,O-1,O-1,O-1)|Si(O-1,O-1,O-1,O-1)",
    desc: "ダイヤモンドに似た高い透明度と輝きを持つ希少宝石だ。Si-O-Si骨格の上下をホウ素架橋（B-O-B）とカルシウムが立体的に閉じ込めた美しいケージ構造をとる。",
    model3D: {
      atoms: [
        { type: "Si", x: -1.45, y: 0.0, z: 0.0 },
        { type: "Si", x: 1.45, y: 0.0, z: 0.0 },
        { type: "O", x: 0.0, y: 0.45, z: 0.0 },
        { type: "O", x: -1.95, y: 1.15, z: 0.95 },
        { type: "O", x: -1.95, y: 1.15, z: -0.95 },
        { type: "O", x: 1.95, y: 1.15, z: 0.95 },
        { type: "O", x: 1.95, y: 1.15, z: -0.95 },
        { type: "B", x: -1.35, y: 2.25, z: 0.0 },
        { type: "B", x: 1.35, y: 2.25, z: 0.0 },
        { type: "O", x: 0.0, y: 2.85, z: 0.0 },
        { type: "O", x: -1.45, y: -1.55, z: 0.0 },
        { type: "O", x: 1.45, y: -1.55, z: 0.0 },
        { type: "Ca", x: 0.0, y: -2.75, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 7, to: 3, order: 1 },
        { from: 7, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 8, to: 5, order: 1 },
        { from: 8, to: 6, order: 1 },
        { from: 7, to: 9, order: 1 },
        { from: 8, to: 9, order: 1 },
        { from: 0, to: 10, order: 1 },
        { from: 1, to: 11, order: 1 },
        { from: 12, to: 10, order: 1 },
        { from: 12, to: 11, order: 1 }
      ]
    }
  },
{
    id: "KAlSi3O8",
    formula: "KAlSi3O8",
    name: "ムーンストーン / 正長石 (Moonstone)",
    geometry: "架橋8員環長石骨格 (K-O-Si3Al-O7)",
    signature: "Al(O-1,O-1,O-1)|K(O-1)|O(Al-1,Si-1)|O(Al-1,Si-1)|O(Al-1,Si-1)|O(K-1,Si-1)|O(Si-1,Si-1)|O(Si-1,Si-1)|O(Si-2)|O(Si-2)|Si(O-1,O-1,O-1,O-1)|Si(O-1,O-1,O-2)|Si(O-1,O-1,O-2)",
    desc: "月光のような青いシラー効果で知られる6月の誕生石ムーンストーン（正長石）の基本骨格だ。3つのケイ素とアルミニウムが酸素架橋で立体環を組み、末端にカリウムが結合する。",
    model3D: {
      atoms: [
        { type: "Si", x: -1.80, y: 1.45, z: 0.0 },
        { type: "O", x: 0.0, y: 2.10, z: 0.0 },
        { type: "Si", x: 1.80, y: 1.45, z: 0.0 },
        { type: "O", x: 2.35, y: 0.0, z: 0.0 },
        { type: "Si", x: 1.80, y: -1.45, z: 0.0 },
        { type: "O", x: 0.0, y: -2.05, z: 0.85 },
        { type: "Al", x: -1.80, y: -1.45, z: 0.0 },
        { type: "O", x: -2.35, y: 0.0, z: 0.0 },
        { type: "O", x: -3.15, y: 2.30, z: 0.0 },
        { type: "O", x: 3.15, y: 2.30, z: 0.0 },
        { type: "O", x: 0.0, y: -2.05, z: -0.85 },
        { type: "O", x: 3.15, y: -2.25, z: 0.0 },
        { type: "K", x: 4.95, y: -1.35, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 1 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 1 },
        { from: 5, to: 6, order: 1 },
        { from: 6, to: 7, order: 1 },
        { from: 7, to: 0, order: 1 },
        { from: 0, to: 8, order: 2 },
        { from: 2, to: 9, order: 2 },
        { from: 4, to: 10, order: 1 },
        { from: 6, to: 10, order: 1 },
        { from: 4, to: 11, order: 1 },
        { from: 11, to: 12, order: 1 }
      ]
    }
  },
  {
    id: "NaAlSi3O8",
    formula: "NaAlSi3O8",
    name: "ブルームーンストーン母体 / 曹長石 (Albite)",
    geometry: "架橋8員環長石骨格 (Na-O-Si3Al-O7)",
    signature: "Al(O-1,O-1,O-1)|Na(O-1)|O(Al-1,Si-1)|O(Al-1,Si-1)|O(Al-1,Si-1)|O(Na-1,Si-1)|O(Si-1,Si-1)|O(Si-1,Si-1)|O(Si-2)|O(Si-2)|Si(O-1,O-1,O-1,O-1)|Si(O-1,O-1,O-2)|Si(O-1,O-1,O-2)",
    desc: "正長石と交互に層を重ねることで神秘的な青い閃光を生み出す曹長石の基本分子だ。ムーンストーン（KAlSi3O8）のカリウムをナトリウムに置換した同型構造をとる。",
    model3D: {
      atoms: [
        { type: "Si", x: -1.80, y: 1.45, z: 0.0 },
        { type: "O", x: 0.0, y: 2.10, z: 0.0 },
        { type: "Si", x: 1.80, y: 1.45, z: 0.0 },
        { type: "O", x: 2.35, y: 0.0, z: 0.0 },
        { type: "Si", x: 1.80, y: -1.45, z: 0.0 },
        { type: "O", x: 0.0, y: -2.05, z: 0.85 },
        { type: "Al", x: -1.80, y: -1.45, z: 0.0 },
        { type: "O", x: -2.35, y: 0.0, z: 0.0 },
        { type: "O", x: -3.15, y: 2.30, z: 0.0 },
        { type: "O", x: 3.15, y: 2.30, z: 0.0 },
        { type: "O", x: 0.0, y: -2.05, z: -0.85 },
        { type: "O", x: 3.15, y: -2.25, z: 0.0 },
        { type: "Na", x: 4.75, y: -1.42, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 1 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 1 },
        { from: 5, to: 6, order: 1 },
        { from: 6, to: 7, order: 1 },
        { from: 7, to: 0, order: 1 },
        { from: 0, to: 8, order: 2 },
        { from: 2, to: 9, order: 2 },
        { from: 4, to: 10, order: 1 },
        { from: 6, to: 10, order: 1 },
        { from: 4, to: 11, order: 1 },
        { from: 11, to: 12, order: 1 }
      ]
    }
  },
  {
    id: "CaAl2Si2O8",
    formula: "CaAl2Si2O8",
    name: "ラブラドライト母体 / 灰長石 (Anorthite)",
    geometry: "アルミノケイ酸塩ケージ構造 (Ca + Al2O + Si2O)",
    signature: "Al(O-1,O-1,O-1)|Al(O-1,O-1,O-1)|Ca(O-1,O-1)|O(Al-1,Al-1)|O(Al-1,Si-1)|O(Al-1,Si-1)|O(Al-1,Si-1)|O(Al-1,Si-1)|O(Ca-1,Si-1)|O(Ca-1,Si-1)|O(Si-1,Si-1)|Si(O-1,O-1,O-1,O-1)|Si(O-1,O-1,O-1,O-1)",
    desc: "蝶の羽のような虹色のラブラドレッセンスを放つラブラドライトの端成分（灰長石）だ。月の高地を構成する主要鉱物でもあり、ダンビュライトと同型の立体ケージを組む。",
    model3D: {
      atoms: [
        { type: "Si", x: -1.48, y: 0.0, z: 0.0 },
        { type: "Si", x: 1.48, y: 0.0, z: 0.0 },
        { type: "O", x: 0.0, y: 0.48, z: 0.0 },
        { type: "O", x: -2.00, y: 1.18, z: 0.98 },
        { type: "O", x: -2.00, y: 1.18, z: -0.98 },
        { type: "O", x: 2.00, y: 1.18, z: 0.98 },
        { type: "O", x: 2.00, y: 1.18, z: -0.98 },
        { type: "Al", x: -1.42, y: 2.38, z: 0.0 },
        { type: "Al", x: 1.42, y: 2.38, z: 0.0 },
        { type: "O", x: 0.0, y: 3.05, z: 0.0 },
        { type: "O", x: -1.48, y: -1.58, z: 0.0 },
        { type: "O", x: 1.48, y: -1.58, z: 0.0 },
        { type: "Ca", x: 0.0, y: -2.82, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 7, to: 3, order: 1 },
        { from: 7, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 8, to: 5, order: 1 },
        { from: 8, to: 6, order: 1 },
        { from: 7, to: 9, order: 1 },
        { from: 8, to: 9, order: 1 },
        { from: 0, to: 10, order: 1 },
        { from: 1, to: 11, order: 1 },
        { from: 12, to: 10, order: 1 },
        { from: 12, to: 11, order: 1 }
      ]
    }
  },
  {
    id: "Mg3Al2Si3O12",
    formula: "Mg3Al2(SiO4)3",
    name: "パイロープ・ガーネット (Pyrope Garnet)",
    geometry: "3回対称ランタン結晶ケージ (20原子 / D3h型)",
    signature: "Al(O-1,O-1,O-1)|Al(O-1,O-1,O-1)|Mg(O-1,O-1)|Mg(O-1,O-1)|Mg(O-1,O-1)|O(Al-1,Si-1)|O(Al-1,Si-1)|O(Al-1,Si-1)|O(Al-1,Si-1)|O(Al-1,Si-1)|O(Al-1,Si-1)|O(Mg-1,Si-1)|O(Mg-1,Si-1)|O(Mg-1,Si-1)|O(Mg-1,Si-1)|O(Mg-1,Si-1)|O(Mg-1,Si-1)|Si(O-1,O-1,O-1,O-1)|Si(O-1,O-1,O-1,O-1)|Si(O-1,O-1,O-1,O-1)",
    desc: "燃えるような深紅を宿す1月の誕生石、パイロープ・ガーネットだ。3つのSiO4四面体を上下のアルミニウムと外周のマグネシウムが束ねる20原子の壮麗な対称ケージ骨格を持つ。",
    model3D: {
      atoms: [
        { type: "Si", x: 2.80, y: 0.0, z: 0.0 },
        { type: "Si", x: -1.40, y: 2.42, z: 0.0 },
        { type: "Si", x: -1.40, y: -2.42, z: 0.0 },
        { type: "O", x: 1.55, y: 0.0, z: 1.15 },
        { type: "O", x: -0.78, y: 1.34, z: 1.15 },
        { type: "O", x: -0.78, y: -1.34, z: 1.15 },
        { type: "O", x: 1.55, y: 0.0, z: -1.15 },
        { type: "O", x: -0.78, y: 1.34, z: -1.15 },
        { type: "O", x: -0.78, y: -1.34, z: -1.15 },
        { type: "O", x: 3.15, y: -1.50, z: 0.0 },
        { type: "O", x: 3.15, y: 1.50, z: 0.0 },
        { type: "O", x: -0.28, y: 3.48, z: 0.0 },
        { type: "O", x: -2.88, y: 1.98, z: 0.0 },
        { type: "O", x: -2.88, y: -1.98, z: 0.0 },
        { type: "O", x: -0.28, y: -3.48, z: 0.0 },
        { type: "Al", x: 0.0, y: 0.0, z: 2.20 },
        { type: "Al", x: 0.0, y: 0.0, z: -2.20 },
        { type: "Mg", x: 1.85, y: 3.20, z: 0.0 },
        { type: "Mg", x: -3.70, y: 0.0, z: 0.0 },
        { type: "Mg", x: 1.85, y: -3.20, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 3, order: 1 },
        { from: 1, to: 4, order: 1 },
        { from: 2, to: 5, order: 1 },
        { from: 15, to: 3, order: 1 },
        { from: 15, to: 4, order: 1 },
        { from: 15, to: 5, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 1, to: 7, order: 1 },
        { from: 2, to: 8, order: 1 },
        { from: 16, to: 6, order: 1 },
        { from: 16, to: 7, order: 1 },
        { from: 16, to: 8, order: 1 },
        { from: 0, to: 9, order: 1 },
        { from: 0, to: 10, order: 1 },
        { from: 1, to: 11, order: 1 },
        { from: 1, to: 12, order: 1 },
        { from: 2, to: 13, order: 1 },
        { from: 2, to: 14, order: 1 },
        { from: 17, to: 10, order: 1 },
        { from: 17, to: 11, order: 1 },
        { from: 18, to: 12, order: 1 },
        { from: 18, to: 13, order: 1 },
        { from: 19, to: 14, order: 1 },
        { from: 19, to: 9, order: 1 }
      ]
    }
  },
  {
    id: "Ca3Al2Si3O12",
    formula: "Ca3Al2(SiO4)3",
    name: "ツァボライト・ガーネット母体 (Grossular Garnet)",
    geometry: "3回対称ランタン結晶ケージ (20原子 / D3h型)",
    signature: "Al(O-1,O-1,O-1)|Al(O-1,O-1,O-1)|Ca(O-1,O-1)|Ca(O-1,O-1)|Ca(O-1,O-1)|O(Al-1,Si-1)|O(Al-1,Si-1)|O(Al-1,Si-1)|O(Al-1,Si-1)|O(Al-1,Si-1)|O(Al-1,Si-1)|O(Ca-1,Si-1)|O(Ca-1,Si-1)|O(Ca-1,Si-1)|O(Ca-1,Si-1)|O(Ca-1,Si-1)|O(Ca-1,Si-1)|Si(O-1,O-1,O-1,O-1)|Si(O-1,O-1,O-1,O-1)|Si(O-1,O-1,O-1,O-1)",
    desc: "鮮やかなエメラルドグリーンを放つ希少宝石ツァボライトの母体（灰礬柘榴石）だ。400分子目のフィナーレを飾る、20原子の完全対称ガーネット結晶モデルである。",
    model3D: {
      atoms: [
        { type: "Si", x: 2.85, y: 0.0, z: 0.0 },
        { type: "Si", x: -1.43, y: 2.47, z: 0.0 },
        { type: "Si", x: -1.43, y: -2.47, z: 0.0 },
        { type: "O", x: 1.58, y: 0.0, z: 1.15 },
        { type: "O", x: -0.79, y: 1.37, z: 1.15 },
        { type: "O", x: -0.79, y: -1.37, z: 1.15 },
        { type: "O", x: 1.58, y: 0.0, z: -1.15 },
        { type: "O", x: -0.79, y: 1.37, z: -1.15 },
        { type: "O", x: -0.79, y: -1.37, z: -1.15 },
        { type: "O", x: 3.22, y: -1.52, z: 0.0 },
        { type: "O", x: 3.22, y: 1.52, z: 0.0 },
        { type: "O", x: -0.29, y: 3.55, z: 0.0 },
        { type: "O", x: -2.93, y: 2.02, z: 0.0 },
        { type: "O", x: -2.93, y: -2.02, z: 0.0 },
        { type: "O", x: -0.29, y: -3.55, z: 0.0 },
        { type: "Al", x: 0.0, y: 0.0, z: 2.22 },
        { type: "Al", x: 0.0, y: 0.0, z: -2.22 },
        { type: "Ca", x: 1.95, y: 3.38, z: 0.0 },
        { type: "Ca", x: -3.90, y: 0.0, z: 0.0 },
        { type: "Ca", x: 1.95, y: -3.38, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 3, order: 1 },
        { from: 1, to: 4, order: 1 },
        { from: 2, to: 5, order: 1 },
        { from: 15, to: 3, order: 1 },
        { from: 15, to: 4, order: 1 },
        { from: 15, to: 5, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 1, to: 7, order: 1 },
        { from: 2, to: 8, order: 1 },
        { from: 16, to: 6, order: 1 },
        { from: 16, to: 7, order: 1 },
        { from: 16, to: 8, order: 1 },
        { from: 0, to: 9, order: 1 },
        { from: 0, to: 10, order: 1 },
        { from: 1, to: 11, order: 1 },
        { from: 1, to: 12, order: 1 },
        { from: 2, to: 13, order: 1 },
        { from: 2, to: 14, order: 1 },
        { from: 17, to: 10, order: 1 },
        { from: 17, to: 11, order: 1 },
        { from: 18, to: 12, order: 1 },
        { from: 18, to: 13, order: 1 },
        { from: 19, to: 14, order: 1 },
        { from: 19, to: 9, order: 1 }
      ]
    }
  },

  {
    id: "C2H5SH",
    formula: "C2H5SH",
    name: "エタンチオール (Ethanethiol)",
    geometry: "鎖状チオール構造 (sp3 / 屈曲型)",
    signature: "C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,S-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(S-1)|S(C-1,H-1)",
    desc: "エタノールの酸素を硫黄に同価置換したチオールだ。極めて強い臭気を持つため、都市ガスのガス漏れ検知用付臭剤として広く利用されている。",
    model3D: {
      atoms: [
        { type: "C", x: -1.45, y: -0.35, z: 0.0 },
        { type: "C", x: 0.0, y: 0.15, z: 0.0 },
        { type: "S", x: 1.38, y: -0.95, z: 0.0 },
        { type: "H", x: -2.12, y: 0.51, z: 0.0 },
        { type: "H", x: -1.65, y: -0.96, z: 0.89 },
        { type: "H", x: -1.65, y: -0.96, z: -0.89 },
        { type: "H", x: 0.18, y: 0.78, z: 0.88 },
        { type: "H", x: 0.18, y: 0.78, z: -0.88 },
        { type: "H", x: 2.42, y: -0.12, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 1, to: 7, order: 1 },
        { from: 2, to: 8, order: 1 }
      ]
    }
  },
  {
    id: "CH4N2S",
    formula: "CH4N2S",
    name: "チオ尿素 (Thiourea)",
    geometry: "平面三角形骨格 (C2v対称)",
    signature: "C(N-1,N-1,S-2)|H(N-1)|H(N-1)|H(N-1)|H(N-1)|N(C-1,H-1,H-1)|N(C-1,H-1,H-1)|S(C-2)",
    desc: "尿素のカルボニル酸素を硫黄に同価置換した化合物だ。金属イオンと強く錯体を作る性質があり、写真の定着処理や金属メッキ、銀の変色除去などに使われる。",
    model3D: {
      atoms: [
        { type: "C", x: 0.0, y: 0.15, z: 0.0 },
        { type: "S", x: 0.0, y: 1.82, z: 0.0 },
        { type: "N", x: -1.18, y: -0.58, z: 0.0 },
        { type: "N", x: 1.18, y: -0.58, z: 0.0 },
        { type: "H", x: -2.05, y: -0.05, z: 0.0 },
        { type: "H", x: -1.18, y: -1.59, z: 0.0 },
        { type: "H", x: 2.05, y: -0.05, z: 0.0 },
        { type: "H", x: 1.18, y: -1.59, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 2, to: 5, order: 1 },
        { from: 3, to: 6, order: 1 },
        { from: 3, to: 7, order: 1 }
      ]
    }
  },
  {
    id: "C3H6S",
    formula: "C3H6S",
    name: "チオアセトン (Thioacetone)",
    geometry: "平面チオカルボニル骨格 (C2v対称)",
    signature: "C(C-1,C-1,S-2)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|S(C-2)",
    desc: "アセトンの酸素を硫黄に同価置換したチオケトンだ。わずかな量でも数百メートル先まで届く強烈な悪臭を放つことで知られ、化学史上屈指の臭気物質として有名である。",
    model3D: {
      atoms: [
        { type: "C", x: 0.0, y: 0.12, z: 0.0 },
        { type: "S", x: 0.0, y: 1.76, z: 0.0 },
        { type: "C", x: -1.32, y: -0.65, z: 0.0 },
        { type: "C", x: 1.32, y: -0.65, z: 0.0 },
        { type: "H", x: -2.14, y: 0.06, z: 0.0 },
        { type: "H", x: -1.38, y: -1.28, z: 0.89 },
        { type: "H", x: -1.38, y: -1.28, z: -0.89 },
        { type: "H", x: 2.14, y: 0.06, z: 0.0 },
        { type: "H", x: 1.38, y: -1.28, z: 0.89 },
        { type: "H", x: 1.38, y: -1.28, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 2, to: 5, order: 1 },
        { from: 2, to: 6, order: 1 },
        { from: 3, to: 7, order: 1 },
        { from: 3, to: 8, order: 1 },
        { from: 3, to: 9, order: 1 }
      ]
    }
  },
  {
    id: "C2H4S",
    formula: "C2H4S",
    name: "チイラン / エチレンスルフィド (Thiirane)",
    geometry: "含硫黄3員環構造 (C2v対称)",
    signature: "C(C-1,H-1,H-1,S-1)|C(C-1,H-1,H-1,S-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|S(C-1,C-1)",
    desc: "エチレンオキシドの酸素を硫黄に同価置換した最小の含硫黄複素環化合物だ。3員環の強い環ひずみを持つため反応性が高く、高分子合成や有機合成の中間体として使われる。",
    model3D: {
      atoms: [
        { type: "C", x: -0.75, y: -0.52, z: 0.0 },
        { type: "C", x: 0.75, y: -0.52, z: 0.0 },
        { type: "S", x: 0.0, y: 1.08, z: 0.0 },
        { type: "H", x: -1.28, y: -0.95, z: 0.86 },
        { type: "H", x: -1.28, y: -0.95, z: -0.86 },
        { type: "H", x: 1.28, y: -0.95, z: 0.86 },
        { type: "H", x: 1.28, y: -0.95, z: -0.86 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 }
      ]
    }
  },
  {
    id: "CH2S",
    formula: "CH2S",
    name: "チオホルムアルデヒド (Thioformaldehyde)",
    geometry: "平面三角形構造 (C2v対称)",
    signature: "C(H-1,H-1,S-2)|H(C-1)|H(C-1)|S(C-2)",
    desc: "ホルムアルデヒドの酸素を硫黄に同価置換した最小のチオアルデヒドだ。地上では不安定で重合しやすいが、宇宙空間の分子雲では星間分子として安定に観測されている。",
    model3D: {
      atoms: [
        { type: "C", x: 0.0, y: -0.45, z: 0.0 },
        { type: "S", x: 0.0, y: 1.18, z: 0.0 },
        { type: "H", x: -0.94, y: -1.02, z: 0.0 },
        { type: "H", x: 0.94, y: -1.02, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 }
      ]
    }
  },
  {
    id: "CH3COSH",
    formula: "CH3COSH",
    name: "チオ酢酸 (Thioacetic Acid)",
    geometry: "平面カルボニル-チオール構造",
    signature: "C(C-1,H-1,H-1,H-1)|C(C-1,O-2,S-1)|H(C-1)|H(C-1)|H(C-1)|H(S-1)|O(C-2)|S(C-1,H-1)",
    desc: "酢酸のヒドロキシ基の酸素を硫黄に同価置換したチオカルボン酸だ。有機合成でチオール基を導入する際のアセチル化試薬として重要な役割を果たす。",
    model3D: {
      atoms: [
        { type: "C", x: -1.48, y: -0.15, z: 0.0 },
        { type: "C", x: 0.0, y: 0.12, z: 0.0 },
        { type: "O", x: 0.55, y: 1.22, z: 0.0 },
        { type: "S", x: 1.02, y: -1.32, z: 0.0 },
        { type: "H", x: -2.02, y: 0.8, z: 0.0 },
        { type: "H", x: -1.78, y: -0.72, z: 0.88 },
        { type: "H", x: -1.78, y: -0.72, z: -0.88 },
        { type: "H", x: 2.24, y: -0.78, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 2 },
        { from: 1, to: 3, order: 1 },
        { from: 3, to: 7, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 },
        { from: 0, to: 6, order: 1 }
      ]
    }
  },
  {
    id: "C3H8S",
    formula: "C3H8S",
    name: "1-プロパンチオール (1-Propanethiol)",
    geometry: "直鎖アルカンチオール構造",
    signature: "C(C-1,C-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,S-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(S-1)|S(C-1,H-1)",
    desc: "1-プロパノールの酸素を硫黄に同価置換したチオールだ。生の玉ねぎを切ったときに生じる特有のツンとした臭気成分のひとつとして知られている。",
    model3D: {
      atoms: [
        { type: "C", x: -2.18, y: 0.25, z: 0.0 },
        { type: "C", x: -0.78, y: -0.35, z: 0.0 },
        { type: "C", x: 0.28, y: 0.72, z: 0.0 },
        { type: "S", x: 1.92, y: -0.05, z: 0.0 },
        { type: "H", x: -2.92, y: -0.55, z: 0.0 },
        { type: "H", x: -2.35, y: 0.87, z: 0.89 },
        { type: "H", x: -2.35, y: 0.87, z: -0.89 },
        { type: "H", x: -0.64, y: -0.98, z: 0.88 },
        { type: "H", x: -0.64, y: -0.98, z: -0.88 },
        { type: "H", x: 0.18, y: 1.35, z: 0.88 },
        { type: "H", x: 0.18, y: 1.35, z: -0.88 },
        { type: "H", x: 2.75, y: 1.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 1 },
        { from: 3, to: 11, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 1, to: 7, order: 1 },
        { from: 1, to: 8, order: 1 },
        { from: 2, to: 9, order: 1 },
        { from: 2, to: 10, order: 1 }
      ]
    }
  },
  {
    id: "C2H6S2",
    formula: "C2H6S2",
    name: "ジメチルジスルフィド (Dimethyl Disulfide)",
    geometry: "ねじれジスルフィド結合構造 (C2対称)",
    signature: "C(H-1,H-1,H-1,S-1)|C(H-1,H-1,H-1,S-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|S(C-1,S-1)|S(C-1,S-1)",
    desc: "メタンチオール2分子が酸化されてS-S結合で繋がったジスルフィドだ。ニンニクや玉ねぎなどの香り成分であり、石油精製の硫化剤としても利用される。",
    model3D: {
      atoms: [
        { type: "S", x: -1.02, y: 0.0, z: 0.0 },
        { type: "S", x: 1.02, y: 0.0, z: 0.0 },
        { type: "C", x: -1.48, y: 1.48, z: 0.85 },
        { type: "C", x: 1.48, y: -1.48, z: 0.85 },
        { type: "H", x: -2.56, y: 1.56, z: 0.85 },
        { type: "H", x: -1.1, y: 1.42, z: 1.87 },
        { type: "H", x: -1.08, y: 2.36, z: 0.35 },
        { type: "H", x: 2.56, y: -1.56, z: 0.85 },
        { type: "H", x: 1.1, y: -1.42, z: 1.87 },
        { type: "H", x: 1.08, y: -2.36, z: 0.35 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 2, to: 5, order: 1 },
        { from: 2, to: 6, order: 1 },
        { from: 3, to: 7, order: 1 },
        { from: 3, to: 8, order: 1 },
        { from: 3, to: 9, order: 1 }
      ]
    }
  },
{
    id: "SiS2",
    formula: "SiS2",
    name: "二硫化ケイ素 (Silicon Disulfide)",
    geometry: "直線構造 (D∞h対称)",
    signature: "S(Si-2)|S(Si-2)|Si(S-2,S-2)",
    desc: "二酸化ケイ素（水晶）の酸素を硫黄に同価置換した無機化合物だ。固体では四面体共有結合鎖を形成し、全固体電池の硫化物系固体電解質の原料としても注目されている。",
    model3D: {
      atoms: [
        { type: "Si", x: 0.0, y: 0.0, z: 0.0 },
        { type: "S", x: -1.95, y: 0.0, z: 0.0 },
        { type: "S", x: 1.95, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 2 }
      ]
    }
  },
  {
    id: "B2S3",
    formula: "B2S3",
    name: "三硫化二ホウ素 (Boron Sulfide)",
    geometry: "折れ線型ホウ素硫化物骨格 (C2v対称)",
    signature: "B(S-1,S-2)|B(S-1,S-2)|S(B-1,B-1)|S(B-2)|S(B-2)",
    desc: "ホウ素と硫黄からなる代表的な硫化物だ。水と激しく反応して硫化水素を発生する一方、リチウムイオン伝導性ガラスや固体電解質の材料として研究されている。",
    model3D: {
      atoms: [
        { type: "S", x: -2.55, y: 0.72, z: 0.0 },
        { type: "B", x: -1.12, y: -0.15, z: 0.0 },
        { type: "S", x: 0.0, y: 0.85, z: 0.0 },
        { type: "B", x: 1.12, y: -0.15, z: 0.0 },
        { type: "S", x: 2.55, y: 0.72, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 1 },
        { from: 3, to: 4, order: 2 }
      ]
    }
  },
  {
    id: "S2",
    formula: "S2",
    name: "二原子硫黄 (Disulfur)",
    geometry: "直線構造 (二原子分子)",
    signature: "S(S-2)|S(S-2)",
    desc: "酸素分子（O2）の酸素を硫黄に同価置換した二原子分子だ。常温では環状のS8が安定だが、高温の硫黄蒸気や木星の衛星イオの大気中ではこのS2分子が実在する。",
    model3D: {
      atoms: [
        { type: "S", x: -0.95, y: 0.0, z: 0.0 },
        { type: "S", x: 0.95, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 }
      ]
    }
  },
  {
    id: "AgSCN",
    formula: "AgSCN",
    name: "チオシアン酸銀 (Silver Thiocyanate)",
    geometry: "屈曲チオシアナト鎖状構造",
    signature: "Ag(S-1)|C(N-3,S-1)|N(C-3)|S(Ag-1,C-1)",
    desc: "シアン酸銀（AgOCN）の酸素を硫黄に同価置換した難溶性の白色塩だ。銀イオンとチオシアン酸イオンの滴定（フォルハルト法）で重要な役割を果たす。",
    model3D: {
      atoms: [
        { type: "Ag", x: -2.45, y: -0.65, z: 0.0 },
        { type: "S", x: -0.95, y: 0.55, z: 0.0 },
        { type: "C", x: 0.75, y: 0.15, z: 0.0 },
        { type: "N", x: 1.92, y: -0.12, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 3 }
      ]
    }
  },
  {
    id: "KSCN",
    formula: "KSCN",
    name: "チオシアン酸カリウム (Potassium Thiocyanate)",
    geometry: "屈曲チオシアナト塩構造",
    signature: "C(N-3,S-1)|K(S-1)|N(C-3)|S(C-1,K-1)",
    desc: "鉄(III)イオンと反応して鮮やかな血赤色の錯体を作ることで有名な定番試薬だ。水に溶ける際に周囲の熱を奪う吸熱反応が強く、冷却パックの実験でも知られる。",
    model3D: {
      atoms: [
        { type: "K", x: -2.55, y: -0.65, z: 0.0 },
        { type: "S", x: -0.95, y: 0.55, z: 0.0 },
        { type: "C", x: 0.75, y: 0.15, z: 0.0 },
        { type: "N", x: 1.92, y: -0.12, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 3 }
      ]
    }
  },
  {
    id: "Na2CS3",
    formula: "Na2CS3",
    name: "トリチオ炭酸ナトリウム (Sodium Trithiocarbonate)",
    geometry: "平面三角形チオ炭酸塩構造 (C2v対称)",
    signature: "C(S-1,S-1,S-2)|Na(S-1)|Na(S-1)|S(C-1,Na-1)|S(C-1,Na-1)|S(C-2)",
    desc: "炭酸ナトリウム（Na2CO3）の3つの酸素すべてを硫黄に同価置換した塩だ。排水中の重金属イオンを不溶性の硫化物として沈殿除去する重金属捕集剤などに使われる。",
    model3D: {
      atoms: [
        { type: "C", x: 0.0, y: 0.15, z: 0.0 },
        { type: "S", x: 0.0, y: 1.82, z: 0.0 },
        { type: "S", x: -1.45, y: -0.72, z: 0.0 },
        { type: "S", x: 1.45, y: -0.72, z: 0.0 },
        { type: "Na", x: -2.85, y: 0.35, z: 0.0 },
        { type: "Na", x: 2.85, y: 0.35, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 3, to: 5, order: 1 }
      ]
    }
  },
  {
    id: "KHS",
    formula: "KHS",
    name: "硫化水素カリウム (Potassium Hydrosulfide)",
    geometry: "折れ線構造",
    signature: "H(S-1)|K(S-1)|S(H-1,K-1)",
    desc: "水酸化カリウム（KOH）の酸素を硫黄に同価置換した硫化水素塩だ。有機合成でチオール類を合成する際の硫黄導入試薬として利用される。",
    model3D: {
      atoms: [
        { type: "K", x: -1.65, y: -0.25, z: 0.0 },
        { type: "S", x: 0.25, y: 0.45, z: 0.0 },
        { type: "H", x: 1.38, y: -0.35, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 }
      ]
    }
  },
{
    id: "MgAl2S4",
    formula: "MgAl2S4",
    name: "マグネシウムチオスピネル (Magnesium Thiospinel)",
    geometry: "チオスピネル型縮合二環骨格 (C2v対称)",
    signature: "Al(S-1,S-1,S-1)|Al(S-1,S-1,S-1)|Mg(S-1,S-1)|S(Al-1,Al-1)|S(Al-1,Al-1)|S(Al-1,Mg-1)|S(Al-1,Mg-1)",
    desc: "レッドスピネル（MgAl2O4）の酸素をすべて硫黄に同価置換したチオスピネルだ。層状およびスピネル型の結晶構造をとり、マグネシウムイオン電池の固体電解質候補として研究されている。",
    model3D: {
      atoms: [
        { type: "Mg", x: 0.0, y: 2.15, z: 0.0 },
        { type: "Al", x: -1.45, y: -0.55, z: 0.0 },
        { type: "Al", x: 1.45, y: -0.55, z: 0.0 },
        { type: "S", x: -1.55, y: 1.35, z: 0.0 },
        { type: "S", x: 1.55, y: 1.35, z: 0.0 },
        { type: "S", x: 0.0, y: -1.25, z: 1.25 },
        { type: "S", x: 0.0, y: -1.25, z: -1.25 }
      ],
      bonds: [
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 2, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 2, to: 6, order: 1 }
      ]
    }
  },
  {
    id: "ZnAl2S4",
    formula: "ZnAl2S4",
    name: "亜鉛チオスピネル (Zinc Thiospinel)",
    geometry: "チオスピネル型縮合二環骨格 (C2v対称)",
    signature: "Al(S-1,S-1,S-1)|Al(S-1,S-1,S-1)|S(Al-1,Al-1)|S(Al-1,Al-1)|S(Al-1,Zn-1)|S(Al-1,Zn-1)|Zn(S-1,S-1)",
    desc: "ブルースピネル（ZnAl2O4）の酸素を硫黄に同価置換した半導体・蛍光体材料だ。広いバンドギャップを持ち、青色〜紫外領域の発光材料や光電子デバイスへの応用が研究されている。",
    model3D: {
      atoms: [
        { type: "Zn", x: 0.0, y: 2.15, z: 0.0 },
        { type: "Al", x: -1.45, y: -0.55, z: 0.0 },
        { type: "Al", x: 1.45, y: -0.55, z: 0.0 },
        { type: "S", x: -1.55, y: 1.35, z: 0.0 },
        { type: "S", x: 1.55, y: 1.35, z: 0.0 },
        { type: "S", x: 0.0, y: -1.25, z: 1.25 },
        { type: "S", x: 0.0, y: -1.25, z: -1.25 }
      ],
      bonds: [
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 2, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 2, to: 6, order: 1 }
      ]
    }
  },
  {
    id: "MgFe2S4",
    formula: "MgFe2S4",
    name: "鉄マグネシウムチオスピネル (Magnesium Iron Thiospinel)",
    geometry: "チオスピネル型縮合二環骨格 (C2v対称)",
    signature: "Fe(S-1,S-1,S-1)|Fe(S-1,S-1,S-1)|Mg(S-1,S-1)|S(Fe-1,Fe-1)|S(Fe-1,Fe-1)|S(Fe-1,Mg-1)|S(Fe-1,Mg-1)",
    desc: "スピネル骨格のAlをFe、OをSへ同価置換した鉄硫化物チオスピネルだ。Fe2MgS2のような低硫黄組成に硫黄を補って化学量論的に安定化した磁性半導体骨格である。",
    model3D: {
      atoms: [
        { type: "Mg", x: 0.0, y: 2.15, z: 0.0 },
        { type: "Fe", x: -1.45, y: -0.55, z: 0.0 },
        { type: "Fe", x: 1.45, y: -0.55, z: 0.0 },
        { type: "S", x: -1.55, y: 1.35, z: 0.0 },
        { type: "S", x: 1.55, y: 1.35, z: 0.0 },
        { type: "S", x: 0.0, y: -1.25, z: 1.25 },
        { type: "S", x: 0.0, y: -1.25, z: -1.25 }
      ],
      bonds: [
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 2, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 2, to: 6, order: 1 }
      ]
    }
  },
  {
    id: "ZnFe2S4",
    formula: "ZnFe2S4",
    name: "亜鉛鉄チオスピネル (Zinc Iron Thiospinel)",
    geometry: "チオスピネル型縮合二環骨格 (C2v対称)",
    signature: "Fe(S-1,S-1,S-1)|Fe(S-1,S-1,S-1)|S(Fe-1,Fe-1)|S(Fe-1,Fe-1)|S(Fe-1,Zn-1)|S(Fe-1,Zn-1)|Zn(S-1,S-1)",
    desc: "亜鉛と鉄(III)からなるチオスピネル型硫化物だ。可視光応答性の光触媒や磁性ナノ材料、リチウムイオン電池の負極材料として幅広く研究されている。",
    model3D: {
      atoms: [
        { type: "Zn", x: 0.0, y: 2.15, z: 0.0 },
        { type: "Fe", x: -1.45, y: -0.55, z: 0.0 },
        { type: "Fe", x: 1.45, y: -0.55, z: 0.0 },
        { type: "S", x: -1.55, y: 1.35, z: 0.0 },
        { type: "S", x: 1.55, y: 1.35, z: 0.0 },
        { type: "S", x: 0.0, y: -1.25, z: 1.25 },
        { type: "S", x: 0.0, y: -1.25, z: -1.25 }
      ],
      bonds: [
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 2, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 2, to: 6, order: 1 }
      ]
    }
  },
{
    id: "MgFe2O4",
    formula: "MgFe2O4",
    name: "マグネシオフェライト (Magnesioferrite)",
    geometry: "スピネル型縮合二環骨格 (C2v対称)",
    signature: "Fe(O-1,O-1,O-1)|Fe(O-1,O-1,O-1)|Mg(O-1,O-1)|O(Fe-1,Fe-1)|O(Fe-1,Fe-1)|O(Fe-1,Mg-1)|O(Fe-1,Mg-1)",
    desc: "レッドスピネル（MgAl2O4）のAlをFeに同価置換した天然の磁性鉱物だ。ソフトフェライト材料として高周波トランスや磁気センサー、触媒などに広く利用されている。",
    model3D: {
      atoms: [
        { type: "Mg", x: 0.0, y: 1.95, z: 0.0 },
        { type: "Fe", x: -1.30, y: -0.50, z: 0.0 },
        { type: "Fe", x: 1.30, y: -0.50, z: 0.0 },
        { type: "O", x: -1.40, y: 1.20, z: 0.0 },
        { type: "O", x: 1.40, y: 1.20, z: 0.0 },
        { type: "O", x: 0.0, y: -1.10, z: 1.10 },
        { type: "O", x: 0.0, y: -1.10, z: -1.10 }
      ],
      bonds: [
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 2, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 2, to: 6, order: 1 }
      ]
    }
  },
  {
    id: "ZnFe2O4",
    formula: "ZnFe2O4",
    name: "フランクリン鉄鉱 / 亜鉛フェライト (Franklinite)",
    geometry: "スピネル型縮合二環骨格 (C2v対称)",
    signature: "Fe(O-1,O-1,O-1)|Fe(O-1,O-1,O-1)|O(Fe-1,Fe-1)|O(Fe-1,Fe-1)|O(Fe-1,Zn-1)|O(Fe-1,Zn-1)|Zn(O-1,O-1)",
    desc: "ブルースピネル（ZnAl2O4）のAlをFeに同価置換した天然鉱物（フランクリン鉄鉱）だ。正スピネル構造をとり、防錆顔料や可視光応答型の光触媒材料として知られる。",
    model3D: {
      atoms: [
        { type: "Zn", x: 0.0, y: 1.95, z: 0.0 },
        { type: "Fe", x: -1.30, y: -0.50, z: 0.0 },
        { type: "Fe", x: 1.30, y: -0.50, z: 0.0 },
        { type: "O", x: -1.40, y: 1.20, z: 0.0 },
        { type: "O", x: 1.40, y: 1.20, z: 0.0 },
        { type: "O", x: 0.0, y: -1.10, z: 1.10 },
        { type: "O", x: 0.0, y: -1.10, z: -1.10 }
      ],
      bonds: [
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 2, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 2, to: 6, order: 1 }
      ]
    }
  },
  {
    id: "NiAl2O4",
    formula: "NiAl2O4",
    name: "ニッケルスピネル / アルミン酸ニッケル (Nickel Aluminate)",
    geometry: "スピネル型縮合二環骨格 (C2v対称)",
    signature: "Al(O-1,O-1,O-1)|Al(O-1,O-1,O-1)|Ni(O-1,O-1)|O(Al-1,Al-1)|O(Al-1,Al-1)|O(Al-1,Ni-1)|O(Al-1,Ni-1)",
    desc: "スピネルのMgを同じ2価のNiに同価置換した青色のセラミック酸化物だ。高温安定性に優れ、メタン改質反応の触媒担体や耐熱性青色顔料として用いられる。",
    model3D: {
      atoms: [
        { type: "Ni", x: 0.0, y: 1.95, z: 0.0 },
        { type: "Al", x: -1.30, y: -0.50, z: 0.0 },
        { type: "Al", x: 1.30, y: -0.50, z: 0.0 },
        { type: "O", x: -1.40, y: 1.20, z: 0.0 },
        { type: "O", x: 1.40, y: 1.20, z: 0.0 },
        { type: "O", x: 0.0, y: -1.10, z: 1.10 },
        { type: "O", x: 0.0, y: -1.10, z: -1.10 }
      ],
      bonds: [
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 2, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 2, to: 6, order: 1 }
      ]
    }
  },
  {
    id: "CuAl2O4",
    formula: "CuAl2O4",
    name: "銅スピネル / アルミン酸銅 (Copper Aluminate)",
    geometry: "スピネル型縮合二環骨格 (C2v対称)",
    signature: "Al(O-1,O-1,O-1)|Al(O-1,O-1,O-1)|Cu(O-1,O-1)|O(Al-1,Al-1)|O(Al-1,Al-1)|O(Al-1,Cu-1)|O(Al-1,Cu-1)",
    desc: "スピネルのMgを同じ2価のCuに同価置換した酸化物だ。優れた化学的安定性を持ち、水素製造用の改質触媒やセラミック顔料として研究されている。",
    model3D: {
      atoms: [
        { type: "Cu", x: 0.0, y: 1.95, z: 0.0 },
        { type: "Al", x: -1.30, y: -0.50, z: 0.0 },
        { type: "Al", x: 1.30, y: -0.50, z: 0.0 },
        { type: "O", x: -1.40, y: 1.20, z: 0.0 },
        { type: "O", x: 1.40, y: 1.20, z: 0.0 },
        { type: "O", x: 0.0, y: -1.10, z: 1.10 },
        { type: "O", x: 0.0, y: -1.10, z: -1.10 }
      ],
      bonds: [
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 2, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 2, to: 6, order: 1 }
      ]
    }
  },
  {
    id: "NiFe2O4",
    formula: "NiFe2O4",
    name: "トレボライト / ニッケルフェライト (Trevorite)",
    geometry: "スピネル型縮合二環骨格 (C2v対称)",
    signature: "Fe(O-1,O-1,O-1)|Fe(O-1,O-1,O-1)|Ni(O-1,O-1)|O(Fe-1,Fe-1)|O(Fe-1,Fe-1)|O(Fe-1,Ni-1)|O(Fe-1,Ni-1)",
    desc: "天然の希少な磁性鉱物トレボライトの組成を持つ逆スピネル型フェライトだ。高い電気抵抗と優れた磁気特性から、高周波電子部品のフェライトコア材料として定番である。",
    model3D: {
      atoms: [
        { type: "Ni", x: 0.0, y: 1.95, z: 0.0 },
        { type: "Fe", x: -1.30, y: -0.50, z: 0.0 },
        { type: "Fe", x: 1.30, y: -0.50, z: 0.0 },
        { type: "O", x: -1.40, y: 1.20, z: 0.0 },
        { type: "O", x: 1.40, y: 1.20, z: 0.0 },
        { type: "O", x: 0.0, y: -1.10, z: 1.10 },
        { type: "O", x: 0.0, y: -1.10, z: -1.10 }
      ],
      bonds: [
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 2, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 2, to: 6, order: 1 }
      ]
    }
  },
  {
    id: "CuFe2O4",
    formula: "CuFe2O4",
    name: "銅フェライト / キュプロスピネル (Cuprospinel)",
    geometry: "スピネル型縮合二環骨格 (C2v対称)",
    signature: "Cu(O-1,O-1)|Fe(O-1,O-1,O-1)|Fe(O-1,O-1,O-1)|O(Cu-1,Fe-1)|O(Cu-1,Fe-1)|O(Fe-1,Fe-1)|O(Fe-1,Fe-1)",
    desc: "銅と鉄(III)からなるスピネル型磁性酸化物（キュプロスピネル）だ。磁性材料としてだけでなく、水分解や有機反応の回収可能な磁性ナノ触媒としても注目されている。",
    model3D: {
      atoms: [
        { type: "Cu", x: 0.0, y: 1.95, z: 0.0 },
        { type: "Fe", x: -1.30, y: -0.50, z: 0.0 },
        { type: "Fe", x: 1.30, y: -0.50, z: 0.0 },
        { type: "O", x: -1.40, y: 1.20, z: 0.0 },
        { type: "O", x: 1.40, y: 1.20, z: 0.0 },
        { type: "O", x: 0.0, y: -1.10, z: 1.10 },
        { type: "O", x: 0.0, y: -1.10, z: -1.10 }
      ],
      bonds: [
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 2, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 2, to: 6, order: 1 }
      ]
    }
  },
{
    id: "Ni2SiO4",
    formula: "Ni2SiO4",
    name: "リーベンベルグ石 / ケイ酸ニッケル (Liebenbergite)",
    geometry: "カンラン石型オルトケイ酸塩骨格",
    signature: "Ni(O-1,O-1)|Ni(O-1,O-1)|O(Ni-1,Si-1)|O(Ni-1,Si-1)|O(Ni-1,Si-1)|O(Ni-1,Si-1)|Si(O-1,O-1,O-1,O-1)",
    desc: "ペリドット（Mg2SiO4）のMgを同じ2価のNiに同価置換したカンラン石族鉱物だ。緑色〜黄緑色の結晶をなし、ニッケル鉱床や超苦鉄質岩の脈絡で産出する。",
    model3D: {
      atoms: [
        { type: "Si", x: 0.0, y: 0.25, z: 0.0 },
        { type: "O", x: 1.25, y: 0.95, z: 0.85 },
        { type: "O", x: -1.25, y: 0.95, z: 0.85 },
        { type: "O", x: 0.0, y: -0.95, z: 1.15 },
        { type: "O", x: 0.0, y: 0.35, z: -1.45 },
        { type: "Ni", x: 2.35, y: -0.25, z: 0.25 },
        { type: "Ni", x: -2.35, y: -0.25, z: 0.25 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 5, to: 1, order: 1 },
        { from: 5, to: 3, order: 1 },
        { from: 6, to: 2, order: 1 },
        { from: 6, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "Ca2SiO4",
    formula: "Ca2SiO4",
    name: "ラーナイト / ケイ酸二カルシウム (Larnite)",
    geometry: "オルトケイ酸塩骨格",
    signature: "Ca(O-1,O-1)|Ca(O-1,O-1)|O(Ca-1,Si-1)|O(Ca-1,Si-1)|O(Ca-1,Si-1)|O(Ca-1,Si-1)|Si(O-1,O-1,O-1,O-1)",
    desc: "カルシウムとケイ素からなるオルトケイ酸塩鉱物（ラーナイト）だ。ポルトランドセメントの主要構成成分（ビーライト相）のひとつであり、水和反応を通じてコンクリート強度を支える。",
    model3D: {
      atoms: [
        { type: "Si", x: 0.0, y: 0.25, z: 0.0 },
        { type: "O", x: 1.25, y: 0.95, z: 0.85 },
        { type: "O", x: -1.25, y: 0.95, z: 0.85 },
        { type: "O", x: 0.0, y: -0.95, z: 1.15 },
        { type: "O", x: 0.0, y: 0.35, z: -1.45 },
        { type: "Ca", x: 2.45, y: -0.25, z: 0.25 },
        { type: "Ca", x: -2.45, y: -0.25, z: 0.25 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 5, to: 1, order: 1 },
        { from: 5, to: 3, order: 1 },
        { from: 6, to: 2, order: 1 },
        { from: 6, to: 4, order: 1 }
      ]
    }
  },
{
    id: "ZnSiO3",
    formula: "ZnSiO3",
    name: "メタケイ酸亜鉛 (Zinc Metasilicate)",
    geometry: "環状メタケイ酸塩骨格 (C2v対称)",
    signature: "O(Si-1,Zn-1)|O(Si-1,Zn-1)|O(Si-2)|Si(O-1,O-1,O-2)|Zn(O-1,O-1)",
    desc: "エンスタタイト（MgSiO3）やウォラストナイト（CaSiO3）と同じメタケイ酸塩組成のZn版だ。ケイ酸亜鉛系蛍光体やガラスセラミックスの母体組成として研究されている。",
    model3D: {
      atoms: [
        { type: "Zn", x: -1.85, y: 0.0, z: 0.0 },
        { type: "O", x: -0.65, y: 1.15, z: 0.0 },
        { type: "O", x: -0.65, y: -1.15, z: 0.0 },
        { type: "Si", x: 0.65, y: 0.0, z: 0.0 },
        { type: "O", x: 2.15, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 3, to: 1, order: 1 },
        { from: 3, to: 2, order: 1 },
        { from: 3, to: 4, order: 2 }
      ]
    }
  },
  {
    id: "MgTiO3",
    formula: "MgTiO3",
    name: "ゲイキ石 / チタン酸マグネシウム (Geikielite)",
    geometry: "イルメナイト型酸化物骨格 (C2v対称)",
    signature: "Mg(O-1,O-1)|O(Mg-1,Ti-1)|O(Mg-1,Ti-1)|O(Ti-2)|Ti(O-1,O-1,O-2)",
    desc: "ペロブスカイト（CaTiO3）のCaをMgに同価置換したチタン酸塩鉱物（ゲイキ石）だ。マイクロ波誘電体セラミックスやコンデンサ材料として電子部品分野で広く使われる。",
    model3D: {
      atoms: [
        { type: "Mg", x: -1.85, y: 0.0, z: 0.0 },
        { type: "O", x: -0.65, y: 1.15, z: 0.0 },
        { type: "O", x: -0.65, y: -1.15, z: 0.0 },
        { type: "Ti", x: 0.65, y: 0.0, z: 0.0 },
        { type: "O", x: 2.15, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 3, to: 1, order: 1 },
        { from: 3, to: 2, order: 1 },
        { from: 3, to: 4, order: 2 }
      ]
    }
  },
  {
    id: "NiTiO3",
    formula: "NiTiO3",
    name: "チタン酸ニッケル (Nickel Titanate)",
    geometry: "イルメナイト型酸化物骨格 (C2v対称)",
    signature: "Ni(O-1,O-1)|O(Ni-1,Ti-1)|O(Ni-1,Ti-1)|O(Ti-2)|Ti(O-1,O-1,O-2)",
    desc: "ニッケルとチタンからなるイルメナイト型酸化物だ。黄色〜緑色の耐熱性無機顔料（イエロー顔料）として知られるほか、ガスセンサーや光触媒材料としても研究されている。",
    model3D: {
      atoms: [
        { type: "Ni", x: -1.85, y: 0.0, z: 0.0 },
        { type: "O", x: -0.65, y: 1.15, z: 0.0 },
        { type: "O", x: -0.65, y: -1.15, z: 0.0 },
        { type: "Ti", x: 0.65, y: 0.0, z: 0.0 },
        { type: "O", x: 2.15, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 3, to: 1, order: 1 },
        { from: 3, to: 2, order: 1 },
        { from: 3, to: 4, order: 2 }
      ]
    }
  },
  {
    id: "ZnTiO3",
    formula: "ZnTiO3",
    name: "チタン酸亜鉛 (Zinc Titanate)",
    geometry: "イルメナイト型酸化物骨格 (C2v対称)",
    signature: "O(Ti-1,Zn-1)|O(Ti-1,Zn-1)|O(Ti-2)|Ti(O-1,O-1,O-2)|Zn(O-1,O-1)",
    desc: "亜鉛とチタンからなる複合酸化物だ。誘電特性や可視光応答・光触媒特性、さらには脱硫剤や環境浄化材料など幅広い応用が検討されている。",
    model3D: {
      atoms: [
        { type: "Zn", x: -1.85, y: 0.0, z: 0.0 },
        { type: "O", x: -0.65, y: 1.15, z: 0.0 },
        { type: "O", x: -0.65, y: -1.15, z: 0.0 },
        { type: "Ti", x: 0.65, y: 0.0, z: 0.0 },
        { type: "O", x: 2.15, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 3, to: 1, order: 1 },
        { from: 3, to: 2, order: 1 },
        { from: 3, to: 4, order: 2 }
      ]
    }
  },
  {
    id: "NiCO3",
    formula: "NiCO3",
    name: "炭酸ニッケル(II) (Nickel(II) Carbonate)",
    geometry: "炭酸塩骨格",
    signature: "C(O-1,O-1,O-2)|Ni(O-1,O-1)|O(C-1,Ni-1)|O(C-1,Ni-1)|O(C-2)",
    desc: "炭酸マグネシウム（MgCO3）や炭酸カルシウム（CaCO3）の2価金属をNiに同価置換した炭酸塩だ。ニッケル触媒や電極材料の前駆体・原料として用いられる。",
    model3D: {
      atoms: [
        { type: "C", x: 0.65, y: 0.25, z: 0.0 },
        { type: "O", x: 0.65, y: 1.85, z: 0.0 },
        { type: "O", x: -0.75, y: -0.55, z: 0.0 },
        { type: "O", x: 1.95, y: -0.55, z: 0.0 },
        { type: "Ni", x: -2.15, y: 0.35, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 4, to: 2, order: 1 },
        { from: 4, to: 3, order: 1 }
      ]
    }
  },
  {
    id: "CuCO3",
    formula: "CuCO3",
    name: "炭酸銅(II) (Copper(II) Carbonate)",
    geometry: "炭酸塩骨格",
    signature: "C(O-1,O-1,O-2)|Cu(O-1,O-1)|O(C-1,Cu-1)|O(C-1,Cu-1)|O(C-2)",
    desc: "マラカイト（Cu2(OH)2CO3）やアズライト（Cu3(CO3)2(OH)2）と同じ銅炭酸塩系の基本組成だ。銅系触媒や顔料・防汚関連素材の原料文脈で語られる。",
    model3D: {
      atoms: [
        { type: "C", x: 0.65, y: 0.25, z: 0.0 },
        { type: "O", x: 0.65, y: 1.85, z: 0.0 },
        { type: "O", x: -0.75, y: -0.55, z: 0.0 },
        { type: "O", x: 1.95, y: -0.55, z: 0.0 },
        { type: "Cu", x: -2.15, y: 0.35, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 4, to: 2, order: 1 },
        { from: 4, to: 3, order: 1 }
      ]
    }
  },

{
    id: "BBr3",
    formula: "BBr3",
    name: "三臭化ホウ素 (Boron Tribromide)",
    geometry: "平面正三角形構造 (D3h対称)",
    signature: "B(Br-1,Br-1,Br-1)|Br(B-1)|Br(B-1)|Br(B-1)",
    desc: "BF3やBCl3のハロゲンを臭素に同価置換した強力なルイス酸だ。有機合成におけるエーテル結合の開裂試薬や、半導体製造でのホウ素ドーピング源として広く使われる。",
    model3D: {
      atoms: [
        { type: "B", x: 0.0, y: 0.0, z: 0.0 },
        { type: "Br", x: 0.0, y: 1.89, z: 0.0 },
        { type: "Br", x: 1.64, y: -0.95, z: 0.0 },
        { type: "Br", x: -1.64, y: -0.95, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 }
      ]
    }
  },
  {
    id: "BI3",
    formula: "BI3",
    name: "三ヨウ化ホウ素 (Boron Triiodide)",
    geometry: "平面正三角形構造 (D3h対称)",
    signature: "B(I-1,I-1,I-1)|I(B-1)|I(B-1)|I(B-1)",
    desc: "ホウ素のハロゲン化物シリーズ（BX3）を締めくくるヨウ化物だ。大きなヨウ素原子3つが中心のホウ素を取り囲む平面三角形分子であり、強いルイス酸性を示す。",
    model3D: {
      atoms: [
        { type: "B", x: 0.0, y: 0.0, z: 0.0 },
        { type: "I", x: 0.0, y: 2.10, z: 0.0 },
        { type: "I", x: 1.82, y: -1.05, z: 0.0 },
        { type: "I", x: -1.82, y: -1.05, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 }
      ]
    }
  },
  {
    id: "PI3",
    formula: "PI3",
    name: "三ヨウ化リン (Phosphorus Triiodide)",
    geometry: "三角錐形構造 (C3v対称)",
    signature: "I(P-1)|I(P-1)|I(P-1)|P(I-1,I-1,I-1)",
    desc: "PF3・PCl3・PBr3に続く三ハロゲン化リン（PX3）のヨウ素版だ。赤色の結晶性固体で、アルコールを対応するヨウ化アルキルへ変換する反応などに用いられる。",
    model3D: {
      atoms: [
        { type: "P", x: 0.0, y: 0.0, z: 0.45 },
        { type: "I", x: 0.0, y: 2.05, z: -0.35 },
        { type: "I", x: 1.78, y: -1.03, z: -0.35 },
        { type: "I", x: -1.78, y: -1.03, z: -0.35 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 }
      ]
    }
  },
  {
    id: "SiI4",
    formula: "SiI4",
    name: "四ヨウ化ケイ素 (Silicon Tetraiodide)",
    geometry: "正四面体構造 (Td対称)",
    signature: "I(Si-1)|I(Si-1)|I(Si-1)|I(Si-1)|Si(I-1,I-1,I-1,I-1)",
    desc: "SiF4・SiCl4・SiBr4と並ぶ四ハロゲン化ケイ素（SiX4）のヨウ素版だ。熱分解によって超高純度シリコンを析出させる高純度精製プロセスの中間体として知られる。",
    model3D: {
      atoms: [
        { type: "Si", x: 0.0, y: 0.0, z: 0.0 },
        { type: "I", x: 1.41, y: 1.41, z: 1.41 },
        { type: "I", x: -1.41, y: -1.41, z: 1.41 },
        { type: "I", x: -1.41, y: 1.41, z: -1.41 },
        { type: "I", x: 1.41, y: -1.41, z: -1.41 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "TiBr4",
    formula: "TiBr4",
    name: "四臭化チタン(IV) (Titanium(IV) Tetrabromide)",
    geometry: "正四面体構造 (Td対称)",
    signature: "Br(Ti-1)|Br(Ti-1)|Br(Ti-1)|Br(Ti-1)|Ti(Br-1,Br-1,Br-1,Br-1)",
    desc: "四塩化チタン（TiCl4）の塩素を臭素に同価置換した橙黄色の結晶性化合物だ。有機合成におけるルイス酸触媒やチタン薄膜形成の原料として利用される。",
    model3D: {
      atoms: [
        { type: "Ti", x: 0.0, y: 0.0, z: 0.0 },
        { type: "Br", x: 1.34, y: 1.34, z: 1.34 },
        { type: "Br", x: -1.34, y: -1.34, z: 1.34 },
        { type: "Br", x: -1.34, y: 1.34, z: -1.34 },
        { type: "Br", x: 1.34, y: -1.34, z: -1.34 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "TiI4",
    formula: "TiI4",
    name: "四ヨウ化チタン(IV) (Titanium(IV) Tetraiodide)",
    geometry: "正四面体構造 (Td対称)",
    signature: "I(Ti-1)|I(Ti-1)|I(Ti-1)|I(Ti-1)|Ti(I-1,I-1,I-1,I-1)",
    desc: "四ハロゲン化チタン（TiX4）を完結させる暗褐色の分子性固体だ。気化させたTiI4を熱フィラメント上で分解して超高純度チタンを得るヨウ化物法（ファン・アルケル法）で有名である。",
    model3D: {
      atoms: [
        { type: "Ti", x: 0.0, y: 0.0, z: 0.0 },
        { type: "I", x: 1.48, y: 1.48, z: 1.48 },
        { type: "I", x: -1.48, y: -1.48, z: 1.48 },
        { type: "I", x: -1.48, y: 1.48, z: -1.48 },
        { type: "I", x: 1.48, y: -1.48, z: -1.48 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "FeBr3",
    formula: "FeBr3",
    name: "臭化鉄(III) (Iron(III) Bromide)",
    geometry: "平面正三角形構造 (単量体モデル)",
    signature: "Br(Fe-1)|Br(Fe-1)|Br(Fe-1)|Fe(Br-1,Br-1,Br-1)",
    desc: "塩化鉄(III)（FeCl3）の塩素を臭素に同価置換したルイス酸触媒だ。ベンゼン環に臭素を導入する芳香族求電子置換反応の定番触媒として高校・大学化学でおなじみの化合物である。",
    model3D: {
      atoms: [
        { type: "Fe", x: 0.0, y: 0.0, z: 0.0 },
        { type: "Br", x: 0.0, y: 2.12, z: 0.0 },
        { type: "Br", x: 1.84, y: -1.06, z: 0.0 },
        { type: "Br", x: -1.84, y: -1.06, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 }
      ]
    }
  },
  {
    id: "NiBr2",
    formula: "NiBr2",
    name: "臭化ニッケル(II) (Nickel(II) Bromide)",
    geometry: "直線構造 (単量体モデル)",
    signature: "Br(Ni-1)|Br(Ni-1)|Ni(Br-1,Br-1)",
    desc: "塩化ニッケル(II)（NiCl2）の塩素を臭素に同価置換した黄褐色の無機塩だ。クロスカップリング反応などに用いられる有機ニッケル錯体触媒の重要な出発原料である。",
    model3D: {
      atoms: [
        { type: "Ni", x: 0.0, y: 0.0, z: 0.0 },
        { type: "Br", x: -2.05, y: 0.0, z: 0.0 },
        { type: "Br", x: 2.05, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "CuBr2",
    formula: "CuBr2",
    name: "臭化銅(II) (Copper(II) Bromide)",
    geometry: "直線構造 (単量体モデル)",
    signature: "Br(Cu-1)|Br(Cu-1)|Cu(Br-1,Br-1)",
    desc: "塩化銅(II)（CuCl2）の塩素を臭素に同価置換した黒灰色の結晶性固体だ。有機化合物の選択的臭素化試薬や銅蒸気レーザーの発振媒質として利用される。",
    model3D: {
      atoms: [
        { type: "Cu", x: 0.0, y: 0.0, z: 0.0 },
        { type: "Br", x: -2.08, y: 0.0, z: 0.0 },
        { type: "Br", x: 2.08, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
{
    id: "NiI2",
    formula: "NiI2",
    name: "ヨウ化ニッケル(II) (Nickel(II) Iodide)",
    geometry: "直線構造 (単量体モデル)",
    signature: "I(Ni-1)|I(Ni-1)|Ni(I-1,I-1)",
    desc: "フッ化・塩化・臭化ニッケルに続くハロゲン化ニッケル(II)シリーズのヨウ素版だ。黒色の潮解性結晶で、一酸化炭素から酢酸を合成するカルボニル化触媒系などで活躍する。",
    model3D: {
      atoms: [
        { type: "Ni", x: 0.0, y: 0.0, z: 0.0 },
        { type: "I", x: -2.22, y: 0.0, z: 0.0 },
        { type: "I", x: 2.22, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "C2H5Cl",
    formula: "C2H5Cl",
    name: "クロロエタン / 塩化エチル (Chloroethane)",
    geometry: "四面体連結アルカン骨格 (Cs対称)",
    signature: "C(C-1,Cl-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|Cl(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "フルオロエタンやブロモエタンのハロゲンを塩素に同価置換した定番のハロゲン化アルキルだ。気化熱が大きいためスポーツ医療用の冷却スプレー（局所麻酔）やエチル化剤として使われる。",
    model3D: {
      atoms: [
        { type: "C", x: -1.35, y: -0.25, z: 0.0 },
        { type: "C", x: 0.08, y: 0.25, z: 0.0 },
        { type: "Cl", x: 1.32, y: -1.02, z: 0.0 },
        { type: "H", x: -2.02, y: 0.61, z: 0.0 },
        { type: "H", x: -1.55, y: -0.86, z: 0.89 },
        { type: "H", x: -1.55, y: -0.86, z: -0.89 },
        { type: "H", x: 0.26, y: 0.88, z: 0.88 },
        { type: "H", x: 0.26, y: 0.88, z: -0.88 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 1, to: 7, order: 1 }
      ]
    }
  },
  {
    id: "C2H5I",
    formula: "C2H5I",
    name: "ヨードエタン / ヨウ化エチル (Iodoethane)",
    geometry: "四面体連結アルカン骨格 (Cs対称)",
    signature: "C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,I-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|I(C-1)",
    desc: "ハロエタン（C2H5X）シリーズを完結させるヨウ素置換体だ。C-I結合が切れやすく脱離能が高いため、有機合成でエチル基を導入する強力なアルキル化試薬として重宝される。",
    model3D: {
      atoms: [
        { type: "C", x: -1.45, y: -0.25, z: 0.0 },
        { type: "C", x: -0.02, y: 0.25, z: 0.0 },
        { type: "I", x: 1.48, y: -1.25, z: 0.0 },
        { type: "H", x: -2.12, y: 0.61, z: 0.0 },
        { type: "H", x: -1.65, y: -0.86, z: 0.89 },
        { type: "H", x: -1.65, y: -0.86, z: -0.89 },
        { type: "H", x: 0.16, y: 0.88, z: 0.88 },
        { type: "H", x: 0.16, y: 0.88, z: -0.88 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 1, to: 7, order: 1 }
      ]
    }
  },
  {
    id: "AuBr",
    formula: "AuBr",
    name: "臭化金(I) (Gold(I) Bromide)",
    geometry: "直線構造 (二原子分子モデル)",
    signature: "Au(Br-1)|Br(Au-1)",
    desc: "フッ化金(I)・塩化金(I)のハロゲンを臭素に同価置換した黄灰色の無機金化合物だ。固体ではジグザグ鎖状ポリマーを形成し、有機金触媒の前駆体としても知られる。",
    model3D: {
      atoms: [
        { type: "Au", x: -1.18, y: 0.0, z: 0.0 },
        { type: "Br", x: 1.18, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }
      ]
    }
  },
  {
    id: "AuI",
    formula: "AuI",
    name: "ヨウ化金(I) (Gold(I) Iodide)",
    geometry: "直線構造 (二原子分子モデル)",
    signature: "Au(I-1)|I(Au-1)",
    desc: "ハロゲン化金(I)シリーズ（AuX）を完結させるレモンイエローの固体化合物だ。金(III)イオンにヨウ化物イオンを加えると還元を伴いながらこのAuIが生成する。",
    model3D: {
      atoms: [
        { type: "Au", x: -1.28, y: 0.0, z: 0.0 },
        { type: "I", x: 1.28, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }
      ]
    }
  },
  {
    id: "AuCN",
    formula: "AuCN",
    name: "シアン化金(I) (Gold(I) Cyanide)",
    geometry: "直線構造 (C∞v対称)",
    signature: "Au(C-1)|C(Au-1,N-3)|N(C-3)",
    desc: "シアン化銀（AgCN）やシアン化ナトリウム（NaCN）の1価金属を金に同価置換した鮮やかな黄色の無機化合物だ。電子基板や装飾品の金メッキ液における中核的な化学種である。",
    model3D: {
      atoms: [
        { type: "Au", x: -1.55, y: 0.0, z: 0.0 },
        { type: "C", x: 0.42, y: 0.0, z: 0.0 },
        { type: "N", x: 1.58, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 3 }
      ]
    }
  },
  {
    id: "NaSCN",
    formula: "NaSCN",
    name: "チオシアン酸ナトリウム (Sodium Thiocyanate)",
    geometry: "屈曲チオシアナト塩構造",
    signature: "C(N-3,S-1)|N(C-3)|Na(S-1)|S(C-1,Na-1)",
    desc: "チオシアン酸カリウム（KSCN）やチオシアン酸銀（AgSCN）の1価金属をNaに同価置換した潮解性の塩だ。アクリル繊維の紡糸溶媒や医薬・農薬の中間体原料として工業的に多用される。",
    model3D: {
      atoms: [
        { type: "Na", x: -2.35, y: -0.60, z: 0.0 },
        { type: "S", x: -0.92, y: 0.52, z: 0.0 },
        { type: "C", x: 0.75, y: 0.15, z: 0.0 },
        { type: "N", x: 1.92, y: -0.12, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 3 }
      ]
    }
  },
  {
    id: "KClO",
    formula: "KClO",
    name: "次亜塩素酸カリウム (Potassium Hypochlorite)",
    geometry: "折れ線構造",
    signature: "Cl(O-1)|K(O-1)|O(Cl-1,K-1)",
    desc: "次亜塩素酸ナトリウム（NaClO）のNaをKに同価置換した酸化剤・殺菌漂白成分だ。18世紀末にフランスで世界初の化学漂白液（ジャベル水）として発明された歴史的名化合物であり、450分子目を飾る。",
    model3D: {
      atoms: [
        { type: "K", x: -1.85, y: -0.25, z: 0.0 },
        { type: "O", x: 0.15, y: 0.48, z: 0.0 },
        { type: "Cl", x: 1.65, y: -0.32, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 }
      ]
    }
  },
{
    id: "Ca3Fe2Si3O12",
    formula: "Ca3Fe2(SiO4)3",
    name: "デマントイド・ガーネット母体 / 灰鉄柘榴石 (Andradite)",
    geometry: "3回対称ランタン結晶ケージ (20原子 / D3h型)",
    signature: "Ca(O-1,O-1)|Ca(O-1,O-1)|Ca(O-1,O-1)|Fe(O-1,O-1,O-1)|Fe(O-1,O-1,O-1)|O(Ca-1,Si-1)|O(Ca-1,Si-1)|O(Ca-1,Si-1)|O(Ca-1,Si-1)|O(Ca-1,Si-1)|O(Ca-1,Si-1)|O(Fe-1,Si-1)|O(Fe-1,Si-1)|O(Fe-1,Si-1)|O(Fe-1,Si-1)|O(Fe-1,Si-1)|O(Fe-1,Si-1)|Si(O-1,O-1,O-1,O-1)|Si(O-1,O-1,O-1,O-1)|Si(O-1,O-1,O-1,O-1)",
    desc: "ツァボライト母体（Ca3Al2(SiO4)3）のAlをすべてFeに同価置換した灰鉄柘榴石（アンドラダイト）だ。ダイヤモンドを凌ぐ強い分散光（ファイア）を放つ希少宝石デマントイドの骨格である。",
    model3D: {
      atoms: [
        { type: "Si", x: 2.85, y: 0.0, z: 0.0 },
        { type: "Si", x: -1.43, y: 2.47, z: 0.0 },
        { type: "Si", x: -1.43, y: -2.47, z: 0.0 },
        { type: "O", x: 1.58, y: 0.0, z: 1.15 },
        { type: "O", x: -0.79, y: 1.37, z: 1.15 },
        { type: "O", x: -0.79, y: -1.37, z: 1.15 },
        { type: "O", x: 1.58, y: 0.0, z: -1.15 },
        { type: "O", x: -0.79, y: 1.37, z: -1.15 },
        { type: "O", x: -0.79, y: -1.37, z: -1.15 },
        { type: "O", x: 3.22, y: -1.52, z: 0.0 },
        { type: "O", x: 3.22, y: 1.52, z: 0.0 },
        { type: "O", x: -0.29, y: 3.55, z: 0.0 },
        { type: "O", x: -2.93, y: 2.02, z: 0.0 },
        { type: "O", x: -2.93, y: -2.02, z: 0.0 },
        { type: "O", x: -0.29, y: -3.55, z: 0.0 },
        { type: "Fe", x: 0.0, y: 0.0, z: 2.28 },
        { type: "Fe", x: 0.0, y: 0.0, z: -2.28 },
        { type: "Ca", x: 1.95, y: 3.38, z: 0.0 },
        { type: "Ca", x: -3.90, y: 0.0, z: 0.0 },
        { type: "Ca", x: 1.95, y: -3.38, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 3, order: 1 },
        { from: 1, to: 4, order: 1 },
        { from: 2, to: 5, order: 1 },
        { from: 15, to: 3, order: 1 },
        { from: 15, to: 4, order: 1 },
        { from: 15, to: 5, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 1, to: 7, order: 1 },
        { from: 2, to: 8, order: 1 },
        { from: 16, to: 6, order: 1 },
        { from: 16, to: 7, order: 1 },
        { from: 16, to: 8, order: 1 },
        { from: 0, to: 9, order: 1 },
        { from: 0, to: 10, order: 1 },
        { from: 1, to: 11, order: 1 },
        { from: 1, to: 12, order: 1 },
        { from: 2, to: 13, order: 1 },
        { from: 2, to: 14, order: 1 },
        { from: 17, to: 10, order: 1 },
        { from: 17, to: 11, order: 1 },
        { from: 18, to: 12, order: 1 },
        { from: 18, to: 13, order: 1 },
        { from: 19, to: 14, order: 1 },
        { from: 19, to: 9, order: 1 }
      ]
    }
  },
  {
    id: "Mg3Fe2Si3O12",
    formula: "Mg3Fe2(SiO4)3",
    name: "コハラ石 / 苦土鉄柘榴石 (Khoharite)",
    geometry: "3回対称ランタン結晶ケージ (20原子 / D3h型)",
    signature: "Fe(O-1,O-1,O-1)|Fe(O-1,O-1,O-1)|Mg(O-1,O-1)|Mg(O-1,O-1)|Mg(O-1,O-1)|O(Fe-1,Si-1)|O(Fe-1,Si-1)|O(Fe-1,Si-1)|O(Fe-1,Si-1)|O(Fe-1,Si-1)|O(Fe-1,Si-1)|O(Mg-1,Si-1)|O(Mg-1,Si-1)|O(Mg-1,Si-1)|O(Mg-1,Si-1)|O(Mg-1,Si-1)|O(Mg-1,Si-1)|Si(O-1,O-1,O-1,O-1)|Si(O-1,O-1,O-1,O-1)|Si(O-1,O-1,O-1,O-1)",
    desc: "パイロープ・ガーネット（Mg3Al2(SiO4)3）のAlをFeに同価置換したガーネット族端成分だ。地球深部の高圧マントル鉱物や衝撃変成を受けた隕石中に見いだされる。",
    model3D: {
      atoms: [
        { type: "Si", x: 2.80, y: 0.0, z: 0.0 },
        { type: "Si", x: -1.40, y: 2.42, z: 0.0 },
        { type: "Si", x: -1.40, y: -2.42, z: 0.0 },
        { type: "O", x: 1.55, y: 0.0, z: 1.12 },
        { type: "O", x: -0.78, y: 1.34, z: 1.12 },
        { type: "O", x: -0.78, y: -1.34, z: 1.12 },
        { type: "O", x: 1.55, y: 0.0, z: -1.12 },
        { type: "O", x: -0.78, y: 1.34, z: -1.12 },
        { type: "O", x: -0.78, y: -1.34, z: -1.12 },
        { type: "O", x: 3.16, y: -1.48, z: 0.0 },
        { type: "O", x: 3.16, y: 1.48, z: 0.0 },
        { type: "O", x: -0.28, y: 3.48, z: 0.0 },
        { type: "O", x: -2.88, y: 1.98, z: 0.0 },
        { type: "O", x: -2.88, y: -1.98, z: 0.0 },
        { type: "O", x: -0.28, y: -3.48, z: 0.0 },
        { type: "Fe", x: 0.0, y: 0.0, z: 2.24 },
        { type: "Fe", x: 0.0, y: 0.0, z: -2.24 },
        { type: "Mg", x: 1.88, y: 3.26, z: 0.0 },
        { type: "Mg", x: -3.76, y: 0.0, z: 0.0 },
        { type: "Mg", x: 1.88, y: -3.26, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 3, order: 1 },
        { from: 1, to: 4, order: 1 },
        { from: 2, to: 5, order: 1 },
        { from: 15, to: 3, order: 1 },
        { from: 15, to: 4, order: 1 },
        { from: 15, to: 5, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 1, to: 7, order: 1 },
        { from: 2, to: 8, order: 1 },
        { from: 16, to: 6, order: 1 },
        { from: 16, to: 7, order: 1 },
        { from: 16, to: 8, order: 1 },
        { from: 0, to: 9, order: 1 },
        { from: 0, to: 10, order: 1 },
        { from: 1, to: 11, order: 1 },
        { from: 1, to: 12, order: 1 },
        { from: 2, to: 13, order: 1 },
        { from: 2, to: 14, order: 1 },
        { from: 17, to: 10, order: 1 },
        { from: 17, to: 11, order: 1 },
        { from: 18, to: 12, order: 1 },
        { from: 18, to: 13, order: 1 },
        { from: 19, to: 14, order: 1 },
        { from: 19, to: 9, order: 1 }
      ]
    }
  },
  {
    id: "CaAl2O4",
    formula: "CaAl2O4",
    name: "クロット石 / アルミン酸カルシウム (Krotite)",
    geometry: "縮合二環アルミネート骨格 (C2v対称)",
    signature: "Al(O-1,O-1,O-1)|Al(O-1,O-1,O-1)|Ca(O-1,O-1)|O(Al-1,Al-1)|O(Al-1,Al-1)|O(Al-1,Ca-1)|O(Al-1,Ca-1)",
    desc: "スピネル（MgAl2O4）のMgをCaに同価置換したアルミン酸カルシウムだ。耐火物やアルミナセメントの主要水硬性成分であるとともに、太陽系初期の炭素質隕石から発見された希少鉱物クロット石でもある。",
    model3D: {
      atoms: [
        { type: "Ca", x: 0.0, y: 2.05, z: 0.0 },
        { type: "Al", x: -1.32, y: -0.50, z: 0.0 },
        { type: "Al", x: 1.32, y: -0.50, z: 0.0 },
        { type: "O", x: -1.42, y: 1.25, z: 0.0 },
        { type: "O", x: 1.42, y: 1.25, z: 0.0 },
        { type: "O", x: 0.0, y: -1.12, z: 1.12 },
        { type: "O", x: 0.0, y: -1.12, z: -1.12 }
      ],
      bonds: [
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 2, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 2, to: 6, order: 1 }
      ]
    }
  },
  {
    id: "CaFe2O4",
    formula: "CaFe2O4",
    name: "ハーミサイト / カルシウムフェライト (Harmunite)",
    geometry: "縮合二環フェライト骨格 (C2v対称)",
    signature: "Ca(O-1,O-1)|Fe(O-1,O-1,O-1)|Fe(O-1,O-1,O-1)|O(Ca-1,Fe-1)|O(Ca-1,Fe-1)|O(Fe-1,Fe-1)|O(Fe-1,Fe-1)",
    desc: "マグネシオフェライト（MgFe2O4）のMgをCaに同価置換した複酸化物だ。製鉄プロセスの焼結鉱を支える重要結晶相であり、可視光で駆動する光電極材料としても研究されている。",
    model3D: {
      atoms: [
        { type: "Ca", x: 0.0, y: 2.05, z: 0.0 },
        { type: "Fe", x: -1.32, y: -0.50, z: 0.0 },
        { type: "Fe", x: 1.32, y: -0.50, z: 0.0 },
        { type: "O", x: -1.42, y: 1.25, z: 0.0 },
        { type: "O", x: 1.42, y: 1.25, z: 0.0 },
        { type: "O", x: 0.0, y: -1.12, z: 1.12 },
        { type: "O", x: 0.0, y: -1.12, z: -1.12 }
      ],
      bonds: [
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 2, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 2, to: 6, order: 1 }
      ]
    }
  },
  {
    id: "Cu2SiO4",
    formula: "Cu2SiO4",
    name: "オルトケイ酸銅(II) (Copper(II) Orthosilicate)",
    geometry: "オルトケイ酸塩骨格",
    signature: "Cu(O-1,O-1)|Cu(O-1,O-1)|O(Cu-1,Si-1)|O(Cu-1,Si-1)|O(Cu-1,Si-1)|O(Cu-1,Si-1)|Si(O-1,O-1,O-1,O-1)",
    desc: "ペリドット（Mg2SiO4）やウィレマイト（Zn2SiO4）の2価金属をCuに同価置換したケイ酸銅骨格だ。銅系シリケート触媒や古代青色顔料群の関連化学種として位置づけられる。",
    model3D: {
      atoms: [
        { type: "Si", x: 0.0, y: 0.25, z: 0.0 },
        { type: "O", x: 1.25, y: 0.95, z: 0.85 },
        { type: "O", x: -1.25, y: 0.95, z: 0.85 },
        { type: "O", x: 0.0, y: -0.95, z: 1.15 },
        { type: "O", x: 0.0, y: 0.35, z: -1.45 },
        { type: "Cu", x: 2.38, y: -0.25, z: 0.25 },
        { type: "Cu", x: -2.38, y: -0.25, z: 0.25 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 5, to: 1, order: 1 },
        { from: 5, to: 3, order: 1 },
        { from: 6, to: 2, order: 1 },
        { from: 6, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "CuTiO3",
    formula: "CuTiO3",
    name: "チタン酸銅(II) (Copper(II) Titanate)",
    geometry: "環状チタン酸塩骨格 (C2v対称)",
    signature: "Cu(O-1,O-1)|O(Cu-1,Ti-1)|O(Cu-1,Ti-1)|O(Ti-2)|Ti(O-1,O-1,O-2)",
    desc: "ペロブスカイト（CaTiO3）やゲイキ石（MgTiO3）の2価金属をCuに同価置換した複合酸化物だ。誘電体セラミックスやNOx分解・光触媒材料として研究されている。",
    model3D: {
      atoms: [
        { type: "Cu", x: -1.85, y: 0.0, z: 0.0 },
        { type: "O", x: -0.65, y: 1.15, z: 0.0 },
        { type: "O", x: -0.65, y: -1.15, z: 0.0 },
        { type: "Ti", x: 0.65, y: 0.0, z: 0.0 },
        { type: "O", x: 2.15, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 3, to: 1, order: 1 },
        { from: 3, to: 2, order: 1 },
        { from: 3, to: 4, order: 2 }
      ]
    }
  },
  {
    id: "B2O3",
    formula: "B2O3",
    name: "三酸化二ホウ素 / 無水ホウ酸 (Boron Trioxide)",
    geometry: "V字型架橋酸化物構造 (C2v対称)",
    signature: "B(O-1,O-2)|B(O-1,O-2)|O(B-1,B-1)|O(B-2)|O(B-2)",
    desc: "三硫化二ホウ素（B2S3）の硫黄を酸素に、また酸化アルミニウム（Al2O3）のAlをBに同価置換したホウ素酸化物だ。耐熱ガラス（パイレックス等のホウケイ酸ガラス）に不可欠な主成分である。",
    model3D: {
      atoms: [
        { type: "O", x: -2.25, y: 0.65, z: 0.0 },
        { type: "B", x: -1.02, y: -0.12, z: 0.0 },
        { type: "O", x: 0.0, y: 0.72, z: 0.0 },
        { type: "B", x: 1.02, y: -0.12, z: 0.0 },
        { type: "O", x: 2.25, y: 0.65, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 1 },
        { from: 3, to: 4, order: 2 }
      ]
    }
  },
  {
    id: "FeOOH",
    formula: "FeO(OH)",
    name: "ゲーサイト / 針鉄鉱 (Goethite)",
    geometry: "屈曲オキシ水酸化物骨格",
    signature: "Fe(O-1,O-2)|H(O-1)|O(Fe-1,H-1)|O(Fe-2)",
    desc: "ズルタナイト（AlO(OH)）のAlをFeに同価置換した代表的な天然鉄鉱物（針鉄鉱）だ。旧石器時代のラスコー洞窟壁画から現代に至るまで、黄土（イエローオーカー）顔料の主成分として人類に親しまれてきた。",
    model3D: {
      atoms: [
        { type: "O", x: -1.68, y: 0.42, z: 0.0 },
        { type: "Fe", x: -0.05, y: -0.18, z: 0.0 },
        { type: "O", x: 1.48, y: 0.55, z: 0.0 },
        { type: "H", x: 2.28, y: -0.02, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 1 }
      ]
    }
  },
{
    id: "Si2H6",
    formula: "Si2H6",
    name: "ジシラン (Disilane)",
    geometry: "ねじれ形四面体連結構造 (D3d対称)",
    signature: "H(Si-1)|H(Si-1)|H(Si-1)|H(Si-1)|H(Si-1)|H(Si-1)|Si(H-1,H-1,H-1,Si-1)|Si(H-1,H-1,H-1,Si-1)",
    desc: "エタン（C2H6）の炭素2個をすべてケイ素に同価置換した水素化ケイ素だ。モノシランよりも低温で熱分解するため、最先端半導体や太陽電池のシリコン薄膜形成ガスとして重宝される。",
    model3D: {
      atoms: [
        { type: "Si", x: -1.16, y: 0.0, z: 0.0 },
        { type: "Si", x: 1.16, y: 0.0, z: 0.0 },
        { type: "H", x: -1.68, y: 1.38, z: 0.0 },
        { type: "H", x: -1.68, y: -0.69, z: 1.20 },
        { type: "H", x: -1.68, y: -0.69, z: -1.20 },
        { type: "H", x: 1.68, y: -1.38, z: 0.0 },
        { type: "H", x: 1.68, y: 0.69, z: -1.20 },
        { type: "H", x: 1.68, y: 0.69, z: 1.20 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 1, to: 7, order: 1 }
      ]
    }
  },
  {
    id: "SiH3OH",
    formula: "SiH3OH",
    name: "シラノール (Silanol)",
    geometry: "四面体-折れ線連結構造 (Cs対称)",
    signature: "H(O-1)|H(Si-1)|H(Si-1)|H(Si-1)|O(H-1,Si-1)|Si(H-1,H-1,H-1,O-1)",
    desc: "メタノール（CH3OH）の炭素をケイ素に同価置換した最小のシラノール分子だ。単体では脱水縮合してシロキサン結合（Si-O-Si）を作りやすく、シリコーン樹脂やガラス表面化学の基本単位となる。",
    model3D: {
      atoms: [
        { type: "Si", x: -0.58, y: 0.0, z: 0.0 },
        { type: "O", x: 1.06, y: 0.12, z: 0.0 },
        { type: "H", x: 1.54, y: -0.72, z: 0.0 },
        { type: "H", x: -1.12, y: 1.36, z: 0.0 },
        { type: "H", x: -1.08, y: -0.72, z: 1.19 },
        { type: "H", x: -1.08, y: -0.72, z: -1.19 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 }
      ]
    }
  },
  {
    id: "Si2Cl6",
    formula: "Si2Cl6",
    name: "ヘキサクロロジシラン (Hexachlorodisilane)",
    geometry: "ねじれ形四面体二量体構造 (D3d対称)",
    signature: "Cl(Si-1)|Cl(Si-1)|Cl(Si-1)|Cl(Si-1)|Cl(Si-1)|Cl(Si-1)|Si(Cl-1,Cl-1,Cl-1,Si-1)|Si(Cl-1,Cl-1,Cl-1,Si-1)",
    desc: "ジシランの水素6個をすべて塩素に同価置換した無色液体だ。分子内に直接のSi-Si結合を持つため、半導体製造における高品質シリコン酸化膜・窒化膜の低温ALD/CVD原料として多用される。",
    model3D: {
      atoms: [
        { type: "Si", x: -1.18, y: 0.0, z: 0.0 },
        { type: "Si", x: 1.18, y: 0.0, z: 0.0 },
        { type: "Cl", x: -1.88, y: 1.90, z: 0.0 },
        { type: "Cl", x: -1.88, y: -0.95, z: 1.65 },
        { type: "Cl", x: -1.88, y: -0.95, z: -1.65 },
        { type: "Cl", x: 1.88, y: -1.90, z: 0.0 },
        { type: "Cl", x: 1.88, y: 0.95, z: -1.65 },
        { type: "Cl", x: 1.88, y: 0.95, z: 1.65 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 1, to: 7, order: 1 }
      ]
    }
  },
  {
    id: "SiH3F",
    formula: "SiH3F",
    name: "モノフルオロシラン (Fluorosilane)",
    geometry: "歪んだ四面体構造 (C3v対称)",
    signature: "F(Si-1)|H(Si-1)|H(Si-1)|H(Si-1)|Si(F-1,H-1,H-1,H-1)",
    desc: "フルオロメタン（CH3F）の炭素をケイ素に、またモノクロロシランの塩素をフッ素に同価置換したガス状化合物だ。極めて強いSi-F結合を持ち、フッ素ドープ酸化シリコン膜の成膜研究などで扱われる。",
    model3D: {
      atoms: [
        { type: "Si", x: 0.0, y: 0.0, z: -0.25 },
        { type: "F", x: 0.0, y: 0.0, z: 1.35 },
        { type: "H", x: 0.0, y: 1.38, z: -0.75 },
        { type: "H", x: 1.20, y: -0.69, z: -0.75 },
        { type: "H", x: -1.20, y: -0.69, z: -0.75 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "SiH2F2",
    formula: "SiH2F2",
    name: "ジフルオロシラン (Difluorosilane)",
    geometry: "歪んだ四面体構造 (C2v対称)",
    signature: "F(Si-1)|F(Si-1)|H(Si-1)|H(Si-1)|Si(F-1,F-1,H-1,H-1)",
    desc: "ジフルオロメタン（CH2F2）の炭素をケイ素に、ジクロロシランの塩素をフッ素に同価置換したハロシランだ。半導体絶縁膜や微細加工プロセスにおけるケイ素・フッ素供給源となる。",
    model3D: {
      atoms: [
        { type: "Si", x: 0.0, y: 0.0, z: 0.0 },
        { type: "F", x: 0.0, y: 1.30, z: 0.92 },
        { type: "F", x: 0.0, y: -1.30, z: 0.92 },
        { type: "H", x: 1.22, y: 0.0, z: -0.85 },
        { type: "H", x: -1.22, y: 0.0, z: -0.85 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "SiHF3",
    formula: "SiHF3",
    name: "トリフルオロシラン (Trifluorosilane)",
    geometry: "歪んだ四面体構造 (C3v対称)",
    signature: "F(Si-1)|F(Si-1)|F(Si-1)|H(Si-1)|Si(F-1,F-1,F-1,H-1)",
    desc: "フルオロホルム（CHF3）の炭素をケイ素に、トリクロロシランの塩素をフッ素に同価置換した分子だ。SiH4からSiF4へ至るフルオロシラン系列の最後を埋めるピースである。",
    model3D: {
      atoms: [
        { type: "Si", x: 0.0, y: 0.0, z: 0.20 },
        { type: "H", x: 0.0, y: 0.0, z: 1.66 },
        { type: "F", x: 0.0, y: 1.48, z: -0.35 },
        { type: "F", x: 1.28, y: -0.74, z: -0.35 },
        { type: "F", x: -1.28, y: -0.74, z: -0.35 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "CH3SiH3",
    formula: "CH6Si",
    name: "メチルシラン (Methylsilane)",
    geometry: "ねじれ形C-Si連結構造 (C3v対称)",
    signature: "C(H-1,H-1,H-1,Si-1)|H(C-1)|H(C-1)|H(C-1)|H(Si-1)|H(Si-1)|H(Si-1)|Si(C-1,H-1,H-1,H-1)",
    desc: "エタン（C2H6）の片方の炭素だけをケイ素に同価置換した最も単純な有機ケイ素化合物だ。パワー半導体として重要な炭化ケイ素（SiC）エピタキシャル薄膜の安全な単一原料ガスとして使われる。",
    model3D: {
      atoms: [
        { type: "C", x: -0.98, y: 0.0, z: 0.0 },
        { type: "Si", x: 0.89, y: 0.0, z: 0.0 },
        { type: "H", x: -1.36, y: 1.02, z: 0.0 },
        { type: "H", x: -1.36, y: -0.51, z: 0.89 },
        { type: "H", x: -1.36, y: -0.51, z: -0.89 },
        { type: "H", x: 1.40, y: -1.38, z: 0.0 },
        { type: "H", x: 1.40, y: 0.69, z: -1.20 },
        { type: "H", x: 1.40, y: 0.69, z: 1.20 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 1, to: 7, order: 1 }
      ]
    }
  },
  {
    id: "Si2H6O",
    formula: "H6OSi2",
    name: "ジシロキサン (Disiloxane)",
    geometry: "広角折れ線シロキサン骨格",
    signature: "H(Si-1)|H(Si-1)|H(Si-1)|H(Si-1)|H(Si-1)|H(Si-1)|O(Si-1,Si-1)|Si(H-1,H-1,H-1,O-1)|Si(H-1,H-1,H-1,O-1)",
    desc: "ジメチルエーテル（CH3OCH3）の2つの炭素をケイ素に同価置換した、シロキサン（Si-O-Si）結合を持つ最小の分子だ。ケイ素と酸素の軌道相互作用により、Si-O-Si結合角が約144度と大きく開く特徴がある。",
    model3D: {
      atoms: [
        { type: "O", x: 0.0, y: 0.38, z: 0.0 },
        { type: "Si", x: -1.55, y: -0.12, z: 0.0 },
        { type: "Si", x: 1.55, y: -0.12, z: 0.0 },
        { type: "H", x: -2.42, y: 1.06, z: 0.0 },
        { type: "H", x: -1.85, y: -0.92, z: 1.19 },
        { type: "H", x: -1.85, y: -0.92, z: -1.19 },
        { type: "H", x: 2.42, y: 1.06, z: 0.0 },
        { type: "H", x: 1.85, y: -0.92, z: 1.19 },
        { type: "H", x: 1.85, y: -0.92, z: -1.19 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 1, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 2, to: 6, order: 1 },
        { from: 2, to: 7, order: 1 },
        { from: 2, to: 8, order: 1 }
      ]
    }
  },
  {
    id: "C3H10OSi",
    formula: "C3H10OSi",
    name: "トリメチルシラノール (Trimethylsilanol)",
    geometry: "四面体有機シラノール構造",
    signature: "C(H-1,H-1,H-1,Si-1)|C(H-1,H-1,H-1,Si-1)|C(H-1,H-1,H-1,Si-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(O-1)|O(H-1,Si-1)|Si(C-1,C-1,C-1,O-1)",
    desc: "tert-ブタノール（(CH3)3COH）の中心炭素をケイ素に同価置換した有機ケイ素化合物だ。シリケート表面の疎水化処理剤として知られるほか、国際宇宙ステーションの空気浄化管理でも注目される揮発性シラノールである。",
    model3D: {
      atoms: [
        { type: "Si", x: 0.0, y: 0.0, z: -0.10 },
        { type: "O", x: 0.0, y: 0.0, z: 1.56 },
        { type: "H", x: 0.85, y: 0.0, z: 2.02 },
        { type: "C", x: 0.0, y: 1.76, z: -0.72 },
        { type: "C", x: 1.52, y: -0.88, z: -0.72 },
        { type: "C", x: -1.52, y: -0.88, z: -0.72 },
        { type: "H", x: 0.0, y: 1.80, z: -1.81 },
        { type: "H", x: 0.89, y: 2.28, z: -0.35 },
        { type: "H", x: -0.89, y: 2.28, z: -0.35 },
        { type: "H", x: 1.56, y: -0.90, z: -1.81 },
        { type: "H", x: 1.53, y: -1.91, z: -0.35 },
        { type: "H", x: 2.42, y: -0.37, z: -0.35 },
        { type: "H", x: -1.56, y: -0.90, z: -1.81 },
        { type: "H", x: -2.42, y: -0.37, z: -0.35 },
        { type: "H", x: -1.53, y: -1.91, z: -0.35 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 },
        { from: 3, to: 6, order: 1 },
        { from: 3, to: 7, order: 1 },
        { from: 3, to: 8, order: 1 },
        { from: 4, to: 9, order: 1 },
        { from: 4, to: 10, order: 1 },
        { from: 4, to: 11, order: 1 },
        { from: 5, to: 12, order: 1 },
        { from: 5, to: 13, order: 1 },
        { from: 5, to: 14, order: 1 }
      ]
    }
  },
{
    id: "B(OH)3",
    formula: "B(OH)3",
    name: "ホウ酸 / オルトホウ酸 (Boric Acid)",
    geometry: "平面三角形プロペラ構造 (C3h対称)",
    signature: "B(O-1,O-1,O-1)|H(O-1)|H(O-1)|H(O-1)|O(B-1,H-1)|O(B-1,H-1)|O(B-1,H-1)",
    desc: "水酸化アルミニウム（Al(OH)3）の中心原子をホウ素に同価置換した弱酸だ。防腐剤・眼科用洗浄液・スライム作りの架橋剤から原子炉の中性子吸収材まで幅広く利用される。",
    model3D: {
      atoms: [
        { type: "B", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: 0.0, y: 1.37, z: 0.0 },
        { type: "O", x: 1.19, y: -0.69, z: 0.0 },
        { type: "O", x: -1.19, y: -0.69, z: 0.0 },
        { type: "H", x: 0.82, y: 1.88, z: 0.0 },
        { type: "H", x: 1.22, y: -1.65, z: 0.0 },
        { type: "H", x: -2.04, y: -0.23, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 1, to: 4, order: 1 },
        { from: 2, to: 5, order: 1 },
        { from: 3, to: 6, order: 1 }
      ]
    }
  },
  {
    id: "BN",
    formula: "BN",
    name: "窒化ホウ素 (Boron Nitride)",
    geometry: "直線構造 (二原子基本単位)",
    signature: "B(N-3)|N(B-3)",
    desc: "窒化アルミニウム（AlN）のAlをBに同価置換したファインセラミックスの基本単位だ。炭素のC2と同電子構造を持ち、黒鉛型の六方晶（ホワイトグラファイト）やダイヤモンドに次ぐ硬さの立方晶（c-BN）を形成する。",
    model3D: {
      atoms: [
        { type: "B", x: -0.66, y: 0.0, z: 0.0 },
        { type: "N", x: 0.66, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 3 }
      ]
    }
  },
  {
    id: "BP",
    formula: "BP",
    name: "リン化ホウ素 (Boron Phosphide)",
    geometry: "直線構造 (二原子基本単位)",
    signature: "B(P-3)|P(B-3)",
    desc: "リン化アルミニウム（AlP）のAlをBに、窒化ホウ素（BN）のNをPに同価置換したIII-V族化合物半導体だ。極めて高い硬度と熱伝導率、化学的安定性を兼ね備えた耐環境材料として知られる。",
    model3D: {
      atoms: [
        { type: "B", x: -0.85, y: 0.0, z: 0.0 },
        { type: "P", x: 0.85, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 3 }
      ]
    }
  },
  {
    id: "B(CH3)3",
    formula: "B(CH3)3",
    name: "トリメチルボラン (Trimethylborane)",
    geometry: "平面三角形中心骨格 (C3h型)",
    signature: "B(C-1,C-1,C-1)|C(B-1,H-1,H-1,H-1)|C(B-1,H-1,H-1,H-1)|C(B-1,H-1,H-1,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "トリメチルアルミニウム（Al(CH3)3）のAlをBに、トリメチルホスフィンのPをBに同価置換した有機ホウ素化合物だ。空気中で緑色の炎を上げて自然発火する気体であり、半導体成膜原料などにも使われる。",
    model3D: {
      atoms: [
        { type: "B", x: 0.0, y: 0.0, z: 0.0 },
        { type: "C", x: 0.0, y: 1.56, z: 0.0 },
        { type: "C", x: 1.35, y: -0.78, z: 0.0 },
        { type: "C", x: -1.35, y: -0.78, z: 0.0 },
        { type: "H", x: 0.0, y: 2.18, z: 0.90 },
        { type: "H", x: 0.89, y: 1.88, z: -0.54 },
        { type: "H", x: -0.89, y: 1.88, z: -0.54 },
        { type: "H", x: 1.89, y: -1.09, z: 0.90 },
        { type: "H", x: 1.18, y: -1.71, z: -0.54 },
        { type: "H", x: 2.07, y: -0.17, z: -0.54 },
        { type: "H", x: -1.89, y: -1.09, z: 0.90 },
        { type: "H", x: -2.07, y: -0.17, z: -0.54 },
        { type: "H", x: -1.18, y: -1.71, z: -0.54 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 1, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 2, to: 7, order: 1 },
        { from: 2, to: 8, order: 1 },
        { from: 2, to: 9, order: 1 },
        { from: 3, to: 10, order: 1 },
        { from: 3, to: 11, order: 1 },
        { from: 3, to: 12, order: 1 }
      ]
    }
  },
  {
    id: "B(OCH3)3",
    formula: "B(OCH3)3",
    name: "ホウ酸トリメチル (Trimethyl Borate)",
    geometry: "平面プロペラ型ボレート骨格",
    signature: "B(O-1,O-1,O-1)|C(H-1,H-1,H-1,O-1)|C(H-1,H-1,H-1,O-1)|C(H-1,H-1,H-1,O-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|O(B-1,C-1)|O(B-1,C-1)|O(B-1,C-1)",
    desc: "アルミニウムメトキシド（Al(OCH3)3）のAlをBに同価置換したホウ酸エステルだ。燃焼させると鮮やかな緑色の炎色反応を示すことで有名であり、有機ホウ素試薬（ボロン酸）合成の重要原料でもある。",
    model3D: {
      atoms: [
        { type: "B", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: 0.0, y: 1.37, z: 0.0 },
        { type: "O", x: 1.19, y: -0.69, z: 0.0 },
        { type: "O", x: -1.19, y: -0.69, z: 0.0 },
        { type: "C", x: 1.18, y: 2.16, z: 0.0 },
        { type: "C", x: 1.28, y: -2.10, z: 0.0 },
        { type: "C", x: -2.46, y: -0.06, z: 0.0 },
        { type: "H", x: 0.92, y: 3.22, z: 0.0 },
        { type: "H", x: 1.78, y: 1.94, z: 0.89 },
        { type: "H", x: 1.78, y: 1.94, z: -0.89 },
        { type: "H", x: 2.33, y: -2.41, z: 0.0 },
        { type: "H", x: 0.79, y: -2.51, z: 0.89 },
        { type: "H", x: 0.79, y: -2.51, z: -0.89 },
        { type: "H", x: -3.25, y: -0.81, z: 0.0 },
        { type: "H", x: -2.57, y: 0.57, z: 0.89 },
        { type: "H", x: -2.57, y: 0.57, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 1, to: 4, order: 1 },
        { from: 2, to: 5, order: 1 },
        { from: 3, to: 6, order: 1 },
        { from: 4, to: 7, order: 1 },
        { from: 4, to: 8, order: 1 },
        { from: 4, to: 9, order: 1 },
        { from: 5, to: 10, order: 1 },
        { from: 5, to: 11, order: 1 },
        { from: 5, to: 12, order: 1 },
        { from: 6, to: 13, order: 1 },
        { from: 6, to: 14, order: 1 },
        { from: 6, to: 15, order: 1 }
      ]
    }
  },
  {
    id: "CH3PH2",
    formula: "CH5P",
    name: "メチルホスフィン (Methylphosphine)",
    geometry: "四面体-三角錐連結構造 (Cs対称)",
    signature: "C(H-1,H-1,H-1,P-1)|H(C-1)|H(C-1)|H(C-1)|H(P-1)|H(P-1)|P(C-1,H-1,H-1)",
    desc: "メチルアミン（CH3NH2）の窒素をリンに同価置換した最も単純な第一級有機ホスフィンだ。遷移金属錯体の配位子化学における基本モデル分子として重要である。",
    model3D: {
      atoms: [
        { type: "C", x: -0.95, y: 0.05, z: 0.0 },
        { type: "P", x: 0.90, y: -0.08, z: 0.0 },
        { type: "H", x: -1.32, y: 1.08, z: 0.0 },
        { type: "H", x: -1.36, y: -0.46, z: 0.89 },
        { type: "H", x: -1.36, y: -0.46, z: -0.89 },
        { type: "H", x: 1.28, y: 0.72, z: 1.10 },
        { type: "H", x: 1.28, y: 0.72, z: -1.10 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 }
      ]
    }
  },
  {
    id: "P2H4",
    formula: "P2H4",
    name: "ジホスファン (Diphosphane)",
    geometry: "ねじれ三角錐二量体構造 (C2対称)",
    signature: "H(P-1)|H(P-1)|H(P-1)|H(P-1)|P(H-1,H-1,P-1)|P(H-1,H-1,P-1)",
    desc: "ヒドラジン（N2H4）の窒素2個をすべてリンに同価置換した水素化リンだ。純粋なホスフィン（PH3）自体は室温で自然発火しないが、不純物としてこのP2H4が混ざると空気中で自然発火を引き起こす原因物質として知られる。",
    model3D: {
      atoms: [
        { type: "P", x: -1.11, y: 0.0, z: 0.0 },
        { type: "P", x: 1.11, y: 0.0, z: 0.0 },
        { type: "H", x: -1.52, y: 1.18, z: 0.68 },
        { type: "H", x: -1.52, y: -0.35, z: 1.32 },
        { type: "H", x: 1.52, y: -1.18, z: 0.68 },
        { type: "H", x: 1.52, y: 0.35, z: -1.32 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 1, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 }
      ]
    }
  },
  {
    id: "NCl3",
    formula: "NCl3",
    name: "三塩化窒素 (Nitrogen Trichloride)",
    geometry: "三角錐形構造 (C3v対称)",
    signature: "Cl(N-1)|Cl(N-1)|Cl(N-1)|N(Cl-1,Cl-1,Cl-1)",
    desc: "三フッ化窒素（NF3）のFをClに、また三塩化リン（PCl3）のPをNに同価置換した黄色の油状液体だ。プールの水中で塩素消毒剤とアンモニア化合物が反応した際に生じる刺激臭（結合塩素）の成分としても知られる。",
    model3D: {
      atoms: [
        { type: "N", x: 0.0, y: 0.0, z: 0.42 },
        { type: "Cl", x: 0.0, y: 1.66, z: -0.22 },
        { type: "Cl", x: 1.44, y: -0.83, z: -0.22 },
        { type: "Cl", x: -1.44, y: -0.83, z: -0.22 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 }
      ]
    }
  },
  {
    id: "P2Cl4",
    formula: "P2Cl4",
    name: "四塩化二リン (Diphosphorus Tetrachloride)",
    geometry: "トランス三角錐二量体構造 (C2h対称)",
    signature: "Cl(P-1)|Cl(P-1)|Cl(P-1)|Cl(P-1)|P(Cl-1,Cl-1,P-1)|P(Cl-1,Cl-1,P-1)",
    desc: "ジホスファン（P2H4）の水素4個をすべて塩素に同価置換した無色液体だ。中心に直接のP-P単結合を持ち、低原子価リン化学における重要な合成中間体である。",
    model3D: {
      atoms: [
        { type: "P", x: -1.12, y: 0.0, z: 0.0 },
        { type: "P", x: 1.12, y: 0.0, z: 0.0 },
        { type: "Cl", x: -1.85, y: 1.52, z: 1.18 },
        { type: "Cl", x: -1.85, y: -1.52, z: 1.18 },
        { type: "Cl", x: 1.85, y: -1.52, z: -1.18 },
        { type: "Cl", x: 1.85, y: 1.52, z: -1.18 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 1, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 }
      ]
    }
  },
{
    id: "C2H3F",
    formula: "C2H3F",
   name: "フッ化ビニル (Vinyl Fluoride)",
    geometry: "平面ビニル骨格 (Cs対称)",
    signature: "C(C-2,F-1,H-1)|C(C-2,H-1,H-1)|F(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "塩化ビニル（C2H3Cl）の塩素をフッ素に同価置換したモノマーだ。重合して得られるポリフッ化ビニル（PVF）は耐候性・耐薬品性に優れ、太陽光パネルのバックシートや建築外装フィルムに使われる。",
    model3D: {
      atoms: [
        { type: "C", x: -0.66, y: 0.0, z: 0.0 },
        { type: "C", x: 0.66, y: 0.0, z: 0.0 },
        { type: "F", x: 1.32, y: 1.18, z: 0.0 },
        { type: "H", x: 1.24, y: -0.92, z: 0.0 },
        { type: "H", x: -1.22, y: 0.93, z: 0.0 },
        { type: "H", x: -1.22, y: -0.93, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 }
      ]
    }
  },
  {
    id: "C2H3Br",
    formula: "C2H3Br",
  name: "臭化ビニル / ブロモエチレン (Vinyl Bromide)",
    geometry: "平面ビニル骨格 (Cs対称)",
    signature: "Br(C-1)|C(Br-1,C-2,H-1)|C(C-2,H-1,H-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "塩化ビニルやフッ化ビニルのハロゲンを臭素に同価置換した化合物だ。難燃性ポリマーの共重合モノマーや有機合成におけるビニル基導入ビルディングブロックとして利用される。",
    model3D: {
      atoms: [
        { type: "C", x: -0.66, y: 0.0, z: 0.0 },
        { type: "C", x: 0.66, y: 0.0, z: 0.0 },
        { type: "Br", x: 1.45, y: 1.48, z: 0.0 },
        { type: "H", x: 1.26, y: -0.92, z: 0.0 },
        { type: "H", x: -1.22, y: 0.93, z: 0.0 },
        { type: "H", x: -1.22, y: -0.93, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 }
      ]
    }
  },
  {
    id: "LiCN",
    formula: "LiCN",
    name: "シアン化リチウム (Lithium Cyanide)",
    geometry: "直線構造 (C∞v対称)",
    signature: "C(Li-1,N-3)|Li(C-1)|N(C-3)",
    desc: "シアン化ナトリウム（NaCN）やシアン化カリウム（KCN）の1価金属をリチウムに同価置換したシアン化物だ。非水溶媒中でのシアノ化反応や有機合成試薬として用いられる。",
    model3D: {
      atoms: [
        { type: "Li", x: -1.68, y: 0.0, z: 0.0 },
        { type: "C", x: 0.25, y: 0.0, z: 0.0 },
        { type: "N", x: 1.41, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 3 }
      ]
    }
  },
  {
    id: "LiHCO3",
    formula: "LiHCO3",
    name: "炭酸水素リチウム (Lithium Bicarbonate)",
    geometry: "平面炭酸水素骨格",
    signature: "C(O-1,O-1,O-2)|H(O-1)|Li(O-1)|O(C-1,H-1)|O(C-1,Li-1)|O(C-2)",
    desc: "炭酸水素ナトリウム（重曹、NaHCO3）のNaをLiに同価置換した炭酸水素塩だ。水溶液中で存在し、リチウム化合物の精製や炭酸塩合成の文脈で扱われる。",
    model3D: {
      atoms: [
        { type: "C", x: 0.0, y: 0.15, z: 0.0 },
        { type: "O", x: 0.0, y: 1.38, z: 0.0 },
        { type: "O", x: -1.18, y: -0.55, z: 0.0 },
        { type: "O", x: 1.18, y: -0.55, z: 0.0 },
        { type: "Li", x: -2.48, y: 0.05, z: 0.0 },
        { type: "H", x: 1.96, y: -0.02, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 3, to: 5, order: 1 }
      ]
    }
  },
  {
    id: "LiSCN",
    formula: "LiSCN",
    name: "チオシアン酸リチウム (Lithium Thiocyanate)",
    geometry: "屈曲チオシアナト塩構造",
    signature: "C(N-3,S-1)|Li(S-1)|N(C-3)|S(C-1,Li-1)",
    desc: "チオシアン酸ナトリウムやカリウムの1価金属をLiに同価置換した塩だ。高いイオン伝導性や溶解性を示すため、リチウムイオン電池の電解液添加剤や色素増感太陽電池の電解質成分として利用される。",
    model3D: {
      atoms: [
        { type: "Li", x: -2.18, y: -0.58, z: 0.0 },
        { type: "S", x: -0.88, y: 0.50, z: 0.0 },
        { type: "C", x: 0.75, y: 0.15, z: 0.0 },
        { type: "N", x: 1.92, y: -0.12, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 3 }
      ]
    }
  },
  {
    id: "COCl2",
    formula: "COCl2",
    name: "ホスゲン / 塩化カルボニル (Phosgene)",
    geometry: "平面三角形カルボニル構造 (C2v対称)",
    signature: "C(Cl-1,Cl-1,O-2)|Cl(C-1)|Cl(C-1)|O(C-2)",
    desc: "フッ化カルボニル（COF2）のフッ素を塩素に同価置換した重要な工業化学原料だ。ポリカーボネート樹脂やポリウレタン原料のイソシアネートを製造する際の基幹中間体である。",
    model3D: {
      atoms: [
        { type: "C", x: 0.0, y: 0.12, z: 0.0 },
        { type: "O", x: 0.0, y: 1.32, z: 0.0 },
        { type: "Cl", x: -1.42, y: -0.68, z: 0.0 },
        { type: "Cl", x: 1.42, y: -0.68, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 }
      ]
    }
  },
  {
    id: "CSCl2",
    formula: "CSCl2",
    name: "チオホスゲン (Thiophosgene)",
    geometry: "平面三角形チオカルボニル構造 (C2v対称)",
    signature: "C(Cl-1,Cl-1,S-2)|Cl(C-1)|Cl(C-1)|S(C-2)",
    desc: "ホスゲン（COCl2）の酸素を硫黄に同価置換した赤色の液体だ。有機合成でチオカルボニル基やイソチオシアナト基を導入する際の反応性の高い試薬として使われる。",
    model3D: {
      atoms: [
        { type: "C", x: 0.0, y: 0.12, z: 0.0 },
        { type: "S", x: 0.0, y: 1.72, z: 0.0 },
        { type: "Cl", x: -1.42, y: -0.68, z: 0.0 },
        { type: "Cl", x: 1.42, y: -0.68, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 }
      ]
    }
  },
  {
    id: "NaOCN",
    formula: "NaOCN",
    name: "シアン酸ナトリウム (Sodium Cyanate)",
    geometry: "屈曲シアナト塩構造",
    signature: "C(N-3,O-1)|N(C-3)|Na(O-1)|O(C-1,Na-1)",
    desc: "シアン酸銀（AgOCN）のAgをNaに同価置換した白色結晶だ。有機合成におけるイソシアネート類や尿素誘導体の合成原料、あるいは金属熱処理塩の成分として利用される。",
    model3D: {
      atoms: [
        { type: "Na", x: -2.15, y: -0.52, z: 0.0 },
        { type: "O", x: -0.82, y: 0.45, z: 0.0 },
        { type: "C", x: 0.52, y: 0.12, z: 0.0 },
        { type: "N", x: 1.68, y: -0.14, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 3 }
      ]
    }
  },
  {
    id: "KOCN",
    formula: "KOCN",
    name: "シアン酸カリウム (Potassium Cyanate)",
    geometry: "屈曲シアナト塩構造",
    signature: "C(N-3,O-1)|K(O-1)|N(C-3)|O(C-1,K-1)",
    desc: "シアン酸ナトリウムやシアン酸銀の1価金属をKに同価置換した化合物だ。1828年にフリードリヒ・ウェーラーがこれを用いて無機物から尿素を合成し、近代有機化学の幕を開いた歴史的物質でもある。",
    model3D: {
      atoms: [
        { type: "K", x: -2.35, y: -0.52, z: 0.0 },
        { type: "O", x: -0.85, y: 0.45, z: 0.0 },
        { type: "C", x: 0.52, y: 0.12, z: 0.0 },
        { type: "N", x: 1.68, y: -0.14, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 3 }
      ]
    }
  },
{
    id: "C12H9N_CARBAZOLE",
    formula: "C12H9N",
    name: "カルバゾール (Carbazole)",
    geometry: "平面三環式含窒素芳香族骨格 (C2v対称)",
    signature: "C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,N-1)|C(C-1,C-2,N-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(N-1)|N(C-1,C-1,H-1)",
    desc: "2つのベンゼン環が中央のピロール環を挟んで縮合した三環式複素環化合物だ。高い正孔輸送性と発光効率を持ち、有機ELディスプレイ（OLED）のホスト材料や機能性色素の基幹骨格として活躍する。",
    model3D: {
      atoms: [
        { type: "C", x: -1.96, y: -1.22, z: 0.0 },
        { type: "C", x: -3.18, y: -0.54, z: 0.0 },
        { type: "C", x: -3.22, y: 0.86, z: 0.0 },
        { type: "C", x: -2.04, y: 1.58, z: 0.0 },
        { type: "C", x: -0.82, y: 0.88, z: 0.0 },
        { type: "C", x: -0.74, y: -0.52, z: 0.0 },
        { type: "C", x: 0.74, y: -0.52, z: 0.0 },
        { type: "C", x: 1.96, y: -1.22, z: 0.0 },
        { type: "C", x: 3.18, y: -0.54, z: 0.0 },
        { type: "C", x: 3.22, y: 0.86, z: 0.0 },
        { type: "C", x: 2.04, y: 1.58, z: 0.0 },
        { type: "C", x: 0.82, y: 0.88, z: 0.0 },
        { type: "N", x: 0.0, y: 1.72, z: 0.0 },
        { type: "H", x: -1.94, y: -2.30, z: 0.0 },
        { type: "H", x: -4.11, y: -1.09, z: 0.0 },
        { type: "H", x: -4.18, y: 1.37, z: 0.0 },
        { type: "H", x: -2.06, y: 2.66, z: 0.0 },
        { type: "H", x: 1.94, y: -2.30, z: 0.0 },
        { type: "H", x: 4.11, y: -1.09, z: 0.0 },
        { type: "H", x: 4.18, y: 1.37, z: 0.0 },
        { type: "H", x: 2.06, y: 2.66, z: 0.0 },
        { type: "H", x: 0.0, y: 2.74, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 2 },
        { from: 2, to: 3, order: 1 },
        { from: 3, to: 4, order: 2 },
        { from: 4, to: 5, order: 1 },
        { from: 5, to: 0, order: 2 },
        { from: 5, to: 6, order: 1 },
        { from: 6, to: 7, order: 1 },
        { from: 7, to: 8, order: 2 },
        { from: 8, to: 9, order: 1 },
        { from: 9, to: 10, order: 2 },
        { from: 10, to: 11, order: 1 },
        { from: 11, to: 6, order: 2 },
        { from: 4, to: 12, order: 1 },
        { from: 11, to: 12, order: 1 },
        { from: 0, to: 13, order: 1 },
        { from: 1, to: 14, order: 1 },
        { from: 2, to: 15, order: 1 },
        { from: 3, to: 16, order: 1 },
        { from: 7, to: 17, order: 1 },
        { from: 8, to: 18, order: 1 },
        { from: 9, to: 19, order: 1 },
        { from: 10, to: 20, order: 1 },
        { from: 12, to: 21, order: 1 }
      ]
    }
  },
  {
    id: "C12H8O_DIBENZOFURAN",
    formula: "C12H8O",
    name: "ジベンゾフラン (Dibenzofuran)",
    geometry: "平面三環式含酸素芳香族骨格 (C2v対称)",
    signature: "C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,O-1)|C(C-1,C-2,O-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|O(C-1,C-1)",
    desc: "フラン環の両側にベンゼン環が縮合した剛直な平面分子だ。熱安定性が高く、有機半導体や熱媒体、医薬品合成の中間体骨格として知られる。",
    model3D: {
      atoms: [
        { type: "C", x: -1.96, y: -1.22, z: 0.0 },
        { type: "C", x: -3.18, y: -0.54, z: 0.0 },
        { type: "C", x: -3.22, y: 0.86, z: 0.0 },
        { type: "C", x: -2.04, y: 1.58, z: 0.0 },
        { type: "C", x: -0.82, y: 0.88, z: 0.0 },
        { type: "C", x: -0.74, y: -0.52, z: 0.0 },
        { type: "C", x: 0.74, y: -0.52, z: 0.0 },
        { type: "C", x: 1.96, y: -1.22, z: 0.0 },
        { type: "C", x: 3.18, y: -0.54, z: 0.0 },
        { type: "C", x: 3.22, y: 0.86, z: 0.0 },
        { type: "C", x: 2.04, y: 1.58, z: 0.0 },
        { type: "C", x: 0.82, y: 0.88, z: 0.0 },
        { type: "O", x: 0.0, y: 1.70, z: 0.0 },
        { type: "H", x: -1.94, y: -2.30, z: 0.0 },
        { type: "H", x: -4.11, y: -1.09, z: 0.0 },
        { type: "H", x: -4.18, y: 1.37, z: 0.0 },
        { type: "H", x: -2.06, y: 2.66, z: 0.0 },
        { type: "H", x: 1.94, y: -2.30, z: 0.0 },
        { type: "H", x: 4.11, y: -1.09, z: 0.0 },
        { type: "H", x: 4.18, y: 1.37, z: 0.0 },
        { type: "H", x: 2.06, y: 2.66, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 2 },
        { from: 2, to: 3, order: 1 },
        { from: 3, to: 4, order: 2 },
        { from: 4, to: 5, order: 1 },
        { from: 5, to: 0, order: 2 },
        { from: 5, to: 6, order: 1 },
        { from: 6, to: 7, order: 1 },
        { from: 7, to: 8, order: 2 },
        { from: 8, to: 9, order: 1 },
        { from: 9, to: 10, order: 2 },
        { from: 10, to: 11, order: 1 },
        { from: 11, to: 6, order: 2 },
        { from: 4, to: 12, order: 1 },
        { from: 11, to: 12, order: 1 },
        { from: 0, to: 13, order: 1 },
        { from: 1, to: 14, order: 1 },
        { from: 2, to: 15, order: 1 },
        { from: 3, to: 16, order: 1 },
        { from: 7, to: 17, order: 1 },
        { from: 8, to: 18, order: 1 },
        { from: 9, to: 19, order: 1 },
        { from: 10, to: 20, order: 1 }
      ]
    }
  },
  {
    id: "C12H8S_DIBENZOTHIOPHENE",
    formula: "C12H8S",
    name: "ジベンゾチオフェン (Dibenzothiophene)",
    geometry: "平面三環式含硫黄芳香族骨格 (C2v対称)",
    signature: "C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,S-1)|C(C-1,C-2,S-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|S(C-1,C-1)",
    desc: "ジベンゾフランの酸素を硫黄に同価置換した三環式含硫黄芳香族だ。原油の重質留分に含まれる代表的な難脱硫性硫黄化合物であり、石油精製触媒研究のモデル分子として極めて重要である。",
    model3D: {
      atoms: [
        { type: "C", x: -1.96, y: -1.24, z: 0.0 },
        { type: "C", x: -3.20, y: -0.56, z: 0.0 },
        { type: "C", x: -3.24, y: 0.84, z: 0.0 },
        { type: "C", x: -2.06, y: 1.56, z: 0.0 },
        { type: "C", x: -0.84, y: 0.86, z: 0.0 },
        { type: "C", x: -0.74, y: -0.54, z: 0.0 },
        { type: "C", x: 0.74, y: -0.54, z: 0.0 },
        { type: "C", x: 1.96, y: -1.24, z: 0.0 },
        { type: "C", x: 3.20, y: -0.56, z: 0.0 },
        { type: "C", x: 3.24, y: 0.84, z: 0.0 },
        { type: "C", x: 2.06, y: 1.56, z: 0.0 },
        { type: "C", x: 0.84, y: 0.86, z: 0.0 },
        { type: "S", x: 0.0, y: 1.96, z: 0.0 },
        { type: "H", x: -1.94, y: -2.32, z: 0.0 },
        { type: "H", x: -4.13, y: -1.11, z: 0.0 },
        { type: "H", x: -4.20, y: 1.35, z: 0.0 },
        { type: "H", x: -2.08, y: 2.64, z: 0.0 },
        { type: "H", x: 1.94, y: -2.32, z: 0.0 },
        { type: "H", x: 4.13, y: -1.11, z: 0.0 },
        { type: "H", x: 4.20, y: 1.35, z: 0.0 },
        { type: "H", x: 2.08, y: 2.64, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 2 },
        { from: 2, to: 3, order: 1 },
        { from: 3, to: 4, order: 2 },
        { from: 4, to: 5, order: 1 },
        { from: 5, to: 0, order: 2 },
        { from: 5, to: 6, order: 1 },
        { from: 6, to: 7, order: 1 },
        { from: 7, to: 8, order: 2 },
        { from: 8, to: 9, order: 1 },
        { from: 9, to: 10, order: 2 },
        { from: 10, to: 11, order: 1 },
        { from: 11, to: 6, order: 2 },
        { from: 4, to: 12, order: 1 },
        { from: 11, to: 12, order: 1 },
        { from: 0, to: 13, order: 1 },
        { from: 1, to: 14, order: 1 },
        { from: 2, to: 15, order: 1 },
        { from: 3, to: 16, order: 1 },
        { from: 7, to: 17, order: 1 },
        { from: 8, to: 18, order: 1 },
        { from: 9, to: 19, order: 1 },
        { from: 10, to: 20, order: 1 }
      ]
    }
  },
  {
    id: "C13H10_FLUORENE",
    formula: "C13H10",
    name: "フルオレン (Fluorene)",
    geometry: "平面三環式炭化水素骨格 (C2v対称)",
    signature: "C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-1,H-1,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "紫外線を当てると鮮やかな紫色の蛍光（Fluorescence）を放つことから名付けられた三環式炭化水素だ。ポリフルオレン系青色発光ポリマーやペプチド合成の保護基（Fmoc基）の母体として広く使われる。",
    model3D: {
      atoms: [
        { type: "C", x: -1.96, y: -1.22, z: 0.0 },
        { type: "C", x: -3.18, y: -0.54, z: 0.0 },
        { type: "C", x: -3.22, y: 0.86, z: 0.0 },
        { type: "C", x: -2.04, y: 1.58, z: 0.0 },
        { type: "C", x: -0.82, y: 0.88, z: 0.0 },
        { type: "C", x: -0.74, y: -0.52, z: 0.0 },
        { type: "C", x: 0.74, y: -0.52, z: 0.0 },
        { type: "C", x: 1.96, y: -1.22, z: 0.0 },
        { type: "C", x: 3.18, y: -0.54, z: 0.0 },
        { type: "C", x: 3.22, y: 0.86, z: 0.0 },
        { type: "C", x: 2.04, y: 1.58, z: 0.0 },
        { type: "C", x: 0.82, y: 0.88, z: 0.0 },
        { type: "C", x: 0.0, y: 1.82, z: 0.0 },
        { type: "H", x: -1.94, y: -2.30, z: 0.0 },
        { type: "H", x: -4.11, y: -1.09, z: 0.0 },
        { type: "H", x: -4.18, y: 1.37, z: 0.0 },
        { type: "H", x: -2.06, y: 2.66, z: 0.0 },
        { type: "H", x: 1.94, y: -2.30, z: 0.0 },
        { type: "H", x: 4.11, y: -1.09, z: 0.0 },
        { type: "H", x: 4.18, y: 1.37, z: 0.0 },
        { type: "H", x: 2.06, y: 2.66, z: 0.0 },
        { type: "H", x: 0.0, y: 2.45, z: 0.89 },
        { type: "H", x: 0.0, y: 2.45, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 2 },
        { from: 2, to: 3, order: 1 },
        { from: 3, to: 4, order: 2 },
        { from: 4, to: 5, order: 1 },
        { from: 5, to: 0, order: 2 },
        { from: 5, to: 6, order: 1 },
        { from: 6, to: 7, order: 1 },
        { from: 7, to: 8, order: 2 },
        { from: 8, to: 9, order: 1 },
        { from: 9, to: 10, order: 2 },
        { from: 10, to: 11, order: 1 },
        { from: 11, to: 6, order: 2 },
        { from: 4, to: 12, order: 1 },
        { from: 11, to: 12, order: 1 },
        { from: 0, to: 13, order: 1 },
        { from: 1, to: 14, order: 1 },
        { from: 2, to: 15, order: 1 },
        { from: 3, to: 16, order: 1 },
        { from: 7, to: 17, order: 1 },
        { from: 8, to: 18, order: 1 },
        { from: 9, to: 19, order: 1 },
        { from: 10, to: 20, order: 1 },
        { from: 12, to: 21, order: 1 },
        { from: 12, to: 22, order: 1 }
      ]
    }
  },
  {
    id: "C13H8O_FLUORENONE",
    formula: "C13H8O",
    name: "フルオレノン (9-Fluorenone)",
    geometry: "平面三環式ケトン骨格 (C2v対称)",
    signature: "C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-1,O-2)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|O(C-2)",
    desc: "フルオレンの9位メチレン基が酸化されてケトンになった鮮やかな黄色の結晶性芳香族だ。抗マラリア薬などの医薬中間体や高屈折率光学樹脂の原料モノマーとして工業的に重要である。",
    model3D: {
      atoms: [
        { type: "C", x: -1.96, y: -1.22, z: 0.0 },
        { type: "C", x: -3.18, y: -0.54, z: 0.0 },
        { type: "C", x: -3.22, y: 0.86, z: 0.0 },
        { type: "C", x: -2.04, y: 1.58, z: 0.0 },
        { type: "C", x: -0.82, y: 0.88, z: 0.0 },
        { type: "C", x: -0.74, y: -0.52, z: 0.0 },
        { type: "C", x: 0.74, y: -0.52, z: 0.0 },
        { type: "C", x: 1.96, y: -1.22, z: 0.0 },
        { type: "C", x: 3.18, y: -0.54, z: 0.0 },
        { type: "C", x: 3.22, y: 0.86, z: 0.0 },
        { type: "C", x: 2.04, y: 1.58, z: 0.0 },
        { type: "C", x: 0.82, y: 0.88, z: 0.0 },
        { type: "C", x: 0.0, y: 1.78, z: 0.0 },
        { type: "H", x: -1.94, y: -2.30, z: 0.0 },
        { type: "H", x: -4.11, y: -1.09, z: 0.0 },
        { type: "H", x: -4.18, y: 1.37, z: 0.0 },
        { type: "H", x: -2.06, y: 2.66, z: 0.0 },
        { type: "H", x: 1.94, y: -2.30, z: 0.0 },
        { type: "H", x: 4.11, y: -1.09, z: 0.0 },
        { type: "H", x: 4.18, y: 1.37, z: 0.0 },
        { type: "H", x: 2.06, y: 2.66, z: 0.0 },
        { type: "O", x: 0.0, y: 3.00, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 2 },
        { from: 2, to: 3, order: 1 },
        { from: 3, to: 4, order: 2 },
        { from: 4, to: 5, order: 1 },
        { from: 5, to: 0, order: 2 },
        { from: 5, to: 6, order: 1 },
        { from: 6, to: 7, order: 1 },
        { from: 7, to: 8, order: 2 },
        { from: 8, to: 9, order: 1 },
        { from: 9, to: 10, order: 2 },
        { from: 10, to: 11, order: 1 },
        { from: 11, to: 6, order: 2 },
        { from: 4, to: 12, order: 1 },
        { from: 11, to: 12, order: 1 },
        { from: 0, to: 13, order: 1 },
        { from: 1, to: 14, order: 1 },
        { from: 2, to: 15, order: 1 },
        { from: 3, to: 16, order: 1 },
        { from: 7, to: 17, order: 1 },
        { from: 8, to: 18, order: 1 },
        { from: 9, to: 19, order: 1 },
        { from: 10, to: 20, order: 1 },
        { from: 12, to: 21, order: 2 }
      ]
    }
  },
  {
    id: "C13H9N_ACRIDINE",
    formula: "C13H9N",
    name: "アクリジン (Acridine)",
    geometry: "平面三環式アザ芳香族骨格 (C2v対称)",
    signature: "C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-1,N-2)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,N-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|N(C-1,C-2)",
    desc: "アントラセンの中央環のCH基を窒素原子に置き換えた三環式複素環化合物だ。DNAの塩基対の間に潜り込むインターカレーター（アクリジンオレンジ等）や蛍光標識色素の親骨格として分子生物学で多用される。",
    model3D: {
      atoms: [
        { type: "C", x: -2.42, y: -1.40, z: 0.0 },
        { type: "C", x: -3.63, y: -0.70, z: 0.0 },
        { type: "C", x: -3.63, y: 0.70, z: 0.0 },
        { type: "C", x: -2.42, y: 1.40, z: 0.0 },
        { type: "C", x: -1.21, y: 0.70, z: 0.0 },
        { type: "C", x: -1.21, y: -0.70, z: 0.0 },
        { type: "C", x: 1.21, y: -0.70, z: 0.0 },
        { type: "C", x: 2.42, y: -1.40, z: 0.0 },
        { type: "C", x: 3.63, y: -0.70, z: 0.0 },
        { type: "C", x: 3.63, y: 0.70, z: 0.0 },
        { type: "C", x: 2.42, y: 1.40, z: 0.0 },
        { type: "C", x: 1.21, y: 0.70, z: 0.0 },
        { type: "N", x: 0.0, y: 1.38, z: 0.0 },
        { type: "C", x: 0.0, y: -1.40, z: 0.0 },
        { type: "H", x: -2.42, y: -2.48, z: 0.0 },
        { type: "H", x: -4.57, y: -1.24, z: 0.0 },
        { type: "H", x: -4.57, y: 1.24, z: 0.0 },
        { type: "H", x: -2.42, y: 2.48, z: 0.0 },
        { type: "H", x: 2.42, y: -2.48, z: 0.0 },
        { type: "H", x: 4.57, y: -1.24, z: 0.0 },
        { type: "H", x: 4.57, y: 1.24, z: 0.0 },
        { type: "H", x: 2.42, y: 2.48, z: 0.0 },
        { type: "H", x: 0.0, y: -2.48, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 4, to: 12, order: 1 },
        { from: 12, to: 11, order: 2 },
        { from: 11, to: 6, order: 1 },
        { from: 6, to: 13, order: 2 },
        { from: 13, to: 5, order: 1 },
        { from: 6, to: 7, order: 1 },
        { from: 7, to: 8, order: 2 },
        { from: 8, to: 9, order: 1 },
        { from: 9, to: 10, order: 2 },
        { from: 10, to: 11, order: 1 },
        { from: 0, to: 14, order: 1 },
        { from: 1, to: 15, order: 1 },
        { from: 2, to: 16, order: 1 },
        { from: 3, to: 17, order: 1 },
        { from: 7, to: 18, order: 1 },
        { from: 8, to: 19, order: 1 },
        { from: 9, to: 20, order: 1 },
        { from: 10, to: 21, order: 1 },
        { from: 13, to: 22, order: 1 }
      ]
    }
  },
  {
    id: "C12H8N2_PHENAZINE",
    formula: "C12H8N2",
    name: "フェナジン (Phenazine)",
    geometry: "平面三環式ジアザ芳香族骨格 (D2h対称)",
    signature: "C(C-1,C-1,N-2)|C(C-1,C-1,N-2)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,N-1)|C(C-1,C-2,N-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|N(C-1,C-2)|N(C-1,C-2)",
    desc: "アントラセンの中央環の2つのCH基をともに窒素原子へ置き換えた完全対称の三環式分子だ。緑膿菌が産生する青緑色色素ピオシアニンの母体であり、レドックスフロー電池の有機活物質としても注目されている。",
    model3D: {
      atoms: [
        { type: "C", x: -2.42, y: -1.40, z: 0.0 },
        { type: "C", x: -3.63, y: -0.70, z: 0.0 },
        { type: "C", x: -3.63, y: 0.70, z: 0.0 },
        { type: "C", x: -2.42, y: 1.40, z: 0.0 },
        { type: "C", x: -1.21, y: 0.70, z: 0.0 },
        { type: "C", x: -1.21, y: -0.70, z: 0.0 },
        { type: "C", x: 1.21, y: -0.70, z: 0.0 },
        { type: "C", x: 2.42, y: -1.40, z: 0.0 },
        { type: "C", x: 3.63, y: -0.70, z: 0.0 },
        { type: "C", x: 3.63, y: 0.70, z: 0.0 },
        { type: "C", x: 2.42, y: 1.40, z: 0.0 },
        { type: "C", x: 1.21, y: 0.70, z: 0.0 },
        { type: "N", x: 0.0, y: 1.38, z: 0.0 },
        { type: "N", x: 0.0, y: -1.38, z: 0.0 },
        { type: "H", x: -2.42, y: -2.48, z: 0.0 },
        { type: "H", x: -4.57, y: -1.24, z: 0.0 },
        { type: "H", x: -4.57, y: 1.24, z: 0.0 },
        { type: "H", x: -2.42, y: 2.48, z: 0.0 },
        { type: "H", x: 2.42, y: -2.48, z: 0.0 },
        { type: "H", x: 4.57, y: -1.24, z: 0.0 },
        { type: "H", x: 4.57, y: 1.24, z: 0.0 },
        { type: "H", x: 2.42, y: 2.48, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 4, to: 12, order: 1 },
        { from: 12, to: 11, order: 2 },
        { from: 11, to: 6, order: 1 },
        { from: 6, to: 13, order: 2 },
        { from: 13, to: 5, order: 1 },
        { from: 6, to: 7, order: 1 },
        { from: 7, to: 8, order: 2 },
        { from: 8, to: 9, order: 1 },
        { from: 9, to: 10, order: 2 },
        { from: 10, to: 11, order: 1 },
        { from: 0, to: 14, order: 1 },
        { from: 1, to: 15, order: 1 },
        { from: 2, to: 16, order: 1 },
        { from: 3, to: 17, order: 1 },
        { from: 7, to: 18, order: 1 },
        { from: 8, to: 19, order: 1 },
        { from: 9, to: 20, order: 1 },
        { from: 10, to: 21, order: 1 }
      ]
    }
  },
  {
    id: "C14H8O2_ANTHRAQUINONE",
    formula: "C14H8O2",
    name: "アントラキノン (Anthraquinone)",
    geometry: "平面三環式キノン骨格 (D2h対称)",
    signature: "C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-1,O-2)|C(C-1,C-1,O-2)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|O(C-2)|O(C-2)",
    desc: "アリザリンなど数多くの高級染料の親骨格をなす三環式キノン化合物だ。工業的には世界中で消費される過酸化水素（H2O2）を大量生産するアントラキノン法の循環触媒として不可欠な存在である。",
    model3D: {
      atoms: [
        { type: "C", x: -2.44, y: -1.40, z: 0.0 },
        { type: "C", x: -3.65, y: -0.70, z: 0.0 },
        { type: "C", x: -3.65, y: 0.70, z: 0.0 },
        { type: "C", x: -2.44, y: 1.40, z: 0.0 },
        { type: "C", x: -1.23, y: 0.70, z: 0.0 },
        { type: "C", x: -1.23, y: -0.70, z: 0.0 },
        { type: "C", x: 1.23, y: -0.70, z: 0.0 },
        { type: "C", x: 2.44, y: -1.40, z: 0.0 },
        { type: "C", x: 3.65, y: -0.70, z: 0.0 },
        { type: "C", x: 3.65, y: 0.70, z: 0.0 },
        { type: "C", x: 2.44, y: 1.40, z: 0.0 },
        { type: "C", x: 1.23, y: 0.70, z: 0.0 },
        { type: "C", x: 0.0, y: 1.44, z: 0.0 },
        { type: "C", x: 0.0, y: -1.44, z: 0.0 },
        { type: "O", x: 0.0, y: 2.66, z: 0.0 },
        { type: "O", x: 0.0, y: -2.66, z: 0.0 },
        { type: "H", x: -2.44, y: -2.48, z: 0.0 },
        { type: "H", x: -4.59, y: -1.24, z: 0.0 },
        { type: "H", x: -4.59, y: 1.24, z: 0.0 },
        { type: "H", x: -2.44, y: 2.48, z: 0.0 },
        { type: "H", x: 2.44, y: -2.48, z: 0.0 },
        { type: "H", x: 4.59, y: -1.24, z: 0.0 },
        { type: "H", x: 4.59, y: 1.24, z: 0.0 },
        { type: "H", x: 2.44, y: 2.48, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 6, to: 7, order: 2 },
        { from: 7, to: 8, order: 1 },
        { from: 8, to: 9, order: 2 },
        { from: 9, to: 10, order: 1 },
        { from: 10, to: 11, order: 2 },
        { from: 11, to: 6, order: 1 },
        { from: 4, to: 12, order: 1 },
        { from: 12, to: 11, order: 1 },
        { from: 12, to: 14, order: 2 },
        { from: 5, to: 13, order: 1 },
        { from: 13, to: 6, order: 1 },
        { from: 13, to: 15, order: 2 },
        { from: 0, to: 16, order: 1 },
        { from: 1, to: 17, order: 1 },
        { from: 2, to: 18, order: 1 },
        { from: 3, to: 19, order: 1 },
        { from: 7, to: 20, order: 1 },
        { from: 8, to: 21, order: 1 },
        { from: 9, to: 22, order: 1 },
        { from: 10, to: 23, order: 1 }
      ]
    }
  },

{
    id: "C13H10O_BENZOPHENONE",
    formula: "C13H10O",
    name: "ベンゾフェノン (Benzophenone)",
    geometry: "ねじれ二環式芳香族ケトン骨格 (C2対称)",
    signature: "C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-1,O-2)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|O(C-2)",
    desc: "カルボニル基の両側に2つのフェニル基がプロペラ状にねじれて結合した芳香族ケトンだ。紫外線を効率よく吸収するため、日焼け止めやプラスチックの耐候性向上剤、光重合開始剤として広く使われる。",
    model3D: {
      atoms: [
        { type: "C", x: 0.0, y: 0.35, z: 0.0 },
        { type: "O", x: 0.0, y: 1.58, z: 0.0 },
        { type: "C", x: -1.32, y: -0.35, z: 0.0 },
        { type: "C", x: -1.52, y: -1.65, z: 0.48 },
        { type: "C", x: -2.78, y: -2.24, z: 0.48 },
        { type: "C", x: -3.86, y: -1.54, z: 0.0 },
        { type: "C", x: -3.66, y: -0.24, z: -0.48 },
        { type: "C", x: -2.40, y: 0.35, z: -0.48 },
        { type: "C", x: 1.32, y: -0.35, z: 0.0 },
        { type: "C", x: 1.52, y: -1.65, z: -0.48 },
        { type: "C", x: 2.78, y: -2.24, z: -0.48 },
        { type: "C", x: 3.86, y: -1.54, z: 0.0 },
        { type: "C", x: 3.66, y: -0.24, z: 0.48 },
        { type: "C", x: 2.40, y: 0.35, z: 0.48 },
        { type: "H", x: -0.68, y: -2.20, z: 0.85 },
        { type: "H", x: -2.92, y: -3.25, z: 0.85 },
        { type: "H", x: -4.84, y: -2.00, z: 0.0 },
        { type: "H", x: -4.49, y: 0.31, z: -0.85 },
        { type: "H", x: -2.25, y: 1.36, z: -0.85 },
        { type: "H", x: 0.68, y: -2.20, z: -0.85 },
        { type: "H", x: 2.92, y: -3.25, z: -0.85 },
        { type: "H", x: 4.84, y: -2.00, z: 0.0 },
        { type: "H", x: 4.49, y: 0.31, z: 0.85 },
        { type: "H", x: 2.25, y: 1.36, z: 0.85 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 8, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 6, order: 1 },
        { from: 6, to: 7, order: 2 },
        { from: 7, to: 2, order: 1 },
        { from: 8, to: 9, order: 2 },
        { from: 9, to: 10, order: 1 },
        { from: 10, to: 11, order: 2 },
        { from: 11, to: 12, order: 1 },
        { from: 12, to: 13, order: 2 },
        { from: 13, to: 8, order: 1 },
        { from: 3, to: 14, order: 1 },
        { from: 4, to: 15, order: 1 },
        { from: 5, to: 16, order: 1 },
        { from: 6, to: 17, order: 1 },
        { from: 7, to: 18, order: 1 },
        { from: 9, to: 19, order: 1 },
        { from: 10, to: 20, order: 1 },
        { from: 11, to: 21, order: 1 },
        { from: 12, to: 22, order: 1 },
        { from: 13, to: 23, order: 1 }
      ]
    }
  },
  {
    id: "C14H12_STILBENE",
    formula: "C14H12",
    name: "トランス-スチルベン (trans-Stilbene)",
    geometry: "平面共役ジアリールエテン骨格 (C2h対称)",
    signature: "C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "2つのベンゼン環がエチレン二重結合でトランス型に連結された共役炭化水素だ。光照射によってシス体とトランス体の間で構造が切り替わる光異性化現象の代表モデルであり、蛍光増白剤や色素レーザーの母体となる。",
    model3D: {
      atoms: [
        { type: "C", x: -0.66, y: -0.18, z: 0.0 },
        { type: "C", x: 0.66, y: 0.18, z: 0.0 },
        { type: "C", x: -1.82, y: 0.72, z: 0.0 },
        { type: "C", x: -1.66, y: 2.11, z: 0.0 },
        { type: "C", x: -2.78, y: 2.94, z: 0.0 },
        { type: "C", x: -4.06, y: 2.38, z: 0.0 },
        { type: "C", x: -4.22, y: 0.99, z: 0.0 },
        { type: "C", x: -3.10, y: 0.16, z: 0.0 },
        { type: "C", x: 1.82, y: -0.72, z: 0.0 },
        { type: "C", x: 1.66, y: -2.11, z: 0.0 },
        { type: "C", x: 2.78, y: -2.94, z: 0.0 },
        { type: "C", x: 4.06, y: -2.38, z: 0.0 },
        { type: "C", x: 4.22, y: -0.99, z: 0.0 },
        { type: "C", x: 3.10, y: -0.16, z: 0.0 },
        { type: "H", x: -0.84, y: -1.25, z: 0.0 },
        { type: "H", x: 0.84, y: 1.25, z: 0.0 },
        { type: "H", x: -0.66, y: 2.54, z: 0.0 },
        { type: "H", x: -2.65, y: 4.01, z: 0.0 },
        { type: "H", x: -4.93, y: 3.02, z: 0.0 },
        { type: "H", x: -5.21, y: 0.56, z: 0.0 },
        { type: "H", x: -3.23, y: -0.91, z: 0.0 },
        { type: "H", x: 0.66, y: -2.54, z: 0.0 },
        { type: "H", x: 2.65, y: -4.01, z: 0.0 },
        { type: "H", x: 4.93, y: -3.02, z: 0.0 },
        { type: "H", x: 5.21, y: -0.56, z: 0.0 },
        { type: "H", x: 3.23, y: 0.91, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 8, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 6, order: 1 },
        { from: 6, to: 7, order: 2 },
        { from: 7, to: 2, order: 1 },
        { from: 8, to: 9, order: 2 },
        { from: 9, to: 10, order: 1 },
        { from: 10, to: 11, order: 2 },
        { from: 11, to: 12, order: 1 },
        { from: 12, to: 13, order: 2 },
        { from: 13, to: 8, order: 1 },
        { from: 0, to: 14, order: 1 },
        { from: 1, to: 15, order: 1 },
        { from: 3, to: 16, order: 1 },
        { from: 4, to: 17, order: 1 },
        { from: 5, to: 18, order: 1 },
        { from: 6, to: 19, order: 1 },
        { from: 7, to: 20, order: 1 },
        { from: 9, to: 21, order: 1 },
        { from: 10, to: 22, order: 1 },
        { from: 11, to: 23, order: 1 },
        { from: 12, to: 24, order: 1 },
        { from: 13, to: 25, order: 1 }
      ]
    }
  },
  {
    id: "C12H10O_DIPHENYLETHER",
    formula: "C12H10O",
    name: "ジフェニルエーテル (Diphenyl Ether)",
    geometry: "屈曲ねじれ芳香族エーテル骨格 (C2対称)",
    signature: "C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,O-1)|C(C-1,C-2,O-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|O(C-1,C-1)",
    desc: "酸素原子の両側にフェニル基が結合した芳香族エーテルだ。ゼラニウムやバラに似た香気を持つため石鹸香料に用いられるほか、ビフェニルとの共融混合物は工業用高温熱媒体として有名である。",
    model3D: {
      atoms: [
        { type: "O", x: 0.0, y: 0.65, z: 0.0 },
        { type: "C", x: -1.22, y: -0.05, z: 0.0 },
        { type: "C", x: -1.46, y: -1.34, z: 0.48 },
        { type: "C", x: -2.72, y: -1.94, z: 0.48 },
        { type: "C", x: -3.76, y: -1.25, z: 0.0 },
        { type: "C", x: -3.52, y: 0.04, z: -0.48 },
        { type: "C", x: -2.26, y: 0.64, z: -0.48 },
        { type: "C", x: 1.22, y: -0.05, z: 0.0 },
        { type: "C", x: 1.46, y: -1.34, z: -0.48 },
        { type: "C", x: 2.72, y: -1.94, z: -0.48 },
        { type: "C", x: 3.76, y: -1.25, z: 0.0 },
        { type: "C", x: 3.52, y: 0.04, z: 0.48 },
        { type: "C", x: 2.26, y: 0.64, z: 0.48 },
        { type: "H", x: -0.65, y: -1.88, z: 0.85 },
        { type: "H", x: -2.90, y: -2.94, z: 0.85 },
        { type: "H", x: -4.74, y: -1.72, z: 0.0 },
        { type: "H", x: -4.33, y: 0.58, z: -0.85 },
        { type: "H", x: -2.08, y: 1.64, z: -0.85 },
        { type: "H", x: 0.65, y: -1.88, z: -0.85 },
        { type: "H", x: 2.90, y: -2.94, z: -0.85 },
        { type: "H", x: 4.74, y: -1.72, z: 0.0 },
        { type: "H", x: 4.33, y: 0.58, z: 0.85 },
        { type: "H", x: 2.08, y: 1.64, z: 0.85 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 7, order: 1 },
        { from: 1, to: 2, order: 2 },
        { from: 2, to: 3, order: 1 },
        { from: 3, to: 4, order: 2 },
        { from: 4, to: 5, order: 1 },
        { from: 5, to: 6, order: 2 },
        { from: 6, to: 1, order: 1 },
        { from: 7, to: 8, order: 2 },
        { from: 8, to: 9, order: 1 },
        { from: 9, to: 10, order: 2 },
        { from: 10, to: 11, order: 1 },
        { from: 11, to: 12, order: 2 },
        { from: 12, to: 7, order: 1 },
        { from: 2, to: 13, order: 1 },
        { from: 3, to: 14, order: 1 },
        { from: 4, to: 15, order: 1 },
        { from: 5, to: 16, order: 1 },
        { from: 6, to: 17, order: 1 },
        { from: 8, to: 18, order: 1 },
        { from: 9, to: 19, order: 1 },
        { from: 10, to: 20, order: 1 },
        { from: 11, to: 21, order: 1 },
        { from: 12, to: 22, order: 1 }
      ]
    }
  },
  {
    id: "C16H10N2O2_INDIGO",
    formula: "C16H10N2O2",
    name: "インジゴ / 藍色素 (Indigo)",
    geometry: "点対称平面四環式共役色素骨格 (C2h対称)",
    signature: "C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-1,O-2)|C(C-1,C-1,O-2)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,N-1)|C(C-1,C-2,N-1)|C(C-1,C-2,N-1)|C(C-1,C-2,N-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(N-1)|H(N-1)|N(C-1,C-1,H-1)|N(C-1,C-1,H-1)|O(C-2)|O(C-2)",
    desc: "ジーンズや日本の伝統的な藍染めを彩る深い青色の有機色素だ。中央の二重結合を挟んで2つのインドキシル骨格が点対称に繋がり、分子内水素結合が鮮やかな青色と高い堅牢度を生み出している。",
    model3D: {
      atoms: [
        { type: "C", x: -0.68, y: 0.0, z: 0.0 },
        { type: "C", x: 0.68, y: 0.0, z: 0.0 },
        { type: "C", x: -1.52, y: 1.22, z: 0.0 },
        { type: "N", x: -1.56, y: -1.08, z: 0.0 },
        { type: "O", x: -1.16, y: 2.38, z: 0.0 },
        { type: "C", x: -2.90, y: 0.70, z: 0.0 },
        { type: "C", x: -2.90, y: -0.70, z: 0.0 },
        { type: "H", x: -1.25, y: -2.05, z: 0.0 },
        { type: "C", x: -4.11, y: -1.40, z: 0.0 },
        { type: "C", x: -5.32, y: -0.70, z: 0.0 },
        { type: "C", x: -5.32, y: 0.70, z: 0.0 },
        { type: "C", x: -4.11, y: 1.40, z: 0.0 },
        { type: "H", x: -4.11, y: -2.48, z: 0.0 },
        { type: "H", x: -6.26, y: -1.24, z: 0.0 },
        { type: "H", x: -6.26, y: 1.24, z: 0.0 },
        { type: "H", x: -4.11, y: 2.48, z: 0.0 },
        { type: "C", x: 1.52, y: -1.22, z: 0.0 },
        { type: "N", x: 1.56, y: 1.08, z: 0.0 },
        { type: "O", x: 1.16, y: -2.38, z: 0.0 },
        { type: "C", x: 2.90, y: -0.70, z: 0.0 },
        { type: "C", x: 2.90, y: 0.70, z: 0.0 },
        { type: "H", x: 1.25, y: 2.05, z: 0.0 },
        { type: "C", x: 4.11, y: 1.40, z: 0.0 },
        { type: "C", x: 5.32, y: 0.70, z: 0.0 },
        { type: "C", x: 5.32, y: -0.70, z: 0.0 },
        { type: "C", x: 4.11, y: -1.40, z: 0.0 },
        { type: "H", x: 4.11, y: 2.48, z: 0.0 },
        { type: "H", x: 6.26, y: 1.24, z: 0.0 },
        { type: "H", x: 6.26, y: -1.24, z: 0.0 },
        { type: "H", x: 4.11, y: -2.48, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 2, to: 4, order: 2 },
        { from: 2, to: 5, order: 1 },
        { from: 3, to: 6, order: 1 },
        { from: 3, to: 7, order: 1 },
        { from: 5, to: 6, order: 2 },
        { from: 6, to: 8, order: 1 },
        { from: 8, to: 9, order: 2 },
        { from: 9, to: 10, order: 1 },
        { from: 10, to: 11, order: 2 },
        { from: 11, to: 5, order: 1 },
        { from: 8, to: 12, order: 1 },
        { from: 9, to: 13, order: 1 },
        { from: 10, to: 14, order: 1 },
        { from: 11, to: 15, order: 1 },
        { from: 1, to: 16, order: 1 },
        { from: 1, to: 17, order: 1 },
        { from: 16, to: 18, order: 2 },
        { from: 16, to: 19, order: 1 },
        { from: 17, to: 20, order: 1 },
        { from: 17, to: 21, order: 1 },
        { from: 19, to: 20, order: 2 },
        { from: 20, to: 22, order: 1 },
        { from: 22, to: 23, order: 2 },
        { from: 23, to: 24, order: 1 },
        { from: 24, to: 25, order: 2 },
        { from: 25, to: 19, order: 1 },
        { from: 22, to: 26, order: 1 },
        { from: 23, to: 27, order: 1 },
        { from: 24, to: 28, order: 1 },
        { from: 25, to: 29, order: 1 }
      ]
    }
  },
  {
    id: "C24H12_CORONENE",
    formula: "C24H12",
    name: "コロネン / スーパーベンゼン (Coronene)",
    geometry: "6回対称平面7環ナノグラフェン骨格 (D6h対称)",
    signature: "C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "中心のベンゼン環を6つのベンゼン環が王冠（コロナ）のように取り囲む36原子の完全対称多環芳香族だ。グラフェンの最小円盤モデルであり、天然では希少な有機鉱物カルパティア石として産出する。",
    model3D: {
      atoms: [
        { type: "C", x: 1.42, y: 0.0, z: 0.0 },
        { type: "C", x: 0.71, y: 1.23, z: 0.0 },
        { type: "C", x: -0.71, y: 1.23, z: 0.0 },
        { type: "C", x: -1.42, y: 0.0, z: 0.0 },
        { type: "C", x: -0.71, y: -1.23, z: 0.0 },
        { type: "C", x: 0.71, y: -1.23, z: 0.0 },
        { type: "C", x: 2.84, y: 0.0, z: 0.0 },
        { type: "C", x: 3.55, y: 1.23, z: 0.0 },
        { type: "C", x: 2.84, y: 2.46, z: 0.0 },
        { type: "C", x: 1.42, y: 2.46, z: 0.0 },
        { type: "C", x: 0.71, y: 3.69, z: 0.0 },
        { type: "C", x: -0.71, y: 3.69, z: 0.0 },
        { type: "C", x: -1.42, y: 2.46, z: 0.0 },
        { type: "C", x: -2.84, y: 2.46, z: 0.0 },
        { type: "C", x: -3.55, y: 1.23, z: 0.0 },
        { type: "C", x: -2.84, y: 0.0, z: 0.0 },
        { type: "C", x: -3.55, y: -1.23, z: 0.0 },
        { type: "C", x: -2.84, y: -2.46, z: 0.0 },
        { type: "C", x: -1.42, y: -2.46, z: 0.0 },
        { type: "C", x: -0.71, y: -3.69, z: 0.0 },
        { type: "C", x: 0.71, y: -3.69, z: 0.0 },
        { type: "C", x: 1.42, y: -2.46, z: 0.0 },
        { type: "C", x: 2.84, y: -2.46, z: 0.0 },
        { type: "C", x: 3.55, y: -1.23, z: 0.0 },
        { type: "H", x: 4.63, y: 1.23, z: 0.0 },
        { type: "H", x: 3.38, y: 3.40, z: 0.0 },
        { type: "H", x: 1.25, y: 4.63, z: 0.0 },
        { type: "H", x: -1.25, y: 4.63, z: 0.0 },
        { type: "H", x: -3.38, y: 3.40, z: 0.0 },
        { type: "H", x: -4.63, y: 1.23, z: 0.0 },
        { type: "H", x: -4.63, y: -1.23, z: 0.0 },
        { type: "H", x: -3.38, y: -3.40, z: 0.0 },
        { type: "H", x: -1.25, y: -4.63, z: 0.0 },
        { type: "H", x: 1.25, y: -4.63, z: 0.0 },
        { type: "H", x: 3.38, y: -3.40, z: 0.0 },
        { type: "H", x: 4.63, y: -1.23, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 1, to: 9, order: 1 },
        { from: 2, to: 12, order: 1 },
        { from: 3, to: 15, order: 1 },
        { from: 4, to: 18, order: 1 },
        { from: 5, to: 21, order: 1 },
        { from: 6, to: 7, order: 2 },
        { from: 7, to: 8, order: 1 },
        { from: 8, to: 9, order: 2 },
        { from: 9, to: 10, order: 1 },
        { from: 10, to: 11, order: 2 },
        { from: 11, to: 12, order: 1 },
        { from: 12, to: 13, order: 2 },
        { from: 13, to: 14, order: 1 },
        { from: 14, to: 15, order: 2 },
        { from: 15, to: 16, order: 1 },
        { from: 16, to: 17, order: 2 },
        { from: 17, to: 18, order: 1 },
        { from: 18, to: 19, order: 2 },
        { from: 19, to: 20, order: 1 },
        { from: 20, to: 21, order: 2 },
        { from: 21, to: 22, order: 1 },
        { from: 22, to: 23, order: 2 },
        { from: 23, to: 6, order: 1 },
        { from: 7, to: 24, order: 1 },
        { from: 8, to: 25, order: 1 },
        { from: 10, to: 26, order: 1 },
        { from: 11, to: 27, order: 1 },
        { from: 13, to: 28, order: 1 },
        { from: 14, to: 29, order: 1 },
        { from: 16, to: 30, order: 1 },
        { from: 17, to: 31, order: 1 },
        { from: 19, to: 32, order: 1 },
        { from: 20, to: 33, order: 1 },
        { from: 22, to: 34, order: 1 },
        { from: 23, to: 35, order: 1 }
      ]
    }
  },
  {
    id: "C12H9NS_PHENOTHIAZINE",
    formula: "C12H9NS",
    name: "フェノチアジン (Phenothiazine)",
    geometry: "蝶型折れ曲がり三環式複素環骨格 (Cs対称)",
    signature: "C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,N-1)|C(C-1,C-2,N-1)|C(C-1,C-2,S-1)|C(C-1,C-2,S-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(N-1)|N(C-1,C-1,H-1)|S(C-1,C-1)",
    desc: "中央の環に窒素と硫黄を向かい合わせに持つ三環式複素環化合物だ。メチレンブルーなどの色素や、現代の神経精神薬理学を切り開いた抗精神病薬クロルプロマジンの親骨格として歴史的価値が高い。",
    model3D: {
      atoms: [
        { type: "C", x: -2.42, y: -1.40, z: 0.35 },
        { type: "C", x: -3.60, y: -0.70, z: 0.62 },
        { type: "C", x: -3.60, y: 0.70, z: 0.62 },
        { type: "C", x: -2.42, y: 1.40, z: 0.35 },
        { type: "C", x: -1.24, y: 0.70, z: 0.08 },
        { type: "C", x: -1.24, y: -0.70, z: 0.08 },
        { type: "C", x: 1.24, y: -0.70, z: 0.08 },
        { type: "C", x: 2.42, y: -1.40, z: 0.35 },
        { type: "C", x: 3.60, y: -0.70, z: 0.62 },
        { type: "C", x: 3.60, y: 0.70, z: 0.62 },
        { type: "C", x: 2.42, y: 1.40, z: 0.35 },
        { type: "C", x: 1.24, y: 0.70, z: 0.08 },
        { type: "N", x: 0.0, y: 1.42, z: -0.22 },
        { type: "S", x: 0.0, y: -1.62, z: -0.28 },
        { type: "H", x: -2.42, y: -2.48, z: 0.35 },
        { type: "H", x: -4.52, y: -1.24, z: 0.84 },
        { type: "H", x: -4.52, y: 1.24, z: 0.84 },
        { type: "H", x: -2.42, y: 2.48, z: 0.35 },
        { type: "H", x: 2.42, y: -2.48, z: 0.35 },
        { type: "H", x: 4.52, y: -1.24, z: 0.84 },
        { type: "H", x: 4.52, y: 1.24, z: 0.84 },
        { type: "H", x: 2.42, y: 2.48, z: 0.35 },
        { type: "H", x: 0.0, y: 2.42, z: -0.35 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 6, to: 11, order: 2 },
        { from: 6, to: 7, order: 1 },
        { from: 7, to: 8, order: 2 },
        { from: 8, to: 9, order: 1 },
        { from: 9, to: 10, order: 2 },
        { from: 10, to: 11, order: 1 },
        { from: 4, to: 12, order: 1 },
        { from: 11, to: 12, order: 1 },
        { from: 12, to: 22, order: 1 },
        { from: 5, to: 13, order: 1 },
        { from: 6, to: 13, order: 1 },
        { from: 0, to: 14, order: 1 },
        { from: 1, to: 15, order: 1 },
        { from: 2, to: 16, order: 1 },
        { from: 3, to: 17, order: 1 },
        { from: 7, to: 18, order: 1 },
        { from: 8, to: 19, order: 1 },
        { from: 9, to: 20, order: 1 },
        { from: 10, to: 21, order: 1 }
      ]
    }
  },
  {
    id: "C3H5N3O6_GLYCEROL_TRINITRITE",
    formula: "C3H5(ONO)3",
    name: "グリセロール三亜硝酸エステル (Glycerol Trinitrite)",
    geometry: "三枝分岐亜硝酸エステル骨格 (17原子)",
    signature: "C(C-1,C-1,H-1,O-1)|C(C-1,H-1,H-1,O-1)|C(C-1,H-1,H-1,O-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|N(O-1,O-2)|N(O-1,O-2)|N(O-1,O-2)|O(C-1,N-1)|O(C-1,N-1)|O(C-1,N-1)|O(N-2)|O(N-2)|O(N-2)",
    desc: "グリセリン骨格の3つの水酸基すべてが3価の窒素を持つ亜硝酸エステル基（-O-N=O）へ置換された化合物だ。500分子コンプリートのフィナーレを飾る、CHEMSIMの固定価数ルールに完全適合した血管拡張系エステル類縁体である。",
    model3D: {
      atoms: [
        { type: "C", x: -1.32, y: -0.25, z: 0.0 },
        { type: "C", x: 0.0, y: 0.48, z: 0.0 },
        { type: "C", x: 1.32, y: -0.25, z: 0.0 },
        { type: "O", x: -2.42, y: 0.65, z: 0.0 },
        { type: "O", x: 0.0, y: 1.88, z: 0.25 },
        { type: "O", x: 2.42, y: 0.65, z: 0.0 },
        { type: "N", x: -3.68, y: 0.05, z: 0.0 },
        { type: "N", x: 0.0, y: 2.75, z: -0.82 },
        { type: "N", x: 3.68, y: 0.05, z: 0.0 },
        { type: "O", x: -4.62, y: 0.82, z: 0.0 },
        { type: "O", x: 0.0, y: 3.92, z: -0.58 },
        { type: "O", x: 4.62, y: 0.82, z: 0.0 },
        { type: "H", x: -1.42, y: -0.88, z: 0.89 },
        { type: "H", x: -1.42, y: -0.88, z: -0.89 },
        { type: "H", x: 0.0, y: 0.25, z: -1.06 },
        { type: "H", x: 1.42, y: -0.88, z: 0.89 },
        { type: "H", x: 1.42, y: -0.88, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 1, to: 4, order: 1 },
        { from: 2, to: 5, order: 1 },
        { from: 3, to: 6, order: 1 },
        { from: 4, to: 7, order: 1 },
        { from: 5, to: 8, order: 1 },
        { from: 6, to: 9, order: 2 },
        { from: 7, to: 10, order: 2 },
        { from: 8, to: 11, order: 2 },
        { from: 0, to: 12, order: 1 },
        { from: 0, to: 13, order: 1 },
        { from: 1, to: 14, order: 1 },
        { from: 2, to: 15, order: 1 },
        { from: 2, to: 16, order: 1 }
      ]
    }
  },






 ];

// 重複分子の自動クリーンアップ（検証済みの新規データを優先して保持）
(function deduplicateMoleculeDB() {
  if (typeof MOLECULE_DB === "undefined" || !Array.isArray(MOLECULE_DB)) return;
  const seenKeys = new Set();
  for (let i = MOLECULE_DB.length - 1; i >= 0; i--) {
    const mol = MOLECULE_DB[i];
    const key = mol.formula + "::" + mol.name.split(" ")[0];
    if (seenKeys.has(key)) {
      MOLECULE_DB.splice(i, 1);
    } else {
      seenKeys.add(key);
    }
  }
})();






// 量子・物理定数マスタ（インスペクタ詳細解析・多殻描画用）
const QUANTUM_ELEMENT_SPECS = {
  H: {
    z: 1,
    enName: "HYDROGEN",
    atomicMass: "1.008 u",
    shells: "K:1",
    shellCount: 1,
    baseConfig: "1s1",
    valenceElectrons: 1,
    targetOctet: 2,
    covalentRadius: 31,
    vdwRadius: 120,
    paulingEN: 2.20,
    mullikenEN: "7.18 eV",
    ionizationEnergy: 1312.0,
    electronAffinity: 72.8,
    nmrIsotope: "1H (Spin 1/2, 99.98%)",
    cloudColor: "#f8fafc",
    coreColor: "#cbd5e1"
  },
  C: {
    z: 6,
    enName: "CARBON",
    atomicMass: "12.011 u",
    shells: "K:2, L:4",
    shellCount: 2,
    baseConfig: "1s2 2s2 2p2",
    valenceElectrons: 4,
    targetOctet: 8,
    covalentRadius: 76,
    vdwRadius: 170,
    paulingEN: 2.55,
    mullikenEN: "6.27 eV",
    ionizationEnergy: 1086.5,
    electronAffinity: 121.8,
    nmrIsotope: "13C (Spin 1/2, 1.07%)",
    cloudColor: "#38bdf8",
    coreColor: "#64748b"
  },
  N: {
    z: 7,
    enName: "NITROGEN",
    atomicMass: "14.007 u",
    shells: "K:2, L:5",
    shellCount: 2,
    baseConfig: "1s2 2s2 2p3",
    valenceElectrons: 5,
    targetOctet: 8,
    covalentRadius: 71,
    vdwRadius: 155,
    paulingEN: 3.04,
    mullikenEN: "7.30 eV",
    ionizationEnergy: 1402.3,
    electronAffinity: -7.0,
    nmrIsotope: "14N (Spin 1) / 15N (Spin 1/2)",
    cloudColor: "#60a5fa",
    coreColor: "#3b82f6"
  },
  O: {
    z: 8,
    enName: "OXYGEN",
    atomicMass: "15.999 u",
    shells: "K:2, L:6",
    shellCount: 2,
    baseConfig: "1s2 2s2 2p4",
    valenceElectrons: 6,
    targetOctet: 8,
    covalentRadius: 66,
    vdwRadius: 152,
    paulingEN: 3.44,
    mullikenEN: "7.54 eV",
    ionizationEnergy: 1313.9,
    electronAffinity: 141.0,
    nmrIsotope: "17O (Spin 5/2, 0.038%)",
    cloudColor: "#f87171",
    coreColor: "#ef4444"
  },
  F: {
    z: 9,
    enName: "FLUORINE",
    atomicMass: "18.998 u",
    shells: "K:2, L:7",
    shellCount: 2,
    baseConfig: "1s2 2s2 2p5",
    valenceElectrons: 7,
    targetOctet: 8,
    covalentRadius: 64,
    vdwRadius: 147,
    paulingEN: 3.98,
    mullikenEN: "10.41 eV",
    ionizationEnergy: 1681.0,
    electronAffinity: 328.0,
    nmrIsotope: "19F (Spin 1/2, 100%)",
    cloudColor: "#4ade80",
    coreColor: "#22c55e"
  },
  P: {
    z: 15,
    enName: "PHOSPHORUS",
    atomicMass: "30.974 u",
    shells: "K:2, L:8, M:5",
    shellCount: 3,
    baseConfig: "[Ne] 3s2 3p3",
    valenceElectrons: 5,
    targetOctet: 8,
    covalentRadius: 107,
    vdwRadius: 180,
    paulingEN: 2.19,
    mullikenEN: "5.62 eV",
    ionizationEnergy: 1011.8,
    electronAffinity: 72.0,
    nmrIsotope: "31P (Spin 1/2, 100%)",
    cloudColor: "#fb923c",
    coreColor: "#f97316"
  },
  S: {
    z: 16,
    enName: "SULFUR",
    atomicMass: "32.06 u",
    shells: "K:2, L:8, M:6",
    shellCount: 3,
    baseConfig: "[Ne] 3s2 3p4",
    valenceElectrons: 6,
    targetOctet: 8,
    covalentRadius: 105,
    vdwRadius: 180,
    paulingEN: 2.58,
    mullikenEN: "6.22 eV",
    ionizationEnergy: 999.6,
    electronAffinity: 200.4,
    nmrIsotope: "33S (Spin 3/2, 0.75%)",
    cloudColor: "#facc15",
    coreColor: "#eab308"
  },
  Cl: {
    z: 17,
    enName: "CHLORINE",
    atomicMass: "35.45 u",
    shells: "K:2, L:8, M:7",
    shellCount: 3,
    baseConfig: "[Ne] 3s2 3p5",
    valenceElectrons: 7,
    targetOctet: 8,
    covalentRadius: 102,
    vdwRadius: 175,
    paulingEN: 3.16,
    mullikenEN: "8.30 eV",
    ionizationEnergy: 1251.2,
    electronAffinity: 349.0,
    nmrIsotope: "35Cl (75.8%) / 37Cl (24.2%)",
    cloudColor: "#34d399",
    coreColor: "#10b981"
  },
  Br: {
    z: 35,
    enName: "BROMINE",
    atomicMass: "79.904 u",
    shells: "K:2, L:8, M:18, N:7",
    shellCount: 4,
    baseConfig: "[Ar] 3d10 4s2 4p5",
    valenceElectrons: 7,
    targetOctet: 8,
    covalentRadius: 120,
    vdwRadius: 185,
    paulingEN: 2.96,
    mullikenEN: "7.59 eV",
    ionizationEnergy: 1139.9,
    electronAffinity: 324.6,
  nmrIsotope: "79Br (50.7%) / 81Br (49.3%)",
    cloudColor: "#f87171",
    coreColor: "#b91c1c"
  },
  I: {
    z: 53,
    enName: "IODINE",
    atomicMass: "126.90 u",
    shells: "K:2, L:8, M:18, N:18, O:7",
    shellCount: 5,
    baseConfig: "[Kr] 4d10 5s2 5p5",
    valenceElectrons: 7,
    targetOctet: 8,
    covalentRadius: 139,
    vdwRadius: 198,
    paulingEN: 2.66,
    mullikenEN: "6.76 eV",
    ionizationEnergy: 1008.4,
    electronAffinity: 295.2,
    nmrIsotope: "127I (Spin 5/2, 100%)",
    cloudColor: "#c084fc",
    coreColor: "#7e22ce"
  },
  Si: {
    z: 14,
    enName: "SILICON",
    atomicMass: "28.085 u",
    shells: "K:2, L:8, M:4",
    shellCount: 3,
    baseConfig: "[Ne] 3s2 3p2",
    valenceElectrons: 4,
    targetOctet: 8,
    covalentRadius: 111,
    vdwRadius: 210,
    paulingEN: 1.90,
    mullikenEN: "4.77 eV",
    ionizationEnergy: 786.5,
    electronAffinity: 133.6,
    nmrIsotope: "29Si (Spin 1/2, 4.68%)",
    cloudColor: "#fbbf24",
    coreColor: "#b45309"
  },
  B: {
    z: 5,
    enName: "BORON",
    atomicMass: "10.81 u",
    shells: "K:2, L:3",
    shellCount: 2,
    baseConfig: "1s2 2s2 2p1",
    valenceElectrons: 3,
    targetOctet: 6,
    covalentRadius: 84,
    vdwRadius: 192,
    paulingEN: 2.04,
    mullikenEN: "4.29 eV",
    ionizationEnergy: 800.6,
    electronAffinity: 26.7,
   nmrIsotope: "11B (Spin 3/2, 80.1%)",
    cloudColor: "#f472b6",
    coreColor: "#db2777"
  },
  Na: {
    z: 11,
    enName: "SODIUM",
    atomicMass: "22.990 u",
    shells: "K:2, L:8, M:1",
    shellCount: 3,
    baseConfig: "[Ne] 3s1",
    valenceElectrons: 1,
    targetOctet: 8,
    covalentRadius: 166,
    vdwRadius: 227,
    paulingEN: 0.93,
    mullikenEN: "2.85 eV",
    ionizationEnergy: 495.8,
    electronAffinity: 52.8,
    nmrIsotope: "23Na (Spin 3/2, 100%)",
    cloudColor: "#c084fc",
    coreColor: "#9333ea"
  },
  Mg: {
    z: 12,
    enName: "MAGNESIUM",
    atomicMass: "24.305 u",
    shells: "K:2, L:8, M:2",
    shellCount: 3,
    baseConfig: "[Ne] 3s2",
    valenceElectrons: 2,
    targetOctet: 8,
    covalentRadius: 141,
    vdwRadius: 173,
    paulingEN: 1.31,
    mullikenEN: "3.75 eV",
    ionizationEnergy: 737.7,
    electronAffinity: -40.0,
    nmrIsotope: "25Mg (Spin 5/2, 10.0%)",
    cloudColor: "#a3e635",
    coreColor: "#65a30d"
  },
  Al: {
    z: 13,
    enName: "ALUMINUM",
    atomicMass: "26.982 u",
    shells: "K:2, L:8, M:3",
    shellCount: 3,
    baseConfig: "[Ne] 3s2 3p1",
    valenceElectrons: 3,
    targetOctet: 6,
    covalentRadius: 121,
    vdwRadius: 184,
    paulingEN: 1.61,
    mullikenEN: "3.23 eV",
    ionizationEnergy: 577.5,
    electronAffinity: 41.8,
    nmrIsotope: "27Al (Spin 5/2, 100%)",
    cloudColor: "#cbd5e1",
    coreColor: "#64748b"
  },
  Ca: {
    z: 20,
    enName: "CALCIUM",
    atomicMass: "40.078 u",
    shells: "K:2, L:8, M:8, N:2",
    shellCount: 4,
    baseConfig: "[Ar] 4s2",
    valenceElectrons: 2,
    targetOctet: 8,
    covalentRadius: 176,
    vdwRadius: 231,
    paulingEN: 1.00,
    mullikenEN: "2.20 eV",
    ionizationEnergy: 589.8,
    electronAffinity: 2.4,
   nmrIsotope: "43Ca (Spin 7/2, 0.135%)",
    cloudColor: "#22d3ee",
    coreColor: "#0891b2"
  },
  Li: {
    z: 3,
    enName: "LITHIUM",
    atomicMass: "6.94 u",
    shells: "K:2, L:1",
    shellCount: 2,
    baseConfig: "[He] 2s1",
    valenceElectrons: 1,
    targetOctet: 2,
    covalentRadius: 128,
    vdwRadius: 182,
    paulingEN: 0.98,
    mullikenEN: "3.01 eV",
    ionizationEnergy: 520.2,
    electronAffinity: 59.6,
    nmrIsotope: "7Li (Spin 3/2, 92.41%)",
    cloudColor: "#d8b4fe",
    coreColor: "#9333ea"
  },
  K: {
    z: 19,
    enName: "POTASSIUM",
    atomicMass: "39.098 u",
    shells: "K:2, L:8, M:8, N:1",
    shellCount: 4,
    baseConfig: "[Ar] 4s1",
    valenceElectrons: 1,
    targetOctet: 8,
    covalentRadius: 203,
    vdwRadius: 275,
    paulingEN: 0.82,
    mullikenEN: "2.42 eV",
    ionizationEnergy: 418.8,
    electronAffinity: 48.4,
    nmrIsotope: "39K (Spin 3/2, 93.26%)",
    cloudColor: "#a78bfa",
    coreColor: "#5b21b6"
  },
  Zn: {
    z: 30,
    enName: "ZINC",
    atomicMass: "65.38 u",
    shells: "K:2, L:8, M:18, N:2",
    shellCount: 4,
    baseConfig: "[Ar] 3d10 4s2",
    valenceElectrons: 2,
    targetOctet: 8,
    covalentRadius: 122,
    vdwRadius: 139,
    paulingEN: 1.65,
    mullikenEN: "4.45 eV",
    ionizationEnergy: 906.4,
    electronAffinity: 0.0,
    nmrIsotope: "67Zn (Spin 5/2, 4.10%)",
    cloudColor: "#818cf8",
    coreColor: "#4338ca"
  },
  Ag: {
    z: 47,
    enName: "SILVER",
    atomicMass: "107.868 u",
    shells: "K:2, L:8, M:18, N:18, O:1",
    shellCount: 5,
    baseConfig: "[Kr] 4d10 5s1",
    valenceElectrons: 1,
    targetOctet: 8,
    covalentRadius: 145,
    vdwRadius: 172,
    paulingEN: 1.93,
    mullikenEN: "4.44 eV",
    ionizationEnergy: 731.0,
    electronAffinity: 125.6,
    nmrIsotope: "109Ag (Spin 1/2, 48.16%)",
  cloudColor: "#e2e8f0",
    coreColor: "#64748b"
  },
  Ti: {
    z: 22,
    enName: "TITANIUM",
    atomicMass: "47.867 u",
    shells: "K:2, L:8, M:10, N:2",
    shellCount: 4,
    baseConfig: "[Ar] 3d2 4s2",
    valenceElectrons: 4,
    targetOctet: 8,
    covalentRadius: 160,
    vdwRadius: 211,
    paulingEN: 1.54,
    mullikenEN: "3.45 eV",
    ionizationEnergy: 658.8,
    electronAffinity: 7.6,
    nmrIsotope: "47Ti (Spin 5/2, 7.44%)",
    cloudColor: "#94a3b8",
    coreColor: "#475569"
  },
  Ni: {
    z: 28,
    enName: "NICKEL",
    atomicMass: "58.693 u",
    shells: "K:2, L:8, M:16, N:2",
    shellCount: 4,
    baseConfig: "[Ar] 3d8 4s2",
    valenceElectrons: 2,
    targetOctet: 8,
    covalentRadius: 124,
    vdwRadius: 163,
    paulingEN: 1.91,
    mullikenEN: "4.40 eV",
    ionizationEnergy: 737.1,
    electronAffinity: 112.0,
    nmrIsotope: "61Ni (Spin 3/2, 1.14%)",
    cloudColor: "#34d399",
    coreColor: "#047857"
  },
  Cu: {
    z: 29,
    enName: "COPPER",
    atomicMass: "63.546 u",
    shells: "K:2, L:8, M:18, N:1",
    shellCount: 4,
    baseConfig: "[Ar] 3d10 4s1",
    valenceElectrons: 2,
    targetOctet: 8,
    covalentRadius: 132,
    vdwRadius: 140,
    paulingEN: 1.90,
    mullikenEN: "4.53 eV",
    ionizationEnergy: 745.5,
    electronAffinity: 119.2,
    nmrIsotope: "63Cu (Spin 3/2, 69.17%)",
   cloudColor: "#fb923c",
    coreColor: "#c2410c"
  },
  Fe: {
    z: 26,
    enName: "IRON",
    atomicMass: "55.845 u",
    shells: "K:2, L:8, M:14, N:2",
    shellCount: 4,
    baseConfig: "[Ar] 3d6 4s2",
    valenceElectrons: 3,
    targetOctet: 8,
    covalentRadius: 132,
    vdwRadius: 194,
    paulingEN: 1.83,
    mullikenEN: "4.06 eV",
    ionizationEnergy: 762.5,
    electronAffinity: 15.7,
    nmrIsotope: "57Fe (Spin 1/2, 2.12%)",
    cloudColor: "#d97706",
    coreColor: "#78350f"
  },
  Au: {
    z: 79,
    enName: "GOLD",
    atomicMass: "196.967 u",
    shells: "K:2, L:8, M:18, N:32, O:18, P:1",
    shellCount: 6,
    baseConfig: "[Xe] 4f14 5d10 6s1",
    valenceElectrons: 1,
    targetOctet: 8,
    covalentRadius: 136,
    vdwRadius: 166,
    paulingEN: 2.54,
    mullikenEN: "5.77 eV",
    ionizationEnergy: 890.1,
    electronAffinity: 222.8,
    nmrIsotope: "197Au (Spin 3/2, 100%)",
    cloudColor: "#facc15",
    coreColor: "#a16207"
  }
};



// 平均結合解離エンタルピー (kJ/mol)
const BOND_ENTHALPY_TABLE = {
  "H-H:1": 436,
  "C-H:1": 413,
  "C-C:1": 348,
  "C-C:2": 614,
  "C-C:3": 839,
  "C-O:1": 358,
  "C-O:2": 799,
  "H-O:1": 463,
  "H-N:1": 391,
  "C-N:1": 305,
  "C-N:2": 615,
  "C-N:3": 891,
  "N-N:1": 163,
  "N-N:2": 418,
  "N-N:3": 945,
  "O-O:1": 146,
  "O-O:2": 498,
  "N-O:1": 201,
  "N-O:2": 607,
  "F-H:1": 568,
  "C-F:1": 485,
  "F-F:1": 159,
  "F-N:1": 272,
  "F-O:1": 190,
  "F-P:1": 490,
  "F-S:1": 327,
  "Cl-H:1": 431,
  "C-Cl:1": 328,
  "Cl-Cl:1": 243,
  "Cl-N:1": 200,
  "Cl-O:1": 203,
  "Cl-P:1": 319,
  "Cl-S:1": 253,
  "Br-H:1": 366,
  "Br-C:1": 276,
  "Br-Br:1": 193,
  "Br-P:1": 264,
  "Br-S:1": 218,
  "H-S:1": 347,
  "C-S:1": 259,
  "C-S:2": 536,
  "S-S:1": 266,
  "H-P:1": 322,
  "C-P:1": 264,
  "P-P:1": 201,
  "O-P:1": 335,
"O-P:2": 544,
  "O-S:1": 265,
  "O-S:2": 523,
  "H-I:1": 299,
  "C-I:1": 213,
  "I-I:1": 151,
  "H-Si:1": 318,
  "C-Si:1": 301,
  "O-Si:1": 452,
  "Si-Si:1": 222,
  "Cl-Si:1": 381,
  "F-Si:1": 565,
  "B-H:1": 389,
  "B-C:1": 372,
"B-O:1": 536,
  "B-F:1": 613,
  "B-Cl:1": 456,
  "Cl-Na:1": 412,
  "F-Na:1": 479,
  "H-Na:1": 186,
  "Na-O:1": 256,
  "Br-Mg:1": 318,
  "Cl-Mg:1": 318,
  "Mg-O:1": 363,
  "Mg-O:2": 363,
  "Al-Cl:1": 421,
  "Al-F:1": 664,
  "Al-O:1": 512,
 "Ca-Cl:1": 398,
  "Ca-O:1": 402,
  "Ca-O:2": 402,
  "C-Li:1": 215,
  "Cl-Li:1": 469,
  "F-Li:1": 577,
  "H-Li:1": 238,
  "Li-O:1": 341,
  "Br-K:1": 380,
  "Cl-K:1": 427,
  "F-K:1": 498,
  "H-K:1": 183,
  "I-K:1": 325,
  "K-O:1": 278,
  "C-Zn:1": 177,
  "Cl-Zn:1": 229,
  "F-Zn:1": 368,
  "O-Zn:1": 250,
  "O-Zn:2": 250,
  "S-Zn:1": 205,
  "S-Zn:2": 205,
  "Ag-Br:1": 293,
  "Ag-Cl:1": 314,
  "Ag-F:1": 354,
"Ag-I:1": 255,
  "Ag-O:1": 221,
  "Ag-S:1": 217,
  "C-Ti:1": 310,
  "Cl-Ti:1": 430,
  "F-Ti:1": 584,
  "H-Ti:1": 205,
  "O-Ti:1": 460,
  "O-Ti:2": 662,
  "S-Ti:1": 395,
  "C-Ni:1": 265,
  "Cl-Ni:1": 370,
  "F-Ni:1": 445,
  "H-Ni:1": 250,
  "Ni-O:1": 366,
  "Ni-O:2": 480,
  "Ni-S:1": 340,
  "C-Cu:1": 255,
  "Cl-Cu:1": 372,
  "Cu-F:1": 431,
  "Cu-H:1": 276,
  "Cu-O:1": 287,
  "Cu-O:2": 410,
"Cu-S:1": 275,
  "C-Fe:1": 280,
  "Cl-Fe:1": 340,
  "F-Fe:1": 447,
  "Fe-H:1": 157,
  "Fe-O:1": 409,
  "Fe-O:2": 480,
  "Fe-S:1": 322,
  "Fe-S:2": 390,
  "Au-C:1": 240,
  "Au-Cl:1": 280,
  "Au-F:1": 305,
  "Au-H:1": 292,
  "Au-I:1": 230,
  "Au-O:1": 223,
  "Au-S:1": 253
};


// 段階アンロック式・官能基ブロック定義（結合線視認性確保のため 2 GRID_PITCH = 64px 基準で配置）
const FUNCTIONAL_BLOCKS = {
  HYDROXYL: {
    id: "HYDROXYL",
    label: "-OH",
    name: "ヒドロキシ基",
    unlockBy: "H2O",
    anchorIndex: 0,
    atoms: [
      { el: "O", gx: 0, gy: 0 },
      { el: "H", gx: 2, gy: 0 }
    ],
    bonds: [
      [0, 1, 1]
    ]
  },
  METHYL: {
    id: "METHYL",
    label: "-CH3",
    name: "メチル基",
    unlockBy: "CH4",
    anchorIndex: 0,
    atoms: [
      { el: "C", gx: 0, gy: 0 },
      { el: "H", gx: 0, gy: -2 },
      { el: "H", gx: 2, gy: 0 },
      { el: "H", gx: 0, gy: 2 }
    ],
  bonds: [
      [0, 1, 1], [0, 2, 1], [0, 3, 1]
    ]
  },
  THIOL: {
    id: "THIOL",
    label: "-SH",
    name: "チオール基",
    unlockBy: "C3H7NO2S",
    anchorIndex: 0,
    atoms: [
      { el: "S", gx: 0, gy: 0 },
      { el: "H", gx: 2, gy: 0 }
    ],
    bonds: [
      [0, 1, 1]
    ]
  },
  ALDEHYDE: {
    id: "ALDEHYDE",
    label: "-CHO",
    name: "アルデヒド基",
    unlockBy: "CH4N2O",
    anchorIndex: 0,
    atoms: [
      { el: "C", gx: 0, gy: 0 },
      { el: "O", gx: 0, gy: -2 },
      { el: "H", gx: 2, gy: 0 }
    ],
    bonds: [
      [0, 1, 2], [0, 2, 1]
    ]
  },






  AMINO: {
    id: "AMINO",
    label: "-NH2",
    name: "アミノ基",
    unlockBy: "NH3",
    anchorIndex: 0,
    atoms: [
      { el: "N", gx: 0, gy: 0 },
      { el: "H", gx: 1, gy: -2 },
      { el: "H", gx: 1, gy: 2 }
    ],
    bonds: [
      [0, 1, 1], [0, 2, 1]
    ]
  },
  ETHYL: {
    id: "ETHYL",
    label: "-C2H5",
    name: "エチル基",
    unlockBy: "C2H6",
    anchorIndex: 0,
    atoms: [
      { el: "C", gx: 0, gy: 0 },
      { el: "H", gx: 0, gy: -2 },
      { el: "H", gx: 0, gy: 2 },
      { el: "C", gx: 2, gy: 0 },
      { el: "H", gx: 2, gy: -2 },
      { el: "H", gx: 2, gy: 2 },
      { el: "H", gx: 4, gy: 0 }
    ],
    bonds: [
      [0, 1, 1], [0, 2, 1], [0, 3, 1],
      [3, 4, 1], [3, 5, 1], [3, 6, 1]
    ]
  },
  CARBOXYL: {
    id: "CARBOXYL",
    label: "-COOH",
    name: "カルボキシ基",
    unlockBy: "HCOOH",
    anchorIndex: 0,
    atoms: [
      { el: "C", gx: 0, gy: 0 },
      { el: "O", gx: 0, gy: -2 },
      { el: "O", gx: 2, gy: 0 },
      { el: "H", gx: 2, gy: 2 }
    ],
    bonds: [
      [0, 1, 2], [0, 2, 1], [2, 3, 1]
    ]
  },
  PHENYL: {
    id: "PHENYL",
    label: "Ph-",
    name: "フェニル基(環)",
    unlockBy: "C3H6_CYCLOPROPANE",
    anchorIndex: 0,
    atoms: [
      { el: "C", gx: 0, gy: 0 },
      { el: "C", gx: 1, gy: -2 },
      { el: "C", gx: 3, gy: -2 },
      { el: "C", gx: 4, gy: 0 },
      { el: "C", gx: 3, gy: 2 },
      { el: "C", gx: 1, gy: 2 },
      { el: "H", gx: 0, gy: -4 },
      { el: "H", gx: 4, gy: -4 },
      { el: "H", gx: 6, gy: 0 },
      { el: "H", gx: 4, gy: 4 },
      { el: "H", gx: 0, gy: 4 }
    ],
    bonds: [
      [0, 1, 2], [1, 2, 1], [2, 3, 2],
      [3, 4, 1], [4, 5, 2], [5, 0, 1],
      [1, 6, 1], [2, 7, 1], [3, 8, 1],
      [4, 9, 1], [5, 10, 1]
    ]
  }
};


// ======================================================================
// 【第3章：状態管理・履歴システム (State & History Management)】
// 配置済み原子(atoms)、結合線(bonds)、履歴スタック、カメラ状態
// ======================================================================
const chemState = {
  atoms: [],
  bonds: [],
 nextAtomId: 1,
  nextBondId: 1,
selectedElements: new Set(),
  carbonMode: "SINGLE",
  elementModes: { C: "SINGLE", O: "SINGLE", N: "SINGLE", S: "SINGLE" },
  selectedBlocks: new Set(),
  unlockedBlocks: new Set(),
  zoom2D: 1.0,
  autoSnap: false,
  isEraseMode: false,  history: [],
  discoveredIds: new Set(),
  lastEvaluation: null,
inspector: {
    targetAtomId: null,
    visible: false,
    deepSpec: true,
    telemetry3D: false,
    animRunning: false
  },

drill: {
    active: false,
    type: "BASIC",
    level: 1,
    marathonCourse: "EVOLUTION",
    marathonIndex: 0,
    currentMission: null,
    showingAnswer: false,
    savedUserBonds: null
  },


  dragState: {
    activeAtomId: null,
    startX: 0,
    startY: 0,
    currX: 0,
    currY: 0,
    hasMoved: false
  }
};



const camera3D = {
  rotX: CHEM_ENV.DEFAULT_ROT_X,
  rotY: CHEM_ENV.DEFAULT_ROT_Y,
  zoom: 1.0,
  orbitRadius: CHEM_ENV.ORBIT_RADIUS_3D,
  autoRotate: false,
  isDragging: false
};

function saveSnapshot() {
  chemState.history.push({
    atoms: JSON.parse(JSON.stringify(chemState.atoms)),
    bonds: JSON.parse(JSON.stringify(chemState.bonds)),
    nextAtomId: chemState.nextAtomId,
    nextBondId: chemState.nextBondId
  });
  if (chemState.history.length > 30) chemState.history.shift();
}

function undoAction() {
  if (chemState.history.length === 0) return;
  const prev = chemState.history.pop();
  chemState.atoms = prev.atoms;
  chemState.bonds = prev.bonds;
  chemState.nextAtomId = prev.nextAtomId;
  chemState.nextBondId = prev.nextBondId;
  refreshSimulation();
}

function clearWorkspace(recordHistory = true) {
  if (recordHistory && chemState.atoms.length > 0) saveSnapshot();
  chemState.atoms.length = 0;
  chemState.bonds.length = 0;
  chemState.nextAtomId = 1;
  chemState.nextBondId = 1;
  refreshSimulation();
}

function snapToGrid(val) {
  return Math.round(val / CHEM_ENV.GRID_PITCH) * CHEM_ENV.GRID_PITCH;
}

function addAtom(type, x, y, recordHistory = true) {
  if (!ELEMENTS[type] || chemState.atoms.length >= CHEM_ENV.MAX_ATOMS) return null;
  if (recordHistory) saveSnapshot();
  const atom = {
    id: `A_${chemState.nextAtomId++}`,
    type,
    x: snapToGrid(x),
    y: snapToGrid(y)
  };
  chemState.atoms.push(atom);
  return atom;
}

function removeAtom(atomId) {
  saveSnapshot();
  chemState.atoms = chemState.atoms.filter(a => a.id !== atomId);
  chemState.bonds = chemState.bonds.filter(b => b.from !== atomId && b.to !== atomId);
}

function addOrCycleBond(fromId, toId) {
  if (fromId === toId) return;
  saveSnapshot();
  const existing = chemState.bonds.find(
    b => (b.from === fromId && b.to === toId) || (b.from === toId && b.to === fromId)
  );
  if (existing) {
    if (existing.order < 3) {
      existing.order += 1;
    } else {
      chemState.bonds = chemState.bonds.filter(b => b !== existing);
    }
    return;
  }
  chemState.bonds.push({
    id: `B_${chemState.nextBondId++}`,
    from: fromId,
    to: toId,
    order: 1
  });
}

function cycleBondByInstance(bond) {
  saveSnapshot();
  if (bond.order < 3) {
    bond.order += 1;
  } else {
    chemState.bonds = chemState.bonds.filter(b => b !== bond);
  }
}

function getRemainingValence(atom) {
  const maxVal = ELEMENTS[atom.type] ? ELEMENTS[atom.type].valence : 0;
  let used = 0;
  chemState.bonds.forEach(b => {
    if (b.from === atom.id || b.to === atom.id) used += (b.order || 1);
  });
  return maxVal - used;
}

function placeFunctionalBlock(blockId, x, y, targetHostAtom = null, skipSnapshot = false) {
  const block = FUNCTIONAL_BLOCKS[blockId];
  if (!block) return false;
  if (chemState.atoms.length + block.atoms.length > CHEM_ENV.MAX_ATOMS) return false;
  const pitch = CHEM_ENV.GRID_PITCH;
  let hostAtom = targetHostAtom;
  if (!hostAtom && chemState.autoSnap) {
    hostAtom = chemState.atoms.find(a => getRemainingValence(a) > 0 && Math.hypot(a.x - x, a.y - y) <= pitch * 1.6) || null;
  }

  let dirX = 1;
  let dirY = 0;
  let anchorX = snapToGrid(x);
  let anchorY = snapToGrid(y);

  if (hostAtom && chemState.autoSnap && getRemainingValence(hostAtom) > 0) {
    const candidates = [
      { dx: 1, dy: 0 },
      { dx: -1, dy: 0 },
      { dx: 0, dy: 1 },
      { dx: 0, dy: -1 }
    ];
    let bestCand = candidates[0];
    let bestClearance = -1;
    candidates.forEach(c => {
      const cx = hostAtom.x + c.dx * pitch * 2;
      const cy = hostAtom.y + c.dy * pitch * 2;
      const minD = chemState.atoms.reduce((m, a) => Math.min(m, Math.hypot(a.x - cx, a.y - cy)), 9999);
      if (minD > bestClearance) {
        bestClearance = minD;
        bestCand = c;
      }
    });
    dirX = bestCand.dx;
    dirY = bestCand.dy;
    anchorX = hostAtom.x + dirX * pitch * 2;
    anchorY = hostAtom.y + dirY * pitch * 2;
  }

 if (!skipSnapshot) saveSnapshot();
  const createdIds = block.atoms.map(spec => {
    const rotGx = dirX === 1 ? spec.gx : (dirX === -1 ? -spec.gx : -spec.gy);
    const rotGy = dirX === 1 ? spec.gy : (dirX === -1 ? -spec.gy : (dirY === 1 ? spec.gx : -spec.gx));
    const px = anchorX + rotGx * pitch;
    const py = anchorY + rotGy * pitch;
    const atom = {
      id: `A_${chemState.nextAtomId++}`,
      type: spec.el,
      x: snapToGrid(px),
      y: snapToGrid(py)
    };
    chemState.atoms.push(atom);
    return atom.id;
  });

  block.bonds.forEach(([fromIdx, toIdx, order]) => {
    chemState.bonds.push({
      id: `B_${chemState.nextBondId++}`,
      from: createdIds[fromIdx],
      to: createdIds[toIdx],
      order
    });
  });

  const anchorAtomId = createdIds[block.anchorIndex];
  if (hostAtom && chemState.autoSnap && getRemainingValence(hostAtom) > 0 && anchorAtomId) {
    chemState.bonds.push({
      id: `B_${chemState.nextBondId++}`,
      from: hostAtom.id,
      to: anchorAtomId,
      order: 1
    });
  }

if (anchorAtomId) {
    chemState.inspector.targetAtomId = anchorAtomId;
  }
  const maxGx = Math.max(...block.atoms.map(a => a.gx));
  return { placed: true, maxGx };
}

function placeCarbonHexRing(cx, cy, isAromatic) {
  const r = CHEM_ENV.GRID_PITCH * 2;
  const dx = Math.round(r * 0.866);
  const dy = Math.round(r * 0.5);
  const offsets = [
    { x: 0, y: -r },
    { x: dx, y: -dy },
    { x: dx, y: dy },
    { x: 0, y: r },
    { x: -dx, y: dy },
    { x: -dx, y: -dy }
  ];
  const ringAtoms = offsets.map(off => addAtom("C", cx + off.x, cy + off.y, false)).filter(Boolean);
  if (ringAtoms.length === 6) {
    for (let i = 0; i < 6; i++) {
      const next = (i + 1) % 6;
      const order = isAromatic && (i % 2 === 0) ? 2 : 1;
      chemState.bonds.push({
        id: `B_${chemState.nextBondId++}`,
        from: ringAtoms[i].id,
        to: ringAtoms[next].id,
        order
      });
    }
    chemState.inspector.targetAtomId = ringAtoms[0].id;
  }
}

function placeSelectedBatch(x, y) {
  const elList = Array.from(chemState.selectedElements);
  const blkList = Array.from(chemState.selectedBlocks).filter(id => Boolean(FUNCTIONAL_BLOCKS[id]));
  if (elList.length === 0 && blkList.length === 0) return false;

  const modes = chemState.elementModes || { C: "SINGLE", O: "SINGLE", N: "SINGLE", S: "SINGLE" };
  const elAtomsCount = elList.reduce((sum, sym) => {
    const mode = modes[sym] || "SINGLE";
    if (mode === "BENZENE" || mode === "CYCLOHEXANE") return sum + 6;
    if (mode.startsWith("BLOCK:")) {
      const blk = FUNCTIONAL_BLOCKS[mode.slice(6)];
      return sum + (blk ? blk.atoms.length : 1);
    }
    return sum + 1;
  }, 0);
  const blockAtomsCount = blkList.reduce((sum, id) => sum + FUNCTIONAL_BLOCKS[id].atoms.length, 0);
  if (chemState.atoms.length + elAtomsCount + blockAtomsCount > CHEM_ENV.MAX_ATOMS) return false;

  const pitch = CHEM_ENV.GRID_PITCH;
  const z = chemState.zoom2D || 1.0;
  const canvas = document.getElementById("canvas-2d");
  const maxW = canvas ? (canvas.width / z) - pitch * 2 : 700;
  const startX = snapToGrid(x);
  let currX = startX;
  let currY = snapToGrid(y);

  saveSnapshot();

  elList.forEach(sym => {
    const mode = modes[sym] || "SINGLE";
    if (mode === "BENZENE" || mode === "CYCLOHEXANE") {
      placeCarbonHexRing(currX, currY, mode === "BENZENE");
      currX += pitch * 5;
      if (currX > maxW) {
        currX = startX;
        currY += pitch * 5;
      }
    } else if (mode.startsWith("BLOCK:")) {
      const blkId = mode.slice(6);
      const res = placeFunctionalBlock(blkId, currX, currY, null, true);
      const spanCols = res && res.maxGx ? res.maxGx + 2 : 4;
      currX += spanCols * pitch;
      if (currX > maxW) {
        currX = startX;
        currY += pitch * 4;
      }
    } else {
      const atom = addAtom(sym, currX, currY, false);
      if (atom) chemState.inspector.targetAtomId = atom.id;
      currX += pitch * 2;
      if (currX > maxW) {
        currX = startX;
        currY += pitch * 3;
      }
    }
  });

  blkList.forEach(blkId => {
    const res = placeFunctionalBlock(blkId, currX, currY, null, true);
    const spanCols = res && res.maxGx ? res.maxGx + 2 : 4;
    currX += spanCols * pitch;
    if (currX > maxW) {
      currX = startX;
      currY += pitch * 4;
    }
  });

  return true;
}

function getMoleculeFeatureVector(mol) {
  const counts = {};
  mol.model3D.atoms.forEach(a => {
    counts[a.type] = (counts[a.type] || 0) + 1;
  });
  let single = 0;
  let double = 0;
  let triple = 0;
  mol.model3D.bonds.forEach(b => {
    if (b.order === 1) single++;
    else if (b.order === 2) double++;
    else if (b.order === 3) triple++;
  });
  const totalAtoms = mol.model3D.atoms.length;
  const totalBonds = mol.model3D.bonds.length;
  const hasRing = totalBonds >= totalAtoms;
  const formulaKey = Object.keys(counts).sort().map(k => `${k}${counts[k]}`).join("");
  return { counts, single, double, triple, totalAtoms, hasRing, formulaKey };
}

function buildMarathonSequence(course) {
  const items = MOLECULE_DB.map(mol => ({ mol, feat: getMoleculeFeatureVector(mol) }));
  if (items.length === 0) return [];

if (course === "FAMILY") {
    const getFunctionalGroupRank = (mol, feat) => {
      const c = feat.counts || {};
      const hasSpecial = Object.keys(c).some(el => !["C", "H", "O", "N"].includes(el));
      if (hasSpecial) return 8;

      // 無機分子・メタン等の最小基本分子
      if (!c.C || mol.id === "CO2" || (c.C === 1 && !c.O && !c.N)) return 1;

     // 原子と結合のつながりから官能基を判定
      const atoms = (mol.model3D && Array.isArray(mol.model3D.atoms)) ? mol.model3D.atoms : [];
      const bonds = (mol.model3D && Array.isArray(mol.model3D.bonds)) ? mol.model3D.bonds : [];
      const adj = new Map();

      atoms.forEach((a, idx) => {
        const key = a.id !== undefined ? a.id : idx;
        adj.set(key, { type: a.type, neighbors: [] });
      });
      bonds.forEach(b => {
        const n1 = adj.get(b.from);
        const n2 = adj.get(b.to);
        if (n1 && n2) {
          n1.neighbors.push({ type: n2.type, order: b.order || 1 });
          n2.neighbors.push({ type: n1.type, order: b.order || 1 });
        }
      });

      let hasCarboxylOrEster = false;
      let hasCarbonyl = false;
      let hasHydroxylOrEther = false;

      adj.forEach(info => {
        if (info.type === "C") {
          const doubleO = info.neighbors.some(nb => nb.type === "O" && nb.order === 2);
          const singleO = info.neighbors.some(nb => nb.type === "O" && nb.order === 1);
          if (doubleO && singleO) {
            hasCarboxylOrEster = true;
          } else if (doubleO) {
            hasCarbonyl = true;
          }
        } else if (info.type === "O") {
          const isSingleOnly = info.neighbors.every(nb => nb.order === 1);
          const bondedToH = info.neighbors.some(nb => nb.type === "H");
          const bondedToC = info.neighbors.some(nb => nb.type === "C");
          if (isSingleOnly && bondedToC && (bondedToH || info.neighbors.length >= 2)) {
            hasHydroxylOrEther = true;
          }
        }
      });

      if (c.N) return 7;
      if (hasCarboxylOrEster) return 6;
      if (hasCarbonyl) return 5;
      if (hasHydroxylOrEther) return 4;
      if (feat.hasRing) return 3;
      return 2;
    };

    return items
      .sort((a, b) => (getFunctionalGroupRank(a.mol, a.feat) - getFunctionalGroupRank(b.mol, b.feat)) || (a.feat.totalAtoms - b.feat.totalAtoms))
      .map(x => x.mol);
  }


 if (course === "ISOMER") {
    const groups = {};
    items.forEach(item => {
      const key = item.feat.formulaKey;
      if (!groups[key]) groups[key] = [];
      groups[key].push(item);
    });
    const isomerGroups = Object.values(groups)
      .filter(group => group.length > 1)
      .sort((a, b) => a[0].feat.totalAtoms - b[0].feat.totalAtoms);

  if (isomerGroups.length === 0) {
      return [...items]
        .sort((a, b) => a.feat.totalAtoms - b.feat.totalAtoms)
        .map(x => x.mol);
    }
    return isomerGroups.flat().map(x => x.mol);
  }

  if (course === "BIO") {
    const getBioScore = (mol, feat) => {
      const c = feat.counts || {};
      const hasN = (c.N || 0) > 0 ? 1 : 0;
      const hasO = (c.O || 0) > 0 ? 1 : 0;
      const hasSOrP = ((c.S || 0) + (c.P || 0)) > 0 ? 1 : 0;
      return (hasN * 4) + (hasO * 2) + (hasSOrP * 3) + (feat.totalAtoms * 0.1);
    };
    return [...items]
      .sort((a, b) => (getBioScore(b.mol, b.feat) - getBioScore(a.mol, a.feat)) || (a.feat.totalAtoms - b.feat.totalAtoms))
      .map(x => x.mol);
  }

  if (course === "HETERO") {
    const getHeteroScore = (feat) => {
      const c = feat.counts || {};
      const heteroTypes = Object.keys(c).filter(el => el !== "C" && el !== "H");
      const heteroCount = heteroTypes.reduce((sum, el) => sum + (c[el] || 0), 0);
      return (heteroTypes.length * 10) + heteroCount;
    };
    return [...items]
      .sort((a, b) => (getHeteroScore(b.feat) - getHeteroScore(a.feat)) || (a.feat.totalAtoms - b.feat.totalAtoms))
      .map(x => x.mol);
  }

if (course === "SCALE") {
    return [...items]
      .sort((a, b) => (a.feat.totalAtoms - b.feat.totalAtoms) || ((b.feat.hasRing ? 1 : 0) - (a.feat.hasRing ? 1 : 0)))
      .map(x => x.mol);
  }

  if (course === "FOOD") {
    const foodMatchers = [
      { nameKey: "安息香酸", formula: "C7H6O2" },
      { nameKey: "アスコルビン酸", formula: "C6H8O6" },
      { nameKey: "フマル酸", formula: "C4H4O4" },
      { nameKey: "クエン酸", formula: "C6H8O7" },
      { nameKey: "バニリン", formula: "C8H8O3" },
      { nameKey: "メントール", formula: "C10H20O" }
    ];
    const foodItems = items.filter(({ mol }) => {
      if (!mol) return false;
      const molName = String(mol.name || "");
      const molFormula = String(mol.formula || "");
      return foodMatchers.some(
        m => molName.includes(m.nameKey) || (m.formula && molFormula === m.formula)
      );
    });
    if (foodItems.length > 0) {
      return foodItems
        .sort((a, b) => a.feat.totalAtoms - b.feat.totalAtoms)
        .map(x => x.mol);
    }
  }

  const remaining = [...items].sort((a, b) => a.feat.totalAtoms - b.feat.totalAtoms);  const chain = [remaining.shift()];
  while (remaining.length > 0) {
    const curr = chain[chain.length - 1].feat;
    let bestIdx = 0;
    let bestDist = Infinity;
    for (let i = 0; i < remaining.length; i++) {
      const cand = remaining[i].feat;
      const allEls = new Set([...Object.keys(curr.counts), ...Object.keys(cand.counts)]);
      let elDiff = 0;
      allEls.forEach(el => {
        elDiff += Math.abs((curr.counts[el] || 0) - (cand.counts[el] || 0));
      });
      const bondDiff = Math.abs(curr.double - cand.double) * 1.5 + Math.abs(curr.triple - cand.triple) * 2;
      const ringPenalty = curr.hasRing === cand.hasRing ? 0 : 3;
      const sizeStepPenalty = cand.totalAtoms < curr.totalAtoms ? 2 : 0;
      const dist = elDiff + bondDiff + ringPenalty + sizeStepPenalty;
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = i;
      }
    }
    chain.push(remaining.splice(bestIdx, 1)[0]);
  }
  return chain.map(x => x.mol);
}

const DRILL_COURSE_LABELS = {
  EVOLUTION: "1:DERIV",
  FAMILY: "2:FUNC",
  ISOMER: "3:ISOMER",
  BIO: "4:BIO",
  HETERO: "5:HETERO",
  SCALE: "6:SCALE",
  FOOD: "7:FOOD"
};

// ハイブリッド・プログレッシブ分子ドリル動的生成エンジン (Lv.1 - Lv.5 / 応用コース)
function generateChemDrill(lv, viewW, viewH) {
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const isMarathon = chemState.drill.type === "MARATHON";
  let targetId = "";
  let targetMol = null;
  let marathonMeta = null;

  if (isMarathon) {
    const seq = buildMarathonSequence(chemState.drill.marathonCourse);
    const total = seq.length;
    const idx = ((chemState.drill.marathonIndex % total) + total) % total;
    targetMol = seq[idx];
    targetId = targetMol.id;
    marathonMeta = {
      index: idx + 1,
      total,
      courseName: DRILL_COURSE_LABELS[chemState.drill.marathonCourse] || DRILL_COURSE_LABELS.EVOLUTION
    };

 } else {
   const calcComplexityScore = (mol) => {
      const feat = getMoleculeFeatureVector(mol);
      const els = Object.keys(feat.counts);
      const hasHetero = els.some(el => !["C", "H", "O", "N"].includes(el));
      const bondWeight = feat.double * 1.5 + feat.triple * 2.5;
 const ringWeight = feat.hasRing ? 4.0 : 0;
      const diversityWeight = Math.max(0, els.length - 2) * 1.5 + (hasHetero ? 1.5 : 0);
      return feat.totalAtoms + bondWeight + ringWeight + diversityWeight;
    };

    const getAutoLevel = (score) => {
      if (score <= 5.5) return 1;
      if (score <= 9.5) return 2;
      if (score <= 15.0) return 3;
      if (score <= 23.0) return 4;
      return 5;
    };

    const buckets = { 1: [], 2: [], 3: [], 4: [], 5: [] };
    MOLECULE_DB.forEach(mol => {
      const assignedLv = getAutoLevel(calcComplexityScore(mol));
      buckets[assignedLv].push(mol);
    });

    const targetLv = Math.min(5, Math.max(1, Number(lv) || 1));
    let pool = buckets[targetLv];
    if (pool.length === 0) {
      pool = Object.values(buckets).find(arr => arr.length > 0) || MOLECULE_DB;
    }

    const prevId = chemState.drill.currentMission ? chemState.drill.currentMission.targetId : null;
    const filteredPool = pool.length > 1 ? pool.filter(m => m.id !== prevId) : pool;
    targetMol = pick(filteredPool);
    targetId = targetMol.id;
  }


// 中心間距離保証ロジック: 中規模分子はスクロール領域全体を活用して重なりを防止
  const pitch = CHEM_ENV.GRID_PITCH;
  const margin = 44;
  const isLargeMol = targetMol.model3D.atoms.length >= 8;
  const effectiveW = isLargeMol ? Math.min(CHEM_ENV.WORKSPACE_COLS * pitch, Math.max(viewW, 640)) : viewW;
  const effectiveH = isLargeMol ? Math.min(CHEM_ENV.WORKSPACE_ROWS * pitch, Math.max(viewH, 480)) : viewH;
  const usableW = Math.max(pitch * 4, effectiveW - margin * 2);
  const usableH = Math.max(pitch * 3, effectiveH - margin * 2);  const placedPositions = [];

  const allocateCell = () => {
    const distanceSteps = [92, 80, 68, 58];
    for (const minDist of distanceSteps) {
      for (let attempt = 0; attempt < 150; attempt++) {
        const rawX = margin + Math.random() * usableW;
        const rawY = margin + Math.random() * usableH;
        const x = snapToGrid(rawX);
        const y = snapToGrid(rawY);
        const isClear = placedPositions.every(p => Math.hypot(p.x - x, p.y - y) >= minDist);
        if (isClear) {
          placedPositions.push({ x, y });
          return { x, y };
        }
      }
    }
    const idx = placedPositions.length;
    const step = pitch * 2;
    const cols = Math.max(2, Math.floor(usableW / step));
    const fallback = {
      x: snapToGrid(margin + (idx % cols) * step),
      y: snapToGrid(margin + Math.floor(idx / cols) * step)
    };
    placedPositions.push(fallback);
    return fallback;
  };
const projected = targetMol.model3D.atoms.map(a => ({
    type: a.type,
    px: (a.x || 0) + (a.z || 0) * 0.35,
    py: (a.y || 0) - (a.z || 0) * 0.25
  }));
  let pMinX = Infinity, pMaxX = -Infinity, pMinY = Infinity, pMaxY = -Infinity;
  projected.forEach(p => {
    if (p.px < pMinX) pMinX = p.px;
    if (p.px > pMaxX) pMaxX = p.px;
    if (p.py < pMinY) pMinY = p.py;
    if (p.py > pMaxY) pMaxY = p.py;
  });
  const spanX = Math.max(0.5, pMaxX - pMinX);
  const spanY = Math.max(0.5, pMaxY - pMinY);
  const scale = Math.min((usableW * 0.7) / spanX, (usableH * 0.7) / spanY, 64);
  const midX = (pMinX + pMaxX) / 2;
  const midY = (pMinY + pMaxY) / 2;
  const centerX = margin + usableW / 2;
  const centerY = margin + usableH / 2;

  const atoms = targetMol.model3D.atoms.map((a, idx) => {
    const isSkeleton = a.type === "C";
    if (isLargeMol && isSkeleton) {
      const p = projected[idx];
      const px = snapToGrid(centerX + (p.px - midX) * scale);
      const py = snapToGrid(centerY + (p.py - midY) * scale);
      placedPositions.push({ x: px, y: py });
      return { id: `A_${idx + 1}`, type: a.type, x: px, y: py };
    } else {
      const pos = allocateCell();
      return { id: `A_${idx + 1}`, type: a.type, x: pos.x, y: pos.y };
    }
  });

  const answerBonds = targetMol.model3D.bonds.map((b, idx) => ({
    id: `B_ANS_${idx + 1}`,
    from: atoms[b.from].id,
    to: atoms[b.to].id,
    order: b.order
  }));

const isomerSwaps = {
    C2H5OH: "CH3OCH3",
    CH3OCH3: "C2H5OH",
    N_BUTANE: "ISOBUTANE",
    ISOBUTANE: "N_BUTANE",
    C3H6_PROPENE: "C3H6_CYCLOPROPANE",
    C3H6_CYCLOPROPANE: "C3H6_PROPENE"
  };

  let initialBonds = [];
  let modeLabel = "新規結線構築";
  let symptomHint = `指定された実在分子 [${targetMol.name}] を組み立てよ。`;

  const useFaultMode = isMarathon
    ? (atoms.length >= 10 && (marathonMeta.index % 2 === 0))
    : (lv >= 3);

  if (useFaultMode) {
    const effectiveLv = isMarathon ? 4 : lv;
    const baseModes = effectiveLv === 3
      ? ["UNDER_ORDER", "BYPASS_BOND"]
      : (effectiveLv === 4 ? ["ISOMER_REWIRE", "UNDER_ORDER", "MULTI_BREAK"] : ["ISOMER_REWIRE", "BYPASS_BOND", "UNDER_ORDER", "MULTI_BREAK"]);
    const faultModes = baseModes.filter(m => m !== "ISOMER_REWIRE" || Boolean(isomerSwaps[targetId]));
    const faultMode = pick(faultModes);

    if (faultMode === "ISOMER_REWIRE" && isomerSwaps[targetId]) {
      const wrongMol = MOLECULE_DB.find(m => m.id === isomerSwaps[targetId]);
     if (!wrongMol) {
        modeLabel = "新規結線構築";
        symptomHint = `指定された実在分子 [${targetMol.name}] を組み立てよ。`;
      } else {

      const typeBuckets = {};

      atoms.forEach(a => {
        if (!typeBuckets[a.type]) typeBuckets[a.type] = [];
        typeBuckets[a.type].push(a.id);
      });
      const wrongIdxToAtomId = wrongMol.model3D.atoms.map(wa => typeBuckets[wa.type].shift());
      initialBonds = wrongMol.model3D.bonds.map((wb, idx) => ({
        id: `B_ERR_${idx + 1}`,
        from: wrongIdxToAtomId[wb.from],
        to: wrongIdxToAtomId[wb.to],
        order: wb.order
      }));
    modeLabel = "異性体再配線診断";
      symptomHint = `原子価は一致しているが別の構造異性体に誤結線されている。結合を組み替えて [${targetMol.name}] へ修正せよ。`;
      }
    } else if (faultMode === "MULTI_BREAK" && answerBonds.length >= 10) {
      initialBonds = JSON.parse(JSON.stringify(answerBonds));
      let removed = 0;
      for (let i = initialBonds.length - 1; i >= 0 && removed < 2; i -= 3) {
        if (initialBonds[i].order === 1) {
          initialBonds.splice(i, 1);
          removed++;
        }
      }
      if (removed === 0) initialBonds.pop();
      modeLabel = "複数骨格破断修復";
      symptomHint = `骨格および官能基の結合線が複数欠落している。原子価の不足を特定し [${targetMol.name}] へ復旧せよ。`;
    } else if (faultMode === "UNDER_ORDER") {
      initialBonds = JSON.parse(JSON.stringify(answerBonds));
      const multiBond = initialBonds.find(b => b.order > 1);
      if (multiBond) {
        multiBond.order -= 1;
        modeLabel = "結合次数不全修復";
        symptomHint = `多重結合の次数不足により不安定状態になっている。手を補って [${targetMol.name}] へ復旧せよ。`;
      } else {
        initialBonds.pop();
        modeLabel = "結合欠損修復";
        symptomHint = `結合線が1本欠落している。不足経路を特定し [${targetMol.name}] へ復旧せよ。`;
      }
    } else {
      initialBonds = JSON.parse(JSON.stringify(answerBonds));
      for (let i = 0; i < atoms.length; i++) {
        let injected = false;
        for (let j = i + 1; j < atoms.length; j++) {
          const exists = initialBonds.some(
            b => (b.from === atoms[i].id && b.to === atoms[j].id) || (b.from === atoms[j].id && b.to === atoms[i].id)
          );
          if (!exists) {
            initialBonds.push({
              id: "B_FAULT_BYPASS",
              from: atoms[i].id,
              to: atoms[j].id,
              order: 1
            });
            injected = true;
            break;
          }
        }
        if (injected) break;
     }
      modeLabel = "過剰架橋バイパス診断";
      symptomHint = `余分なバイパス結合が混入し原子価が破綻している。不正な結合を除去し [${targetMol.name}] へ復旧せよ。`;
    }
  } else if (isLargeMol) {
    initialBonds = answerBonds.filter(b => {
      const fromType = atoms.find(a => a.id === b.from).type;
      const toType = atoms.find(a => a.id === b.to).type;
      return fromType === "C" && toType === "C";
    }).map(b => JSON.parse(JSON.stringify(b)));
    modeLabel = "官能基修飾（骨格完成済）";
    symptomHint = `炭素骨格が準備された。周囲の未結合パーツを正しい位置に結合し [${targetMol.name}] を完成させよ。`;
  }

  if (marathonMeta) {
    modeLabel = `[${marathonMeta.courseName} ${marathonMeta.index}/${marathonMeta.total}] ${modeLabel}`;
    symptomHint = `(${marathonMeta.index}/${marathonMeta.total}問目) ${symptomHint}`;
  }

  return {
    level: lv,
    targetId,
    targetMolecule: targetMol,
    modeLabel,
    symptomHint,
    atoms,
    initialBonds,
    answerBonds
  };
}

function startNewDrill(lv = chemState.drill.level) {
  const viewport = document.getElementById("canvas-2d-viewport");
  const canvas = document.getElementById("canvas-2d");
  const z = (typeof chemState !== "undefined" && chemState.zoom2D) ? chemState.zoom2D : 1.0;

  const logicalW = (typeof CHEM_ENV !== "undefined" && CHEM_ENV.GRID_PITCH && CHEM_ENV.WORKSPACE_COLS)
    ? CHEM_ENV.GRID_PITCH * CHEM_ENV.WORKSPACE_COLS
    : (canvas && canvas.width > 0 ? Math.round(canvas.width / z) : 960);
  const logicalH = (typeof CHEM_ENV !== "undefined" && CHEM_ENV.GRID_PITCH && CHEM_ENV.WORKSPACE_ROWS)
    ? CHEM_ENV.GRID_PITCH * CHEM_ENV.WORKSPACE_ROWS
    : (canvas && canvas.height > 0 ? Math.round(canvas.height / z) : 720);

  const viewW = (viewport && viewport.clientWidth > 0) ? viewport.clientWidth : Math.min(logicalW, 480);
  const viewH = (viewport && viewport.clientHeight > 0) ? viewport.clientHeight : Math.min(logicalH, 360);

  chemState.drill.active = true;
  chemState.drill.level = lv;
  chemState.drill.showingAnswer = false;
  chemState.drill.savedUserBonds = null;

  const mission = generateChemDrill(lv, viewW, viewH);
  chemState.drill.currentMission = mission;

  const rawAtoms = JSON.parse(JSON.stringify(mission.atoms));
  const centerX = logicalW * 0.5;
  const centerY = logicalH * 0.5;

  if (rawAtoms.length > 0) {
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    rawAtoms.forEach(a => {
      if (a.x < minX) minX = a.x;
      if (a.x > maxX) maxX = a.x;
      if (a.y < minY) minY = a.y;
      if (a.y > maxY) maxY = a.y;
    });
    const dx = centerX - (minX + maxX) * 0.5;
    const dy = centerY - (minY + maxY) * 0.5;
    rawAtoms.forEach(a => {
      const nx = a.x + dx;
      const ny = a.y + dy;
      if (chemState.autoSnap && typeof snapToGrid === "function") {
        a.x = snapToGrid(nx);
        a.y = snapToGrid(ny);
      } else {
        a.x = Math.round(nx);
        a.y = Math.round(ny);
      }
    });
  }

  chemState.atoms = rawAtoms;
  chemState.bonds = JSON.parse(JSON.stringify(mission.initialBonds));
  chemState.nextAtomId = chemState.atoms.length + 1;
  chemState.nextBondId = chemState.bonds.length + 1;
  chemState.history.length = 0;
  chemState.isEraseMode = false;

  syncDrillToolbarUI();
  refreshSimulation();

  if (viewport) {
    const curZ = (typeof chemState !== "undefined" && chemState.zoom2D) ? chemState.zoom2D : 1.0;
    viewport.scrollLeft = Math.max(0, Math.round(centerX * curZ - viewW * 0.5));
    viewport.scrollTop = Math.max(0, Math.round(centerY * curZ - viewH * 0.5));
  }
}
function toggleAnswerDisplay() {
  if (!chemState.drill.active || !chemState.drill.currentMission) return;
  const mission = chemState.drill.currentMission;

  if (!chemState.drill.showingAnswer) {
    chemState.drill.savedUserBonds = JSON.parse(JSON.stringify(chemState.bonds));
    chemState.bonds = JSON.parse(JSON.stringify(mission.answerBonds));
    chemState.drill.showingAnswer = true;
  } else {
    if (chemState.drill.savedUserBonds) {
      chemState.bonds = JSON.parse(JSON.stringify(chemState.drill.savedUserBonds));
    }
    chemState.drill.savedUserBonds = null;
    chemState.drill.showingAnswer = false;
  }

 syncDrillToolbarUI();
  refreshSimulation();
}

// 対象原子の結合前(ISOLATED) vs 結合後(BONDED) 量子・物理テレメトリ計算
function analyzeAtomQuantumState(atom) {
  const spec = QUANTUM_ELEMENT_SPECS[atom.type] || QUANTUM_ELEMENT_SPECS.C;
  const maxValence = ELEMENTS[atom.type] ? ELEMENTS[atom.type].valence : 4;
  const connectedBonds = chemState.bonds.filter(b => b.from === atom.id || b.to === atom.id);

  let usedValence = 0;
  let totalBondEnergy = 0;
  let deltaCharge = 0;
  let oxidationSum = 0;
  const neighbors = [];

  connectedBonds.forEach(b => {
    usedValence += b.order;
    const partnerId = b.from === atom.id ? b.to : b.from;
    const partner = chemState.atoms.find(a => a.id === partnerId);
    if (partner) {
      const pSpec = QUANTUM_ELEMENT_SPECS[partner.type] || QUANTUM_ELEMENT_SPECS.C;
      const pair = [atom.type, partner.type].sort().join("-");
      const enthalpy = BOND_ENTHALPY_TABLE[`${pair}:${b.order}`] || 300;
      totalBondEnergy += enthalpy;

      const enDiff = pSpec.paulingEN - spec.paulingEN;
      deltaCharge += enDiff * 0.14 * b.order;
      if (Math.abs(enDiff) > 0.05) {
        oxidationSum += (enDiff > 0 ? 1 : -1) * b.order;
      }

      const angleRad = Math.atan2(partner.y - atom.y, partner.x - atom.x);
      const bondDistPm = spec.covalentRadius + pSpec.covalentRadius - (b.order - 1) * 11;
      neighbors.push({
        id: partner.id,
        type: partner.type,
        order: b.order,
        enthalpy,
        bondDistPm,
        angleRad
      });
    }
  });

  const isBonded = usedValence > 0;
  const ownNonBonding = Math.max(0, spec.valenceElectrons - usedValence);
  const lonePairs = isBonded ? Math.floor(ownNonBonding / 2) : Math.floor(spec.valenceElectrons / 2);
  const totalShellElectrons = isBonded ? Math.min(spec.targetOctet + 2, spec.valenceElectrons + usedValence) : spec.valenceElectrons;
  const formalCharge = spec.valenceElectrons - usedValence - ownNonBonding;
  const coordination = neighbors.length;
  const stericNumber = isBonded ? (coordination + lonePairs) : 0;
const nShell = spec.shellCount || (spec.z === 1 ? 1 : 2);
  const closedCoreTag = nShell === 1 ? "[He-Core]" : (nShell === 2 ? "[Ne-Core]" : (nShell === 3 ? "[Ar-Core]" : (nShell === 4 ? "[Kr-Core]" : "[Xe-Core]")));

  let hybridization = "ATOMIC (Unmixed)";
  let vseprCode = "AX0 (Spherical)";
  let idealAngle = "N/A (Isotropic)";
  let bondedConfig = spec.baseConfig;

  if (isBonded) {
    if (nShell === 1) {
      hybridization = "1s Sigma Overlap";
      vseprCode = "AX1 (Terminal)";
      idealAngle = "180.0 deg (Linear Axis)";
      bondedConfig = `1s2 ${closedCoreTag}`;
    } else if (stericNumber >= 4) {
      hybridization = "sp3 Hybrid";
      vseprCode = lonePairs === 0 ? "AX4 (Tetrahedral)" : (lonePairs === 1 ? "AX3E (Trigonal Pyramidal)" : "AX2E2 (Bent)");
      idealAngle = lonePairs === 0 ? "109.5 deg" : (lonePairs === 1 ? "107.0 deg" : "104.5 deg");
      bondedConfig = `(sp3)^${Math.min(8, totalShellElectrons)} ${closedCoreTag}`;
    } else if (stericNumber === 3) {
      hybridization = `sp2 Hybrid + ${nShell}p(pi)`;
      vseprCode = lonePairs === 0 ? "AX3 (Trigonal Planar)" : "AX2E (Bent)";
      idealAngle = lonePairs === 0 ? "120.0 deg" : "117.5 deg";
      bondedConfig = `(sp2)^6 (${nShell}p)^2 [Pi-System]`;
    } else {
      hybridization = `sp Hybrid + 2x${nShell}p(pi)`;
      vseprCode = lonePairs === 0 ? "AX2 (Linear)" : "AXE (Linear)";
      idealAngle = "180.0 deg";
      bondedConfig = `(sp)^4 (${nShell}p)^4 [Triple/Cumulene]`;
    }
  }

  let stabilityLabel = "ISOLATED RADICAL";
  if (usedValence === maxValence) {
    stabilityLabel = "OCTET CLOSED [STABLE]";
  } else if (usedValence > maxValence) {
    stabilityLabel = "HYPERVALENT OVERFLOW [ERR]";
  } else if (isBonded) {
    stabilityLabel = `UNSATURATED (-${maxValence - usedValence} HAND)`;
  }

  return {
    atom,
    spec,
    maxValence,
    usedValence,
    isBonded,
    ownNonBonding,
    lonePairs,
    totalShellElectrons,
    formalCharge,
    deltaCharge,
    oxidationSum,
    totalBondEnergy,
    coordination,
    stericNumber,
    hybridization,
    vseprCode,
    idealAngle,
    bondedConfig,
    stabilityLabel,
    neighbors
  };
}

// 量子確率雲（多殻K/L/M/N対応・ガウス減衰ミスト）リアルタイムCanvas描画ループ
function renderQuantumProbabilityCloud() {
  const canvas = document.getElementById("quantum-cloud-canvas");
  if (!canvas || !chemState.inspector.visible) return;
  const ctx = canvas.getContext("2d");
  const w = canvas.width;
  const h = canvas.height;
  const cx = w / 2;
  const cy = h / 2;

  // 滑らかな残像減衰でミストの連続性を維持
  ctx.fillStyle = "rgba(2, 6, 23, 0.28)";
  ctx.fillRect(0, 0, w, h);

  // 極薄テレメトリ十字軸
  ctx.strokeStyle = "rgba(56, 189, 248, 0.11)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(0, cy);
  ctx.lineTo(w, cy);
  ctx.moveTo(cx, 0);
  ctx.lineTo(cx, h);
  ctx.stroke();

  const targetAtom = chemState.atoms.find(a => a.id === chemState.inspector.targetAtomId) || chemState.atoms[0];
  if (!targetAtom) {
    ctx.fillStyle = "#475569";
    ctx.font = "10px monospace";
    ctx.textAlign = "center";
    ctx.fillText("NO TARGET", cx, cy + 3);
    return;
  }

  const q = analyzeAtomQuantumState(targetAtom);
  const gauss = () => ((Math.random() + Math.random() + Math.random() + Math.random() - 2) * 1.414);
  const nShell = q.spec.shellCount || (q.spec.z === 1 ? 1 : 2);
  // 共有結合半径に比例した外殻確率雲スケール（Zero Hardcoding）
  const scaleR = Math.min(33, Math.max(14, 9.5 + q.spec.covalentRadius * 0.18));

  // 1. 多層内殻ミスト（K殻=1層目, L殻=2層目, M殻=3層目）
  const innerShellCount = Math.max(0, nShell - 1);
  const innerPalette = ["#94a3b8", "#64748b", "#475569"];
  for (let sIdx = 0; sIdx < innerShellCount; sIdx++) {
    const shellSigma = 5.2 + sIdx * 4.4;
    const dotCount = 30 + sIdx * 16;
    ctx.fillStyle = innerPalette[sIdx % innerPalette.length];
    for (let i = 0; i < dotCount; i++) {
      const r = Math.abs(gauss()) * shellSigma;
      const theta = Math.random() * Math.PI * 2;
      const fade = Math.exp(-r / (shellSigma * 1.45));
      ctx.globalAlpha = fade * (0.68 - sIdx * 0.14);
      ctx.fillRect(cx + Math.cos(theta) * r, cy + Math.sin(theta) * r, 1.1, 1.1);
    }
  }

  if (!q.isBonded) {
    // 2A. 結合前（孤立状態）: 最外殻s軌道ミスト
    const sDots = nShell === 1 ? 110 : 75;
    for (let i = 0; i < sDots; i++) {
      const r = Math.abs(gauss()) * scaleR;
      const theta = Math.random() * Math.PI * 2;
      const fade = Math.exp(-r / (scaleR * 1.25));
      ctx.fillStyle = q.spec.cloudColor;
      ctx.globalAlpha = fade * (0.25 + Math.random() * 0.55);
      ctx.fillRect(cx + Math.cos(theta) * r, cy + Math.sin(theta) * r, 1.15, 1.15);
    }

    // 最外殻pオービタル（フントの規則に基づく不対電子ローブと既ペア電子ローブの自動算出）
    if (nShell > 1) {
      const pElectrons = Math.max(0, q.spec.valenceElectrons - 2);
      const maxPOrbitals = 3;
      const activeLobes = Math.min(maxPOrbitals, pElectrons);
      const pairedLobes = Math.max(0, pElectrons - maxPOrbitals);

      const lobes = [];
      for (let idx = 0; idx < activeLobes; idx++) {
        lobes.push({
          angle: (idx * Math.PI) / activeLobes,
          paired: idx < pairedLobes
        });
      }

      const pDots = pElectrons * 34;
      for (let i = 0; i < pDots; i++) {
        const lobe = lobes[i % lobes.length];
        const sign = Math.random() < 0.5 ? 1 : -1;
        const peakBase = scaleR * 0.66;
        const radialPeak = peakBase + Math.abs(gauss()) * (scaleR * 0.42);
        const angSpread = gauss() * (lobe.paired ? 0.34 : 0.25);
        const angle = lobe.angle + (sign > 0 ? 0 : Math.PI) + angSpread;

        const radialFade = Math.exp(-Math.max(0, radialPeak - peakBase) / (scaleR * 0.78));
        const angFade = Math.exp(-(angSpread * angSpread) / 0.14);
        ctx.fillStyle = lobe.paired ? "#fbbf24" : "#34d399";
        ctx.globalAlpha = radialFade * angFade * (lobe.paired ? 0.85 : 0.62);
        ctx.fillRect(cx + Math.cos(angle) * radialPeak, cy + Math.sin(angle) * radialPeak, 1.15, 1.15);
      }
    }
  } else {
    // 2B. 結合後（分子内状態）: 結合軸方向へ減衰しながら伸びる共有電子対ミスト
    q.neighbors.forEach(nb => {
      const sigmaDots = 70 * nb.order;
      for (let i = 0; i < sigmaDots; i++) {
        const dist = 7 + Math.abs(gauss()) * (scaleR * 0.92);
        const latSigma = nb.order === 1 ? 3.4 : 5.6;
        const lateral = gauss() * latSigma;
        const perpAngle = nb.angleRad + Math.PI / 2;
        const px = cx + Math.cos(nb.angleRad) * dist + Math.cos(perpAngle) * lateral;
        const py = cy + Math.sin(nb.angleRad) * dist + Math.sin(perpAngle) * lateral;

        const distFade = Math.exp(-Math.max(0, dist - 10) / 26);
        const latFade = Math.exp(-(lateral * lateral) / (2 * latSigma * latSigma));
        const isPiRegion = nb.order > 1 && Math.abs(lateral) > 3.2;

        ctx.fillStyle = isPiRegion ? "#a855f7" : "#22d3ee";
        ctx.globalAlpha = distFade * latFade * (0.35 + Math.random() * 0.65);
        ctx.fillRect(px, py, 1.2, 1.2);
      }
    });

    // 非共有電子対（ローンペア）のガウス減衰ミスト
    if (q.lonePairs > 0) {
      const avgAngle = q.neighbors.reduce((acc, n) => acc + n.angleRad, 0) / Math.max(1, q.neighbors.length);
      for (let lp = 0; lp < q.lonePairs; lp++) {
        const offset = q.lonePairs === 1
          ? Math.PI
          : (Math.PI * 0.65 + (lp / Math.max(1, q.lonePairs - 1)) * Math.PI * 0.7);
        const lpAngle = avgAngle + offset;
        for (let i = 0; i < 50; i++) {
          const dist = 10 + Math.abs(gauss()) * (scaleR * 0.42);
          const angSpread = gauss() * 0.32;
          const px = cx + Math.cos(lpAngle + angSpread) * dist;
          const py = cy + Math.sin(lpAngle + angSpread) * dist;

          const fade = Math.exp(-Math.max(0, dist - 10) / 14) * Math.exp(-(angSpread * angSpread) / 0.18);
          ctx.fillStyle = "#fbbf24";
          ctx.globalAlpha = fade * (0.3 + Math.random() * 0.65);
          ctx.fillRect(px, py, 1.15, 1.15);
        }
      }
    }
  }

  ctx.globalAlpha = 1.0;

  // 中心の原子核コア描画
  const coreRadius = Math.min(7.5, Math.max(4.2, 3.6 + nShell * 0.95));
  ctx.fillStyle = q.spec.coreColor;
  ctx.beginPath();
  ctx.arc(cx, cy, coreRadius, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#e2e8f0";
  ctx.lineWidth = 1;
  ctx.stroke();
}



function renderInspectorCalloutLine() {
  const canvas2d = document.getElementById("canvas-2d");
  const host = document.getElementById("puzzle-stage") || (canvas2d ? canvas2d.parentElement : null);
  const hud = document.getElementById("quantum-inspector-hud");
  if (!canvas2d || !host || !hud) return;
  if (getComputedStyle(host).position === "static") {
    host.style.position = "relative";
  }

  let overlay = document.getElementById("inspector-callout-canvas");
  if (!overlay) {
    overlay = document.createElement("canvas");
    overlay.id = "inspector-callout-canvas";
    host.appendChild(overlay);
  }
  overlay.style.cssText = "position:absolute; left:0; top:0; width:100%; height:100%; margin:0; padding:0; background:transparent !important; background-color:transparent !important; pointer-events:none; z-index:35;";


  const hostW = host.clientWidth;
  const hostH = host.clientHeight;
  if (hostW === 0 || hostH === 0) return;
  if (overlay.width !== hostW || overlay.height !== hostH) {
    overlay.width = hostW;
    overlay.height = hostH;
  }

  const ctx = overlay.getContext("2d");
  ctx.clearRect(0, 0, hostW, hostH);

  if (!chemState.inspector || !chemState.inspector.visible) return;
  const targetAtom = chemState.atoms.find(a => a.id === chemState.inspector.targetAtomId);
  if (!targetAtom) return;

const hostRect = host.getBoundingClientRect();
  const cRect = canvas2d.getBoundingClientRect();
  const hRect = hud.getBoundingClientRect();
  if (hRect.width === 0 || hRect.height === 0) return;

  const z = chemState.zoom2D || 1.0;
  const scaleX = (cRect.width / (canvas2d.width || 1)) * z;
  const scaleY = (cRect.height / (canvas2d.height || 1)) * z;
  const ax = (cRect.left - hostRect.left) + targetAtom.x * scaleX;
  const ay = (cRect.top - hostRect.top) + targetAtom.y * scaleY;

  const hudLeft = hRect.left - hostRect.left;
  const hudTop = hRect.top - hostRect.top;
  const hudRight = hudLeft + hRect.width;
  const hudBottom = hudTop + hRect.height;

// 接続先は常にHUDの左辺とし、最終区間が水平に繋がるエルボー座標を算出
  const tx = hudLeft;
  const ty = Math.max(hudTop + 18, Math.min(hudBottom - 18, ay));
  const minHorizontal = 28;
  const diagX = ax + Math.abs(ty - ay);
  const ex = Math.min(tx - minHorizontal, diagX);
  const ey = ty;

  const reticleR = 25;
  ctx.save();
  ctx.strokeStyle = "rgba(34, 211, 238, 0.85)";
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.arc(ax, ay, reticleR, 0, Math.PI * 2);
  ctx.stroke();

  const angle = Math.atan2(ey - ay, ex - ax);
  const sx = ax + Math.cos(angle) * reticleR;
  const sy = ay + Math.sin(angle) * reticleR;

  ctx.strokeStyle = "#22d3ee";
  ctx.lineWidth = 1.4;
  ctx.shadowColor = "rgba(34, 211, 238, 0.65)";
  ctx.shadowBlur = 6;
  ctx.beginPath();
  ctx.moveTo(sx, sy);
  ctx.lineTo(ex, ey);
  ctx.lineTo(tx, ty);
  ctx.stroke();

  ctx.fillStyle = "#34d399";
  ctx.beginPath();
  ctx.arc(tx, ty, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function startQuantumCloudLoop() {
  if (chemState.inspector.animRunning) return;
  chemState.inspector.animRunning = true;
  const tick = () => {
    renderQuantumProbabilityCloud();
    renderInspectorCalloutLine();
    if (chemState.lastEvaluation && chemState.lastEvaluation.status === "STABLE_MATCH") {
      if (camera3D.autoRotate && !camera3D.isDragging) {
        camera3D.rotY = (camera3D.rotY + CHEM_ENV.AUTO_ROTATE_SPEED) % (Math.PI * 2);
      }
      render3DViewer();
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}


// ======================================================================
// 【第4章：グラフ指紋解析 ＆ 化学構造判定コア (Graph Topology & Chemistry Core)】
// ======================================================================
function evaluateMoleculeState() {
  const atoms = chemState.atoms;
  const bonds = chemState.bonds;

  if (atoms.length === 0) {
    return {
      status: "EMPTY",
      message: "元素ボタンを選び、2Dキャンバスをタップして原子を配置してください。",
      atomDiagnostics: []
    };
  }

  const adjMap = new Map();
  const usedValenceMap = new Map();
  atoms.forEach(a => {
    adjMap.set(a.id, []);
    usedValenceMap.set(a.id, 0);
  });

  bonds.forEach(b => {
    const atomA = atoms.find(a => a.id === b.from);
    const atomB = atoms.find(a => a.id === b.to);
    if (!atomA || !atomB) return;
    const order = b.order || 1;
    usedValenceMap.set(atomA.id, usedValenceMap.get(atomA.id) + order);
    usedValenceMap.set(atomB.id, usedValenceMap.get(atomB.id) + order);
    adjMap.get(atomA.id).push({ neighborType: atomB.type, order });
    adjMap.get(atomB.id).push({ neighborType: atomA.type, order });
  });

  const atomDiagnostics = atoms.map(a => {
    const maxValence = ELEMENTS[a.type].valence;
    const usedValence = usedValenceMap.get(a.id);
    const diff = maxValence - usedValence;
    return {
      id: a.id,
      type: a.type,
      usedValence,
      maxValence,
      state: diff === 0 ? "OK" : (diff > 0 ? "INCOMPLETE" : "OVERFLOW")
    };
  });

  if (atomDiagnostics.some(d => d.state !== "OK")) {
    return {
      status: "UNSTABLE",
      message: "結合の手の数(原子価)が過不足している原子があります。すべての手の数を合わせてください。",
      atomDiagnostics
    };
  }

  const visited = new Set([atoms[0].id]);
  const queue = [atoms[0].id];
  const neighborIdsMap = new Map();
  atoms.forEach(a => neighborIdsMap.set(a.id, []));
  bonds.forEach(b => {
    neighborIdsMap.get(b.from).push(b.to);
    neighborIdsMap.get(b.to).push(b.from);
  });

  while (queue.length > 0) {
    const curr = queue.shift();
    for (const nxt of neighborIdsMap.get(curr)) {
      if (!visited.has(nxt)) {
        visited.add(nxt);
        queue.push(nxt);
      }
    }
  }

  if (visited.size !== atoms.length) {
    return {
      status: "DISCONNECTED",
      message: "離ればなれの原子グループがあります。1つの分子に繋げてください。",
      atomDiagnostics
    };
  }

  const atomDescriptors = atoms.map(a => {
    const neighbors = adjMap.get(a.id)
      .map(n => `${n.neighborType}-${n.order}`)
      .sort()
      .join(",");
    return `${a.type}(${neighbors})`;
  });
const signature = atomDescriptors.sort().join("|");

 const matchedMolecule = typeof resolveMoleculeBySignature === "function"
    ? resolveMoleculeBySignature(signature, atoms, bonds)
    : MOLECULE_DB.find(m => m.signature === signature);
if (!matchedMolecule) {
    console.log("[CHMISIM] actual signature:", signature);

  const unlistedMol = buildUnlistedMolecule(atoms, bonds, signature);
    const descText = unlistedMol.desc ? `\n${unlistedMol.desc}` : "";
    if (unlistedMol.isIsovalentAnalog) {
      return {
        status: "STABLE_MATCH",
        isUnlisted: true,
        isIsovalentAnalog: true,
        signature,
        molecule: unlistedMol,
        message: `同価置換モデルを同定: [${unlistedMol.formula}] (母体: ${unlistedMol.baseName} [${unlistedMol.baseFormula}] / 置換: ${unlistedMol.swapMapText})${descText}`,
        atomDiagnostics
      };
    }
    return {
      status: "STABLE_MATCH",
      isUnlisted: true,
      signature,
      molecule: unlistedMol,
      message: `UNLISTED_STABLE: 既知アーカイブに該当なし。未知の安定分子 [${unlistedMol.formula}] を観測。${descText}`,
      atomDiagnostics
    };
  }

chemState.discoveredIds.add(matchedMolecule.id);
  const newlyUnlocked = [];
  Object.values(FUNCTIONAL_BLOCKS).forEach(blk => {
    if (blk.unlockBy === matchedMolecule.id && !chemState.unlockedBlocks.has(blk.id)) {
      chemState.unlockedBlocks.add(blk.id);
      newlyUnlocked.push(`${blk.name}(${blk.label})`);
    }
  });
const unlockNotice = newlyUnlocked.length > 0 ? ` | ブロック解放: ${newlyUnlocked.join(", ")}` : "";
  const geoText = matchedMolecule.geometry ? ` / 骨格: ${matchedMolecule.geometry}` : "";
  const descText = matchedMolecule.desc ? `\n${matchedMolecule.desc}` : "";

  return {
    status: "STABLE_MATCH",
    signature,
    molecule: matchedMolecule,
    message: `分子構造を同定: ${matchedMolecule.name} [${matchedMolecule.formula}]${geoText}${unlockNotice}${descText}`,
    atomDiagnostics
  };

}


// 辞書未登録の安定分子に対する組成式・立体構造・3D量子モデルの自動生成
function buildUnlistedMolecule(atoms, bonds, signature) {
  // 1. ヒル方式（Hill System）による組成式生成
  const counts = {};
  atoms.forEach(a => {
    counts[a.type] = (counts[a.type] || 0) + 1;
  });
  let orderedSymbols = [];
  if (counts.C) {
    orderedSymbols.push("C");
    if (counts.H) orderedSymbols.push("H");
    Object.keys(counts)
      .filter(s => s !== "C" && s !== "H")
      .sort()
      .forEach(s => orderedSymbols.push(s));
  } else {
    orderedSymbols = Object.keys(counts).sort();
  }
  const formula = orderedSymbols.map(s => s + (counts[s] > 1 ? counts[s] : "")).join("");

  // 2. インデックス変換と隣接リスト構築
  const idToIndex = new Map();
  atoms.forEach((a, i) => idToIndex.set(a.id, i));
  const n = atoms.length;
  const modelBonds = bonds.map(b => ({
    from: idToIndex.get(b.from),
    to: idToIndex.get(b.to),
    order: b.order || 1
  }));

  const adj = Array.from({ length: n }, () => []);
  const usedVal = new Array(n).fill(0);
  modelBonds.forEach(b => {
    adj[b.from].push({ to: b.to, order: b.order });
    adj[b.to].push({ to: b.from, order: b.order });
    usedVal[b.from] += b.order;
    usedVal[b.to] += b.order;
  });

  // 3. 2D配置を基準にZ軸の立体オフセットを付与して初期3D座標を生成
  const cx2d = atoms.reduce((s, a) => s + a.x, 0) / n;
  const cy2d = atoms.reduce((s, a) => s + a.y, 0) / n;
  const coords = atoms.map((a, idx) => {
    const qSpec = QUANTUM_ELEMENT_SPECS[a.type] || { valenceElectrons: 4 };
    const lp = Math.max(0, Math.floor((qSpec.valenceElectrons - usedVal[idx]) / 2));
    const steric = adj[idx].length + lp;
    const zJitter = steric >= 4 ? ((idx % 2 === 0 ? 1 : -1) * 0.45) : ((idx % 3 - 1) * 0.18);
    return {
      x: (a.x - cx2d) * 0.016,
      y: (a.y - cy2d) * 0.016,
      z: zJitter
    };
  });

  // 4. 共有結合半径に基づく結合長保持 ＋ 非結合原子間のVSEPR立体反発緩和
  const targetLengths = modelBonds.map(b => {
    const r1 = (QUANTUM_ELEMENT_SPECS[atoms[b.from].type] || { covalentRadius: 75 }).covalentRadius;
    const r2 = (QUANTUM_ELEMENT_SPECS[atoms[b.to].type] || { covalentRadius: 75 }).covalentRadius;
    return ((r1 + r2) - (b.order - 1) * 12) * 0.0095;
  });

  for (let step = 0; step < 40; step++) {
    const forces = Array.from({ length: n }, () => ({ x: 0, y: 0, z: 0 }));

    // 結合バネ力（目標結合長へ収束）
    modelBonds.forEach((b, bIdx) => {
      const p1 = coords[b.from];
      const p2 = coords[b.to];
      const dx = p2.x - p1.x;
      const dy = p2.y - p1.y;
      const dz = p2.z - p1.z;
      const dist = Math.hypot(dx, dy, dz) || 0.001;
      const diff = (dist - targetLengths[bIdx]) * 0.28;
      const fx = (dx / dist) * diff;
      const fy = (dy / dist) * diff;
      const fz = (dz / dist) * diff;
      forces[b.from].x += fx; forces[b.from].y += fy; forces[b.from].z += fz;
      forces[b.to].x -= fx;   forces[b.to].y -= fy;   forces[b.to].z -= fz;
    });

    // 全原子ペア間の立体反発力（結合角の確保と重なり防止）
    for (let i = 0; i < n; i++) {
      for (let j = i + 1; j < n; j++) {
        const p1 = coords[i];
        const p2 = coords[j];
        let dx = p2.x - p1.x;
        let dy = p2.y - p1.y;
        let dz = p2.z - p1.z;
        const dist = Math.hypot(dx, dy, dz) || 0.001;
        if (dist < 2.2) {
          const rep = 0.09 / (dist * dist + 0.15);
          const fx = (dx / dist) * rep;
          const fy = (dy / dist) * rep;
          const fz = (dz / dist) * rep;
          forces[i].x -= fx; forces[i].y -= fy; forces[i].z -= fz;
          forces[j].x += fx; forces[j].y += fy; forces[j].z += fz;
        }
      }
    }

    for (let i = 0; i < n; i++) {
      coords[i].x += forces[i].x;
      coords[i].y += forces[i].y;
      coords[i].z += forces[i].z;
    }
  }

  // 重心を原点(0, 0, 0)へ正規化
  const gx = coords.reduce((s, c) => s + c.x, 0) / n;
  const gy = coords.reduce((s, c) => s + c.y, 0) / n;
  const gz = coords.reduce((s, c) => s + c.z, 0) / n;

  const modelAtoms = atoms.map((a, i) => ({
    type: a.type,
    x: Number((coords[i].x - gx).toFixed(3)),
    y: Number((coords[i].y - gy).toFixed(3)),
    z: Number((coords[i].z - gz).toFixed(3))
  }));

const stability = analyzeBondStability(atoms, bonds);
  let dynamicDesc = "";
  if (stability.tier === "TRANSIENT") {
    dynamicDesc = `既知アーカイブに該当記録はなく、内部に極めて脆い ${stability.weakestLabel} 結合（${stability.weakestBde} kJ/mol）を抱えている。現実の自然界では室温の熱運動すら耐えられず、極低温下や上層大気で一瞬だけ観測される過渡的な超不安定分子だ。`;
  } else if (stability.tier === "FRAGILE") {
    dynamicDesc = `既知アーカイブには未登録の分子だ。原子価は閉じているが、最も弱い ${stability.weakestLabel} 結合（${stability.weakestBde} kJ/mol）が熱や光による開裂のボトルネックとなり、反応性の高い不安定種として振る舞う。`;
  } else if (stability.tier === "RIGID") {
    dynamicDesc = `既知アーカイブには未登録だが、全結合が ${stability.weakestBde} kJ/mol 以上の強固な共有結合で組まれている。熱力学的なエネルギーの谷が深く、一度生成されれば安定して存在し得る頑丈な構造だ。`;
  } else {
    dynamicDesc = `既知アーカイブには未登録だが、全原子の価電子軌道は破綻なく閉殻している。最弱の ${stability.weakestLabel} 結合（${stability.weakestBde} kJ/mol）を起点に反応し得る、自然界の化学空間に潜む名もなき分子だ。`;
  }

const analogMatch = findIsovalentTemplateMatch(atoms, modelBonds);
  if (analogMatch) {
    const { templateMol, templateToUserIdx, swapMapText, changedCount } = analogMatch;
    const tAtoms = templateMol.model3D.atoms;
    const tBonds = templateMol.model3D.bonds;

    const inheritedCoords = new Array(n);
    for (let tIdx = 0; tIdx < n; tIdx++) {
      const uIdx = templateToUserIdx[tIdx];
      const ta = tAtoms[tIdx];
      inheritedCoords[uIdx] = { x: ta.x || 0, y: ta.y || 0, z: ta.z || 0 };
    }

    // 新元素の共有結合半径に合わせて母体の対称性を保ったまま結合長を微調整
    for (let step = 0; step < 12; step++) {
      const forces = Array.from({ length: n }, () => ({ x: 0, y: 0, z: 0 }));
      modelBonds.forEach((b, bIdx) => {
        const p1 = inheritedCoords[b.from];
        const p2 = inheritedCoords[b.to];
        const dx = p2.x - p1.x;
        const dy = p2.y - p1.y;
        const dz = p2.z - p1.z;
        const dist = Math.hypot(dx, dy, dz) || 0.001;
        const diff = (dist - targetLengths[bIdx]) * 0.18;
        const fx = (dx / dist) * diff;
        const fy = (dy / dist) * diff;
        const fz = (dz / dist) * diff;
        forces[b.from].x += fx; forces[b.from].y += fy; forces[b.from].z += fz;
        forces[b.to].x -= fx;   forces[b.to].y -= fy;   forces[b.to].z -= fz;
      });
      for (let i = 0; i < n; i++) {
        inheritedCoords[i].x += forces[i].x;
        inheritedCoords[i].y += forces[i].y;
        inheritedCoords[i].z += forces[i].z;
      }
    }

    const igx = inheritedCoords.reduce((s, c) => s + c.x, 0) / n;
    const igy = inheritedCoords.reduce((s, c) => s + c.y, 0) / n;
    const igz = inheritedCoords.reduce((s, c) => s + c.z, 0) / n;
    const analogAtoms = atoms.map((a, i) => ({
      type: a.type,
      x: Number((inheritedCoords[i].x - igx).toFixed(3)),
      y: Number((inheritedCoords[i].y - igy).toFixed(3)),
      z: Number((inheritedCoords[i].z - igz).toFixed(3))
    }));

    const baseShortName = templateMol.name.split(" (")[0];
    return {
      id: `ANALOG_${formula}_${templateMol.id}`,
      formula,
      isIsovalentAnalog: true,
      baseName: baseShortName,
      baseFormula: templateMol.formula,
      swapMapText,
      name: `${baseShortName}型・同価置換体 (${formula})`,
      geometry: `${templateMol.geometry || "母体継承骨格"} [置換: ${swapMapText}]`,
      signature,
      desc: `登録分子「${templateMol.name} (${templateMol.formula})」の結合トポロジーを保ったまま、${changedCount}箇所の原子を同価置換（${swapMapText}）した類縁構造モデルだ。${dynamicDesc}`,
      model3D: {
        atoms: analogAtoms,
        bonds: tBonds.map(tb => ({
          from: templateToUserIdx[tb.from],
          to: templateToUserIdx[tb.to],
          order: tb.order || 1
        }))
      }
    };
  }

  return {
    id: `UNLISTED_${formula}`,
    formula,
    name: `未登録の安定分子 (${formula})`,
    geometry: stability.hasThreeRing
      ? "動的VSEPR立体展開構造（三員環角度ひずみ内在）"
      : "動的VSEPR立体自動展開構造",
    signature,
    desc: `${dynamicDesc} ${stability.nextStepHint}`,
    model3D: {
      atoms: modelAtoms,
      bonds: modelBonds
    }
  };
}

// 結合トポロジーと原子価の一致から最適な母体分子と元素対応マップを探索
function findIsovalentTemplateMatch(userAtoms, userModelBonds) {
  if (typeof MOLECULE_DB === "undefined" || !Array.isArray(MOLECULE_DB)) return null;
  const n = userAtoms.length;
  const m = userModelBonds.length;

  const getValence = type => (ELEMENTS[type] ? ELEMENTS[type].valence : 0);

  const buildValenceSig = (atomList, bondList) => {
    const adj = Array.from({ length: atomList.length }, () => []);
    bondList.forEach(b => {
      const ord = b.order || 1;
      const vFrom = getValence(atomList[b.from].type);
      const vTo = getValence(atomList[b.to].type);
      adj[b.from].push(`V${vTo}-${ord}`);
      adj[b.to].push(`V${vFrom}-${ord}`);
    });
    return atomList
      .map((a, idx) => `V${getValence(a.type)}(${adj[idx].sort().join(",")})`)
      .sort()
      .join("|");
  };

  const userValSig = buildValenceSig(userAtoms, userModelBonds);

  const uAdj = Array.from({ length: n }, () => new Map());
  const uNodeKey = new Array(n);
  userModelBonds.forEach(b => {
    const ord = b.order || 1;
    uAdj[b.from].set(b.to, ord);
    uAdj[b.to].set(b.from, ord);
  });
  for (let i = 0; i < n; i++) {
    const degOrders = Array.from(uAdj[i].values()).sort().join(",");
    uNodeKey[i] = `${getValence(userAtoms[i].type)}:${uAdj[i].size}:${degOrders}`;
  }

  let bestResult = null;

  for (let dbIdx = 0; dbIdx < MOLECULE_DB.length; dbIdx++) {
    const mol = MOLECULE_DB[dbIdx];
    if (!mol.model3D || !Array.isArray(mol.model3D.atoms) || !Array.isArray(mol.model3D.bonds)) continue;
    const tAtoms = mol.model3D.atoms;
    const tBonds = mol.model3D.bonds;
    if (tAtoms.length !== n || tBonds.length !== m) continue;
    if (buildValenceSig(tAtoms, tBonds) !== userValSig) continue;

    const tAdj = Array.from({ length: n }, () => new Map());
    const tNodeKey = new Array(n);
    tBonds.forEach(b => {
      const ord = b.order || 1;
      tAdj[b.from].set(b.to, ord);
      tAdj[b.to].set(b.from, ord);
    });
    for (let i = 0; i < n; i++) {
      const degOrders = Array.from(tAdj[i].values()).sort().join(",");
      tNodeKey[i] = `${getValence(tAtoms[i].type)}:${tAdj[i].size}:${degOrders}`;
    }

    // 候補数が少ない頂点から探索順序を決定
    const order = Array.from({ length: n }, (_, i) => i).sort((a, b) => tAdj[b].size - tAdj[a].size);
    const mapping = new Array(n).fill(-1);
    const usedU = new Array(n).fill(false);
    let bestLocalMap = null;
    let bestLocalDiff = Infinity;
    let steps = 0;

    const dfs = (pos, diffSoFar) => {
      if (++steps > 4000) return;
      if (diffSoFar >= bestLocalDiff) return;
      if (pos === n) {
        bestLocalDiff = diffSoFar;
        bestLocalMap = mapping.slice();
        return;
      }
      const tIdx = order[pos];
      // 同一元素を優先して試行し、最小置換マップを素早く見つける
      const candidates = [];
      for (let uIdx = 0; uIdx < n; uIdx++) {
        if (usedU[uIdx] || tNodeKey[tIdx] !== uNodeKey[uIdx]) continue;
        let ok = true;
        for (const [tNbr, reqOrd] of tAdj[tIdx].entries()) {
          const mappedUNbr = mapping[tNbr];
          if (mappedUNbr !== -1 && uAdj[uIdx].get(mappedUNbr) !== reqOrd) {
            ok = false;
            break;
          }
        }
        if (ok) candidates.push(uIdx);
      }
      candidates.sort((a, b) => {
        const sameA = userAtoms[a].type === tAtoms[tIdx].type ? 0 : 1;
        const sameB = userAtoms[b].type === tAtoms[tIdx].type ? 0 : 1;
        return sameA - sameB;
      });

      for (const uIdx of candidates) {
        mapping[tIdx] = uIdx;
        usedU[uIdx] = true;
        const addDiff = userAtoms[uIdx].type === tAtoms[tIdx].type ? 0 : 1;
        dfs(pos + 1, diffSoFar + addDiff);
        usedU[uIdx] = false;
        mapping[tIdx] = -1;
        if (bestLocalDiff === 1) return;
      }
    };

    dfs(0, 0);

    if (bestLocalMap && bestLocalDiff > 0) {
      const pairCounts = new Map();
      for (let tIdx = 0; tIdx < n; tIdx++) {
        const fromEl = tAtoms[tIdx].type;
        const toEl = userAtoms[bestLocalMap[tIdx]].type;
        if (fromEl !== toEl) {
          const key = `${fromEl}→${toEl}`;
          pairCounts.set(key, (pairCounts.get(key) || 0) + 1);
        }
      }
      const distinctPairCount = pairCounts.size;
      const score = bestLocalDiff * 10 + distinctPairCount;
      if (!bestResult || score < bestResult.score) {
        const swapMapText = Array.from(pairCounts.entries())
          .map(([k, cnt]) => (cnt > 1 ? `${k}×${cnt}` : k))
          .join(", ");
        bestResult = {
          score,
          templateMol: mol,
          templateToUserIdx: bestLocalMap,
          swapMapText,
          changedCount: bestLocalDiff
        };
        if (bestLocalDiff === 1) break;
      }
    }
  }

  return bestResult;
}

// 分子内の最弱結合（ボトルネック）・最強結合・環ひずみ・熱的安定度ランクを解析
function analyzeBondStability(atoms, bonds) {
  const atomMap = new Map();
  atoms.forEach(a => atomMap.set(a.id, a));

  let weakest = { label: "-", bde: Infinity };
  let strongest = { label: "-", bde: -Infinity };

  const adjIds = new Map();
  atoms.forEach(a => adjIds.set(a.id, new Set()));

  bonds.forEach(b => {
    const a1 = atomMap.get(b.from);
    const a2 = atomMap.get(b.to);
    if (!a1 || !a2) return;
    adjIds.get(a1.id).add(a2.id);
    adjIds.get(a2.id).add(a1.id);

    const order = b.order || 1;
    const pair = [a1.type, a2.type].sort();
    const key = `${pair[0]}-${pair[1]}:${order}`;
    const fallback = order === 3 ? 820 : order === 2 ? 580 : 260;
    const bde = (typeof BOND_ENTHALPY_TABLE !== "undefined" && BOND_ENTHALPY_TABLE[key]) || fallback;    const sym = order === 3 ? "#" : order === 2 ? "=" : "-";
    const label = `${a1.type}${sym}${a2.type}`;

    if (bde < weakest.bde) weakest = { label, bde };
    if (bde > strongest.bde) strongest = { label, bde };
  });

  if (weakest.bde === Infinity) weakest = { label: "NONE", bde: 0 };
  if (strongest.bde === -Infinity) strongest = { label: "NONE", bde: 0 };

  // 三員環（角度ひずみ）の検出
  let hasThreeRing = false;
  const ids = atoms.map(a => a.id);
  for (let i = 0; i < ids.length && !hasThreeRing; i++) {
    const n1 = adjIds.get(ids[i]);
    for (const id2 of n1) {
      if (id2 <= ids[i]) continue;
      const n2 = adjIds.get(id2);
      for (const id3 of n2) {
        if (id3 <= id2) continue;
        if (n1.has(id3)) {
          hasThreeRing = true;
          break;
        }
      }
    }
  }

 let tier = "MODERATE";
  let tierLabel = "STANDARD（標準的共有結合）";
  let nextStepHint = "別の原子や結合次数に組み替えると、どんな新しい構造が見えてくるだろうか？";
  if (weakest.bde > 0 && (weakest.bde <= 205 || (hasThreeRing && weakest.bde < 280))) {
    tier = "TRANSIENT";
    tierLabel = "TRANSIENT（極低温・過渡的超不安定種）";
    nextStepHint = "この危うい結合を別の1価の原子に置き換えたら、どこまで持ちこたえられるだろう？";
  } else if (weakest.bde > 0 && (weakest.bde < 270 || hasThreeRing)) {
    tier = "FRAGILE";
    tierLabel = "LABILE（熱・光で開裂しやすい不安定種）";
    nextStepHint = "隣の原子や結合を変えると、この弱点はどう変化するか試してみよう。";
  } else if (weakest.bde >= 340 && !hasThreeRing) {
    tier = "RIGID";
    tierLabel = "RIGID（高耐久・難分解性安定構造）";
    nextStepHint = "かなりしっかりした骨格だ。ここに別の官能基や枝分かれを足したらどうなるだろう？";
  }

  return {
    weakestLabel: weakest.label,
    weakestBde: weakest.bde,
    strongestLabel: strongest.label,
    strongestBde: strongest.bde,
    hasThreeRing,
    tier,
    tierLabel,
    nextStepHint
  };
}

// ======================================================================
// 【第5章：グラフィック描画エンジン (2D & 3D Rendering Pipeline)】
// 5-1. 2D構造式キャンバス描画モジュール
// 5-2. 3D立体構造ビューア描画モジュール (外部依存ゼロ・Zソート透視投影)
// ======================================================================
function formatHillFormula(counts) {
  const keys = Object.keys(counts).filter(k => counts[k] > 0);
  if (keys.length === 0) return "";
  const ordered = [];
  if (counts.C > 0) {
    ordered.push("C");
    if (counts.H > 0) ordered.push("H");
    keys.filter(k => k !== "C" && k !== "H").sort().forEach(k => ordered.push(k));
  } else {
    if (counts.H > 0) ordered.push("H");
    keys.filter(k => k !== "H").sort().forEach(k => ordered.push(k));
  }
  return ordered.map(el => el + (counts[el] > 1 ? counts[el] : "")).join("");
}

function updateLiveFormulaInspector() {
  const bar = document.getElementById("live-formula-bar");
  if (!bar) return;

  const atoms = chemState.atoms || [];
  const bonds = chemState.bonds || [];
  if (atoms.length === 0) {
    bar.innerHTML = `<span>分子式: -</span><span style="color: #94a3b8;">検出パーツ: なし</span>`;
    return;
  }

  const counts = {};
  const adj = new Map();
  atoms.forEach(a => {
    counts[a.type] = (counts[a.type] || 0) + 1;
    adj.set(a.id, []);
  });

  bonds.forEach(b => {
    const a1 = atoms.find(a => a.id === b.from);
    const a2 = atoms.find(a => a.id === b.to);
    if (!a1 || !a2) return;
    const order = b.order || 1;
    adj.get(a1.id).push({ atom: a2, order });
    adj.get(a2.id).push({ atom: a1, order });
  });

// 残余結合手（未接続の原子価）の計算
  const defaultValence = { H: 1, Cl: 1, Br: 1, F: 1, I: 1, O: 2, S: 2, N: 3, P: 3, B: 3, C: 4, Si: 4, Na: 1, Mg: 2, Al: 3, Ca: 2, Li: 1, K: 1, Zn: 2, Ag: 1 };
  let openHands = 0;

  atoms.forEach(a => {
    const used = (adj.get(a.id) || []).reduce((sum, e) => sum + e.order, 0);
    const maxV = (typeof ELEMENTS !== "undefined" && ELEMENTS[a.type] && ELEMENTS[a.type].valence) || defaultValence[a.type] || 4;
    openHands += Math.abs(maxV - used);
  });

  // 官能基パーツの検出
  const detectedGroups = [];
  let countOH = 0;
  let countCOOH = 0;
  let countCHO = 0;
  let countNH2 = 0;
  let countCH3 = 0;
  let hasEther = false;

  const carboxylOxygenIds = new Set();

  atoms.forEach(a => {
    const links = adj.get(a.id) || [];
    if (a.type === "C") {
      const dblO = links.find(l => l.atom.type === "O" && l.order === 2);
      const sglOH = links.find(l => {
        if (l.atom.type !== "O" || l.order !== 1) return false;
        const oLinks = adj.get(l.atom.id) || [];
        return oLinks.length === 2 && oLinks.some(ol => ol.atom.type === "H" && ol.order === 1);
      });
      const sglH = links.find(l => l.atom.type === "H" && l.order === 1);
      const hLinks = links.filter(l => l.atom.type === "H" && l.order === 1);

      if (dblO && sglOH) {
        countCOOH++;
        carboxylOxygenIds.add(sglOH.atom.id);
      } else if (dblO && sglH) {
        countCHO++;
      } else if (hLinks.length === 3 && links.length === 4) {
        countCH3++;
      }
    }
  });

  atoms.forEach(a => {
    const links = adj.get(a.id) || [];
    if (a.type === "O" && !carboxylOxygenIds.has(a.id)) {
      const hasH = links.some(l => l.atom.type === "H" && l.order === 1);
      const cLinks = links.filter(l => l.atom.type === "C" && l.order === 1);
      if (hasH && cLinks.length === 1 && links.length === 2) {
        countOH++;
      } else if (cLinks.length === 2 && links.length === 2) {
        hasEther = true;
      }
    } else if (a.type === "N") {
      const hLinks = links.filter(l => l.atom.type === "H" && l.order === 1);
      if (hLinks.length === 2 && links.length === 3) {
        countNH2++;
      }
    }
  });

  // 6員環（ベンゼン環・シクロヘキサン環）の簡易判定
  const cAtoms = atoms.filter(a => a.type === "C");
  let hasSixRing = false;
  if (cAtoms.length >= 6) {
    const cIds = new Set(cAtoms.map(c => c.id));
    const dfsRing = (currId, startId, visited, depth) => {
      if (depth === 6) {
        return (adj.get(currId) || []).some(l => l.atom.id === startId);
      }
      for (const l of (adj.get(currId) || [])) {
        if (cIds.has(l.atom.id) && !visited.has(l.atom.id)) {
          visited.add(l.atom.id);
          if (dfsRing(l.atom.id, startId, visited, depth + 1)) return true;
          visited.delete(l.atom.id);
        }
      }
      return false;
    };
    for (const ca of cAtoms) {
      if (dfsRing(ca.id, ca.id, new Set([ca.id]), 1)) {
        hasSixRing = true;
        break;
      }
    }
  }

  if (hasSixRing) detectedGroups.push("炭素6員環(Ph/環状)");
  if (countCOOH > 0) detectedGroups.push(`カルボキシ基(-COOH)${countCOOH > 1 ? "x" + countCOOH : ""}`);
  if (countCHO > 0) detectedGroups.push(`アルデヒド基(-CHO)${countCHO > 1 ? "x" + countCHO : ""}`);
  if (countOH > 0) detectedGroups.push(`ヒドロキシ基(-OH)${countOH > 1 ? "x" + countOH : ""}`);
  if (countNH2 > 0) detectedGroups.push(`アミノ基(-NH2)${countNH2 > 1 ? "x" + countNH2 : ""}`);
  if (hasEther) detectedGroups.push("エーテル結合(-O-)");
  if (countCH3 > 0) detectedGroups.push(`メチル基(-CH3)${countCH3 > 1 ? "x" + countCH3 : ""}`);

 const hillFormula = formatHillFormula(counts);
  let displayFormula = hillFormula;
  if (openHands === 0 && typeof MOLECULE_DB !== "undefined") {
    const sig = atoms
      .map(a => `${a.type}(${(adj.get(a.id) || []).map(l => `${l.atom.type}-${l.order}`).sort().join(",")})`)
      .sort()
      .join("|");
    const matched = MOLECULE_DB.find(m => m.signature === sig);
    if (matched && matched.formula) {
      displayFormula = matched.formula;
    }
  }

  // 示性式の自動組み立て（特定の官能基が切り出せる場合）
  let rationalFormula = "";
  if (openHands === 0 && counts.C > 0) {
    const rem = { ...counts };
    let suffix = "";
    if (countCOOH === 1 && countOH === 0 && rem.C >= 1 && rem.O >= 2 && rem.H >= 1) {
      rem.C -= 1; rem.O -= 2; rem.H -= 1;
      suffix = "COOH";
    } else if (countCHO === 1 && countOH === 0 && rem.C >= 1 && rem.O >= 1 && rem.H >= 1) {
      rem.C -= 1; rem.O -= 1; rem.H -= 1;
      suffix = "CHO";
    } else if (countOH >= 1 && countCOOH === 0 && rem.O >= countOH && rem.H >= countOH) {
      rem.O -= countOH; rem.H -= countOH;
      suffix = countOH === 1 ? "OH" : `(OH)${countOH}`;
    } else if (countNH2 === 1 && rem.N >= 1 && rem.H >= 2) {
      rem.N -= 1; rem.H -= 2;
      suffix = "NH2";
    }
    if (suffix) {
      const body = formatHillFormula(rem);
      if (body && body + suffix !== hillFormula) {
        rationalFormula = body + suffix;
      }
    }
  }

const formulaText = rationalFormula
    ? `分子式: <b>${displayFormula}</b> <span style="color: #4ade80;">→ 示性式: <b>${rationalFormula}</b></span>`
    : `分子式: <b>${displayFormula}</b>`;

  const handStatus = openHands === 0
    ? `<span style="color: #4ade80;">[原子価: 過不足なし]</span>`
    : `<span style="color: #fbbf24;">[未結合の手: 残り${openHands}本]</span>`;

  const groupText = detectedGroups.length > 0
    ? `検出パーツ: <span style="color: #e2e8f0;">${detectedGroups.join(" / ")}</span>`
    : `検出パーツ: <span style="color: #94a3b8;">基本骨格のみ</span>`;

  bar.innerHTML = `<span>${formulaText} ${handStatus}</span><span>${groupText}</span>`;
}

function apply2DAtomRepulsion(logicalW, logicalH) {
  const atoms = chemState.atoms;
  if (!atoms || atoms.length < 2) return;

  const activeId = chemState.dragState ? chemState.dragState.activeAtomId : null;
  const strength = 0.16; // ふわっと避ける弱めの反発係数
  const padding = 16;    // 外周リングと+1バッジ用の余白
  let moved = false;

  for (let i = 0; i < atoms.length; i++) {
    const a = atoms[i];
    const rA = (ELEMENTS[a.type] && ELEMENTS[a.type].radius2D) || 20;
    for (let j = i + 1; j < atoms.length; j++) {
      const b = atoms[j];
      const rB = (ELEMENTS[b.type] && ELEMENTS[b.type].radius2D) || 20;
      const minDist = rA + rB + padding;

      let dx = b.x - a.x;
      let dy = b.y - a.y;
      let dist = Math.hypot(dx, dy);

      if (dist < minDist) {
        if (dist < 0.01) {
          dx = 1;
          dy = 0.2;
          dist = Math.hypot(dx, dy);
        }
        const overlap = minDist - dist;
        const push = overlap * strength;
        const ux = dx / dist;
        const uy = dy / dist;

        const aFixed = (a.id === activeId);
        const bFixed = (b.id === activeId);

        if (aFixed && !bFixed) {
          b.x += ux * push * 2;
          b.y += uy * push * 2;
        } else if (!aFixed && bFixed) {
          a.x -= ux * push * 2;
          a.y -= uy * push * 2;
        } else if (!aFixed && !bFixed) {
          a.x -= ux * push;
          a.y -= uy * push;
          b.x += ux * push;
          b.y += uy * push;
        }

        const marginA = rA + 12;
        const marginB = rB + 12;
        a.x = Math.max(marginA, Math.min(logicalW - marginA, a.x));
        a.y = Math.max(marginA, Math.min(logicalH - marginA, a.y));
        b.x = Math.max(marginB, Math.min(logicalW - marginB, b.x));
        b.y = Math.max(marginB, Math.min(logicalH - marginB, b.y));

        if (overlap > 0.6) moved = true;
      }
    }
  }

  if (moved && !chemState._repulsionRaf) {
    chemState._repulsionRaf = requestAnimationFrame(() => {
      chemState._repulsionRaf = null;
      render2DCanvas();
    });
  }
}

function render2DCanvas() {
  const canvas = document.getElementById("canvas-2d");  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const w = canvas.width;
  const h = canvas.height;
  const z = chemState.zoom2D || 1.0;

  ctx.clearRect(0, 0, w, h);
  ctx.save();
  ctx.scale(z, z);
  const logicalW = w / z;
  const logicalH = h / z;

  apply2DAtomRepulsion(logicalW, logicalH);
  // 背景グリッド
  ctx.strokeStyle = "rgba(51, 65, 85, 0.35)";
  ctx.lineWidth = 1;
  const pitch = CHEM_ENV.GRID_PITCH;
  for (let x = 0; x <= logicalW; x += pitch) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, logicalH); ctx.stroke();
  }
for (let y = 0; y <= logicalH; y += pitch) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(logicalW, y); ctx.stroke();
  }

// 背景格子と同じ色・薄さで周期表（1〜7周期・18族、ランタノイド/アクチノイド追加）を描画
  const ptTable = [
    { z: 1, sym: "H", col: 1, row: 1 }, { z: 2, sym: "He", col: 18, row: 1 },
    { z: 3, sym: "Li", col: 1, row: 2 }, { z: 4, sym: "Be", col: 2, row: 2 },
    { z: 5, sym: "B", col: 13, row: 2 }, { z: 6, sym: "C", col: 14, row: 2 }, { z: 7, sym: "N", col: 15, row: 2 }, { z: 8, sym: "O", col: 16, row: 2 }, { z: 9, sym: "F", col: 17, row: 2 }, { z: 10, sym: "Ne", col: 18, row: 2 },
    { z: 11, sym: "Na", col: 1, row: 3 }, { z: 12, sym: "Mg", col: 2, row: 3 },
    { z: 13, sym: "Al", col: 13, row: 3 }, { z: 14, sym: "Si", col: 14, row: 3 }, { z: 15, sym: "P", col: 15, row: 3 }, { z: 16, sym: "S", col: 16, row: 3 }, { z: 17, sym: "Cl", col: 17, row: 3 }, { z: 18, sym: "Ar", col: 18, row: 3 },
    { z: 19, sym: "K", col: 1, row: 4 }, { z: 20, sym: "Ca", col: 2, row: 4 }, { z: 21, sym: "Sc", col: 3, row: 4 }, { z: 22, sym: "Ti", col: 4, row: 4 }, { z: 23, sym: "V", col: 5, row: 4 }, { z: 24, sym: "Cr", col: 6, row: 4 }, { z: 25, sym: "Mn", col: 7, row: 4 }, { z: 26, sym: "Fe", col: 8, row: 4 }, { z: 27, sym: "Co", col: 9, row: 4 }, { z: 28, sym: "Ni", col: 10, row: 4 }, { z: 29, sym: "Cu", col: 11, row: 4 }, { z: 30, sym: "Zn", col: 12, row: 4 }, { z: 31, sym: "Ga", col: 13, row: 4 }, { z: 32, sym: "Ge", col: 14, row: 4 }, { z: 33, sym: "As", col: 15, row: 4 }, { z: 34, sym: "Se", col: 16, row: 4 }, { z: 35, sym: "Br", col: 17, row: 4 }, { z: 36, sym: "Kr", col: 18, row: 4 },
    { z: 37, sym: "Rb", col: 1, row: 5 }, { z: 38, sym: "Sr", col: 2, row: 5 }, { z: 39, sym: "Y", col: 3, row: 5 }, { z: 40, sym: "Zr", col: 4, row: 5 }, { z: 41, sym: "Nb", col: 5, row: 5 }, { z: 42, sym: "Mo", col: 6, row: 5 }, { z: 43, sym: "Tc", col: 7, row: 5 }, { z: 44, sym: "Ru", col: 8, row: 5 }, { z: 45, sym: "Rh", col: 9, row: 5 }, { z: 46, sym: "Pd", col: 10, row: 5 }, { z: 47, sym: "Ag", col: 11, row: 5 }, { z: 48, sym: "Cd", col: 12, row: 5 }, { z: 49, sym: "In", col: 13, row: 5 }, { z: 50, sym: "Sn", col: 14, row: 5 }, { z: 51, sym: "Sb", col: 15, row: 5 }, { z: 52, sym: "Te", col: 16, row: 5 }, { z: 53, sym: "I", col: 17, row: 5 }, { z: 54, sym: "Xe", col: 18, row: 5 },
    { z: 55, sym: "Cs", col: 1, row: 6 }, { z: 56, sym: "Ba", col: 2, row: 6 }, { z: 72, sym: "Hf", col: 4, row: 6 }, { z: 73, sym: "Ta", col: 5, row: 6 }, { z: 74, sym: "W", col: 6, row: 6 }, { z: 75, sym: "Re", col: 7, row: 6 }, { z: 76, sym: "Os", col: 8, row: 6 }, { z: 77, sym: "Ir", col: 9, row: 6 }, { z: 78, sym: "Pt", col: 10, row: 6 }, { z: 79, sym: "Au", col: 11, row: 6 }, { z: 80, sym: "Hg", col: 12, row: 6 }, { z: 81, sym: "Tl", col: 13, row: 6 }, { z: 82, sym: "Pb", col: 14, row: 6 }, { z: 83, sym: "Bi", col: 15, row: 6 }, { z: 84, sym: "Po", col: 16, row: 6 }, { z: 85, sym: "At", col: 17, row: 6 }, { z: 86, sym: "Rn", col: 18, row: 6 },
  { z: 87, sym: "Fr", col: 1, row: 7 }, { z: 88, sym: "Ra", col: 2, row: 7 }, { z: 104, sym: "Rf", col: 4, row: 7 }, { z: 105, sym: "Db", col: 5, row: 7 }, { z: 106, sym: "Sg", col: 6, row: 7 }, { z: 107, sym: "Bh", col: 7, row: 7 }, { z: 108, sym: "Hs", col: 8, row: 7 }, { z: 109, sym: "Mt", col: 9, row: 7 }, { z: 110, sym: "Ds", col: 10, row: 7 }, { z: 111, sym: "Rg", col: 11, row: 7 }, { z: 112, sym: "Cn", col: 12, row: 7 }, { z: 113, sym: "Nh", col: 13, row: 7 }, { z: 114, sym: "Fl", col: 14, row: 7 }, { z: 115, sym: "Mc", col: 15, row: 7 }, { z: 116, sym: "Lv", col: 16, row: 7 }, { z: 117, sym: "Ts", col: 17, row: 7 }, { z: 118, sym: "Og", col: 18, row: 7 },
    { z: 57, sym: "La", col: 3, row: 9 }, { z: 58, sym: "Ce", col: 4, row: 9 }, { z: 59, sym: "Pr", col: 5, row: 9 }, { z: 60, sym: "Nd", col: 6, row: 9 }, { z: 61, sym: "Pm", col: 7, row: 9 }, { z: 62, sym: "Sm", col: 8, row: 9 }, { z: 63, sym: "Eu", col: 9, row: 9 }, { z: 64, sym: "Gd", col: 10, row: 9 }, { z: 65, sym: "Tb", col: 11, row: 9 }, { z: 66, sym: "Dy", col: 12, row: 9 }, { z: 67, sym: "Ho", col: 13, row: 9 }, { z: 68, sym: "Er", col: 14, row: 9 }, { z: 69, sym: "Tm", col: 15, row: 9 }, { z: 70, sym: "Yb", col: 16, row: 9 }, { z: 71, sym: "Lu", col: 17, row: 9 },
    { z: 89, sym: "Ac", col: 3, row: 10 }, { z: 90, sym: "Th", col: 4, row: 10 }, { z: 91, sym: "Pa", col: 5, row: 10 }, { z: 92, sym: "U", col: 6, row: 10 }, { z: 93, sym: "Np", col: 7, row: 10 }, { z: 94, sym: "Pu", col: 8, row: 10 }, { z: 95, sym: "Am", col: 9, row: 10 }, { z: 96, sym: "Cm", col: 10, row: 10 }, { z: 97, sym: "Bk", col: 11, row: 10 }, { z: 98, sym: "Cf", col: 12, row: 10 }, { z: 99, sym: "Es", col: 13, row: 10 }, { z: 100, sym: "Fm", col: 14, row: 10 }, { z: 101, sym: "Md", col: 15, row: 10 }, { z: 102, sym: "No", col: 16, row: 10 }, { z: 103, sym: "Lr", col: 17, row: 10 }
  ];
  const ptOriginX = pitch * 2;
  const ptOriginY = pitch * 2;
 ctx.save();
  ctx.strokeStyle = "rgba(100, 116, 139, 0.22)";
  ctx.fillStyle = "rgba(148, 163, 184, 0.28)";
  ctx.lineWidth = 1;

 const atomList = Array.isArray(chemState.atoms) ? chemState.atoms : [];

const getPtCategoryColor = (item) => {
    if (item.row === 9) return "#ec4899";
    if (item.row === 10) return "#d946ef";
    if (item.col === 18) return "#8b5cf6";
    if (item.col === 17) return "#06b6d4";
    if (item.col === 1 && item.z !== 1) return "#ef4444";
    if (item.col === 2) return "#f97316";
    if (item.col >= 3 && item.col <= 12) return "#eab308";
    if ([5, 14, 32, 33, 51, 52, 84].includes(item.z)) return "#14b8a6";
    if ([1, 6, 7, 8, 15, 16, 34].includes(item.z)) return "#22c55e";
    return "#3b82f6";
  };
 const activeSyms = new Set(atomList.map(a => a.type || a.sym || a.element));
  const ptFontSize = Math.max(9, Math.round(pitch * 0.36));
  const basePtFont = `${ptFontSize}px monospace`;
  const boldPtFont = `bold ${ptFontSize}px monospace`;
  ctx.font = basePtFont;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ptTable.forEach(item => {
    const cx = ptOriginX + (item.col - 1) * pitch;
    const cy = ptOriginY + (item.row - 1) * pitch;
    if (cx <= logicalW && cy <= logicalH) {
      const catColor = getPtCategoryColor(item);
      const elSpec = ELEMENTS[item.sym];
      const isActive = activeSyms.has(item.sym);
     if (isActive && elSpec) {
        ctx.globalAlpha = 0.60;
        ctx.fillStyle = catColor;
        ctx.fillRect(cx, cy, pitch, pitch);
        ctx.globalAlpha = 1.0;
        ctx.shadowColor = catColor;
        ctx.shadowBlur = 12;
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 2;
        ctx.strokeRect(cx, cy, pitch, pitch);
        ctx.shadowBlur = 0;
        ctx.font = boldPtFont;
        ctx.fillStyle = "#ffffff";
        ctx.fillText(item.sym, cx + pitch * 0.5, cy + pitch * 0.5);
        ctx.font = basePtFont;
      } else if (elSpec) {
        ctx.globalAlpha = 0.16;
        ctx.fillStyle = catColor;
        ctx.fillRect(cx, cy, pitch, pitch);
        ctx.globalAlpha = 0.55;
        ctx.strokeStyle = catColor;
        ctx.lineWidth = 1.2;
        ctx.strokeRect(cx, cy, pitch, pitch);
        ctx.globalAlpha = 0.85;
        ctx.fillStyle = "#e2e8f0";
        ctx.fillText(item.sym, cx + pitch * 0.5, cy + pitch * 0.5);
      } else {
        ctx.globalAlpha = 0.05;
        ctx.fillStyle = catColor;
        ctx.fillRect(cx, cy, pitch, pitch);
        ctx.globalAlpha = 0.22;
        ctx.strokeStyle = catColor;
        ctx.lineWidth = 1;
        ctx.strokeRect(cx, cy, pitch, pitch);
        ctx.globalAlpha = 1.0;
        ctx.fillStyle = "rgba(148, 163, 184, 0.35)";
        ctx.fillText(item.sym, cx + pitch * 0.5, cy + pitch * 0.5);
      }
    }
  });

  ctx.restore();




// 初回起動時の遊び方ガイド（同じ位置に1ステップずつ順番に差し替え表示）
  if (chemState.showStarterGuide) {
    const isDrillOn = Boolean(chemState.drill && chemState.drill.active);
    const hCount = chemState.atoms.filter(a => a.type === "H").length;
    const oCount = chemState.atoms.filter(a => a.type === "O").length;
    const hasOtherAtom = chemState.atoms.some(a => a.type !== "H" && a.type !== "O");
    const isH2OComplete = Boolean(
      chemState.lastEvaluation &&
      chemState.lastEvaluation.status === "STABLE_MATCH" &&
      chemState.atoms.length === 3 &&
      hCount === 2 &&
      oCount === 1
    );

    if (isDrillOn || hasOtherAtom || hCount > 2 || oCount > 1) {
      chemState.showStarterGuide = false;
    } else {
      const vp = document.getElementById("canvas-2d-viewport");
      const viewCenterX = (vp && vp.clientWidth > 0) ? (vp.scrollLeft + vp.clientWidth * 0.5) / z : logicalW * 0.5;
      const viewCenterY = (vp && vp.clientHeight > 0) ? (vp.scrollTop + vp.clientHeight * 0.5) / z : logicalH * 0.5;
      const viewVisibleW = (vp && vp.clientWidth > 0) ? (vp.clientWidth / z) : logicalW;

 let headerLabel = "HOW TO PLAY : 水の分子を作ろう / Build H2O";
      let stepText = "左側の [H] をクリックし、画面に水素を2つ配置しましょう。 / Select [H] and place 2 Hydrogen atoms on the canvas.";

      if (isH2OComplete) {
        headerLabel = "COMPLETE : 水の分子 (H2O) 完成 / H2O Stabilized";
        stepText = "画面下側のドリルボタンをオンにすると出題されます。 / Turn on the [DRILL] button at the bottom to start missions.";
      } else if (hCount >= 2) {
        headerLabel = "STEP 2 / 3 : 酸素をつなごう / Bond Oxygen";
        stepText = "[H] をオフにし、[O] (単原子) を1つ配置してドラッグで3つの原子をつなぎましょう。 / Turn off [H], place 1 [O] atom, and drag to bond all 3 atoms into H2O.";
      }

      const isCompact = viewVisibleW < 420;
      const boxW = Math.max(220, Math.min(viewVisibleW * 0.9, 460));
      const padX = isCompact ? 12 : 16;
      const padY = isCompact ? 10 : 14;
      const innerW = boxW - padX * 2;
      const fontSize = isCompact ? 10.5 : 12.5;
      const lineH = Math.round(fontSize * 1.45);
      const headerH = isCompact ? 18 : 22;

      ctx.save();
      ctx.font = `bold ${fontSize}px sans-serif`;

      const lines = [];
      let current = "";
      for (const ch of stepText) {
        if (ctx.measureText(current + ch).width > innerW && current.length > 0) {
          lines.push(current);
          current = ch;
        } else {
          current += ch;
        }
      }
      if (current) lines.push(current);

      const boxH = padY * 2 + headerH + lines.length * lineH;
      const boxX = viewCenterX - boxW * 0.5;
      const boxY = Math.max(10, viewCenterY - boxH * 0.5);

      ctx.fillStyle = "rgba(15, 23, 42, 0.72)";
      ctx.strokeStyle = isH2OComplete ? "rgba(52, 211, 153, 0.68)" : "rgba(56, 189, 248, 0.45)";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.rect(boxX, boxY, boxW, boxH);
      ctx.fill();
      ctx.stroke();

      ctx.textAlign = "left";
      ctx.textBaseline = "top";
      ctx.fillStyle = isH2OComplete ? "#34d399" : "#38bdf8";
      ctx.font = `bold ${fontSize}px monospace`;
      ctx.fillText(headerLabel, boxX + padX, boxY + padY);

      ctx.fillStyle = isH2OComplete ? "#ecfdf5" : "#f8fafc";
      ctx.font = `bold ${fontSize}px sans-serif`;
      let cursorY = boxY + padY + headerH;
      lines.forEach(line => {
        ctx.fillText(line, boxX + padX, cursorY);
        cursorY += lineH;
      });

      ctx.restore();
    }
  }


  // ドラッグ中の結線ガイド線
  const ds = chemState.dragState;
  if (ds.activeAtomId) {
    const src = chemState.atoms.find(a => a.id === ds.activeAtomId);
    if (src) {
      ctx.save();
      ctx.strokeStyle = "#38bdf8";
      ctx.setLineDash([5, 5]);
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(src.x, src.y);
      ctx.lineTo(ds.currX, ds.currY);
      ctx.stroke();
      ctx.restore();
    }
  }

  // 結合線（単結合・二重結合・三重結合）の描画
  chemState.bonds.forEach(b => {
    const a1 = chemState.atoms.find(a => a.id === b.from);
    const a2 = chemState.atoms.find(a => a.id === b.to);
    if (!a1 || !a2) return;

    const dx = a2.x - a1.x;
    const dy = a2.y - a1.y;
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len;
    const ny = dx / len;

    ctx.strokeStyle = "#e2e8f0";
    ctx.lineWidth = 3;

    const offsets = b.order === 1 ? [0] : (b.order === 2 ? [-4.5, 4.5] : [-7, 0, 7]);
    offsets.forEach(off => {
      ctx.beginPath();
      ctx.moveTo(a1.x + nx * off, a1.y + ny * off);
      ctx.lineTo(a2.x + nx * off, a2.y + ny * off);
      ctx.stroke();
    });
  });

  // 原子ノードの描画（原子価ステータスリング付き）
  const diagMap = new Map();
  if (chemState.lastEvaluation && chemState.lastEvaluation.atomDiagnostics) {
    chemState.lastEvaluation.atomDiagnostics.forEach(d => diagMap.set(d.id, d));
  }

  chemState.atoms.forEach(atom => {
    const spec = ELEMENTS[atom.type];
    const diag = diagMap.get(atom.id);

    // 原子価状態の外周リング
    ctx.beginPath();
    ctx.arc(atom.x, atom.y, spec.radius2D + 4, 0, Math.PI * 2);
    if (!diag || diag.state === "OK") {
      ctx.fillStyle = "rgba(16, 185, 129, 0.35)";
    } else if (diag.state === "INCOMPLETE") {
      ctx.fillStyle = "rgba(245, 158, 11, 0.45)";
    } else {
      ctx.fillStyle = "rgba(239, 68, 68, 0.65)";
    }
    ctx.fill();

    // 原子本体円
    ctx.beginPath();
    ctx.arc(atom.x, atom.y, spec.radius2D, 0, Math.PI * 2);
    ctx.fillStyle = spec.color;
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = spec.strokeColor;
    ctx.stroke();

// 元素記号テキスト
    ctx.fillStyle = spec.textColor;
    ctx.font = "bold 15px monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(spec.symbol, atom.x, atom.y);

    // 選択中またはドラッグ中原子の強調ターゲットマーカー（電子観察OFF時も常時表示）
    const isSelected = chemState.inspector && chemState.inspector.targetAtomId === atom.id;
    const isDragging = chemState.dragState && chemState.dragState.activeAtomId === atom.id;
    if (isSelected || isDragging) {
      const selR = spec.radius2D + 8;
      ctx.save();
      ctx.strokeStyle = isDragging ? "#fbbf24" : "#22d3ee";
      ctx.lineWidth = 2;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.arc(atom.x, atom.y, selR, 0, Math.PI * 2);
      ctx.stroke();

      // 四隅の照準ブラケット
      ctx.setLineDash([]);
      ctx.lineWidth = 2;
      const bLen = 5;
      const corners = [
        [-1, -1], [1, -1], [-1, 1], [1, 1]
      ];
      corners.forEach(([sx, sy]) => {
        const cx = atom.x + sx * (selR + 1);
        const cy = atom.y + sy * (selR + 1);
        ctx.beginPath();
        ctx.moveTo(cx - sx * bLen, cy);
        ctx.lineTo(cx, cy);
        ctx.lineTo(cx, cy - sy * bLen);
        ctx.stroke();
      });
      ctx.restore();
    }
  });

  // 残り結合手のインジケータを全原子の上端（12時方向）に背景付き最前面バッジとして一括描画
  chemState.atoms.forEach(atom => {
    const diag = diagMap.get(atom.id);
    if (!diag || diag.state === "OK") return;
    const spec = ELEMENTS[atom.type];
    const rem = diag.maxValence - diag.usedValence;
    const badgeText = rem > 0 ? `+${rem}` : `${rem}`;
    const bx = atom.x;
    const by = atom.y - spec.radius2D - 4;

    ctx.save();
    ctx.font = "bold 10px monospace";
    const textW = ctx.measureText(badgeText).width;
    const padX = 4;
    const boxW = textW + padX * 2;
    const boxH = 14;

    ctx.fillStyle = "rgba(15, 23, 42, 0.92)";
    ctx.strokeStyle = rem > 0 ? "rgba(251, 191, 36, 0.75)" : "rgba(248, 113, 113, 0.85)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.rect(bx - boxW / 2, by - boxH / 2, boxW, boxH);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = rem > 0 ? "#fbbf24" : "#f87171";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(badgeText, bx, by + 0.5);
    ctx.restore();
  });

  ctx.restore();



  updateLiveFormulaInspector();
}

// 5-2. 3D立体構造ビューア描画モジュール (N体SIM由来回転行列 ＋ Zソート球棒投影)
function rotateAndProject3D(pt, viewW, viewH) {
  const cosY = Math.cos(camera3D.rotY);
  const sinY = Math.sin(camera3D.rotY);
  const x1 = pt.x * cosY - pt.z * sinY;
  const z1 = pt.x * sinY + pt.z * cosY;

  const cosX = Math.cos(camera3D.rotX);
  const sinX = Math.sin(camera3D.rotX);
  const y2 = pt.y * cosX - z1 * sinX;
  const z2 = pt.y * sinX + z1 * cosX;

  const dz = z2 + camera3D.orbitRadius;
  if (dz < 0.2) return { visible: false, depth: dz };

  const scale = camera3D.zoom * (CHEM_ENV.BASE_DISTANCE_3D / dz);
  return {
    visible: true,
    x: viewW / 2 + x1 * scale,
    y: viewH / 2 + y2 * scale,
    depth: dz,
    scale
  };
}


function render3DViewer() {
  const canvas = document.getElementById("canvas-3d");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const w = canvas.width;
  const h = canvas.height;

// 3D表示モード切替ボタンの自動配置（3Dテレメトリボタンのグループ内に統合）
  let styleBtn = document.getElementById("btn-3d-style-toggle");
  const teleBtn = document.getElementById("btn-tele3d-toggle");
  if (!styleBtn && teleBtn && teleBtn.parentElement) {
    styleBtn = document.createElement("button");
    styleBtn.id = "btn-3d-style-toggle";
    styleBtn.type = "button";
    styleBtn.style.cssText = "padding: 3px 6px; display: inline-flex; align-items: center; justify-content: center;";
    styleBtn.addEventListener("click", () => {
      chemState.classic3DMode = !chemState.classic3DMode;
      render3DViewer();
    });
    teleBtn.parentElement.insertBefore(styleBtn, teleBtn.nextSibling);
  }
  let bulkBtn = document.getElementById("btn-3d-bulk-toggle");
  if (!bulkBtn && teleBtn && teleBtn.parentElement) {
    bulkBtn = document.createElement("button");
    bulkBtn.id = "btn-3d-bulk-toggle";
    bulkBtn.type = "button";
    bulkBtn.style.cssText = "padding: 3px 6px; display: inline-flex; align-items: center; justify-content: center;";
    bulkBtn.addEventListener("click", () => {
      chemState.bulk3DMode = !chemState.bulk3DMode;
      render3DViewer();
    });
    teleBtn.parentElement.insertBefore(bulkBtn, styleBtn ? styleBtn.nextSibling : teleBtn.nextSibling);
  }

  const isBulk3D = Boolean(chemState.bulk3DMode);
  if (bulkBtn) {
    const bulkModeKey = isBulk3D ? "3x3x3" : "single";
    if (bulkBtn.dataset.mode !== bulkModeKey) {
      bulkBtn.dataset.mode = bulkModeKey;
      bulkBtn.title = isBulk3D ? "構成: 3x3x3" : "構成: 単体";
      bulkBtn.setAttribute("aria-label", bulkBtn.title);
      bulkBtn.innerHTML = isBulk3D
        ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>'
        : '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="6" width="12" height="12" rx="2"></rect></svg>';
    }
    bulkBtn.classList.toggle("active", isBulk3D);
  }

  const isClassic3D = Boolean(chemState.classic3DMode);
  if (styleBtn) {
    const styleModeKey = isClassic3D ? "classic" : "quantum";
    if (styleBtn.dataset.mode !== styleModeKey) {
      styleBtn.dataset.mode = styleModeKey;
      styleBtn.title = isClassic3D ? "表示: 立体構造式" : "表示: 量子クラウド";
      styleBtn.setAttribute("aria-label", styleBtn.title);
      styleBtn.innerHTML = isClassic3D
        ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line></svg>'
        : '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"></path></svg>';
    }
    styleBtn.classList.toggle("active", isClassic3D);
  }


 const evalRes = chemState.lastEvaluation;
  if (!evalRes || evalRes.status !== "STABLE_MATCH" || !evalRes.molecule || !evalRes.molecule.model3D) {
    render3DViewer.wasActive = false;
    ctx.clearRect(0, 0, w, h);

    // 背景グリッド十字軸
    ctx.strokeStyle = "rgba(51, 65, 85, 0.2)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(w / 2, 12); ctx.lineTo(w / 2, h - 12);
    ctx.moveTo(12, h / 2); ctx.lineTo(w - 12, h / 2);
    ctx.stroke();

 const isDrill = Boolean(chemState.drill && chemState.drill.active);
    const panelW = Math.min(w - 20, 540);

    const lines = isDrill ? [
      { text: "[ DRILL MODE ] 分子構築演習モード — 遊び方ガイド", color: "#38bdf8", bold: true },
      { text: "------------------------------------------------------------", color: "rgba(56, 189, 248, 0.25)", bold: false },
      { text: "[ 進行 ] 上部お題の分子を2D構築 -> 正解で自動判定＆3D実体化", color: "#e2e8f0", bold: true },
      { text: "[ 操作 ] DRILL:演習終了(自由設計へ) / BASIC・ADV:基礎・応用切替", color: "#94a3b8", bold: false },
      { text: "         LV.1〜5:難易度 / NEXT:次の問題 / ANS:解答表示", color: "#94a3b8", bold: false },
      { text: "[ 応用コース (ADV COURSES) ]", color: "#e2e8f0", bold: true },
      { text: "・1:DERIV (誘導体) : 基本骨格の置換基を段階変化させる演習", color: "#94a3b8", bold: false },
      { text: "・2:FUNC  (官能基) : アルコール・カルボン酸など官能基別演習", color: "#94a3b8", bold: false },
      { text: "・3:ISOMER(異性体) : 同一分子式から異なる構造異性体を作る演習", color: "#94a3b8", bold: false },
      { text: "[ 下部ツール ] 戻す(1手戻す) / 消ゴム(削除) / ゴミ箱(全消去)", color: "#94a3b8", bold: false }
    ] : [
      { text: "[ MOLECULAR SIMULATOR ] 自由設計モード (完成で3D実体化)", color: "#38bdf8", bold: true },
      { text: "------------------------------------------------------------", color: "rgba(56, 189, 248, 0.25)", bold: false },
      { text: "[ 案内 ] 左パレットから原子配置 / 下部 [DRILL] で演習へ切替", color: "#e2e8f0", bold: true },
      { text: "[ 操作 ] 2D:タップ配置・ドラッグ結合・ホイール拡大 / 3D:回転・拡大", color: "#94a3b8", bold: false },
      { text: "[ アイコン・ボタン解説 (ENGLISH / 日本語) ]", color: "#e2e8f0", bold: true },
      { text: "・構造設計: 軌道(電子観察) / 磁石(自動スナップ)", color: "#94a3b8", bold: false },
      { text: "・立体構造: 立方体(3D計測) / 雲・構造(表示) / 四角(単体・3x3x3)", color: "#94a3b8", bold: false },
      { text: "            循環矢印(自動回転) / 照準(正面リセット)", color: "#94a3b8", bold: false },
      { text: "[ 下部ツールバー ]", color: "#e2e8f0", bold: true },
      { text: "・戻す(1手戻す) / 消ゴム(個別削除) / ゴミ箱(全消去) / 本(図鑑)", color: "#94a3b8", bold: false }
    ];

    const maxLineH = (w < 440 || h < 340) ? 15 : 18;
    const lineH = Math.max(11, Math.min(maxLineH, Math.floor((h - 22) / lines.length)));
    const baseSize = Math.max(8.5, Math.min((w < 440 || h < 340) ? 10 : 11, lineH - 4));
    const totalH = lines.length * lineH + 12;
    const startX = Math.max(12, (w - panelW) / 2);
    const startY = Math.max(8, Math.floor((h - totalH) / 2));

    ctx.fillStyle = "rgba(15, 23, 42, 0.76)";
    ctx.strokeStyle = "rgba(56, 189, 248, 0.25)";
    ctx.lineWidth = 1;
    ctx.fillRect(startX - 6, startY - 6, panelW + 12, Math.min(h - startY - 2, totalH));
    ctx.strokeRect(startX - 6, startY - 6, panelW + 12, Math.min(h - startY - 2, totalH));

    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    lines.forEach((item, idx) => {
      const y = startY + idx * lineH;
      if (y + lineH > h - 4) return;
      ctx.fillStyle = item.color;
      ctx.font = `${item.bold ? "bold " : ""}${baseSize}px monospace`;
      ctx.fillText(item.text, startX + 2, y, panelW - 8);
    });
    return;
  }

  // 待機状態からの復帰時、モード切替時、または立体構造式モード時は残像を残さずクリア
  if (!render3DViewer.wasActive || render3DViewer.lastClassicMode !== isClassic3D || isClassic3D) {
    ctx.clearRect(0, 0, w, h);
    render3DViewer.wasActive = true;
    render3DViewer.lastClassicMode = isClassic3D;
  }

  if (!isClassic3D) {
    // 2D量子インスペクタと統一した残像フェード（連続ミスト表現）
    ctx.fillStyle = "rgba(2, 6, 23, 0.34)";
    ctx.fillRect(0, 0, w, h);
  }


  // 極薄テレメトリ十字軸
  ctx.strokeStyle = "rgba(56, 189, 248, 0.12)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(w / 2, 16); ctx.lineTo(w / 2, h - 16);
  ctx.moveTo(16, h / 2); ctx.lineTo(w - 16, h / 2);
  ctx.stroke();

const showTele = Boolean(chemState.inspector && chemState.inspector.telemetry3D);
  const model = evalRes.molecule.model3D;
  const gauss = () => ((Math.random() + Math.random() + Math.random() + Math.random() - 2) * 1.414);

  const atomCount = model.atoms.length;

  // 分子の重心と最大半径を算出し、大型分子でも画面中央に自動フレーミング
  let cx = 0, cy = 0, cz = 0;
  if (atomCount > 0) {
    model.atoms.forEach(a => { cx += a.x; cy += a.y; cz += a.z; });
    cx /= atomCount; cy /= atomCount; cz /= atomCount;
  }
  let maxR = 0.1;
  model.atoms.forEach(a => {
    const r = Math.hypot(a.x - cx, a.y - cy, a.z - cz);
    if (r > maxR) maxR = r;
  });
  const frameScale = maxR > 1.35 ? (1.35 / maxR) : 1.0;
  const visualScale = Math.sqrt(frameScale);
  const projectFramed3D = (pt) => rotateAndProject3D({
    x: (pt.x - cx) * frameScale,
    y: (pt.y - cy) * frameScale,
    z: (pt.z - cz) * frameScale
  }, w, h);

  const netDelta = new Array(atomCount).fill(0);
  const usedValence = new Array(atomCount).fill(0);
  const neighborVecs = Array.from({ length: atomCount }, () => []);

  let totalBDE = 0;
  let maxEnDiff = 0;
  let dipoleX = 0;
  let dipoleY = 0;
  let dipoleZ = 0;

  const bondMetrics = model.bonds.map(b => {
    const a1 = model.atoms[b.from];
    const a2 = model.atoms[b.to];
    if (!a1 || !a2) return { enthalpy: 0, enDiff: 0, shift: 0 };

    const q1 = (typeof QUANTUM_ELEMENT_SPECS !== "undefined" && QUANTUM_ELEMENT_SPECS[a1.type]) || { paulingEN: 2.5 };
    const q2 = (typeof QUANTUM_ELEMENT_SPECS !== "undefined" && QUANTUM_ELEMENT_SPECS[a2.type]) || { paulingEN: 2.5 };
   const pairKey = [a1.type, a2.type].sort().join("-") + ":" + b.order;
    const fallback = b.order === 3 ? 820 : b.order === 2 ? 580 : 260;
    const enthalpy = (typeof BOND_ENTHALPY_TABLE !== "undefined" && BOND_ENTHALPY_TABLE[pairKey]) || fallback;
    totalBDE += enthalpy;

    usedValence[b.from] += b.order;
    usedValence[b.to] += b.order;

    const vx = a2.x - a1.x;
    const vy = a2.y - a1.y;
    const vz = a2.z - a1.z;
    const vLen = Math.hypot(vx, vy, vz) || 1;
    neighborVecs[b.from].push({ x: vx / vLen, y: vy / vLen, z: vz / vLen });
    neighborVecs[b.to].push({ x: -vx / vLen, y: -vy / vLen, z: -vz / vLen });

    const enDiff = q2.paulingEN - q1.paulingEN;
    const shift = enDiff * 0.14 * b.order;
    netDelta[b.from] += shift;
    netDelta[b.to] -= shift;
    maxEnDiff = Math.max(maxEnDiff, Math.abs(enDiff));

    dipoleX += vx * shift;
    dipoleY += vy * shift;
    dipoleZ += vz * shift;

    return { enthalpy, enDiff, shift };
  });

  const dipoleMag = Math.hypot(dipoleX, dipoleY, dipoleZ);
  const isPolar = dipoleMag > 0.08;

// 各原子の3D投影および非共有電子対（ローンペア）の3D方向ベクトル算出
  const projectedAtoms = model.atoms.map((a, idx) => {
    const proj = projectFramed3D(a);
    const qSpec = (typeof QUANTUM_ELEMENT_SPECS !== "undefined" && QUANTUM_ELEMENT_SPECS[a.type]) || { z: 6, valenceElectrons: 4, coreColor: "#64748b" };
    const ownNonBonding = Math.max(0, qSpec.valenceElectrons - usedValence[idx]);
    const lonePairs = Math.floor(ownNonBonding / 2);

    const lpTargets = [];
    if (lonePairs > 0) {
      let rx = 0, ry = 0, rz = 0;
      neighborVecs[idx].forEach(v => { rx -= v.x; ry -= v.y; rz -= v.z; });
      let rLen = Math.hypot(rx, ry, rz);
      if (rLen < 0.05) {
        rx = 0; ry = 1; rz = 0; rLen = 1;
      }
      rx /= rLen; ry /= rLen; rz /= rLen;

    if (lonePairs === 1) {
        const pt = projectFramed3D({ x: a.x + rx * 0.72, y: a.y + ry * 0.72, z: a.z + rz * 0.72 });
        lpTargets.push(pt);
      } else {
        let ref = neighborVecs[idx][0] || { x: 1, y: 0, z: 0 };
        let px = ry * ref.z - rz * ref.y;
        let py = rz * ref.x - rx * ref.z;
        let pz = rx * ref.y - ry * ref.x;
        let pLen = Math.hypot(px, py, pz);
        if (pLen < 0.05) {
          ref = Math.abs(rx) < 0.8 ? { x: 1, y: 0, z: 0 } : { x: 0, y: 1, z: 0 };
          px = ry * ref.z - rz * ref.y;
          py = rz * ref.x - rx * ref.z;
          pz = rx * ref.y - ry * ref.x;
          pLen = Math.hypot(px, py, pz) || 1;
        }
        px /= pLen; py /= pLen; pz /= pLen;

        if (lonePairs === 2) {
          const cosA = 0.62;
          const sinA = 0.78;
          [1, -1].forEach(sign => {
            const dx = (rx * cosA + px * sinA * sign) * 0.72;
            const dy = (ry * cosA + py * sinA * sign) * 0.72;
            const dz = (rz * cosA + pz * sinA * sign) * 0.72;
            lpTargets.push(projectFramed3D({ x: a.x + dx, y: a.y + dy, z: a.z + dz }));
          });
        } else {
          const qx = ry * pz - rz * py;
          const qy = rz * px - rx * pz;
          const qz = rx * py - ry * px;
          const cosA = 0.34;
          const sinA = 0.94;
          for (let k = 0; k < lonePairs; k++) {
            const theta = (2 * Math.PI * k) / lonePairs;
            const cosT = Math.cos(theta);
            const sinT = Math.sin(theta);
            const ox = px * cosT + qx * sinT;
            const oy = py * cosT + qy * sinT;
            const oz = pz * cosT + qz * sinT;
            const dx = (rx * cosA + ox * sinA) * 0.72;
            const dy = (ry * cosA + oy * sinA) * 0.72;
            const dz = (rz * cosA + oz * sinA) * 0.72;
            lpTargets.push(projectFramed3D({ x: a.x + dx, y: a.y + dy, z: a.z + dz }));
          }
        }
      }
    }

    return { idx, type: a.type, delta: netDelta[idx], qSpec, lpTargets, proj };
  });

 // Zソート用の描画リスト（単体モード または 3x3x3集合ネットワーク展開）
  const drawList = [];

  if (!isBulk3D) {
    projectedAtoms.forEach(pa => {
      if (pa.proj && pa.proj.visible) {
        drawList.push({ kind: "atom", depth: pa.proj.depth, data: pa });
      }
    });

    model.bonds.forEach((b, bIdx) => {
      const pA = projectedAtoms[b.from];
      const pB = projectedAtoms[b.to];
      if (pA && pB && pA.proj && pB.proj && pA.proj.visible && pB.proj.visible) {
        drawList.push({
          kind: "bondCloud",
          depth: (pA.proj.depth + pB.proj.depth) * 0.5,
          data: {
            pA: pA.proj,
            pB: pB.proj,
            order: b.order,
            metric: bondMetrics[bIdx] || { enthalpy: 340, enDiff: 0, shift: 0 }
          }
        });
      }
    });
  } else {
    const spacing = Math.max(1.9, maxR * 2.35);
    const bulkScale = Math.min(1.0, 1.35 / (spacing * 1.45));
    const bulkVisScale = Math.sqrt(bulkScale);
    const cellMap = new Map();

    for (let ix = -1; ix <= 1; ix++) {
      for (let iy = -1; iy <= 1; iy++) {
        for (let iz = -1; iz <= 1; iz++) {
          const isCenter = (ix === 0 && iy === 0 && iz === 0);
          const parity = ((ix + iy + iz) & 1) ? 1 : -1;
          const rotA = parity * 0.55 + (ix - iz) * 0.25;
          const cosA = Math.cos(rotA);
          const sinA = Math.sin(rotA);

      const projectCellVec = (lx, ly, lz) => {
            const rx = lx * cosA - lz * sinA;
            const rz = lx * sinA + lz * cosA;
            return rotateAndProject3D({
              x: (rx + ix * spacing) * bulkScale,
              y: (ly + iy * spacing) * bulkScale,
              z: (rz + iz * spacing) * bulkScale
            }, w, h);
          };

          const cellAtoms = model.atoms.map((a, idx) => {
            const lx = a.x - cx;
            const ly = a.y - cy;
            const lz = a.z - cz;
            const rx = lx * cosA - lz * sinA;
            const rz = lx * sinA + lz * cosA;
            const wx = rx + ix * spacing;
            const wy = ly + iy * spacing;
            const wz = rz + iz * spacing;
            const proj = projectCellVec(lx, ly, lz);

            const lpTargets = [];
            if (projectedAtoms[idx].lpTargets.length > 0 && neighborVecs[idx].length > 0) {
              let vx = 0, vy = 0, vz = 0;
              neighborVecs[idx].forEach(v => { vx -= v.x; vy -= v.y; vz -= v.z; });
              const vL = Math.hypot(vx, vy, vz) || 1;
              lpTargets.push(projectCellVec(lx + (vx / vL) * 0.72, ly + (vy / vL) * 0.72, lz + (vz / vL) * 0.72));
            }

            return {
              idx,
              type: a.type,
              wx,
              wy,
              wz,
              delta: netDelta[idx],
              qSpec: projectedAtoms[idx].qSpec,
              lpTargets,
              proj,
              alpha: isCenter ? 1.0 : 0.65,
              visScale: bulkVisScale,
              densityScale: isCenter ? 0.85 : 0.2
            };
          });

          cellMap.set(`${ix},${iy},${iz}`, cellAtoms);

          cellAtoms.forEach(ca => {
            if (ca.proj && ca.proj.visible) {
              drawList.push({ kind: "atom", depth: ca.proj.depth, data: ca });
            }
          });

          model.bonds.forEach((b, bIdx) => {
            const cA = cellAtoms[b.from];
            const cB = cellAtoms[b.to];
            if (cA && cB && cA.proj && cB.proj && cA.proj.visible && cB.proj.visible) {
              drawList.push({
                kind: "bondCloud",
                depth: (cA.proj.depth + cB.proj.depth) * 0.5,
                data: {
                  pA: cA.proj,
                  pB: cB.proj,
                  order: b.order,
                 alpha: isCenter ? 0.95 : 0.55,
                  visScale: bulkVisScale,
                  densityScale: isCenter ? 0.85 : 0.2,
                  metric: bondMetrics[bIdx] || { enthalpy: 340, enDiff: 0, shift: 0 }
                }
              });
            }
          });
        }
      }
    }

  // 隣接する分子同士の相互作用（水素結合、双極子引力、分散力）を判定してライン追加
    const polarSet = new Set(["O", "N", "F", "Cl", "Br", "S"]);
    const dirs = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
    let totalCohesionE = 0;
    let primaryForceType = "LONDON DISPERSION";

    for (let ix = -1; ix <= 1; ix++) {
      for (let iy = -1; iy <= 1; iy++) {
        for (let iz = -1; iz <= 1; iz++) {
          const srcAtoms = cellMap.get(`${ix},${iy},${iz}`);
          if (!srcAtoms) continue;
          const isSrcCenter = (ix === 0 && iy === 0 && iz === 0);

          dirs.forEach(([dx, dy, dz]) => {
            const dstAtoms = cellMap.get(`${ix + dx},${iy + dy},${iz + dz}`);
            if (!dstAtoms) return;
            const isDstCenter = ((ix + dx) === 0 && (iy + dy) === 0 && (iz + dz) === 0);

            let bestPair = null;
            let bestScore = Infinity;
            let forceType = "DISPERSION";
            let estEnergy = 0;

            for (let i = 0; i < srcAtoms.length; i++) {
              for (let j = 0; j < dstAtoms.length; j++) {
                const a1 = srcAtoms[i];
                const a2 = dstAtoms[j];
                const d = Math.hypot(a1.wx - a2.wx, a1.wy - a2.wy, a1.wz - a2.wz);
                            const isHBond = (a1.type === "H" && a1.delta > 0.08 && polarSet.has(a2.type) && a2.delta < -0.05) ||
                                (a2.type === "H" && a2.delta > 0.08 && polarSet.has(a1.type) && a1.delta < -0.05);
                const isDipole = Math.abs(a1.delta) > 0.08 && Math.abs(a2.delta) > 0.08 && (a1.delta * a2.delta < 0);
                const hasPi = (a1.type === "C" && a1.qSpec.valenceElectrons > 0) && (a2.type === "C" && a2.qSpec.valenceElectrons > 0); // 簡易判定

                let score = d;
                let energy = 0;
                let fType = "DISPERSION";

                if (isHBond) {
                  score = d * 0.55;
                  energy = 22.5 - (d * 3);
                  fType = "H-BOND";
                } else if (isDipole) {
                  score = d * 0.75;
                  energy = 8.5 - (d * 1.5);
                  fType = "DIPOLE";
                } else if (hasPi) {
                  score = d * 0.85;
                  energy = 4.5 - (d * 0.5);
                  fType = "PI-STACK";
                } else {
                  energy = 1.5 - (d * 0.2);
                }

                if (score < bestScore) {
                  bestScore = score;
                  bestPair = [a1, a2];
                  forceType = fType;
                  estEnergy = Math.max(0.5, energy);
                }
              }
            }

            if (bestPair && bestPair[0].proj.visible && bestPair[1].proj.visible) {
              if (isSrcCenter || isDstCenter) {
                totalCohesionE += estEnergy;
                if (forceType === "H-BOND") primaryForceType = "HYDROGEN BOND";
                else if (forceType === "DIPOLE" && primaryForceType !== "HYDROGEN BOND") primaryForceType = "DIPOLE-DIPOLE";
                else if (forceType === "PI-STACK" && primaryForceType === "LONDON DISPERSION") primaryForceType = "PI-STACKING";
              }
                            drawList.push({
                kind: "interBond",
                depth: (bestPair[0].proj.depth + bestPair[1].proj.depth) * 0.5,
                data: {
                  pA: bestPair[0].proj,
                  pB: bestPair[1].proj,
                  forceType
                }
              });
            }
          });
        }
      }
    }
        // 計算結果をHUD表示用にchemStateへ退避
    chemState.lastCohesionE = totalCohesionE.toFixed(1);
    chemState.lastPrimaryForce = primaryForceType;
  }

  drawList.sort((a, b) => b.depth - a.depth);

drawList.forEach(item => {






 if (item.kind === "interBond") {
      const { pA, pB, forceType } = item.data;
      ctx.save();
      if (forceType === "H-BOND") {
        ctx.strokeStyle = "rgba(56, 189, 248, 0.85)"; // シアン（太）
        ctx.lineWidth = 1.8;
      } else if (forceType === "DIPOLE") {
        ctx.strokeStyle = "rgba(245, 158, 11, 0.65)"; // アンバー（中）
        ctx.lineWidth = 1.3;
      } else if (forceType === "PI-STACK") {
        ctx.strokeStyle = "rgba(168, 85, 247, 0.55)"; // パープル（細）
        ctx.lineWidth = 1.1;
      } else {
        ctx.strokeStyle = "rgba(148, 163, 184, 0.35)"; // グレー（細）
        ctx.lineWidth = 1.0;
      }
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(pA.x, pA.y);
      ctx.lineTo(pB.x, pB.y);
      ctx.stroke();
      ctx.restore();
 } else if (item.kind === "bondCloud") {
      const { pA, pB, order, metric, alpha = 1.0, visScale = visualScale, densityScale = 1.0 } = item.data;
      const dx = pB.x - pA.x;
      const dy = pB.y - pA.y;
      const len = Math.hypot(dx, dy) || 1;
      const nx = -dy / len;
      const ny = dx / len;
      const avgScale = (pA.scale + pB.scale) * 0.5;
      ctx.save();
      ctx.globalAlpha = alpha;

      if (isClassic3D) {

        // なじみのある立体化学構造式モード（単線・二重線・三重線の立体バー）
        const lineW = Math.max(2.0, Math.min(4.2, avgScale * 0.032 * visualScale));
        const gap = Math.max(3.6, Math.min(7.5, avgScale * 0.055 * visualScale));
        const offsets = order === 1 ? [0] : (order === 2 ? [-gap * 0.55, gap * 0.55] : [-gap, 0, gap]);

        ctx.save();
        ctx.lineCap = "round";
        offsets.forEach(off => {
          ctx.strokeStyle = "rgba(15, 23, 42, 0.85)";
          ctx.lineWidth = lineW + 2.2;
          ctx.beginPath();
          ctx.moveTo(pA.x + nx * off, pA.y + ny * off);
          ctx.lineTo(pB.x + nx * off, pB.y + ny * off);
          ctx.stroke();

          ctx.strokeStyle = order >= 2 ? "#7dd3fc" : "#e2e8f0";
          ctx.lineWidth = lineW;
          ctx.beginPath();
          ctx.moveTo(pA.x + nx * off, pA.y + ny * off);
          ctx.lineTo(pB.x + nx * off, pB.y + ny * off);
          ctx.stroke();
        });
        ctx.restore();
      } else {
        // 棒の代わりに2Dインスペクタと同一のガウス減衰・共有電子対ミストを描画（結合強度連動）
        const bde = metric.enthalpy || 340;
        const isWeakBond = bde <= 205;
        const isFragileBond = bde > 205 && bde < 270;
        const isRigidBond = bde >= 400;

        const densityFactor = isWeakBond ? 0.42 : (isFragileBond ? 0.72 : (isRigidBond ? 1.32 : 1.0));
        const spreadFactor = isWeakBond ? 1.28 : (isFragileBond ? 1.12 : (isRigidBond ? 0.86 : 1.0));
        const flickerPulse = isWeakBond ? (0.55 + 0.45 * Math.sin(performance.now() * 0.012)) : 1.0;

      const dotCount = Math.min(260, Math.max(8, Math.round(95 * order * densityFactor * densityScale)));
        const latSigma = (order === 1 ? 0.068 : 0.125) * avgScale * spreadFactor * visScale;
        const polarPower = Math.abs(metric.enDiff) < 0.08 ? 1.0 : (metric.enDiff > 0 ? 0.76 : 1.32);
        const sizeBoost = densityScale < 0.5 ? 1.35 : 1.0;

        for (let i = 0; i < dotCount; i++) {
          const t = Math.pow(Math.random(), polarPower);
          const lateral = gauss() * latSigma;
          const px = pA.x + dx * t + nx * lateral;
          const py = pA.y + dy * t + ny * lateral;

          const endFade = Math.sin(Math.PI * (0.12 + t * 0.76));
          const latFade = Math.exp(-(lateral * lateral) / (2 * latSigma * latSigma));
          const isPiRegion = order > 1 && Math.abs(lateral) > latSigma * 0.62;

          ctx.fillStyle = isPiRegion ? "#a855f7" : "#22d3ee";
          ctx.globalAlpha = endFade * latFade * (0.35 + Math.random() * 0.65) * flickerPulse * alpha;
          const dotSize = (isRigidBond ? 1.48 : (isWeakBond ? 1.15 : 1.35)) * sizeBoost;
          ctx.fillRect(px, py, dotSize, dotSize);
        }
        ctx.globalAlpha = 1.0;
      }

      // テレメトリON時: 結合エネルギー（強度別カラー）と電子偏り方向タグ
      if (showTele) {
        const bde = metric.enthalpy || 340;
        const isWeakBond = bde <= 205;
        const isFragileBond = bde > 205 && bde < 270;
        const isRigidBond = bde >= 400;
        const midX = (pA.x + pB.x) * 0.5;
        const midY = (pA.y + pB.y) * 0.5;
        const polMark = Math.abs(metric.enDiff) < 0.08 ? "=" : (metric.enDiff > 0 ? ">" : "<");
        ctx.font = "9px monospace";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle = "rgba(2, 6, 23, 0.78)";
        ctx.fillRect(midX - 20, midY - 6, 40, 12);
        if (isWeakBond) {
          ctx.fillStyle = "#f87171";
        } else if (isFragileBond) {
          ctx.fillStyle = "#fbbf24";
        } else if (order > 1) {
          ctx.fillStyle = "#e879f9";
        } else if (isRigidBond) {
          ctx.fillStyle = "#34d399";
        } else {
          ctx.fillStyle = "#67e8f9";
        }
      ctx.fillText(`${metric.enthalpy}${polMark}`, midX, midY);
      }
      ctx.restore();
  } else {
      const { type, delta, qSpec, lpTargets, proj, alpha = 1.0, visScale = visualScale, densityScale = 1.0 } = item.data;
      const spec = ELEMENTS[type] || { symbol: type, color: "#475569", strokeColor: "#cbd5e1", textColor: "#f8fafc" };

      if (isClassic3D) {
        // なじみのある立体化学構造式モード（元素記号入り立体球）
        const sphereR = Math.max(6, Math.min(24, (qSpec.z === 1 ? 0.14 : 0.20) * proj.scale * visScale));
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.arc(proj.x, proj.y, sphereR, 0, Math.PI * 2);
        ctx.fillStyle = spec.color || qSpec.coreColor;
        ctx.fill();
        ctx.lineWidth = 1.8;
        ctx.strokeStyle = spec.strokeColor || "#e2e8f0";
        ctx.stroke();

        ctx.fillStyle = spec.textColor || "#f8fafc";
        ctx.font = `bold ${Math.max(10, Math.round(sphereR * 0.95))}px monospace`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(spec.symbol, proj.x, proj.y);

        if (showTele) {
          const dSign = delta > 0.01 ? "+" : "";
          const tagText = Math.abs(delta) <= 0.01 ? "d0.00" : `d${dSign}${delta.toFixed(2)}`;
          ctx.font = "9px monospace";
          ctx.fillStyle = delta < -0.01 ? "#fbbf24" : (delta > 0.01 ? "#38bdf8" : "#94a3b8");
          ctx.fillText(tagText, proj.x, proj.y + sphereR + 9);
        }
        ctx.restore();
      } else {
        const coreR = Math.max(3.2, (qSpec.z === 1 ? 0.065 : 0.095) * proj.scale * visualScale);

        // 1. テレメトリON時: 電子密度偏り(delta+ / delta-)の極薄量子ハロー
        if (showTele && Math.abs(delta) > 0.02) {
          const intensity = Math.min(1, Math.abs(delta) * 2.2);
          const haloR = coreR * (3.2 + intensity * 1.4);
          const haloGrad = ctx.createRadialGradient(proj.x, proj.y, coreR, proj.x, proj.y, haloR);
          if (delta < 0) {
            haloGrad.addColorStop(0, `rgba(245, 158, 11, ${0.32 * intensity})`);
            haloGrad.addColorStop(1, "rgba(245, 158, 11, 0)");
          } else {
            haloGrad.addColorStop(0, `rgba(56, 189, 248, ${0.32 * intensity})`);
            haloGrad.addColorStop(1, "rgba(56, 189, 248, 0)");
          }
          ctx.beginPath();
          ctx.arc(proj.x, proj.y, haloR, 0, Math.PI * 2);
          ctx.fillStyle = haloGrad;
          ctx.fill();
        }

     // 2. 内殻(1s)高密度コア・ミスト（C, N, O）
        if (qSpec.z > 1) {
          const innerSpread = coreR * 1.65;
          const innerCount = Math.max(6, Math.round(36 * densityScale));
          for (let i = 0; i < innerCount; i++) {
            const r = Math.abs(gauss()) * innerSpread;
            const theta = Math.random() * Math.PI * 2;
            const fade = Math.exp(-r / (innerSpread * 1.3));
            ctx.fillStyle = "#94a3b8";
            ctx.globalAlpha = fade * 0.72 * alpha;
            ctx.fillRect(proj.x + Math.cos(theta) * r, proj.y + Math.sin(theta) * r, 1.2, 1.2);
          }
        }

        // 3. 非共有電子対（ローンペア）の3Dガウス減衰アンバーミスト
        const lpCount = Math.max(10, Math.round(60 * densityScale));
        lpTargets.forEach(lpPt => {
          if (!lpPt || !lpPt.visible) return;
          const ldx = lpPt.x - proj.x;
          const ldy = lpPt.y - proj.y;
          const lLen = Math.hypot(ldx, ldy) || 1;
          const lAngle = Math.atan2(ldy, ldx);

          for (let i = 0; i < lpCount; i++) {
            const dist = coreR * 1.1 + Math.abs(gauss()) * (lLen * 0.58);
            const angSpread = gauss() * 0.34;
            const px = proj.x + Math.cos(lAngle + angSpread) * dist;
            const py = proj.y + Math.sin(lAngle + angSpread) * dist;
            const fade = Math.exp(-Math.max(0, dist - coreR) / (lLen * 0.85)) * Math.exp(-(angSpread * angSpread) / 0.2);

            ctx.fillStyle = "#fbbf24";
            ctx.globalAlpha = fade * (0.3 + Math.random() * 0.65) * alpha;
            ctx.fillRect(px, py, 1.25, 1.25);
          }
        });

        ctx.globalAlpha = alpha;

        // 4. 原子核コア点描画（2Dインスペクタと統一されたコアスタイル）
        ctx.fillStyle = qSpec.coreColor;
        ctx.beginPath();
        ctx.arc(proj.x, proj.y, coreR, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#e2e8f0";
        ctx.lineWidth = 1;
        ctx.stroke();

        // 元素記号および部分電荷(delta)タグ
        ctx.font = `bold ${Math.max(10, Math.round(coreR * 1.55))}px monospace`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle = "#f8fafc";
        ctx.fillText(spec.symbol, proj.x, proj.y - coreR - 8);

        if (showTele) {
          const dSign = delta > 0.01 ? "+" : "";
          const tagText = Math.abs(delta) <= 0.01 ? "d0.00" : `d${dSign}${delta.toFixed(2)}`;
          ctx.font = "9px monospace";
          ctx.fillStyle = delta < -0.01 ? "#fbbf24" : (delta > 0.01 ? "#38bdf8" : "#94a3b8");
          ctx.fillText(tagText, proj.x, proj.y + coreR + 9);
        }
      }
    }
  });

// 3D空間左上: 分子名・化学式タイトルHUD（テレメトリON/OFFに関わらず最上段に表示）
  const ev = chemState.lastEvaluation;
  const hasAtoms = Array.isArray(chemState.atoms) && chemState.atoms.length > 0;
  const molObj = ev && (ev.matchedMolecule || ev.molecule || ev.targetMolecule);
  const molName = (molObj && molObj.name) || (ev && (ev.name || ev.moleculeName)) || "";
  const molFormula = (molObj && molObj.formula) || (ev && (ev.formula || ev.molecularFormula)) || "";
  const isMatched = Boolean(ev && ev.status === "STABLE_MATCH");
  const showTitleHud = Boolean(hasAtoms && (molName || molFormula));
  let teleOffsetY = 0;

  if (showTitleHud) {
    ctx.save();
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    const titleLabel = isMatched
      ? (molName || "同定完了分子")
      : (molName ? `${molName} (構築中)` : `構築中 [${molFormula}]`);
    const formulaLabel = isMatched
      ? `${molFormula}  [STABLE MATCH]`
      : `FORMULA: ${molFormula}`;

    if (w < 520) {
      ctx.font = "bold 12px sans-serif";
      ctx.fillStyle = isMatched ? "#f8fafc" : "#cbd5e1";
      ctx.fillText(titleLabel, 8, 6);
      ctx.font = "bold 10px monospace";
      ctx.fillStyle = isMatched ? "#38bdf8" : "#94a3b8";
      ctx.fillText(formulaLabel, 8, 20);
      teleOffsetY = 32;
    } else {
      ctx.font = "bold 16px sans-serif";
      ctx.fillStyle = isMatched ? "#f8fafc" : "#cbd5e1";
      ctx.fillText(titleLabel, 10, 10);
      ctx.font = "bold 12.5px monospace";
      ctx.fillStyle = isMatched ? "#38bdf8" : "#94a3b8";
      ctx.fillText(formulaLabel, 10, 29);
      ctx.strokeStyle = "rgba(56, 189, 248, 0.35)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(10, 46);
      ctx.lineTo(250, 46);
      ctx.stroke();
      teleOffsetY = 42;
    }
    ctx.restore();
  }

  // 3D空間左上: 画面幅に応じたテレメトリHUD（狭い画面では分子に被らない2行コンパクト表示）
  if (showTele) {
    const stab = (typeof analyzeBondStability === "function")
      ? analyzeBondStability(chemState.atoms, chemState.bonds)
      : { weakestLabel: "-", weakestBde: 0, strongestLabel: "-", strongestBde: 0, tier: "MODERATE", tierLabel: "STANDARD" };

    const tierColorMap = {
      TRANSIENT: "#f87171",
      FRAGILE: "#fbbf24",
      MODERATE: "#38bdf8",
      RIGID: "#34d399"
    };
    const weakColor = stab.weakestBde <= 205 ? "#f87171" : (stab.weakestBde < 270 ? "#fbbf24" : "#38bdf8");
    const tierColor = tierColorMap[stab.tier] || "#94a3b8";

    ctx.save();
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
  const cohE = Number(chemState.lastCohesionE) || 0;
    const phase = cohE > 45 ? "SOLID/LIQUID" : (cohE > 15 ? "VOLATILE LIQUID" : "GAS PHASE");

    if (w < 520) {
      ctx.font = "9.5px monospace";
      ctx.fillStyle = "#34d399";
      ctx.fillText(`BDE:-${totalBDE}kJ | ${isPolar ? `POLAR(${dipoleMag.toFixed(2)})` : "NON-POLAR"}`, 8, 6 + teleOffsetY);
      ctx.fillStyle = weakColor;
      ctx.fillText(`WEAK:${stab.weakestLabel}(${stab.weakestBde}) [${stab.tier}]`, 8, 19 + teleOffsetY);
      if (isBulk3D) {
        ctx.fillStyle = "#e879f9";
        ctx.fillText(`COHESION: -${chemState.lastCohesionE}kJ [${chemState.lastPrimaryForce}]`, 8, 32 + teleOffsetY);
      }
    } else {
      ctx.font = "10.5px monospace";
      ctx.fillStyle = "#22d3ee";
      ctx.fillText(`[3D QUANTUM CLOUD TELEMETRY: ACTIVE]`, 10, 10 + teleOffsetY);
      ctx.fillStyle = "#34d399";
      ctx.fillText(`TOTAL BDE     : -${totalBDE} kJ/mol`, 10, 24 + teleOffsetY);
      ctx.fillStyle = weakColor;
      ctx.fillText(`WEAKEST BOND  : ${stab.weakestLabel} (${stab.weakestBde} kJ/mol)`, 10, 38 + teleOffsetY);
      ctx.fillStyle = "#34d399";
      ctx.fillText(`STRONGEST BOND: ${stab.strongestLabel} (${stab.strongestBde} kJ/mol)`, 10, 52 + teleOffsetY);
      ctx.fillStyle = tierColor;
      ctx.fillText(`STABILITY TIER: ${stab.tierLabel}`, 10, 66 + teleOffsetY);
      ctx.fillStyle = isPolar ? "#fbbf24" : "#94a3b8";
      ctx.fillText(`POLARITY      : ${isPolar ? `POLAR (|u|=${dipoleMag.toFixed(2)} D-eq)` : "NON-POLAR (Symmetric)"}`, 10, 80 + teleOffsetY);
            if (isBulk3D) {
        ctx.fillStyle = "#a855f7";
        ctx.fillText(`BULK COHESION : -${chemState.lastCohesionE} kJ/mol (Est. Total)`, 10, 94 + teleOffsetY);
        ctx.fillStyle = "#e879f9";
        ctx.fillText(`PRIMARY FORCE : ${chemState.lastPrimaryForce}`, 10, 108 + teleOffsetY);
        ctx.fillStyle = "#64748b";
        ctx.fillText(`CLOUD KEY     : [CYAN:sigma / PURPLE:pi / AMBER:LonePair]`, 10, 122 + teleOffsetY);
      } else {
        ctx.fillStyle = "#64748b";
        ctx.fillText(`CLOUD KEY     : [CYAN:sigma / PURPLE:pi / AMBER:LonePair]`, 10, 94 + teleOffsetY);
      }
    }
    ctx.restore();
  }
}




// ======================================================================
// 【第6章：UIレンダラー ＆ パネル同期モジュール (UI & Inspectors)】
// リアルタイム判定ステータス表示、発見済みカウンター、解説同期
// ======================================================================
function syncInspectorUI() {
  const res = chemState.lastEvaluation;
  const badgeEl = document.getElementById("status-badge");
  const msgEl = document.getElementById("status-message");
  const detailEl = document.getElementById("molecule-detail");
  const countEl = document.getElementById("atom-count-label");
  const discEl = document.getElementById("discovery-counter");
  const drillBanner = document.getElementById("drill-banner");

if (countEl) countEl.textContent = `原子数: ${chemState.atoms.length} / ${CHEM_ENV.MAX_ATOMS}`;
  if (discEl) discEl.textContent = `発見済み分子: ${chemState.discoveredIds.size} / ${MOLECULE_DB.length}`;
  renderDynamicHintGuide();

  if (drillBanner) {
    if (chemState.drill.active && chemState.drill.currentMission) {
      const m = chemState.drill.currentMission;
      const isSolved = res && res.status === "STABLE_MATCH" && res.molecule && res.molecule.id === m.targetId;
      drillBanner.style.display = "block";
      if (chemState.drill.showingAnswer) {
        drillBanner.style.borderLeftColor = "#f59e0b";
        drillBanner.textContent = `[DRILL Lv.${m.level}/5 | 模範解答表示中] 目標: ${m.targetMolecule.name} (${m.targetMolecule.formula})`;
      } else if (isSolved) {
        drillBanner.style.borderLeftColor = "#10b981";
        drillBanner.textContent = `[MISSION CLEAR - Lv.${m.level}/5] 目標達成: ${m.targetMolecule.name} を正確に構築しました。`;
      } else {
        drillBanner.style.borderLeftColor = "#38bdf8";
        drillBanner.textContent = `[DRILL Lv.${m.level}/5 | ${m.modeLabel}] ${m.symptomHint}`;
      }
    } else {
      drillBanner.style.display = "none";
    }
  }

 if (!res) return;
  if (badgeEl) {
    if (res.isIsovalentAnalog) {
      badgeEl.textContent = "ISOVALENT_ANALOG";
      badgeEl.className = res.status;
      badgeEl.style.background = "#0284c7";
      badgeEl.style.color = "#f0f9ff";
    } else {
      badgeEl.textContent = res.status;
      badgeEl.className = res.status;
      badgeEl.style.background = "";
      badgeEl.style.color = "";
    }
  }
  if (msgEl) msgEl.textContent = res.message;

if (detailEl) {
    if (res.status === "STABLE_MATCH" && res.molecule) {
      detailEl.textContent = `立体形状: ${res.molecule.geometry} | ${res.molecule.desc}`;
    } else {
      detailEl.textContent = "立体構造情報: すべての原子の手の数を過不足なく繋ぐと3D立体モデルが生成されます。";
    }
  }

  updateQuantumInspectorUI();
}

function refreshSimulation() {
  chemState.lastEvaluation = evaluateMoleculeState();
  renderFunctionalBlockDock();
  syncInspectorUI();
  render2DCanvas();
  render3DViewer();
}


// ======================================================================
// 【第7章：ユーザー操作イベント ＆ アプリケーション制御 (Interaction & Loop)】
// タッチ＆マウス統合(Pointer Events)、2D配置/結線/移動/切替、3D回転/ピンチズーム
// ======================================================================
function findAtomAt(x, y) {
  for (let i = chemState.atoms.length - 1; i >= 0; i--) {
    const a = chemState.atoms[i];
    if (Math.hypot(a.x - x, a.y - y) <= CHEM_ENV.HIT_RADIUS_ATOM) {
      return a;
    }
  }
  return null;
}

function pointToSegmentDist(px, py, x1, y1, x2, y2) {
  const l2 = (x2 - x1) ** 2 + (y2 - y1) ** 2;
  if (l2 === 0) return Math.hypot(px - x1, py - y1);
  let t = ((px - x1) * (x2 - x1) + (py - y1) * (y2 - y1)) / l2;
  t = Math.max(0, Math.min(1, t));
  return Math.hypot(px - (x1 + t * (x2 - x1)), py - (y1 + t * (y2 - y1)));
}

function findBondAt(x, y) {
  for (let i = chemState.bonds.length - 1; i >= 0; i--) {
    const b = chemState.bonds[i];
    const a1 = chemState.atoms.find(a => a.id === b.from);
    const a2 = chemState.atoms.find(a => a.id === b.to);
    if (!a1 || !a2) continue;
    if (pointToSegmentDist(x, y, a1.x, a1.y, a2.x, a2.y) <= CHEM_ENV.HIT_DIST_BOND) {
      return b;
    }
  }
  return null;
}

function setup2DInteractions() {
  const canvas = document.getElementById("canvas-2d");
  const viewport = document.getElementById("canvas-2d-viewport");
  if (!canvas) return;

  canvas.style.touchAction = "none";
  if (viewport) viewport.style.touchAction = "pan-x pan-y";

  const activePointers = new Map();
  let lastPinchDist = null;
  let pinchMoved = false;

  const panState = {
    active: false,
    startClientX: 0,
    startClientY: 0,
    startScrollLeft: 0,
    startScrollTop: 0,
    hasPanned: false
  };

  const getLocalPos = (e) => {
    const rect = canvas.getBoundingClientRect();
    const z = chemState.zoom2D || 1.0;
    return { x: (e.clientX - rect.left) / z, y: (e.clientY - rect.top) / z };
  };

  canvas.addEventListener("pointerdown", (e) => {
    canvas.setPointerCapture(e.pointerId);
    activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (activePointers.size >= 2) {
      pinchMoved = true;
      panState.active = false;
      panState.hasPanned = false;
      chemState.dragState.activeAtomId = null;
      chemState.dragState.hasMoved = false;
      const pts = Array.from(activePointers.values());
      lastPinchDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      return;
    }

    pinchMoved = false;
    lastPinchDist = null;

    const pos = getLocalPos(e);
    const hitAtom = findAtomAt(pos.x, pos.y);
    if (hitAtom) {
      chemState.inspector.targetAtomId = hitAtom.id;
      updateQuantumInspectorUI();
      render2DCanvas();
    }

    const isLockedAnswer = chemState.drill.active && chemState.drill.showingAnswer;

    if (!isLockedAnswer && chemState.isEraseMode) {
      if (hitAtom) {
        removeAtom(hitAtom.id);
        refreshSimulation();
        return;
      }
      const hitBond = findBondAt(pos.x, pos.y);
      if (hitBond) {
        saveSnapshot();
        chemState.bonds = chemState.bonds.filter(b => b !== hitBond);
        refreshSimulation();
        return;
      }
    }

    if (!isLockedAnswer && hitAtom) {
      chemState.dragState = {
        activeAtomId: hitAtom.id,
        startX: pos.x,
        startY: pos.y,
        currX: pos.x,
        currY: pos.y,
        hasMoved: false
      };
      return;
    }
    const hitBond = findBondAt(pos.x, pos.y);
    if (!isLockedAnswer && hitBond) {
      cycleBondByInstance(hitBond);
      refreshSimulation();
      return;
    }

    panState.active = true;
    panState.startClientX = e.clientX;
    panState.startClientY = e.clientY;
    panState.startScrollLeft = viewport ? viewport.scrollLeft : 0;
    panState.startScrollTop = viewport ? viewport.scrollTop : 0;
    panState.hasPanned = false;
  });

  canvas.addEventListener("pointermove", (e) => {
    if (!activePointers.has(e.pointerId)) return;
    const prev = activePointers.get(e.pointerId);
    activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (activePointers.size >= 2) {
      const pts = Array.from(activePointers.values());
      const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      if (lastPinchDist && dist > 0) {
        const current = Number(chemState.zoom2D) || 1.0;
        const rawNext = current * (dist / lastPinchDist);
        const next = Math.min(2.5, Math.max(0.4, Math.round(rawNext * 100) / 100));
        if (next !== current) {
          canvas.dataset.prevZoom = String(current);
          if (viewport) {
            const rect = viewport.getBoundingClientRect();
            const midClientX = (pts[0].x + pts[1].x) / 2;
            const midClientY = (pts[0].y + pts[1].y) / 2;
            canvas.dataset.anchorOffsetX = String(Math.max(0, Math.min(viewport.clientWidth, midClientX - rect.left)));
            canvas.dataset.anchorOffsetY = String(Math.max(0, Math.min(viewport.clientHeight, midClientY - rect.top)));
          }
          chemState.zoom2D = next;
          if (typeof resizeAllCanvases === "function") {
            resizeAllCanvases();
          } else {
            render2DCanvas();
          }
        }
      }
      lastPinchDist = dist;
      return;
    }

    if (pinchMoved) return;

    const ds = chemState.dragState;
    if (ds.activeAtomId) {
      const pos = getLocalPos(e);
      ds.currX = pos.x;
      ds.currY = pos.y;
      if (Math.hypot(pos.x - ds.startX, pos.y - ds.startY) > CHEM_ENV.DRAG_THRESHOLD) {
        ds.hasMoved = true;
      }
      render2DCanvas();
      return;
    }

    if (panState.active && viewport) {
      const dx = e.clientX - prev.x;
      void dx;
      const totalDx = e.clientX - panState.startClientX;
      const totalDy = e.clientY - panState.startClientY;
      if (!panState.hasPanned && Math.hypot(totalDx, totalDy) > CHEM_ENV.DRAG_THRESHOLD) {
        panState.hasPanned = true;
      }
      if (panState.hasPanned) {
        viewport.scrollLeft = panState.startScrollLeft - totalDx;
        viewport.scrollTop = panState.startScrollTop - totalDy;
      }
    }
  });

  const endPointer = (e) => {
    activePointers.delete(e.pointerId);
    if (activePointers.size < 2) {
      lastPinchDist = null;
    }

    if (pinchMoved) {
      if (activePointers.size === 0) {
        pinchMoved = false;
      }
      return;
    }

    const ds = chemState.dragState;
    if (ds.activeAtomId) {
      const pos = getLocalPos(e);
      const srcAtom = chemState.atoms.find(a => a.id === ds.activeAtomId);

      if (srcAtom && ds.hasMoved) {
        const targetAtom = findAtomAt(pos.x, pos.y);
        if (targetAtom && targetAtom.id !== srcAtom.id) {
          addOrCycleBond(srcAtom.id, targetAtom.id);
        } else {
          saveSnapshot();
          const pad = CHEM_ENV.GRID_PITCH;
          const maxW = CHEM_ENV.GRID_PITCH * CHEM_ENV.WORKSPACE_COLS;
          const maxH = CHEM_ENV.GRID_PITCH * CHEM_ENV.WORKSPACE_ROWS;
          srcAtom.x = snapToGrid(Math.max(pad, Math.min(maxW - pad, pos.x)));
          srcAtom.y = snapToGrid(Math.max(pad, Math.min(maxH - pad, pos.y)));
        }
      }

      chemState.dragState.activeAtomId = null;
      chemState.dragState.hasMoved = false;
      refreshSimulation();
      return;
    }

    if (panState.active) {
      const wasTap = !panState.hasPanned;
      panState.active = false;
      panState.hasPanned = false;

      if (wasTap && !chemState.isEraseMode && !chemState.drill.active) {
        const pos = getLocalPos(e);
        if (placeSelectedBatch(pos.x, pos.y)) {
          refreshSimulation();
        }
      }
    }
  };

  canvas.addEventListener("pointerup", endPointer);
  canvas.addEventListener("pointercancel", endPointer);
}






function setup3DInteractions() {
  const canvas = document.getElementById("canvas-3d");
  if (!canvas) return;

  const activePointers = new Map();
  let lastPinchDist = null;

canvas.addEventListener("pointerdown", (e) => {
    canvas.setPointerCapture(e.pointerId);
    camera3D.isDragging = true;
    activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (activePointers.size === 2) {
      const pts = Array.from(activePointers.values());
      lastPinchDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
    }
  });


  canvas.addEventListener("pointermove", (e) => {
    if (!activePointers.has(e.pointerId)) return;
    const prev = activePointers.get(e.pointerId);
    activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (activePointers.size === 1) {
      const dx = e.clientX - prev.x;
      const dy = e.clientY - prev.y;
      camera3D.rotY += dx * CHEM_ENV.ROTATE_SENSITIVITY;
      camera3D.rotX += dy * CHEM_ENV.ROTATE_SENSITIVITY;

      const limit = Math.PI / 2 - 0.01;
      camera3D.rotX = Math.max(-limit, Math.min(limit, camera3D.rotX));
      const PI2 = Math.PI * 2;
      camera3D.rotY = (camera3D.rotY % PI2 + PI2) % PI2;
      render3DViewer();
    } else if (activePointers.size === 2) {
      const pts = Array.from(activePointers.values());
      const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      if (lastPinchDist && dist > 0) {
        camera3D.zoom = Math.max(0.4, Math.min(2.5, camera3D.zoom * (dist / lastPinchDist)));
        const slider = document.getElementById("zoom-slider");
        if (slider) slider.value = camera3D.zoom.toFixed(2);
        render3DViewer();
      }
      lastPinchDist = dist;
    }
  });

const endPointer = (e) => {
    activePointers.delete(e.pointerId);
    if (activePointers.size === 0) camera3D.isDragging = false;
    if (activePointers.size < 2) lastPinchDist = null;
  };

  canvas.addEventListener("pointerup", endPointer);
  canvas.addEventListener("pointercancel", endPointer);

  canvas.addEventListener("wheel", (e) => {
    e.preventDefault();
    camera3D.zoom *= (e.deltaY > 0 ? 0.92 : 1.08);
    camera3D.zoom = Math.max(0.4, Math.min(2.5, camera3D.zoom));
    const slider = document.getElementById("zoom-slider");
    if (slider) slider.value = camera3D.zoom.toFixed(2);
    render3DViewer();
  }, { passive: false });
}

function ensureQuantumInspectorHUD() {
  const canvas2d = document.getElementById("canvas-2d");
  const host = document.getElementById("puzzle-stage") || ((canvas2d && canvas2d.parentElement) ? canvas2d.parentElement : document.body);
  if (host !== document.body && getComputedStyle(host).position === "static") {
    host.style.position = "relative";
  }
  let hud = document.getElementById("quantum-inspector-hud");
  if (!hud) {
    hud = document.createElement("div");
    hud.id = "quantum-inspector-hud";
    hud.innerHTML = `
      <div id="qi-header" style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid rgba(34,211,238,0.35); padding-bottom:4px; margin-bottom:6px; color:#22d3ee; font-weight:bold;">
        <span id="qi-target-title">TARGET: NONE [STANDBY]</span>
        <span id="qi-mode-tag" style="font-size:10px; color:#34d399; margin-left:10px;">[CLOUD: LIVE]</span>
      </div>
      <div style="display:flex; gap:10px; align-items:flex-start;">
        <div style="flex-shrink:0; text-align:center;">
          <canvas id="quantum-cloud-canvas" width="116" height="116" style="border:1px solid rgba(34,211,238,0.4); background:#020617 !important; display:block;"></canvas>
          <div style="font-size:9px; color:#64748b; margin-top:2px;">MONTE-CARLO ORBITAL</div>
        </div>
        <div id="qi-basic-info" style="min-width:190px; color:#a7f3d0;"></div>
      </div>
      <div id="qi-deep-info" style="display:none; margin-top:8px; padding-top:6px; border-top:1px dashed rgba(34,211,238,0.4); color:#e2e8f0; max-height:240px; overflow-y:auto;"></div>
    `;
  }

  hud.style.cssText = [
    host !== document.body ? "position: absolute" : "position: fixed",
    "right: 12px",
    host !== document.body ? "bottom: 12px" : "bottom: 54px",
    "z-index: 40",
    "background: rgba(2, 6, 23, 0.94)",
    "border: 1px solid #22d3ee",
    "box-shadow: 0 0 14px rgba(34, 211, 238, 0.25)",
    "color: #34d399",
    "font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
    "font-size: 11px",
    "line-height: 1.45",
    "padding: 8px 10px",
    "border-radius: 4px",
    "max-width: calc(100% - 24px)",
    "pointer-events: auto"
  ].join(";");

  if (hud.parentElement !== host) {
    host.appendChild(hud);
  }
  startQuantumCloudLoop();
}

function formatShellsWithCap(shellsStr) {
  if (!shellsStr || typeof shellsStr !== "string") return shellsStr || "";
  const shellOrder = { K: 1, L: 2, M: 3, N: 4, O: 5, P: 6 };
  return shellsStr
    .split(",")
    .map((part) => {
      const m = part.trim().match(/^([KLMNOP])\s*:\s*(\d+)$/i);
      if (!m) return part.trim();
      const shell = m[1].toUpperCase();
      const count = Number(m[2]);
      const n = shellOrder[shell];
      const maxCap = n ? 2 * n * n : null;
      return maxCap ? `${shell}:${count}/${maxCap}` : `${shell}:${count}`;
    })
    .join(", ");
}

function updateQuantumInspectorUI() {
  ensureQuantumInspectorHUD();
  const hud = document.getElementById("quantum-inspector-hud");
  if (!hud) return;

 hud.style.display = chemState.inspector.visible ? "block" : "none";
  if (!chemState.inspector.visible) return;

if (!hud._pcStyle) {
    hud._pcStyle = {
      left: hud.style.left,
      right: hud.style.right,
      top: hud.style.top,
      width: hud.style.width,
      maxWidth: hud.style.maxWidth,
      maxHeight: hud.style.maxHeight,
      overflowY: hud.style.overflowY,
      overflowX: hud.style.overflowX,
      padding: hud.style.padding,
      fontSize: hud.style.fontSize,
      lineHeight: hud.style.lineHeight
    };
  }

  const isCompact = window.innerWidth <= 600;
  hud.style.boxSizing = "border-box";
  if (isCompact) {
    hud.style.left = "6px";
    hud.style.right = "6px";
    hud.style.top = "6px";
    hud.style.width = "calc(100% - 12px)";
    hud.style.maxWidth = "calc(100% - 12px)";
    hud.style.maxHeight = "52%";
    hud.style.overflowY = "auto";
    hud.style.overflowX = "hidden";
    hud.style.padding = "6px 8px";
    hud.style.fontSize = "10px";
    hud.style.lineHeight = "1.3";
  } else {
    Object.assign(hud.style, hud._pcStyle);
  }
  let targetAtom = chemState.atoms.find(a => a.id === chemState.inspector.targetAtomId);
  if (!targetAtom && chemState.atoms.length > 0) {
    targetAtom = chemState.atoms[0];
    chemState.inspector.targetAtomId = targetAtom.id;
  }

  const titleEl = document.getElementById("qi-target-title");
  const basicEl = document.getElementById("qi-basic-info");
  const deepEl = document.getElementById("qi-deep-info");

  if (!targetAtom) {
    if (titleEl) titleEl.textContent = "TARGET: NONE [WAITING]";
    if (basicEl) basicEl.innerHTML = "<div>STATUS: 原子を配置またはタップしてロックオン</div>";
    if (deepEl) deepEl.style.display = "none";
    return;
  }

  const q = analyzeAtomQuantumState(targetAtom);
  const stateTag = q.isBonded ? "BONDED" : "ISOLATED";
  if (titleEl) {
    titleEl.textContent = `TARGET: ${targetAtom.id} [${q.spec.enName} / ${stateTag}]`;
  }

  const handBar = "#".repeat(Math.min(q.usedValence, q.maxValence)) + "-".repeat(Math.max(0, q.maxValence - q.usedValence));
  const deltaSign = q.deltaCharge > 0.01 ? "+" : "";

  if (basicEl) {
    basicEl.innerHTML = `
      <div style="color:#22d3ee;">Z=${q.spec.z} | ${q.stabilityLabel}</div>
      <div>HANDS : [${handBar}] (${q.usedValence}/${q.maxValence})</div>
      <div>OCTET : ${q.spec.valenceElectrons}/${q.spec.targetOctet} -> <span style="color:#38bdf8; font-weight:bold;">${q.totalShellElectrons}/${q.spec.targetOctet} e-</span></div>
      <div>PHASE : <span style="color:#94a3b8;">ISOLATED</span> -> <span style="color:#34d399;">${q.hybridization}</span></div>
      <div>CHARGE: 0.00 -> <span style="color:#fbbf24;">delta ${deltaSign}${q.deltaCharge.toFixed(2)}</span> (FC:${q.formalCharge >= 0 ? "+" + q.formalCharge : q.formalCharge})</div>
    `;
  }

if (deepEl) {
    if (!chemState.inspector.deepSpec) {
      deepEl.style.display = "none";
    } else {
      deepEl.style.display = "block";
      const linkLines = q.neighbors.length > 0
        ? q.neighbors.map(n => `LINK -> ${n.id}(${n.type}) [${n.order} | ${n.bondDistPm}pm | -${n.enthalpy}kJ]`).join("<br>")
        : "LINK -> NONE (FREE ATOMIC STATE)";

      deepEl.innerHTML = `
        <div style="color:#22d3ee; font-weight:bold; margin:4px 0 2px;">[STATE TRANSITION: PRE -> POST]</div>
        <div style="display:flex; flex-direction:column; gap:2px; font-size:10.5px;">
          <div>CONFIG: <span style="color:#94a3b8;">${q.spec.baseConfig}</span> -> <span style="color:#38bdf8;">${q.bondedConfig}</span></div>
          <div>VSEPR : <span style="color:#94a3b8;">AX0</span> -> <span style="color:#38bdf8;">${q.vseprCode}</span> (${q.idealAngle})</div>
          <div>LONE  : ${Math.floor(q.spec.valenceElectrons / 2)} -> ${q.lonePairs} pairs (${q.ownNonBonding} e-)</div>
          <div>OXID  : 0 -> <span style="color:#fbbf24;">${q.oxidationSum >= 0 ? "+" + q.oxidationSum : q.oxidationSum}</span></div>
          <div>ENERGY: 0 -> <span style="color:#34d399;">-${q.totalBondEnergy} kJ/mol</span></div>
        </div>
        <div style="color:#22d3ee; font-weight:bold; margin:4px 0 2px;">[PHYSICAL CONSTANTS]</div>
        <div style="display:flex; flex-direction:column; gap:2px; font-size:10.5px; color:#cbd5e1;">
        <div>MASS  : ${q.spec.atomicMass} | SHELLS: ${formatShellsWithCap(q.spec.shells)}</div>
          <div>RADIUS: Cov ${q.spec.covalentRadius}pm / VdW ${q.spec.vdwRadius}pm</div>
          <div>EN    : Pauling ${q.spec.paulingEN.toFixed(2)} / Mulliken ${q.spec.mullikenEN}</div>
          <div>ION/AF: IE ${q.spec.ionizationEnergy} / EA ${q.spec.electronAffinity} kJ</div>
          <div>NMR   : ${q.spec.nmrIsotope}</div>
        </div>
        <div style="color:#22d3ee; font-weight:bold; margin:4px 0 2px;">[ACTIVE COVALENT TELEMETRY]</div>
        <div style="font-size:10px; color:#34d399;">${linkLines}</div>
      `;
    }
  }
}

function ensureInspectorButtons() {
  const undoBtn = document.getElementById("btn-undo");
  const rightGroup = undoBtn ? undoBtn.parentElement : null;
  if (!rightGroup) return;

const createBtn = (id, label, html = label) => {
    let btn = document.getElementById(id);
    if (!btn) {
      btn = document.createElement("button");
      btn.id = id;
      btn.title = label;
      btn.setAttribute("aria-label", label);
      btn.innerHTML = html;
      rightGroup.insertBefore(btn, undoBtn);
    }
    return btn;
  };

 createBtn("btn-inspector-toggle", "電子観察", '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="2.5"></circle><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(30 12 12)"></ellipse><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-30 12 12)"></ellipse></svg>');
  createBtn("btn-tele3d-toggle", "3Dテレメトリ", '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>');
}


let hintFilterMode = "all";

function setHintFilterMode(mode) {
  hintFilterMode = mode === "undiscovered" ? "undiscovered" : "all";
  renderDynamicHintGuide();
}

let hintSortMode = "order";

function setHintSortMode(mode) {
  hintSortMode = mode;
  renderDynamicHintGuide();
}

function renderDynamicHintGuide() {
  if (typeof MOLECULE_DB === "undefined" || !Array.isArray(MOLECULE_DB)) return;
  const total = MOLECULE_DB.length;
  const discoveredSet = (typeof chemState !== "undefined" && chemState.discoveredIds) ? chemState.discoveredIds : new Set();
  const discoveredCount = MOLECULE_DB.filter(m => discoveredSet.has(m.id)).length;
  const undiscoveredCount = total - discoveredCount;

  const summaryTitle = document.getElementById("guide-summary-title");
  if (summaryTitle) {
    summaryTitle.textContent = `[GUIDE] 操作マニュアル ＆ 全${total}分子コンプリートヒント集（発見済: ${discoveredCount}/${total}）`;
  }
  const listTitle = document.getElementById("hint-list-title");
  if (listTitle) {
    listTitle.textContent = `全${total}分子 コンプリートヒント集`;
  }

  const btnAll = document.getElementById("hint-filter-all");
  const btnUndisc = document.getElementById("hint-filter-undiscovered");
  if (btnAll && btnUndisc) {
    btnAll.textContent = `すべて (${total})`;
    btnUndisc.textContent = `未発見のみ (${undiscoveredCount})`;
    const isAll = hintFilterMode === "all";
    btnAll.style.background = isAll ? "#0284c7" : "#1e293b";
    btnAll.style.borderColor = isAll ? "#38bdf8" : "#475569";
    btnAll.style.color = isAll ? "#f8fafc" : "#cbd5e1";
    btnUndisc.style.background = !isAll ? "#0284c7" : "#1e293b";
    btnUndisc.style.borderColor = !isAll ? "#38bdf8" : "#475569";
    btnUndisc.style.color = !isAll ? "#f8fafc" : "#cbd5e1";
  }

const currentSortMode = (typeof hintSortMode !== "undefined") ? hintSortMode : "order";
  const getAlphaName = (mol) => {
    const raw = String(mol.name || "");
    const match = raw.match(/\(([^()]+)\)\s*$/);
    return (match ? match[1] : raw).trim();
  };

  const grid = document.getElementById("hint-grid-container");
  if (grid) {
    const items = MOLECULE_DB.map((mol, idx) => ({ mol, idx }))
      .filter(({ mol }) => {
        if (hintFilterMode === "undiscovered") {
          return !discoveredSet.has(mol.id);
        }
        return true;
      })
      .sort((a, b) => {
        if (currentSortMode === "undiscovered") {
          const aFound = discoveredSet.has(a.mol.id) ? 1 : 0;
          const bFound = discoveredSet.has(b.mol.id) ? 1 : 0;
          return (aFound - bFound) || (a.idx - b.idx);
        }
        if (currentSortMode === "formula") {
          return String(a.mol.formula || "").localeCompare(String(b.mol.formula || ""), "en", { numeric: true }) || (a.idx - b.idx);
        }
        if (currentSortMode === "nameAlpha") {
          return getAlphaName(a.mol).localeCompare(getAlphaName(b.mol), "en", { sensitivity: "base" }) || (a.idx - b.idx);
        }
        return a.idx - b.idx;
      });

    if (items.length === 0) {
      grid.innerHTML = `<div style="grid-column: 1 / -1; color: #10b981; font-weight: bold;">全${total}分子をすべて発見しました。コンプリート達成です。</div>`;
    } else {
      grid.innerHTML = items.map(({ mol, idx }) => {
        const isFound = discoveredSet.has(mol.id);
        const badge = isFound
          ? `<span style="color: #10b981; font-weight: bold;">[発見済]</span> `
          : `<span style="color: #94a3b8;">[未発見]</span> `;
        const rowStyle = isFound ? ` style="opacity: 0.78;"` : "";
        return `<div${rowStyle}>${badge}<b>${idx + 1}. ${mol.formula}（${mol.name}）:</b> ${mol.geometry || ""}</div>`;
      }).join("");
    }
  }
}


function syncDrillToolbarUI() {
  ensureInspectorButtons();
  renderDynamicHintGuide();
  chemState.inspector.deepSpec = true;  const isDrill = chemState.drill.active;
  const inspBtn = document.getElementById("btn-inspector-toggle");
  const tele3dBtn = document.getElementById("btn-tele3d-toggle");
const drillModeBtn = document.getElementById("btn-drill-mode");
  const typeBtn = document.getElementById("btn-drill-type");
  const levelBtn = document.getElementById("btn-drill-level");
  const nextBtn = document.getElementById("btn-next-drill");
  const ansBtn = document.getElementById("btn-answer-toggle");
  const elButtons = document.querySelectorAll(".el-btn");
  const isMarathon = chemState.drill.type === "MARATHON";

if (inspBtn) {
    inspBtn.classList.toggle("active", chemState.inspector.visible);
  }

 if (tele3dBtn) {
    tele3dBtn.style.display = "inline-block";
    tele3dBtn.classList.toggle("active", chemState.inspector.telemetry3D);
  }

if (drillModeBtn) {
    drillModeBtn.style.display = "inline-flex";
    drillModeBtn.textContent = "DRILL";
    drillModeBtn.classList.toggle("active", isDrill);
  }
  if (typeBtn) {
    typeBtn.style.display = isDrill ? "inline-flex" : "none";
    typeBtn.disabled = !isDrill;
    typeBtn.style.opacity = "1.0";
    typeBtn.textContent = isMarathon ? "ADV" : "BASIC";
    typeBtn.classList.toggle("active", isDrill);
  }
  if (levelBtn) {
    levelBtn.style.display = isDrill ? "inline-flex" : "none";
    levelBtn.disabled = !isDrill;
    levelBtn.style.opacity = "1.0";
    levelBtn.textContent = isMarathon
      ? (DRILL_COURSE_LABELS[chemState.drill.marathonCourse] || DRILL_COURSE_LABELS.EVOLUTION)
      : `LV.${chemState.drill.level}`;
  }

  if (nextBtn) {
    nextBtn.style.display = isDrill ? "inline-flex" : "none";
    nextBtn.disabled = !isDrill;
    nextBtn.style.opacity = "1.0";
    nextBtn.textContent = "NEXT";
  }
 if (ansBtn) {
    ansBtn.style.display = isDrill ? "inline-flex" : "none";
    ansBtn.disabled = !isDrill;
    ansBtn.style.opacity = "1.0";
    ansBtn.textContent = "ANS";
    ansBtn.classList.toggle("active", chemState.drill.showingAnswer && isDrill);
  }
  const foodCheckBtn = document.getElementById("btn-drill-food-check");
  if (foodCheckBtn) {
    foodCheckBtn.style.display = isDrill ? "inline-flex" : "none";
    foodCheckBtn.disabled = !isDrill;
    foodCheckBtn.style.opacity = "1.0";
  }
  elButtons.forEach(btn => {
    btn.style.opacity = isDrill ? "0.45" : "1.0";
  });
}

const ELEMENT_SUBMENU_DEFS = {
  C: [
    { mode: "SINGLE", label: "C (単原子)", tone: "single" },
    { mode: "BENZENE", label: "ベンゼン環 (C6芳香環)", tone: "benzene" },
    { mode: "CYCLOHEXANE", label: "ヘキサ環 (C6飽和環)", tone: "cyclohexane" },
    { mode: "BLOCK:METHYL", label: "-CH3 (メチル基)", tone: "c-block" },
    { mode: "BLOCK:ETHYL", label: "-C2H5 (エチル基)", tone: "c-block" },
    { mode: "BLOCK:ALDEHYDE", label: "-CHO (アルデヒド基)", tone: "c-block" },
    { mode: "BLOCK:CARBOXYL", label: "-COOH (カルボキシ基)", tone: "c-block" },
    { mode: "BLOCK:PHENYL", label: "Ph- (フェニル基)", tone: "c-block" }
  ],
  O: [
    { mode: "SINGLE", label: "O (単原子)", tone: "single" },
    { mode: "BLOCK:HYDROXYL", label: "-OH (ヒドロキシ基)", tone: "o-block" }
  ],
  N: [
    { mode: "SINGLE", label: "N (単原子)", tone: "single" },
    { mode: "BLOCK:AMINO", label: "-NH2 (アミノ基)", tone: "n-block" }
  ],
  S: [
    { mode: "SINGLE", label: "S (単原子)", tone: "single" },
    { mode: "BLOCK:THIOL", label: "-SH (チオール基)", tone: "s-block" }
  ]
};

function renderFunctionalBlockDock() {
  const elGroup = document.getElementById("element-palette");
  if (!elGroup) return;

  const oldDivider = document.getElementById("palette-block-divider");
  if (oldDivider) oldDivider.remove();
  elGroup.querySelectorAll(".block-btn").forEach(b => b.remove());

  const modes = chemState.elementModes || { C: "SINGLE", O: "SINGLE", N: "SINGLE", S: "SINGLE" };

  elGroup.querySelectorAll(".el-btn[data-el]").forEach(elBtn => {
    const sym = elBtn.dataset.el;
    const active = !chemState.isEraseMode && chemState.selectedElements.has(sym);
    elBtn.classList.toggle("active", active);
    elBtn.classList.remove("c-mode-benzene", "c-mode-cyclohexane", "sub-mode-c-block", "sub-mode-o-block", "sub-mode-n-block", "sub-mode-s-block");

    const mode = modes[sym] || "SINGLE";
    if (mode === "BENZENE") {
      elBtn.textContent = "C6π";
      elBtn.classList.add("c-mode-benzene");
    } else if (mode === "CYCLOHEXANE") {
      elBtn.textContent = "C6σ";
      elBtn.classList.add("c-mode-cyclohexane");
    } else if (mode.startsWith("BLOCK:")) {
      const blkId = mode.slice(6);
      const blk = FUNCTIONAL_BLOCKS[blkId];
      elBtn.textContent = blk ? blk.label : `${sym} (${ELEMENTS[sym].valence})`;
      elBtn.classList.add(`sub-mode-${sym.toLowerCase()}-block`);
    } else if (ELEMENTS[sym]) {
      elBtn.textContent = `${sym} (${ELEMENTS[sym].valence})`;
    }
  });

  const subMenu = document.getElementById("carbon-mode-menu");
  if (subMenu && subMenu.dataset.targetEl) {
    const currentMode = modes[subMenu.dataset.targetEl] || "SINGLE";
    subMenu.querySelectorAll("button[data-mode]").forEach(mBtn => {
      mBtn.classList.toggle("active", mBtn.dataset.mode === currentMode);
    });
  }
}

function ensureElementButtons() {
  const elGroup = document.getElementById("element-palette");
  if (!elGroup) return;

  Object.keys(ELEMENTS).forEach(sym => {
    if (!elGroup.querySelector(`.el-btn[data-el="${sym}"]`)) {
      const btn = document.createElement("button");
      btn.className = "el-btn";
      btn.dataset.el = sym;
      btn.textContent = `${sym} (${ELEMENTS[sym].valence})`;
      elGroup.appendChild(btn);
    }
  });
  renderFunctionalBlockDock();
}


function applyFixedToolbarLayout() {
  // 左右ペインの上部ヘッダーバーを検出し高さを完全統一
  const puzzleStage = document.getElementById("puzzle-stage");
  const canvas2d = document.getElementById("canvas-2d");
  const leftHeader = (puzzleStage && puzzleStage.previousElementSibling)
    ? puzzleStage.previousElementSibling
    : (canvas2d ? canvas2d.previousElementSibling : null);

  const resetCamBtn = document.getElementById("btn-reset-cam");
  let rightHeader = null;
  let cur = resetCamBtn ? resetCamBtn.parentElement : null;
  while (cur && cur !== document.body) {
    if (cur.nextElementSibling && cur.nextElementSibling.querySelector("canvas")) {
      rightHeader = cur;
      break;
    }
    cur = cur.parentElement;
  }

  if (leftHeader) leftHeader.setAttribute("data-chemsim-pane-header", "aligned");
  if (rightHeader) rightHeader.setAttribute("data-chemsim-pane-header", "aligned");

  let styleEl = document.getElementById("chemsim-fixed-toolbar-style");
  if (!styleEl) {
    styleEl = document.createElement("style");
    styleEl.id = "chemsim-fixed-toolbar-style";
    document.head.appendChild(styleEl);
  }

  styleEl.textContent = `
    [data-chemsim-pane-header="aligned"] {
      display: flex !important;
      align-items: center !important;
      justify-content: space-between !important;
      height: 32px !important;
      min-height: 32px !important;
      max-height: 32px !important;
      padding: 0 10px !important;
      box-sizing: border-box !important;
    }
    [data-chemsim-pane-header="aligned"] button {
      height: 22px !important;
      min-height: 22px !important;
      line-height: 1 !important;
      padding: 0 8px !important;
      font-size: 11px !important;
      margin: 0 !important;
    }
    [data-chemsim-pane-header="aligned"] input[type="range"] {
      height: 16px !important;
      margin: 0 4px !important;
      vertical-align: middle !important;
    }
  `;
}

function setupToolbarUI() {
  ensureElementButtons();
  ensureInspectorButtons();
  applyFixedToolbarLayout();
  ensureQuantumInspectorHUD();
 const elButtons = document.querySelectorAll(".el-btn[data-el]");
  const eraseBtn = document.getElementById("btn-erase-mode");
  const autoSnapBtn = document.getElementById("btn-autosnap-toggle");

const subMenu = document.getElementById("carbon-mode-menu");
  const elPalette = document.getElementById("element-palette");

  function closeElementSubMenu() {
    if (subMenu) {
      subMenu.classList.remove("open");
      subMenu.dataset.targetEl = "";
    }
  }

  function openElementSubMenu(sym, anchorBtn) {
    if (!subMenu || !ELEMENT_SUBMENU_DEFS[sym]) return;
    const modes = chemState.elementModes || { C: "SINGLE", O: "SINGLE", N: "SINGLE", S: "SINGLE" };
    const currentMode = modes[sym] || "SINGLE";
    subMenu.dataset.targetEl = sym;
    subMenu.innerHTML = ELEMENT_SUBMENU_DEFS[sym].map(opt => {
      const isAct = opt.mode === currentMode ? " active" : "";
      return `<button type="button" data-mode="${opt.mode}" data-tone="${opt.tone}" class="${isAct}">${opt.label}</button>`;
    }).join("");

    subMenu.querySelectorAll("button[data-mode]").forEach(mBtn => {
      mBtn.addEventListener("click", () => {
        if (chemState.drill.active) return;
        chemState.isEraseMode = false;
        if (eraseBtn) eraseBtn.classList.remove("active");
        const chosen = mBtn.dataset.mode || "SINGLE";
        chemState.elementModes[sym] = chosen;
        if (sym === "C") chemState.carbonMode = chosen;
        chemState.selectedElements.add(sym);
        closeElementSubMenu();
        renderFunctionalBlockDock();
      });
    });

    const scrollOffset = elPalette ? elPalette.scrollTop : 0;
    const topPos = Math.max(4, (anchorBtn ? anchorBtn.offsetTop - scrollOffset : 4));
    subMenu.style.top = `${topPos}px`;
    subMenu.classList.add("open");
  }

  elButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      if (chemState.drill.active) return;
      chemState.isEraseMode = false;
      if (eraseBtn) eraseBtn.classList.remove("active");
      const sym = btn.dataset.el;

      if (ELEMENT_SUBMENU_DEFS[sym] && subMenu) {
        const isAlreadySelected = chemState.selectedElements.has(sym);
        const isOpenForThis = subMenu.classList.contains("open") && subMenu.dataset.targetEl === sym;
        if (!isAlreadySelected) {
          chemState.selectedElements.add(sym);
          openElementSubMenu(sym, btn);
        } else if (!isOpenForThis) {
          openElementSubMenu(sym, btn);
        } else {
          chemState.selectedElements.delete(sym);
          closeElementSubMenu();
        }
      } else {
        closeElementSubMenu();
        if (chemState.selectedElements.has(sym)) {
          chemState.selectedElements.delete(sym);
        } else {
          chemState.selectedElements.add(sym);
        }
      }
      renderFunctionalBlockDock();
    });
  });

const canvas2dEl = document.getElementById("canvas-2d");
  if (canvas2dEl) {
    canvas2dEl.addEventListener("pointerdown", closeElementSubMenu);
    canvas2dEl.addEventListener("wheel", (e) => {
      e.preventDefault();
      const step = 0.1;
      const current = chemState.zoom2D || 1.0;
      const delta = e.deltaY < 0 ? step : -step;
      const next = Math.min(2.0, Math.max(0.4, Math.round((current + delta) * 10) / 10));
    if (next !== current) {
        chemState.zoom2D = next;
        const vp = document.getElementById("canvas-2d-viewport");
        if (vp) {
          const rect = vp.getBoundingClientRect();
          canvas2dEl.dataset.anchorOffsetX = String(Math.max(0, Math.min(vp.clientWidth, e.clientX - rect.left)));
          canvas2dEl.dataset.anchorOffsetY = String(Math.max(0, Math.min(vp.clientHeight, e.clientY - rect.top)));
        }
        resizeAllCanvases();
      }
    }, { passive: false });
  }


  if (eraseBtn) {
    eraseBtn.addEventListener("click", () => {
      chemState.isEraseMode = !chemState.isEraseMode;
      eraseBtn.classList.toggle("active", chemState.isEraseMode);
      closeElementSubMenu();
    if (chemState.isEraseMode) {
        document.querySelectorAll("#element-palette .el-btn").forEach(b => b.classList.remove("active"));
      } else if (!chemState.drill.active) {
        renderFunctionalBlockDock();
      }
    });
  }

if (autoSnapBtn) {
    autoSnapBtn.addEventListener("click", () => {
      chemState.autoSnap = !chemState.autoSnap;
      autoSnapBtn.classList.toggle("active", chemState.autoSnap);
    });
  }


  const inspBtn = document.getElementById("btn-inspector-toggle");
  if (inspBtn) {
    inspBtn.addEventListener("click", () => {
      chemState.inspector.visible = !chemState.inspector.visible;
      syncDrillToolbarUI();
      updateQuantumInspectorUI();
    });
  }

const deepBtn = document.getElementById("btn-deepspec-toggle");
  if (deepBtn) {
    deepBtn.addEventListener("click", () => {
      chemState.inspector.deepSpec = !chemState.inspector.deepSpec;
      syncDrillToolbarUI();
      updateQuantumInspectorUI();
    });
  }

  const tele3dBtn = document.getElementById("btn-tele3d-toggle");
  if (tele3dBtn) {
    tele3dBtn.addEventListener("click", () => {
      chemState.inspector.telemetry3D = !chemState.inspector.telemetry3D;
      syncDrillToolbarUI();
      render3DViewer();
    });
  }


const drillModeBtn = document.getElementById("btn-drill-mode");
  if (drillModeBtn) {
    drillModeBtn.addEventListener("click", () => {
      if (!chemState.drill.active) {
        startNewDrill(chemState.drill.level);
      } else {
        chemState.drill.active = false;
        chemState.drill.showingAnswer = false;
        chemState.drill.currentMission = null;
        syncDrillToolbarUI();
        refreshSimulation();
      }
    });
  }

  const typeBtn = document.getElementById("btn-drill-type");
  if (typeBtn) {
    typeBtn.addEventListener("click", () => {
      chemState.drill.type = chemState.drill.type === "BASIC" ? "MARATHON" : "BASIC";
      startNewDrill(chemState.drill.level);
    });
  }

  const levelBtn = document.getElementById("btn-drill-level");
  if (levelBtn) {
    levelBtn.addEventListener("click", () => {
    if (chemState.drill.type === "BASIC") {
        chemState.drill.level = (chemState.drill.level % 5) + 1;
      } else {
        const courses = Object.keys(DRILL_COURSE_LABELS);
        const idx = courses.indexOf(chemState.drill.marathonCourse);
        chemState.drill.marathonCourse = courses[(idx + 1) % courses.length];
        chemState.drill.marathonIndex = 0;
      }
      startNewDrill(chemState.drill.level);
    });
  }

const nextBtn = document.getElementById("btn-next-drill");
  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      if (chemState.drill.type === "MARATHON") {
        chemState.drill.marathonIndex += 1;
      }
      startNewDrill(chemState.drill.level);
    });
  }

  const ansBtn = document.getElementById("btn-answer-toggle");
  if (ansBtn) {
    ansBtn.addEventListener("click", toggleAnswerDisplay);
  }

  const undoBtn = document.getElementById("btn-undo");
  if (undoBtn) {
    undoBtn.addEventListener("click", () => {
      if (chemState.drill.active && chemState.drill.showingAnswer) return;
      undoAction();
    });
  }

 const clearBtn = document.getElementById("btn-clear");
  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      if (chemState.drill.active && chemState.drill.showingAnswer) return;
      if (chemState.drill.active && chemState.drill.currentMission) {
        saveSnapshot();
        const mission = chemState.drill.currentMission;
        chemState.atoms = Array.isArray(mission.initialAtoms)
          ? JSON.parse(JSON.stringify(mission.initialAtoms))
          : [];
        chemState.bonds = Array.isArray(mission.initialBonds)
          ? JSON.parse(JSON.stringify(mission.initialBonds))
          : [];
        refreshSimulation();
      } else {
        clearWorkspace(true);
      }
    });
  }

// 3Dズームシークバー削除済み（ホイール・ピンチ操作のみ使用）


// 分子全体の重心を50x50グリッドの中央(800,800)へ移動し、画面をスクロールする関数
  window.centerMoleculeInWorkspace = function() {
    if (!chemState.atoms || chemState.atoms.length === 0) return;
    let cx = 0, cy = 0;
    chemState.atoms.forEach(a => { cx += a.x; cy += a.y; });
    cx /= chemState.atoms.length;
    cy /= chemState.atoms.length;
    const dx = 800 - cx;
    const dy = 800 - cy;
    chemState.atoms.forEach(a => {
      a.x += dx;
      a.y += dy;
    });
    const vp = document.getElementById("canvas-2d-viewport");
    if (vp) {
      const z = chemState.zoom2D || 1.0;
      vp.scrollLeft = Math.max(0, 800 * z - vp.clientWidth / 2);
      vp.scrollTop = Math.max(0, 800 * z - vp.clientHeight / 2);
    }


 if (typeof refreshSimulation === "function") refreshSimulation();
  };

const autoRotBtn = document.getElementById("btn-auto-rotate");

  if (autoRotBtn) {
    autoRotBtn.addEventListener("click", () => {
      camera3D.autoRotate = !camera3D.autoRotate;
      autoRotBtn.classList.toggle("active", camera3D.autoRotate);
    });
  }

const resetCamBtn = document.getElementById("btn-reset-cam");
  if (resetCamBtn) {
    resetCamBtn.addEventListener("click", () => {
      camera3D.rotX = CHEM_ENV.DEFAULT_ROT_X;
      camera3D.rotY = CHEM_ENV.DEFAULT_ROT_Y;
      camera3D.zoom = 1.0;
      render3DViewer();
    });
  }

  syncDrillToolbarUI();
}


function resizeAllCanvases() {
  const c2d = document.getElementById("canvas-2d");
  const vp2d = document.getElementById("canvas-2d-viewport");
  if (c2d && vp2d) {
    const z = chemState.zoom2D || 1.0;
    const prevZ = parseFloat(c2d.dataset.prevZoom) || 1.0;
    const hasViewport = vp2d.clientWidth > 0 && vp2d.clientHeight > 0;
    const minW = CHEM_ENV.GRID_PITCH * CHEM_ENV.WORKSPACE_COLS;
    const minH = CHEM_ENV.GRID_PITCH * CHEM_ENV.WORKSPACE_ROWS;

    // カーソル基準アンカーが指定されていれば優先、なければ現在のビューポート中央を基準にする
    const hasCursorAnchor = c2d.dataset.anchorOffsetX !== undefined && c2d.dataset.anchorOffsetY !== undefined;
    const offsetX = hasCursorAnchor ? parseFloat(c2d.dataset.anchorOffsetX) : (vp2d.clientWidth / 2);
    const offsetY = hasCursorAnchor ? parseFloat(c2d.dataset.anchorOffsetY) : (vp2d.clientHeight / 2);
    delete c2d.dataset.anchorOffsetX;
    delete c2d.dataset.anchorOffsetY;

    let focusX = hasViewport ? (vp2d.scrollLeft + offsetX) / prevZ : (minW / 2);
    let focusY = hasViewport ? (vp2d.scrollTop + offsetY) / prevZ : (minH / 2);

    // スクロール位置が0に張り付いている初期状態からのズーム時は配置済み原子の重心（または論理中心）を基準にする
    if (hasViewport && vp2d.scrollLeft === 0 && vp2d.scrollTop === 0 && !hasCursorAnchor) {
      if (Array.isArray(chemState.atoms) && chemState.atoms.length > 0) {
        let sumX = 0, sumY = 0;
        chemState.atoms.forEach(a => { sumX += a.x; sumY += a.y; });
        focusX = sumX / chemState.atoms.length;
        focusY = sumY / chemState.atoms.length;
      } else {
        focusX = minW / 2;
        focusY = minH / 2;
      }
    }

    // 縮小時にキャンバスがビューポートより小さくなってscrollLeftが0にリセットされるのを防ぐ
    const targetW = Math.max(vp2d.clientWidth || 0, Math.round(minW * z));
    const targetH = Math.max(vp2d.clientHeight || 0, Math.round(minH * z));
    c2d.width = targetW;
    c2d.height = targetH;
    c2d.style.width = `${targetW}px`;
    c2d.style.height = `${targetH}px`;
    c2d.dataset.prevZoom = String(z);

    if (hasViewport) {
      vp2d.scrollLeft = Math.max(0, Math.round(focusX * z - offsetX));
      vp2d.scrollTop = Math.max(0, Math.round(focusY * z - offsetY));
    }
  }
  const c3d = document.getElementById("canvas-3d");
  if (c3d && c3d.parentElement) {
    const rect = c3d.parentElement.getBoundingClientRect();
    const headerH = c3d.previousElementSibling ? c3d.previousElementSibling.offsetHeight : 0;
    c3d.width = Math.max(100, Math.floor(rect.width));
    c3d.height = Math.max(100, Math.floor(rect.height - headerH));
  }

 render2DCanvas();
  render3DViewer();
}


// 図鑑



function initMoleculeGallery() {
  if (window.__chemGalleryInitialized) return;
  window.__chemGalleryInitialized = true;

  const captureInitialMethaneAnchor = () => {
    if (window.__initialMethaneAnchor) return window.__initialMethaneAnchor;
    const viewport = document.getElementById("canvas-2d-viewport");
    const canvas = document.getElementById("canvas-2d");
    if (typeof chemState !== "undefined" && Array.isArray(chemState.atoms) && chemState.atoms.length > 0) {
      let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
      chemState.atoms.forEach(a => {
        if (a.x < minX) minX = a.x;
        if (a.x > maxX) maxX = a.x;
        if (a.y < minY) minY = a.y;
        if (a.y > maxY) maxY = a.y;
      });
      window.__initialMethaneAnchor = {
        cx: Math.round((minX + maxX) / 2),
        cy: Math.round((minY + maxY) / 2),
        scrollLeft: viewport ? viewport.scrollLeft : 0,
        scrollTop: viewport ? viewport.scrollTop : 0
      };
      return window.__initialMethaneAnchor;
    }
    const fallbackW = canvas ? canvas.width : 960;
    const fallbackH = canvas ? canvas.height : 720;
    const viewW = (viewport && viewport.clientWidth > 0) ? viewport.clientWidth : 480;
    const viewH = (viewport && viewport.clientHeight > 0) ? viewport.clientHeight : 360;
    return {
      cx: Math.round(fallbackW / 2),
      cy: Math.round(fallbackH / 2),
      scrollLeft: Math.max(0, Math.round(fallbackW / 2 - viewW / 2)),
      scrollTop: Math.max(0, Math.round(fallbackH / 2 - viewH / 2))
    };
  };

  setTimeout(captureInitialMethaneAnchor, 0);

  const drillGroup = document.getElementById("group-drill");
  if (drillGroup && !document.getElementById("btn-gallery-toggle")) {
    const galleryGroup = document.createElement("div");
    galleryGroup.className = "btn-group";
    galleryGroup.id = "group-gallery";
    const btn = document.createElement("button");
    btn.id = "btn-gallery-toggle";
    btn.type = "button";
    btn.textContent = "図鑑";
    galleryGroup.appendChild(btn);
    drillGroup.parentNode.insertBefore(galleryGroup, drillGroup);
  }

const syncGalleryToggleActive = (isOpen) => {
    const toggleBtn = document.getElementById("btn-gallery-toggle");
    if (toggleBtn) toggleBtn.classList.toggle("active", Boolean(isOpen));
  };

  const buildGalleryModal = () => {
    let modal = document.getElementById("gallery-modal");
    if (modal) return modal;

    modal = document.createElement("div");
    modal.id = "gallery-modal";

    const header = document.createElement("div");
    header.style.cssText = "display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid #334155; padding-bottom:6px; flex-shrink:0;";

    const title = document.createElement("div");
    title.textContent = `図鑑 (全${MOLECULE_DB.length}種) - タップで2D/3D即時展開`;
    title.style.cssText = "color:#38bdf8; font-weight:bold; font-size:12px;";

    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.textContent = "閉じる";
    closeBtn.style.cssText = "background:#ef4444; border:none; color:#fff; padding:4px 12px; border-radius:4px; font-size:11px; font-weight:bold; cursor:pointer;";
   closeBtn.addEventListener("click", () => {
      modal.classList.remove("open");
      syncGalleryToggleActive(false);
    });

  const sortBtn = document.createElement("button");
    sortBtn.type = "button";
    sortBtn.textContent = "並替: 登録順";
    sortBtn.style.cssText = "background:#1e293b; border:1px solid #475569; color:#e2e8f0; padding:4px 10px; border-radius:4px; font-size:11px; font-weight:bold; cursor:pointer;";

    const headerRight = document.createElement("div");
    headerRight.style.cssText = "display:flex; align-items:center; gap:6px;";
    headerRight.appendChild(sortBtn);
    headerRight.appendChild(closeBtn);

    header.appendChild(title);
    header.appendChild(headerRight);
    modal.appendChild(header);

    const grid = document.createElement("div");
    grid.className = "gallery-grid";

const METAL_SET = new Set(["Li", "Na", "K", "Mg", "Ca", "Al", "Ti", "Fe", "Ni", "Cu", "Zn", "Ag", "Au"]);

    MOLECULE_DB.forEach(mol => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "gallery-btn";
      btn.title = `${mol.name} (${mol.formula})`;

      const mAtoms = (mol.model3D && Array.isArray(mol.model3D.atoms)) ? mol.model3D.atoms : [];
      const mBonds = (mol.model3D && Array.isArray(mol.model3D.bonds)) ? mol.model3D.bonds : [];
      const atomCount = mAtoms.length;
      const bondCount = mBonds.length;
      const ringCount = atomCount > 0 ? Math.max(0, bondCount - atomCount + 1) : 0;

    const nameSpan = document.createElement("span");
      nameSpan.className = "g-name";
      nameSpan.textContent = mol.name.split(" (")[0];

      const formulaSpan = document.createElement("span");
      formulaSpan.className = "g-formula";
      formulaSpan.textContent = mol.formula;

      btn.appendChild(nameSpan);
      btn.appendChild(formulaSpan);



      btn.addEventListener("click", () => {
        if (chemState.drill.active) {
          chemState.drill.active = false;
          chemState.drill.showingAnswer = false;
          chemState.drill.currentMission = null;
          chemState.drill.savedUserBonds = null;
          syncDrillToolbarUI();
        }

        const anchor = captureInitialMethaneAnchor();
        const viewport = document.getElementById("canvas-2d-viewport");
        const canvas = document.getElementById("canvas-2d");
        const viewW = (viewport && viewport.clientWidth > 0) ? viewport.clientWidth : (canvas ? canvas.width : 480);
        const viewH = (viewport && viewport.clientHeight > 0) ? viewport.clientHeight : (canvas ? canvas.height : 360);

        const srcAtoms = (mol.model3D && mol.model3D.atoms) ? mol.model3D.atoms : [];
        const srcBonds = (mol.model3D && mol.model3D.bonds) ? mol.model3D.bonds : [];

        const projected = srcAtoms.map(a => ({
          type: a.type,
          px: (a.x || 0) + (a.z || 0) * 0.35,
          py: (a.y || 0) - (a.z || 0) * 0.25
        }));

        let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
        projected.forEach(p => {
          if (p.px < minX) minX = p.px;
          if (p.px > maxX) maxX = p.px;
          if (p.py < minY) minY = p.py;
          if (p.py > maxY) maxY = p.py;
        });

        const spanX = Math.max(0.5, maxX - minX);
        const spanY = Math.max(0.5, maxY - minY);
        const targetW = Math.min(viewW * 0.65, 340);
        const targetH = Math.min(viewH * 0.65, 260);
        const scale = Math.min(targetW / spanX, targetH / spanY, 64);
        const midX = isFinite(minX) ? (minX + maxX) / 2 : 0;
        const midY = isFinite(minY) ? (minY + maxY) / 2 : 0;

        chemState.atoms = projected.map((p, idx) => ({
          id: `A_${idx + 1}`,
          type: p.type,
          x: Math.round(anchor.cx + (p.px - midX) * scale),
          y: Math.round(anchor.cy + (p.py - midY) * scale)
        }));

        if (viewport) {
          viewport.scrollLeft = anchor.scrollLeft;
          viewport.scrollTop = anchor.scrollTop;
        }

        chemState.bonds = srcBonds.map((b, idx) => ({
          id: `B_${idx + 1}`,
          from: chemState.atoms[b.from].id,
          to: chemState.atoms[b.to].id,
          order: b.order
        }));

        chemState.nextAtomId = chemState.atoms.length + 1;
        chemState.nextBondId = chemState.bonds.length + 1;
        chemState.inspector.targetAtomId = chemState.atoms[0] ? chemState.atoms[0].id : null;
      chemState.history.length = 0;
        chemState.isEraseMode = false;

        grid.querySelectorAll(".gallery-btn.is-selected").forEach(el => {
          el.classList.remove("is-selected");
          el.style.borderColor = "";
          el.style.boxShadow = "";
        });
        btn.classList.add("is-selected");
        btn.style.borderColor = "#38bdf8";
        btn.style.boxShadow = "0 0 0 1px #38bdf8 inset";

        refreshSimulation();
      });

 btn.dataset.origIdx = String(grid.children.length);
      btn.dataset.formula = String(mol.formula || "");
      btn.dataset.atoms = String((mol.model3D && Array.isArray(mol.model3D.atoms)) ? mol.model3D.atoms.length : 0);
      const enMatch = String(mol.name || "").match(/\(([^)]+)\)\s*$/);
      btn.dataset.alpha = (enMatch ? enMatch[1] : String(mol.name || "")).trim().toLowerCase();
    const atomTypes = new Set(mAtoms.map(a => a.type));
      const hasMetal = Array.from(atomTypes).some(t => METAL_SET.has(t));
      const hasCarbon = atomTypes.has("C");
      const rawText = `${mol.name || ""} ${mol.geometry || ""} ${mol.desc || ""}`;
      const isGem = /宝石|鉱物|水晶|クォーツ|ガーネット|トパーズ|スピネル|ヒスイ|翡翠|長石|石英|誕生石|ペリドット|カイヤナイト|スフェーン|マラカイト|アズライト|ダンビュライト|クリソコラ|ウィレマイト|ペロブスカイト|クンツァイト|ダイオプサイド|モアッサナイト|ズルタナイト/.test(rawText);

      const cats = ["all"];
      if (atomCount >= 12) cats.push("large");
      if (isGem) cats.push("gem");
      if (ringCount >= 1) cats.push("ring");
      if (hasCarbon && !isGem) cats.push("organic");
      if (hasMetal) cats.push("metal");
      btn.dataset.categories = cats.join(" ");

      btn.dataset.searchText = [
        mol.id,
        mol.formula,
        mol.name,
        mol.geometry,
        mol.desc
      ].filter(Boolean).join(" ").toLowerCase();
      grid.appendChild(btn);
    });

    const searchRow = document.createElement("div");
    searchRow.style.cssText = "display:flex; align-items:center; gap:6px; margin-top:6px; flex-shrink:0;";

    const searchInput = document.createElement("input");
    searchInput.type = "text";
    searchInput.placeholder = "分子名・化学式・解説を検索 (例: Zn, 触媒, 酸)...";
    searchInput.style.cssText = "flex:1; min-width:0; background:#0f172a; border:1px solid #475569; color:#f8fafc; padding:4px 8px; border-radius:4px; font-size:11px; outline:none;";

    const clearSearchBtn = document.createElement("button");
    clearSearchBtn.type = "button";
    clearSearchBtn.textContent = "クリア";
    clearSearchBtn.style.cssText = "background:#1e293b; border:1px solid #475569; color:#cbd5e1; padding:4px 8px; border-radius:4px; font-size:11px; cursor:pointer;";

    const hitCountSpan = document.createElement("span");
    hitCountSpan.style.cssText = "color:#94a3b8; font-size:10.5px; white-space:nowrap;";

 let activeCategory = "all";
    const filterRow = document.createElement("div");
    filterRow.style.cssText = "display:flex; align-items:center; gap:4px; margin-top:5px; overflow-x:auto; flex-shrink:0; padding-bottom:2px;";

    const filterDefs = [
      { key: "all", label: "すべて" },
      { key: "large", label: "大型(12+)" },
      { key: "gem", label: "宝石・鉱物" },
      { key: "ring", label: "環・ケージ" },
      { key: "organic", label: "有機" },
      { key: "metal", label: "金属・錯体" }
    ];

    const filterBtns = [];
    const syncFilterChipStyles = () => {
      filterBtns.forEach(({ key, el }) => {
        const isActive = key === activeCategory;
        el.style.background = isActive ? "#0284c7" : "#1e293b";
        el.style.borderColor = isActive ? "#38bdf8" : "#475569";
        el.style.color = isActive ? "#ffffff" : "#cbd5e1";
      });
    };

    const allBtns = Array.from(grid.children);
    const applyGalleryFilter = () => {
      const q = searchInput.value.trim().toLowerCase();
      const tokens = q ? q.split(/\s+/) : [];
      let matchedCount = 0;
      allBtns.forEach(btn => {
        const cats = (btn.dataset.categories || "").split(" ");
        const catOk = activeCategory === "all" || cats.includes(activeCategory);
        const hay = btn.dataset.searchText || "";
        const textOk = tokens.every(tok => hay.includes(tok));
        const isMatch = catOk && textOk;
        btn.style.display = isMatch ? "" : "none";
        if (isMatch) matchedCount++;
      });
      hitCountSpan.textContent = (q || activeCategory !== "all") ? `${matchedCount} / ${allBtns.length}件` : `全${allBtns.length}件`;
    };

    filterDefs.forEach(def => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.textContent = def.label;
      chip.style.cssText = "padding:3px 8px; border-radius:999px; border:1px solid #475569; font-size:10px; font-weight:bold; cursor:pointer; white-space:nowrap; flex-shrink:0;";
      chip.addEventListener("click", () => {
        activeCategory = def.key;
        syncFilterChipStyles();
        applyGalleryFilter();
      });
      filterBtns.push({ key: def.key, el: chip });
      filterRow.appendChild(chip);
    });
    syncFilterChipStyles();

    searchInput.addEventListener("input", applyGalleryFilter);
    clearSearchBtn.addEventListener("click", () => {
      searchInput.value = "";
      activeCategory = "all";
      syncFilterChipStyles();
      applyGalleryFilter();
      searchInput.focus();
    });
    applyGalleryFilter();

    searchRow.appendChild(searchInput);
    searchRow.appendChild(clearSearchBtn);
    searchRow.appendChild(hitCountSpan);
    modal.appendChild(searchRow);
    modal.appendChild(filterRow);

    let sortModeIndex = 0;
    const sortModes = [
      {
        label: "並替: 登録順",
        compare: (a, b) => Number(a.dataset.origIdx) - Number(b.dataset.origIdx)
      },
      {
        label: "並替: 原子数 (多い順)",
        compare: (a, b) => (Number(b.dataset.atoms) - Number(a.dataset.atoms)) || (Number(a.dataset.origIdx) - Number(b.dataset.origIdx))
      },
      {
        label: "並替: 原子数 (少ない順)",
        compare: (a, b) => (Number(a.dataset.atoms) - Number(b.dataset.atoms)) || (Number(a.dataset.origIdx) - Number(b.dataset.origIdx))
      },
      {
        label: "並替: 英名順 (A-Z)",
        compare: (a, b) => a.dataset.alpha.localeCompare(b.dataset.alpha, "en") || (Number(a.dataset.origIdx) - Number(b.dataset.origIdx))
      },
      {
        label: "並替: 分子式順",
        compare: (a, b) => a.dataset.formula.localeCompare(b.dataset.formula, "en", { numeric: true }) || (Number(a.dataset.origIdx) - Number(b.dataset.origIdx))
      }
    ];

    sortBtn.addEventListener("click", () => {
      sortModeIndex = (sortModeIndex + 1) % sortModes.length;
      const mode = sortModes[sortModeIndex];
      sortBtn.textContent = mode.label;
      const sortedButtons = Array.from(grid.children).sort(mode.compare);
      sortedButtons.forEach(el => grid.appendChild(el));
    });

    modal.appendChild(grid);
    modal.style.position = "fixed";
    modal.style.zIndex = "9999";
    document.body.appendChild(modal);
    return modal;
  };

  document.addEventListener("click", (e) => {
    const galleryTrigger = e.target.closest("#btn-gallery-toggle");
    if (galleryTrigger) {
      e.stopPropagation();
      const modal = buildGalleryModal();
      const viewport = document.getElementById("canvas-2d-viewport");
      if (viewport) {
        const rect = viewport.getBoundingClientRect();
        if (rect.width > 120 && rect.height > 120) {
          modal.style.left = `${Math.round(rect.left + 8)}px`;
          modal.style.top = `${Math.round(rect.top + 8)}px`;
          modal.style.width = `${Math.round(rect.width - 16)}px`;
          modal.style.height = `${Math.round(rect.height - 16)}px`;
        }
      }
      const isNowOpen = modal.classList.toggle("open");
      syncGalleryToggleActive(isNowOpen);
      return;
    }

    const anyDrillBtn = e.target.closest("#group-drill button");
    if (anyDrillBtn) {
      const modal = document.getElementById("gallery-modal");
      if (modal) {
        modal.classList.remove("open");
        syncGalleryToggleActive(false);
      }
    }
  }, true);
}

//図鑑ここまで



function initWheelZoom2D() {
  if (window.__chemWheelZoomInitialized) return;
  window.__chemWheelZoomInitialized = true;

  const viewport = document.getElementById("canvas-2d-viewport") || document.getElementById("canvas-2d");
  if (!viewport) return;

  viewport.addEventListener("wheel", (e) => {
    const modal = document.getElementById("gallery-modal");
    if (modal && modal.classList.contains("open")) return;

 e.preventDefault();
    const current = Number(chemState.zoom2D) || 1.0;
    const step = e.deltaY < 0 ? 0.1 : -0.1;
    const next = Math.min(2.5, Math.max(0.5, Math.round((current + step) * 100) / 100));
    if (next === current) return;

    const c2d = document.getElementById("canvas-2d");
    const vp2d = document.getElementById("canvas-2d-viewport");
    if (c2d && vp2d) {
      c2d.dataset.prevZoom = String(current);
      const rect = vp2d.getBoundingClientRect();
      c2d.dataset.anchorOffsetX = String(Math.max(0, Math.min(vp2d.clientWidth, e.clientX - rect.left)));
      c2d.dataset.anchorOffsetY = String(Math.max(0, Math.min(vp2d.clientHeight, e.clientY - rect.top)));
    }

    chemState.zoom2D = next;

    document.querySelectorAll('input[type="range"]').forEach(sl => {
      if (sl.id !== "zoom-slider") {
        sl.value = String(next);
        sl.dispatchEvent(new Event("input", { bubbles: true }));
      }
    });

    if (typeof resizeAllCanvases === "function") {
      resizeAllCanvases();
    } else if (typeof refreshSimulation === "function") {
      refreshSimulation();
    }
  }, { passive: false });
}


// ======================================================================
// 【第8章：全自動テストスイート ＆ システム初期化 (Automated QA & Boot)】
// 収録分子辞書の指紋一意性監査、初期サンプル配置、および起動シーケンス
// ======================================================================
const TOPOLOGY_AUDIT_CONFIG = {
  WL_DEPTH: 2,
  USE_BOND_ORDER: false
};

function computeTopologyKey(atoms, bonds, config = TOPOLOGY_AUDIT_CONFIG) {
  if (!Array.isArray(atoms) || atoms.length === 0) return "";
  const idToIdx = new Map();
  atoms.forEach((a, idx) => {
    if (a && a.id !== undefined) idToIdx.set(a.id, idx);
  });
  const adj = atoms.map(() => []);
  (Array.isArray(bonds) ? bonds : []).forEach(b => {
    if (!b) return;
    const u = typeof b.from === "number" ? b.from : idToIdx.get(b.from);
    const v = typeof b.to === "number" ? b.to : idToIdx.get(b.to);
    if (u === undefined || v === undefined || !adj[u] || !adj[v]) return;
    const ordSuffix = config.USE_BOND_ORDER ? `-${b.order || 1}` : "";
    adj[u].push({ to: v, ord: ordSuffix });
    adj[v].push({ to: u, ord: ordSuffix });
  });

  let labels = atoms.map(a => String((a && a.type) || "?"));
  const depth = Math.max(1, Number(config.WL_DEPTH) || 2);
  for (let step = 0; step < depth; step++) {
    labels = labels.map((lbl, idx) => {
      const nbrs = adj[idx].map(edge => `${labels[edge.to]}${edge.ord}`).sort();
      return `${lbl}(${nbrs.join(",")})`;
    });
  }
  return labels.slice().sort().join("|");
}

function resolveMoleculeBySignature(boardSig, atoms, bonds) {
  if (!boardSig || typeof MOLECULE_DB === "undefined" || !Array.isArray(MOLECULE_DB)) return null;
  const candidates = MOLECULE_DB.filter(m => m && m.signature === boardSig);
  if (candidates.length <= 1) return candidates[0] || null;
  const boardTopo = computeTopologyKey(atoms, bonds);
  const exact = candidates.find(m => m.model3D && computeTopologyKey(m.model3D.atoms, m.model3D.bonds) === boardTopo);
  return exact || candidates[0];
}

function runDatabaseAudit() {
  const fullKeyMap = new Map();
  let isomerPairCount = 0;
  MOLECULE_DB.forEach(mol => {
    const topoKey = mol.model3D ? computeTopologyKey(mol.model3D.atoms, mol.model3D.bonds) : "";
    const fullKey = `${mol.signature}::${topoKey}`;
    if (fullKeyMap.has(fullKey)) {
      console.error(`[QA ERROR] 完全重複分子検出: ${mol.id} (衝突先: ${fullKeyMap.get(fullKey)})`);
    } else {
      const hasSamePrimary = Array.from(fullKeyMap.keys()).some(k => k.startsWith(`${mol.signature}::`));
      if (hasSamePrimary) isomerPairCount++;
      fullKeyMap.set(fullKey, mol.id);
    }
  });
  console.log(`[CHEMSIM QA] 収録分子数: ${MOLECULE_DB.length}件 (2段階トポロジー識別異性体: ${isomerPairCount}組) / 指紋一意性監査完了`);
}

function inspectSignatureMatch(targetId = null) {
  if (typeof evaluateMoleculeState !== "function" || typeof MOLECULE_DB === "undefined") return null;
  const evalRes = evaluateMoleculeState();
  const boardSig = evalRes.signature || "";
  const dbMol = targetId
    ? MOLECULE_DB.find(m => m.id === targetId || m.formula === targetId)
    : resolveMoleculeBySignature(boardSig, chemState.atoms, chemState.bonds);
  const dbSig = dbMol ? dbMol.signature : "";
  const boardTopo = computeTopologyKey(chemState.atoms, chemState.bonds);
  const dbTopo = (dbMol && dbMol.model3D) ? computeTopologyKey(dbMol.model3D.atoms, dbMol.model3D.bonds) : "";
  const isMatch = Boolean(boardSig && dbSig && boardSig === dbSig && (!dbTopo || boardTopo === dbTopo));
  console.log("[SIG INSPECT] 一致:", isMatch, "| 対象:", dbMol ? `${dbMol.id} (${dbMol.name})` : "(未検出)");
  console.log("[SIG INSPECT] 盤面:", boardSig);
  console.log("[SIG INSPECT] DB  :", dbSig);
  return { isMatch, boardSig, dbSig, matched: dbMol || null };
}
function loadStarterMethane() {
  clearWorkspace(false);
  const cx = 800;
  const cy = 800;
  const step = CHEM_ENV.GRID_PITCH * 2;
  const c = addAtom("C", cx, cy, false);
  addOrCycleBond(c.id, addAtom("H", cx, cy - step, false).id);
  addOrCycleBond(c.id, addAtom("H", cx, cy + step, false).id);
  addOrCycleBond(c.id, addAtom("H", cx - step, cy, false).id);
  addOrCycleBond(c.id, addAtom("H", cx + step, cy, false).id);
  chemState.history.length = 0;

  requestAnimationFrame(() => {
    const vp = document.getElementById("canvas-2d-viewport");
    if (vp) {
      const z = (typeof chemState !== "undefined" && chemState.zoom2D) ? chemState.zoom2D : 1.0;
      vp.scrollLeft = Math.max(0, cx * z - vp.clientWidth / 2);
      vp.scrollTop = Math.max(0, cy * z - vp.clientHeight / 2);
    }
  });
}

function initApp() {
  if (window.innerWidth <= 820) {
    chemState.inspector.visible = false;
    chemState.inspector.telemetry3D = false;
  }
  runDatabaseAudit();
  setupToolbarUI();
  setup2DInteractions();
  setup3DInteractions();
  window.addEventListener("resize", resizeAllCanvases);
  resizeAllCanvases();

// 初回起動時は空の2D面から開始し、H2O作成〜ドリル誘導ガイドを表示する
  chemState.atoms = [];
  chemState.bonds = [];
  chemState.showStarterGuide = true;
  const vp = document.getElementById("canvas-2d-viewport");
  if (vp) {
    const cx = (CHEM_ENV.GRID_PITCH * CHEM_ENV.WORKSPACE_COLS) * 0.5;
    const cy = (CHEM_ENV.GRID_PITCH * CHEM_ENV.WORKSPACE_ROWS) * 0.5;
    vp.scrollLeft = Math.max(0, Math.round(cx - vp.clientWidth * 0.5));
    vp.scrollTop = Math.max(0, Math.round(cy - vp.clientHeight * 0.5));
  }
  refreshSimulation();
  renderDevLogs();
}




// ======================================================================
// 【開発・ビルド履歴ログデータ ＆ パネル生成】
// ======================================================================
const devLogs = [


 {
    tag: "v1.0.0",
    date: "2026-12-04",
    title: "CHEMSIM v1完全達成（全400分子）＆ 3SIM統合ポータル設計完了",
    details: [
      "鉱物・宝石パック（374〜400番：全27分子）を5バッチ構成で実装し、目標の25元素・400分子を達成",
      "水晶・ペリドット・スピネル・トパーズ・ヒスイ・長石類に加え、20原子対称ケージのガーネット2種を収録",
      "新規追加した全27分子について、3Dビューアでの人力描画確認・認識チェックを完了",
      "量子インスペクターの電子殻表示に2n^2の最大収容数表記（K:2/2, L:8/8, M:1/18 等）を自動付与する機能を追加",
      "3D N-body Simulation / BBSIM2 / CHEMSIMの3層スケールを束ねるダーク・コンソール型統合ポータル（index.html）を構築",
      "3リポジトリのクリーンURL反映および各SIMのスペック表記（N-body天体数上限なし / CHEMSIM 400分子等）を確定",
      "【次回実装予定】新規リポジトリ（parioetlaforet-arch.github.io）への統合ポータル公開、実機遷移確認、およびポータル帰還導線・サムネイル強化の検討"
    ]
  },

 {
    tag: "CHEMISIM",
    date: "03_12_2026",
    title: "いろいろ",
    details: [
      "周期表と2D3Dの連携、光るようにした",
      "Li・K・Zn・Ag 各15分子＝計60分子追加、全323分子",
      "検索機能追加",
      "Ti, Ni, Cu, Fe, Au）全50分子追加、全373分子",
      "",
      "",
      "【次回実装予定】：（水晶・ケイ酸塩5分子から着手）"
    ]
  },

  {
    tag: "CHEMISIM",
    date: "02/12/2026",
    title: "完成",
    details: [
      "最後の分子THCを追加。3DデータはPubChemから引っ張ってきたので完璧。",
      "ほかの3Dデータも修正しろよ",
      "4金属拡張（Na・Mg・Ca・Al の計68分子追加、総計263分子",
      "",
      "",
      "",
      "【次回実装予定】"
    ]
  },


 {
    tag: "分子追加、UI",
    date: "2026-11-30",
    title: "理科年表を参考に分子を追加",
    details: [
      "2D面ピンチで拡大縮小しないBUGを修正",
      "炭化水素類追加",
      "アルコール・フェノール類追加",
      "アリザリンのHが一つ間違った向きについているのを修正するのに手間取った",
      "",
      "",
      "【次回実装予定】エーテル類追加"
    ]
  },


{
    tag: "UI/UX",
    date: "2026-11-25",
    title: "計器HUD風アイコン統一・3D待機動的ヘルプ・スマホ横画面2カラム最適化",
    details: [
      "左右ペインヘッダーおよび下部ツールバーの操作系ボタンを14px規格のインラインSVGアイコンへ統一",
      "ドリル演習ボタン群（DRILL / BASIC / ADV / NEXT / ANS）とコース定数（1:DERIV / 2:FUNC / 3:ISOMER）を英語HUD表記へ統一",
      "3Dビューア待機キャンバスに自由設計モードとDRILLモードで自動切替する日本語ヘルプガイドを実装（高さ自動フィット対応）",
      "低ハイト横画面（orientation: landscape）専用の左右2カラム維持および上下バー・パレット圧縮CSSを追加",
      "ResizeObserverとorientationchangeイベントにより画面回転時のキャンバス解像度・タッチ座標同期を補強",
      "【次回実装予定】新規化合物・生体分子データの拡充および演習ドリル問題の追加（あわせてインラインCSSの共通クラス化）"
    ]
  },


{
    "tag": "v1.1.0-pre-test",
    "date": "2026-11-24",
    "title": "3Dバルク表示の実装とテストプレイ準備完了",
    "details": [
      "2Dキャンバスにおいて、原子価の過不足を示すインジケータ（+/-）を原子円の上端（12時方向）に最前面バッジとして一括描画するよう修正し、視認性を大幅に向上させた。",
      "3Dビューアにおいて「構成: 単体 / 3x3x3」のトグルボタンを追加し、元のモデルデータを維持したまま27分子の立体空間ネットワークを展開・描画する処理を実装した。",
      "3x3x3表示時の量子クラウドモードにおいて、中心分子（高密度）と周辺26分子（軽量ミスト）の粒子密度を自動間引きし、スマートフォン実機での回転描画負荷を低減した。",
      "隣接分子間の距離と極性（delta）に基づき、分子間相互作用（水素結合、双極子引力、分散力/πスタッキング）を自動判定し、色と太さを変えた破線で描画する機能を実装した。",
      "中央分子が受ける分子間エネルギーを概算して積算し、テレメトリHUDに「BULK COHESION（凝集エネルギー）」と「PRIMARY FORCE（主たる相互作用）」として追加表示した。",
      "アセトン等の双極子引力が水素結合として誤判定されないよう、判定条件に水素原子自身の部分正電荷（delta > 0.08）の閾値を追加して化学的精度を高めた。",
      "【次回実装予定】友人とのテストプレイを実施し、そのフィードバックを踏まえたうえで、生体分子や有機化合物を中心とした図鑑データベース（MOLECULE_DB）の大幅な拡充を行う。"
    ]
  },


{
    tag: "UPDATE",
    date: "2026-11-20",
    title: "2D自動整列・3D骨格構造式モード実装および分子データ・UIの最終仕上げ",
    details: [
      "【分子図鑑の展開最適化】図鑑から分子を選択した際に2Dズーム倍率を1.0へ自動リセットし、キャンバスの絶対中心へ展開・スクロール追従させることで、ホイール操作なしで即座に中央表示されるよう修正",
      "【2D一発整列機能の実装】ツールバーに「整列」ボタンを追加し、結合長・非結合原子間の反発力・結合角均等化（VSEPR展開）・主軸水平回転を組み合わせた力学レイアウトエンジン（アンドゥ履歴対応）を導入",
      "【3DタイトルHUD統合】3DテレメトリのON/OFFに関わらず3D空間左上の最上段に同定された分子名と化学式（STABLE MATCH）を大きく表示し、テレメトリ行と重ならないよう自動オフセット整列を実装",
      "【3D表示3モード切替・骨格構造式追加】3Dテレメトリボタングループ内に切替ボタンを統合し、「量子クラウド」「立体球棒式」「骨格構造式（炭素とC-H省略・ヘテロ原子表示・環内二重結合・3D奥行き連動くさび形結合）」の循環切替を実装",
      "【カフェイン3D表示の復旧】MOLECULE_DB末尾に重複していた破損エントリ（他分子データの混在および水素結合欠落データ）を除去し、正常な24原子・25結合データで図鑑展開と3D実体化が動作するよう修正",
      "【分子解説表示の拡張】分子同定時のステータス出力（evaluateMoleculeState）に立体骨格情報と科学的解説文を組み込み、完成した分子の役割や特徴を即座に確認できるよう改善",
      "【次回実装予定】app.js末尾に一時追記した拡張関数群（initAutoAlign2D等）の正規モジュール位置への整理・統合、およびテストプレイで得られたフィードバックの反映"
    ]
  },

  {
    tag: "v2.0-DEV",
    date: "2026-11-19",
    title: "CHEMSIM_2.0開発開始。",
    details: [
      "有機分子バージョン",
      "HTML/JS 2ファイル分離アーキテクチャへの移行",
      "12元素（I, Si, B追加）および最大原子数36への拡張",
      "官能基ブロック（-CH3, -OH, Ph-等）のアンロック・一括配置機能実装",
      "日用品・食品分子データ（乳酸、バニリン、メントール等）の追加"
    ]
  },


  {
    tag: "",
    date: "2026-11-18",
    title: "CHEMSIM_1.0が完成した。",
    details: ["GitHubに公開"]
  }
];

function renderDevLogs() {
  const container = document.getElementById("dev-log-container");
  if (!container) return;
  container.innerHTML = devLogs.map(log => `
    <li class="log-item">
      <div class="log-header"><span class="log-tag">${log.tag}</span><span class="log-date">${log.date}</span></div>
      <div class="log-body"><strong>${log.title}</strong><ul>${log.details.map(item => `<li>${item}</li>`).join("")}</ul></div>
    </li>
  `).join("");
}

window.addEventListener("DOMContentLoaded", () => {
  initApp();
  if (typeof initMoleculeGallery === "function") initMoleculeGallery();
  if (typeof initWheelZoom2D === "function") initWheelZoom2D();
  if (typeof initAutoAlign2D === "function") initAutoAlign2D();

  const syncCanvasLayout = () => {
    if (typeof resizeAllCanvases === "function") resizeAllCanvases();
  };
  const ws = document.getElementById("workspace");
  if (ws && typeof ResizeObserver !== "undefined") {
    new ResizeObserver(() => requestAnimationFrame(syncCanvasLayout)).observe(ws);
  }
  window.addEventListener("orientationchange", () => setTimeout(syncCanvasLayout, 180));
});
