// 今日は何の日（1日1つ）
// 記念日の一部はWikipedia「日本の記念日一覧」を参考にしています
const FUN_DAYS = {
  '01-01': '鉄腕アトムの日',
  '01-02': '初夢の日',
  '01-03': '駆け落ちの日',
  '01-04': '石の日',
  '01-05': 'いちごの日',
  '01-06': 'ショートケーキの日',
  '01-07': '爪切りの日',
  '01-08': '勝負事の日',
  '01-09': 'とんちの日',
  '01-10': '明太子の日',
  '01-11': '塩の日',
  '01-12': '桜島の日',
  '01-13': 'たばこの日',
  '01-14': 'タロとジロの日',
  '01-15': 'フードドライブの日',
  '01-16': '禁酒の日',
  '01-17': 'おむすびの日',
  '01-18': '振袖火事の日',
  '01-19': 'カラオケの日',
  '01-20': '玉の輿の日',
  '01-21': '料理番組の日',
  '01-22': '飛行船の日',
  '01-23': 'アーモンドの日',
  '01-24': 'すき焼きの日',
  '01-25': '左遷の日',
  '01-26': 'パーキングメーターの日',
  '01-27': '求婚の日',
  '01-28': '衣類乾燥機の日',
  '01-29': 'タウン情報の日',
  '01-30': '3分間電話の日',
  '01-31': '愛妻家の日',
  '02-01': 'ニオイの日',
  '02-02': 'ツインテールの日',
  '02-03': '大岡越前の日',
  '02-04': '西の日',
  '02-05': 'ピカチュウの日',
  '02-06': 'ブログの日',
  '02-07': '北方領土の日',
  '02-08': 'ロカビリーの日',
  '02-09': '服の日',
  '02-10': '太物の日',
  '02-11': 'わんこそば記念日',
  '02-12': 'ブラジャーの日',
  '02-13': '銀行強盗の日',
  '02-14': 'ふんどしの日',
  '02-15': '春一番名づけの日',
  '02-16': '寒天の日',
  '02-17': '天使のささやきの日',
  '02-18': 'エアメールの日',
  '02-19': 'プロレスの日',
  '02-20': '旅券の日',
  '02-21': '漱石の日',
  '02-22': '食器洗い乾燥機の日',
  '02-23': 'ふろしきの日',
  '02-24': '月光仮面登場の日',
  '02-25': '夕刊紙の日',
  '02-26': 'シティーハンターの日',
  '02-27': '新選組の日',
  '02-28': 'バカヤローの日',
  '02-29': '閏肉の日',
  '03-01': '労働法施行記念日',
  '03-02': 'ミニチュアの日',
  '03-03': '金魚の日',
  '03-04': '三線の日',
  '03-05': 'スチュワーデスの日',
  '03-06': '弟の日',
  '03-07': '消防記念日',
  '03-08': 'エスカレーターの日',
  '03-09': '記念切手記念日',
  '03-10': 'サボテンの日',
  '03-11': 'コラムの日',
  '03-12': 'サイフの日',
  '03-13': '青函トンネル開業記念日',
  '03-14': 'πの日',
  '03-15': '靴の記念日',
  '03-16': '国立公園指定記念日',
  '03-17': '漫画週刊誌の日',
  '03-18': '精霊の日',
  '03-19': 'ミュージックの日',
  '03-20': '電卓の日',
  '03-21': 'ランドセルの日',
  '03-22': '放送記念日',
  '03-23': 'スジャータの日',
  '03-24': 'マネキン記念日',
  '03-25': '電気記念日',
  '03-26': 'カチューシャの歌の日',
  '03-27': 'さくらの日',
  '03-28': '三つ葉の日',
  '03-29': 'マリモの日',
  '03-30': '信長の野望の日',
  '03-31': '経理の日',
  '04-01': '建設業DX推進の日',
  '04-02': '歯列矯正の日',
  '04-03': 'シーサーの日',
  '04-04': '脂肪0％ヨーグルトの日',
  '04-05': '横町の日',
  '04-06': 'パネルクイズ アタック25の日',
  '04-07': 'スーチーパイの日',
  '04-08': '折り紙供養の日',
  '04-09': '左官の日',
  '04-10': '良い戸の日',
  '04-11': 'ガッツポーズの日',
  '04-12': 'タイルの日',
  '04-13': '決闘の日',
  '04-14': 'オレンジデー',
  '04-15': 'ヘリコプターの日',
  '04-16': '女子マラソンの日',
  '04-17': '恐竜の日',
  '04-18': 'お香の日',
  '04-19': '地図の日',
  '04-20': '女子大の日',
  '04-21': 'オーベルジュの日',
  '04-22': '道の駅の日',
  '04-23': '地ビールの日',
  '04-24': '植物学の日',
  '04-25': '拾得物の日',
  '04-26': 'よい風呂の日',
  '04-27': '悪妻の日',
  '04-28': '象の日',
  '04-29': '羊肉の日',
  '04-30': '図書館記念日',
  '05-01': '語彙の日',
  '05-02': 'エンピツ記念日',
  '05-03': 'ゴミの日',
  '05-04': 'ラムネの日',
  '05-05': 'ジャグラーの日',
  '05-06': 'コロコロの日',
  '05-07': '粉の日',
  '05-08': '御用の日',
  '05-09': '悟空の日',
  '05-10': 'メイドの日',
  '05-11': '長良川鵜飼開きの日',
  '05-12': 'アセロラの日',
  '05-13': '2文字スピーチの日',
  '05-14': 'けん玉の日',
  '05-15': 'ストッキングの日',
  '05-16': '旅の日',
  '05-17': 'パック旅行の日',
  '05-18': 'ことばの日',
  '05-19': 'チャンピオンの日',
  '05-20': 'ローマ字の日',
  '05-21': '小学校開校の日',
  '05-22': 'ガールスカウトの日',
  '05-23': 'ラブレターの日',
  '05-24': '伊達巻の日',
  '05-25': '広辞苑記念日',
  '05-26': 'ラッキーゾーンの日',
  '05-27': 'ドラゴンクエストの日',
  '05-28': 'ゴルフ記念日',
  '05-29': 'こんにゃくの日',
  '05-30': '掃除機の日',
  '05-31': '古材の日',
  '06-01': 'TUBEの日',
  '06-02': '裏切りの日',
  '06-03': 'ケロミンの日',
  '06-04': '佐土原なすの日',
  '06-05': '環境の日',
  '06-06': 'ケロケロの日',
  '06-07': 'むち打ち治療の日',
  '06-08': 'ガパオの日',
  '06-09': 'ロックの日',
  '06-10': '歩行者天国の日',
  '06-11': '雨漏り点検の日',
  '06-12': 'バザー記念日',
  '06-13': 'いいみょうがの日',
  '06-14': '手羽先記念日',
  '06-15': 'オウムとインコの日',
  '06-16': '無重力の日',
  '06-17': 'おまわりさんの日',
  '06-18': '海外移住の日',
  '06-19': 'ロマンスの日',
  '06-20': 'ペパーミントデー',
  '06-21': 'スナックの日',
  '06-22': 'かにの日',
  '06-23': '沖縄慰霊の日',
  '06-24': 'UFO記念日',
  '06-25': '百合の日',
  '06-26': '世界格闘技の日',
  '06-27': 'ハピカジの日',
  '06-28': 'パフェの日',
  '06-29': '佃煮の日',
  '06-30': '集団疎開の日',
  '07-01': 'ナビの日',
  '07-02': 'たわしの日',
  '07-03': '通天閣の日',
  '07-04': 'メタルなかよしの日',
  '07-05': '穴子の日',
  '07-06': 'ゼロ戦の日',
  '07-07': 'リアル脱出ゲームの日',
  '07-08': 'ナンパの日',
  '07-09': 'ジェットコースターの日',
  '07-10': 'ブナピーの日',
  '07-11': 'ラーメンの日',
  '07-12': '人間ドックの日',
  '07-13': 'オカルト記念日',
  '07-14': '求人広告の日',
  '07-15': 'ファミコンの日',
  '07-16': '国土交通Day',
  '07-17': '東京の日',
  '07-18': '光化学スモッグの日',
  '07-19': 'カープ黄金時代幕開けの日',
  '07-20': 'Tシャツの日',
  '07-21': '自然公園の日',
  '07-22': 'ONE PIECEの日',
  '07-23': '米騒動の日',
  '07-24': '卒業アルバムの日',
  '07-25': 'うま味調味料の日',
  '07-26': '幽霊の日',
  '07-27': 'スイカの日',
  '07-28': '菜っ葉の日',
  '07-29': '白だしの日',
  '07-30': '梅干の日',
  '07-31': 'パラグライダー記念日',
  '08-01': '麻雀の日',
  '08-02': 'パンツの日',
  '08-03': '「共創する未来」の日',
  '08-04': '箸の日',
  '08-05': 'ハードコアテクノの日',
  '08-06': 'ハムスターの日',
  '08-07': 'バナナの日',
  '08-08': 'プチプチの日',
  '08-09': 'パソコン救急の日',
  '08-10': 'シャウエッセンの日',
  '08-11': 'オフ会記念日',
  '08-12': '君が代記念日',
  '08-13': '深読みの日',
  '08-14': 'ハッピーサマーバレンタインデー',
  '08-15': '終戦の日',
  '08-16': '電子コミックの日',
  '08-17': 'プロ野球ナイター記念日',
  '08-18': '高校野球記念日',
  '08-19': 'ハイキューの日',
  '08-20': '蚊の日',
  '08-21': '女子大生の日',
  '08-22': '居心地の日',
  '08-23': '白虎隊の日',
  '08-24': '大噴火の日',
  '08-25': '即席ラーメン記念日',
  '08-26': 'パワプロの日',
  '08-27': '寅さんの日',
  '08-28': 'バイオリンの日',
  '08-29': 'ケーブルカーの日',
  '08-30': '冒険家の日',
  '08-31': '野菜の日',
  '09-01': 'だじゃれの日',
  '09-02': '宝くじの日',
  '09-03': '草野球の日',
  '09-04': 'くしの日',
  '09-05': '国民栄誉賞の日',
  '09-06': '黒豆の日',
  '09-07': 'CMソングの日',
  '09-08': 'クーパー靱帯の日',
  '09-09': 'チョロQの日',
  '09-10': '屋外広告の日',
  '09-11': '公衆電話の日',
  '09-12': '宇宙の日',
  '09-13': '司法保護記念日',
  '09-14': 'メンズバレンタインデー',
  '09-15': 'ひじきの日',
  '09-16': '競馬の日',
  '09-17': 'モノレール開業記念日',
  '09-18': 'かいわれ大根の日',
  '09-19': '苗字の日',
  '09-20': 'お手玉の日',
  '09-21': 'ガトーショコラの日',
  '09-22': '孤児院の日',
  '09-23': '万年筆の日',
  '09-24': '清掃の日',
  '09-25': '10円カレーの日',
  '09-26': 'ワープロの日',
  '09-27': 'きぶなの日',
  '09-28': 'パソコン記念日',
  '09-29': '招き猫の日',
  '09-30': 'クレーンの日',
  '10-01': '浄化槽の日',
  '10-02': '望遠鏡の日',
  '10-03': 'アンパンマンの日',
  '10-04': '探し物の日',
  '10-05': '時刻表記念日',
  '10-06': '国際協力の日',
  '10-07': 'ミステリー記念日',
  '10-08': '入れ歯の日',
  '10-09': '土偶の日',
  '10-10': '冷凍めんの日',
  '10-11': '先住犬の日',
  '10-12': '石油機器点検の日',
  '10-13': '麻酔の日',
  '10-14': '鉄道の日',
  '10-15': 'ぞうりの日',
  '10-16': 'ボスの日',
  '10-17': '沖縄そばの日',
  '10-18': 'フラフープ記念日',
  '10-19': '相続税を考える日',
  '10-20': '頭髪の日',
  '10-21': 'あかりの日',
  '10-22': '絹婚記念日',
  '10-23': '津軽弁の日',
  '10-24': '文鳥の日',
  '10-25': 'リクエストの日',
  '10-26': 'サーカスの日',
  '10-27': '世界新記録の日',
  '10-28': '速記記念日',
  '10-29': 'ホームビデオ記念日',
  '10-30': '初恋の日',
  '10-31': '陶彩の日',
  '11-01': 'カーペットの日',
  '11-02': 'タイツの日',
  '11-03': '赤べこの日',
  '11-04': 'かき揚げの日',
  '11-05': '電報の日',
  '11-06': 'お見合い記念日',
  '11-07': '国有財産の日',
  '11-08': '梱包の日',
  '11-09': '歯ぐきの日',
  '11-10': '無電柱化の日',
  '11-11': 'チンアナゴの日',
  '11-12': '皮膚の日',
  '11-13': 'うるしの日',
  '11-14': 'パチンコの日',
  '11-15': 'こんぶの日',
  '11-16': '幼稚園記念日',
  '11-17': '蓮根の日',
  '11-18': '音楽著作権の日',
  '11-19': '緑のおばさんの日',
  '11-20': '毛皮の日',
  '11-21': 'イーブイの日',
  '11-22': '回転寿司記念日',
  '11-23': 'カキの日',
  '11-24': '鰹節の日',
  '11-25': 'ハイビジョンの日',
  '11-26': 'ビン牛乳の日',
  '11-27': 'いい鮒の日',
  '11-28': '税関記念日',
  '11-29': 'いい服の日',
  '11-30': '本みりんの日',
  '12-01': 'カイロの日',
  '12-02': 'ビフィズス菌の日',
  '12-03': 'ひっつみの日',
  '12-04': 'E.T.の日',
  '12-05': 'アルバムの日',
  '12-06': '姉の日',
  '12-07': 'クリスマスツリーの日',
  '12-08': '有機農業の日',
  '12-09': '障害者の日',
  '12-10': 'ごめんねの日',
  '12-11': 'タンゴの日',
  '12-12': 'バッテリーの日',
  '12-13': '双子の日',
  '12-14': '討ち入りの日',
  '12-15': '観光バス記念日',
  '12-16': '紙の記念日',
  '12-17': '飛行機の日',
  '12-18': '東京駅の日',
  '12-19': '日本初飛行の日',
  '12-20': 'シーラカンスの日',
  '12-21': '遠距離恋愛の日',
  '12-22': '労働組合法制定記念日',
  '12-23': 'テレホンカードの日',
  '12-24': '学校給食記念日',
  '12-25': 'スケートの日',
  '12-26': '雪印の日',
  '12-27': '浅草仲見世記念日',
  '12-28': 'シネマトグラフの日',
  '12-29': 'シャンソンの日',
  '12-30': '地下鉄記念日',
  '12-31': 'ベルボトム・ジーンズの日',
};

'use strict';

window.addEventListener('error', e => alert(`エラー：${e.message}\n${e.lineno}行目`));

/* ===== 基本 ===== */
const $ = s => document.querySelector(s);
const DAYS = ['月', '火', '水', '木', '金', '土'];
const WEEK = ['日', '月', '火', '水', '木', '金', '土'];
const KEY = 'jikanwari-v2';
const OLD_KEY = 'jikanwari-v1';
// 設定でオン/オフできる機能（時間割は前からある state.useGrid）。オフでもデータは消さない
const FEAT_KEYS = ['job', 'spend', 'group', 'share', 'diary', 'todo', 'memo', 'habit', 'points', 'alarm', 'ai', 'exam'];
const featOn = k => k === 'grid' ? state.useGrid !== false : state?.features?.[k] !== false;
// 支出のカテゴリ（c は円グラフの色、kw はひとこと追加・レシートのメモから当てる言葉。上から順に見る）
const SP_CATS = [
  { id: 'food', label: '食費', c: '#f59e0b', kw: /ランチ|昼ご?飯|昼食|夕飯|夕食|晩ご?飯|夜ご?飯|朝ご?飯|朝食|ご飯|ごはん|弁当|食費|カフェ|コーヒー|スタバ|マック|コンビニ|飲み物|ジュース|お菓子|おやつ|パン|スーパー|学食|ラーメン|外食|食材|牛乳|スイーツ|うどん|そば|寿司|定食/ },
  { id: 'move', label: '交通', c: '#3b82f6', kw: /電車|バス|タクシー|交通|定期|切符|ガソリン|駐車|新幹線|飛行機|suica|pasmo|icoca|チャージ/i },
  { id: 'study', label: '学業', c: '#8b5cf6', kw: /教科書|参考書|本代|文房具|ノート|ペン|印刷|コピー|学費|資格|検定|受験|教材|レジュメ/ },
  { id: 'social', label: '交際', c: '#ef4444', kw: /飲み会|プレゼント|誕生日|お祝い|デート|割り?勘|会費|サークル|打ち上げ|合宿/ },
  { id: 'fun', label: '趣味', c: '#ec4899', kw: /ゲーム|映画|ライブ|チケット|推し|グッズ|漫画|マンガ|カラオケ|課金|サブスク|雑誌|旅行|本/ },
  { id: 'look', label: '服・美容', c: '#14b8a6', kw: /服|靴|美容院|美容|化粧|コスメ|ヘア|カット|ネイル|ユニクロ|アクセ/ },
  { id: 'daily', label: '日用品', c: '#10b981', kw: /日用品|洗剤|ティッシュ|トイレットペーパー|シャンプー|ドラッグストア|薬|病院|歯医者|マスク|100均|百均|ダイソー/ },
  { id: 'home', label: '住まい・通信', c: '#84cc16', kw: /家賃|電気代|ガス代|水道|スマホ代|携帯代|通信|wi-?fi|光熱|ネット代/i },
  { id: 'etc', label: 'その他', c: '#94a3b8', kw: null }
];
// 自分で足した項目（state.spCatsAdd = [{ id, label, c }]）は「その他」の前に並べる。メモに項目の名前があればその項目
const spAllCats = () => [...SP_CATS.slice(0, -1), ...(state?.spCatsAdd || []), SP_CATS.at(-1)];
const spCatOf = text => (spAllCats().find(c => c.kw ? c.kw.test(text || '') : c.id !== 'etc' && (text || '').includes(c.label)) || SP_CATS.at(-1)).id;
const spCat = id => spAllCats().find(c => c.id === id) || SP_CATS.at(-1);
// 今日の気分（一言日記といっしょに state.mood[日付] = id）。顔は線の絵（f）を丸の中に描く
const EYES = 'M8.5 9.6v.8M15.5 9.6v.8';
const MOODS = [
  { id: 'great', label: '最高', c: '#f59e0b', f: 'M7 10.5q1.5-2 3 0M14 10.5q1.5-2 3 0M7.5 13.5h9a4.5 4.5 0 0 1-9 0z' },
  { id: 'good', label: 'いい', c: '#22c55e', f: EYES + 'M8 14q4 3.6 8 0' },
  { id: 'calm', label: 'おだやか', c: '#06b6d4', f: 'M7 9.5q1.5 1.6 3 0M14 9.5q1.5 1.6 3 0M9.5 14.5q2.5 1.6 5 0' },
  { id: 'normal', label: 'ふつう', c: '#94a3b8', f: EYES + 'M9 15h6' },
  { id: 'tired', label: 'つかれた', c: '#a78bfa', f: 'M7 10.5h3M14 10.5h3M9.5 15.6q2.5-1.4 5 0' },
  { id: 'sleepy', label: 'ねむい', c: '#6366f1', f: 'M7 10q1.5 1.2 3 0M14 10q1.5 1.2 3 0M12 14.2a1.3 1.3 0 1 0 0 2.6a1.3 1.3 0 1 0 0-2.6' },
  { id: 'meh', label: 'もやもや', c: '#64748b', f: EYES + 'M7.5 15q1.1-1.2 2.25 0t2.25 0t2.25 0t2.25 0' },
  { id: 'sad', label: 'かなしい', c: '#3b82f6', f: EYES + 'M8.5 16.5q3.5-3 7 0' },
  { id: 'angry', label: 'イライラ', c: '#ef4444', f: 'M7 7.6l3 1.6M17 7.6l-3 1.6M8.5 11v.8M15.5 11v.8M9 16.4q3-2 6 0' }
];
const moodOf = k => MOODS.find(m => m.id === state.mood?.[k]);
const moodFace = m => `<svg class="mFace" viewBox="0 0 24 24" aria-hidden="true" style="--mc:${m.c}"><circle cx="12" cy="12" r="10"/><path d="${m.f}"/></svg>`;
// 気分を選ぶボタンの列（k = 日付）。選んだら選んだ顔だけ出して、押すと全部出して選び直せる
const moodOpen = new Set(); // 選び直し中の日付
const moodChips = k => {
  const cur = moodOf(k);
  if (cur && !moodOpen.has(k))
    return `<button type="button" class="mChip" data-mopen="${k}" aria-pressed="true" aria-label="気分：${cur.label}（押すと選び直せる）">${moodFace(cur)}<span>${cur.label}</span></button>` +
      '<span class="mHint">押すと選び直せるよ</span>';
  return MOODS.map(m => `<button type="button" class="mChip" data-mood="${m.id}" data-mk="${k}" aria-pressed="${cur === m}">${moodFace(m)}<span>${m.label}</span></button>`).join('') +
    (cur ? `<button type="button" class="mChip mOff" data-moff="${k}">外す</button>` : '');
};
const SEARCH_DAYS = 120; // 長期休みをまたいで次の授業を探す日数
const HISTORY_MAX = 60;  // 持ち物の入力候補として覚えておく数

const esc = s => String(s ?? '').replace(/[&<>"']/g, c =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const pad = n => String(n).padStart(2, '0');
const ymd = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
// 外のページを開く。アプリ版はアプリの中の Safari／Chrome の画面で（window.open だと開かないことがある）
function openUrl(url) {
  const B = window.Capacitor?.isNativePlatform?.() && window.Capacitor?.Plugins?.Browser;
  if (B) return B.open({ url }).catch(() => window.open(url, '_blank'));
  window.open(url, '_blank', 'noopener');
}
// 画面が拡大されたまま戻らなくなるのを止める。iOS は小さい文字の入力欄を押すと勝手に拡大して、アプリだと戻らないことがある
// （maximum-scale=1 は index.html。アプリは指で広げるのも止める。Web の Safari はどのみち指で広げられる）
if (window.Capacitor?.isNativePlatform?.()) {
  const vp = document.querySelector('meta[name=viewport]');
  if (vp && !/user-scalable/.test(vp.content)) vp.content += ',user-scalable=no';
}
// キーボードが出たら、書いてる欄がキーボードに隠れないところまで送る
// （ボタンで欄を開いてすぐ入力にすると、キーボードが出る前に位置を決めちゃって、欄がキーボードの裏に入ってた）
if (window.visualViewport) {
  const vv = window.visualViewport;
  let tm = 0;
  const fit = () => {
    const el = document.activeElement;
    if (!el?.matches?.('input:not([type=checkbox]):not([type=radio]):not([type=range]), textarea, select')) return;
    const r = el.getBoundingClientRect();
    const top = vv.offsetTop + 8, bottom = vv.offsetTop + vv.height - 12;
    const d = r.bottom > bottom ? r.bottom - bottom : r.top < top ? r.top - top : 0;
    if (Math.abs(d) < 2) return;
    // 中でスクロールする箱（ダイアログなど）があればそっち、なければ画面ごと
    let box = el.parentElement;
    while (box && !(/auto|scroll/.test(getComputedStyle(box).overflowY) && box.scrollHeight > box.clientHeight)) box = box.parentElement;
    if (box) box.scrollBy({ top: d, behavior: 'smooth' }); else window.scrollBy({ top: d, behavior: 'smooth' });
  };
  const later = () => { clearTimeout(tm); tm = setTimeout(fit, 120); };
  vv.addEventListener('resize', later);
  document.addEventListener('focusin', () => { later(); setTimeout(fit, 500); });
}
// アプリ版では、別のタブで開くリンク（APIキーを取るページなど）も同じように
if (window.Capacitor?.isNativePlatform?.()) document.addEventListener('click', e => {
  const a = e.target.closest?.('a[target="_blank"][href^="http"]');
  if (!a) return;
  e.preventDefault();
  openUrl(a.href);
});
const parseYmd = s => {
  if (!s) return null;
  const [y, m, d] = s.split('-').map(Number);
  return new Date(y, m - 1, d);
};
const isYmd = s => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s);
// 日付が変わる時刻（設定。夜ふかしする人向け）。0〜5時。この時刻までは前の日の続きとして「今日」を出す
const DAY_STARTS = [0, 1, 2, 3, 4, 5];
const dayStartH = () => (typeof state === 'object' && state && state.dayStart) || 0;
// 「今日」の画面に使う時計：日付が変わる時刻の前なら、前の日の 23:59:59 として扱う
// （授業やバイトの時刻、アラーム、通知は本当の時刻のまま）
function clock() {
  const n = new Date();
  if (n.getHours() >= dayStartH()) return n;
  const d = addDays(n, -1);
  d.setHours(23, 59, 59, 0);
  return d;
}
const todayStr = () => ymd(clock());
const dayIndex = d => (d.getDay() + 6) % 7; // 月=0 … 日=6
const addDays = (d, k) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + k);
const md = d => `${d.getMonth() + 1}/${d.getDate()}(${WEEK[d.getDay()]})`;
const hm = d => `${d.getHours()}:${pad(d.getMinutes())}`;
const sleep = ms => new Promise(r => setTimeout(r, ms));
const isHttp = s => /^https?:\/\//i.test(s || '');
// 金額を整数に（「12,345円」みたいな文字でもOK、読めなければ null）
const toYen = v => {
  if (v == null || v === '') return null;
  const n = +String(v).replace(/[,，円¥\s]/g, '');
  return Number.isFinite(n) ? Math.max(0, Math.round(n)) : null;
};

const DEFAULT_TIMES = [
  ['09:10', '10:40'], ['10:50', '12:20'], ['13:20', '14:50'], ['15:00', '16:30'],
  ['16:40', '18:10'], ['18:20', '19:50'], ['20:00', '21:30'], ['', ''], ['', ''], ['', '']
];

// がくログのAI（キー不要）：サーバーの関数（functions/ai.js）が Gemini に聞く。1人1日の回数はサーバーで数える
// 本物のがくログからだけ使える（App Check）。アプリはネイティブのプラグイン、Web は reCAPTCHA Enterprise のサイトキーを入れたら出る
const AI_RECAPTCHA = '';
const GAKU_OK = window.Capacitor?.isNativePlatform?.() ? !!window.Capacitor?.Plugins?.FirebaseAppCheck : !!AI_RECAPTCHA;
const PROVIDERS = {
  ...(GAKU_OK && { gaku: {
    label: 'がくログのAI（キー不要・1日5回）',
    url: '', model: '', models: [], keyUrl: '',
    note: '準備はいらないよ。画像や文字は読み取りのときだけ Google の AI（Vertex AI）に送って、AIの学習には使われない。もっと使いたいときは、自分のキーのAIに切り替えてね。'
  } }),
  gemini: {
    label: 'Gemini（Google AI Studio・無料枠あり）',
    url: 'https://generativelanguage.googleapis.com/v1beta/openai/chat/completions',
    model: 'gemini-3.5-flash-lite',
    models: ['gemini-3.5-flash-lite', 'gemini-3.6-flash', 'gemini-3.8-flash'],
    keyUrl: 'https://aistudio.google.com/apikey',
    note: '無料枠では送った画像が Google の製品改善に使われる。'
  },
  openrouter: {
    label: 'OpenRouter（無料モデルあり）',
    url: 'https://openrouter.ai/api/v1/chat/completions',
    model: '',
    models: [],
    keyUrl: 'https://openrouter.ai/collections/free-models',
    note: '画像に対応した無料モデルのIDを一覧から選んで入れてね。'
  },
  claude: {
    label: 'Claude（有料）',
    url: 'https://api.anthropic.com/v1/messages',
    model: 'claude-sonnet-5-5',
    models: ['claude-sonnet-5-5', 'claude-opus-5-5', 'claude-haiku-5-5'],
    keyUrl: 'https://platform.claude.com/',
    note: ''
  }
};

// そのAIが使える状態か（がくログのAIはキーがいらない）
const aiOk = (p = state.provider) => p === 'gaku' ? !!PROVIDERS.gaku : !!state.keys?.[p];

// 混雑時に切り替える予備のモデル（今はなし）
const FALLBACK_MODEL = {};

/* ===== テーマ ===== */
const COLORS = ['blue', 'green', 'pink', 'red', 'purple', 'yellow', 'gray'];
const FONTS = ['system', 'maru', 'mincho'];
function applyTheme(th) {
  const r = document.documentElement;
  if (th.color === 'blue') delete r.dataset.color; else r.dataset.color = th.color;
  if (th.font === 'system') delete r.dataset.font; else r.dataset.font = th.font;
}

/* ===== データ ===== */
let state;

let brokenSaved = false;
function readJSON(k) {
  const raw = localStorage.getItem(k);
  if (raw == null) return null;
  try { return JSON.parse(raw); }
  catch {
    // 壊れたデータは消さずに別名で残す
    try { localStorage.setItem(`${k}-broken-${Date.now()}`, raw); brokenSaved = true; } catch {}
    return null;
  }
}

function defaultTermName(d = new Date()) {
  const m = d.getMonth() + 1;
  const y = m <= 3 ? d.getFullYear() - 1 : d.getFullYear();
  return `${y}年度 ${m >= 4 && m <= 9 ? '前期' : '後期'}`;
}

function nextTermName(name) {
  const m = name.match(/(\d{4})年度\s*(前期|後期)/);
  if (!m) return defaultTermName();
  return m[2] === '前期' ? `${m[1]}年度 後期` : `${+m[1] + 1}年度 前期`;
}

const newTerm = (name, start = '', end = '', courses = []) =>
  ({ id: uid(), name, start, end, offDays: [], swaps: [], cancels: [], courses });

// day = -1 は集中講義
const newCourse = (day, period, extra = {}) => ({
  id: uid(), day, period, name: '', short: '', teacher: '', room: '', syllabus: '', from: '', to: '',
  items: [], memos: [], tasks: [], absences: [], maxAbsence: '', tag: '', notes: [], credits: '', ...extra
});

// 終了時限がない古い授業は、今までどおり1コマとして扱う
function endPeriod(c) {
  return Number.isInteger(c.periodEnd) && c.periodEnd >= c.period && c.periodEnd <= 10 ? c.periodEnd : c.period;
}
function periodLabel(c) {
  return endPeriod(c) > c.period ? `${c.period}〜${endPeriod(c)}` : String(c.period);
}
function inPeriod(c, p) { return c.period <= p && p <= endPeriod(c); }

// 同じ曜日に重なった授業があるときは、各コマに並べて全部見えるようにする
function gridSlot(cs, day, p) {
  const list = cs.filter(c => c.day === day);
  const covering = list.filter(c => inPeriod(c, p));
  const overlap = covering.some(c => list.some(x => x !== c && c.period <= endPeriod(x) && x.period <= endPeriod(c)));
  if (overlap) return { courses: covering, span: 1 };
  if (covering.some(c => c.period < p)) return null;
  return { courses: covering, span: covering.length ? endPeriod(covering[0]) - p + 1 : 1 };
}

// 旧バージョン（学期なし）のデータを変換
function fromV1(old) {
  const t = newTerm(defaultTermName());
  const s = { terms: [t], currentTermId: t.id };
  if (!old) return s;
  t.courses = (old.courses || []).map(c => ({
    ...c,
    items: (c.items || []).filter(i => !i.done)
      .map(i => ({ id: uid(), text: i.text, type: 'next', added: Date.now(), until: null }))
  }));
  s.periods = old.periods;
  s.showSat = old.showSat;
  s.provider = old.provider;
  s.keys = old.keys || {};
  s.models = old.models || {};
  if (old.apiKey) s.keys.claude = old.apiKey;
  if (old.model) s.models.claude = old.model;
  return s;
}

function gradeNumber(v, max = 100) {
  if ((typeof v !== 'number' && typeof v !== 'string') || String(v).trim() === '') return '';
  const n = Number(v);
  return Number.isFinite(n) && n >= 0 && n <= max ? n : '';
}
function normalize(s) {
  // 読み取りの理由表示は全画面で共通（確認を必須にはしない）
  if (s) s.aiReviewReasons = s.aiReviewReasons !== false;
  // おかしなIDや重複したIDは作り直す
  const seen = new Set();
  const fixId = v => {
    let id = typeof v === 'string' && /^[\w-]{1,40}$/.test(v) ? v : uid();
    while (seen.has(id)) id = uid();
    seen.add(id);
    return id;
  };
  s.periods ??= 7;
  s.showSat ??= false;
  s.weekStart = s.weekStart === 'sun' ? 'sun' : 'mon'; // カレンダーの週のはじまり（最初は月曜）
  s.dayStart = DAY_STARTS.includes(+s.dayStart) ? +s.dayStart : 0; // 日付が変わる時刻（0なら夜中の0時）
  // ToDoのアラーム（この端末だけ。同期しない）：ToDoのid → 鳴らす時刻（ms）
  s.todoAlarm = Object.fromEntries(Object.entries(s.todoAlarm && typeof s.todoAlarm === 'object' ? s.todoAlarm : {})
    .filter(([k, v]) => /^[\w-]{1,40}$/.test(k) && Number.isFinite(+v) && +v > 0).map(([k, v]) => [k, +v]));
  // お知らせ・新機能の紹介：読んだものの id
  s.newsSeen = [...new Set((Array.isArray(s.newsSeen) ? s.newsSeen : []).filter(x => typeof x === 'string' && /^[\w.-]{1,60}$/.test(x)))].slice(-300);
  // 共有グループの新着：見た時刻・開いた予定
  const num = v => Number.isFinite(+v) && +v > 0 ? +v : 0;
  s.grSeen = Object.fromEntries(Object.entries(s.grSeen && typeof s.grSeen === 'object' ? s.grSeen : {})
    .filter(([, v]) => v && typeof v === 'object').map(([k, v]) => [k, { at: num(v.at), base: num(v.base) }]));
  s.grOpen = Object.fromEntries(Object.entries(s.grOpen && typeof s.grOpen === 'object' ? s.grOpen : {}).map(([k, v]) => [k, num(v)]));
  // カレンダーに出さない予定の出どころ（'me' = 自分の予定、ほかはグループID）。新しいグループは出す
  s.shiftJoin = s.shiftJoin !== false; // シフト表：続いてるコマを1つにまとめる（最初はまとめる）
  // 予定の名前ごとの「いつもの場所」（画像から読んだ予定に場所が書いてないときに使う）
  s.evPlaces = s.evPlaces && typeof s.evPlaces === 'object' && !Array.isArray(s.evPlaces)
    ? Object.fromEntries(Object.entries(s.evPlaces).filter(([k, v]) => k.trim() && typeof v === 'string' && v.trim())
        .slice(0, 100).map(([k, v]) => [k.trim().slice(0, 60), v.trim().slice(0, 60)]))
    : {};
  s.evTapSeen = s.evTapSeen === true;
  // おせっかい機能（最初は全部オフ）と、その記録
  if (typeof s.snapEdit !== 'boolean') delete s.snapEdit; // 写真を撮ったら・選んだらすぐ編集（ない = する）
  const fn = s.fun && typeof s.fun === 'object' ? s.fun : {};
  const okHM = v => /^([01]\d|2[0-3]):[0-5]\d$/.test(v || '');
  s.fun = { saba: fn.saba === true, est: fn.est === true, mood: fn.mood === true, sleep: fn.sleep === true, survive: fn.survive === true, line: fn.line === true,
    sleepFrom: okHM(fn.sleepFrom) ? fn.sleepFrom : '00:00', sleepTo: okHM(fn.sleepTo) ? fn.sleepTo : '07:00' };
  // 締切トークの中身（課題ごと）
  for (const k of [...(s.terms || []).flatMap(t => (t.courses || []).flatMap(c => c.tasks || [])), ...(s.myTasks || []), ...(s.cats || []).flatMap(g => g.tasks || [])]) {
    if (!k || typeof k !== 'object') continue;
    // 課題のメモ（予定のメモと同じく2000字まで）
    if (typeof k.memo !== 'string' || !k.memo.trim()) delete k.memo; else k.memo = k.memo.slice(0, 2000);
    if (Array.isArray(k.talk)) k.talk = k.talk.filter(m => m && (m.who === 'd' || m.who === 'me') && typeof m.t === 'string').slice(-60);
    else delete k.talk;
    k.talkRead = Number.isInteger(k.talkRead) && k.talkRead >= 0 ? k.talkRead : 0;
  }
  s.estLog = Array.isArray(s.estLog) ? s.estLog.filter(r => typeof r === 'number' && r > 0 && r < 20).slice(-50) : [];
  s.actLog = Array.isArray(s.actLog) ? s.actLog.filter(t => Number.isFinite(t) && t > 0).slice(-4000) : [];
  s.wakeLog = s.wakeLog && typeof s.wakeLog === 'object' && !Array.isArray(s.wakeLog)
    ? Object.fromEntries(Object.entries(s.wakeLog).filter(([k, v]) => isYmd(k) && Number.isFinite(v))) : {}; // 「予定をタップすると変更できる」のヒントを見終わった（一度変更した）
  s.calHide = Array.isArray(s.calHide) ? [...new Set(s.calHide.filter(x => typeof x === 'string' && x))].slice(0, 50) : [];
  if (!s.shiftDefaultOn) { s.shiftTimes = true; s.shiftDefaultOn = true; } // 時刻ずらしは最初ON
  s.syllabusSearch ??= '';
  const cat = s.courseCatalog && typeof s.courseCatalog === 'object' ? s.courseCatalog : {};
  const ranges = Object.fromEntries(Object.entries(cat.ranges || {}).filter(([k, r]) => /^(?:\d{4}-[3-6]|(?:isct|nitech|uec|utokyo|hiroshima|kyushu|yamanashi|nagasaki|niigata)-\d{4}-q[1-4]{1,4}|tsukuba-\d{4}-[sf](?:a|b|c|ab|bc|abc))$/.test(k) && r && isYmd(r.from) && isYmd(r.to) && r.from <= r.to));
  s.courseCatalog = { school: ['aue', 'isct', 'tsukuba', 'nitech', 'uec', 'utokyo', 'hiroshima', 'kyoto', 'kyushu', 'yamanashi', 'nagasaki', 'niigata'].includes(cat.school) ? cat.school : '', year: Number.isInteger(cat.year) && cat.year >= 2000 && cat.year <= 2100 ? cat.year : 2026,
    semester: ['前期', '後期', 'all'].includes(cat.semester) ? cat.semester : '', ranges };
  s.lastExport ??= 0;
  s.itemHistory = Array.isArray(s.itemHistory) ? s.itemHistory.filter(x => typeof x === 'string') : [];
  s.times ??= [];
  for (let i = 0; i < 10; i++) {
    s.times[i] ??= { start: DEFAULT_TIMES[i][0], end: DEFAULT_TIMES[i][1] };
  }
  if (!PROVIDERS[s.provider]) s.provider = 'gemini';
  s.keys ??= {};
  s.keySync = s.keySync !== false; // APIキーをGoogleで同期するか（初期オン。オフならこの端末だけ）
  s.models ??= {};
  // キーを入れてない人は「がくログのAI」に（キーを入れてる人はそのまま）
  if (PROVIDERS.gaku && s.provider !== 'gaku' && !s.keys[s.provider]) s.provider = 'gaku';
  s.packChecks ??= {};

  // 前に3.8を保存してたら、1回だけ3.5に戻す
  if (!s.geminiDefault35) {
    if (s.models.gemini === 'gemini-3.8-flash') delete s.models.gemini;
    s.geminiDefault35 = true;
  }
  // 3.5 Flash は廃止されて 3.6 Flash に転送されるようになったので、直接 3.6 を呼ぶ
  if (s.models.gemini === 'gemini-3.5-flash') s.models.gemini = 'gemini-3.6-flash';

  // テーマ
  s.theme ??= {};
  if (!COLORS.includes(s.theme.color)) s.theme.color = 'blue';
  if (!FONTS.includes(s.theme.font)) s.theme.font = 'system';

  // 授業のタグ（学期をまたいで共通）
  s.tags = Array.isArray(s.tags) ? s.tags.filter(t => t && typeof t.name === 'string' && t.name.trim()) : [];
  for (const t of s.tags) {
    t.id = fixId(t.id);
    t.name = t.name.trim().slice(0, 10);
    if (!TAG_COLORS.includes(t.color)) t.color = TAG_COLORS[0];
  }

  // バイトなどの予定（学期をまたいで共通）
  s.events = Array.isArray(s.events) ? s.events.filter(e => e && isYmd(e.date)) : [];
  for (const e of s.events) {
    e.id = fixId(e.id);
    e.kind = ['job', 'exam', 'other'].includes(e.kind) || /^k-[\w-]{1,40}$/.test(e.kind) ? e.kind : 'job';
    e.title ??= ''; e.start ??= ''; e.end ??= '';
    if (e.src !== 'cal') { delete e.src; delete e.ext; }
    if (typeof e.img !== 'string' || !/^sh-[\w-]+$/.test(e.img)) delete e.img;
    if (typeof e.memo !== 'string' || !e.memo.trim()) delete e.memo; else e.memo = e.memo.slice(0, 2000);
    // 試験と授業の結びつけ（授業のID、または 'none'＝つながない）。なければ名前から当てる
    if (e.kind !== 'exam' || typeof e.cid !== 'string' || !e.cid) delete e.cid;
    // 予定ごとの「○分前に通知」（ひとことで追加の「30分前」）
    if (!(Number.isInteger(e.remind) && e.remind > 0 && e.remind <= 1440)) delete e.remind;
    // 何日か続く予定（旅行など）の最後の日。始まる日（date）より後で、90日まで。なければ1日の予定
    if (!(isYmd(e.endDate) && e.endDate > e.date && (parseYmd(e.endDate) - parseYmd(e.date)) / 864e5 <= 90)) delete e.endDate;
  }
  // 予定の入力候補（名前・種類・時刻を覚える）
  const hadPresets = Array.isArray(s.evPresets);
  s.evPresets = hadPresets
    ? s.evPresets.filter(p => p && typeof p.title === 'string' && p.title).map(p => ({
        title: p.title, kind: ['other', 'exam'].includes(p.kind) || /^k-[\w-]{1,40}$/.test(p.kind) ? p.kind : 'job', start: p.start || '', end: p.end || ''
      }))
    : [];
  // 前から入ってる予定があれば、そこから候補を作る（初回だけ）
  if (!hadPresets) {
    for (const e of [...s.events].sort((a, b) => b.date.localeCompare(a.date))) {
      if (e.title && !s.evPresets.some(p => p.title === e.title))
        s.evPresets.push({ title: e.title, kind: e.kind, start: e.start, end: e.end });
    }
  }

  // 自分で作った予定の名目
  s.evKinds = Array.isArray(s.evKinds)
    ? s.evKinds.filter(k => k && /^k-[\w-]{1,40}$/.test(k.id) && typeof k.name === 'string' && k.name.trim()) : [];
  for (const k of s.evKinds) {
    k.name = k.name.trim().slice(0, 10);
    if (!/^#[0-9a-f]{6}$/i.test(k.color)) k.color = '#8b5cf6';
  }
  // 消えた名目の予定は「その他」に
  const kindIds = new Set(s.evKinds.map(k => k.id));
  for (const e of s.events) if (e.kind.startsWith('k-') && !kindIds.has(e.kind)) e.kind = 'other';
  for (const p of s.evPresets) if (p.kind.startsWith('k-') && !kindIds.has(p.kind)) p.kind = 'other';

  // バイトの収入（支給日で集計）
  s.incomes = Array.isArray(s.incomes) ? s.incomes.filter(x => x && isYmd(x.date)) : [];
  for (const x of s.incomes) {
    x.id = fixId(x.id);
    x.job = typeof x.job === 'string' ? x.job : '';
    x.month = typeof x.month === 'string' && /^\d{4}-\d{2}$/.test(x.month) ? x.month : '';
    x.gross = toYen(x.gross);
    x.net = toYen(x.net);
  }
  s.incomeLimit = toYen(s.incomeLimit) ?? '';
  // 支出（使ったお金）。レシートの写真は IndexedDB（gakulog-img）に rc-… で置く
  // 支出の自分で足した項目（名前は12文字まで・30個まで）
  s.spCatsAdd = (Array.isArray(s.spCatsAdd) ? s.spCatsAdd : [])
    .filter(c => c && typeof c.label === 'string' && c.label.trim() && !SP_CATS.some(b => b.id === c.id)).slice(0, 30)
    .map(c => ({ id: fixId(c.id), label: c.label.trim().slice(0, 12), c: /^#[0-9a-f]{6}$/i.test(c.c) ? c.c : '#64748b' }));
  s.spends = Array.isArray(s.spends) ? s.spends.filter(x => x && isYmd(x.date) && toYen(x.amount) != null) : [];
  for (const x of s.spends) {
    x.id = fixId(x.id);
    x.amount = toYen(x.amount);
    x.cat = SP_CATS.some(c => c.id === x.cat) || s.spCatsAdd.some(c => c.id === x.cat) ? x.cat : 'etc';
    x.memo = typeof x.memo === 'string' ? x.memo.slice(0, 60) : '';
    if (typeof x.pic !== 'string' || !/^rc-[\w-]{1,64}$/.test(x.pic)) delete x.pic;
  }
  s.spendGoalMonth = toYen(s.spendGoalMonth) ?? '';
  s.spendKeepPic = s.spendKeepPic !== false; // レシートの写真を残す（白黒で小さくして）
  s.spendUseDate = s.spendUseDate !== false; // 支出を入れるとき日付を選ぶ（オフなら今日。レシートを読んだらレシートの日付）
  s.spendUseCat = s.spendUseCat !== false; // 項目を選ぶ（オフならメモから当てる）
  // バイト先ごとの時給・休憩（収入の見込み用）
  s.wages = s.wages && typeof s.wages === 'object' && !Array.isArray(s.wages) ? s.wages : {};
  for (const [k, v] of Object.entries(s.wages)) {
    const w = toYen(v && v.w) ?? null, b = Number(v && v.brk);
    const brk = Number.isFinite(b) && b > 0 ? Math.min(Math.round(b), 180) : 0;
    if (w == null && !brk) delete s.wages[k];
    else s.wages[k] = { w, brk };
  }

  delete s.icon;
  delete s.appName;
  if (!Array.isArray(s.terms) || !s.terms.length) s.terms = [newTerm(defaultTermName())];
  for (const t of s.terms) {
    t.id = fixId(t.id);
    t.start ??= '';
    t.end ??= '';
    t.offDays ??= [];
    t.swaps ??= [];
    t.cancels ??= [];
    t.courses ??= [];
    for (const o of t.offDays) o.id = fixId(o.id);
    for (const x of t.swaps) x.id = fixId(x.id);
    for (const c of t.courses) {
      c.id = fixId(c.id);
      c.periodEnd = endPeriod(c);
      c.name ??= ''; c.short ??= ''; c.teacher ??= ''; c.room ??= ''; c.syllabus ??= '';
      c.from ??= ''; c.to ??= '';
      c.tag = typeof c.tag === 'string' ? c.tag : '';
      c.items ??= []; c.memos ??= []; c.tasks ??= []; c.notes = Array.isArray(c.notes) ? c.notes : [];
      c.absences = Array.isArray(c.absences) ? c.absences.filter(isYmd) : [];
      c.lates = Array.isArray(c.lates) ? c.lates.filter(isYmd) : [];
      c.maxAbsence ??= '';
      c.credits = gradeNumber(c.credits);
      if (c.maxAbsence !== '' && !Number.isFinite(+c.maxAbsence)) c.maxAbsence = '';
      for (const i of c.items) {
        i.id = fixId(i.id);
        i.type ??= 'next';
        i.added ??= Date.now();
        i.until ??= null;
        if (!isYmd(i.from)) delete i.from;
      }
      for (const k of c.tasks) k.id = fixId(k.id);
      for (const m of c.memos) m.id = fixId(m.id);
    }
    const ids = new Set(t.courses.map(c => c.id));
  t.ondemands = (Array.isArray(t.ondemands) ? t.ondemands : [])
    .filter(x => ids.has(x.courseId) && isYmd(x.date));
  for (const x of t.ondemands) x.id = fixId(x.id);
  }
  // 成績は時間割と別の記録。学期や授業を消しても残し、共有コードには含めない。
  s.gradeEnabled = s.gradeEnabled === true;
  s.gradeScheme = ['standard', 'aue', 'practice', 'custom'].includes(s.gradeScheme) ? s.gradeScheme : 'standard';
  s.gradeRecords = Array.isArray(s.gradeRecords) ? s.gradeRecords.filter(r => r && typeof r === 'object' && !Array.isArray(r)) : [];
  for (const r of s.gradeRecords) {
    r.id = fixId(r.id);
    for (const k of ['name', 'termId', 'termName']) r[k] = typeof r[k] === 'string' ? r[k].slice(0, 200) : '';
    r.keys = Array.isArray(r.keys) ? [...new Set(r.keys.filter(k => typeof k === 'string' && k.length <= 600))].slice(0, 100) : [];
    r.credits = gradeNumber(r.credits);
    r.scheme = ['standard', 'aue', 'practice', 'custom'].includes(r.scheme) ? r.scheme : 'standard';
    r.grade = ['S','A','B','C','D','認','棄','良','合','否','pass','fail','withdraw','custom'].includes(r.grade) ? r.grade : '';
    r.gp = gradeNumber(r.gp, 10);
    r.earned = r.earned === true; r.exclude = r.exclude === true; r.omit = r.omit === true;
  }
  // メモ・一言日記・消したバイト先の候補
  s.notes = Array.isArray(s.notes)
    ? s.notes.filter(n => n && typeof n.text === 'string' && n.text.trim() && isYmd(n.date)) : [];
  for (const n of s.notes) { n.id = fixId(n.id); n.pin = !!n.pin; }
  delete s.mnRemote; delete s.mnCourses; // 前のミニノートだけの同期の名残り
  s.diary = s.diary && typeof s.diary === 'object' && !Array.isArray(s.diary) ? s.diary : {};
  for (const k of Object.keys(s.diary))
    if (!isYmd(k) || typeof s.diary[k] !== 'string' || !s.diary[k].trim()) delete s.diary[k];
  s.mood = s.mood && typeof s.mood === 'object' && !Array.isArray(s.mood) ? s.mood : {};
  for (const k of Object.keys(s.mood))
    if (!isYmd(k) || !MOODS.some(m => m.id === s.mood[k])) delete s.mood[k];
  s.jobHidden = Array.isArray(s.jobHidden) ? s.jobHidden.filter(v => typeof v === 'string') : [];
  // 授業なしの課題
  s.myTasks = Array.isArray(s.myTasks) ? s.myTasks.filter(k => k && typeof k.title === 'string') : [];
  for (const k of s.myTasks) { k.id = fixId(k.id); k.done = !!k.done; k.due = isYmd(k.due) ? k.due : ''; }
  // 自分で作った名目
  s.cats = Array.isArray(s.cats) ? s.cats.filter(g => g && typeof g.name === 'string') : [];
  for (const g of s.cats) {
    g.id = /^cat-[\w-]+$/.test(g.id) ? g.id : 'cat-' + uid();
    g.name = g.name.trim().slice(0, 20) || '名目';
    g.short = ''; g.day = null; g.period = null;
    g.tasks = Array.isArray(g.tasks) ? g.tasks.filter(k => k && typeof k.title === 'string') : [];
    for (const k of g.tasks) { k.id = fixId(k.id); k.done = !!k.done; k.due = isYmd(k.due) ? k.due : ''; }
  }
  // ホームに出すタイミング
  const okLead = v => v === 'all' || /^\d{1,2}[dwm]$/.test(v);
  s.taskLead = okLead(s.taskLead) ? s.taskLead : '2w';
  s.useGrid = s.useGrid !== false; // 時間割を使うか（最初はON）
  // 機能ごとのオン/オフ（なければオン＝前から使ってる人は全部オンのまま）。時間割は useGrid
  const fs = s.features && typeof s.features === 'object' ? s.features : {};
  s.features = Object.fromEntries(FEAT_KEYS.map(k => [k, fs[k] !== false]));
  s.onboarded = s.onboarded !== false;
  s.lateRule = [0, 2, 3, 4].includes(s.lateRule) ? s.lateRule : 0; // 遅刻何回で欠席1回か（0は数えない）

  // 通知（アプリ版だけ）
  const nf = s.notify && typeof s.notify === 'object' ? s.notify : {};
  s.notify = {
    on: !!nf.on,
    time: /^([01]\d|2[0-3]):[0-5]\d$/.test(nf.time) ? nf.time : '21:00',
    job: [0, 30, 60, 90, 120].includes(nf.job) ? nf.job : 60,
    exam: nf.exam !== false,
    items: nf.items !== false,
    tasks: nf.tasks !== false,
    events: nf.events !== false,
    tDays: [1, 3, 7].includes(nf.tDays) ? nf.tDays : 3,
    mTime: /^([01]\d|2[0-3]):[0-5]\d$/.test(nf.mTime) ? nf.mTime : '07:30',
    mAlarm: nf.mAlarm === true, // アラームが鳴る朝は、朝の通知をアラームの1分後に
    habit: nf.habit !== false,
    fortune: nf.fortune !== false,
      sign: /^(\d|1[01])$/.test(nf.sign) ? nf.sign : '',
    anniv: nf.anniv !== false,
    fun: nf.fun !== false
  };
  // ○○の日（毎年くり返す）
  s.annivs = Array.isArray(s.annivs)
    ? s.annivs.filter(a => a && typeof a.name === 'string' && a.name.trim() && /^\d{2}-\d{2}$/.test(a.md)) : [];
  for (const a of s.annivs) {
    a.id = fixId(a.id);
    a.name = a.name.trim().slice(0, 20);
    a.pre = [0, 1, 3, 7].includes(a.pre) ? a.pre : 0;
  }

  // カレンダーから取り込むシフト（アプリ版だけ）
  const cs = s.calSync && typeof s.calSync === 'object' ? s.calSync : {};
  s.calSync = {
    cals: Array.isArray(cs.cals) ? cs.cals.filter(x => x && typeof x.id === 'string').map(x => ({
      id: x.id, title: String(x.title || '').slice(0, 40), job: String(x.job || '').trim().slice(0, 20)
    })) : [],
    last: typeof cs.last === 'number' ? cs.last : 0
  };
  for (const t of s.terms) for (const c of t.courses) for (const k of c.tasks) k.lead = okLead(k.lead) ? k.lead : '';
  for (const k of s.myTasks) k.lead = okLead(k.lead) ? k.lead : '';
  for (const g of s.cats) for (const k of g.tasks) k.lead = okLead(k.lead) ? k.lead : '';
  if (!s.terms.some(t => t.id === s.currentTermId)) s.currentTermId = s.terms[0].id;
  return s;
}

let saveWarned = false;
function save() {
  try {
    const json = JSON.stringify(state);
    try { localStorage.setItem(KEY, json); }
    catch (err) {
      // 「元に戻す」用のコピーが場所を取ってたら、それを捨ててでも本体を保存する
      if (localStorage.getItem('undoSnap') == null) throw err;
      localStorage.removeItem('undoSnap');
      localStorage.setItem(KEY, json);
    }
    saveWarned = false;
    scheduleNotify();
    wgPush();
    window.alPush?.();
  } catch {
    if (!saveWarned) alert('保存できなかった。空き容量がないか、プライベートブラウズかも。設定から書き出しておいてね');
    saveWarned = true;
  }
}
const term = () => state.terms.find(t => t.id === state.currentTermId);
const courses = () => term().courses;
const modelOf = p => state.models[p] || PROVIDERS[p].model;
// 一覧で使う名前（略名があれば略名）
const nm = c => (c.short || '').trim() || c.name;
// 授業なしの課題（「その他」）は、授業のふりをした入れ物で扱う
const SELF_ID = '__self';
const selfCourse = {
  id: SELF_ID, name: 'その他', short: '', day: null, period: null,
  get tasks() { return state.myTasks; },
  set tasks(v) { state.myTasks = v; }
};

/* ===== 日付・時刻の計算 ===== */
function toMin(v) {
  if (!v) return null;
  const [h, m] = v.split(':').map(Number);
  return Number.isFinite(h) && Number.isFinite(m) ? h * 60 + m : null;
}
const fromMin = m => `${pad(Math.floor(m / 60))}:${pad(m % 60)}`;

// 学期の期間内か
function inTerm(date, t = term()) {
  const k = ymd(date);
  return (!t.start || k >= t.start) && (!t.end || k <= t.end);
}
const pastEnd = (date, t) => !!t.end && ymd(date) > t.end;

// 授業がない日の登録があればそれを返す
function offInfo(date, t = term()) {
  const k = ymd(date);
  return t.offDays.find(o => k >= o.from && k <= (o.to || o.from)) || null;
}

// その日に行う授業の曜日（振替があればそちら）
function effDay(date, t = term()) {
  const k = ymd(date);
  const s = t.swaps.find(x => x.date === k);
  return s ? s.asDay : dayIndex(date);
}

const isClassDay = (date, t = term()) => inTerm(date, t) && !offInfo(date, t);
// 普通の授業も、前半・後半など授業ごとの期間を持てる
function courseInRange(c, date) {
  const k = ymd(date);
  return (!c.from || k >= c.from) && (!c.to || k <= c.to);
}

// この授業だけ休講か
const isCancelled = (c, date, t = term()) => {
  const k = ymd(date);
  return t.cancels.some(x => x.courseId === c.id && x.date === k);
};

// この授業のこの日はオンデマンドか
const isOnDemand = (c, date, t = term()) => {
  if (c.onDemand) return true;
  const k = ymd(date);
  return (t.ondemands || []).some(x => x.courseId === c.id && x.date === k);
};

// その日にある授業（休講は除く）
function coursesOn(date, t = term()) {
  if (!isClassDay(date, t)) return [];
  const d = effDay(date, t);
  return t.courses.filter(c => c.day === d && courseInRange(c, date) && !isCancelled(c, date, t)).sort((a, b) => a.period - b.period);
}

// その日に教室へ行く授業（オンデマンドの回は除く）
function attendOn(date, t = term()) {
  const k = ymd(date);
  return coursesOn(date, t).filter(c => !c.onDemand &&
    !(t.ondemands || []).some(x => x.courseId === c.id && x.date === k));
}

// その日に休講になった授業
function cancelledOn(date, t = term()) {
  if (!isClassDay(date, t)) return [];
  const d = effDay(date, t);
  return t.courses.filter(c => c.day === d && courseInRange(c, date) && isCancelled(c, date, t));
}

// 探し始める日（学期開始前なら開始日から）
function searchBase(from, t = term(), c = null) {
  const s = parseYmd(t.start);
  const base = s && s > from ? s : from, cs = parseYmd(c?.from);
  return cs && cs > base ? cs : base;
}

// 指定日の授業の開始・終了
function occurrence(c, date) {
  const t = state.times[c.period - 1];
  const s = toMin(t?.start), e = toMin(state.times[endPeriod(c) - 1]?.end);
  if (s == null || e == null) return null;
  const y = date.getFullYear(), mo = date.getMonth(), d = date.getDate();
  return { start: new Date(y, mo, d, 0, s), end: new Date(y, mo, d, 0, e) };
}

const hasClass = (c, date, t) =>
  isClassDay(date, t) && courseInRange(c, date) && effDay(date, t) === c.day && !isCancelled(c, date, t);

// from より後に始まる、いちばん近い回
function nextOccurrence(c, t = term(), from = new Date()) {
  const base = searchBase(from, t, c);
  for (let k = 0; k < SEARCH_DAYS; k++) {
    const date = addDays(base, k);
    if (pastEnd(date, t)) break;
    if (!hasClass(c, date, t)) continue;
    const o = occurrence(c, date);
    if (o && o.start > from) return o;
  }
  return null;
}

// この先の授業日（休講の候補用）
function occurrencesAhead(c, n, t = term(), from = new Date()) {
  const out = [], base = searchBase(from, t, c);
  for (let k = 0; k < SEARCH_DAYS && out.length < n; k++) {
    const date = addDays(base, k);
    if (pastEnd(date, t)) break;
    if (!hasClass(c, date, t)) continue;
    const o = occurrence(c, date);
    if (o && o.end <= from) continue;
    out.push(date);
  }
  return out;
}

// いちばん最近あった回の日付（欠席の初期値）
function lastClassDate(c, t = term(), now = new Date()) {
  for (let k = 0; k < SEARCH_DAYS; k++) {
    const date = addDays(now, -k);
    if (t.start && ymd(date) < t.start) break;
    if (!hasClass(c, date, t)) continue;
    const o = occurrence(c, date);
    if (k === 0 && o && o.start > now) continue;
    return ymd(date);
  }
  return todayStr();
}

// 集中講義：from〜to の日が授業日
function intOn(c, date) {
  if (c.day !== -1 || !c.from) return false;
  const k = ymd(date);
  return k >= c.from && k <= (c.to || c.from);
}
const intsOn = (date, t = term()) => t.courses.filter(c => intOn(c, date));

// 集中講義の「次回だけ」は最終日の終わりで消える
const untilFor = (c, t = term(), from = new Date()) => {
  if (c.day === -1) {
    const last = parseYmd(c.to || c.from);
    if (!last) return null;
    last.setHours(23, 59, 59, 999);
    return last > from ? last.getTime() : null;
  }
  return nextOccurrence(c, t, from)?.end.getTime() ?? null;
};

// 「次回だけ」は「登録した後の最初の授業」の終了時刻で消える
function recomputeUntil() {
  for (const t of state.terms) for (const c of t.courses) for (const i of c.items) {
    if (i.type === 'next') i.until = untilFor(c, t, new Date(i.added));
  }
}

// 授業が終わった「次回だけ」と、過ぎた日のチェックを消す
function prune() {
  const now = Date.now();
  let changed = false;
  for (const t of state.terms) for (const c of t.courses) {
    const n = c.items.length;
    c.items = c.items.filter(i => i.type !== 'next' || i.until == null || i.until > now);
    if (c.items.length !== n) changed = true;
  }
  const today = todayStr();
  for (const k of Object.keys(state.packChecks)) {
    if (k < today) { delete state.packChecks[k]; changed = true; }
  }
  if (changed) save();
}

// 時刻・休み・曜日・休講などが変わったときの再計算
function scheduleChanged() {
  recomputeUntil();
  prune();
  save();
  renderAll();
}

// ある回に持っていく物
// from（ひとことで追加の「11/10 統計 教科書」）：その日より前の回には出さない
const itemsFor = (c, occStart) =>
  c.items.filter(i => (i.type === 'always' || i.until == null || i.until > occStart.getTime()) && !(i.from && ymd(occStart) < i.from));

function fmtLeft(ms) {
  const m = Math.max(1, Math.ceil(ms / 60000));
  if (m < 60) return `${m}分`;
  const h = Math.floor(m / 60), r = m % 60;
  return r ? `${h}時間${r}分` : `${h}時間`;
}

function dayDiff(a, b) {
  const da = new Date(a.getFullYear(), a.getMonth(), a.getDate());
  const db = new Date(b.getFullYear(), b.getMonth(), b.getDate());
  return Math.round((da - db) / 86400000);
}

function dueState(due) {
  if (!due) return { cls: '', label: '期限なし' };
  const dd = parseYmd(due);
  const diff = dayDiff(dd, new Date());
  if (diff < 0) return { cls: 'over', label: `${md(dd)} 期限切れ` };
  if (diff === 0) return { cls: 'soon', label: '今日まで' };
  if (diff === 1) return { cls: 'soon', label: '明日まで' };
  if (diff <= 3) return { cls: 'soon', label: `${md(dd)}まで（あと${diff}日）` };
  return { cls: '', label: `${md(dd)}まで` };
}

function offLabel(o) {
  const f = parseYmd(o.from);
  const range = o.to && o.to !== o.from ? `${md(f)}〜${md(parseYmd(o.to))}` : md(f);
  return o.note ? `${range} ${o.note}` : range;
}

const termEnded = (t = term(), now = new Date()) => !!t.end && t.end < ymd(now);

// 今の学期が終わったときに切り替え先として出す学期
function suggestTerm(now) {
  const today = ymd(now);
  return state.terms
    .filter(x => x.id !== state.currentTermId && (!x.end || x.end >= today))
    .sort((a, b) => (a.start || '').localeCompare(b.start || ''))[0] || null;
}

// 欠席の集計
function absInfo(c) {
  const late = (c.lates || []).length;
  const r = state.lateRule;
  const n = c.absences.length + (r ? Math.floor(late / r) : 0);
  const max = c.maxAbsence === '' ? null : +c.maxAbsence;
  return { n, max, left: max == null ? null : max - n, late };
}

/* ===== シラバス ===== */
// 開くURL（授業ごとのURL → なければ検索ページ）
function syllabusURL(c) {
  if (isHttp(c.syllabus)) return c.syllabus.trim();
  const tpl = state.syllabusSearch.trim();
  if (!isHttp(tpl)) return '';
  return tpl.replace(/\{授業名\}/g, encodeURIComponent(c.name.trim()));
}

function renderSyllabusHint() {
  const c = cur();
  if (!c) return;
  const v = c.syllabus.trim();
  let msg;
  if (v && !isHttp(v)) msg = 'URLは https:// から始まる形で入れてね';
  else if (v) msg = '登録したURLを開くよ';
  else if (isHttp(state.syllabusSearch)) msg = state.syllabusSearch.includes('{授業名}')
    ? `シラバス検索で「${c.name}」を開くよ`
    : '「開く」で授業名をコピーして検索ページを開くよ。検索欄に貼り付けてね';
  else msg = '設定の「シラバス検索」にページのURLを入れておくと、ここから開けるよ';
  $('#cSyllabusHint').textContent = msg;
}

/* ===== 画面：次の授業 ===== */
function upcoming(now) {
  const t = term(), base = searchBase(now, t), list = [];
  for (let k = 0; k < SEARCH_DAYS; k++) {
    const date = addDays(base, k);
    if (pastEnd(date, t)) break;
    for (const c of attendOn(date, t)) {
      const o = occurrence(c, date);
      if (o && o.end > now) list.push({ c, ...o });
    }
    if (list.some(x => x.start > now)) break;
  }
  return list.sort((a, b) => a.start - b.start);
}

function courseLine(x) {
  const its = itemsFor(x.c, x.start);
  const today = todayStr();
  const on = x.c.absences.includes(today);
  const abs = ymd(x.start) === today
    ? ` <button type="button" class="flowAbs${on ? ' on' : ''}" data-abs="${x.c.id}">${on ? '欠席済' : '欠席'}</button>`
    : '';
  return `<div class="nc" data-id="${x.c.id}">` +
    `<b>${esc(nm(x.c))}</b> <small>${esc(x.c.room)}</small>` + abs +
    (its.length ? `<div class="nc-items">持ち物：${its.map(i => esc(i.text)).join('、')}</div>` : '') +
    `</div>`;
}

function whenLabel(start, now) {
  const diff = dayDiff(start, now);
  if (diff === 0) return `今日 ${hm(start)}〜（あと${fmtLeft(start - now)}）`;
  if (diff === 1) return `明日 ${hm(start)}〜`;
  return `${md(start)} ${hm(start)}〜`;
}

function renderNow() {
  const el = $('#nowCard'), now = clock(), t = term();
  // 時間割を使わないときは、予定とバイトだけ
  if (!state.useGrid) {
    const f = todayFlow(now, { ...t, courses: [] });
    el.innerHTML = `<h2>今日 ${md(now)}</h2>` + examLine(now) + (f || '<p class="muted">これからの予定はないよ</p>') +
      '<button type="button" class="addEv" data-addev>＋ 今日の予定を追加</button>';
    return;
  }
  if (!courses().length) {
    el.innerHTML = '<h2>はじめに</h2><p class="muted">まずは時間割を作ろう</p><div class="startBtns">' +
      '<button data-go="grid" class="primary">手入力で作る</button>' +
      '<button data-go="import" data-ico="camera">写真から読み込む</button>' +
      '<button data-go="share">共有コードから読み込む</button></div>' +
      '<p class="hint startAlt" data-keep>時間割はいらない？</p>' +
      '<button data-go="nogrid" class="addEv">予定管理だけで使う</button>';
    return;
  }

  if (termEnded(t, now)) {
    const nt = suggestTerm(now);
    el.innerHTML = `<h2>この学期は終わったよ</h2>` +
      `<p class="muted">${esc(t.name)}は${md(parseYmd(t.end))}で終了</p>` +
      (nt ? `<button data-switch="${nt.id}">「${esc(nt.name)}」に切り替える</button>`
          : '<p class="muted">上の学期の欄で「＋ 新しい学期を作る」を選んでね</p>');
    return;
  }

  let h = '';
  const s = parseYmd(t.start);
  if (s && dayDiff(s, now) > 0) {
    h += `<p class="start">授業開始まで <b>あと${dayDiff(s, now)}日</b>（${md(s)}から）</p>`;
  } else if (inTerm(now, t)) {
    const off = offInfo(now, t);
    if (off) {
      h += `<p class="start">今日は授業なし${off.note ? `（${esc(off.note)}）` : ''}</p>`;
    } else {
      if (effDay(now, t) !== dayIndex(now)) h += `<p class="start">今日は${DAYS[effDay(now, t)]}曜の授業をやる日</p>`;
      const cc = cancelledOn(now, t);
      if (cc.length) h += `<p class="start">今日休講：${cc.map(c => esc(nm(c))).join('、')}</p>`;
    }
  }


  const list = upcoming(now);
  const curList = list.filter(x => x.start <= now);
  const first = list.find(x => x.start > now);
  const nxt = first ? list.filter(x => +x.start === +first.start) : [];
  let body = '';
  if (curList.length) {
    const c = curList[0].c;
    body += `<h2>今の授業 <small>${DAYS[c.day]}${periodLabel(c)}・あと${fmtLeft(curList[0].end - now)}で終わり</small></h2>` +
      curList.map(courseLine).join('');
  }
  if (nxt.length) {
    const c = nxt[0].c;
    body += `<h2>次の授業 <small>${DAYS[c.day]}${periodLabel(c)}・${whenLabel(nxt[0].start, now)}</small></h2>` +
      nxt.map(courseLine).join('');
  }
  el.innerHTML = h + examLine(now) + camLine(now, t) + (body || '<h2>次の授業</h2><p class="muted">設定で各時限の時刻を入れると表示されるよ</p>') +
    todayFlow(now, t) + '<button type="button" class="addEv" data-addev>＋ 今日の予定を追加</button>';
}

// 授業の10分前〜終わって15分後は「📷 板書を撮る」を出す（押すとカメラ→その授業の今日のミニノートへ）
const CAM_BEFORE = 10, CAM_AFTER = 15; // 分
function camLine(now, t = term()) {
  const today = ymd(now);
  return attendOn(now, t).filter(c => {
    const o = occurrence(c, now);
    return o && !c.absences.includes(today) &&
      now >= addMin(o.start, -CAM_BEFORE) && now <= addMin(o.end, CAM_AFTER);
  }).map(c => `<button type="button" class="camNow" data-ico="camera" data-cam="${c.id}">${esc(nm(c))}の板書を撮る</button>`).join('');
}
const addMin = (d, m) => new Date(d.getTime() + m * 60000);

// 今日の流れ：授業とバイト・予定を時刻順に（全部終わったら出さない）
function todayFlow(now, t = term()) {
  const nowMin = now.getHours() * 60 + now.getMinutes();
  const rows = [];
  const today = ymd(now);
  const absBtn = c => {
    const on = c.absences.includes(today);
    return ` <button type="button" class="flowAbs${on ? ' on' : ''}" data-abs="${c.id}">${on ? '欠席済' : '欠席'}</button>`;
  };
  const odBtn = (c, at) => {
    const on = !at.has(c);
    return ` <button type="button" class="flowOd${on ? ' on' : ''}" data-odt="${c.id}">${on ? 'オンデマ' : '対面'}</button>`;
  };
  const at = new Set(attendOn(now, t));
  for (const c of coursesOn(now, t)) {
    const o = occurrence(c, now);
    const a = absInfo(c);
    rows.push({
      min: o ? o.start.getHours() * 60 + o.start.getMinutes() : 2000 + c.period,
      time: o ? hm(o.start) : `${periodLabel(c)}限`,
      label: `${periodLabel(c)}限 ${esc(nm(c))}` + odBtn(c, at) +
        (c.room ? ` <small>${esc(c.room)}</small>` : '') +
        (a.left != null && a.left <= 1 ? ` <span class="absWarn">⚠欠席${a.n}/${a.max}</span>` : '') + absBtn(c),
      past: !!o && o.end <= now, id: c.id, cls: 'f-cls'
    });
  }
  for (const c of intsOn(now, t)) {
    rows.push({
      min: -2, time: '集中',
      label: esc(nm(c)) + (c.room ? ` <small>${esc(c.room)}</small>` : '') + absBtn(c),
      past: false, id: c.id, cls: 'f-cls f-int'
    });
  }
  for (const e of eventsOn(ymd(now))) {
    const s = toMin(e.start), en = toMin(e.end);
    const end = e.end ? `〜${en != null && s != null && en <= s ? '翌' : ''}${e.end}` : '';
    rows.push({
      min: s ?? -1, time: e.start || '',
      label: esc(e.title || EV_LABEL[e.kind]) + (end ? ` <small>${esc(end)}</small>` : '') +
        (e.img ? ` <button type="button" class="evImg icoOnly" data-ico="doc" data-evimg="${esc(e.img)}" data-label="${esc(md(now) + ' ' + (e.title || 'バイト'))}" aria-label="シフト表を見る"></button>` : ''),
      past: s != null && en != null && en > s && en <= nowMin, id: '', cls: `f-${e.kind}`
    });
  }
  const left = rows.filter(r => !r.past);
  if (!left.length) return '';
  // 残りが授業1つだけなら「次の授業」と同じなので出さない
  if (left.length === 1 && rows.every(r => r.cls === 'f-cls')) return '';
  rows.sort((a, b) => a.min - b.min);
  return '<h3 class="flowH">今日の流れ</h3><ul class="flow">' + rows.map(r =>
    `<li class="${r.cls}${r.past ? ' past' : ''}"${r.id ? ` data-id="${r.id}"` : ''}>` +
    `<span class="ft">${esc(r.time)}</span><span class="fl">${r.label}</span></li>`).join('') + '</ul>';
}

/* ===== 画面：今日・明日の持ち物 ===== */
let packList = [], packKey = '';

// 今日まだ始まってない授業があれば今日、なければ次の授業日（集中講義も含む）
function packTarget(now) {
  const t = term(), s = parseYmd(t.start);
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const later = (c, date) => occurrence(c, date)?.start > now;
  const pending = attendOn(today, t).concat(intsOn(today, t)).some(c => later(c, today));
  const from = pending ? today : addDays(today, 1);
  const span = SEARCH_DAYS + Math.max(0, dayDiff(searchBase(from, t), from));
  const notes = [], seen = new Set();
  const note = (key, text) => { if (!seen.has(key)) { seen.add(key); notes.push(text); } };

  for (let k = 0; k < span; k++) {
    const date = addDays(from, k);
    const isToday = dayDiff(date, now) === 0;
    let cs = [];
    if (inTerm(date, t)) {
      const off = offInfo(date, t);
      if (off) {
        if (t.courses.some(c => c.day === effDay(date, t))) note(off.id, `休み：${offLabel(off)}`);
      } else {
        for (const c of cancelledOn(date, t)) note(`${c.id}@${ymd(date)}`, `休講：${md(date)} ${nm(c)}`);
        cs = attendOn(date, t).filter(c => !isToday || later(c, date));
      }
    }
    cs = cs.concat(intsOn(date, t).filter(c => !isToday || later(c, date)));
    if (cs.length) {
      const ed = effDay(date, t);
      return {
        date, cs, notes, isToday,
        first: !!s && dayDiff(s, now) > 0 && inTerm(date, t),
        swapped: ed !== dayIndex(date) ? ed : null
      };
    }
  }
  return null;
}

function renderPack() {
  const el = $('#packCard'), now = new Date(), t = packTarget(now);
  if (!t) {
    const msg = courses().length ? '近いうちに授業はないよ' : '授業がまだ登録されてないよ';
    el.innerHTML = `<h2>持ち物</h2><p class="muted">${msg}</p>`;
    packList = [];
    return;
  }
  packKey = ymd(t.date);
  const checks = state.packChecks[packKey] || {};

  // 同じ物は1つにまとめる
  const map = new Map();
  for (const c of t.cs) {
    const o = occurrence(c, t.date);
    const its = o ? itemsFor(c, o.start) : c.items;
    for (const i of its) {
      const k = i.text.trim();
      if (!map.has(k)) map.set(k, { text: k, always: false, from: [] });
      const e = map.get(k);
      if (!e.from.includes(nm(c))) e.from.push(nm(c));
      if (i.type === 'always') e.always = true;
    }
  }
  packList = [...map.values()];
  const done = packList.filter(e => checks[e.text]).length;

  const diff = dayDiff(t.date, now);
  let title = diff === 0 ? `今日 ${md(t.date)}` : diff === 1 ? `明日 ${md(t.date)}` : md(t.date);
  if (t.swapped != null) title += `（${DAYS[t.swapped]}曜授業）`;
  if (t.first) title += '（授業初日）';
  const names = t.cs.map(c => `${c.day === -1 ? '集中' : periodLabel(c) + '限'} ${esc(nm(c))}`).join('／');
  const noteHint = t.notes.length ? `<p class="hint" data-keep>${t.notes.map(esc).join('、')}</p>` : '';

  el.innerHTML =
    `<h2>${title}の持ち物 <small>${packList.length ? `${done}/${packList.length}` : ''}</small></h2>` +
    noteHint +
    `<p class="hint" data-keep>${names}</p>` +
    (packList.length
      ? '<ul>' + packList.map((e, idx) =>
          `<li><label><input type="checkbox" data-pack="${idx}" ${checks[e.text] ? 'checked' : ''}>` +
          `<span class="${checks[e.text] ? 'done' : ''}">${esc(e.text)}</span>` +
          (e.always ? '<span class="tag">毎回</span>' : '') +
          `</label><span class="from">${e.from.map(esc).join('・')}</span></li>`).join('') + '</ul>'
      : '<p class="muted">登録された持ち物はないよ</p>') +
    (packList.length && done === packList.length ? '<p class="ok">準備OK</p>' : '');
}

/* ===== 画面：課題 ===== */
let taskAll = false; // 課題を全部表示するか

// 見出しの右に「追加」（日課の「編集」と同じ形）。押すと＋メニューの「課題」と同じ
const taskHead = n => `<div class="hbHead"><h2>課題${n ? ` <small>${n}</small>` : ''}</h2>` +
  '<button type="button" class="hbEditBtn" data-taskadd>追加</button></div>';
function renderTasks() {
  const el = $('#taskCard');
  const all = [];
  for (const c of [...courses(), ...taskGroups()]) for (const t of c.tasks) if (!t.done) all.push({ c, t });
  all.sort((a, b) => (dueOf(a.t) || '9999').localeCompare(dueOf(b.t) || '9999'));
  if (!all.length) {
    el.innerHTML = taskHead('') + '<p class="muted">未完了の課題はないよ。右上の「追加」から入れられる</p>';
    return;
  }
  // 普段は「ホームに出す」時期に入った課題だけ
  const vis = all.filter(x => showable(x.t));
  const shown = taskAll ? all : vis;
  const rest = all.length - shown.length;
  el.innerHTML = taskHead(`${vis.length}件`) + '<ul>' + (shown.map(({ c, t }) => {
    const st = dueState(dueOf(t));
    return `<li class="${st.cls}"><label><input type="checkbox" data-task="${t.id}" data-cid="${c.id}">` +
      `<span>${esc(t.title)}</span></label>` +
      `<span class="due" data-id="${c.id}">${esc(nm(c))}・${st.label}</span></li>`;
  }).join('') || '<li class="muted">今やる課題はないよ</li>') + '</ul>' +
    (rest > 0 ? `<button class="more" data-tmore>まだ先の課題${rest}件を表示</button>` : '') +
    (taskAll && vis.length < all.length ? '<button class="more" data-tmore>閉じる</button>' : '');
}


/* ===== 画面：時間割 ===== */
let courseView = 'grid', courseOverviewFilter = 'all';
function renderCourseOverview() {
  const isList = courseView === 'list';
  $('#view-grid').classList.toggle('showCourseOverview', isList);
  $('#courseOverview').hidden = !isList;
  $('#grid').hidden = isList;
  $('#intCard').hidden = isList;
  document.querySelectorAll('#courseViewSwitch button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.courseView === courseView)));
  $('#overviewTerm').textContent = term().name;
  window.renderGrades?.();
  const all = courses().filter(c => c.name.trim());
  const warn = c => { const a = absInfo(c); return a.left != null && a.left <= 1; };
  const nWarn = all.filter(warn).length;
  $('#overviewSummary').textContent = `${all.length}授業・要注意 ${nWarn}件` +
    (state.lateRule ? `（遅刻${state.lateRule}回を欠席1回に換算して判定）` : '');
  document.querySelectorAll('[data-course-filter]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.courseFilter === courseOverviewFilter)));
  const daySort = (a, b) => (a.day < 0 ? 7 : a.day) - (b.day < 0 ? 7 : b.day) || a.period - b.period || a.name.localeCompare(b.name, 'ja');
  // 曜日でしぼりこみ：授業がある曜日（と集中講義）だけを選べるようにする
  const daySel = $('#courseOverviewDay'), days = [...new Set(all.map(c => c.day < 0 ? 7 : c.day))].sort((a, b) => a - b);
  const pick = days.includes(+daySel.value) && daySel.value !== '' ? daySel.value : '';
  daySel.innerHTML = '<option value="">すべての曜日</option>' +
    days.map(d => `<option value="${d}">${d === 7 ? '集中講義' : DAYS[d] + '曜'}</option>`).join('');
  daySel.value = pick;
  const onDay = c => pick === '' || (c.day < 0 ? 7 : c.day) === +pick;
  const list = all.filter(c => (courseOverviewFilter !== 'warn' || warn(c)) && onDay(c)).sort((a, b) =>
    ($('#courseOverviewSort').value === 'absence' ? absInfo(b).n - absInfo(a).n : 0) || daySort(a, b));
  $('#courseOverviewRows').innerHTML = list.map(c => {
    const a = absInfo(c), converted = a.n - c.absences.length;
    const status = a.max == null ? '欠席上限は未設定' : a.left < 0 ? `上限を${-a.left}回超えている` :
      a.left === 0 ? `上限${a.max}回に達している` : `上限${a.max}回まであと${a.left}回`;
    const when = c.day < 0 ? `集中講義・${rangeLabel(c)}` : `${DAYS[c.day]}曜 ${periodLabel(c)}限`;
    return `<button type="button" class="courseOverviewRow${warn(c) ? ' needsAttention' : ''}" data-overview-course="${esc(c.id)}">` +
      `<span class="courseOverviewTitle"><b>${esc(c.name)}</b><span aria-hidden="true">›</span></span>` +
      `<span class="courseOverviewWhen">${esc(when)}${c.room ? `・${esc(c.room)}` : ''}</span>` +
      `<span class="courseOverviewCounts"><span>欠席 <b>${c.absences.length}</b>回</span><span>遅刻 <b>${a.late}</b>回</span></span>` +
      (converted ? `<span class="courseOverviewWhen">遅刻換算を含む欠席：${a.n}回</span>` : '') +
      `<span class="courseOverviewStatus">${warn(c) ? '要注意・' : ''}${status}</span></button>`;
  }).join('') || `<p class="card muted">${!all.length ? 'まだ授業がないよ。時間割から授業を追加してね'
    : courseOverviewFilter === 'warn' ? (pick === '' ? '要注意の授業はないよ' : 'この曜日に要注意の授業はないよ') : 'この曜日の授業はないよ'}</p>`;
}
$('#courseViewSwitch').addEventListener('click', e => {
  const b = e.target.closest('[data-course-view]');
  if (!b) return;
  courseView = b.dataset.courseView;
  renderCourseOverview();
});
$('#courseOverview').addEventListener('click', e => {
  const filter = e.target.closest('[data-course-filter]');
  if (filter) { courseOverviewFilter = filter.dataset.courseFilter; renderCourseOverview(); return; }
  const row = e.target.closest('[data-overview-course]');
  if (!row) return;
  openCourse(row.dataset.overviewCourse);
  $('#cMore').open = true;
});
$('#courseOverviewSort').onchange = renderCourseOverview;
$('#courseOverviewDay').onchange = renderCourseOverview;

function renderGrid() {
  renderCourseOverview();
  const days = state.showSat || courses().some(c => c.day === 5) ? 6 : 5;
  const periods = Math.max(state.periods, ...courses().filter(c => c.day >= 0).map(endPeriod));
  // コマの大きさはそろえる（授業が2つ以上のコマだけ、入りきるように高くなる）
  const idle = () => '';
  const today = effDay(new Date());
  const g = $('#grid');
  g.style.gridTemplateColumns = `34px repeat(${days},1fr)`;
  g.style.gridTemplateRows = `auto repeat(${periods}, minmax(var(--cell-h), auto))`;
  let h = '<div class="head"></div>';
  for (let d = 0; d < days; d++) h += `<div class="head ${d === today ? 'today' : ''}">${DAYS[d]}</div>`;
  for (let p = 1; p <= periods; p++) {
    const t = state.times[p - 1];
    h += `<div class="pnum${idle(p)}" style="grid-row:${p + 1};grid-column:1">${p}${t?.start ? `<small>${esc(t.start)}</small>` : ''}</div>`;
    for (let d = 0; d < days; d++) {
      const slot = gridSlot(courses(), d, p);
      if (!slot) continue;
      const cs = slot.courses;
      h += `<div class="cell ${d === today ? 'today' : ''}${idle(p)}${slot.span > 1 ? ' joined' : ''}${cs.length > 1 ? '' : ' solo'}" style="grid-row:${p + 1} / span ${slot.span};grid-column:${d + 2}" data-d="${d}" data-p="${p}">` +
        cs.map(c => {
          const ni = c.items.filter(i => i.type === 'next').length;
          const nt = c.tasks.filter(t => !t.done).length;
          const a = absInfo(c);
          const warn = a.left != null && a.left <= 1;
          const marks = (ni ? `<span>🎒${ni}</span>` : '') + (nt ? `<span>📝${nt}</span>` : '') +
            (warn ? `<span class="absWarn">⚠${a.n}/${a.max}</span>` : '');
          const tg = tagOf(c);
          return `<div class="course${tg ? ' tagged' : ''}" data-id="${c.id}"${tg ? ` style="--tag:${tg.color}"` : ''}><b>${esc(nm(c))}</b>` +
            (c.room ? `<small>${esc(c.room)}</small>` : '') +
            (marks ? `<div class="marks">${marks}</div>` : '') + `</div>`;
        }).join('') + '</div>';
    }
  }
  g.innerHTML = h;
  syncGridBar();
  renderTagLegend();
}

function renderTermSelect() {
  $('#termSelect').innerHTML = state.terms.map(t =>
    `<option value="${t.id}" ${t.id === state.currentTermId ? 'selected' : ''}>${esc(t.name)}</option>`).join('') +
    '<option value="__new">＋ 新しい学期を作る</option>' +
    '<option value="__edit">学期の設定…</option>';
}

/* ===== 画面：集中講義 ===== */
function rangeLabel(c) {
  if (!c.from) return '日程未定';
  return c.to && c.to !== c.from ? `${md(parseYmd(c.from))}〜${md(parseYmd(c.to))}` : md(parseYmd(c.from));
}

function renderIntensive() {
  const list = courses().filter(c => c.day === -1)
    .sort((a, b) => (a.from || '9999').localeCompare(b.from || '9999'));
  $('#intCard').innerHTML =
    `<h2>集中講義${list.length ? ` <small>${list.length}件</small>` : ''}</h2>` +
    (list.length
      ? '<div class="intList">' + list.map(c => {
          const ni = c.items.filter(i => i.type === 'next').length;
          const nt = c.tasks.filter(t => !t.done).length;
          const tg = tagOf(c);
          return `<div class="course${tg ? ' tagged' : ''}" data-id="${c.id}"${tg ? ` style="--tag:${tg.color}"` : ''}><b>${esc(nm(c))}</b>` +
            `<span class="when">${rangeLabel(c)}</span><small>${esc(c.room)}</small><div>` +
            (ni ? `<span class="badge item">持ち物${ni}</span>` : '') +
            (nt ? `<span class="badge task">課題${nt}</span>` : '') +
            `</div></div>`;
        }).join('') + '</div>'
      : '<p class="muted">曜日・時限が決まってない授業はここに追加してね</p>') +
    '<button id="intAdd">＋ 集中講義を追加</button>';
}

function renderAll() {
  $('#importBtn').hidden = false;
  applyMode();
  renderTermSelect();
  renderNow();
  renderPack();
  renderTasks();
  renderNotes();
  renderTomorrow();
  renderGrid();
  renderIntensive();
  if (curTab === 'cal' && calMonth) { renderCal(); renderDay(); }
}

/* ===== メイン画面の操作 ===== */
$('#nowCard').addEventListener('click', e => {
  const go = e.target.closest('[data-go]')?.dataset.go;
  if (go === 'grid') return showTab('grid');
  if (go === 'import') return $('#importBtn').click();
  if (go === 'share') return openTermDlg('shareSec');
  if (go === 'nogrid') {
    state.useGrid = false; save(); renderAll();
    toast('予定管理だけのモードにしたよ。設定からいつでも戻せる', () => { state.useGrid = true; save(); renderAll(); });
    return;
  }
  const im = e.target.closest('[data-evimg]');
  if (im) return openShiftImg(im.dataset.evimg, im.dataset.label);
  const sw = e.target.dataset.switch;
  if (sw) {
    state.currentTermId = sw;
    save(); renderAll();
    return;
  }
  const ab = e.target.closest('[data-abs]');
  if (ab) {
    const c = findCourse(ab.dataset.abs);
    if (!c) return;
    const d = todayStr();
    const on = c.absences.includes(d);
    withUndo(on ? `「${nm(c)}」の欠席を取り消したよ` : `「${nm(c)}」を欠席にしたよ`, () => {
      c.absences = on ? c.absences.filter(x => x !== d) : c.absences.concat(d);
    });
    return;
  }
  const n = e.target.closest('.nc, .flow li[data-id]');
  if (n) openCourse(n.dataset.id);
});

$('#packCard').addEventListener('change', e => {
  const idx = e.target.dataset.pack;
  if (idx == null) return;
  const text = packList[idx].text;
  state.packChecks[packKey] ??= {};
  if (e.target.checked) state.packChecks[packKey][text] = true;
  else delete state.packChecks[packKey][text];
  save(); renderPack();
});

$('#taskCard').addEventListener('change', e => {
  const id = e.target.dataset.task;
  if (!id) return;
  const c = findCourse(e.target.dataset.cid);
  const t = c?.tasks.find(x => x.id === id);
  if (t) {
    t.done = true; save(); renderAll();
    toast(`「${t.title}」を完了にしたよ`, () => { t.done = false; save(); renderAll(); });
  }
});
$('#taskCard').addEventListener('click', e => {
  if (e.target.closest('[data-tmore]')) { taskAll = !taskAll; renderTasks(); return; }
  if (e.target.closest('[data-taskadd]')) return $('#fabMenu [data-fab="task"]')?.click();
  const id = e.target.closest('.due')?.dataset.id;
if (id && !isGroup(id)) openCourse(id);
});

$('#grid').addEventListener('click', e => {
  const co = e.target.closest('.course');
  if (co) return openCourse(co.dataset.id);
  const cell = e.target.closest('.cell');
  if (!cell) return;
  if (['aue', 'isct', 'tsukuba', 'nitech', 'uec', 'utokyo', 'hiroshima', 'kyoto', 'kyushu', 'yamanashi', 'nagasaki', 'niigata'].includes(state.courseCatalog.school) && window.openCourseCatalog && !window.courseCatalogPaused) return window.openCourseCatalog(+cell.dataset.d, +cell.dataset.p);
  const c = newCourse(+cell.dataset.d, +cell.dataset.p);
  courses().push(c);
  renderAll(); openCourse(c.id);
});

$('#intCard').addEventListener('click', e => {
  const co = e.target.closest('.course');
  if (co) return openCourse(co.dataset.id);
  if (e.target.id !== 'intAdd') return;
  const c = newCourse(-1, 1);
  courses().push(c);
  renderAll(); openCourse(c.id);
});

$('#termSelect').onchange = e => {
  const v = e.target.value;
  if (v === '__new' || v === '__edit') {
    e.target.value = state.currentTermId;
    e.target.blur();
    setTimeout(() => {
      if (v === '__new') return openTermDlg('newTermSec');
      openTermDlg();
      const d = $('#termList').closest('details');
      if (d) d.open = true;
    }, 50);
    return;
  }
  state.currentTermId = v;
  save(); renderAll();
};

/* ===== 授業詳細 ===== */
let currentId = null;
const cur = () => courses().find(c => c.id === currentId);

// キャンセル用：開いたときの授業と休講
let courseBackup = null;
function courseSnap(c, t = term()) {
  return JSON.stringify({ c, cancels: t.cancels.filter(x => x.courseId === c.id),
    ondemands: (t.ondemands || []).filter(x => x.courseId === c.id) });
}

$('#cDay').innerHTML = DAYS.map((d, i) => `<option value="${i}">${d}曜</option>`).join('') +
  '<option value="-1">集中講義</option>';
$('#cPeriod').innerHTML = Array.from({ length: 10 }, (_, i) => `<option value="${i + 1}">${i + 1}限</option>`).join('');
$('#cPeriodEnd').innerHTML = $('#cPeriod').innerHTML;

function renderItemSuggest() {
  const set = new Set(state.itemHistory);
  for (const t of state.terms) for (const c of t.courses) for (const i of c.items) set.add(i.text.trim());
  $('#itemSuggest').innerHTML = [...set].filter(Boolean).map(v => `<option value="${esc(v)}">`).join('');
}

// 集中講義なら時限・休講を隠して日程を出す
function syncIntUI() {
  const isInt = cur()?.day === -1;
  $('#cPeriod').hidden = isInt;
  $('#cPeriodEnd').closest('label').hidden = isInt;
  $('#cPeriod').closest('label').hidden = isInt;
  if (!isInt) {
    for (const o of $('#cPeriodEnd').options) o.disabled = +o.value < cur().period;
    $('#cPeriodEnd').value = endPeriod(cur());
  }
  $('#cIntRow').hidden = false;
  $('#cCancelSec').hidden = isInt;
}

function openCourse(id) {
  currentId = id;
  const c = cur();
  if (!c) return;
  courseBackup = courseSnap(c);
  $('#cName').value = c.name;
  $('#cShort').value = c.short;
  $('#cTeacher').value = c.teacher;
  $('#cRoom').value = c.room;
  $('#cSyllabus').value = c.syllabus;
  $('#cDay').value = c.day;
  $('#cPeriod').value = c.period;
  $('#cPeriodEnd').value = endPeriod(c);
  $('#cFrom').value = c.from;
  $('#cTo').value = c.to;
  syncIntUI();
  $('#taskDue').value = '';
  $('#absDate').value = lastClassDate(c);
  $('#absMax').value = c.maxAbsence;
  renderItemSuggest();
  renderDetail();
  renderCTags();
  $('#tagNew').hidden = true;
  renderSyllabusHint();
  window.renderCatalogDetail?.(c);
  $('#cMore').open = false; // 「詳細」は毎回閉じた状態から
  $('#courseDlg').showModal();
  if (!c.name) $('#cName').focus();
}

function renderDetail() {
  const c = cur();
  if (!c) return;
  const t = term();

  // 持ち物（タグをタップで「次回だけ」⇔「毎回」）
  $('#itemList').innerHTML = c.items.map(i =>
    `<li><span>` +
    (i.type === 'always'
      ? `<button class="tag" data-toggle="${i.id}">毎回</button>`
      : `<button class="tag next" data-toggle="${i.id}">${c.day === -1 ? '期間中' : '次回'}${i.until ? '・' + md(new Date(i.until)) : ''}</button>`) +
    `${esc(i.text)}</span><button class="x" data-del="${i.id}" aria-label="削除">×</button></li>`).join('')
    || '<li class="muted">なし</li>';

  // 「詳細」を閉じてても中身がわかるように
  const nc = t.cancels.filter(x => x.courseId === c.id).length;
  const a = absInfo(c);
  const parts = [`欠席${a.n}回`];
  if (nc) parts.push(`休講${nc}件`);
  const od = window.odCount?.(c);
  if (od) parts.push(!od.all ? 'オンデマ0回' : od.n === od.all ? 'オンデマ毎回' : `オンデマ${od.n}/${od.all}回`);

  if (c.syllabus) parts.push('シラバスあり');
  $('#cMoreSum').textContent = parts.join('・');
  $('#cMoreSum').className = a.left != null && a.left <= 1 ? 'alert' : '';

  // 課題
  const ts = c.tasks.slice().sort((a, b) =>
    (a.done - b.done) || (dueOf(a) || '9999').localeCompare(dueOf(b) || '9999'));
  $('#taskList').innerHTML = ts.map(k => {
    const st = dueState(dueOf(k));
    return `<li class="${k.done ? '' : st.cls}"><label>` +
      `<input type="checkbox" data-tdone="${k.id}" ${k.done ? 'checked' : ''}>` +
      `<span class="${k.done ? 'done' : ''}">${esc(k.title)}</span></label>` +
      `<span class="due">${k.done ? '完了' : st.label}</span>` +
      `<button class="x" data-tdel="${k.id}" aria-label="削除">×</button></li>`;
  }).join('') || '<li class="muted">なし</li>';

  // 先生の一言
  $('#memoList').innerHTML = c.memos.slice().reverse().map(m =>
    `<li><div><span class="memo-date">${esc(m.date)}</span>${esc(m.text).replace(/\n/g, '<br>')}</div>` +
    `<button class="x" data-mdel="${m.id}" aria-label="削除">×</button></li>`).join('');

  // 休講
  $('#cancelList').innerHTML = t.cancels.filter(x => x.courseId === c.id)
    .sort((a, b) => a.date.localeCompare(b.date))
    .map(x => `<li><span>${md(parseYmd(x.date))} 休講</span>` +
      `<button class="x" data-cdel="${x.id}" aria-label="削除">×</button></li>`).join('')
    || '<li class="muted">なし</li>';
  const ahead = occurrencesAhead(c, 8);
  $('#cancelDate').innerHTML = ahead.length
    ? ahead.map((d, k) => `<option value="${ymd(d)}">${md(d)}${k === 0 ? '（次回）' : ''}</option>`).join('')
    : '<option value="">この先の授業が見つからない</option>';
  setWhy($('#cancelAdd'), !ahead.length && 'この先の授業が見つからないので、休講にする日を選べないよ');
  window.renderOd?.();


  // 欠席
  let sum = `${a.n}回`;
  if (a.max != null) sum += a.left < 0 ? ` / 上限${a.max}回（超えてる）` : ` / 上限${a.max}回（あと${a.left}回）`;
  $('#absSummary').textContent = sum;
  $('#absSummary').className = a.left != null && a.left <= 1 ? 'alert' : '';
  $('#absList').innerHTML = c.absences.slice().sort().map(d =>
    `<li><span>${md(parseYmd(d))}</span><button class="x" data-adel="${d}" aria-label="削除">×</button></li>`).join('')
    || '<li class="muted">なし</li>';
}

for (const [id, key] of [['cName', 'name'], ['cShort', 'short'], ['cTeacher', 'teacher'], ['cRoom', 'room']]) {
  $('#' + id).addEventListener('input', e => {
    cur()[key] = e.target.value;
    save(); renderAll();
    if (key === 'name') renderSyllabusHint();
  });
}
for (const [id, key] of [['cDay', 'day'], ['cPeriod', 'period']]) {
  $('#' + id).addEventListener('change', e => {
    const oldEnd = endPeriod(cur());
    cur()[key] = +e.target.value;
    if (key === 'period') cur().periodEnd = Math.max(cur().period, oldEnd);
    scheduleChanged();
    renderDetail();
    syncIntUI();
  });
}
// 同じ曜日・同じ名前（または略名）の授業が、つなげた時限に別に入っているとき（1.1.3 より前は1コマずつ登録していた）
function sameCourseIn(c, end, t = term()) {
  const name = c.name.trim(), short = nm(c).trim();
  return t.courses.filter(x => x !== c && x.day === c.day && x.period >= c.period && x.period <= end &&
    ((name && x.name.trim() === name) || (short && nm(x).trim() === short)));
}
// x の記録（欠席・遅刻・課題・持ち物・メモ・ノート・休講・オンデマンド・試験・成績のつながり）を c に移して、x を消す
function mergeCourseInto(c, x, t = term()) {
  const uniq = a => [...new Set(a)].sort();
  c.absences = uniq([...c.absences, ...x.absences]);
  c.lates = uniq([...(c.lates || []), ...(x.lates || [])]);
  for (const k of ['items', 'memos', 'tasks', 'notes']) c[k] = [...(c[k] || []), ...(x[k] || [])];
  for (const k of ['teacher', 'room', 'syllabus', 'tag', 'short']) if (!c[k] && x[k]) c[k] = x[k];
  if (c.maxAbsence === '' && x.maxAbsence !== '') c.maxAbsence = x.maxAbsence;
  for (const k of ['cancels', 'ondemands']) {
    const list = t[k] || [];
    const has = new Set(list.filter(o => o.courseId === c.id).map(o => o.date));
    t[k] = list.filter(o => o.courseId !== x.id || !has.has(o.date));
    for (const o of t[k]) if (o.courseId === x.id) o.courseId = c.id;
  }
  for (const e of state.events) if (e.cid === x.id) e.cid = c.id;
  for (const r of state.gradeRecords || []) if (r.keys.includes(x.id)) r.keys = [...new Set(r.keys.map(k => k === x.id ? c.id : k))];
  t.courses = t.courses.filter(y => y !== x);
}
$('#cPeriodEnd').addEventListener('change', e => {
  const c = cur();
  const end = Math.min(10, Math.max(c.period, +e.target.value || c.period));
  const dup = sameCourseIn(c, end);
  const where = dup.map(x => `${DAYS[x.day]}${periodLabel(x)}限`).join('・');
  if (dup.length && confirm(`${where}の「${nm(dup[0])}」を、この授業にまとめる？\n欠席・課題・持ち物・メモ・ノートはこの授業に移して、あちらは消すよ（元に戻せる）`)) {
    withUndo(`「${nm(c)}」を1つにまとめたよ`, () => {
      c.periodEnd = Math.min(10, Math.max(end, ...dup.map(endPeriod)));
      for (const x of dup) mergeCourseInto(c, x);
    });
    courseBackup = courseSnap(c); // 閉じるときの「変更を捨てる」で、まとめたものが消えないように
  } else {
    c.periodEnd = end;
    scheduleChanged();
  }
  renderDetail(); syncIntUI();
});
// 集中講義の日程
{
  const fromEl = $('#cFrom'), toEl = $('#cTo');
  // 終わりの日を開いたとき、空なら始まりの日を入れておく（iPhoneは空だと今日が入るため）
  toEl.addEventListener('focus', () => {
    if (!toEl.value && fromEl.value) toEl.value = fromEl.value;
    toEl.min = fromEl.value || '';
  });
  for (const [el, key] of [[fromEl, 'from'], [toEl, 'to']]) {
    const commit = () => {
      const c = cur();
      if (!c || c[key] === el.value) return;
      const f = key === 'from' ? el.value : c.from;
      const t = key === 'to' ? el.value : c.to;
      if (f && t && t < f) {
        if (key === 'from') {
          c.from = el.value; c.to = el.value; toEl.value = el.value; // 終わりの日もついてくる
        } else {
          el.value = c.to || '';
          setTimeout(() => alert('終わりの日が始まりの日より前になってるよ'), 300);
          return;
        }
      } else c[key] = el.value;
      save(); renderAll();
    };
    // ホイールを回してる間は何もしない。閉じたときに反映
    el.addEventListener('change', () => { if (document.activeElement !== el) commit(); });
    el.addEventListener('blur', commit);
  }
}

// 持ち物
$('#itemAdd').onclick = () => {
  const v = $('#itemInput').value.trim();
  if (!v) return;
  const c = cur(), now = Date.now();
  c.items.push({ id: uid(), text: v, type: 'next', added: now, until: untilFor(c, term(), new Date(now)) });
  state.itemHistory = [v, ...state.itemHistory.filter(x => x !== v)].slice(0, HISTORY_MAX);
  $('#itemInput').value = '';
  save(); renderItemSuggest(); renderDetail(); renderAll();
};
$('#itemInput').addEventListener('keydown', e => {
  if (e.key === 'Enter' && !e.isComposing) $('#itemAdd').click();
});
$('#itemList').addEventListener('click', e => {
  const c = cur();
  const tg = e.target.dataset.toggle;
  if (tg) {
    const i = c.items.find(x => x.id === tg);
    if (i.type === 'always') {
      const now = Date.now();
      i.type = 'next'; i.added = now; i.until = untilFor(c, term(), new Date(now));
    } else {
      i.type = 'always'; i.until = null;
    }
    delete i.from;
    save(); renderDetail(); renderAll();
    return;
  }
  const id = e.target.dataset.del;
  if (!id) return;
  c.items = c.items.filter(i => i.id !== id);
  save(); renderDetail(); renderAll();
});

// 課題
$('#taskAdd').onclick = () => {
  const v = $('#taskInput').value.trim();
  if (!v) return;
  cur().tasks.push({ id: uid(), title: v, due: $('#taskDue').value, done: false });
  $('#taskInput').value = '';
  $('#taskDue').value = '';
  save(); renderDetail(); renderAll();
};
$('#taskInput').addEventListener('keydown', e => {
  if (e.key === 'Enter' && !e.isComposing) $('#taskAdd').click();
});
$('#taskList').addEventListener('change', e => {
  const id = e.target.dataset.tdone;
  if (!id) return;
  cur().tasks.find(t => t.id === id).done = e.target.checked;
  save(); renderDetail(); renderAll();
});
$('#taskList').addEventListener('click', e => {
  const id = e.target.dataset.tdel;
  if (!id) return;
  cur().tasks = cur().tasks.filter(t => t.id !== id);
  save(); renderDetail(); renderAll();
});

// 先生の一言
$('#memoAdd').onclick = () => {
  const v = $('#memoInput').value.trim();
  if (!v) return;
  cur().memos.push({ id: uid(), date: todayStr(), text: v });
  $('#memoInput').value = '';
  save(); renderDetail();
};
$('#memoList').addEventListener('click', e => {
  const id = e.target.dataset.mdel;
  if (!id) return;
  cur().memos = cur().memos.filter(m => m.id !== id);
  save(); renderDetail();
});

// この授業だけ休講
$('#cancelAdd').onclick = () => {
  const date = $('#cancelDate').value;
  if (!date) return;
  term().cancels.push({ id: uid(), courseId: cur().id, date });
  scheduleChanged(); renderDetail();
};
$('#cancelList').addEventListener('click', e => {
  const id = e.target.dataset.cdel;
  if (!id) return;
  term().cancels = term().cancels.filter(x => x.id !== id);
  scheduleChanged(); renderDetail();
});

// 欠席
$('#absAdd').onclick = () => {
  const d = $('#absDate').value;
  if (!d) return alert('欠席した日を選んでね');
  const c = cur();
  if (c.absences.includes(d)) return alert('その日はもう記録してあるよ');
  c.absences.push(d);
  save(); renderDetail(); renderGrid();
};
$('#absList').addEventListener('click', e => {
  const d = e.target.dataset.adel;
  if (!d) return;
  cur().absences = cur().absences.filter(x => x !== d);
  save(); renderDetail(); renderGrid();
});
$('#absMax').addEventListener('input', e => {
  const v = e.target.value;
  cur().maxAbsence = v === '' ? '' : Math.max(0, Math.floor(+v) || 0);
  save(); renderDetail(); renderGrid();
});

// シラバス
$('#cSyllabus').addEventListener('input', e => {
  cur().syllabus = e.target.value.trim();
  save(); renderSyllabusHint();
});
$('#cSyllabusOpen').onclick = () => {
  const c = cur();
  if (c.syllabus && !isHttp(c.syllabus)) return alert('URLは https:// から始まる形で入れてね');
  const url = syllabusURL(c);
  if (!url) return alert('設定の「シラバス検索」に、検索ページのURLを入れてね');
  // 授業ごとのURLがないときは授業名をコピー（開く前にやらないとiPhoneで止められる）
  if (!isHttp(c.syllabus) && c.name.trim()) navigator.clipboard?.writeText(c.name.trim()).catch(() => {});
  openUrl(url);
};

function removeCourse(c) {
  const t = term();
  t.courses = t.courses.filter(x => x !== c);
  t.cancels = t.cancels.filter(x => x.courseId !== c.id);
}

$('#cDelete').onclick = () => {
  if (!confirm('この授業とメモ・課題・欠席の記録を削除する？')) return;
  const c = cur();
  withUndo(`「${nm(c)}」を削除したよ`, () => removeCourse(c));
  $('#courseDlg').close();
};

// 変更があれば確認して、開く前の状態に戻す
// 変更があれば3択で聞く
async function closeCourse() {
  const c = cur();
  if (c && courseBackup && courseSnap(c) !== courseBackup) {
    const a = await ask3();
    if (a === 'back') return;
    if (a === 'discard') {
      const t = term(), b = JSON.parse(courseBackup);
      const idx = t.courses.indexOf(c);
      if (idx >= 0) t.courses[idx] = b.c;
      t.cancels = t.cancels.filter(x => x.courseId !== c.id).concat(b.cancels);
      t.ondemands = (t.ondemands || []).filter(x => x.courseId !== c.id).concat(b.ondemands || []);
      scheduleChanged();
    }
  }
  $('#courseDlg').close();
}

$('#cClose').onclick = () => $('#courseDlg').close();
$('#cX').onclick = closeCourse;
$('#cCancel').onclick = closeCourse;
$('#courseDlg').addEventListener('cancel', e => { e.preventDefault(); closeCourse(); }); // Escキー

// 何も入ってない授業（マスをタップした直後のまま）
const courseEmpty = c => !c.name.trim() && !c.short.trim() && !c.teacher.trim() && !c.room.trim() && !c.syllabus && !c.from && !c.to &&
  !c.items.length && !c.memos.length && !c.tasks.length && !c.absences.length && c.maxAbsence === '' && !(c.notes || []).length;

// 何も入ってない授業は閉じたときに消す
$('#courseDlg').addEventListener('close', () => {
  const c = cur();
  if (!c) return;
  if (courseEmpty(c)) removeCourse(c);
  save(); renderAll();
});

/* ===== カレンダー（月表示） ===== */
let calMonth = null, calSel = '';
let calMulti = false;          // 複数日選択モード
let curTab = 'today';  // 表示中のタブ
let ctEdit = null;     // 変更中の課題 { cid, id, to }
let ctLastCid = '';    // 前回選んだ授業
const calPicks = new Set();    // 選んだ日（月をまたいでも残る）
const EV_PRESET_MAX = 30;
const EV_LABEL = { job: 'バイト', other: '予定', exam: '試験' };
let evEditId = null;           // 変更中の予定

// 画面・通知・ウィジェット・目覚ましに出す予定は全部ここを通る。オフの機能（バイト・共有グループ）の予定は出さない
// 何日か続く予定（endDate がある）は、その日ぶんの写しにする：最初の日は開始の時刻だけ、最後の日は終了の時刻だけ、
// あいだの日は時刻なし（終日）。span に期間と、最初・最後の日か。id は同じなので、押したら元の予定を変更・削除できる
function evDayView(e, k) {
  return { ...e, start: k === e.date ? e.start : '', end: k === e.endDate ? e.end : '',
    span: { from: e.date, to: e.endDate, first: k === e.date, last: k === e.endDate } };
}
const evOn = (e, k) => e.date === k || (!!e.endDate && e.date < k && k <= e.endDate);
function eventsOn(k) {
  const job = featOn('job'), group = featOn('group');
  return state.events.concat(group ? window.grShared || [] : [])
    .filter(e => evOn(e, k) && (job || e.kind !== 'job') && (group || !e.gid))
    .map(e => e.endDate ? evDayView(e, k) : e)
    .sort((a, b) => (a.start || '99').localeCompare(b.start || '99'));
}
// 予定の場所：メモの「📍 〜」の行に入れる。予定の名前ごとの「いつもの場所」は state.evPlaces
const PIN = '📍';
const placeOf = memo => (String(memo || '').split('\n').find(l => l.startsWith(PIN)) || '').slice(PIN.length).trim();
const evPlaceDefault = title => (state.evPlaces || {})[String(title || '').trim()] || '';
function setEvPlace(title, place) {
  title = String(title || '').trim().slice(0, 60);
  place = String(place || '').trim().slice(0, 60);
  if (!title) return;
  if (place) state.evPlaces[title] = place; else delete state.evPlaces[title];
}
// メモの先頭に場所の行を入れる（もうあれば置きかえる）。place が空ならメモはそのまま
function memoWithPlace(memo, place) {
  place = String(place || '').trim().slice(0, 60);
  if (!place) return String(memo || '');
  const rest = String(memo || '').split('\n').filter(l => !l.startsWith(PIN));
  return [PIN + ' ' + place, ...rest].join('\n').trim();
}
// カレンダー（月・この日の予定）だけの絞り込み。今日の画面・通知などはそのまま
function calEvents(k) {
  const hide = state.calHide || [];
  return hide.length ? eventsOn(k).filter(e => !hide.includes(e.gid || 'me')) : eventsOn(k);
}
function evTime(e) {
  if (!e.start) return e.end ? `〜${e.end}` : ''; // 何日か続く予定の最後の日は、終わる時刻だけ
  const end = e.end ? `〜${toMin(e.end) <= toMin(e.start) ? '翌' : ''}${e.end}` : '〜';
  return `${e.start}${end}`;
}
function evLabel(e) {
  return esc(`${e.title || EV_LABEL[e.kind]}${e.start ? ' ' + evTime(e) : ''}`);
}
// 見せる締切。締切サバ読みがオンなら、課題ごとに1〜3日前にずらす（何日ずらしたかは見せない。本当の締切は x.due のまま）
let sabaSave = 0;
function dueOf(x) {
  if (!x?.due || !state.fun?.saba) return x?.due || '';
  if (!(x.saba >= 1 && x.saba <= 3)) {
    x.saba = 1 + Math.floor(Math.random() * 3);
    clearTimeout(sabaSave); sabaSave = setTimeout(() => save(), 0); // 次に開いても同じだけずらす
  }
  return ymd(addDays(parseYmd(x.due), -x.saba));
}
// フォームに入れた日（見せてる締切）→ 本当の締切
const dueFromShown = (x, v) => v && state.fun?.saba && x.saba ? ymd(addDays(parseYmd(v), x.saba)) : v;
function tasksDue(k) {
  const out = [];
  for (const t of state.terms) for (const c of t.courses) for (const x of c.tasks)
    if (dueOf(x) === k) out.push({ c, x });
  for (const x of state.myTasks) if (dueOf(x) === k) out.push({ c: selfCourse, x });
  for (const g of state.cats) for (const x of g.tasks) if (dueOf(x) === k) out.push({ c: g, x });
  return out;
}
// カレンダー（月・この日の予定）に出す課題：「自分の予定」を隠してるときは出さない
const calTasks = k => (state.calHide || []).includes('me') ? [] : tasksDue(k);
function intensiveOn(k) {
  if (!state.useGrid) return [];
  return courses().filter(c => c.day === -1 && c.from && k >= c.from && k <= (c.to || c.from));
}
function findCourse(id) {
  if (id === SELF_ID) return selfCourse;
  const g = state.cats.find(x => x.id === id);
  if (g) return g;
  for (const t of state.terms) {
    const c = t.courses.find(x => x.id === id);
    if (c) return c;
  }
  return null;
}

function renderCal() {
  window.renderAgenda?.();
  const y = calMonth.getFullYear(), m = calMonth.getMonth(), t = term(), today = todayStr();
  $('#calTitle').textContent = `${y}年${m + 1}月`;
  const cp = $('#calPick');
  if (cp) cp.value = `${y}-${String(m + 1).padStart(2, '0')}`;
  const first = new Date(y, m, 1);
  // 週のはじまりは設定で選べる（月曜 or 日曜）
  const sunStart = state.weekStart === 'sun';
  const start = addDays(first, -(sunStart ? first.getDay() : dayIndex(first)));
  let h = (sunStart ? WEEK : [...WEEK.slice(1), WEEK[0]]).map(d =>
    `<div class="cw ${d === '土' ? 'sat' : d === '日' ? 'sun' : ''}">${d}</div>`).join('');

  // 何日か続く予定の段：週ごとに、早く始まる（長い）ものから上の段に入れる。同じ予定は週の中で同じ段
  const dayEvs = Array.from({ length: 42 }, (_, n) => calEvents(ymd(addDays(start, n))));
  const lane = new Map(); // `${週}|${id}` → 段
  for (let w = 0; w < 6; w++) {
    const segs = new Map();
    for (let d = 0; d < 7; d++) for (const e of dayEvs[w * 7 + d]) if (e.span) {
      const s = segs.get(e.id) || { a: d, b: d, from: e.span.from };
      s.b = d; segs.set(e.id, s);
    }
    const used = Array.from({ length: 7 }, () => new Set());
    for (const [id, s] of [...segs].sort((x, y) => x[1].from.localeCompare(y[1].from) || (y[1].b - y[1].a) - (x[1].b - x[1].a))) {
      let l = 0;
      while ([...Array(s.b - s.a + 1)].some((_, i) => used[s.a + i].has(l))) l++;
      for (let d = s.a; d <= s.b; d++) used[d].add(l);
      lane.set(`${w}|${id}`, l);
    }
  }

  for (let n = 0; n < 42; n++) {
    const date = addDays(start, n), k = ymd(date);
    if (n === 35 && date.getMonth() !== m) break; // 5週で収まる月
    const off = state.useGrid && inTerm(date, t) ? offInfo(date, t) : null;
    const pending = calTasks(k).filter(({ x }) => !x.done);
    const labels = [];
    // 何日か続く予定の帯をいちばん上に（段がそろうように、空いてる段はすき間を入れる）。名前は最初の日と週のはじめだけ
    const spans = dayEvs[n].filter(e => e.span), w = Math.floor(n / 7), dow = n % 7;
    const at = new Map(spans.map(e => [lane.get(`${w}|${e.id}`), e]));
    const top = spans.length ? Math.max(...at.keys()) : -1;
    for (let l = 0; l <= top; l++) {
      const e = at.get(l);
      if (!e) { labels.push('<span class="ev spGap" aria-hidden="true">&nbsp;</span>'); continue; }
      const head = e.span.first || dow === 0, tail = e.span.last || dow === 6;
      labels.push(`<span class="ev ${e.kind} sp${head ? '' : ' spL'}${tail ? '' : ' spR'}${e.gid ? ' shared' : ''}${grIsNew(e) ? ' isNew' : ''}" data-evid="${e.id}"` +
        `${head ? '' : ` aria-label="${esc(e.title || EV_LABEL[e.kind])}（続き）"`}>${head ? esc(e.title || EV_LABEL[e.kind]) : '&nbsp;'}</span>`);
    }
    // 課題をいちばん先に並べて、「+1」に隠れないようにする
    for (const { c, x } of pending) labels.push(`<span class="ev task" data-taskid="${esc(x.id)}" data-cid="${esc(c.id)}">${esc(x.title)}</span>`);
    if (off) labels.push(`<span class="ev off">${esc(off.note || '休み')}</span>`);
    for (const c of intensiveOn(k)) labels.push(`<span class="ev int">${esc(nm(c) || '集中講義')}</span>`);
    for (const e of dayEvs[n]) if (!e.span) labels.push(`<span class="ev ${e.kind}${e.gid ? ' shared' : ''}${grIsNew(e) ? ' isNew' : ''}" data-evid="${e.id}">${esc(e.title || EV_LABEL[e.kind])}</span>`);

    const cls = ['cd', pending.length && 'due',
      date.getMonth() !== m && 'out', off && 'offday',
      (calMulti ? calPicks.has(k) && 'pick' : k === calSel && 'sel'), k === today && 'today',
      date.getDay() === 6 && 'sat', date.getDay() === 0 && 'sun'].filter(Boolean).join(' ');
    h += `<div class="${cls}" data-date="${k}"><span class="dn">${date.getDate()}` +
      (pending.length ? `<i class="dueMark">${pending.length}</i>` : '') +
      ((featOn('diary') && state.diary[k]) || (featOn('memo') && state.notes.some(x => !x.pin && x.date === k)) ? '<i class="noteMark">✎</i>' : '') +
      (featOn('diary') && moodOf(k) ? `<i class="moodMark" title="${moodOf(k).label}">${moodFace(moodOf(k))}</i>` : '') + '</span>' +
      labels.slice(0, 3).join('') +
      (labels.length > 3 ? `<span class="more">+${labels.length - 3}</span>` : '') + '</div>';
  }
  $('#calGrid').innerHTML = h;
}

function renderDay() {
  window.renderAgenda?.();
  const date = parseYmd(calSel), k = calSel, t = term(), rows = [];
  $('#dayTitle').textContent = `${md(date)}の予定`;
  const off = inTerm(date, t) ? offInfo(date, t) : null;
  if (off) rows.push(`<li><span>休み：${esc(offLabel(off))}</span></li>`);
  else {
    // 授業は押せるボタン（その日の回を休講・オンデマンドにする。休講にした授業も出して、そこから戻せる）
    const cs = state.useGrid ? [...coursesOn(date, t), ...cancelledOn(date, t)].sort((a, b) => a.period - b.period) : [];
    const at = new Set(attendOn(date, t));
    if (cs.length) rows.push(`<li class="clsDayRow"><span class="tag">授業</span><span class="clsChips">${cs.map(c => {
      const st = isCancelled(c, date, t) ? 'cancel' : at.has(c) ? '' : 'od';
      return `<button type="button" class="clsChip${st ? ' ' + st : ''}" data-clsday="${c.id}">${periodLabel(c)}限 ${esc(nm(c))}` +
        `${st ? `<small>${st === 'cancel' ? '休講' : 'オンデマ'}</small>` : ''}</button>`;
    }).join('')}</span></li>`);
  }
  for (const c of intensiveOn(k)) rows.push(`<li><span><span class="tag">集中</span>${esc(nm(c))}</span></li>`);
  for (const { c, x } of calTasks(k)) rows.push(
    `<li class="ctRow ${ctEdit && ctEdit.id === x.id ? 'editing' : ''}">` +
    `<input type="checkbox" data-caltask="${x.id}" data-cid="${c.id}" ${x.done ? 'checked' : ''} aria-label="完了">` +
    `<button type="button" class="evText" data-taskedit="${x.id}" data-cid="${c.id}">` +
    `<span class="${x.done ? 'done' : ''}">${esc(x.title)}</span> <span class="from">${esc(nm(c))}・締切</span>${x.memo ? '<span class="evMemoMk" aria-label="メモあり">📝</span>' : ''}</button></li>`);
  for (const e of calEvents(k)) rows.push(
    `<li class="${e.id === evEditId ? 'editing' : ''}">` +
    `<button type="button" class="evText" data-evedit="${e.id}"><span class="tag">${EV_LABEL[e.kind]}</span>${esc(evTime(e))} ${esc(e.title)}${e.span ? ` <span class="from evSpan">${md(parseYmd(e.span.from))}〜${md(parseYmd(e.span.to))}</span>` : ''}${e.gid ? grLabel(e) : ''}${placeOf(e.memo) ? ` <span class="from evPlace">${PIN}${esc(placeOf(e.memo))}</span>` : ''}${e.memo ? '<span class="evMemoMk" aria-label="メモあり">📝</span>' : ''}</button>` +
    (e.img ? `<button type="button" class="evImg icoOnly" data-ico="doc" data-evimg="${esc(e.img)}" data-label="${esc(md(date) + ' ' + (e.title || 'バイト'))}" aria-label="シフト表を見る"></button>` : '') +
    `<button class="x" data-evdel="${e.id}" aria-label="削除">×</button></li>`);
  if (featOn('memo')) for (const n of state.notes) if (!n.pin && n.date === k) rows.push(
    `<li><span><span class="tag next">メモ</span><button type="button" class="noteText" data-nedit="${n.id}">${esc(n.text)}</button></span>` +
    `<button class="x" data-ndel="${n.id}" aria-label="削除">×</button></li>`);
  if (featOn('diary') && (state.mood[k] || k <= todayStr())) rows.push(
    `<li class="moodLi"><span class="tag">気分</span><span class="moodRow">${moodChips(k)}</span></li>`);
  if (featOn('diary') && (state.diary[k] || k <= todayStr())) rows.push(
    `<li><button type="button" class="evText" data-diary="${k}"><span class="tag">日記</span>` +
    (state.diary[k] ? esc(state.diary[k]) : '<span class="muted">一言日記を書く</span>') + '</button></li>');
  $('#dayList').innerHTML = rows.join('') || '<li class="muted">なし</li>';
  renderTaskForm();
}

const EV_ADD_TEXT = $('#evAdd').textContent;

// 予定の候補（タップすると名前・種類・時刻が入る）
function renderEvSuggest() {
  $('#evChips').innerHTML = state.evPresets.slice(0, 10).map((p, i) =>
    `<button type="button" class="chip" data-preset="${i}">${esc(p.title)}` +
    (p.start ? ` <small>${esc(evTime(p))}</small>` : '') + '</button>').join('');
}

function renderPicks(msg = '') {
  const ds = [...calPicks].sort();
  $('#calMulti').checked = calMulti;
  setWhy($('#evWeekly'), calMulti && '日をいくつか選んでいるときは使えないよ（1日だけなら使える）');   // 複数選択中は「4週分」は使わない
  if (calMulti) $('#evWeekly').checked = false;
  $('#evHead').textContent = calMulti ? '選んだ日に予定を追加' : 'この日に予定を追加';
  $('#evAdd').textContent = calMulti ? `${ds.length}日に追加` : EV_ADD_TEXT;
  let info = '';
  if (calMulti) info = ds.length
    ? `${ds.length}日選択中：${ds.map(k => md(parseYmd(k))).join('・')}`
    : 'カレンダーの日付をタップして選んでね';
  $('#calPickInfo').textContent = msg || info;
  syncEvForm();
}

// カレンダーのタブを開いたとき（今日に戻す）
function openCal() {
  const now = new Date();
  calMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  calSel = todayStr();
  for (const id of ['evTitle', 'evStart', 'evEnd', 'ctTitle']) $('#' + id).value = '';
  $('#evWeekly').checked = false;
  calMulti = false; calPicks.clear();
  evEditId = null; ctEdit = null;
  renderEvSuggest();
  renderCal(); renderDay(); renderPicks();
}

const moveMonth = k => {
  calMonth = new Date(calMonth.getFullYear(), calMonth.getMonth() + k, 1);
  renderCal();
};
$('#calPrev').onclick = () => moveMonth(-1);
$('#calNext').onclick = () => moveMonth(1);

$('#calGrid').addEventListener('click', e => {
  const d = e.target.closest('.cd');
  if (!d) return;
  if (calMulti) {
    const k = d.dataset.date;
    if (calPicks.has(k)) calPicks.delete(k); else calPicks.add(k);
    renderCal(); renderPicks();
    return;
  }
  calSel = d.dataset.date;
    if (evEditId) endEvEdit();
  if (ctEdit) endTaskEdit();
  const sd = parseYmd(calSel);
  if (sd.getMonth() !== calMonth.getMonth()) calMonth = new Date(sd.getFullYear(), sd.getMonth(), 1);
  renderCal(); renderDay();
});

$('#calMulti').onchange = e => {
  calMulti = e.target.checked;
  if (!calMulti) calPicks.clear();
  renderCal(); renderPicks();
};

$('#dayList').addEventListener('change', e => {
  const id = e.target.dataset.caltask;
  if (!id) return;
  const x = findCourse(e.target.dataset.cid)?.tasks.find(k => k.id === id);
  if (!x) return;
  x.done = e.target.checked;
  save(); renderCal(); renderDay();
});
$('#dayList').addEventListener('click', e => {
  const im = e.target.closest('[data-evimg]');
  if (im) return openShiftImg(im.dataset.evimg, im.dataset.label);
  const te = e.target.closest('[data-taskedit]');
  if (te) return startTaskEdit(te.dataset.cid, te.dataset.taskedit);
  const ed = e.target.closest('[data-evedit]');
  if (ed) { if (ctEdit) endTaskEdit(); return startEvEdit(ed.dataset.evedit); }
  const id = e.target.dataset.evdel;
  if (!id || !confirm('この予定を消す？')) return;
  state.events = state.events.filter(x => x.id !== id);
  if (id === evEditId) endEvEdit();
  save(); renderCal(); renderDay();
});

// 候補と同じ名前を入れたら、時刻が空のときだけ前回の時刻と種類を入れる
$('#evTitle').addEventListener('input', e => {
  const p = state.evPresets.find(x => x.title === e.target.value.trim());
  if (!p || $('#evStart').value || $('#evEnd').value) return;
  $('#evKind').value = p.kind;
  $('#evStart').value = p.start;
  $('#evEnd').value = p.end;
});

function rememberPreset(p) {
  if (!p.title) return;
  state.evPresets = [p, ...state.evPresets.filter(x => x.title !== p.title)].slice(0, EV_PRESET_MAX);
}

$('#evAdd').onclick = () => {
  const kind = $('#evKind').value;
  const title = $('#evTitle').value.trim();
  const start = $('#evStart').value, end = $('#evEnd').value;
  const memo = $('#evMemo').value.trim().slice(0, 2000);
  const span = evSpanDays();
  if (span < 0) return alert('終わる日は、始まる日と同じか後にしてね');
  let dates;
  if (calMulti) {
    dates = [...calPicks].sort();
    if (!dates.length) return alert('カレンダーで日付を選んでね');
  } else {
    const n = $('#evWeekly').checked ? 4 : 1;
    dates = Array.from({ length: n }, (_, k) => ymd(addDays(parseYmd(evStartDay()), 7 * k)));
  }

  // 同じ日・同じ種類・同じ名前・同じ時刻の予定は二重に入れない
  let added = 0, skipped = 0;
  for (const date of dates) {
    const dup = state.events.some(e => e.date === date && e.kind === kind &&
      e.title === title && e.start === start && e.end === end);
    if (dup) { skipped++; continue; }
    state.events.push({ id: uid(), date, kind, title, start, end, ...(span > 0 && { endDate: ymd(addDays(parseYmd(date), span)) }),
      ...(memo && { memo }), ...examCidOf(kind) });
    added++;
  }
  rememberPreset({ title, kind, start, end });

  const msg = skipped
    ? `${added}日に追加したよ（${skipped}日はもう入ってたので飛ばした）`
    : dates.length > 1 ? `${added}日に追加したよ` : '';
  $('#evTitle').value = '';
  $('#evMemo').value = '';
  $('#evWeekly').checked = false;
  calMulti = false; calPicks.clear();
  save(); renderEvSuggest(); renderCal(); renderDay(); renderPicks(msg);
};

/* ===== 予定の候補・変更 ===== */
$('#evChips').addEventListener('click', e => {
  const b = e.target.closest('[data-preset]');
  const p = b && state.evPresets[+b.dataset.preset];
  if (!p) return;
  $('#evKind').value = p.kind;
  $('#evTitle').value = p.title;
  $('#evStart').value = p.start;
  $('#evEnd').value = p.end;
});

// 種類・名前・時刻が全部同じなら「同じ予定」
const sameEv = (a, b) =>
  a.kind === b.kind && a.title === b.title && a.start === b.start && a.end === b.end;

function evTargets(scope) {
  const base = state.events.find(x => x.id === evEditId);
  if (!base) return [];
  if (scope === 'one') return [base];
  // 種類と名前だけ同じ（時間は見ない）：時間が日によって違うバイトなど
  if (scope === 'name') return state.events.filter(e => e.kind === base.kind && e.title === base.title);
  return state.events.filter(e => sameEv(e, base) && (
    scope === 'all' ||
    (scope === 'after' && e.date >= base.date) ||
    (scope === 'picks' && (calPicks.has(e.date) || e.id === base.id))));
}

// 「変更する範囲」：選んだ値は隠したプルダウン（#evScope）に入れて、保存・削除はそれを見る
function renderEvScope() {
  const sel = $('#evScope'), v = sel.value;
  const base = state.events.find(x => x.id === evEditId);
  const opts = [['one', 'この予定だけ'], ['after', `${base ? md(parseYmd(base.date)) : 'この日'}以降の同じ予定`], ['all', '同じ予定すべて']];
  if (calMulti && calPicks.size) opts.push(['picks', '選んだ日の同じ予定']);
  // 時間が違う同じ名前の予定があるときだけ「種類・名前が同じ予定すべて」を出す
  const byName = evTargets('name').length;
  if (base?.title && byName > evTargets('all').length) opts.push(['name', '種類・名前が同じ予定すべて']);
  sel.innerHTML = opts.map(([k, l]) => `<option value="${k}">${l}</option>`).join('');
  // 同じ予定が1件だけ（共有した予定も）なら、選ぶものがないので出さない
  const many = Math.max(evTargets('all').length, base?.title ? byName : 0) > 1;
  sel.value = many && opts.some(o => o[0] === v) ? v : 'one';
  $('#evScopeBox').hidden = !many;
  $('#evScopeList').innerHTML = many ? opts.map(([k, l]) =>
    `<label class="inline"><input type="radio" name="evScopeR" value="${k}"${k === sel.value ? ' checked' : ''}>` +
    `${l}${k === 'one' ? '' : `（${evTargets(k).length}件）`}</label>`).join('') : '';
  $('#evScopeHint').textContent = opts.some(o => o[0] === 'name')
    ? '同じ予定＝種類・名前・時間が同じもの。「種類・名前が同じ」は時間が違っても入って、変えた所だけ全部に入る（時間を変えなければ時間はそれぞれのまま）'
    : '同じ予定＝種類・名前・時間が同じもの（毎週のバイトなど）';
}
$('#evScopeList').addEventListener('change', e => {
  if (e.target.name === 'evScopeR') $('#evScope').value = e.target.value;
});

function syncEvForm() {
  const ed = !!evEditId;
  const k = evEditId || '';
  if (k !== syncEvForm.was) $('#evMemo').value = k ? (state.events.find(x => x.id === k)?.memo || '') : '';
  syncEvForm.was = k;
  $('#evAdd').hidden = ed;
  $('#evWeeklyBox').hidden = ed;
  $('#evEditBox').hidden = !ed;
  if (ed) {
    $('#evHead').textContent = '予定を編集中';
    renderEvScope();
  }
}

function startEvEdit(id) {
  const e = findAnyEv(id);
  if (!e) return;
  evEditId = id;
  $('#evKind').value = e.kind;
  $('#evTitle').value = e.title;
  $('#evStart').value = e.start;
  $('#evEnd').value = e.end;
  $('#evDate').value = e.date;
  $('#evScope').value = 'one';
  if ($('#evShare')) { $('#evShare').value = e.gid || ''; $('#evLock').checked = !!e.lock; syncLockUI(); }
  renderDay(); renderPicks();
  $('#evHead').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function endEvEdit() {
  evEditId = null;
  for (const id of ['evTitle', 'evStart', 'evEnd']) $('#' + id).value = '';
  if ($('#evShare') && $('#evLock')) { $('#evShare').value = ''; $('#evLock').checked = false; syncLockUI(); }
  renderDay(); renderPicks();
}

// 「変更を保存」「削除」は共有グループのところ（saveEvEdit / delEvEdit）
$('#evCancel').onclick = endEvEdit;

/* ===== カレンダーから課題 ===== */
const slotLabel = c => (Number.isInteger(c.day) && c.day >= 0 && c.period) ? `（${DAYS[c.day]}${periodLabel(c)}）` : '';

function renderTaskForm() {
  const box = $('#taskBox');
  const cs = courses();
  const ed = ctEdit && findCourse(ctEdit.cid);
  box.hidden = calMulti;
  if (box.hidden) return;
  const base = [...(state.useGrid ? cs : []), ...taskGroups()];
  const list = ed && !base.includes(ed) ? [ed, ...base] : base;
  const sel = ed ? (ctEdit.to || ed.id)
    : (list.some(c => c.id === ctLastCid) ? ctLastCid : list[0].id);
  $('#ctCourse').innerHTML = list.map(c =>
    `<option value="${c.id}" ${c.id === sel ? 'selected' : ''}>${esc(nm(c) || '名前なし')}${slotLabel(c)}</option>`).join('') + '<option value="__newcat">＋ 新しい名目を作る</option>';
  $('#ctHead').textContent = ed ? '課題を編集中' : `${md(parseYmd(calSel))}締切の課題を追加`;
  $('#ctAdd').hidden = !!ed;
  for (const id of ['ctDueBox', 'ctDel', 'ctCancel', 'ctSave']) $('#' + id).hidden = !ed;syncCatTools(); 
}

function startTaskEdit(cid, id) {
  const x = findCourse(cid)?.tasks.find(k => k.id === id);
  if (!x) return;
  if (evEditId) endEvEdit();
  ctEdit = { cid, id, to: '' };
  $('#ctTitle').value = x.title;
  $('#ctMemo').value = x.memo || '';
  $('#ctDue').value = dueOf(x) || calSel;setLeadUI('ct', x.lead);
  renderDay();
  $('#ctHead').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function endTaskEdit() {
  ctEdit = null;
  $('#ctTitle').value = '';
  $('#ctMemo').value = '';
  renderDay();
}

$('#ctCourse').onchange = e => {
  let v = e.target.value;
  if (v === '__newcat') {
    const g = newCat();
    v = g ? g.id : (ctEdit ? (ctEdit.to || ctEdit.cid) : ctLastCid);
    if (ctEdit) ctEdit.to = v; else ctLastCid = v;
    renderTaskForm();
    return;
  }
  if (ctEdit) ctEdit.to = v;
  else ctLastCid = v;
  syncCatTools();
};

$('#ctAdd').onclick = () => {
  const title = $('#ctTitle').value.trim();
  if (!title) return alert('課題の内容を入れてね');
  const c = findCourse($('#ctCourse').value);
  if (!c) return;
  const memo = $('#ctMemo').value.trim().slice(0, 2000);
  c.tasks.push({ id: uid(), title, due: calSel, done: false, ...(memo ? { memo } : {}) });
  ctLastCid = c.id;
  $('#ctTitle').value = ''; $('#ctMemo').value = '';
  save(); renderAll(); renderCal(); renderDay();
  // 自己申告補正の「あなたの1時間は…」が出るときは、そっちを優先（トーストは1つしか出ない）
  if (state.fun?.saba && !(state.fun.est && window.parseEst?.(title))) toast('🐟 サバ読み中：本当の締切より何日か前に出るよ');
};

$('#ctSave').onclick = () => {
  if (!ctEdit) return;
  const from = findCourse(ctEdit.cid);
  const x = from?.tasks.find(k => k.id === ctEdit.id);
  if (!x) return endTaskEdit();
  const title = $('#ctTitle').value.trim();
  if (!title) return alert('課題の内容を入れてね');
  x.title = title;
  const memo = $('#ctMemo').value.trim().slice(0, 2000);
  if (memo) x.memo = memo; else delete x.memo;
  x.due = dueFromShown(x, $('#ctDue').value);x.lead = getLeadUI('ct');
  const to = findCourse($('#ctCourse').value);
  if (to && to !== from) {
    from.tasks = from.tasks.filter(k => k !== x);
    to.tasks.push(x);
  }
  const moved = dueOf(x) !== calSel;
  save(); renderAll(); renderCal();
  endTaskEdit();
  if (moved) toast(x.due ? `締切を${md(parseYmd(dueOf(x)))}に移したよ` : '締切なしにしたよ');
};

$('#ctDel').onclick = () => {
  const c = ctEdit && findCourse(ctEdit.cid);
  if (!c || !confirm('この課題を消す？')) return;
  c.tasks = c.tasks.filter(k => k.id !== ctEdit.id);
  save(); renderAll(); renderCal();
  endTaskEdit();
};

$('#ctCancel').onclick = endTaskEdit;

/* ===== 画面の切り替え（下のタブ） ===== */
function showTab(name) {
  curTab = name;
  document.querySelectorAll('.view').forEach(v => { v.hidden = v.id !== `view-${name}`; });
  document.querySelectorAll('#tabbar [data-tab]').forEach(b => {
    const on = b.dataset.tab === name;
    b.classList.toggle('on', on);
    if (on) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
  });
  if (name === 'cal') openCal(); else renderAll();
  window.scrollTo(0, 0);
}
$('#tabbar').addEventListener('click', e => {
  const b = e.target.closest('[data-tab]');
  if (!b) return;
  // 下のタブを押したら、その画面のいちばん基本の表示に戻す（カレンダー＝月、時間割＝時間割の表）。
  // 予定一覧・時間軸・授業一覧はそれぞれの画面の上の切り替えから。ほかの入口（お知らせ・機能をさがす…）から開いたときはそのまま
  if (b.dataset.tab === 'cal') window.agendaReset?.();
  if (b.dataset.tab === 'grid' && courseView !== 'grid') courseView = 'grid';
  showTab(b.dataset.tab);
  if (b.dataset.tab === 'grid') renderCourseOverview();
});
$('#shareBtn').onclick = () => openTermDlg('shareSec');

/* ===== ダイアログ中は後ろの画面を止める ===== */
let lockY = 0;
function syncScrollLock() {
  const open = !!document.querySelector('dialog[open]');
  const b = document.body;
  if (open && !b.classList.contains('lock')) {
    lockY = window.scrollY;
    b.style.top = `-${lockY}px`;
    b.classList.add('lock');
  } else if (!open && b.classList.contains('lock')) {
    b.classList.remove('lock');
    b.style.top = '';
    window.scrollTo(0, lockY);
  }
}
const dlgWatch = new MutationObserver(syncScrollLock);
document.querySelectorAll('dialog').forEach(d =>
  dlgWatch.observe(d, { attributes: true, attributeFilter: ['open'] }));

/* ===== 画像読み込み ===== */
const PROMPT = `これは大学の時間割表の画像です。各授業を読み取り、JSON配列だけを出力してください。説明文やコードブロック記号は書かないでください。
形式: [{"day":"月","period":1,"periodEnd":2,"name":"授業名","teacher":"教員名","room":"教室"}]
ルール:
- dayは「月火水木金土」のいずれか1文字。periodは時限の数字。
- 1つの授業の枠が縦に何コマもつながっているとき（例：1〜2限、5〜8限）は、1つの要素にして、periodに始まりの時限、periodEndに終わりの時限を入れる。枠の左にある時限の数字の位置で、どこからどこまでかを決める。1コマだけならperiodEndはperiodと同じ。
- 授業名の先頭の区分記号(S, F, E, M2など)と、末尾のクラス番号((01)など)は除く。改行で途切れた授業名はつなげる。
- 教員名の先頭の「非)」と末尾の「他」は除く。
- 手書きで書き込まれた教室番号などがあれば、印字より手書きを優先する。
- 1つのコマに複数の授業があれば、それぞれ別の要素にする。
- 空のコマは出力しない。`;

const loadImg = src => new Promise((res, rej) => {
  const img = new Image();
  img.onload = () => res(img);
  img.onerror = rej;
  img.src = src;
});

async function fileToJpegBase64(file, max = 1568) {
  const url = URL.createObjectURL(file);
  try {
    const img = await loadImg(url);
    const s = Math.min(1, max / Math.max(img.width, img.height));
    const cv = document.createElement('canvas');
    cv.width = Math.round(img.width * s);
    cv.height = Math.round(img.height * s);
    const ctx = cv.getContext('2d');
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, cv.width, cv.height);
    ctx.drawImage(img, 0, 0, cv.width, cv.height);
    return cv.toDataURL('image/jpeg', 0.9).split(',')[1];
  } finally {
    URL.revokeObjectURL(url);
  }
}

// 混雑・サーバー側の一時的なエラーか
const isBusy = (status, msg) =>
  [500, 502, 503, 504, 529].includes(status) || /high demand|overloaded|unavailable/i.test(msg);

/* ===== 閉じるときの3択 ===== */
const ask3Dlg = document.createElement('dialog');
ask3Dlg.id = 'ask3Dlg';
ask3Dlg.innerHTML = '<div class="dlg">' +
  '<p id="ask3Msg"></p>' +
  '<button type="button" class="primary" data-a3="save">保存して閉じる</button>' +
  '<button type="button" class="danger" data-a3="discard">保存せずに閉じる</button>' +
  '<button type="button" data-a3="back">戻る</button></div>';
document.body.append(ask3Dlg);
let ask3Done = null;
function ask3(msg = '変更を保存する？') {
  $('#ask3Msg').textContent = msg;
  ask3Dlg.returnValue = '';
  ask3Dlg.showModal();
  return new Promise(ok => { ask3Done = ok; });
}
ask3Dlg.addEventListener('click', e => {
  const b = e.target.closest('[data-a3]');
  if (b) ask3Dlg.close(b.dataset.a3);
});
// Escで閉じたときは「戻る」扱い
ask3Dlg.addEventListener('close', () => {
  const r = ask3Dlg.returnValue || 'back';
  ask3Done?.(r);
  ask3Done = null;
});

// 1行だけ入れてもらう（prompt の代わり）。「やめる」・Escなら null
const askTextDlg = document.createElement('dialog');
askTextDlg.id = 'askTextDlg';
askTextDlg.innerHTML = '<form class="dlg" method="dialog">' +
  '<h2 id="askTextH"></h2>' +
  '<input id="askTextIn" autocomplete="off" aria-labelledby="askTextH">' +
  '<div class="ctBtns"><button type="button" data-at="cancel">やめる</button>' +
  '<button class="primary" value="ok">保存</button></div></form>';
document.body.append(askTextDlg);
askTextDlg.addEventListener('click', e => {
  if (e.target.closest('[data-at="cancel"]')) askTextDlg.close();
});
function askLine(title, value = '', { max = 200, placeholder = '' } = {}) {
  const i = $('#askTextIn');
  $('#askTextH').textContent = title;
  i.value = value; i.maxLength = max; i.placeholder = placeholder;
  askTextDlg.returnValue = '';
  askTextDlg.showModal();
  i.focus();
  return new Promise(ok => askTextDlg.addEventListener('close',
    () => ok(askTextDlg.returnValue === 'ok' ? i.value : null), { once: true }));
}

/* ===== AIの読み取りを中止する ===== */
let aiCtl = null;
const isAbort = err => err?.name === 'AbortError';
const abortErr = () => new DOMException('中止', 'AbortError');
function aiCheck() {
  if (aiCtl?.signal.aborted) throw abortErr();
}
// 中止ボタンで止まる sleep
function aiSleep(ms) {
  return new Promise((ok, ng) => {
    const sig = aiCtl?.signal;
    if (sig?.aborted) return ng(abortErr());
    const stop = () => { clearTimeout(t); ng(abortErr()); };
    const t = setTimeout(() => { sig?.removeEventListener('abort', stop); ok(); }, ms);
    sig?.addEventListener('abort', stop, { once: true });
  });
}
// 「読み取る」ボタンの横に「中止」を出す
function aiBegin(runSel) {
  aiCtl = new AbortController();
  const run = $(runSel);
  let stop = run.nextElementSibling;
  if (!stop || !stop.classList.contains('aiStop')) {
    stop = document.createElement('button');
    stop.type = 'button';
    stop.className = 'aiStop';
    stop.onclick = () => {
      if (!aiCtl) return;
      stop.disabled = true;
      stop.textContent = '中止中…';
      aiCtl.abort();
    };
    run.after(stop);
  }
  stop.textContent = '中止';
  stop.disabled = false;
  stop.hidden = false;
}
function aiEnd(runSel) {
  const stop = $(runSel).nextElementSibling;
  if (stop?.classList.contains('aiStop')) stop.hidden = true;
  aiCtl = null;
}

// 1回だけリクエストを送る
async function requestOnce(p, key, model, b64, prompt = PROMPT) {
  if (p === 'gaku') return { ok: true, text: await gakuAsk(prompt, b64) };
  let r;
  if (p === 'claude') {
    // Sonnet 5.5 / Opus 5.5 は、安全チェックで断られたときにサーバー側で別のモデルへ切り替えてもらう
    const fb = model === 'claude-sonnet-5-5' || model === 'claude-opus-5-5';
    r = await fetch(PROVIDERS.claude.url, {
      method: 'POST',
      signal: aiCtl?.signal,
      headers: {
        'content-type': 'application/json',
        'x-api-key': key,
        'anthropic-version': '2023-06-01',
        'anthropic-dangerous-direct-browser-access': 'true',
        ...(fb && { 'anthropic-beta': 'server-side-fallback-2026-07-01' })
      },
      body: JSON.stringify({
        // 新しいモデルは考える分もここに入るので、余裕を持たせる（足りないと結果のJSONが途中で切れる）
        model, max_tokens: 16000,
        ...(fb && { fallbacks: 'default' }),
        messages: [{ role: 'user', content: [
          ...(b64 ? [{ type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data: b64 } }] : []), // b64 なし＝文字だけ（ひとことで追加の「AIで読み直す」）
          { type: 'text', text: prompt },
        ] }]
      })
    });
  } else {
    // Gemini / OpenRouter（OpenAI互換）
    r = await fetch(PROVIDERS[p].url, {
      method: 'POST',
      signal: aiCtl?.signal,
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${key}` },
      body: JSON.stringify({
        model,
        messages: [{ role: 'user', content: [
          { type: 'text', text: prompt },
          ...(b64 ? [{ type: 'image_url', image_url: { url: `data:image/jpeg;base64,${b64}` } }] : [])
        ] }]
      })
    });
  }
  const d = await r.json().catch(() => ({}));
  if (!r.ok) {
    const err = (Array.isArray(d) ? d[0] : d)?.error;
    return { ok: false, status: r.status, msg: err?.message || String(r.status) };
  }
  if (p === 'claude') {
    // 安全チェックで断られたときも 200 で返ってくる
    if (d.stop_reason === 'refusal') return { ok: false, status: r.status, msg: 'この画像はAIに読み取りを断られた。別の写真で試すか、設定で別のAIに切り替えてみて' };
    if (d.stop_reason === 'max_tokens') return { ok: false, status: r.status, msg: '読み取る量が多すぎて途中で切れた。範囲をしぼるか、ページを分けて試してみて' };
    return { ok: true, text: (d.content || []).map(b => b.text || '').join('') };
  }
  const c = d.choices?.[0]?.message?.content;
  return { ok: true, text: Array.isArray(c) ? c.map(x => x.text || '').join('') : (c || '') };
}

// 混雑時は自動でやり直し、予備のモデルがあれば切り替える
async function callVision(b64, prompt = PROMPT, st = $('#ocrStatus')) {
  if (b64) { aiReviewRemember(st, b64); prompt = aiReviewPrompt(prompt); }
  const p = state.provider, key = state.keys[p], main = p === 'gaku' ? 'がくログのAI' : modelOf(p);
  if (!aiOk(p)) throw new Error('設定でAPIキーを入れてね');
  if (!main) throw new Error('設定でモデルIDを入れてね');

  const models = [main];
  if (FALLBACK_MODEL[p] && FALLBACK_MODEL[p] !== main) models.push(FALLBACK_MODEL[p]);
  let lastMsg = '';

  for (const [mi, model] of models.entries()) {
    if (mi > 0) st.textContent = `混雑が続いてるから ${model} に切り替えるね`;
    for (let n = 0; n < 3; n++) {
      if (n > 0) {
        const w = 2 ** n * 2; // 4秒 → 8秒
        st.textContent = `混んでるみたい。${w}秒後にもう一回試すね（${model}）`;
        await aiSleep(w * 1000);
        st.textContent = `読み取り中…（${model}）`;
      }
      const r = await requestOnce(p, key, model, b64, prompt);
      aiCheck();
      if (r.ok) return r.text;
      if (r.status === 429) throw new Error('回数制限に達したみたい。少し待ってからもう一回試してね');
      if (!isBusy(r.status, r.msg)) throw new Error(r.msg);
      lastMsg = r.msg;
    }
  }
  throw new Error(`混雑が続いてる。数分おいて試すか、設定で別のAIに切り替えてみて（${lastMsg}）`);
}

$('#importBtn').onclick = () => {
  aiReviewReset($('#ocrStatus'));
  $('#ocrResult').innerHTML = '';
  $('#ocrStatus').textContent = '';
  $('#importTarget').textContent = `保存先：${term().name}`;
  $('#importDlg').showModal();
};
$('#importClose').onclick = () => $('#importDlg').close();
function clearImportImgs() {
  $('#imgFile').value = '';
  $('#imgPreview').style.display = 'none';
  $('#imgPreview').removeAttribute('src');
  for (const img of $('#imgThumbs').querySelectorAll('img')) URL.revokeObjectURL(img.src);
  $('#imgThumbs').innerHTML = '';
  $('#imgThumbs').hidden = true;
  $('#ocrResult').innerHTML = '';
}
// 時間割の画像：何枚でも（前期と後期、曜日で分かれたスクショなど）。2枚以上は小さく並べる
$('#imgFile').onchange = e => {
  const fs = [...e.target.files];
  const p = $('#imgPreview'), th = $('#imgThumbs');
  for (const img of th.querySelectorAll('img')) URL.revokeObjectURL(img.src);
  th.innerHTML = '';
  th.hidden = fs.length < 2;
  p.style.display = fs.length === 1 ? 'block' : 'none';
  if (fs.length === 1) p.src = URL.createObjectURL(fs[0]);
  if (fs.length > 1) {
    th.innerHTML = fs.map(() => '<img alt="">').join('');
    th.querySelectorAll('img').forEach((img, i) => { img.src = URL.createObjectURL(fs[i]); });
    $('#ocrStatus').textContent = `${fs.length}枚選んだよ。まとめて読み取って1つの表にするよ`;
  }
};

function friendlyError(err) {
  if (err instanceof TypeError && /fetch|network|load failed/i.test(err.message))
    return '通信できなかった。ネットにつながってるか確認してね';
  if (err instanceof SyntaxError) return '結果がうまく読めなかった。もう一回試すか、別のモデルで試してみて';
  return err.message;
}

// 読み取った授業のうち、同じ曜日・同じ授業名で時限が続いているもの（教室・教員が同じか片方が空）は1つの授業（○〜○限）にまとめる
function joinSpans(list) {
  const day = c => String(c?.day ?? '').trim().charAt(0);
  const same = (a, b) => !a || !b || a === b;
  const rows = list.map(c => {
    const p = Math.min(10, Math.max(1, Math.round(+c.period) || 1));
    const e = Math.min(10, Math.max(p, Math.round(+c.periodEnd) || p));
    return { ...c, period: p, periodEnd: e, name: String(c.name ?? '').trim(), teacher: String(c.teacher ?? '').trim(), room: String(c.room ?? '').trim() };
  }).sort((a, b) => day(a).localeCompare(day(b)) || a.name.localeCompare(b.name) || a.period - b.period);
  const out = [];
  for (const c of rows) {
    const last = out[out.length - 1];
    if (last && c.name && day(last) === day(c) && last.name === c.name && c.period <= last.periodEnd + 1 &&
        same(last.room, c.room) && same(last.teacher, c.teacher)) {
      last.periodEnd = Math.max(last.periodEnd, c.periodEnd);
      last.room ||= c.room; last.teacher ||= c.teacher;
      continue;
    }
    out.push(c);
  }
  return out;
}

let ocrRunning = false;
$('#runOcr').onclick = async () => {
  if (ocrRunning) return;
  const fs = [...$('#imgFile').files];
  if (!fs.length) return alert('画像を選んでね');
  ocrRunning = true;
  $('#runOcr').disabled = true;
  aiBegin('#runOcr');
  const st = $('#ocrStatus');
  aiReviewReset(st);
  // 何枚でも読んで1つの表にする。同じ曜日・時限・授業名は1つにまとめる（スクショが重なってても大丈夫なように）
  const all = [], seen = new Set();
  let done = 0;
  try {
    for (const [i, f] of fs.entries()) {
      if (i > 0) await aiSleep(2000); // 回数制限にかからないように間をあける
      st.textContent = `読み取り中…（${PROVIDERS[state.provider].label}${fs.length > 1 ? `・${i + 1}/${fs.length}枚目` : ''}）`;
      st.dataset.aiPage = String(i + 1);
      const txt = await callVision(await fileToJpegBase64(f), PROMPT, st);
      const s = txt.indexOf('['), e = txt.lastIndexOf(']');
      if (s < 0 || e < s) throw new Error(`${fs.length > 1 ? `${i + 1}枚目の` : ''}結果がうまく読めなかった。別のモデルで試してみて`);
      for (const c of JSON.parse(txt.slice(s, e + 1))) {
        const key = [String(c?.day ?? '').trim().charAt(0), +c?.period || 1, String(c?.name ?? '').trim()].join('|');
        if (seen.has(key)) continue;
        seen.add(key); all.push({ ...c, _page: i + 1 });
      }
      done++;
    }
    const joined = joinSpans(all);
    showRows(joined);
    st.textContent = `${fs.length > 1 ? `${fs.length}枚から` : ''}${joined.length}件読み取ったよ。間違いがあれば直してから保存してね。`;
  } catch (err) {
    // 途中まで読めた分は出しておく
    if (all.length) showRows(joinSpans(all));
    const part = done && fs.length > 1 ? `（${done}枚目までは読めたので下に出したよ）` : '';
    st.textContent = (isAbort(err) ? '中止したよ' : 'エラー: ' + friendlyError(err)) + part;
  } finally {
    aiEnd('#runOcr');
    ocrRunning = false;
    $('#runOcr').disabled = false;
  }
};

function showRows(arr) {
  const dayOpts = sel => DAYS.map((d, i) => `<option value="${i}" ${i === sel ? 'selected' : ''}>${d}</option>`).join('');
  // 「月曜」「月曜日」で返ってきても先頭1文字で判定
  const dayOf = c => Math.max(0, DAYS.indexOf(String(c.day ?? '').trim().charAt(0)));
  // 曜日→時限の順に並べる
  const rows = arr.map(c => ({ ...c, _d: dayOf(c), _p: +c.period || 1, _e: Math.max(+c.period || 1, +c.periodEnd || 0) }))
    .sort((a, b) => (a._d - b._d) || (a._p - b._p));
  $('#ocrResult').innerHTML =
    '<table><tr><td>曜</td><td>限</td><td>〜</td><td>授業名</td><td>教員</td><td>教室</td><td>除外</td></tr>' +
    rows.map(c =>
      `<tr class="r"><td><select class="d" aria-label="曜日">${dayOpts(c._d)}</select></td>` +
      `<td><input class="p" type="number" min="1" max="10" value="${c._p}" aria-label="時限"></td>` +
      `<td><input class="pe" type="number" min="1" max="10" value="${c._e}" aria-label="終了の時限"></td>` +
      `<td><input class="n" value="${esc(c.name)}" aria-label="授業名"></td>` +
      `<td><input class="t" value="${esc(c.teacher)}" aria-label="教員"></td>` +
      `<td><input class="rm" value="${esc(c.room)}" aria-label="教室"></td>` +
      `<td><input type="checkbox" class="skip" aria-label="除外"></td></tr>`
    ).join('') + '</table>';
  aiReviewShow($('#ocrStatus'), rows.map((c, i) => {
    const tr = $('#ocrResult').querySelectorAll('tr.r')[i];
    const extra = {};
    if (!DAYS.includes(String(c.day ?? '').trim().charAt(0))) extra.day = '曜日が読めず、月曜を仮に入れたよ';
    if (!Number.isInteger(+c.period) || +c.period < 1 || +c.period > 10) extra.period = '時限が1〜10の範囲に収まっていないよ';
    if (!String(c.name || '').trim()) extra.name = '授業名が読み取れなかったよ';
    return { data: c, extra, fields: { day: tr.querySelector('.d'), period: tr.querySelector('.p'), periodEnd: tr.querySelector('.pe'), name: tr.querySelector('.n'), teacher: tr.querySelector('.t'), room: tr.querySelector('.rm') } };
  }));
}

function applyImport(replace) {
  const rows = [...document.querySelectorAll('#ocrResult tr.r')]
    .filter(tr => !tr.querySelector('.skip').checked)
    .map(tr => ({
      day: +tr.querySelector('.d').value,
      period: Math.min(10, Math.max(1, +tr.querySelector('.p').value || 1)),
      periodEnd: Math.min(10, Math.max(1, +tr.querySelector('.p').value || 1, +tr.querySelector('.pe').value || 1)),
      name: tr.querySelector('.n').value.trim(),
      teacher: tr.querySelector('.t').value.trim(),
      room: tr.querySelector('.rm').value.trim()
    }));
  if (!rows.length) return alert('保存する授業がないよ');

  // 引き継ぐのは「授業名・曜日・時限」が全部同じ授業だけ（1対1）
  const t = term(), old = courses(), used = new Set();
  let skipped = 0;
  const list = replace ? rows : rows.filter(r => {
    const dup = old.some(c => c.name === r.name && c.day === r.day && c.period === r.period);
    if (dup) skipped++;
    return !dup;
  });
  if (!list.length) return alert('全部もう登録されてるよ');
  const pairs = list.map(r => {
    const prev = replace
      ? old.find(c => !used.has(c) && c.name === r.name && c.day === r.day && c.period === r.period)
      : null;
    if (prev) used.add(prev);
    return [r, prev];
  });
  let backup = null;
  if (replace) {
    const keep = old.filter(c => c.day !== -1);
    const gone = keep.filter(c => !used.has(c));
    const lost = gone.filter(c =>
      c.items.length || c.memos.length || c.tasks.length || c.syllabus || c.absences.length);
    let msg = `「${t.name}」の時間割を置き換える？\n\n` +
      `今の授業 ${keep.length}件 → 読み込んだ授業 ${rows.length}件になるよ`;
    if (gone.length) msg += `\n今の授業のうち ${gone.length}件は時間割から消える`;
    if (lost.length) msg += '\n\n次の授業のメモ・持ち物・課題・欠席は消えるよ（授業名・曜日・時限が全部同じものだけ引き継ぐ）\n' +
      lost.map(c => `・${DAYS[c.day]}${periodLabel(c)} ${nm(c)}`).join('\n');
    if (!confirm(msg)) return;
    // 読み込んだ数が今の半分より少ないときは、もう1回聞く
    if (rows.length < keep.length / 2 &&
        !confirm(`ほんとに置き換えて大丈夫？\n読み込んだのは ${rows.length}件だけだよ。\n授業を足したいだけなら、キャンセルして置き換えない方を選んでね`)) return;
    backup = { courses: structuredClone(old), cancels: structuredClone(t.cancels) };
    // 置き換える前の状態を端末にも残す（あとから「↩ 取り消す」で戻せる）
    try {
      localStorage.setItem('undoSnap', JSON.stringify({ t: Date.now(), msg: `「${t.name}」の置き換え`, snap: snapOf() }));
    } catch (e) {
      console.warn('undoSnap', e);
    }
  }
  const added = pairs.map(([r, prev]) => prev ? Object.assign(prev, r) : newCourse(r.day, r.period, { ...r, shareOrigin: 'photo' }));
  // 置き換えても集中講義は残す
  t.courses = replace ? added.concat(old.filter(c => c.day === -1)) : old.concat(added);
  if (replace) {
    const ids = new Set(t.courses.map(c => c.id));
    t.cancels = t.cancels.filter(x => ids.has(x.courseId));
  }
  state.periods = Math.max(state.periods, ...rows.map(r => r.period));
  if (rows.some(r => r.day === 5)) state.showSat = true;
  scheduleChanged();
  $('#importDlg').close();
  clearImportImgs(); // 次に開いたとき、同じ画像をまた読み取って二重に入れないように
  window.communityRegistrationFinished?.();
  if (!backup && skipped) toast(`もう登録してある${skipped}件は飛ばしたよ`);
  if (backup) toast('時間割を置き換えたよ', () => {
    t.courses = backup.courses;
    t.cancels = backup.cancels;
    scheduleChanged();
  });
}
$('#applyReplace').onclick = () => applyImport(true);
$('#applyAdd').onclick = () => applyImport(false);

/* ===== 学期・休み・振替 ===== */
$('#swapDay').innerHTML = DAYS.map((d, i) => `<option value="${i}">${d}曜</option>`).join('');

function renderTermList() {
  // 1つの学期を1つの丸いまとまりに（名前の行・開始・終了。予定や支出の入力と同じ見た目）
  $('#termList').innerHTML = state.terms.map(t =>
    `<li><div class="termBox formGrp">` +
      `<div class="formLine full termName"><input data-rename="${t.id}" value="${esc(t.name)}" aria-label="学期の名前">` +
        (t.id === state.currentTermId ? '<span class="tag">表示中</span>' : '') +
        `<i>${t.courses.length}件</i>` +
        `<button type="button" class="termDel" data-termdel="${t.id}">削除</button></div>` +
      `<div class="formLine"><span>開始</span><input type="date" data-tstart="${t.id}" aria-label="開始日">` +
        `<button type="button" class="tClr" data-tclr="${t.id}" data-k="start" aria-label="開始日を消す">×</button></div>` +
      `<div class="formLine"><span>終了</span><input type="date" data-tend="${t.id}" aria-label="終了日">` +
        `<button type="button" class="tClr" data-tclr="${t.id}" data-k="end" aria-label="終了日を消す">×</button></div>` +
    `</div></li>`).join('');
  // 日付は初期値として埋め込まない（iPhoneの「リセット」で空にできるように）
  for (const t of state.terms) {
    $(`[data-tstart="${t.id}"]`).value = t.start;
    $(`[data-tend="${t.id}"]`).value = t.end;
  }
}

// 学期の画面：たたんだ見出しの横に、今の状態を小さく
function renderTermSums() {
  const t = term(), d = s => { const x = parseYmd(s); return `${x.getMonth() + 1}/${x.getDate()}`; };
  $('#termSum').textContent = t.start ? `${d(t.start)}〜${t.end ? d(t.end) : ''}` : '開始日がまだ';
  $('#offSum').textContent = t.offDays.length ? `${t.offDays.length}件` : 'なし';
  $('#swapSum').textContent = t.swaps.length ? `${t.swaps.length}件` : 'なし';
}
$('#termDlg').addEventListener('change', () => setTimeout(renderTermSums, 0));
$('#termDlg').addEventListener('click', () => setTimeout(renderTermSums, 0));

function renderOffList() {
  const t = term();
  renderTermSums();
  $('#offTitle').textContent = `「${t.name}」の授業がない日`;
  $('#offList').innerHTML = t.offDays.slice().sort((a, b) => a.from.localeCompare(b.from)).map(o =>
    `<li><span>${esc(offLabel(o))}</span><button class="x" data-offdel="${o.id}" aria-label="削除">×</button></li>`).join('')
    || '<li class="muted">なし</li>';
  $('#swapList').innerHTML = t.swaps.slice().sort((a, b) => a.date.localeCompare(b.date)).map(x =>
    `<li><span>${md(parseYmd(x.date))} は${DAYS[x.asDay]}曜の授業</span>` +
    `<button class="x" data-swapdel="${x.id}" aria-label="削除">×</button></li>`).join('')
    || '<li class="muted">なし</li>';
}

function openTermDlg(openId = '') {
  renderTermList();
  renderOffList();
  for (const id of ['offFrom', 'offTo', 'offNote', 'swapDate', 'newTermStart', 'newTermEnd']) $('#' + id).value = '';
  $('#newTermName').value = nextTermName(term().name);
  $('#newTermCopy').checked = false;
  // 共有
  $('#shareItems').checked = false;
  $('#shareOff').checked = true;
  $('#shareRoom').checked = false;
  $('#shareIn').value = '';
  shareData = null;
  renderSharePreview();
  document.querySelectorAll('#termDlg details').forEach(d => { d.open = false; });
  $('#termDlg').showModal();
  $('#termDlg').scrollTop = 0;
  if (openId) {
    $('#' + openId).open = true;
    $('#' + openId).scrollIntoView({ block: 'nearest' });
  }
}
$('#termBtn').onclick = () => openTermDlg();
$('#termClose').onclick = () => $('#termDlg').close();

$('#termList').addEventListener('input', e => {
  const id = e.target.dataset.rename;
  if (!id) return;
  state.terms.find(t => t.id === id).name = e.target.value;
  save(); renderTermSelect(); renderOffList();
});
// 選んでる途中（ホイールを回してる間）はチェックしない。おかしければ反映しないだけ
$('#termList').addEventListener('change', e => {
  const { tstart, tend } = e.target.dataset;
  const id = tstart || tend;
  if (!id) return;
  const t = state.terms.find(x => x.id === id);
  const k = tstart ? 'start' : 'end', v = e.target.value;
  const s = k === 'start' ? v : t.start, en = k === 'end' ? v : t.end;
  if (s && en && en < s) return;
  t[k] = v;
  scheduleChanged();
});
// 日付欄から離れたときに、反映できてなければ知らせて戻す
$('#termList').addEventListener('focusout', e => {
  const { tstart, tend } = e.target.dataset;
  const id = tstart || tend;
  if (!id) return;
  const t = state.terms.find(x => x.id === id);
  const k = tstart ? 'start' : 'end';
  if (e.target.value === t[k]) return;
  alert('終了日が開始日より前になってるよ');
  e.target.value = t[k];
});

$('#termList').addEventListener('click', e => {
  const clr = e.target.closest('[data-tclr]');
  if (clr) {
    const t = state.terms.find(x => x.id === clr.dataset.tclr);
    if (!t) return;
    t[clr.dataset.k] = '';
    renderTermList();
    scheduleChanged();
    return;
  }
  const id = e.target.dataset.termdel;
  if (!id) return;
  if (state.terms.length === 1) return alert('学期は最低1つ必要だよ');
  const t = state.terms.find(x => x.id === id);
  if (!confirm(`「${t.name}」を削除する？授業・メモ・課題も全部消えるよ`)) return;
  withUndo(`「${t.name}」を削除したよ`, () => {
    state.terms = state.terms.filter(x => x.id !== id);
    if (state.currentTermId === id) state.currentTermId = state.terms[0].id;
  });
  renderTermList(); renderOffList();
});

// 授業がない日
$('#offAdd').onclick = () => {
  const from = $('#offFrom').value;
  let to = $('#offTo').value;
  if (!from) return alert('休みの日付を選んでね');
  if (to && to < from) return alert('終わりの日が始まりの日より前になってるよ');
  if (to === from) to = '';
  term().offDays.push({ id: uid(), from, to, note: $('#offNote').value.trim() });
  for (const id of ['offFrom', 'offTo', 'offNote']) $('#' + id).value = '';
  scheduleChanged(); renderOffList();
};
$('#offList').addEventListener('click', e => {
  const id = e.target.dataset.offdel;
  if (!id) return;
  term().offDays = term().offDays.filter(o => o.id !== id);
  scheduleChanged(); renderOffList();
});

// 曜日の振替
$('#swapAdd').onclick = () => {
  const date = $('#swapDate').value;
  if (!date) return alert('日付を選んでね');
  const t = term();
  t.swaps = t.swaps.filter(x => x.date !== date); // 同じ日は上書き
  t.swaps.push({ id: uid(), date, asDay: +$('#swapDay').value });
  $('#swapDate').value = '';
  scheduleChanged(); renderOffList();
};
$('#swapList').addEventListener('click', e => {
  const id = e.target.dataset.swapdel;
  if (!id) return;
  term().swaps = term().swaps.filter(x => x.id !== id);
  scheduleChanged(); renderOffList();
});

$('#termCreate').onclick = () => {
  const name = $('#newTermName').value.trim() || defaultTermName();
  const start = $('#newTermStart').value, end = $('#newTermEnd').value;
  if (start && end && end < start) return alert('終了日が開始日より前になってるよ');
  const copied = $('#newTermCopy').checked ? courses().filter(c => c.day !== -1).map(c => newCourse(c.day, c.period, {
    name: c.name, short: c.short, teacher: c.teacher, room: c.room, syllabus: c.syllabus, maxAbsence: c.maxAbsence, tag: c.tag, periodEnd: endPeriod(c),
    items: c.items.filter(i => i.type === 'always').map(i => ({ ...i, id: uid() }))
  })) : [];
  const t = newTerm(name, start, end, copied);
  state.terms.push(t);
  state.currentTermId = t.id;
  save(); renderAll(); $('#termDlg').close();
};

/* ===== 設定 ===== */
let tmp = null;      // 画面の入力を集めた一時データ（変えたらすぐ state に入れる）
let snapshot = '';   // 最後に state に入れたときの中身（同じなら何もしない）

$('#sProvider').innerHTML = Object.entries(PROVIDERS)
  .map(([k, v]) => `<option value="${k}">${esc(v.label)}</option>`).join('');

function drawKeySync() {
  $('#sKeySync').checked = state.keySync !== false;
  $('#sKeySyncNote').textContent = state.keySync !== false
    ? 'Googleで同期しているときは、キーもGoogleドライブのがくログ専用の場所（ドライブの一覧には出ない）に保存されて、ほかの端末でも使えるよ'
    : 'キーはこの端末だけに保存するよ。ほかの端末で使うときは、そっちでもキーを入れてね';
}
// オフにしたら、次の同期でドライブのキーを消す（Googleで同期の section）。それからは送らない
$('#sKeySync').addEventListener('change', e => {
  e.stopPropagation(); // 設定のほかの欄の保存（commitSettings）とは別
  state.keySync = e.target.checked;
  save();
  drawKeySync();
  toast(state.keySync ? 'キーもほかの端末と同期するね' : 'キーはこの端末だけにしたよ。ドライブのキーは次の同期で消すね');
});
function fillProviderFields(p) {
  drawKeySync();
  tmp.provider = p;
  $('#sProvider').value = p;
  $('#sKey').value = tmp.keys[p] || '';
  const list = PROVIDERS[p].models, m = tmp.models[p] || PROVIDERS[p].model;
  $('#sModelPick').innerHTML = list.map(x => `<option value="${esc(x)}">${esc(x)}</option>`).join('') +
    '<option value="">その他（直接入力）</option>';
  const preset = list.includes(m);
  $('#sModelPick').value = preset ? m : '';
  $('#sModel').value = preset ? '' : m;
  $('#sModel').hidden = preset;
  $('#sKeyLink').href = PROVIDERS[p].keyUrl;
  $('#sNote').textContent = PROVIDERS[p].note;
  // がくログのAIのときは、キー・モデルの欄を隠して「今日はあと◯回」
  $('#aiBox').classList.toggle('gaku', p === 'gaku');
  if (p === 'gaku') window.gakuLeftShow?.();
}
function stashProviderFields() {
  tmp.keys[tmp.provider] = $('#sKey').value.trim();
  tmp.models[tmp.provider] = $('#sModelPick').value || $('#sModel').value.trim();
}
$('#sModelPick').onchange = e => {
  $('#sModel').hidden = !!e.target.value;
  if (!e.target.value) $('#sModel').focus();
};

const clampPeriods = v => Math.min(10, Math.max(1, +v || 7));

function renderTimes() {
  $('#sTimes').innerHTML = Array.from({ length: tmp.periods }, (_, i) =>
    `<tr data-p="${i + 1}"><td>${i + 1}限</td>` +
    `<td><input type="time" class="ts" value="${esc(tmp.times[i].start)}" aria-label="${i + 1}限の開始"></td><td>〜</td>` +
    `<td><input type="time" class="te" value="${esc(tmp.times[i].end)}" aria-label="${i + 1}限の終了"></td></tr>`).join('');
}
function stashTimes() {
  document.querySelectorAll('#sTimes tr[data-p]').forEach(tr => {
    tmp.times[+tr.dataset.p - 1] = { start: tr.querySelector('.ts').value, end: tr.querySelector('.te').value };
  });
}
// 表は作り直さず、数字だけ書き換える
function syncTimeInputs() {
  document.querySelectorAll('#sTimes tr[data-p]').forEach(tr => {
    const t = tmp.times[+tr.dataset.p - 1];
    tr.querySelector('.ts').value = t.start;
    tr.querySelector('.te').value = t.end;
  });
}

// 時刻を delta 分ずらす（空欄と、日付をまたぐ値はそのまま）
function shiftTime(t, k, delta) {
  const v = toMin(t[k]);
  if (v == null) return;
  const n = v + delta;
  if (n >= 0 && n < 24 * 60) t[k] = fromMin(n);
}

// 入力を始めたときの値を覚えておく
let editBefore = null;
$('#sTimes').addEventListener('focusin', e => {
  if (e.target.matches('.ts, .te')) editBefore = e.target.value;
});

// 入力欄から離れたときにだけ、後ろの時限をずらす
$('#sTimes').addEventListener('focusout', e => {
  const el = e.target;
  if (!el.matches('.ts, .te')) return;
  const i = +el.closest('tr[data-p]').dataset.p - 1;
  const k = el.classList.contains('ts') ? 'start' : 'end';
  const before = toMin(editBefore), after = toMin(el.value);
  editBefore = null;
  tmp.times[i][k] = el.value;
  if (!$('#sShift').checked || before == null || after == null || before === after) return commitSettings();

  const delta = after - before;
  if (k === 'start') shiftTime(tmp.times[i], 'end', delta); // 開始を変えたら同じ時限の終了も
  for (let j = i + 1; j < 10; j++) {                        // 後ろの時限は全部
    shiftTime(tmp.times[j], 'start', delta);
    shiftTime(tmp.times[j], 'end', delta);
  }
  syncTimeInputs();
  commitSettings();
});

// 画面の入力を一時データに集める
function collect() {
  stashProviderFields();
  stashTimes();
  tmp.periods = clampPeriods($('#sPeriods').value);
  tmp.showSat = $('#sSat').checked;
  tmp.shiftTimes = $('#sShift').checked;
  tmp.syllabusSearch = $('#sSyllabus').value.trim();
  tmp.theme = { color: $('#sColor').value, font: $('#sFont').value };
  tmp.taskLead = getLeadUI('s') || '2w';
  tmp.weekStart = $('#sWeekStart').value === 'sun' ? 'sun' : 'mon';
  tmp.dayStart = DAY_STARTS.includes(+$('#sDayStart').value) ? +$('#sDayStart').value : 0;
  for (const c of document.querySelectorAll('#setFeat [data-feat]')) tmp.features[c.dataset.feat] = c.checked;
  for (const c of document.querySelectorAll('#setFun [data-fun]')) tmp.fun[c.dataset.fun] = c.checked;
  const okHM = v => /^([01]\d|2[0-3]):[0-5]\d$/.test(v || '');
  tmp.fun.sleepFrom = okHM($('#sSleepFrom').value) ? $('#sSleepFrom').value : tmp.fun.sleepFrom;
  tmp.fun.sleepTo = okHM($('#sSleepTo').value) ? $('#sSleepTo').value : tmp.fun.sleepTo;
}

function renderLastExport() {
  const t = state.lastExport;
  $('#lastExport').textContent = t
    ? `最後の書き出し：${md(new Date(t))}（${dayDiff(new Date(), new Date(t))}日前）`
    : 'まだ書き出してないよ';
}

function openSettings() {
  tmp = {
    provider: state.provider,
    keys: { ...state.keys },
    models: { ...state.models },
    times: structuredClone(state.times),
    periods: state.periods,
    showSat: state.showSat,
    shiftTimes: state.shiftTimes,
    syllabusSearch: state.syllabusSearch,
    theme: { ...state.theme },
    taskLead: state.taskLead,
    useGrid: state.useGrid,
    weekStart: state.weekStart,
    dayStart: state.dayStart || 0,
    features: { ...state.features },
    fun: { ...state.fun }
  };
  fillProviderFields(state.provider);
  $('#sWeekStart').value = tmp.weekStart;
  $('#sDayStart').value = String(tmp.dayStart);
  document.querySelectorAll('#setFeat [data-feat]').forEach(c => { c.checked = tmp.features[c.dataset.feat] !== false; });
  document.querySelectorAll('#setFun [data-fun]').forEach(c => { c.checked = tmp.fun[c.dataset.fun] === true; });
  $('#sSleepFrom').value = tmp.fun.sleepFrom; $('#sSleepTo').value = tmp.fun.sleepTo;
  $('#sPeriods').value = tmp.periods;
  for (const id of ['sTimesErr', 'sSylErr']) if ($('#' + id)) $('#' + id).hidden = true;
  $('#sSat').checked = tmp.showSat;
  $('#sShift').checked = tmp.shiftTimes;
  $('#sSyllabus').value = tmp.syllabusSearch;
  $('#sColor').value = tmp.theme.color;
  $('#sFont').value = tmp.theme.font;setLeadUI('s', tmp.taskLead);
  $('#sUseGrid').checked = tmp.useGrid;
  $('#restoreFile').value = '';
  renderTimes();
  collect();
  snapshot = JSON.stringify(tmp);
  renderLastExport();
  $('#aiBox').open = false;
  $('#iconBox').open = false;
  $('#settingsDlg').showModal();
  $('#settingsDlg').scrollTop = 0;
}

// 閉じる：入れ忘れがないように最後にもう一度入れる。時刻やURLがおかしいところは入れずに知らせる
function closeSettings() {
  clearTimeout(commitTimer);
  const bad = commitSettings();
  if (bad) toast(bad + 'は直してないので、前のままにしたよ');
  $('#settingsDlg').close();
}

$('#settingsBtn').onclick = openSettings;
$('#sX').onclick = closeSettings;
$('#sSave').onclick = closeSettings;
$('#settingsDlg').addEventListener('cancel', e => { e.preventDefault(); closeSettings(); }); // Escキー

// 変えたらすぐ入れる（文字を打ってる間は少し待つ）
let commitTimer = 0;
$('#settingsDlg').addEventListener('change', () => { if ($('#settingsDlg').open) { clearTimeout(commitTimer); commitSettings(); } });
$('#settingsDlg').addEventListener('input', e => {
  if (!$('#settingsDlg').open || e.target.matches('.ts, .te')) return; // 時刻は入れ終わったとき（focusout）に
  clearTimeout(commitTimer);
  commitTimer = setTimeout(commitSettings, 500);
});

// 選んだ時点で見た目を試せるように
for (const id of ['sColor', 'sFont']) {
  $('#' + id).addEventListener('change', () =>
    applyTheme({ color: $('#sColor').value, font: $('#sFont').value }));
}

$('#sProvider').onchange = e => { stashProviderFields(); fillProviderFields(e.target.value); };
$('#sPeriods').addEventListener('input', e => {
  if (!e.target.value) return;
  stashTimes();
  tmp.periods = clampPeriods(e.target.value);
  renderTimes();
});

// 画面の入力を state に入れる。入れられなかった欄の名前を返す（全部入れたら ''）
function commitSettings() {
  if (!tmp) return '';
  collect();
  if (JSON.stringify(tmp) === snapshot) return '';
  let bad = '';
  let timesOk = true;
  for (let i = 0; i < tmp.periods; i++) {
    const st = toMin(tmp.times[i].start), en = toMin(tmp.times[i].end);
    if (st != null && en != null && st >= en) { timesOk = false; break; }
  }
  const sylOk = !tmp.syllabusSearch || isHttp(tmp.syllabusSearch);
  const err = (id, msg) => {
    let el = $('#' + id);
    if (!el) return;
    el.textContent = msg;
    el.hidden = !msg;
  };
  err('sTimesErr', timesOk ? '' : '終了が開始より前の時限があるよ。直すと保存するね');
  err('sSylErr', sylOk ? '' : 'https:// から始まる形で入れてね。直すと保存するね');
  if (!timesOk) bad = '時限の時刻';
  if (!sylOk) bad = bad ? bad + '・シラバス検索のURL' : 'シラバス検索のURL';
  state.provider = tmp.provider;
  state.keys = { ...tmp.keys };
  state.models = { ...tmp.models };
  if (timesOk) { state.times = structuredClone(tmp.times); state.periods = tmp.periods; }
  state.showSat = tmp.showSat;
  state.shiftTimes = tmp.shiftTimes;
  if (sylOk) state.syllabusSearch = tmp.syllabusSearch;
  state.theme = { ...tmp.theme };
  state.taskLead = tmp.taskLead;
  state.useGrid = tmp.useGrid;
  state.weekStart = tmp.weekStart;
  state.dayStart = tmp.dayStart;
  const groupWasOff = !featOn('group');
  state.features = { ...tmp.features };
  state.fun = { ...tmp.fun };
  snapshot = bad ? '' : JSON.stringify(tmp); // 直してないところがあれば、次もまた確かめる
  applyTheme(state.theme);
  scheduleChanged(); // renderAll → applyMode で、オフの機能を隠す
  // 共有グループをオンに戻したら、グループの予定を読み直す
  if (groupWasOff && featOn('group') && grMe() && navigator.onLine) loadGroups().catch(err => console.warn('共有グループ', err));
  if (curTab === 'cal' && calMonth) renderCal();
  return bad;
}

/* ===== バックアップ ===== */
$('#exportBtn').onclick = async () => {
  const { keys, ...rest } = state; // キーは書き出さない
  const name = `jikanwari-${todayStr()}.json`;
  const blob = new Blob([JSON.stringify(rest, null, 2)], { type: 'application/json' });
  const file = new File([blob], name, { type: 'application/json' });
  let shared = false;
  if (navigator.canShare?.({ files: [file] })) {
    try { await navigator.share({ files: [file] }); shared = true; }
    catch (e) { if (e.name === 'AbortError') return; }
  }
  if (!shared) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 10000);
  }
  state.lastExport = Date.now();
  save(); renderLastExport();
};

$('#restoreFile').onchange = async e => {
  const f = e.target.files[0];
  if (!f) return;
  try {
    const d = JSON.parse(await f.text());
    let s;
    if (Array.isArray(d.terms)) s = d;
    else if (Array.isArray(d.courses)) s = fromV1(d);
    else throw 0;
    if (!confirm('今のデータを置き換えて復元する？')) return;
    withUndo('復元したよ', () => {
      state = normalize({ ...s, keys: state.keys, models: state.models, provider: state.provider });
      applyTheme(state.theme);
    });
    $('#settingsDlg').close();
  } catch {
    alert('ファイルが読めなかった');
  } finally {
    e.target.value = '';
  }
};

/* ===== 時間割の共有 ===== */
const SHARE_TAG = 'JKWR1';
let shareCode = '';   // 送る用のコード（先に作っておく）
let shareData = null; // 受け取って読み込んだ中身
let shareSeq = 0;

const b64u = bytes => {
  let s = '';
  for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
};
const unb64u = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), ch => ch.charCodeAt(0));

// 圧縮できれば z、できなければそのまま p
async function packText(str) {
  const bytes = new TextEncoder().encode(str);
  if (typeof CompressionStream === 'function') {
    try {
      const st = new Blob([bytes]).stream().pipeThrough(new CompressionStream('gzip'));
      return 'z.' + b64u(new Uint8Array(await new Response(st).arrayBuffer()));
    } catch {}
  }
  return 'p.' + b64u(bytes);
}
async function unpackText(mode, body) {
  const bytes = unb64u(body);
  if (mode === 'p') return new TextDecoder().decode(bytes);
  if (typeof DecompressionStream !== 'function') throw new Error('old');
  const st = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
  return await new Response(st).text();
}

// 送る中身（メモ・課題・欠席・予定は入れない）。先生・教室・シラバスは「入れる」を選んだときだけ
// （リンクは転送されやすいので、知らない人に「いつ・どの教室にいるか」が伝わらないように、最初はオフ）
function shareJSON() {
  const t = term(), withItems = $('#shareItems').checked, withRoom = $('#shareRoom').checked;
  const d = {
    v: 1, name: t.name, start: t.start, end: t.end, p: state.periods,
    times: state.times.map(x => [x.start, x.end]),
    c: t.courses.filter(c => c.name.trim()).map(c => [
      c.day, c.period, c.name, c.short, withRoom ? c.teacher : '', withRoom ? c.room : '', withRoom ? c.syllabus : '', c.from, c.to,
      withItems ? c.items.filter(i => i.type === 'always').map(i => i.text) : [],
      tagOf(c) ? [tagOf(c).name, tagOf(c).color] : 0, endPeriod(c)
    ])
  };
  if ($('#shareOff').checked) {
    d.off = t.offDays.map(o => [o.from, o.to, o.note]);
    d.sw = t.swaps.map(x => [x.date, x.asDay]);
  }
  return JSON.stringify(d);
}

// 短いコード（GK-ABCD2345）：中身を Firebase に30日だけ置いて、8文字で受け取れるようにする。
// 置けなかったら（オフライン・ルールがまだ…）今までの長いコードのまま送る
const SHARE_DAYS = 30;
const SHORT_CH = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // 見間違えやすい I・O・0・1 は使わない
const SHORT_RE = /(?:^|[^A-Za-z0-9])GK-?([A-HJ-NP-Z2-9]{8})(?![A-Za-z0-9])/i;
const SHORT_KEY = 'gakulog-share-v1'; // 同じ中身ならコードを使い回す { 中身のハッシュ: { code, exp } }
let shareShort = null; // { code, exp }
const isShareText = t => t.includes(SHARE_TAG) || SHORT_RE.test(t.replace(/\s+/g, ''));
const strHash = t => {
  let h = 5381, g = 52711;
  for (let i = 0; i < t.length; i++) { const c = t.charCodeAt(i); h = Math.imul(h, 33) ^ c; g = Math.imul(g, 31) ^ c; }
  return (h >>> 0).toString(36) + (g >>> 0).toString(36) + t.length;
};
async function shortShare(z) {
  let memo = {};
  try { memo = JSON.parse(localStorage.getItem(SHORT_KEY)) || {}; } catch {}
  const now = Date.now(), h = strHash(z);
  for (const k in memo) if (!(memo[k]?.exp > now)) delete memo[k];
  if (memo[h]?.exp > now + 7 * 864e5) return memo[h]; // 残り1週間を切ったら作り直す
  const { db, uid, F } = await fbInit();
  const exp = now + SHARE_DAYS * 864e5;
  // 同じコードがもうあると弾かれる（40ビットなのでまず起きない）ので1回だけ作り直す
  for (let i = 0; ; i++) {
    const code = Array.from(crypto.getRandomValues(new Uint8Array(8)), b => SHORT_CH[b % 32]).join('');
    try {
      await F.setDoc(F.doc(db, 'shares', code), { z, by: uid, exp: F.Timestamp.fromMillis(exp) });
      memo[h] = { code, exp };
      const keys = Object.keys(memo);
      for (const k of keys.slice(0, Math.max(0, keys.length - 20))) delete memo[k];
      try { localStorage.setItem(SHORT_KEY, JSON.stringify(memo)); } catch {}
      return memo[h];
    } catch (err) { if (i || !String(err?.code).includes('permission-denied')) throw err; }
  }
}
// 受け取る：長いコードはそのまま、短いコードは Firebase から取ってくる
async function shareFrom(text) {
  const raw = text.replace(/\s+/g, '');
  const m = raw.match(new RegExp(`${SHARE_TAG}\\.([zp])\\.([A-Za-z0-9_-]+)`));
  if (m) return parseShare(JSON.parse(await unpackText(m[1], m[2])));
  const s = raw.match(SHORT_RE) || raw.match(/^()([A-HJ-NP-Z2-9]{8})$/i)?.slice(1);
  if (!s) throw new Error('none');
  const { db, F } = await fbInit();
  let snap;
  try { snap = await F.getDoc(F.doc(db, 'shares', s[1].toUpperCase())); }
  catch (err) { if (String(err?.code).includes('permission-denied')) throw new Error('gone'); throw err; }
  const z = snap.exists() && String(snap.data().z || '').match(/^([zp])\.([A-Za-z0-9_-]+)$/);
  if (!z) throw new Error('gone');
  return parseShare(JSON.parse(await unpackText(z[1], z[2])));
}
function shareErr(e) {
  if (e.message === 'none') return '共有コードが見つからなかった。もらったメッセージを丸ごと貼り付けるか、GK- から始まるコードを入れてね';
  if (e.message === 'gone') return 'コードが見つからないか、期限（30日）が切れてるよ。もう一回送ってもらってね';
  if (e.message === 'old') return 'このブラウザだと読めなかった。iOSを新しくしてみて';
  if (e.code || e instanceof TypeError) return '読めなかった：' + fbErr(e);
  return 'コードが途中で切れてるか、壊れてるみたい。もう一回送ってもらってね';
}

// iPhoneは押した瞬間に共有シートを出さないと止められるので、コードは先に作っておく
async function renderShareCode() {
  const n = courses().filter(c => c.name.trim()).length;
  const seq = ++shareSeq;
  $('#shareSend').disabled = $('#shareCopy').disabled = true;
  shareCode = ''; shareShort = null;
  const msg = `「${term().name}」の授業${n}件を送るよ`;
  $('#shareInfo').textContent = n ? msg : '送れる授業がまだないよ';
  if (!n) return;
  const code = await packText(shareJSON());
  if (seq !== shareSeq) return;
  $('#shareInfo').textContent = '共有コードを作ってるよ…';
  const short = await Promise.race([shortShare(code), new Promise(ok => setTimeout(ok, 8000))])
    .catch(err => { console.warn('短い共有コード', err); });
  if (seq !== shareSeq) return;
  shareCode = code; shareShort = short || null;
  const until = shareShort && new Date(shareShort.exp);
  $('#shareInfo').textContent = until ? `${msg}。コードは${until.getMonth() + 1}/${until.getDate()}まで使えるよ` : msg;
  $('#shareSend').disabled = $('#shareCopy').disabled = false;
}

// 共有リンク：アプリがなくても、ブラウザで時間割を見て空きコマを比べられる（www/s.html）。
// c=GK-… にしておくと、1.1.3 までのアプリの読み取り（GK- の前が英数字でなければOK）でも共有コードとして読める
const shareLink = code => `${APP_URL}s.html?c=GK-${code}`;
function shareText() {
  const url = APP_URL;
  if (shareShort) return `がくログの時間割（${term().name}）が届いたよ\n` +
    `▼タップすると見られる（アプリなしでOK）。空きコマも比べられるよ\n${shareLink(shareShort.code)}\n` +
    `（がくログを使ってる人は、このメッセージを「時間割を共有」に貼っても読めるよ）`;
  return `がくログの共有コード（${term().name}）\n` +
    `アプリの「その他」→「時間割を共有」に、このメッセージを丸ごと貼り付けてね\n${url}\n\n` +
    `${SHARE_TAG}.${shareCode}`;
}

function copyShare(text) {
  const manual = () => prompt('これをコピーして送ってね', text);
  if (!navigator.clipboard) return manual();
  navigator.clipboard.writeText(text).then(
    () => { $('#shareInfo').textContent = 'コピーしたよ。LINEなどに貼り付けて送ってね'; },
    manual);
}

$('#shareSec').addEventListener('toggle', e => { if (e.target.open) renderShareCode(); });
$('#shareItems').onchange = renderShareCode;
$('#shareOff').onchange = renderShareCode;
$('#shareRoom').onchange = renderShareCode;

// PC だと「送る」は共有の画面が出るので、そのままコピーもできるように
$('#shareCopy').onclick = () => { if (shareCode) copyShare(shareText()); };
$('#shareSend').onclick = () => {
  if (!shareCode) return;
  const text = shareText();
  if (navigator.share) {
    navigator.share({ text }).catch(e => { if (e.name !== 'AbortError') copyShare(text); });
  } else {
    copyShare(text);
  }
};

// 受け取ったデータの中身を確かめる
function parseShare(d) {
  if (!d || d.v !== 1 || !Array.isArray(d.c)) throw new Error('bad');
  const str = v => typeof v === 'string' ? v.slice(0, 300) : '';
  const hhmm = v => typeof v === 'string' && /^\d{2}:\d{2}$/.test(v) ? v : '';
  const okDay = v => Number.isInteger(v) && v >= -1 && v <= 5;
  const okPeriod = v => Number.isInteger(v) && v >= 1 && v <= 10;

  const cs = d.c.slice(0, 200).filter(Array.isArray).map(
    ([day, period, name, short, teacher, room, syllabus, from, to, items, tag, periodEnd]) => ({
      day: okDay(day) ? day : 0,
      period: okPeriod(period) ? period : 1,
      periodEnd: okPeriod(periodEnd) && periodEnd >= (okPeriod(period) ? period : 1) ? periodEnd : (okPeriod(period) ? period : 1),
      name: str(name).trim(), short: str(short), teacher: str(teacher), room: str(room),
      syllabus: isHttp(syllabus) ? str(syllabus) : '',
      from: isYmd(from) ? from : '', to: isYmd(to) ? to : '',
      items: Array.isArray(items) ? items.map(str).map(x => x.trim()).filter(Boolean).slice(0, 30) : [],
      tag: Array.isArray(tag) && str(tag[0]).trim()
        ? { name: str(tag[0]).trim().slice(0, 10), color: TAG_COLORS.includes(tag[1]) ? tag[1] : TAG_COLORS[0] } : null
    })).filter(c => c.name);
  if (!cs.length) throw new Error('bad');

  return {
    name: str(d.name).trim() || defaultTermName(),
    start: isYmd(d.start) ? d.start : '',
    end: isYmd(d.end) ? d.end : '',
    periods: clampPeriods(d.p),
    times: Array.isArray(d.times) && d.times.length === 10
      ? d.times.map(x => ({ start: hhmm(x?.[0]), end: hhmm(x?.[1]) })) : null,
    courses: cs,
    off: Array.isArray(d.off)
      ? d.off.filter(o => Array.isArray(o) && isYmd(o[0]))
          .map(([from, to, note]) => ({ from, to: isYmd(to) && to > from ? to : '', note: str(note) }))
      : [],
    swaps: Array.isArray(d.sw)
      ? d.sw.filter(x => Array.isArray(x) && isYmd(x[0]) && Number.isInteger(x[1]) && x[1] >= 0 && x[1] <= 5)
          .map(([date, asDay]) => ({ date, asDay }))
      : []
  };
}

$('#shareRead').onclick = async () => {
  try {
    shareData = await shareFrom($('#shareIn').value);
  } catch (e) {
    shareData = null;
    alert(shareErr(e));
  }
  renderSharePreview();
};

function renderSharePreview() {
  const d = shareData;
  $('#sharePreview').hidden = !d;
  if (!d) return;
  const list = d.courses.slice().sort((a, b) =>
    (a.day < 0) - (b.day < 0) || a.day - b.day || a.period - b.period);
  const nItems = d.courses.reduce((n, c) => n + c.items.length, 0);
  $('#shareSum').textContent = `「${d.name}」の授業${d.courses.length}件` +
    (d.off.length ? `・休み${d.off.length}件` : '') +
    (d.swaps.length ? `・振替${d.swaps.length}件` : '') +
    (nItems ? `・持ち物${nItems}件` : '');
  $('#shareList').innerHTML = list.map(c =>
    `<li><span><span class="tag">${c.day < 0 ? '集中' : DAYS[c.day] + periodLabel(c)}</span>${esc(c.short.trim() || c.name)}</span>` +
    `<span class="from">${esc([c.teacher, c.room].filter(Boolean).join('・'))}</span></li>`).join('');
  const diff = !!d.times && d.times.some((x, i) =>
    x.start !== state.times[i].start || x.end !== state.times[i].end);
  $('#shareTimesBox').hidden = !diff;
  $('#shareTimes').checked = false;
}

const fromShare = c => newCourse(c.day, c.period, {
  name: c.name, short: c.short, teacher: c.teacher, room: c.room, periodEnd: endPeriod(c),
  syllabus: c.syllabus, from: c.from, to: c.to,
  tag: shareTag(c.tag),
  items: c.items.map(text => ({ id: uid(), text, type: 'always', added: Date.now(), until: null }))
});

function applyShareCommon(d) {
  if (!$('#shareTimesBox').hidden && $('#shareTimes').checked) state.times = structuredClone(d.times);
  state.periods = Math.max(state.periods, d.periods, ...d.courses.filter(c => c.day >= 0).map(endPeriod));
  if (d.courses.some(c => c.day === 5)) state.showSat = true;
}

function finishShare(msg) {
  shareData = null;
  $('#shareIn').value = '';
  scheduleChanged();
  $('#termDlg').close();
  toast(msg);
}

$('#shareNew').onclick = () => {
  const d = shareData;
  if (!d) return;
  if (!confirm(`「${d.name}」を新しい学期として追加して、切り替える？`)) return;
  const t = newTerm(d.name, d.start, d.end, d.courses.map(fromShare));
  t.offDays = d.off.map(o => ({ id: uid(), ...o }));
  t.swaps = d.swaps.map(x => ({ id: uid(), ...x }));
  state.terms.push(t);
  state.currentTermId = t.id;
  applyShareCommon(d);
  finishShare(`「${d.name}」を追加したよ`);
};

$('#shareAdd').onclick = () => {
  const d = shareData;
  if (!d) return;
  const t = term();
  // 授業名・曜日・時限が同じ授業は飛ばす
  const fresh = d.courses.filter(c =>
    !t.courses.some(x => x.name === c.name && x.day === c.day && x.period === c.period));
  const offs = d.off.filter(o => !t.offDays.some(x => x.from === o.from && (x.to || '') === o.to));
  const sws = d.swaps.filter(x => !t.swaps.some(y => y.date === x.date));
  if (!fresh.length && !offs.length && !sws.length) return alert('全部もう入ってたよ');
  const skip = d.courses.length - fresh.length;
  if (!confirm(`「${t.name}」に授業${fresh.length}件を追加する？` +
    (skip ? `\n（同じ授業${skip}件は飛ばすよ）` : ''))) return;
  t.courses.push(...fresh.map(fromShare));
  t.offDays.push(...offs.map(o => ({ id: uid(), ...o })));
  t.swaps.push(...sws.map(x => ({ id: uid(), ...x })));
  applyShareCommon(d);
  finishShare(`授業${fresh.length}件を追加したよ`);
};

/* ===== 収入 ===== */
let inYear = new Date().getFullYear();
let inEditId = null;
const yen = n => `${Math.round(n).toLocaleString('ja-JP')}円`;
const sumOf = (xs, k) => xs.reduce((a, x) => a + (x[k] || 0), 0);
// 総支給がない記録は手取りで代わりに数える（手取り≦総支給なので少なめになる）
const grossOf = x => x.gross ?? x.net ?? 0;
const sumGross = xs => xs.reduce((a, x) => a + grossOf(x), 0);
const netOnly = xs => xs.filter(x => x.gross == null && x.net != null).length;
const incomesOf = y => state.incomes.filter(x => x.date.startsWith(`${y}-`))
  .sort((a, b) => a.date.localeCompare(b.date));

function renderIncome() {
  const xs = incomesOf(inYear);
  const g = sumGross(xs), n = sumOf(xs, 'net'), est = netOnly(xs);
  $('#inYear').textContent = `${inYear}年`;

  // 上限ライン
  let lim = '';
  if (state.incomeLimit !== '') {
    const L = state.incomeLimit, left = L - g;
    const pct = L > 0 ? Math.min(100, g / L * 100) : (g > 0 ? 100 : 0);
    const cls = left < 0 ? 'over' : pct >= 90 ? 'warn' : '';
    lim = `<div class="bar ${cls}"><i style="width:${pct}%"></i></div>` + (left >= 0
      ? `<p class="inLeft">上限まであと <b>${yen(left)}</b></p>`
      : `<p class="inLeft over">上限を ${yen(-left)} こえてる</p>`) +
      '<p class="hint">通勤手当が入ってる・扶養が気になるときは、親か勤務先に確認してね</p>';
  }
  // バイト先ごと
  const jobs = new Map();
  for (const x of xs) jobs.set(x.job || '未設定', (jobs.get(x.job || '未設定') || 0) + grossOf(x));
  $('#inSummary').innerHTML =
    `<p class="inTotal">総支給<b>${yen(g)}</b><small>手取り ${yen(n)}</small></p>` +
    (est ? `<p class="hint" data-keep>総支給がわからない${est}件は手取りで数えてるよ（*の月）。本当の総支給はこれより少し多いはず</p>` : '') +
    lim +
    jobPie(jobs, g);

  // 月ごと（支給日の月）
  $('#inMonths').innerHTML = '<tr><th>月</th><th>総支給</th><th>手取り</th></tr>' +
    Array.from({ length: 12 }, (_, i) => {
      const ms = xs.filter(x => +x.date.slice(5, 7) === i + 1);
      const has = ms.length > 0;
      return `<tr class="${has ? '' : 'empty'}" data-inmonth="${i + 1}"><td>${i + 1}月</td>` +
      `<td>${has ? yen(sumGross(ms)) + (netOnly(ms) ? '*' : '') : '-'}</td><td>${has ? yen(sumOf(ms, 'net')) : '-'}</td></tr>`;
    }).join('');

  // 記録（新しい順）
  $('#inList').innerHTML = xs.slice().reverse().map(x =>
    `<li class="${x.id === inEditId ? 'editing' : ''}">` +
    `<button type="button" class="evText inRow" data-inedit="${x.id}">` +
    `<span class="tag">${md(parseYmd(x.date))}</span>${esc(x.job || 'バイト')}` +
    (x.month ? `<span class="from">${+x.month.slice(5)}月分</span>` : '') +
    `<span class="inAmt">` + (x.gross != null
      ? yen(x.gross) + (x.net != null ? ` <small>手取り${yen(x.net)}</small>` : '')
      : `<small>手取り</small> ${yen(x.net)}`) + '</span></button>' +
    `<button class="x" data-indel="${x.id}" aria-label="削除">×</button></li>`).join('')
    || '<li class="muted">この年の記録はまだないよ</li>';
}

// バイト先の候補（過去の記録 → カレンダーのバイト予定）
function renderJobChips() {
  const names = [];
  const add = v => { v = (v || '').trim(); if (v && !names.includes(v) && !state.jobHidden.includes(v)) names.push(v); };
  [...state.incomes].sort((a, b) => b.date.localeCompare(a.date)).forEach(x => add(x.job));
  state.evPresets.filter(p => p.kind === 'job').forEach(p => add(p.title));
  $('#inJobChips').innerHTML = names.slice(0, 8).map(v =>
    `<button type="button" class="chip" data-job="${esc(v)}">${esc(v)}</button>`).join('');
}
$('#inJobChips').addEventListener('click', e => {
  const b = e.target.closest('[data-job]');
  if (b) $('#inJob').value = b.dataset.job;
});

/* ===== 候補の長押しで削除 ===== */
function longPress(box, sel, fn) {
  let timer = null, fired = false, sx = 0, sy = 0;
  const clear = () => { clearTimeout(timer); timer = null; };
  box.addEventListener('pointerdown', e => {
    const b = e.target.closest(sel);
    fired = false;
    if (!b) return;
    sx = e.clientX; sy = e.clientY;
    clear();
    timer = setTimeout(() => { timer = null; fired = true; fn(b); }, 550);
  });
  box.addEventListener('pointermove', e => {
    if (timer && Math.hypot(e.clientX - sx, e.clientY - sy) > 10) clear(); // 指が動いたらスクロール扱い
  });
  for (const ev of ['pointerup', 'pointercancel', 'pointerleave']) box.addEventListener(ev, clear);
  // 長押しのあとのタップで候補が入力されないように
  box.addEventListener('click', e => {
    if (fired) { fired = false; e.preventDefault(); e.stopPropagation(); }
  }, true);
  box.addEventListener('contextmenu', e => { if (e.target.closest(sel)) e.preventDefault(); });
}

longPress($('#evChips'), '[data-preset]', b => {
  const i = +b.dataset.preset, p = state.evPresets[i];
  if (!p || !confirm(`「${p.title}」を候補から消す？\n入ってる予定は消えないよ`)) return;
  state.evPresets.splice(i, 1);
  save(); renderEvSuggest(); renderJobChips();
});
longPress($('#inJobChips'), '[data-job]', b => {
  const v = b.dataset.job;
  if (!confirm(`「${v}」を候補から消す？\n収入の記録は消えないよ`)) return;
  if (!state.jobHidden.includes(v)) state.jobHidden.push(v);
  save(); renderJobChips();
});

/* ===== メモ・一言日記・意見箱 ===== */
const FEEDBACK_URL = 'https://forms.gle/MxiKc1onLaKgThGGA'; // GoogleフォームのURLを入れるとボタンが出る

function renderNotes() {
  const today = todayStr();
  const pin = state.notes.filter(n => n.pin);
  const day = state.notes.filter(n => !n.pin && n.date === today);
  $('#noteList').innerHTML = [...pin, ...day].map(n =>
    `<li><span><button class="tag ${n.pin ? '' : 'next'}" data-ntoggle="${n.id}">${n.pin ? '残す' : '今日だけ'}</button>` +
    `<button type="button" class="noteText" data-nedit="${n.id}">${esc(n.text)}</button></span><button class="x" data-ndel="${n.id}" aria-label="削除">×</button></li>`).join('')
    || '<li class="muted">なし</li>';
  const d = $('#diaryInput');
  if (document.activeElement !== d) d.value = state.diary[today] || ''; // 書いてる途中は上書きしない
  const mr = $('#moodRow'), mh = moodChips(today);
  if (mr && mr.dataset.h !== mh) { mr.innerHTML = mh; mr.dataset.h = mh; }
}

function addNote() {
  const text = $('#noteInput').value.trim();
  if (!text) return;
  state.notes.push({ id: uid(), date: todayStr(), text, pin: false });
  $('#noteInput').value = '';
  save(); renderNotes();
}
$('#noteAdd').onclick = addNote;
$('#noteInput').addEventListener('keydown', e => {
  if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); addNote(); }
});

function delNote(id) {
  state.notes = state.notes.filter(x => String(x.id) !== id);
  save(); renderNotes();
  if (curTab === 'cal') { renderCal(); renderDay(); }
}

// メモを押したら書き直す（空にしたら消す）
async function editNote(id) {
  const n = state.notes.find(x => String(x.id) === id);
  if (!n) return;
  const v = await askLine('メモを直す', n.text, { placeholder: '空にすると消えるよ' });
  if (v == null || v.trim() === n.text) return;
  if (!v.trim()) return delNote(id);
  n.text = v.trim();
  save(); renderNotes();
  if (curTab === 'cal') { renderCal(); renderDay(); }
}
$('#noteList').addEventListener('click', e => {
  const ed = e.target.closest('[data-nedit]');
  if (ed) return editNote(ed.dataset.nedit);
  const tg = e.target.closest('[data-ntoggle]');
  if (tg) {
    const n = state.notes.find(x => String(x.id) === tg.dataset.ntoggle);
    if (!n) return;
    n.pin = !n.pin;
    if (!n.pin) n.date = todayStr(); // 「今日だけ」に戻したら今日のメモにする
    save(); renderNotes();
    return;
  }
  const dl = e.target.closest('[data-ndel]');
  if (dl) delNote(dl.dataset.ndel);
});

// 気分：押したら選んで閉じる・選んだ顔を押すと選び直し・「外す」で消す
document.addEventListener('click', e => {
  const b = e.target.closest('[data-mood], [data-mopen], [data-moff]');
  if (!b) return;
  const k = b.dataset.mk || b.dataset.mopen || b.dataset.moff;
  if (!isYmd(k)) return;
  if (b.dataset.mopen) moodOpen.add(k);
  else {
    moodOpen.delete(k);
    if (b.dataset.moff) delete state.mood[k]; else state.mood[k] = b.dataset.mood;
    save();
  }
  renderNotes();
  if (curTab === 'cal' && calMonth) { renderCal(); renderDay(); }
  window.dyRefresh?.();
});

// 書き始めた日に入れる（23:59に書き始めて0:01に書き終えても、前の日の日記になる）
let diaryDay = null;
$('#diaryInput').addEventListener('focus', () => { diaryDay = todayStr(); });
$('#diaryInput').addEventListener('input', e => {
  const v = e.target.value.trim(), k = diaryDay ||= todayStr();
  if (v) state.diary[k] = v; else delete state.diary[k];
  save();
});
$('#diaryInput').addEventListener('blur', () => {
  const k = diaryDay;
  diaryDay = null;
  if (!k || k === todayStr()) return;
  if (state.diary[k]) toast(`${md(parseYmd(k))}の日記に入れたよ`);
  renderNotes(); // 欄は新しい日の日記にする
});

// カレンダーで見返す・書き直す
$('#dayList').addEventListener('click', async e => {
  const dl = e.target.closest('[data-ndel]');
  if (dl) return delNote(dl.dataset.ndel);
  const ed = e.target.closest('[data-nedit]');
  if (ed) return editNote(ed.dataset.nedit);
  const dy = e.target.closest('[data-diary]');
  if (!dy) return;
  const k = dy.dataset.diary;
  const v = await askLine(`${md(parseYmd(k))}の一言日記`, state.diary[k] || '', { placeholder: 'どんな日だった？' });
  if (v == null) return;
  if (v.trim()) state.diary[k] = v.trim(); else delete state.diary[k];
  save(); renderCal(); renderDay();
  if (k === todayStr()) renderNotes();
});

// ホームから今日の予定を追加
$('#nowCard').addEventListener('click', e => {
  if (!e.target.closest('[data-addev]')) return;
  showTab('cal');
  setTimeout(() => $('#evHead').scrollIntoView({ block: 'center', behavior: 'smooth' }), 60);
});

$('#feedbackBtn').hidden = !FEEDBACK_URL;
$('#feedbackBtn').onclick = () => openUrl(FEEDBACK_URL);

function syncInForm() {
  $('#inHead').textContent = inEditId ? '記録を変更' : '収入を追加';
  $('#inSave').textContent = inEditId ? '変更を保存' : '追加';
  $('#inCancel').hidden = !inEditId;
}
function resetInForm() {
  aiReviewReset($('#scanStatus'));
  inEditId = null;
  $('#inDate').value = todayStr();
  for (const id of ['inMonth', 'inJob', 'inGross', 'inNet']) $('#' + id).value = '';
  syncInForm();
}

// 収入・支出は開いた画面の先頭へ。フォーカスによる自動スクロールも防ぐ。
function resetMoneyScroll(dlg) {
  const tab = dlg.querySelector('.moneyTabs .on');
  const focus = tab?.getClientRects().length ? tab : dlg.querySelector('.dlgHead h2');
  focus?.focus({ preventScroll: true });
  dlg.scrollTop = 0;
  requestAnimationFrame(() => { if (dlg.open) dlg.scrollTop = 0; });
}
$('#incomeBtn').onclick = () => {
  inYear = new Date().getFullYear();
  $('#inLimit').value = state.incomeLimit;
  resetInForm(); resetScan(); renderJobChips(); renderIncome();
  $('#inScan').open = false;
  $('#incomeDlg').showModal();
  resetMoneyScroll($('#incomeDlg'));
};
$('#inX').onclick = () => $('#incomeDlg').close();
$('#inPrev').onclick = () => { inYear--; renderIncome(); };
$('#inNext').onclick = () => { inYear++; renderIncome(); };

$('#inLimit').addEventListener('input', e => {
  state.incomeLimit = toYen(e.target.value) ?? '';
  save(); renderIncome();
});

$('#inSave').onclick = () => {
  const date = $('#inDate').value;
  if (!date) return alert('支給日を入れてね');
  const gross = toYen($('#inGross').value), net = toYen($('#inNet').value);
  if (gross == null && net == null) return alert('総支給か手取りのどっちかは入れてね');
  if (gross != null && net != null && net > gross &&
    !confirm('手取りが総支給より多くなってるけど、このまま保存する？')) return;
  const m = $('#inMonth').value;
  const v = { date, month: /^\d{4}-\d{2}$/.test(m) ? m : '', job: $('#inJob').value.trim(), gross, net };
  if (v.job) state.jobHidden = state.jobHidden.filter(j => j !== v.job); // 消した候補でも、また使ったら戻す
  const x = inEditId && state.incomes.find(k => k.id === inEditId);
  if (x) Object.assign(x, v);
  else state.incomes.push({ id: uid(), ...v });
  inYear = +date.slice(0, 4);
  save(); resetInForm(); renderJobChips(); renderIncome();
  $('#scanStatus').textContent = '';
  toast(x ? '変更したよ' : '追加したよ');
  // 給与明細を何枚か選んでたら、次の写真へ。最後の1枚（1枚だけのときも）を保存したら写真を片づける（同じ明細を二重に入れないように）
  if (!x && scanImg) {
    if (scanQueue.length) scanNext();
    else {
      const n = scanTotal;
      resetScan();
      $('#scanStatus').textContent = n > 1 ? `${n}枚とも終わったよ` : '';
    }
  }
};
$('#inCancel').onclick = () => { resetInForm(); renderIncome(); };

$('#inList').addEventListener('click', e => {
  const ed = e.target.closest('[data-inedit]');
  if (ed) {
    const x = state.incomes.find(k => k.id === ed.dataset.inedit);
    if (!x) return;
    inEditId = x.id;
    $('#inDate').value = x.date;
    $('#inMonth').value = x.month;
    $('#inJob').value = x.job;
    $('#inGross').value = x.gross ?? '';
    $('#inNet').value = x.net ?? '';
    syncInForm(); renderIncome();
    $('#inHead').scrollIntoView({ behavior: 'smooth', block: 'start' });
    return;
  }
  const id = e.target.dataset.indel;
  if (!id || !confirm('この記録を消す？')) return;
  if (id === inEditId) resetInForm();
  withUndo('記録を消したよ', () => {
    state.incomes = state.incomes.filter(k => k.id !== id);
  });
  renderIncome();
});

/* ===== 給与明細の読み取り（範囲選択・塗りつぶし） ===== */
const PAY_PROMPT = `これは給与明細の画像です（一部だけ切り取っていたり、黒く塗りつぶした部分があったりします）。読み取って、JSONオブジェクトだけを出力してください。説明文やコードブロック記号は書かないでください。
形式: {"payDate":"2026-05-25","month":"2026-04","gross":123456,"net":110000}
ルール:
- payDateは支給日（YYYY-MM-DD）。monthは何月分の給与か（YYYY-MM）。
- grossは総支給額（支給合計）。netは差引支給額（手取り・振込額）。どちらも円単位の整数で、カンマや「円」は付けない。
- 和暦（令和8年など）は西暦に直す。
- 書かれていない・読み取れない項目は、日付なら ""、金額なら null にする。推測で埋めない。
- 名前・会社名など、上の4つ以外は出力しない。`;

let scanImg = null, scanUrl = '', scanCrop = null, scanMasks = [], scanHist = [];
let scanMode = 'crop', scanDrag = null, scanRunning = false;
const scanCv = $('#scanCv');

function setScanMode(m) {
  scanMode = m;
  $('#modeCrop').classList.toggle('on', m === 'crop');
  $('#modeMask').classList.toggle('on', m === 'mask');
  $('#scanHint').textContent = m === 'crop'
    ? '送りたいところ（金額と日付）を指でなぞって四角で囲んでね。囲まなければ写真全体を送るよ'
    : '隠したいところをなぞると黒く塗りつぶすよ。何か所でもOK';
}
$('#modeCrop').onclick = () => setScanMode('crop');
$('#modeMask').onclick = () => setScanMode('mask');

function resetScan() {
  aiReviewReset($('#scanStatus'));
  if (scanUrl) URL.revokeObjectURL(scanUrl);
  scanImg = null; scanUrl = ''; scanCrop = null; scanMasks = []; scanHist = []; scanDrag = null;
  scanQueue = []; scanTotal = 0; syncScanQueue();
  $('#scanFile').value = '';
  $('#scanBox').hidden = true;
  $('#scanStatus').textContent = '';
  const hasKey = aiOk();
  $('#scanFile').hidden = !hasKey;
  $('#scanNote').textContent = hasKey
    ? '名前・会社名・口座は、範囲の外に出すか塗りつぶしてから送るのがおすすめ。' +
      (state.provider === 'gemini' ? 'Geminiの無料枠だと、送った画像がGoogleの製品改善に使われるよ' : '')
    : (PROVIDERS.gaku ? '設定 → AI で「がくログのAI」（キーなし・1日5回）を選ぶか、APIキーを入れると使えるよ。' : '設定の「画像読み取り（AI）の設定」でAPIキーを入れると使えるよ。') +
      'キーがなくても下の欄から手入力できる';
  setScanMode('crop');
}

// 給与明細：何枚か選んだら1枚ずつ。読み取って「追加」で保存すると次の写真に進む
let scanQueue = [], scanTotal = 0;
function syncScanQueue() {
  const q = $('#scanQueue');
  q.hidden = scanTotal < 2;
  if (scanTotal < 2) return;
  const n = scanTotal - scanQueue.length;
  q.innerHTML = `${n}/${scanTotal}枚目。` + (scanQueue.length
    ? '保存すると次の写真に進むよ <button type="button" id="scanSkip">この写真を飛ばす</button>'
    : 'これが最後の写真だよ');
}
async function scanNext() {
  const f = scanQueue.shift();
  if (f) await loadScanFile(f);
  syncScanQueue();
}
$('#scanQueue').addEventListener('click', e => { if (e.target.id === 'scanSkip') scanNext(); });
$('#scanFile').onchange = async e => {
  scanQueue = [...e.target.files];
  scanTotal = scanQueue.length;
  await scanNext();
};
async function loadScanFile(f) {
  if (!f) return;
  if (scanUrl) URL.revokeObjectURL(scanUrl);
  scanUrl = URL.createObjectURL(f);
  try {
    scanImg = await loadImg(scanUrl);
  } catch {
    scanImg = null;
    return alert('画像が読めなかった');
  }
  scanCrop = null; scanMasks = []; scanHist = [];
  const s = Math.min(1, 1200 / Math.max(scanImg.width, scanImg.height));
  scanCv.width = Math.round(scanImg.width * s);
  scanCv.height = Math.round(scanImg.height * s);
  $('#scanBox').hidden = false;
  $('#scanStatus').textContent = '';
  drawScan();
}

const rectOf = (a, b) =>
  ({ x: Math.min(a.x, b.x), y: Math.min(a.y, b.y), w: Math.abs(a.x - b.x), h: Math.abs(a.y - b.y) });

// 画面上の位置 → 元の写真の位置
function scanPt(e) {
  const r = scanCv.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width * scanImg.width;
  const y = (e.clientY - r.top) / r.height * scanImg.height;
  return { x: Math.max(0, Math.min(scanImg.width, x)), y: Math.max(0, Math.min(scanImg.height, y)) };
}

function drawScan() {
  if (!scanImg) return;
  const ctx = scanCv.getContext('2d'), k = scanCv.width / scanImg.width;
  const R = r => [r.x * k, r.y * k, r.w * k, r.h * k];
  ctx.drawImage(scanImg, 0, 0, scanCv.width, scanCv.height);
  ctx.fillStyle = '#000';
  for (const m of scanMasks) ctx.fillRect(...R(m));
  const live = scanDrag && rectOf(scanDrag.a, scanDrag.b);
  if (live && scanMode === 'mask') {
    ctx.fillStyle = 'rgba(0,0,0,.6)';
    ctx.fillRect(...R(live));
  }
  const c = live && scanMode === 'crop' ? live : scanCrop;
  if (c) {
    const [x, y, w, h] = R(c), W = scanCv.width, H = scanCv.height;
    ctx.fillStyle = 'rgba(0,0,0,.45)'; // 範囲の外を暗くする
    ctx.fillRect(0, 0, W, y);
    ctx.fillRect(0, y + h, W, H - y - h);
    ctx.fillRect(0, y, x, h);
    ctx.fillRect(x + w, y, W - x - w, h);
    ctx.strokeStyle = '#ffd43b';
    ctx.lineWidth = Math.max(2, W / 250);
    ctx.strokeRect(x, y, w, h);
  }
}

scanCv.addEventListener('pointerdown', e => {
  if (!scanImg) return;
  e.preventDefault();
  scanCv.setPointerCapture(e.pointerId);
  const p = scanPt(e);
  scanDrag = { a: p, b: p };
});
scanCv.addEventListener('pointermove', e => {
  if (!scanDrag) return;
  scanDrag.b = scanPt(e);
  drawScan();
});
scanCv.addEventListener('pointerup', () => {
  if (!scanDrag) return;
  const r = rectOf(scanDrag.a, scanDrag.b);
  scanDrag = null;
  const min = Math.max(scanImg.width, scanImg.height) / 40; // 小さすぎるのはタップの誤爆として無視
  if (r.w >= min && r.h >= min) {
    scanHist.push({ crop: scanCrop, masks: scanMasks.slice() });
    if (scanMode === 'crop') scanCrop = r; else scanMasks.push(r);
  }
  drawScan();
});
scanCv.addEventListener('pointercancel', () => { scanDrag = null; drawScan(); });

$('#scanUndo').onclick = () => {
  const h = scanHist.pop();
  if (!h) return;
  scanCrop = h.crop; scanMasks = h.masks;
  drawScan();
};
$('#scanReset').onclick = () => {
  if (!scanCrop && !scanMasks.length) return;
  scanHist.push({ crop: scanCrop, masks: scanMasks.slice() });
  scanCrop = null; scanMasks = [];
  drawScan();
};

// 選んだ範囲だけ切り出して、塗りつぶしを焼き込んだ画像にする
function scanToBase64(max = 1568) {
  const r = scanCrop || { x: 0, y: 0, w: scanImg.width, h: scanImg.height };
  const s = Math.min(1, max / Math.max(r.w, r.h));
  const cv = document.createElement('canvas');
  cv.width = Math.max(1, Math.round(r.w * s));
  cv.height = Math.max(1, Math.round(r.h * s));
  const ctx = cv.getContext('2d');
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, cv.width, cv.height);
  ctx.drawImage(scanImg, r.x, r.y, r.w, r.h, 0, 0, cv.width, cv.height);
  ctx.fillStyle = '#000';
  for (const m of scanMasks) ctx.fillRect((m.x - r.x) * s, (m.y - r.y) * s, m.w * s, m.h * s);
  return cv.toDataURL('image/jpeg', 0.9).split(',')[1];
}

$('#scanRun').onclick = async () => {
  if (scanRunning || !scanImg) return;
  const st = $('#scanStatus');
  aiReviewReset(st);
  scanRunning = true;
  $('#scanRun').disabled = true;
  aiBegin('#scanRun');
  st.textContent = `読み取り中…（${PROVIDERS[state.provider].label}）`;
  try {
    const txt = await callVision(scanToBase64(), PAY_PROMPT, st);
    const s = txt.indexOf('{'), e = txt.lastIndexOf('}');
    if (s < 0 || e < s) throw new Error('結果がうまく読めなかった。範囲を広げるか、別のモデルで試してみて');
    const d = JSON.parse(txt.slice(s, e + 1));
    const got = [];
    if (isYmd(d.payDate)) { $('#inDate').value = d.payDate; got.push('支給日'); }
    if (typeof d.month === 'string' && /^\d{4}-\d{2}$/.test(d.month)) { $('#inMonth').value = d.month; got.push('何月分'); }
    const g = toYen(d.gross), n = toYen(d.net);
    if (g != null) { $('#inGross').value = g; got.push('総支給'); }
    if (n != null) { $('#inNet').value = n; got.push('手取り'); }
    st.textContent = got.length
      ? `${got.join('・')}を読み取ったよ。下の欄を確認して「${$('#inSave').textContent}」を押してね`
      : '金額が見つからなかった。範囲を変えてもう一回試してみて';
    const extra = {};
    if (!isYmd(d.payDate)) extra.payDate = '支給日が読めず、入力欄の日付をそのままにしたよ';
    if (g == null && n == null) extra.gross = '総支給も手取りも読み取れなかったよ';
    if (g != null && n != null && n > g) extra.net = '手取りが総支給より多くなっているよ';
    aiReviewShow(st, [{ data: d, extra, fields: { payDate: $('#inDate'), month: $('#inMonth'), gross: $('#inGross'), net: $('#inNet') } }]);
  } catch (err) {
    st.textContent = isAbort(err) ? '中止したよ' : 'エラー: ' + friendlyError(err);
  } finally {
    aiEnd('#scanRun');
    scanRunning = false;
    $('#scanRun').disabled = false;
  }
};

/* ===== 「元に戻す」表示 ===== */
// ダイアログの上にも出るように popover にする（使えない端末は今まで通り）
const toastEl = $('#toast');
const canPop = typeof toastEl.showPopover === 'function';
if (canPop) toastEl.popover = 'manual';
function showToastEl() {
  toastEl.hidden = false;
  if (!canPop) return;
  if (toastEl.matches(':popover-open')) toastEl.hidePopover();
  toastEl.showPopover();
}
function hideToastEl() {
  toastEl.hidden = true;
  if (canPop && toastEl.matches(':popover-open')) toastEl.hidePopover();
}

let toastTimer = null, toastUndo = null;
// undo を渡すとボタンが出る（文字は label。ふつうは「元に戻す」）
function toast(msg, undo, label = '元に戻す') {
  $('#toastMsg').textContent = msg;
  toastUndo = undo || null;
  $('#toastUndo').hidden = !undo;
  $('#toastUndo').textContent = label;
  showToastEl();
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { hideToastEl(); toastUndo = null; }, 10000);
}

/* ===== 押せない理由 ===== */
// 条件がそろうまで押せないボタン・チェックは disabled にせず、見た目は今までどおり薄くして、押したら理由を一言出す
// （disabled だと押しても何も起きず、なぜ押せないか分からない。デジタル庁デザインシステムのボタンの決まり）
// why が空なら押せる状態に戻す。読み取り中など、処理の間だけ止めるものは今までどおり disabled
function setWhy(el, why) {
  if (!el) return;
  if (why) { el.setAttribute('aria-disabled', 'true'); el.dataset.why = why; }
  else { el.removeAttribute('aria-disabled'); delete el.dataset.why; }
}
// キーボードで操作しているかどうか：Tab を押したら html.kbd を付け、画面に触れたら外す（フォーカスの枠はこの間だけ）
addEventListener('keydown', e => { if (e.key === 'Tab') document.documentElement.classList.add('kbd'); }, true);
addEventListener('pointerdown', () => document.documentElement.classList.remove('kbd'), true);
const whyOff = el => !!el && (el.disabled || el.getAttribute('aria-disabled') === 'true');
document.addEventListener('click', e => {
  const el = e.target.closest?.('[aria-disabled="true"][data-why]');
  if (!el) return;
  e.preventDefault(); e.stopImmediatePropagation();
  toast(el.dataset.why);
}, true);

// 消す・置き換える操作を取り消せるようにする（直前の1回は端末にも残す）
// 控えに APIキーは入れない（端末に残るコピーを増やさない）。戻すときは今のキーのまま
function snapOf() {
  const { keys, ...rest } = state;
  return JSON.stringify(rest);
}
function restoreSnap(snap) {
  state = normalize({ ...JSON.parse(snap), keys: state.keys });
  applyTheme(state.theme);
  scheduleChanged();
  if ($('#termDlg')?.open) { renderTermList(); renderOffList(); }
  if ($('#incomeDlg')?.open) { resetInForm(); renderJobChips(); renderIncome(); }
}
function withUndo(msg, action) {
  const snap = snapOf();
  try {
    localStorage.setItem('undoSnap', JSON.stringify({ t: Date.now(), msg, snap }));
  } catch (e) {
    console.warn('undoSnap', e); // 容量オーバーでも操作は止めない
  }
  action();
  scheduleChanged();
  toast(msg, () => restoreSnap(snap));
}

// 集中講義の日程を変えたら「期間中」の持ち物を付け直す
$('#courseDlg').addEventListener('close', () => scheduleChanged());
$('#toastUndo').onclick = () => {
  toastUndo?.();
  toastUndo = null;
  hideToastEl();
};
/* ===== 写真から追加（AI読み取りの入口） ===== */
const hasKey = () => aiOk();

const photoDlg = document.createElement('dialog');
photoDlg.id = 'photoDlg';
photoDlg.innerHTML =
  '<div class="dlg">' +
  '<div class="dlgHead"><h2 id="phTitle">写真から追加</h2>' +
  '<button type="button" class="x" id="phX" aria-label="閉じる">×</button></div>' +
  '<div id="phPick">' +
  '<p class="hint" data-keep>何の写真か選んでね。AIが読み取って、確認してから保存するよ</p>' +
  '<button type="button" class="phOpt" data-ph="grid"><b data-ico="course">時間割</b><small>時間割の画像から授業をまとめて登録</small></button>' +
  '<button type="button" class="phOpt" data-ph="pay"><b data-ico="wallet">給与明細</b><small>支給日と金額を読み取って収入に記録</small></button>' +
  '<button type="button" class="phOpt" data-ph="shift"><b data-ico="job">シフト表</b><small>PDFや写真から自分の勤務をカレンダーに追加</small></button>' +
  '</div>' +
  '<div id="phGuide" hidden>' +
  '<p>読み取りには、AIの「APIキー」が1回だけ必要。GoogleのAI Studioなら無料で取れるよ</p>' +
  '<ol class="phSteps">' +
  '<li>「キーを取りに行く」を押して、Googleアカウントでログイン</li>' +
  '<li>APIキーを作るボタンを押して、出てきたキーをコピー</li>' +
  '<li>このアプリに戻って「設定を開く」→ AIの欄に貼り付けて保存</li>' +
  '</ol>' +
  '<p class="hint">キーはこのスマホの中にだけ保存されて、書き出しにも入らないよ。Geminiの無料枠だと、送った画像がGoogleの製品改善に使われる</p>' +
  '<div class="row split">' +
  '<a id="phKey" href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">キーを取りに行く</a>' +
  '<button type="button" class="primary" id="phSet">設定を開く</button>' +
  '</div></div></div>';
document.body.append(photoDlg);

function openPhoto(view = 'pick') {
  $('#phPick').hidden = view !== 'pick';
  $('#phGuide').hidden = view !== 'guide';
  $('#phTitle').textContent = view === 'guide' ? 'AIの準備' : '写真から追加';
  if (!photoDlg.open) photoDlg.showModal();
  photoDlg.scrollTop = 0;
}

// 時間割の読み込み・収入は、キーがないときは案内を出す
const importOpen = $('#importBtn').onclick;
$('#importBtn').onclick = () => hasKey() ? importOpen() : openPhoto('guide');
const incomeOpen = $('#incomeBtn').onclick;
$('#incomeBtn').onclick = () => { incomeOpen(); syncScanGuide(); };

function goPhoto(kind) {
  if (photoDlg.open) photoDlg.close();
  if (kind === 'memo') return openMemo();
  if (kind === 'shift') return openShift();
  if (kind === 'grid') return importOpen();
  $('#incomeBtn').click();
  $('#inScan').open = true;
  setTimeout(() => $('#inScan').scrollIntoView({ block: 'start', behavior: 'smooth' }), 60);
}
function startPhoto(kind) {
  if (!hasKey()) return openPhoto('guide');
  goPhoto(kind);
}

// 収入の画面：キーがなければ「AIの準備」ボタンを出す
function syncScanGuide() {
  let b = $('#scanGuide');
  if (!b) {
    b = document.createElement('button');
    b.type = 'button';
    b.id = 'scanGuide';
    b.dataset.ico = 'camera'; b.textContent = 'AIの準備をする';
    b.onclick = () => openPhoto('guide');
    $('#scanNote').after(b);
  }
  b.hidden = hasKey();
}

photoDlg.addEventListener('click', e => {
  const o = e.target.closest('[data-ph]');
  if (o) startPhoto(o.dataset.ph);
});
$('#phX').onclick = () => photoDlg.close();
$('#phSet').onclick = () => {
  photoDlg.close();
  openSettings();
  $('#aiBox').open = true;
  setTimeout(() => $('#aiBox').scrollIntoView({ block: 'start', behavior: 'smooth' }), 60);
};

/* ===== シフト表の読み取り ===== */
// PDFを画像にするライブラリ（使うときだけ読み込む）
const PDFJS = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/legacy/build/';
let pdfLib = null;
async function loadPdfLib() {
  if (pdfLib) return pdfLib;
  const lib = await import(PDFJS + 'pdf.min.mjs');
  lib.GlobalWorkerOptions.workerSrc = PDFJS + 'pdf.worker.min.mjs';
  return (pdfLib = lib);
}

const shiftPrompt = name => `これはアルバイトのシフト表の画像です（1日分の表のことも、1か月分の表のこともあります）。「${name}」さんの勤務だけを探して、JSON配列だけを出力してください。説明文やコードブロック記号は書かないでください。
形式: [{"month":10,"day":17,"start":"09:30","end":"15:00","place":""}]
ルール:
- 名前の欄が「${name}」と完全に同じものだけを使う。名字だけ同じ別の人（例：「鈴木」と「鈴木大介」）や、似た字の名前は使わない。
- 1日に2回入っている場合（午前と午後の両方など）は、それぞれ別の要素にする。
- monthとdayは、その勤務の日付（表の上の日付や、日付の列）を数字で。年は書かない。
- startとendは勤務の入り・退きの時刻で、24時間表記のHH:MM。休憩や時間数（h）の欄は使わない。
- 「公休」「休み」などの欄に名前があるだけで、時刻がない日は出力しない。
- placeは、その勤務の店舗・場所が書いてあれば20文字以内で、なければ ""（いつもと違う日だけ書いてある表もある）。
- 見つからなければ [] だけを出力する。読み取れない部分を推測で埋めない。
- ほかの人の名前や、行事・メモの欄の内容は出力しない。`;
// 1か月の表用：日付の行と自分の行を別々に書き出してもらい、対応づけはアプリでやる
const gridPrompt = name => `これはアルバイトのシフト表の画像です。名前が縦に並び、日付が横に並んでいます。1つの日付の下に「始業」「終業」の2列があります。1ページに表が2段以上あることもあります。
「${name}」さんの行だけを、次の手順で読んでください。
1. 表の段ごとに、いちばん上の日付の行を左から順にすべて書き出す。勤務がない日も飛ばさない。
2. 同じ段の「${name}」さんの行を左から順に、日付1つにつき [始業, 終業] の組で書き出す。空欄は ["",""]。
3. dates と cells の数は必ず同じにする。
JSONだけを出力してください。説明文やコードブロック記号は書かないでください。
形式: {"blocks":[{"dates":["10/1","10/2"],"cells":[["13:00","22:00"],["",""]]}]}
ルール:
- 名前が「${name}」と完全に同じ行だけを使う。名字だけ同じ別の人は使わない。
- 時刻は24時間表記の HH:MM。読めないセルは推測せず ["",""] にする。
- 日付は「月/日」の数字だけ。曜日は書かない。
- 見つからなければ {"blocks":[]} だけを出力する。`;

// 表の形を自動で見分ける：1回の読み取りで、AIに形を見分けてから、その形の読み方で書き出してもらう（AIに送る回数は増えない）
const autoPrompt = name => `これはアルバイトのシフト表の画像です。まず表の形を見分けてから、「${name}」さんの勤務だけを読んでください。JSONだけを出力してください。説明文やコードブロック記号は書かないでください。
表の形は次のどちらか：
A. 1か月（数週間）の表：名前が縦に並び、日付が横に並んでいる。1つの日付の下に「始業」「終業」の2列があることが多い。
B. それ以外：1日分の表、1週間の表、人ごとに日付と時刻が並んだリストなど。
Aのときは、表の段ごとに、いちばん上の日付の行を左から順にすべて書き出し（勤務がない日も飛ばさない）、同じ段の「${name}」さんの行を左から順に、日付1つにつき [始業, 終業] の組で書き出す（空欄は ["",""]）。dates と cells の数は必ず同じにする。1ページに表が2段以上あることもある。
形式: {"layout":"grid","blocks":[{"dates":["10/1","10/2"],"cells":[["13:00","22:00"],["",""]]}]}
Bのときは、勤務を1つずつ書き出す。
形式: {"layout":"day","shifts":[{"month":10,"day":17,"start":"09:30","end":"15:00","place":""}]}
ルール:
- 名前の欄が「${name}」と完全に同じものだけを使う。名字だけ同じ別の人（例：「鈴木」と「鈴木大介」）や、似た字の名前は使わない。
- 時刻は24時間表記の HH:MM。休憩や時間数（h）の欄は使わない。読めないところは推測で埋めない。
- Aの日付は「月/日」の数字だけ。Bの month と day は、その勤務の日付を数字で。年や曜日は書かない。
- Bで1日に2回入っている場合（午前と午後の両方など）は、それぞれ別の要素にする。「公休」「休み」など時刻がない日は出力しない。
- Bの place は、その勤務の店舗・場所が書いてあれば20文字以内で、なければ ""。
- 見つからなければ {"layout":"day","shifts":[]} だけを出力する。
- ほかの人の名前や、行事・メモの欄の内容は出力しない。`;

// 名前がない表（自分の分だけ個別に送られてくるシフト・LINEのスクショなど）用：全部の勤務を読む
// 何人分も書いてある表だったら multi にして、勤務は返さない（ほかの人のシフトを拾わないように）
const minePrompt = () => `これはアルバイトのシフトが書いてある画像です（1人分だけのシフト表、シフトを知らせるLINEやメールのスクショ、手書きのメモなど）。勤務をすべて書き出して、JSONだけを出力してください。説明文やコードブロック記号は書かないでください。
形式: {"multi":false,"shifts":[{"month":10,"day":17,"start":"09:30","end":"15:00","place":""}]}
ルール:
- 何人もの名前が並んでいて、人ごとにシフトが分かれている表なら、だれのものか分からないので {"multi":true,"shifts":[]} だけを出力する。
- 1日に2回入っている場合（午前と午後の両方など）は、それぞれ別の要素にする。
- monthとdayは、その勤務の日付を数字で。年は書かない。「明日」などしか書いてなくて日付が分からないものは出力しない。
- startとendは勤務の入り・退きの時刻で、24時間表記のHH:MM（「17-22」なら "17:00" と "22:00"）。休憩や時間数（h）の欄は使わない。
- 「休み」「公休」「×」など、時刻がない日は出力しない。
- placeは、その勤務の店舗・場所が書いてあれば20文字以内で、なければ ""（いつもと違う日だけ書いてあることもある）。
- 見つからなければ {"multi":false,"shifts":[]} だけを出力する。読み取れない部分を推測で埋めない。`;

// 日付とセルの数が合わない段は、ずれてる可能性が高いので捨てる
function gridToRows(o) {
  const out = [];
  let bad = 0;
  for (const b of Array.isArray(o?.blocks) ? o.blocks : []) {
    const ds = Array.isArray(b?.dates) ? b.dates : [];
    const cs = Array.isArray(b?.cells) ? b.cells : [];
    if (!ds.length) continue;
    if (ds.length !== cs.length) { bad++; continue; }
    ds.forEach((d, j) => {
      const m = String(d).match(/(\d{1,2})\s*[\/／月]\s*(\d{1,2})/);
      const c = cs[j];
      if (!m || !Array.isArray(c) || !c[0]) return;
      out.push({ month: +m[1], day: +m[2], start: c[0], end: c[1] || '', warnings: aiReviewNotes({ warnings: c[2] }) });
    });
  }
  return { out, bad };
}


const shiftDlg = document.createElement('dialog');
shiftDlg.id = 'shiftDlg';
shiftDlg.innerHTML =
  '<div class="dlg">' +
  '<div class="dlgHead"><h2>シフト表から追加</h2>' +
  '<button type="button" class="x" id="shX" aria-label="閉じる">×</button></div>' +
  '<label>表の中の自分の名前（表に書いてあるとおりに）<input id="shName" placeholder="例：山田" autocomplete="off"></label>' +
  '<p class="hint" id="shNameHint">自分のシフトだけが書いてある表やLINEのスクショなら、名前は空欄でOK（表の形も選ばなくていいよ）</p>' +
  '<label>カレンダーに入れる名前<input id="shJob" placeholder="例：バイト先の名前" list="shJobList" autocomplete="off"></label>' +
  '<datalist id="shJobList"></datalist>' +
  '<label>いつもの場所（なくてもOK）<input id="shPlace" placeholder="例：駅前店" maxlength="60" autocomplete="off"></label>' +
  '<p class="hint">表に場所が書いてない日は、ここの場所をメモに入れるよ</p>' +
  '<label>表の形<select id="shLayout">' +
  '<option value="auto">自動で見分ける（おすすめ）</option>' +
  '<option value="day">1日ごとの表・その他</option>' +
  '<option value="grid">1か月の表（名前が縦、日付が横）</option>' +
  '</select></label>' +
  '<label class="fileBtn">PDF・写真を選ぶ<input type="file" id="shFile" accept="application/pdf,image/*" multiple class="vh"></label>' +
  '<p class="hint">PDFは全ページ、写真は何枚でもまとめて選べるよ</p>' +
  '<div id="shPages" class="shPages"></div>' +
  '<p class="hint" data-keep>チェックしたページは丸ごとAIに送られる（ほかの人の名前も入る）。いらないページはチェックを外してね</p>' +
  '<button type="button" class="primary" id="shRun" aria-disabled="true" data-why="先にPDFか写真を選んでね">読み取る</button>' +
  '<p id="shStatus" class="hint" aria-live="polite"></p>' +
  '<div id="shResult"></div>' +
  '</div>';
document.body.append(shiftDlg);

let shDoc = null, shSrc = [], shRunning = false, shDoneName = '', shRows = [];
const shDone = new Map(); // ページ番号 → 読み取り結果

function openShift() {
  $('#shName').value = state.shiftName || '';
  $('#shJob').value = state.shiftJob || '';
  // 自動ができる前に選んだ形（shiftLayoutV がない）は使わず、自動にする
  $('#shLayout').value = state.shiftLayoutV === 2 && SH_LAYOUT_NAME[state.shiftLayout] ? state.shiftLayout : 'auto';
  $('#shPlace').value = evPlaceDefault($('#shJob').value);
  syncShName();
  const jobs = new Set();
  for (const p of state.evPresets) if (p.kind === 'job' && p.title) jobs.add(p.title);
  for (const x of state.incomes) if (x.job) jobs.add(x.job);
  $('#shJobList').innerHTML = [...jobs].map(v => `<option value="${esc(v)}">`).join('');
  if (!shiftDlg.open) shiftDlg.showModal();
  renderShJobs();
}
$('#shX').onclick = () => shiftDlg.close();
// 名前が空欄のときは「自分の分だけの表」として全部読むので、表の形は使わない
function syncShName() {
  $('#shLayout').disabled = !$('#shName').value.trim();
}
$('#shName').addEventListener('input', syncShName);

function shReset() {
  aiReviewReset($('#shStatus'));
  shDoc?.destroy?.();
  shDoc = null; shSrc = []; shRows = [];
  shDone.clear();
  shCuts.clear();
  $('#shPages').innerHTML = '';
  $('#shResult').innerHTML = '';
  $('#shStatus').textContent = '';
  setWhy($('#shRun'), '先にPDFか写真を選んでね');
  $('#shRun').textContent = '読み取る';
}

function shLoadImg(url) {
  return new Promise((ok, ng) => {
    const img = new Image();
    img.onload = () => ok(img);
    img.onerror = ng;
    img.src = url;
  });
}

// 1ページ分を画像にする（長い辺が max px）
async function shCanvas(src, max) {
  const cv = document.createElement('canvas');
  if (src.n) {
    const page = await shDoc.getPage(src.n);
    const v1 = page.getViewport({ scale: 1 });
    const vp = page.getViewport({ scale: max / Math.max(v1.width, v1.height) });
    cv.width = Math.round(vp.width);
    cv.height = Math.round(vp.height);
    const ctx = cv.getContext('2d');
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, cv.width, cv.height);
    await page.render({ canvasContext: ctx, viewport: vp }).promise;
  } else {
    const url = URL.createObjectURL(src.file);
    try {
      const img = await shLoadImg(url);
      const s = Math.min(1, max / Math.max(img.width, img.height));
      cv.width = Math.round(img.width * s);
      cv.height = Math.round(img.height * s);
      const ctx = cv.getContext('2d');
      ctx.fillStyle = '#fff';
      ctx.fillRect(0, 0, cv.width, cv.height);
      ctx.drawImage(img, 0, 0, cv.width, cv.height);
    } finally {
      URL.revokeObjectURL(url);
    }
  }
  return cv;
}

async function renderShPages() {
  const box = $('#shPages');
  box.innerHTML = shSrc.map((_, i) =>
    `<div class="shItem"><label class="shPage"><input type="checkbox" data-shp="${i}" checked><span>${i + 1}</span></label>` +
    `<button type="button" class="shCutBtn" data-shcut="${i}">✂ 海苔</button></div>`).join('');
  for (const [i, s] of shSrc.entries()) {
    const cv = await shCanvas(s, 160);
    box.children[i]?.querySelector('label')?.prepend(cv);
  }
}

$('#shFile').onchange = async e => {
  const files = [...e.target.files];
  e.target.value = '';
  if (!files.length) return;
  shReset();
  const st = $('#shStatus');
  try {
    const pdf = files.find(f => f.type === 'application/pdf' || /\.pdf$/i.test(f.name));
    if (pdf) {
      st.textContent = 'PDFを開いてる…';
      const lib = await loadPdfLib();
      shDoc = await lib.getDocument({ data: await pdf.arrayBuffer() }).promise;
      for (let n = 1; n <= shDoc.numPages; n++) shSrc.push({ n });
    } else {
      for (const f of files) shSrc.push({ file: f });
    }
    st.textContent = '準備中…';
    await renderShPages();
    st.textContent = `${shSrc.length}ページ。読み取るページにチェックを入れてね`;
    setWhy($('#shRun'), '');
  } catch (err) {
    shReset();
    st.textContent = 'ファイルが開けなかった：' + (err?.message || err);
  }
};

// 年は書いてないので、今日にいちばん近い年にする
function shYmd(m, d) {
  m = +m; d = +d;
  if (!(m >= 1 && m <= 12 && d >= 1 && d <= 31)) return '';
  const now = new Date(), y0 = now.getFullYear();
  let best = null;
  for (const y of [y0 - 1, y0, y0 + 1]) {
    const dt = new Date(y, m - 1, d);
    if (dt.getMonth() !== m - 1) continue;
    if (!best || Math.abs(dt - now) < Math.abs(best - now)) best = dt;
  }
  return best ? ymd(best) : '';
}
// 「9:30」「25:00」なども HH:MM に
function shTime(v) {
  const m = String(v || '').trim().match(/^(\d{1,2})[:：](\d{2})$/);
  if (!m || +m[1] > 47 || +m[2] > 59) return '';
  return `${pad(+m[1] % 24)}:${m[2]}`;
}

$('#shRun').onclick = async () => {
  if (shRunning) return;
  const name = $('#shName').value.trim();
  if (!hasKey()) return openPhoto('guide');
  const layout = $('#shLayout').value;
  const mine = !name; // 名前なし＝自分の分だけの表
  const grid = !mine && layout === 'grid';
  const auto = !mine && layout === 'auto';
  state.shiftName = name;
  state.shiftJob = $('#shJob').value.trim();
  state.shiftLayout = layout;
  state.shiftLayoutV = 2;
  rememberShift(state.shiftJob, name, layout);
  save();
  // 名前か表の形が変わったら、読み取り済みのページもやり直す
  const doneKey = mine ? '|mine' : name + '|' + layout;
  if (doneKey !== shDoneName) { shDone.clear(); shDoneName = doneKey; }

  const todo = [...document.querySelectorAll('#shPages [data-shp]:checked')]
    .map(x => +x.dataset.shp).filter(i => !shDone.has(i));
  if (!todo.length) return showShRows();

  const st = $('#shStatus');
  let bad = 0, multi = 0;
  const seen = new Set(); // 自動で見分けた表の形
  shRunning = true;
  $('#shRun').disabled = true;
  aiBegin('#shRun');
  try {
    for (const [k, i] of todo.entries()) {
      if (k > 0) await aiSleep(4000); // 回数制限にかからないように間をあける
      st.textContent = `読み取り中… ${k + 1}/${todo.length}（${i + 1}ページ目）`;
      st.dataset.aiPage = String(i + 1);
      const cv = await shCut(i, grid || auto ? 2400 : 1800);
      const b64 = cv.toDataURL('image/jpeg', 0.9).split(',')[1];
      cv.width = cv.height = 0;
      const txt = await callVision(b64, mine ? minePrompt() : grid ? gridPrompt(name) : auto ? autoPrompt(name) : shiftPrompt(name), st);
      const [open, close] = grid || mine || auto ? ['{', '}'] : ['[', ']'];
      let s = txt.indexOf(open), e = txt.lastIndexOf(close);
      // 自動のとき、AIが [ ... ] だけで返してきても読む
      if (auto && txt.indexOf('[') >= 0 && (s < 0 || txt.indexOf('[') < s)) { s = txt.indexOf('['); e = txt.lastIndexOf(']'); }
      if (s < 0 || e < s) throw new Error(`${i + 1}ページ目の結果がうまく読めなかった`);
      const json = JSON.parse(txt.slice(s, e + 1));
      if (mine) {
        if (json?.multi === true) multi++;
        shDone.set(i, json?.multi === true ? [] : Array.isArray(json?.shifts) ? json.shifts : []);
      } else if (grid || (auto && (json?.layout === 'grid' || Array.isArray(json?.blocks)))) {
        const g = gridToRows(json);
        bad += g.bad;
        shDone.set(i, g.out);
        if (auto) seen.add('grid');
      } else if (auto) {
        shDone.set(i, Array.isArray(json?.shifts) ? json.shifts : Array.isArray(json) ? json : []);
        seen.add('day');
      } else {
        shDone.set(i, json);
      }
      showShRows();
    }
    st.textContent = multi
      ? `何人分も書いてある表${multi > 1 ? `が${multi}ページ` : ''}だったよ。上に表の中の自分の名前を入れて、もう一回読み取ってね`
      : bad
      ? `読み取り終わったよ。ただ${bad}段は日付と時刻の数が合わなかったから飛ばした。下を確認してね`
      : `読み取り終わったよ${seen.size === 1 ? `（${seen.has('grid') ? '1か月の表' : '1日ごとの表'}として読んだよ）` : ''}。下を確認して追加してね`;
    $('#shRun').textContent = '読み取る';
  } catch (err) {
    st.textContent = isAbort(err)
      ? `中止したよ（${shDone.size}ページ分は読めてる。もう一回押すと続きから）`
      : `エラー: ${friendlyError(err)}（${shDone.size}ページ分は読めてる。もう一回押すと続きから）`;
    $('#shRun').textContent = '続きから読み取る';
  } finally {
    aiEnd('#shRun');
    shRunning = false;
    $('#shRun').disabled = false;
    showShRows();
  }
};

const SH_JOIN_GAP = 15; // 分
function showShRows() {
  const map = new Map();
  let omitted = 0;
  for (const [page, arr] of shDone) for (const r of Array.isArray(arr) ? arr : []) {
    const date = shYmd(r?.month, r?.day), start = shTime(r?.start), end = shTime(r?.end);
    if (!date || !start) { omitted++; continue; }
    const k = `${date} ${start}`;
    r._reviewChecked ||= [];
    if (!map.has(k)) map.set(k, { date, start, end, page, _page: page + 1, place: String(r?.place || '').trim().slice(0, 60), _review: aiReviewNotes(r), _reviewChecked: r._reviewChecked });
  }
  // 同じ日で、終わりと次の始まりがつながってる勤務は1つにする。
  // 「まとめる」がオンなら、塾のコマみたいに間が SH_JOIN_GAP 分以内の勤務（17:00-17:50、18:00-18:50 など）もつなげる
  const list = [...map.values()].sort((a, b) => (a.date + a.start).localeCompare(b.date + b.start));
  const gap = state.shiftJoin ? SH_JOIN_GAP : 0;
  shRows = [];
  for (const r of list) {
    const p = shRows[shRows.length - 1];
    const d = p && p.date === r.date && p.end ? toMin(r.start) - toMin(p.end) : -1;
    if (d >= 0 && d <= gap) { p.end = r.end || p.end; p.n++; p.place ||= r.place; p._review = { ...p._review, ...r._review }; }
    else shRows.push({ ...r, on: true, n: 1 });
  }
  // 間があいてるコマがあるときだけ「まとめる」のチェックを出す（ぴったり続いてるのはいつもつなげる）
  const canJoin = list.some((r, i) => {
    const q = list[i + 1], d = q && q.date === r.date && r.end ? toMin(q.start) - toMin(r.end) : -1;
    return d > 0 && d <= SH_JOIN_GAP;
  });
  $('#shResult').innerHTML = shRows.length
    ? (canJoin ? `<label class="inline shJoin"><input type="checkbox" id="shJoin"${state.shiftJoin ? ' checked' : ''}> 続いてるコマは1つにまとめる（間が${SH_JOIN_GAP}分以内）</label>` : '') +
      '<ul class="shList">' + shRows.map((r, i) =>
        `<li><label class="shDay"><input type="checkbox" data-shr="${i}" checked>${md(parseYmd(r.date))}</label>` +
        `<input type="date" data-shdate="${i}" value="${r.date}" aria-label="勤務日">` +
        `<input type="time" data-sht="${i}" data-k="start" value="${r.start}" aria-label="入り">〜` +
        `<input type="time" data-sht="${i}" data-k="end" value="${r.end}" aria-label="退き">` +
        (r.n > 1 ? `<small class="muted">${r.n}コマ</small>` : '') +
        // 表に場所が書いてあった日だけ出す（ない日は「いつもの場所」）
        (r.place ? `<input class="shPlace" data-shpl="${i}" value="${esc(r.place)}" maxlength="60" aria-label="場所">` : '') + '</li>').join('') +
      '</ul>' +
      `<button type="button" class="primary" id="shAdd">${shRows.length}件をカレンダーに追加</button>`
    : shDone.size
      ? `<p class="muted">${shDoneName === '|mine' ? '勤務が見つからなかった。何人分も書いてある表なら、自分の名前を入れてね' : '勤務が見つからなかった。名前が表の書き方と同じか確認してね'}</p>`
      : '';
  aiReviewShow($('#shStatus'), shRows.map((r, i) => {
    const li = $('#shResult').querySelectorAll('.shList li')[i];
    const extra = {};
    if (r.end && toMin(r.end) <= toMin(r.start)) extra.end = '終了が開始より前か同じだよ。日付をまたぐ勤務か確認してね';
    return { data: r, extra, fields: { date: li.querySelector('[data-shdate]'), start: li.querySelector('[data-k="start"]'), end: li.querySelector('[data-k="end"]'), place: li.querySelector('[data-shpl]') } };
  }), omitted ? `日付や開始時刻が読めず、一覧に出せなかった勤務が${omitted}件あるよ。元画像も確認してね` : '');
}

$('#shResult').addEventListener('change', e => {
  const t = e.target;
  if (t.id === 'shJoin') { state.shiftJoin = t.checked; save(); return showShRows(); }
  if (t.dataset.shr != null) shRows[+t.dataset.shr].on = t.checked;
  if (t.dataset.sht != null) shRows[+t.dataset.sht][t.dataset.k] = t.value;
  if (t.dataset.shdate != null) shRows[+t.dataset.shdate].date = t.value;
  if (t.dataset.shpl != null) shRows[+t.dataset.shpl].place = t.value.trim();
  const n = shRows.filter(r => r.on && r.start).length;
  if ($('#shAdd')) $('#shAdd').textContent = `${n}件をカレンダーに追加`;
});

$('#shResult').addEventListener('click', async e => {
  if (e.target.id !== 'shAdd') return;
  const btn = e.target;
  const title = $('#shJob').value.trim();
  state.shiftJob = title;
  setEvPlace(title, $('#shPlace').value);
  const picks = shRows.filter(r => r.on && r.start);
  if (!picks.length) return alert('追加する勤務を選んでね');
  if (picks.some(r => !isYmd(r.date))) return alert('勤務日を入れるか、その勤務のチェックを外してね');
  // 同じ日・同じ名前・同じ時刻のバイトは二重に入れない
  const findDup = r => state.events.find(x => x.date === r.date && x.kind === 'job' &&
    x.title === title && x.start === r.start && x.end === r.end);
  const add = picks.filter(r => !findDup(r)), skipped = picks.length - add.length;

  // 読み取ったページの画像を保存（あとでカレンダーから見る用）
  btn.disabled = true;
  btn.textContent = 'シフト表を保存中…';
  const pages = new Map(); // ページ番号 → 画像ID
  try {
    for (const p of new Set(picks.map(r => r.page))) {
      if (p == null || !shSrc[p]) continue;
      const cv = await shCanvas(shSrc[p], 2400);
      const blob = await cvBlob(cv);
      cv.width = cv.height = 0;
      if (!blob) continue;
      const id = 'sh-' + uid();
      await imgPut(id, blob);
      pages.set(p, id);
    }
  } catch { /* 画像が保存できなくても予定は入れる */ }
  btn.disabled = false;
  btn.textContent = `${shRows.length}件をカレンダーに追加`;

  if (!add.length && !pages.size) return alert('全部もうカレンダーに入ってるよ');
  shiftDlg.close();
  shReset(); // 次に開いたとき、同じシフトをまた追加しないように
  $('#shFile').value = '';
  const msg = add.length
    ? `${add.length}件のシフトを追加したよ` + (skipped ? `（${skipped}件は入ってたので飛ばした）` : '')
    : `入ってた${skipped}件にシフト表をつけたよ`;
  withUndo(msg, () => {
    for (const r of picks) {
      const img = pages.get(r.page) || '';
      const old = findDup(r);
      if (old) { if (img) old.img = img; continue; } // 入ってた予定には画像だけつける
      const ev = { id: uid(), date: r.date, kind: 'job', title, start: r.start, end: r.end };
      if (img) ev.img = img;
      const place = r.place || evPlaceDefault(title); // 表に書いてなければ、いつもの場所
      if (place) ev.memo = memoWithPlace('', place);
      state.events.push(ev);
    }
    if (title) rememberPreset({ title, kind: 'job', start: '', end: '' });
  });
});

/* ===== シフト表：海苔で切って詰める ===== */
const shCuts = new Map(); // ページ番号 → [{d:'h'|'v', a, b}]（0〜1の割合）
const cutDlg = document.createElement('dialog');
cutDlg.id = 'cutDlg';
cutDlg.innerHTML =
  '<div class="dlg">' +
  '<div class="dlgHead"><h2 id="cutTitle">海苔で隠す</h2>' +
  '<button type="button" class="x" id="cutX" aria-label="閉じる">×</button></div>' +
  '<p class="hint">なぞった帯は切り取って、残りをくっつけて送るよ。日付の行と名前の列、自分の行は残してね。２本指で拡大できるよ</p>' +
  '<div class="row cutModes"><button type="button" id="cutH" class="on">横の海苔</button>' +
  '<button type="button" id="cutV">縦の海苔</button></div>' +
  '<div id="cutWrap"><canvas id="cutCv"></canvas></div>' +
  '<div class="row cutTools"><button type="button" id="cutUndo">1つ戻す</button>' +
  '<button type="button" id="cutClear">全部消す</button>' +
  '<button type="button" id="cutAll">ほかのページにも同じ海苔</button>' +
  '<button type="button" id="cutZoom" hidden>等倍に戻す</button></div>' +
  '<p class="hint" id="cutInfo"></p>' +
  '<button type="button" class="primary" id="cutDone">できた</button>' +
  '</div>';
document.body.append(cutDlg);

let cutIdx = -1, cutBase = null, cutMode = 'h', cutDrag = null;

// 海苔を除いて残る区間（0〜1）
function keptRanges(cuts, d) {
  const bs = cuts.filter(c => c.d === d).map(c => [c.a, c.b]).sort((x, y) => x[0] - y[0]);
  const out = [];
  let p = 0;
  for (const [a, b] of bs) {
    if (a > p) out.push([p, a]);
    p = Math.max(p, b);
  }
  if (p < 1) out.push([p, 1]);
  return out.filter(([a, b]) => b - a > 0.001);
}
function keptSize(i) {
  const cuts = shCuts.get(i) || [];
  const len = r => r.reduce((s, [a, b]) => s + b - a, 0);
  return { fx: len(keptRanges(cuts, 'v')), fy: len(keptRanges(cuts, 'h')) };
}

// 海苔を抜いて詰めた画像。残りが max くらいになるよう、元は大きめに描く
async function shCut(i, max) {
  const cuts = shCuts.get(i) || [];
  if (!cuts.length) return shCanvas(shSrc[i], max);
  const { fx, fy } = keptSize(i);
  if (fx <= 0 || fy <= 0) throw new Error(`${i + 1}ページ目が全部海苔で隠れてる`);
  const t = await shCanvas(shSrc[i], 100); // 縦横比を知るため
  const L = Math.max(t.width, t.height), aw = t.width / L, ah = t.height / L;
  t.width = t.height = 0;
  // iPhoneの画像サイズ上限を超えないように
  const M = Math.min(max / Math.max(aw * fx, ah * fy), Math.sqrt(14e6 / (aw * ah)), 8000);
  const src = await shCanvas(shSrc[i], M);
  const W = src.width, H = src.height;
  const px = keptRanges(cuts, 'v').map(([a, b]) => [Math.round(a * W), Math.round(b * W)]);
  const py = keptRanges(cuts, 'h').map(([a, b]) => [Math.round(a * H), Math.round(b * H)]);
  const out = document.createElement('canvas');
  out.width = px.reduce((s, [a, b]) => s + b - a, 0);
  out.height = py.reduce((s, [a, b]) => s + b - a, 0);
  const ctx = out.getContext('2d');
  let oy = 0;
  for (const [y0, y1] of py) {
    let ox = 0;
    for (const [x0, x1] of px) {
      ctx.drawImage(src, x0, y0, x1 - x0, y1 - y0, ox, oy, x1 - x0, y1 - y0);
      ox += x1 - x0;
    }
    oy += y1 - y0;
  }
  src.width = src.height = 0;
  return out;
}

function syncCutBtn(i) {
  const b = document.querySelector(`[data-shcut="${i}"]`);
  const n = (shCuts.get(i) || []).length;
  if (b) b.textContent = n ? `✂ 海苔${n}` : '✂ 海苔';
}

function drawCut() {
  const cv = $('#cutCv'), ctx = cv.getContext('2d');
  if (!cutBase) return;
  ctx.drawImage(cutBase, 0, 0);
  ctx.fillStyle = 'rgba(0,0,0,.8)';
  const bands = [...(shCuts.get(cutIdx) || [])];
  if (cutDrag) bands.push(cutDrag);
  for (const c of bands) {
    if (c.d === 'h') ctx.fillRect(0, c.a * cv.height, cv.width, (c.b - c.a) * cv.height);
    else ctx.fillRect(c.a * cv.width, 0, (c.b - c.a) * cv.width, cv.height);
  }
  const n = (shCuts.get(cutIdx) || []).length;
  const k = keptSize(cutIdx);
  $('#cutInfo').textContent = n
    ? `海苔${n}本・残るのは横${Math.round(k.fx * 100)}%×縦${Math.round(k.fy * 100)}%`
    : 'まだ海苔はないよ';
}

async function openCut(i) {
  cutIdx = i;
  $('#cutTitle').textContent = `${i + 1}ページ目を海苔で隠す`;
  cutBase = await shCanvas(shSrc[i], 2000);
  const cv = $('#cutCv');
  cv.width = cutBase.width;
  cv.height = cutBase.height;
  if (!cutDlg.open) cutDlg.showModal();
  fitCut();
  drawCut();
}

$('#shPages').addEventListener('click', e => {
  const b = e.target.closest('[data-shcut]');
  if (b) openCut(+b.dataset.shcut);
});

const setCutMode = m => {
  cutMode = m;
  $('#cutH').classList.toggle('on', m === 'h');
  $('#cutV').classList.toggle('on', m === 'v');
};
$('#cutH').onclick = () => setCutMode('h');
$('#cutV').onclick = () => setCutMode('v');

const clamp01 = v => Math.min(1, Math.max(0, v));
function cutPos(e) {
  const r = $('#cutCv').getBoundingClientRect();
  return clamp01(cutMode === 'h' ? (e.clientY - r.top) / r.height : (e.clientX - r.left) / r.width);
}
// 拡大：2本指でつまむ。1本指は海苔
const cutWrap = $('#cutWrap');
const cutPts = new Map();
let zs = 1, zx = 0, zy = 0, cutPinch = null;

function applyZoom() {
  const w = cutWrap.clientWidth, h = cutWrap.clientHeight;
  zs = Math.min(6, Math.max(1, zs));
  zx = Math.min(0, Math.max(w - w * zs, zx));
  zy = Math.min(0, Math.max(h - h * zs, zy));
  $('#cutCv').style.transform = `translate(${zx}px, ${zy}px) scale(${zs})`;
  $('#cutZoom').hidden = zs === 1;
}
function resetZoom() { zs = 1; zx = zy = 0; applyZoom(); }

// 画面に収まる大きさにそろえる
function fitCut() {
  const cv = $('#cutCv'), pe = cutWrap.parentElement, cs = getComputedStyle(pe);
  const mw = pe.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
  const s = Math.min(mw / cv.width, innerHeight * 0.6 / cv.height);
  cutWrap.style.width = cv.style.width = Math.floor(cv.width * s) + 'px';
  cutWrap.style.height = cv.style.height = Math.floor(cv.height * s) + 'px';
  resetZoom();
}

const pinchInfo = () => {
  const [p, q] = [...cutPts.values()];
  return { d: Math.hypot(p.x - q.x, p.y - q.y) || 1, x: (p.x + q.x) / 2, y: (p.y + q.y) / 2 };
};

cutWrap.addEventListener('pointerdown', e => {
  e.preventDefault();
  cutWrap.setPointerCapture(e.pointerId);
  cutPts.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (cutPts.size === 2) {
    cutDrag = null; // 引きかけの海苔は取り消す
    cutPinch = { ...pinchInfo(), zs, zx, zy };
    drawCut();
    return;
  }
  if (cutPts.size > 2 || cutPinch) return;
  const p = cutPos(e);
  cutDrag = { d: cutMode, a: p, b: p, s: p };
  drawCut();
});

cutWrap.addEventListener('pointermove', e => {
  if (!cutPts.has(e.pointerId)) return;
  cutPts.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (cutPinch) {
    if (cutPts.size < 2) return;
    const r = cutWrap.getBoundingClientRect(), n = pinchInfo(), s = cutPinch;
    const ns = Math.min(6, Math.max(1, s.zs * n.d / s.d));
    // つまみ始めた点が指の真ん中に来続けるように
    const u = (s.x - r.left - s.zx) / s.zs, v = (s.y - r.top - s.zy) / s.zs;
    zs = ns;
    zx = n.x - r.left - u * ns;
    zy = n.y - r.top - v * ns;
    applyZoom();
    return;
  }
  if (!cutDrag) return;
  const p = cutPos(e);
  cutDrag.a = Math.min(cutDrag.s, p);
  cutDrag.b = Math.max(cutDrag.s, p);
  drawCut();
});

function cutUp(e, commit) {
  cutPts.delete(e.pointerId);
  // つまんだあとは、指が全部離れるまで海苔を引かない
  if (cutPinch) { if (!cutPts.size) cutPinch = null; return; }
  if (!cutDrag) return;
  const { d, a, b } = cutDrag;
  cutDrag = null;
  if (commit && b - a > 0.005) {
    shCuts.set(cutIdx, [...(shCuts.get(cutIdx) || []), { d, a, b }]);
    shDone.delete(cutIdx);
    syncCutBtn(cutIdx);
  }
  drawCut();
}
cutWrap.addEventListener('pointerup', e => cutUp(e, true));
cutWrap.addEventListener('pointercancel', e => cutUp(e, false));
$('#cutZoom').onclick = resetZoom;

$('#cutUndo').onclick = () => {
  const cs = (shCuts.get(cutIdx) || []).slice(0, -1);
  if (cs.length) shCuts.set(cutIdx, cs); else shCuts.delete(cutIdx);
  shDone.delete(cutIdx);
  syncCutBtn(cutIdx);
  drawCut();
};
$('#cutClear').onclick = () => {
  shCuts.delete(cutIdx);
  shDone.delete(cutIdx);
  syncCutBtn(cutIdx);
  drawCut();
};
$('#cutAll').onclick = () => {
  const cs = shCuts.get(cutIdx) || [];
  if (!cs.length) return alert('先にこのページに海苔を引いてね');
  if (!confirm('ほかのページも全部この海苔にする？（今ある海苔は上書き）')) return;
  shSrc.forEach((_, i) => {
    shCuts.set(i, cs.map(c => ({ ...c })));
    shDone.delete(i);
    syncCutBtn(i);
  });
  toast('全ページに同じ海苔を引いたよ');
};
const closeCut = () => {
  cutDrag = null;
  if (cutBase) cutBase.width = cutBase.height = 0;
  cutBase = null;
  cutDlg.close();
};
$('#cutX').onclick = closeCut;
$('#cutDone').onclick = closeCut;

/* ===== 収入の見込み（シフトから） ===== */
const fcBox = document.createElement('div');
fcBox.id = 'inForecast';
$('#inSummary').before(fcBox);
let fcOffset = 0, fcNames = [];

// 勤務の長さ（分）と、そのうち22時〜翌5時の分
function shiftMin(e) {
  const s = toMin(e.start), e0 = toMin(e.end);
  if (s == null || e0 == null) return null;
  const en = e0 <= s ? e0 + 1440 : e0;
  let night = 0;
  for (let m = s; m < en; m++) {
    const h = m % 1440;
    if (h >= 1320 || h < 300) night++;
  }
  return { total: en - s, night };
}
const hrs = m => `${Math.round(m / 6) / 10}時間`;

function renderForecast() {
  const now = new Date();
  const d0 = new Date(now.getFullYear(), now.getMonth() + fcOffset, 1);
  const key = `${d0.getFullYear()}-${String(d0.getMonth() + 1).padStart(2, '0')}`;
  const by = new Map();
  for (const e of state.events) {
    if (e.kind !== 'job' || !e.date.startsWith(key)) continue;
    const name = e.title || 'バイト';
    const r = by.get(name) || { n: 0, min: 0, pay: 0, noTime: 0 };
    by.set(name, r);
    const t = shiftMin(e);
    if (!t) { r.noTime++; continue; }
    const wg = state.wages[name] || {};
    const work = Math.max(0, t.total - (t.total > 360 ? (wg.brk || 0) : 0));
    const night = Math.min(t.night, work);
    r.n++; r.min += work;
    if (wg.w != null) r.pay += wg.w * (work - night) / 60 + wg.w * 1.25 * night / 60;
  }
  fcNames = [...by.keys()];
  const known = fcNames.filter(k => state.wages[k]?.w != null);
  const total = known.reduce((a, k) => a + by.get(k).pay, 0);
  const head =
    `<div class="fcHead calNav"><button type="button" id="fcPrev" aria-label="前の月">‹</button>` +
    `<b>${d0.getMonth() + 1}月の見込み</b>` +
    `<button type="button" id="fcNext" aria-label="次の月">›</button></div>`;
  if (!fcNames.length) {
    fcBox.innerHTML = head + '<p class="hint" data-keep>この月のバイト予定はまだないよ。カレンダーに入れるかシフト表を読み取ると、ここに見込みが出るよ</p>';
    return;
  }
  fcBox.innerHTML = head +
    `<p class="inTotal">${known.length ? yen(total) : '—'}<small>${fcOffset < 0 ? '働いた分' : '予定どおり働いたら'}</small></p>` +
    (known.length < fcNames.length ? '<p class="hint" data-keep>時給が未入力のバイトは合計に入ってないよ</p>' : '') +
    '<ul class="fcList">' + fcNames.map((k, i) => {
      const r = by.get(k), wg = state.wages[k] || {};
      return `<li><div class="fcRow"><span>${esc(k)}<small> ${r.n}回・${hrs(r.min)}</small></span>` +
        `<b>${wg.w != null ? yen(r.pay) : '時給を入れてね'}</b></div>` +
        (r.noTime ? `<p class="hint" data-keep>時刻のない予定${r.noTime}件は数えてないよ</p>` : '') +
        `<div class="fcIn"><label>時給<input type="number" inputmode="numeric" min="0" data-fw="${i}" value="${wg.w ?? ''}">円</label>` +
        `<label>休憩<input type="number" inputmode="numeric" min="0" data-fb="${i}" value="${wg.brk || ''}">分</label></div></li>`;
    }).join('') + '</ul>' +
    '<p class="hint">22〜5時は25%増しで計算。休憩は6時間を超えた日だけ引くよ。交通費や残業代は入ってないよ</p>';
}

fcBox.addEventListener('click', e => {
  if (e.target.id === 'fcPrev') { fcOffset--; renderForecast(); }
  if (e.target.id === 'fcNext') { fcOffset++; renderForecast(); }
});
fcBox.addEventListener('change', e => {
  const i = e.target.dataset.fw ?? e.target.dataset.fb;
  if (i == null) return;
  const k = fcNames[+i];
  const wg = state.wages[k] || { w: null, brk: 0 };
  if (e.target.dataset.fw != null) wg.w = toYen(e.target.value) ?? null;
  else wg.brk = Math.min(Math.max(Math.round(Number(e.target.value) || 0), 0), 180);
  if (wg.w == null && !wg.brk) delete state.wages[k];
  else state.wages[k] = wg;
  save(); renderForecast();
});
// 収入画面を開いたら今月に戻す
$('#incomeBtn').addEventListener('click', () => { fcOffset = 0; renderForecast(); });

/* ===== シフト表の画像（IndexedDBに保存） ===== */
let imgDbP = null;
function imgDb() {
  return imgDbP ??= new Promise((ok, ng) => {
    const r = indexedDB.open('gakulog-img', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('shift');
    r.onsuccess = () => ok(r.result);
    r.onerror = () => { imgDbP = null; ng(r.error); };
  });
}
async function imgTx(mode, fn) {
  const db = await imgDb();
  return new Promise((ok, ng) => {
    const tx = db.transaction('shift', mode);
    const req = fn(tx.objectStore('shift'));
    tx.oncomplete = () => ok(req?.result);
    tx.onerror = tx.onabort = () => ng(tx.error);
  });
}
const imgPut = (id, blob) => imgTx('readwrite', s => s.put(blob, id));
const imgGet0 = id => imgTx('readonly', s => s.get(id));
// 手元になければ、同期してるドライブから取ってきて置いておく
const imgGet = async id => {
  const b = await imgGet0(id);
  if (b) return b;
  const r = await window.gdPic?.(id).catch(() => null);
  if (r) await imgPut(id, r).catch(() => {});
  return r || undefined;
};
const imgKeys = () => imgTx('readonly', s => s.getAllKeys());
const imgDel = id => imgTx('readwrite', s => s.delete(id));
const cvBlob = cv => new Promise(r => cv.toBlob(r, 'image/jpeg', 0.85));

// 見る画面
const imgDlg = document.createElement('dialog');
imgDlg.id = 'imgDlg';
imgDlg.innerHTML =
  '<div class="dlg">' +
  '<div class="dlgHead"><h2 id="imgTitle" tabindex="-1" autofocus>シフト表</h2>' +
  '<button type="button" class="x big" id="imgX" aria-label="閉じる">×</button></div>' +
  '<div class="row end"><button type="button" id="imgOut" aria-label="縮小">−</button>' +
  '<button type="button" id="imgIn" aria-label="拡大">＋</button></div>' +
  '<div id="imgWrap"><img id="imgView" alt="シフト表"></div>' +
  '</div>';
document.body.append(imgDlg);

let imgUrl = '', imgZoom = 1;
function setImgZoom(z) {
  imgZoom = Math.min(4, Math.max(1, z));
  $('#imgView').style.width = `${imgZoom * 100}%`;
  $('#imgOut').disabled = imgZoom <= 1;
  $('#imgIn').disabled = imgZoom >= 4;
}
async function openShiftImg(id, label) {
  let blob = null;
  try { blob = await imgGet(id); } catch {}
  if (!blob) return alert('シフト表の画像が見つからなかった。バックアップから戻した予定には画像は入ってないよ');
  if (imgUrl) URL.revokeObjectURL(imgUrl);
  imgUrl = URL.createObjectURL(blob);
  $('#imgView').src = imgUrl;
  $('#imgTitle').textContent = label || 'シフト表';
  setImgZoom(1);
  $('#imgWrap').scrollTo(0, 0);
  imgDlg.showModal();
}
$('#imgIn').onclick = () => setImgZoom(imgZoom + 1);
$('#imgOut').onclick = () => setImgZoom(imgZoom - 1);
$('#imgX').onclick = () => imgDlg.close();
imgDlg.addEventListener('close', () => {
  $('#imgView').removeAttribute('src');
  if (imgUrl) { URL.revokeObjectURL(imgUrl); imgUrl = ''; }
});

// どの予定にも使われてない画像を消す（起動して少したってから）
async function cleanShiftImgs() {
  try {
    const used = new Set(state.events.map(e => e.img).filter(Boolean).concat('wall', state.wall?.img || ''));
    for (const k of await imgKeys()) if (!used.has(k)) await imgDel(k);
  } catch {}
}
setTimeout(cleanShiftImgs, 10000);

/* ===== カレンダー書き出し（.ics） ===== */
const icsDate = d => ymd(d).replace(/-/g, '');
const icsEsc = s => String(s)
  .replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');

// 1行75バイトまでのルールに合わせて折り返す
function icsFold(line) {
  const enc = new TextEncoder(), out = [];
  let cur = '', size = 0;
  for (const ch of line) {
    const n = enc.encode(ch).length;
    if (size + n > (out.length ? 74 : 75)) { out.push(cur); cur = ''; size = 0; }
    cur += ch; size += n;
  }
  out.push(cur);
  return out.join('\r\n ');
}

// 終日の予定。通知は前日21時（当日0時の3時間前）
function icsEvent(uid, date, title, desc, stamp, seq) {
  return [
    'BEGIN:VEVENT',
    `UID:${uid}@gakulog`,
    `DTSTAMP:${stamp}`,
    `SEQUENCE:${seq}`,
    `DTSTART;VALUE=DATE:${icsDate(date)}`,
    `DTEND;VALUE=DATE:${icsDate(addDays(date, 1))}`,
    `SUMMARY:${icsEsc(title)}`,
    desc ? `DESCRIPTION:${icsEsc(desc)}` : '',
    'BEGIN:VALARM',
    'ACTION:DISPLAY',
    `DESCRIPTION:${icsEsc(title)}`,
    'TRIGGER:-PT3H',
    'END:VALARM',
    'END:VEVENT'
  ].filter(Boolean);
}

// 持ち物を書き出す日数：学期の終わりまで（終了日がなければ120日、最大200日）
function icsDays(t, today) {
  const e = t.end ? parseYmd(t.end) : null;
  if (!e) return SEARCH_DAYS;
  const n = Math.round((e - today) / 86400000) + 1;
  return Math.min(200, Math.max(0, n));
}

function buildIcs() {
  const t = term(), lines = [];
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
  const seq = Math.floor(Date.now() / 60000);
  const today = new Date(); today.setHours(0, 0, 0, 0);
  let nTask = 0, nPack = 0;

  // 課題の締切（終わってないもの・今日以降）
  for (const c of [...courses(), ...taskGroups()]) for (const k of c.tasks) {
    if (k.done || !k.due) continue;
    const d = parseYmd(dueOf(k));
    if (!d || d < today) continue;
    const from = c === selfCourse ? '' : isGroup(c.id) ? `名目：${c.name}` : `授業：${nm(c)}`;
    lines.push(...icsEvent(`task-${k.id}`, d, `〆 ${k.title}`, from, stamp, seq));
    nTask++;
  }

  // 持ち物（授業がある日ごとに1件）
  const nDays = state.useGrid ? icsDays(t, today) : 0;
  for (let i = 0; i < nDays; i++) {
    const date = addDays(today, i);
    const cs = attendOn(date, t).concat(intsOn(date, t));
    const all = [], desc = [];
    for (const c of cs) {
      const o = c.day === -1 ? null : occurrence(c, date);
      const its = itemsFor(c, o ? o.start : date).map(x => x.text.trim()).filter(Boolean);
      if (!its.length) continue;
      for (const x of its) if (!all.includes(x)) all.push(x);
      desc.push(`${c.day === -1 ? '集中' : periodLabel(c) + '限'} ${nm(c)}：${its.join('、')}`);
    }
    if (!all.length) continue;
    lines.push(...icsEvent(`pack-${ymd(date)}`, date, `持ち物：${all.join('、')}`, desc.join('\n'), stamp, seq));
    nPack++;
  }

  const text = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//gakulog//JP',
    'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', 'X-WR-CALNAME:がくログ',
    ...lines, 'END:VCALENDAR'
  ].map(icsFold).join('\r\n') + '\r\n';
  return { text, nTask, nPack };
}

const icsBox = document.createElement('div');
icsBox.className = 'icsBox';
icsBox.innerHTML =
  '<button type="button" id="icsBtn" data-ico="calendar">カレンダーに書き出す</button>' +
  '<p class="hint">課題の締切と、学期の終わりまでの持ち物を書き出すよ。通知は前日21時。「次回だけ」の持ち物や課題を足したら書き出し直してね。前に入れた予定は上書きされるよ</p>';
$('#exportBtn').parentElement.after(icsBox);

$('#icsBtn').onclick = async () => {
  const { text, nTask, nPack } = buildIcs();
  if (!nTask && !nPack) return alert('書き出す課題も持ち物もまだないよ');
  const name = `gakulog-${todayStr()}.ics`;
  const blob = new Blob([text], { type: 'text/calendar' });
  const file = new File([blob], name, { type: 'text/calendar' });
  let shared = false;
  if (navigator.canShare?.({ files: [file] })) {
    try { await navigator.share({ files: [file] }); shared = true; }
    catch (e) { if (e.name === 'AbortError') return; }
  }
  if (!shared) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 10000);
  }
  toast(`課題${nTask}件・持ち物${nPack}日分を書き出したよ`);
};

/* ===== カレンダー：年月をタップして選ぶ ===== */
const calPick = document.createElement('input');
calPick.type = 'month';
calPick.id = 'calPick';
calPick.setAttribute('aria-label', '年月を選ぶ');
const calTitleWrap = document.createElement('span');
calTitleWrap.className = 'calTitleWrap';
$('#calTitle').before(calTitleWrap);
calTitleWrap.append($('#calTitle'), calPick);
calPick.addEventListener('change', () => {
  const m = calPick.value.match(/^(\d{4})-(\d{2})$/);
  if (!m) return;
  calMonth = new Date(+m[1], +m[2] - 1, 1);
  renderCal();
});

/* ===== タグ（授業の色分け） ===== */
// 欠席警告の赤とかぶらない8色
const TAG_COLORS = ['#3b82f6', '#22a55b', '#f59e0b', '#8b5cf6', '#06b6d4', '#ec4899', '#a16207', '#6b7280'];
const tagOf = c => (c && c.tag && state.tags.find(t => t.id === c.tag)) || null;
const palHtml = (sel, attr) => TAG_COLORS.map(col =>
  `<button type="button" class="sw${col === sel ? ' on' : ''}" style="--sw:${col}" ${attr} data-col="${col}" aria-label="色"></button>`).join('');

// 共有コードのタグは、同じ名前があればそれを使い、なければ作る
function shareTag(x) {
  if (!x) return '';
  let t = state.tags.find(v => v.name === x.name);
  if (!t) { t = { id: uid(), name: x.name, color: x.color }; state.tags.push(t); }
  return t.id;
}

// 授業詳細のタグ欄
const tagBox = document.createElement('div');
tagBox.className = 'tagBox';
tagBox.innerHTML =
  '<span class="tagLbl">タグ</span><div id="cTags" class="tagChips"></div>' +
  '<div id="tagNew" class="tagNew" hidden>' +
  '<input id="tagName" placeholder="例：教職" maxlength="10" autocomplete="off" aria-label="タグの名前">' +
  // 作るときだけ出る短い案内なので「？」にたたまない（たたむと近くに見出しがなくて、ダイアログの「授業の詳細」に付いてた）
  '<div class="pal" id="tagNewPal"></div><p class="hint" data-keep>色をタップすると作れるよ</p></div>';
($('#cRoom').closest('.row') || $('#cRoom').closest('label') || $('#cRoom')).after(tagBox);

function renderCTags() {
  const c = cur();
  if (!c) return;
  $('#cTags').innerHTML =
    state.tags.map(t =>
      `<button type="button" class="tagChip${c.tag === t.id ? ' on' : ''}" style="--tag:${t.color}" data-ctag="${t.id}">${esc(t.name)}</button>`).join('') +
    '<button type="button" class="tagChip add" data-ctag="new">＋ 新しいタグ</button>' +
    (state.tags.length ? '<button type="button" class="tagChip edit" data-ctag="edit">編集</button>' : '');
}

$('#cTags').addEventListener('click', e => {
  const b = e.target.closest('[data-ctag]');
  if (!b) return;
  const k = b.dataset.ctag, c = cur();
  if (k === 'new') {
    const box = $('#tagNew');
    box.hidden = !box.hidden;
    if (!box.hidden) {
      $('#tagNewPal').innerHTML = palHtml('', 'data-newcol');
      $('#tagName').value = '';
      $('#tagName').focus();
    }
    return;
  }
  if (k === 'edit') return openTagDlg();
  c.tag = c.tag === k ? '' : k; // もう一回押すと外れる
  save(); renderAll(); renderCTags();
});

$('#tagNewPal').addEventListener('click', e => {
  const col = e.target.closest('[data-newcol]')?.dataset.col;
  if (!col) return;
  const name = $('#tagName').value.trim();
  if (!name) return alert('タグの名前を入れてね');
  let t = state.tags.find(x => x.name === name);
  if (!t) { t = { id: uid(), name, color: col }; state.tags.push(t); }
  cur().tag = t.id;
  $('#tagNew').hidden = true;
  save(); renderAll(); renderCTags();
});

// タグの編集
const tagDlg = document.createElement('dialog');
tagDlg.id = 'tagDlg';
tagDlg.innerHTML =
  '<div class="dlg">' +
  '<div class="dlgHead"><h2>タグの編集</h2>' +
  '<button type="button" class="x" id="tagX" aria-label="閉じる">×</button></div>' +
  '<p class="hint">変更はすぐ反映されるよ。タグを消すと、付けてた授業は色なしに戻る</p>' +
  '<ul id="tagList" class="tagList"></ul>' +
  '<button type="button" class="primary" id="tagDone">閉じる</button>' +
  '</div>';
document.body.append(tagDlg);

function renderTagList() {
  $('#tagList').innerHTML = state.tags.map(t =>
    `<li><input data-tname="${t.id}" value="${esc(t.name)}" maxlength="10" aria-label="タグの名前">` +
    `<button type="button" class="x" data-tagdel="${t.id}" aria-label="削除">×</button>` +
    `<div class="pal">${palHtml(t.color, `data-tcol="${t.id}"`)}</div></li>`).join('') ||
    '<li class="muted">タグはまだないよ</li>';
}
function openTagDlg() { renderTagList(); tagDlg.showModal(); }

$('#tagList').addEventListener('change', e => {
  const id = e.target.dataset.tname;
  if (!id) return;
  const t = state.tags.find(x => x.id === id), v = e.target.value.trim();
  if (!t) return;
  if (!v) { e.target.value = t.name; return; }
  t.name = v.slice(0, 10);
  save(); renderAll(); renderCTags();
});
$('#tagList').addEventListener('click', e => {
  const sw = e.target.closest('[data-tcol]');
  if (sw) {
    const t = state.tags.find(x => x.id === sw.dataset.tcol);
    if (!t) return;
    t.color = sw.dataset.col;
    save(); renderAll(); renderCTags(); renderTagList();
    return;
  }
  const del = e.target.closest('[data-tagdel]');
  if (!del) return;
  const t = state.tags.find(x => x.id === del.dataset.tagdel);
  if (!t || !confirm(`タグ「${t.name}」を消す？`)) return;
  state.tags = state.tags.filter(x => x !== t);
  save(); renderAll(); renderCTags(); renderTagList();
});
$('#tagX').onclick = () => tagDlg.close();
$('#tagDone').onclick = () => tagDlg.close();

// 時間割の下の凡例（使ってるタグだけ）
const tagLegend = document.createElement('div');
tagLegend.id = 'tagLegend';
tagLegend.className = 'tagLegend';
$('#grid').after(tagLegend);
function renderTagLegend() {
  const used = new Set(courses().map(tagOf).filter(Boolean));
  tagLegend.innerHTML = state.tags.filter(t => used.has(t))
    .map(t => `<span style="--tag:${t.color}">${esc(t.name)}</span>`).join('');
  tagLegend.hidden = !used.size;
}

/* ===== 課題の名目・ホームに出すタイミング ===== */
function taskGroups() { return [selfCourse, ...state.cats]; }
function isGroup(id) { return id === SELF_ID || state.cats.some(g => g.id === id); }

function parseLead(s) {
  const m = /^(\d{1,2})([dwm])$/.exec(s || '');
  return m ? { n: +m[1], u: m[2] } : null;
}
function leadOf(k) { return k.lead || state.taskLead || '2w'; }
function showable(k) {
  if (!k.due) return true;
  const lead = leadOf(k);
  if (lead === 'all') return true;
  const L = parseLead(lead), d = parseYmd(dueOf(k));
  if (!L || !d) return true;
  if (L.u === 'm') d.setMonth(d.getMonth() - L.n);
  else d.setDate(d.getDate() - L.n * (L.u === 'w' ? 7 : 1));
  return new Date() >= d;
}

function leadUI(p, withDefault) {
  return `<input type="number" id="${p}LeadN" class="leadN" min="1" max="99" inputmode="numeric" aria-label="数">` +
    `<select id="${p}LeadU">` +
    (withDefault ? '<option value="">いつもの設定</option>' : '') +
    '<option value="d">日前から</option><option value="w">週間前から</option>' +
    '<option value="m">か月前から</option><option value="all">いつも表示</option></select>';
}
function syncLeadUI(p) {
  const u = $(`#${p}LeadU`).value;
  $(`#${p}LeadN`).hidden = !u || u === 'all';
}
function setLeadUI(p, s) {
  const L = parseLead(s);
  $(`#${p}LeadU`).value = s === 'all' ? 'all' : L ? L.u : '';
  $(`#${p}LeadN`).value = L ? L.n : 2;
  syncLeadUI(p);
}
function getLeadUI(p) {
  const u = $(`#${p}LeadU`).value;
  if (!u || u === 'all') return u;
  const n = Math.min(99, Math.max(1, parseInt($(`#${p}LeadN`).value, 10) || 1));
  return n + u;
}

// 設定画面：全体のタイミング
const leadBox = document.createElement('div');
leadBox.className = 'leadBox';
leadBox.innerHTML = '<h3>課題をホームに出すタイミング</h3>' +
  '<div class="row leadRow">締切の' + leadUI('s', false) + '</div>' +
  '<p class="hint">これより先の課題はホームでは隠れるよ（カレンダーにはいつも出る）。課題ごとに変えたいときは、カレンダーで課題をタップした画面から</p>';
$('#aiBox').before(leadBox);
$('#sLeadU').addEventListener('change', () => syncLeadUI('s'));

// カレンダーの課題変更画面：課題ごとのタイミング
const ctLeadRow = document.createElement('div');
ctLeadRow.className = 'row leadRow';
ctLeadRow.innerHTML = 'ホームに出す：' + leadUI('ct', true);
$('#ctDueBox').append(ctLeadRow);
$('#ctLeadU').addEventListener('change', () => syncLeadUI('ct'));

// 名目の作成・名前変更・削除
function newCat() {
  const name = (prompt('新しい名目の名前') || '').trim().slice(0, 20);
  if (!name) return null;
  if (name === 'その他') return selfCourse;
  const same = state.cats.find(g => g.name === name);
  if (same) return same;
  const g = { id: 'cat-' + uid(), name, short: '', day: null, period: null, tasks: [] };
  state.cats.push(g);
  save();
  return g;
}
const catTools = document.createElement('div');
catTools.className = 'row catTools';
catTools.hidden = true;
catTools.innerHTML = '<button type="button" id="catRename">名前を変える</button>' +
  '<button type="button" id="catDel" class="danger">この名目を消す</button>';
$('#ctCourse').after(catTools);
function curCat() { return state.cats.find(g => g.id === $('#ctCourse').value); }
function syncCatTools() { catTools.hidden = !curCat(); }

$('#catRename').onclick = () => {
  const g = curCat();
  if (!g) return;
  const v = (prompt('名目の新しい名前', g.name) || '').trim().slice(0, 20);
  if (!v) return;
  g.name = v;
  save(); renderAll(); renderCal(); renderDay();
};
$('#catDel').onclick = () => {
  const g = curCat();
  if (!g) return;
  const n = g.tasks.length;
  if (!confirm(`「${g.name}」を消す？` + (n ? `\n中の課題${n}件は「その他」に移すよ` : ''))) return;
  state.myTasks.push(...g.tasks);
  state.cats = state.cats.filter(x => x !== g);
  if (ctEdit && ctEdit.cid === g.id) ctEdit.cid = SELF_ID;
  if (ctEdit && ctEdit.to === g.id) ctEdit.to = '';
  if (ctLastCid === g.id) ctLastCid = SELF_ID;
  save(); renderAll(); renderCal(); renderDay();
};

// 学期の画面を閉じたとき、学期メニューが開き直さないように
$('#termDlg').addEventListener('close', () => {
  const s = $('#termSelect');
  if (document.activeElement === s) s.blur();
});

/* ===== 通知（アプリ版だけ） ===== */
const isApp = !!window.Capacitor?.isNativePlatform?.();
const LN = isApp ? window.Capacitor.Plugins.LocalNotifications : null;
const NOTIFY_DAYS = 14, NOTIFY_MAX = 60;

// これから出す通知の一覧を作る
function notifyPlan() {
  const n = state.notify, t = term(), out = [];
  const now = new Date();
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const [hh, mm] = n.time.split(':').map(Number);
  for (let i = 0; i <= NOTIFY_DAYS; i++) {
    const day = addDays(today, i);       // 通知を出す日
    const next = addDays(today, i + 1);  // その次の日
    // 前の日の夜：持ち物と締切
    const at = new Date(day); at.setHours(hh, mm, 0, 0);
    if (at > now) {
      const lines = [], its = [], ds = [];
      for (const c of state.useGrid ? attendOn(next, t).concat(intsOn(next, t)) : []) {
        const o = c.day === -1 ? null : occurrence(c, next);
        for (const x of itemsFor(c, o ? o.start : next)) {
          const s = x.text.trim();
          if (s && !its.includes(s)) its.push(s);
        }
      }
      const k = ymd(next);
      const dk = Array.from({ length: n.tDays }, (_, j) => ymd(addDays(next, j)));
      const dl = [];
      for (const c of [...courses(), ...taskGroups()]) for (const x of c.tasks) {
        const j = x.done ? -1 : dk.indexOf(dueOf(x));
        if (j >= 0) dl.push([j, x.title + (j ? `（あと${j + 1}日）` : '（明日）')]);
      }
      dl.sort((a, b) => a[0] - b[0]);
      ds.push(...dl.map(a => a[1]));
      const exs = eventsOn(k).filter(e => e.kind === 'exam' && grIsMine(e))
        .map(e => (e.start ? e.start + ' ' : '') + (e.title || '試験'));
      const evs = eventsOn(k).filter(e => e.kind !== 'exam' && grIsMine(e))
        .map(e => (e.start ? e.start + ' ' : '') + (e.title || EV_LABEL[e.kind] || '予定'));
      const showEx = n.exam && exs.length;
      if (showEx) lines.push('試験：' + exs.join('、'));
      if (n.events && evs.length) lines.push('予定：' + evs.join('、'));
      if (n.items && its.length) lines.push('持ち物：' + its.join('、'));
      if (n.tasks && ds.length) lines.push('締切：' + ds.join('、'));
      if (lines.length) out.push({ at, title: showEx ? `明日 ${md(next)} は試験！` : `明日 ${md(next)} の準備`, body: lines.join('\n') });
    }
    // バイトの前
    if (n.job > 0) for (const e of eventsOn(ymd(day))) {
      if (e.kind !== 'job' || !grIsMine(e)) continue;
      const s = toMin(e.start);
      if (s == null) continue;
      const at2 = new Date(day); at2.setHours(0, s - n.job, 0, 0);
      if (at2 > now) out.push({ at: at2, title: `${e.title || 'バイト'} ${e.start}から`, body: `あと${n.job}分で始まるよ` });
    }
    // 予定ごとの「○分前に通知」
    for (const e of eventsOn(ymd(day))) {
      const s = toMin(e.start);
      if (!e.remind || s == null) continue;
      const at3 = new Date(day); at3.setHours(0, s - e.remind, 0, 0);
      if (at3 > now) out.push({ at: at3, title: `${e.title || EV_LABEL[e.kind] || '予定'} ${e.start}から`, body: e.remind < 60 ? `あと${e.remind}分で始まるよ` : `あと${fmtLeft(e.remind * 60000)}で始まるよ` });
    }
  }

  // 朝：今日の運勢・○○の日・日課（1通にまとめる）
  const ftOn = n.fortune && n.sign !== '';
  const anOn = n.anniv && state.annivs.length > 0;
  if (n.habit || ftOn || anOn || n.fun) {
    const [mh, mi] = n.mTime.split(':').map(Number);
    const hl = n.habit ? hbLoad().list : [];
    for (let i = 0; i <= NOTIFY_DAYS; i++) {
      const day = addDays(today, i);
      let at = new Date(day); at.setHours(mh, mi, 0, 0);
      // アラームが鳴る朝（昼まで）は、その最初のアラームの1分後に（止めたらすぐ見られるように）
      const al = n.mAlarm ? window.alFirstOn?.(ymd(day)) : null;
      if (al) at = new Date(al.getTime() + 60000);
      if (at <= now) continue;
      const k = ymd(day), lines = [], hits = [];
      if (anOn) for (const a of state.annivs) {
        if (annMd(a, day) === k.slice(5)) hits.push(a.name);
        else if (a.pre) {
          const p = addDays(day, a.pre);
          if (annMd(a, p) === ymd(p).slice(5)) lines.push(`あと${a.pre}日で${a.name}`);
        }
      }
      if (hits.length) lines.unshift('今日は' + hits.join('・') + '！');
      if (ftOn) lines.push(ftText(n.sign, k));
      const fd = n.fun && FUN_DAYS[k.slice(5)];
      if (fd) lines.push('今日は何の日：' + fd);
      const hs = hl.filter(h => hbOn(h, day) && !h.done.includes(k)).map(h => h.name);
      if (hs.length) lines.push('日課：' + hs.join('、'));
      if (lines.length) out.push({ at, title: `おはよう ${md(day)}`, body: lines.join('\n') });
    }
  }
  out.sort((a, b) => a.at - b.at);
  return out.slice(0, NOTIFY_MAX);
}

// 予約を全部消して入れ直す（保存が続いても1回で済むように少し待つ）
let notifyTimer = 0;
function scheduleNotify() {
  if (!LN) return;
  clearTimeout(notifyTimer);
  notifyTimer = setTimeout(syncNotify, 1500);
}
async function syncNotify() {
  try {
    const p = await LN.getPending();
    if (p.notifications.length) await LN.cancel({ notifications: p.notifications.map(x => ({ id: x.id })) });
    // ToDoの「○分後に知らせる」（アラームにできない端末・目覚ましの機能がオフのとき）は、「通知を使う」がオフでも出す（押した＝知らせてほしい）
    const todo = window.todoNotifs?.() || [];
    if (!state.notify.on && !todo.length) return;
    if ((await LN.checkPermissions()).display !== 'granted') return;
    // ToDoの分だけ、「アラームとリマインダー」が許可されてれば時間ぴったりに（数分後の用事なので、ずれると困る）
    let exact = false;
    if (todo.length) try { exact = (await LN.checkExactNotificationSetting?.())?.exact_alarm === 'granted'; } catch { }
    const list = todo.map(x => ({ ...x, exact })).concat(state.notify.on ? notifyPlan() : []).slice(0, NOTIFY_MAX).map((x, i) => ({
      id: i + 1, title: x.title, body: x.body,
      schedule: { at: x.at, allowWhileIdle: true },
      // Android：ふだんは正確な時刻じゃなくていい（数分ずれてもいい）。許可がないのに true にすると Android 14 以降は
      // 予約するたびに「アラームとリマインダー」の設定画面が開いてしまう
      isExactNotification: !!x.exact
    }));
    if (list.length) await LN.schedule({ notifications: list });
  } catch (err) {
    console.warn('通知の予約に失敗', err);
  }
}
async function askPerm() {
  const r = await LN.requestPermissions();
  if (r.display === 'granted') return true;
  alert('通知が許可されてないよ。スマホの設定 → アプリ → がくログ → 通知 からONにしてね');
  return false;
}

if (LN) {
  const nBox = document.createElement('div');
  nBox.className = 'nBox';
  // 入れる欄は丸いまとまり（.formGrp）に、左に項目名・右に値の行（.formLine）で並べる（予定・支出などと同じ見た目）
  nBox.innerHTML = '<h3>通知</h3>' +
    '<div class="formGrp"><label class="formLine">通知を使う<input type="checkbox" id="nOn"></label></div>' +
    '<h4 class="formGrpH">前の日に知らせる</h4>' +
    '<div class="formGrp">' +
    '<label class="formLine"><span>知らせる時刻</span><input type="time" id="nTime" aria-label="前の日に知らせる時刻"></label>' +
    '<label class="formLine">試験<input type="checkbox" id="nExam"></label>' +
    '<label class="formLine">持ち物<input type="checkbox" id="nItems"></label>' +
    '<label class="formLine">課題の締切<input type="checkbox" id="nTasks"></label>' +
    '<label class="formLine"><span>締切を知らせる課題</span><select id="nTDays" aria-label="締切を知らせる課題"><option value="1">明日だけ</option><option value="3">3日以内</option><option value="7">1週間以内</option></select></label>' +
    '<label class="formLine">予定<input type="checkbox" id="nEvents"></label>' +
    '</div>' +
    '<h4 class="formGrpH">朝に知らせる</h4>' +
    '<div class="formGrp">' +
    '<label class="formLine"><span>知らせる時刻</span><input type="time" id="nMTime" aria-label="朝に知らせる時刻"></label>' +
    '<label class="formLine" id="nMAlarmRow" hidden>アラームが鳴る日は、止めたころに<input type="checkbox" id="nMAlarm"></label>' +
    '<p class="hint">アラームを止めた1分後に知らせるよ</p>' +
    '<label class="formLine">今日の日課<input type="checkbox" id="nHabit"></label>' +
    '<label class="formLine">今日の運勢<input type="checkbox" id="nFortune"></label>' +
    '<label class="formLine"><span>星座</span><select id="nSign" aria-label="星座"></select></label>' +
    '<p class="hint">運勢はお遊びの占いだよ</p>' +
    '<label class="formLine">今日は何の日<input type="checkbox" id="nFun"></label>' +
    '<p class="hint">「今日は何の日」はWikipedia「日本の記念日一覧」を参考にしています</p>' +
    '</div>' +
    '<h4 class="formGrpH">○○の日</h4>' +
    '<p class="hint">年は関係なく、毎年その日の朝に知らせるよ</p>' +
    '<div class="formGrp"><label class="formLine">○○の日を知らせる<input type="checkbox" id="nAnniv"></label></div>' +
    '<ul class="annList" id="annList"></ul>' +
    '<div class="formGrp">' +
    '<label class="formLine full"><input id="annName" maxlength="20" placeholder="名前（例：母の誕生日）" aria-label="○○の日の名前"></label>' +
    '<label class="formLine"><span>日付</span><input type="date" id="annDate" aria-label="○○の日の日付"></label>' +
    '<label class="formLine"><span>いつ知らせる</span><select id="annPre" aria-label="いつ知らせる"><option value="0">当日だけ</option><option value="1">前日も</option>' +
    '<option value="3">3日前も</option><option value="7">1週間前も</option></select></label>' +
    '</div>' +
    '<div class="row end"><button type="button" id="annAddBtn" class="pillBtn">追加</button></div>' +
    '<h4 class="formGrpH">バイト</h4>' +
    '<div class="formGrp"><label class="formLine"><span>バイトの前に知らせる</span><select id="nJob" aria-label="バイトの前に知らせる">' +
    '<option value="0">通知しない</option><option value="30">30分前</option>' +
    '<option value="60">1時間前</option><option value="90">1時間半前</option>' +
    '<option value="120">2時間前</option></select></label></div>' +
    '<button type="button" id="nTest" class="pillBtn">テスト通知（5秒後）</button>' +
    '<p class="hint">ここは変えるとすぐ保存されるよ。予約するのは今の学期の2週間分で、アプリを開くたびに入れ直す</p>';
  $('#aiBox').before(nBox);


  const syncNotifyUI = () => {
    $('#nOn').checked = state.notify.on;
    $('#nTime').value = state.notify.time;
    $('#nJob').value = String(state.notify.job);
    $('#nExam').checked = state.notify.exam;
    $('#nItems').checked = state.notify.items;
    $('#nTasks').checked = state.notify.tasks;
    $('#nEvents').checked = state.notify.events;
    $('#nTDays').value = String(state.notify.tDays);
    $('#nFun').checked = state.notify.fun;
    $('#nMTime').value = state.notify.mTime;
    $('#nMAlarm').checked = state.notify.mAlarm;
    $('#nMAlarmRow').hidden = !window.alFirstOn || !window.alNext?.().length && !state.notify.mAlarm;
    $('#nHabit').checked = state.notify.habit;
    $('#nFortune').checked = state.notify.fortune;
    $('#nAnniv').checked = state.notify.anniv;
  };
  setTimeout(syncNotifyUI, 0);

  $('#nOn').onchange = async e => {
    if (e.target.checked && !(await askPerm())) { e.target.checked = false; return; }
    state.notify.on = e.target.checked;
    save();
    toast(state.notify.on ? '通知をONにしたよ' : '通知をOFFにしたよ');
  };
  $('#nTime').onchange = e => {
    if (!/^\d\d:\d\d$/.test(e.target.value)) return syncNotifyUI();
    state.notify.time = e.target.value;
    save();
  };
  $('#nJob').onchange = e => {
    state.notify.job = +e.target.value;
    save();
  };
  $('#nTest').onclick = async () => {
    if (!(await askPerm())) return;
    await LN.schedule({ notifications: [{
      id: 99999, title: 'がくログ', body: '通知のテストだよ',
      schedule: { at: new Date(Date.now() + 5000), allowWhileIdle: true }, isExactNotification: false
    }] });
    toast('5秒後に届くよ。アプリを閉じて待ってみて');
  };

// 通知の種類（変えたらすぐ予約し直す）
for (const [id, key] of [['nExam', 'exam'], ['nItems', 'items'], ['nTasks', 'tasks'], ['nEvents', 'events']]) {
  $('#' + id).onchange = e => { state.notify[key] = e.target.checked; save(); };
}
  $('#nTDays').onchange = e => { state.notify.tDays = Number(e.target.value); save(); };
  $('#nFun').onchange = e => { state.notify.fun = e.target.checked; save(); };
  $('#nHabit').onchange = e => { state.notify.habit = e.target.checked; save(); };
  $('#nMAlarm').onchange = e => { state.notify.mAlarm = e.target.checked; save(); };
  $('#nMTime').onchange = e => {
  if (!/^\d\d:\d\d$/.test(e.target.value)) return syncNotifyUI();
  state.notify.mTime = e.target.value;
  save();
};

  // ○○の日
  const renderAnn = () => {
    $('#annList').innerHTML = state.annivs.slice().sort((a, b) => a.md.localeCompare(b.md)).map(a =>
      `<li><span>${+a.md.slice(0, 2)}/${+a.md.slice(3)} ${esc(a.name)}` +
      (a.pre ? ` <small>${a.pre}日前にも</small>` : '') + '</span>' +
      `<button type="button" class="x" data-anndel="${a.id}" aria-label="削除">×</button></li>`
    ).join('') || '<li class="muted">まだないよ</li>';
  };
  setTimeout(renderAnn, 0);
  $('#nAnniv').onchange = e => { state.notify.anniv = e.target.checked; save(); };
  $('#annAddBtn').onclick = () => {
    const name = $('#annName').value.trim(), d = $('#annDate').value;
    if (!name) return $('#annName').focus();
    if (!isYmd(d)) return alert('日付を選んでね');
    state.annivs.push({ id: uid(), name: name.slice(0, 20), md: d.slice(5), pre: +$('#annPre').value });
    $('#annName').value = '';
    $('#annDate').value = '';
    save(); renderAnn();
  };
  $('#annList').onclick = e => {
    const id = e.target.closest('[data-anndel]')?.dataset.anndel;
    const a = state.annivs.find(x => x.id === id);
    if (!a || !confirm(`「${a.name}」を消す？`)) return;
    state.annivs = state.annivs.filter(x => x !== a);
    save(); renderAnn();
  };

  // 日付が変わっても予約がずれないように、開くたびに入れ直す
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) { syncNotifyUI(); scheduleNotify(); }
  });
}

/* ===== シフトをカレンダーから取り込む（アプリ版だけ） ===== */
const CAL = isApp ? window.Capacitor.Plugins.CapacitorCalendar : null;
const isIOS = isApp && window.Capacitor.getPlatform() === 'ios';
const CAL_BACK = 120, CAL_AHEAD = 60;
const pad2 = n => String(n).padStart(2, '0');
const hhmm = d => pad2(d.getHours()) + ':' + pad2(d.getMinutes());

async function calPerm() {
  const r = isIOS ? await CAL.requestFullCalendarAccess() : await CAL.requestReadOnlyCalendarAccess();
  return r.result === 'granted';
}

let calBusy = false;
async function syncCal(manual = false) {
  if (!CAL || calBusy || !state.calSync.cals.length) return;
  calBusy = true;
  try {
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const from = addDays(today, -CAL_BACK), to = addDays(today, CAL_AHEAD + 1);
    const { result } = await CAL.listEventsInRange({ from: from.getTime(), to: to.getTime() });
    // 全部のカレンダーが空で返ってきたら、許可がないとみなして何も消さない
    if (!result || !result.length) throw new Error('empty');
    const jobOf = new Map(state.calSync.cals.map(c => [c.id, c.job]));
    const fromK = ymd(from), toK = ymd(addDays(today, CAL_AHEAD));

    const fresh = [];
    for (const ev of result) {
      // 選んだカレンダー以外は、ここで捨てる（保存しない）
      if (!jobOf.has(ev.calendarId) || ev.isAllDay) continue;
      const s = new Date(ev.startDate), en = new Date(ev.endDate);
      if (!(en > s) || en - s > 24 * 3600e3) continue;
      const date = ymd(s);
      if (date < fromK || date > toK) continue;
      fresh.push({
        date, start: hhmm(s), end: hhmm(en),
        title: jobOf.get(ev.calendarId) || (ev.title || '').trim() || 'バイト',
        ext: `${ev.calendarId}|${ev.id}|${ev.startDate}`
      });
    }
    // 範囲内の取り込み済みはいったん消して入れ直す（📄の画像は引き継ぐ）
    const imgs = new Map();
    state.events = state.events.filter(e => {
      if (e.src !== 'cal' || e.date < fromK || e.date > toK) return true;
      if (e.img) imgs.set(e.ext, e.img);
      return false;
    });
    let n = 0;
    for (const f of fresh) {
      const dup = state.events.some(e => e.kind === 'job' && e.date === f.date && e.start === f.start && e.end === f.end);
      if (dup) continue;
      const e = { id: uid(), date: f.date, kind: 'job', title: f.title, start: f.start, end: f.end, src: 'cal', ext: f.ext };
      if (imgs.has(f.ext)) e.img = imgs.get(f.ext);
      state.events.push(e);
      n++;
    }
    state.calSync.last = Date.now();
    save();
    if (manual || !document.querySelector('dialog[open]')) renderAll();
    renderCsList();
    if (manual) toast(`${n}件のシフトを取り込んだよ`);
  } catch (err) {
    console.warn('カレンダーの取り込みに失敗', err);
    if (manual) alert('カレンダーを読めなかった。スマホの設定 → アプリ → がくログ で、カレンダーの許可を確かめてね');
  } finally {
    calBusy = false;
  }
}

function renderCsList() {
  if (!CAL) return;
  const cs = state.calSync.cals;
  $('#csList').innerHTML = cs.map((c, i) =>
    `<li><span class="csName">${esc(c.title || 'カレンダー')}</span>` +
    `<input type="text" data-csjob="${i}" placeholder="バイト先（空なら予定名）" maxlength="20">` +
    `<button type="button" class="x" data-csdel="${i}" aria-label="外す">×</button></li>`
  ).join('') || '<li class="muted">まだ選んでないよ</li>';
  cs.forEach((c, i) => { $(`[data-csjob="${i}"]`).value = c.job; });
  $('#csRun').hidden = !cs.length;
  const l = state.calSync.last;
  $('#csLast').textContent = l ? `最後に取り込んだ：${md(new Date(l))} ${hm(new Date(l))}` : '';
}

if (CAL) {
  const box = document.createElement('div');
  box.className = 'csBox';
  box.innerHTML = '<h3>シフトをカレンダーから取り込む</h3>' +
    '<p class="hint">シフトボードなどがスマホのカレンダーに書き出したシフトを、バイトの予定として取り込むよ。選んだカレンダー以外の予定は保存しない</p>' +
    '<ul id="csList" class="csList"></ul>' +
    '<div id="csPicker" class="csPicker" hidden></div>' +
    '<div class="row"><button type="button" id="csPick">カレンダーを選ぶ</button>' +
    '<button type="button" id="csRun">今すぐ取り込む</button></div>' +
    '<p class="hint" id="csLast"></p>' +
    '<p class="hint">ここは変えるとすぐ保存されるよ。取り込んだシフトをがくログで直しても、次に取り込むとカレンダーの内容に戻る</p>';
  $('#aiBox').before(box);

  $('#csPick').onclick = async () => {
    try {
      if (!(await calPerm())) return alert('カレンダーの許可がないよ。スマホの設定 → アプリ → がくログ からONにしてね');
      const { result } = await CAL.listCalendars();
      if (!result || !result.length) return alert('カレンダーが見つからなかった');
      const chosen = new Set(state.calSync.cals.map(c => c.id));
      const p = $('#csPicker');
      p.innerHTML = result.map((c, i) =>
        `<label class="row csOpt"><input type="checkbox" data-csi="${i}" ${chosen.has(c.id) ? 'checked' : ''}> ` +
        `${esc(c.title || '名前なし')}${c.accountName ? ` <small>${esc(c.accountName)}</small>` : ''}</label>`
      ).join('') + '<button type="button" id="csOk" class="primary">これにする</button>';
      p.hidden = false;
      p._cals = result;
    } catch (err) {
      console.warn(err);
      alert('カレンダーの一覧を読めなかった');
    }
  };

  box.addEventListener('click', e => {
    if (e.target.id === 'csOk') {
      const p = $('#csPicker'), list = p._cals || [];
      const old = new Map(state.calSync.cals.map(c => [c.id, c]));
      state.calSync.cals = [...p.querySelectorAll('[data-csi]')].filter(x => x.checked).map(x => {
        const c = list[+x.dataset.csi];
        return { id: c.id, title: c.title || '', job: old.get(c.id)?.job || '' };
      });
      p.hidden = true;
      save(); renderCsList();
      syncCal(true);
      return;
    }
    const del = e.target.dataset.csdel;
    if (del != null) {
      const c = state.calSync.cals[+del];
      if (!confirm(`「${c.title}」の取り込みをやめる？\n今日から先の取り込んだシフトは消すよ`)) return;
      const today = ymd(new Date());
      state.events = state.events.filter(x => !(x.src === 'cal' && x.ext.startsWith(c.id + '|') && x.date >= today));
      state.calSync.cals.splice(+del, 1);
      save(); renderCsList(); renderAll();
    }
  });

  box.addEventListener('change', e => {
    const i = e.target.dataset.csjob;
    if (i == null) return;
    state.calSync.cals[+i].job = e.target.value.trim().slice(0, 20);
    save();
    syncCal();
  });

  $('#csRun').onclick = () => syncCal(true);

  // 起動が終わってから表示・取り込み。開き直すたびにも取り込む
  setTimeout(renderCsList, 0);
  setTimeout(() => syncCal(), 1500);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) syncCal(); });
}

/* ===== 予定を長押しで動かす ===== */
const CAL_SRC_MSG = 'カレンダーから取り込んだ予定は、元のカレンダーで動かしてね（ここで動かしても次の取り込みで戻っちゃう）';
const evDayDiff = (a, b) => Math.round((parseYmd(b) - parseYmd(a)) / 864e5);
function moveEvents(ids, delta, msg) {
  const back = [];
  for (const e of state.events) if (ids.has(e.id)) {
    back.push([e.id, e.date, e.endDate]);
    e.date = ymd(addDays(parseYmd(e.date), delta));
    if (e.endDate) e.endDate = ymd(addDays(parseYmd(e.endDate), delta)); // 何日か続く予定は期間ごと
  }
  if (!back.length) return;
  save(); renderAll(); renderCal(); renderDay();
  toast(msg, () => {
    for (const [id, d, end] of back) {
      const e = state.events.find(x => x.id === id);
      if (e) { e.date = d; if (end) e.endDate = end; }
    }
    save(); renderAll(); renderCal(); renderDay();
  });
}

let drag = null, dragSkipClick = 0;
// つかんでる間だけ、画面の下にゴミ箱（落とすと消える）
const dragTrash = document.createElement('div');
dragTrash.id = 'dragTrash';
dragTrash.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg><span>ここに落とすと消す</span>';
document.body.append(dragTrash);
function endDrag() {
  if (!drag) return;
  clearTimeout(drag.timer);
  drag.ghost?.remove();
  drag.over?.classList.remove('dropTo');
  dragTrash.classList.remove('on', 'hot');
  drag = null;
}
function moveGhost(x, y) {
  drag.ghost.style.left = x + 'px';
  drag.ghost.style.top = y + 'px';
  const r = dragTrash.getBoundingClientRect();
  drag.trash = x >= r.left - 12 && x <= r.right + 12 && y >= r.top - 12 && y <= r.bottom + 12;
  dragTrash.classList.toggle('hot', drag.trash);
  const cell = drag.trash ? null : document.elementFromPoint(x, y)?.closest('#calGrid .cd') || null;
  if (cell !== drag.over) {
    drag.over?.classList.remove('dropTo');
    cell?.classList.add('dropTo');
    drag.over = cell;
  }
}
$('#calGrid').addEventListener('pointerdown', e => {
  const lb = e.target.closest('[data-evid]');
  if (!lb || calMulti) return;
  const ev = findAnyEv(lb.dataset.evid);
  if (!ev) return;
  endDrag();
  const x0 = e.clientX, y0 = e.clientY;
  drag = { ev, x0, y0, on: false, armed: false, over: null, ghost: null };
  // 長押しになったら「移動・複製」のメニュー。押したまま動かし始めたら、メニューは閉じてそのまま移動
  drag.timer = setTimeout(() => {
    if (!drag) return;
    drag.armed = true;
    navigator.vibrate?.(15);
    evActOpen(ev, x0, y0, {
      ev,
      // 変更：その日を選んで、変更の画面
      edit: () => { calSel = ev.date; renderCal(); renderDay(); startEvEdit(ev.id); },
      place: {
        where: '行き先の日',
        pick: t => { const c = t.closest('#calGrid .cd'); return c && { date: c.dataset.date }; },
        apply: (to, mode) => mode === 'copy' ? copyEv(ev, { date: to.date }) : dropMove(ev, to.date)
      }
    });
  }, 400);
});
function beginDrag() {
  drag.on = true;
  evActClose();
  const g = document.createElement('div');
  g.className = 'dragGhost ev ' + drag.ev.kind;
  g.textContent = drag.ev.title || EV_LABEL[drag.ev.kind];
  document.body.append(g);
  drag.ghost = g;
  dragTrash.classList.add('on');
}
document.addEventListener('pointermove', e => {
  if (!drag) return;
  if (!drag.on) {
    if (Math.hypot(e.clientX - drag.x0, e.clientY - drag.y0) <= 10) return;
    // 長押しの前に指が動いたら、ふつうのスクロール。長押しのあとなら、つかんで移動
    if (!drag.armed) return endDrag();
    beginDrag();
  }
  moveGhost(e.clientX, e.clientY);
});
document.addEventListener('pointerup', () => {
  if (!drag) return;
  const { on, armed, over, ev, trash } = drag;
  endDrag();
  if (armed) dragSkipClick = evActUp = Date.now(); // 長押しで指を離したらメニューが残る（あとの「タップ」では何もしない）
  if (!on) return;
  if (trash) return dropTrash(ev);
  dropMove(ev, over?.dataset.date);
});
// 予定をほかの日へ移す（共有した予定はロックを確かめて、取り込んだ予定は元のカレンダーで）
function dropMove(ev, to) {
  if (!to || to === ev.date) return;
  if (ev.gid) {
    if (grLocked(ev)) return alert(grLockMsg(ev));
    return grMove(ev, to);
  }
  if (ev.src === 'cal') return alert(CAL_SRC_MSG);
  calSel = to;
  moveEvents(new Set([ev.id]), evDayDiff(ev.date, to), `${md(parseYmd(to))}に移動したよ`);
}
// ゴミ箱に落とした予定を消す（くり返しの予定もこの1件だけ。共有した予定は今の削除と同じく確かめてから）
function dropTrash(ev) {
  if (ev.gid) {
    if (grLocked(ev)) return alert(grLockMsg(ev));
    if (!grDelAsk(ev)) return;
    return grDelete(ev).catch(grFail);
  }
  if (ev.src === 'cal') return alert('カレンダーから取り込んだ予定は、元のカレンダーで消してね（ここで消しても次の取り込みで戻っちゃう）');
  const i = state.events.findIndex(x => x.id === ev.id);
  if (i < 0) return;
  state.events.splice(i, 1);
  save(); renderAll(); renderCal(); renderDay();
  toast(`「${ev.title || EV_LABEL[ev.kind] || '予定'}」を消したよ`, () => {
    if (!state.events.some(x => x.id === ev.id)) state.events.splice(i, 0, ev);
    save(); renderAll(); renderCal(); renderDay();
  });
}
document.addEventListener('pointercancel', () => endDrag());
// つかんでる間は画面をスクロールさせない
document.addEventListener('touchmove', e => { if (drag?.on || drag?.armed) e.preventDefault(); }, { passive: false });
// 長押しメニューと、離したあとの「日付タップ」を止める
$('#calGrid').addEventListener('contextmenu', e => {
  if (e.target.closest('[data-evid]')) e.preventDefault();
});
$('#calGrid').addEventListener('click', e => {
  if (Date.now() - dragSkipClick < 500) e.stopImmediatePropagation();
}, true);

/* ===== 予定を長押し：変更・移動・複製を選ぶ ===== */
// 長押しして指を離すと、小さいメニュー（変更・移動・複製）。移動・複製を選んだら、上に帯を出して行き先をタップしてもらう。
// 長押ししたまま指を動かしたら、メニューは閉じてそのまま移動（月のカレンダー・時間軸のそれぞれのつかむ処理）
const evActMenu = document.createElement('div');
evActMenu.id = 'evActMenu'; evActMenu.hidden = true; evActMenu.setAttribute('role', 'menu');
// iPhone の長押しメニューのように、すりガラスの上にアイコンと名前を縦に並べる（アイコンは線の絵、色は文字と同じ）
const evActIco = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
evActMenu.innerHTML = [
  ['edit', '変更', 'M4 20h4L19 9l-4-4L4 16v4zM14 6l4 4'],
  ['move', '移動', 'M12 3v18M3 12h18M12 3l-3 3M12 3l3 3M12 21l-3-3M12 21l3-3M3 12l3-3M3 12l3 3M21 12l-3-3M21 12l-3 3'],
  ['copy', '複製', 'M9 9h11v11H9zM5 15H4V4h11v1']
].map(([k, n, d]) => `<button type="button" role="menuitem" data-act="${k}">${evActIco(d)}<span>${n}</span></button>`).join('');
document.body.append(evActMenu);
const evPlaceBar = document.createElement('div');
evPlaceBar.id = 'evPlaceBar'; evPlaceBar.hidden = true; evPlaceBar.setAttribute('role', 'status');
evPlaceBar.innerHTML = '<span></span><button type="button" id="evPlaceX">やめる</button>';
document.body.append(evPlaceBar);
let evActH = null, evActUp = 0, evPlacing = null;
// h = { edit(), place: { where, pick(target, e) → 行き先 or null, apply(行き先, 'move'|'copy') } }
function evActOpen(ev, x, y, h) {
  evPlaceEnd();
  evActH = h;
  evActMenu.hidden = false;
  const w = evActMenu.offsetWidth, hh = evActMenu.offsetHeight;
  evActMenu.style.left = Math.min(Math.max(8, x - w / 2), innerWidth - w - 8) + 'px';
  // 指で隠れないように、指の上に出す（上に入らなければ下）
  evActMenu.style.top = (y - hh - 28 >= 8 ? y - hh - 28 : Math.min(y + 28, innerHeight - hh - 8)) + 'px';
}
function evActClose() { evActMenu.hidden = true; evActH = null; }
function evPlaceStart(ev, mode, o) {
  evPlacing = { ev, mode, ...o };
  evPlaceBar.querySelector('span').textContent = `「${ev.title || EV_LABEL[ev.kind] || '予定'}」を${mode === 'copy' ? '複製' : '移動'}：${o.where}をタップしてね`;
  evPlaceBar.hidden = false;
  document.documentElement.classList.add('evPlacing');
}
function evPlaceEnd() {
  evPlacing = null;
  evPlaceBar.hidden = true;
  document.documentElement.classList.remove('evPlacing');
}
document.addEventListener('click', e => {
  if (!evActMenu.hidden) {
    // 長押しで指を離したときの「タップ」は、メニューを閉じない
    if (Date.now() - evActUp < 500) { e.preventDefault(); e.stopPropagation(); return; }
    const b = e.target.closest('#evActMenu [data-act]');
    const h = evActH;
    evActClose();
    e.preventDefault(); e.stopPropagation(); // メニューの外を押したら閉じるだけ（その下のものは押さない）
    if (!b || !h) return;
    if (b.dataset.act === 'edit') return h.edit();
    return evPlaceStart(h.ev, b.dataset.act, h.place);
  }
  if (!evPlacing) return;
  if (e.target.closest('#evPlaceBar')) { if (e.target.closest('#evPlaceX')) evPlaceEnd(); return; }
  const to = evPlacing.pick(e.target, e);
  if (!to) return; // 行き先でなければ、ふつうに押せる（月をめくる・時間軸をめくるなど）
  e.preventDefault(); e.stopPropagation();
  const p = evPlacing;
  evPlaceEnd();
  p.apply(to, p.mode);
}, true);
addEventListener('keydown', e => { if (e.key === 'Escape') { evActClose(); evPlaceEnd(); } });
// 下のタブでほかの画面に移ったら、行き先選びはやめる
$('#tabbar')?.addEventListener('click', () => { evActClose(); evPlaceEnd(); });

// 予定を複製（新しい id で、行き先の日・時刻に）。共有した予定は同じグループに、ほかは自分の予定として
function copyEv(ev, patch) {
  const v = { ...ev, ...patch };
  // 何日か続く予定は、同じ長さのまま
  if (ev.endDate && patch.date) v.endDate = ymd(addDays(parseYmd(patch.date), evDayDiff(ev.date, ev.endDate)));
  delete v.span;
  for (const k of ['id', 'gid', 'doc', 'src', 'ext', 'lock', 'own', 'by', 'byName', 'at']) delete v[k];
  const msg = `${md(parseYmd(v.date))}${patch.start ? ' ' + patch.start : ''}に複製したよ`;
  if (ev.gid) {
    grAdd(ev.gid, { ...v, lockSet: false }).catch(grFail);
    return toast(msg);
  }
  v.id = uid();
  state.events.push(v);
  save(); renderAll(); renderCal(); renderDay();
  document.dispatchEvent(new Event('evEditDone')); // 時間軸を描き直す
  toast(msg, () => {
    state.events = state.events.filter(x => x.id !== v.id);
    save(); renderAll(); renderCal(); renderDay();
    document.dispatchEvent(new Event('evEditDone'));
  });
}

/* ===== 機能をさがす ===== */
const goSet = sel => {
  openSettings();
  setTimeout(() => {
    const el = $(sel);
    if (!el) return;
    const d = el.closest('details');
    if (d) d.open = true;
    el.scrollIntoView({ block: 'center' });
  }, 80);
};
const goTerm = sel => {
  openTermDlg();
  const el = $(sel), d = el?.closest('details');
  if (d) { d.open = true; el.scrollIntoView({ block: 'center' }); }
};
const FEATURES = [
  { id: 'grades', name: '成績・単位とGPA', where: '時間割 → 上の「一覧」（授業一覧） → 成績・単位', desc: '単位数と成績をまとめて入力し、学期・通算GPAと修得単位を確認。使う人だけ有効にできる', kw: 'GPA 成績 単位 評価 修得 通算', grid: 1, go: () => window.openGrades?.() },
  { id: 'courseOverview', name: '授業一覧・欠席と遅刻', where: '時間割 → 上の「一覧」（授業一覧）', desc: '今の学期の授業と欠席・遅刻を一覧で見る。上限が近い授業だけに絞ったり、欠席が多い順にも並べられる', kw: '欠席 遅刻 上限 一覧 出席 要注意', grid: 1, go: () => { courseView = 'list'; showTab('grid'); } },
  { id: 'grid', name: '時間割', where: '下の「時間割」タブ', desc: '授業を曜日と時限で並べる。マスをタップすると授業の詳細', kw: '時間割 授業 科目 登録', grid: 1, go: () => showTab('grid') },
  { id: 'photoGrid', name: '写真から時間割を読み込む', where: '＋ →「写真から追加」→ 時間割', desc: '大学サイトの時間割のスクショから、AIが授業を入れる', kw: '写真 画像 スクショ 読み取り 読み込み 自動', grid: 1, go: () => startPhoto('grid') },
  { id: 'photoPay', name: '給与明細を読み取る', where: '＋ →「写真から追加」→ 給与明細', desc: '明細の写真から支給日・総支給・手取りを読み取る。いらない所は塗りつぶせる', kw: '給与 明細 給料 写真 読み取り', go: () => openPhoto('pick') },
  { id: 'photoShift', name: 'シフト表を読み取る', where: '＋ →「写真から追加」→ シフト表／カレンダーの上の「画像から予定を追加」 → シフト表', desc: 'シフト表の写真やPDFから自分の勤務だけ拾ってバイト予定にする。他の人の所は海苔で隠せる', kw: 'シフト PDF 海苔 読み取り', go: () => openPhoto('pick') },
  { id: 'items', name: '持ち物', where: '授業の詳細 →「持ち物」', desc: '「次回だけ」と「毎回」を選べる。今日と明日の分はホームにまとめて出る', kw: '持ち物 忘れ物 準備 教科書', grid: 1, go: () => showTab('grid') },
  { id: 'tasks', name: '課題', where: 'カレンダーで日付をタップ →「＋ 課題」（今日の画面の「課題」の「追加」、授業の詳細からも）', desc: '締切つきで登録すると、ホームに近い順で出る。授業と関係ない「その他」もOK', kw: '課題 宿題 レポート 締切 提出 期限', go: () => showTab('cal') },
  { id: 'taskLead', name: '課題をホームに出すタイミング', where: '設定 → 課題', desc: '締切の何日・何週間前からホームに出すか。課題ごとにも変えられる', kw: 'いつから タイミング 前から 隠す', go: () => goSet('#sLeadU') },
  { id: 'cats', name: '課題の名目', where: 'カレンダーで課題を追加 → 授業の欄 →「＋ 新しい名目を作る」', desc: 'サークルや就活など、授業以外の課題のグループ', kw: '名目 グループ サークル 授業以外', go: () => showTab('cal') },
  { id: 'cal', name: 'カレンダー', where: '下の「カレンダー」タブ', desc: '課題・バイト・予定・休みを月の表で見る。上の年月をタップすると飛べる', kw: 'カレンダー 予定 スケジュール 月', go: () => showTab('cal') },
  { id: 'job', name: 'バイトの予定', where: 'カレンダーで日付をタップ →「＋ 予定」→ 種類を「バイト」', desc: '同じ曜日に4週分まとめて追加できる。夜勤もOK', kw: 'バイト アルバイト 勤務 塾', go: () => showTab('cal') },
  { id: 'income', name: '収入', where: '「収入」ボタン', desc: '月ごと・バイト先ごとの収入、1年と1か月の目標額の円グラフ、年間の上限まであといくら、時給からの見込み', kw: '収入 給料 お金 扶養 見込み 時給 上限', go: () => $('#incomeBtn').click() },
  { id: 'calDrag', name: '予定の変更・移動・複製・ゴミ箱で消す', where: 'カレンダーで予定を長押し（上の「時間」でも）', desc: '長押しして離すと「変更・移動・複製」を選べる。移動・複製は行き先の日（時間軸なら時刻も）をタップ。長押ししたまま動かすとそのまま移動、下に出るゴミ箱に落とすと消える（元に戻せる）', kw: '移動 動かす ドラッグ 長押し 日付を変える 削除 消す ゴミ箱 スワイプ 複製 コピー 同じ予定 変更 編集', go: () => showTab('cal') },
  { id: 'term', name: '学期', where: '時間割タブの上の「学期・休み」／上の学期の選択', desc: '前期・後期の切り替え、新しい学期づくり、開始日と終了日', kw: '学期 前期 後期 年度 新学期 開始日', grid: 1, go: () => goTerm('#termList') },
  { id: 'offday', name: '授業がない日・曜日の振替', where: '時間割タブの上の「学期・休み」', desc: '祝日や行事で授業がない日、ほかの曜日の授業をする日', kw: '祝日 振替 授業がない 休み', grid: 1, go: () => goTerm('#offFrom') },
  { id: 'intensive', name: '集中講義', where: '時間割の下', desc: '期間だけ決まってる授業を登録', kw: '集中講義 集中', grid: 1, go: () => showTab('grid') },
  { id: 'absence', name: '欠席の記録', where: '授業の詳細 →「詳細」', desc: '欠席の回数と、あと何回休めるか', kw: '欠席 出席 休める 単位', grid: 1, go: () => showTab('grid') },
  { id: 'cancel', name: '休講', where: '授業の詳細 →「詳細」', desc: 'その日だけ授業がないことにする。持ち物も次の回にずれる', kw: '休講', grid: 1, go: () => showTab('grid') },
  { id: 'syllabus', name: 'シラバス', where: '授業の詳細 →「詳細」', desc: 'シラバスのURLを貼っておいて、すぐ開ける', kw: 'シラバス URL', grid: 1, go: () => showTab('grid') },
  { id: 'tags', name: 'タグ（授業の色分け）', where: '授業の詳細 →「タグ」', desc: 'タグを付けると時間割が色分けされる', kw: 'タグ 色分け 分類 色', grid: 1, go: () => showTab('grid') },
  { id: 'short', name: '略名', where: '授業の詳細 → 授業名の横', desc: '時間割やホームに短い名前で出す', kw: '略名 短く 名前', grid: 1, go: () => showTab('grid') },
  { id: 'notes', name: 'メモ・一言日記', where: 'ホームの課題の下', desc: '今日だけのメモ、残すメモ、一言日記。過去の分はカレンダーで見返せる', kw: 'メモ 日記 ひとこと', go: () => showTab('today') },
  { id: 'share', name: '時間割の共有', where: '学期の画面 →「共有」', desc: 'リンクや共有コードで友達と時間割をやりとり。相手はアプリがなくても、リンクを開けば見られて空きコマも比べられる', kw: '共有 友達 送る コード リンク QR 空きコマ', grid: 1, go: () => openTermDlg('shareSec') },
  { id: 'backup', name: 'バックアップ・復元', where: '設定 → データ', desc: 'データをファイルに書き出す・戻す。機種変更やアプリ版への引っ越しに', kw: 'バックアップ 復元 引っ越し 機種変 データ', go: () => goSet('#exportBtn') },
  { id: 'ics', name: 'カレンダーに書き出す', where: '設定 → データの下', desc: '課題の締切と持ち物をスマホのカレンダーに入れる。前日21時に通知', kw: '書き出し ics 通知 リマインド Googleカレンダー', go: () => goSet('#icsBtn') },
  { id: 'notify', name: '通知', where: '設定 →「通知」', desc: '前の日の夜に持ち物と締切、バイトの前にお知らせ', kw: '通知 リマインド お知らせ', app: 1, go: () => goSet('#nOn') },
  { id: 'calSync', name: 'カレンダーからシフトを取り込む', where: '設定', desc: 'シフトボードなどでスマホのカレンダーに入った予定を、バイトとして取り込む', kw: 'シフトボード 取り込み 同期 連携', app: 1, go: () => goSet('#csList') },
  { id: 'theme', name: 'テーマ・文字', where: 'その他 → 見た目', desc: 'アプリの色とフォントを変える', kw: 'テーマ 色 フォント 文字 見た目', go: () => openLook('font') },
  { id: 'icon', name: 'アイコンの色', where: 'その他 → 見た目', desc: 'ホーム画面のアイコンの色を選ぶ', kw: 'アイコン 色', go: () => openLook('icon') },
  { id: 'times', name: '時限の時刻', where: '設定 → 時限', desc: '何限が何時からか。1つずらすと後ろもまとめてずらせる', kw: '時刻 何限 時限 開始 終了', grid: 1, go: () => goSet('#sTimes') },
  { id: 'weekStart', name: 'カレンダーの週のはじまり', where: 'カレンダーの下の「週のはじまり」／設定 → 使い方', desc: 'カレンダーを月曜はじまりか日曜はじまりにする', kw: '週 はじまり 始まり 月曜 日曜 曜日 カレンダー', go: () => goSet('#sWeekStart') },
  { id: 'sat', name: '土曜日を表示', where: '設定 → 表示', desc: '時間割に土曜の列を出す', kw: '土曜', grid: 1, go: () => goSet('#sSat') },
  { id: 'features', name: '機能のオン/オフ', where: '設定 → 使う機能', desc: 'バイト・共有・日記・ToDoなど、使わない機能を隠す。データは消えない', kw: '機能 オフ 隠す 非表示 いらない シンプル バイト 共有 日記 ToDo メモ 日課 ポイント', go: () => goSet('#setFeat') },
  { id: 'useGrid', name: '時間割を使う・使わない', where: '設定 → 機能', desc: '時間割まわりを隠して、予定管理だけで使う', kw: '時間割 いらない 隠す 社会人 予定管理', go: () => goSet('#sUseGrid') },
  { id: 'ai', name: 'AIの準備（APIキー）', where: '設定 → AI', desc: (PROVIDERS.gaku ? 'キーなしで使える「がくログのAI」（1日5回）を選ぶか、' : '') + '写真の読み取りに使うキーを入れる。Geminiなら無料枠あり', kw: 'AI APIキー キー Gemini がくログのAI 回数', go: () => openPhoto('guide') },
  { id: 'feedback', name: '目安箱', where: '目安箱のボタン', desc: '匿名で意見や不具合を送れる', kw: '意見 要望 バグ 不具合 目安箱', go: () => openUrl(FEEDBACK_URL) }
];
// 機能をさがす：項目ごとに、出すのに必要な機能（全部オンのときだけ出す）
const FEAT_NEED = {
  job: ['job'], income: ['job'], calSync: ['job'], photoPay: ['job', 'ai'], photoShift: ['job', 'ai'],
  photoGrid: ['grid', 'ai'], photoMemo: ['ai'], ai: ['ai'], aiMore: ['ai'], group: ['group'], grNews: ['group'], calShow: ['group'],
  spend: ['spend'], todo: ['todo'], todoAlarm: ['todo'], habit: ['habit'], alarm: ['alarm'], alarmEar: ['alarm'], exam: ['exam'], mood: ['diary'],
  share: ['grid', 'share'], friendGrid: ['grid', 'share'], points: ['points'], miniNote: ['grid']
};
const featShown = id => id === 'notes' ? featOn('memo') || featOn('diary') : (FEAT_NEED[id] || []).every(featOn);
function helpFeatures() {
  return FEATURES.filter(f =>
    (!f.app || isApp) && (!f.grid || state.useGrid) && featShown(f.id) && (f.id !== 'feedback' || FEEDBACK_URL) && (!f.when || f.when()));
}
// キーなし・AI失敗時のキーワード検索
function helpLocal(q) {
  const s = q.replace(/\s+/g, '');
  return helpFeatures().map(f => {
    let n = s.includes(f.name) ? 5 : 0;
    for (const k of f.kw.split(' ')) if (k && s.includes(k)) n += k.length;
    return { f, n };
  }).filter(x => x.n).sort((a, b) => b.n - a.n).slice(0, 3).map(x => x.f);
}
const helpPrompt = q => `あなたは学生向けアプリ「がくログ」の案内係です。ユーザーの質問に合う機能を、下の機能一覧の中からだけ選んでください。
一覧にない機能は「その機能はまだない」と正直に答え、作り話をしないでください。
JSONだけを出力してください。説明文やコードブロック記号は書かないでください。
一覧に書いていない細かい条件（手書き・PDF・ファイルの種類など）は、できる・できないを言い切らないで。「たぶんできるから試してみて」と近い機能を案内して。ある機能の条件を別の機能に当てはめないで。一覧にない機能やできることを作らないで。
形式: {"answer":"…","ids":["id1"]}
answerは2文以内の、やさしいタメ口の日本語。idsは関係が強い順に最大3つ。合うものがなければ空の配列。
機能一覧: ${JSON.stringify(helpFeatures().map(({ id, name, where, desc }) => ({ id, name, where, desc })))}
質問: ${q}`;

// 文字だけでAIに聞く
async function askText(prompt) {
  const p = state.provider, key = state.keys[p], model = modelOf(p);
  if (p === 'gaku') return gakuAsk(prompt);
  if (!key) throw new Error('設定でAPIキーを入れてね');
  const claude = p === 'claude';
  const r = await fetch(PROVIDERS[p].url, {
    method: 'POST',
    signal: aiCtl?.signal,
    headers: claude
      ? { 'content-type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' }
      : { 'Content-Type': 'application/json', 'Authorization': `Bearer ${key}` },
    body: JSON.stringify(claude
      ? { model, max_tokens: 1024, messages: [{ role: 'user', content: prompt }] }
      : { model, messages: [{ role: 'user', content: prompt }] })
  });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) {
    if (r.status === 429) throw new Error('回数制限に達したみたい。少し待ってね');
    throw new Error((Array.isArray(d) ? d[0] : d)?.error?.message || String(r.status));
  }
  if (claude) return (d.content || []).map(b => b.text || '').join('');
  const c = d.choices?.[0]?.message?.content;
  return Array.isArray(c) ? c.map(x => x.text || '').join('') : (c || '');
}

const helpDlg = document.createElement('dialog');
helpDlg.id = 'helpDlg';
helpDlg.innerHTML = '<div class="dlg">' +
  '<div class="dlgHead"><h2>機能をさがす</h2>' +
  '<button type="button" class="x" id="helpX" aria-label="閉じる">×</button></div>' +
  '<p class="hint">「こういうことできる？」って書いてみて</p>' +
  '<input id="helpQ" placeholder="例：課題をいつからホームに出すか変えたい" maxlength="100" autocomplete="off" aria-label="さがしたいこと">' +
  '<button type="button" class="primary" id="helpRun">さがす</button>' +
  '<p id="helpStatus" class="hint" aria-live="polite"></p>' +
  '<ul id="helpList" class="helpList"></ul></div>';
document.body.append(helpDlg);

const helpBtn = document.createElement('button');
helpBtn.type = 'button';
helpBtn.id = 'helpBtn';
helpBtn.textContent = '機能をさがす';
$('#settingsBtn').before(helpBtn);
helpBtn.onclick = () => {
  $('#helpQ').value = '';
  $('#helpStatus').textContent = '';
  $('#helpList').innerHTML = '';
  helpDlg.showModal();
};
$('#helpX').onclick = () => helpDlg.close();

function renderHelp(fs) {
  $('#helpList').innerHTML = fs.map(f =>
    `<li><b>${esc(f.name)}</b><span class="hint">${esc(f.where)}</span>` +
    `<p>${esc(f.desc)}</p><button type="button" data-help="${f.id}">開く</button></li>`).join('');
}
$('#helpList').addEventListener('click', e => {
  const f = FEATURES.find(x => x.id === e.target.closest('[data-help]')?.dataset.help);
  if (!f) return;
  helpDlg.close();
  setTimeout(f.go, 50);
});

let helpRunning = false;
$('#helpRun').onclick = async () => {
  const q = $('#helpQ').value.trim();
  if (!q || helpRunning) return;
  const st = $('#helpStatus'), local = helpLocal(q);
  if (!hasKey()) {
    renderHelp(local);
    st.textContent = local.length
      ? 'それっぽいのはこれかな'
      : '見つからなかった。短い言葉で探してみて（AIの準備をすると普通の文で探せるよ）';
    return;
  }
  helpRunning = true;
  $('#helpRun').disabled = true;
  aiBegin('#helpRun');
  st.textContent = 'AIに聞いてる…';
  try {
    const txt = await askText(helpPrompt(q));
    const s = txt.indexOf('{'), e = txt.lastIndexOf('}');
    const r = JSON.parse(txt.slice(s, e + 1));
    const fs = (Array.isArray(r.ids) ? r.ids : [])
      .map(id => helpFeatures().find(f => f.id === id)).filter(Boolean).slice(0, 3);
    renderHelp(fs);
    st.textContent = String(r.answer || (fs.length ? 'これが使えそう' : 'ぴったりの機能はないみたい'));
  } catch (err) {
    renderHelp(local);
    st.textContent = isAbort(err) ? '中止したよ'
      : `AIに聞けなかった（${friendlyError(err)}）` + (local.length ? '。キーワードで探した結果を出すね' : '');
  } finally {
    aiEnd('#helpRun');
    helpRunning = false;
    $('#helpRun').disabled = false;
  }
};
$('#helpQ').addEventListener('keydown', e => {
  if (e.key === 'Enter' && !e.isComposing) $('#helpRun').click();
});

/* ===== シフト表：バイト先ごとに読み方を覚える ===== */
const SH_LAYOUT_NAME = { auto: '表の形は自動', day: '1日ごとの表', grid: '1か月の表' };
const shMem = () => {
  const m = state.shiftByJob;
  return m && typeof m === 'object' && !Array.isArray(m) ? m : (state.shiftByJob = {});
};
function rememberShift(job, name, layout) {
  if (!job) return;
  shMem()[job] = { name, layout, v: 2, at: Date.now() };
  save();
}

const shJobBox = document.createElement('div');
shJobBox.className = 'shJobs';
const shMemHint = document.createElement('p');
shMemHint.id = 'shMemHint';
shMemHint.className = 'hint';
shiftDlg.querySelector('#shJob').closest('label').after(shJobBox, shMemHint);

function renderShJobs() {
  const m = shMem(), last = new Map();
  for (const e of state.events) if (e.kind === 'job' && e.title)
    if ((last.get(e.title) || '') < e.date) last.set(e.title, e.date);
  for (const k of Object.keys(m)) if (!last.has(k)) last.set(k, '');
  const jobs = [...last.keys()]
    .sort((a, b) => (m[b]?.at || 0) - (m[a]?.at || 0) || last.get(b).localeCompare(last.get(a)))
    .slice(0, 8);
  shJobBox.innerHTML = jobs.length
    ? '<p class="hint">カレンダーのバイト（タップで前回の読み方に）</p>' +
      jobs.map(j => `<button type="button" class="chip${m[j] ? ' mem' : ''}" data-shj="${esc(j)}">${esc(j)}</button>`).join('')
    : '';
  syncShMemHint();
}
function applyShMem(job) {
  const x = shMem()[job];
  if (x) {
    $('#shName').value = x.name || ''; // 空欄＝自分の分だけの表
    $('#shLayout').value = x.v === 2 && SH_LAYOUT_NAME[x.layout] ? x.layout : 'auto'; // 自動ができる前に覚えた形は使わない
    syncShName();
  }
  syncShMemHint();
}
function syncShMemHint() {
  const x = shMem()[$('#shJob').value.trim()];
  shMemHint.textContent = x
    ? x.name ? `前回（${md(new Date(x.at))}）は「${x.name}」・${(x.v === 2 && SH_LAYOUT_NAME[x.layout]) || '表の形は自動'}で読んだよ`
      : `前回（${md(new Date(x.at))}）は名前なし（自分の分だけの表）で読んだよ`
    : '';
  shMemHint.hidden = !x;
}
shJobBox.addEventListener('click', e => {
  const b = e.target.closest('[data-shj]');
  if (!b) return;
  $('#shJob').value = b.dataset.shj;
  applyShMem(b.dataset.shj);
});
shiftDlg.querySelector('#shJob').addEventListener('change', e => applyShMem(e.target.value.trim()));

/* ===== 共有グループ（Firebase） ===== */
const FB_VER = '13.0.0';
const FB_CONFIG = {
  apiKey: 'AIzaSyC_6pfg-scXIoqwJ5g-RdCuohEzudiLitM',
  authDomain: 'gakulog-39fb5.firebaseapp.com',
  projectId: 'gakulog-39fb5',
  storageBucket: 'gakulog-39fb5.firebasestorage.app',
  messagingSenderId: '543768102440',
  appId: '1:543768102440:web:f968e065445a54de1a571d'
};
const APP_URL = 'https://akkeymorimori-sketch.github.io/jikanwari/';
const GR_KEY = 'gakulog-group-v1'; // 自分の名前（Googleで同期してれば、ほかの端末にも state.grMe で届く）
const grMe = () => { try { return JSON.parse(localStorage.getItem(GR_KEY))?.name || state?.grMe || ''; } catch { return state?.grMe || ''; } };
const setGrMe = name => {
  localStorage.setItem(GR_KEY, JSON.stringify({ name }));
  if (state.grMe !== name) { state.grMe = name; save(); }
};

// Firebaseは使うときだけ読み込む
let fb = null, fbLoading = null;
function fbInit() {
  if (fb) return Promise.resolve(fb);
  return fbLoading ??= (async () => {
    const base = `https://www.gstatic.com/firebasejs/${FB_VER}/`;
    const [{ initializeApp }, A, F] = await Promise.all([
      import(base + 'firebase-app.js'),
      import(base + 'firebase-auth.js'),
      import(base + 'firebase-firestore.js')
    ]);
    const app = initializeApp(FB_CONFIG);
    // アプリ版でも固まらない書き方
    const auth = A.initializeAuth(app, { persistence: A.indexedDBLocalPersistence });
    await auth.authStateReady();
    if (!auth.currentUser) await A.signInAnonymously(auth);
    fb = { db: F.getFirestore(app), uid: auth.currentUser.uid, F, A, auth, app };
    return fb;
  })().catch(err => { fbLoading = null; throw err; });
}
function fbErr(err) {
  const c = String(err?.code || '');
  if (c.includes('permission-denied')) return 'できなかった（権限がないみたい）';
  if (c.includes('operation-not-allowed') || c.includes('admin-restricted')) return 'Firebaseの「匿名」ログインがオフになってるかも';
  if (c.includes('unavailable') || c.includes('network') || err instanceof TypeError) return 'ネットにつながってないかも';
  return `うまくいかなかった（${c || err?.message || 'エラー'}）`;
}

/* ===== がくログのAI（キー不要） ===== */
// サーバーの関数 ai（functions/ai.js）を呼ぶ。App Check で「本物のがくログから」を証明してから
let gakuLoading = null;
function gakuInit() {
  return gakuLoading ??= (async () => {
    const f = await fbInit();
    const base = `https://www.gstatic.com/firebasejs/${FB_VER}/`;
    const [AC, FN] = await Promise.all([import(base + 'firebase-app-check.js'), import(base + 'firebase-functions.js')]);
    const N = window.Capacitor?.Plugins?.FirebaseAppCheck;
    let provider;
    if (window.Capacitor?.isNativePlatform?.() && N) {
      // iPhone は App Attest、Android は Play Integrity（ネイティブのプラグインが証明をもらってくる）
      await N.initialize({ isTokenAutoRefreshEnabled: true });
      provider = new AC.CustomProvider({ getToken: async () => {
        const r = await N.getToken();
        return { token: r.token, expireTimeMillis: r.expireTimeMillis || Date.now() + 30 * 60000 };
      } });
    } else provider = new AC.ReCaptchaEnterpriseProvider(AI_RECAPTCHA);
    AC.initializeAppCheck(f.app, { provider, isTokenAutoRefreshEnabled: true });
    return FN.httpsCallable(FN.getFunctions(f.app, 'asia-northeast1'), 'ai', { timeout: 200000 });
  })().catch(err => { gakuLoading = null; throw err; });
}
const GAKU_LEFT = 'gakulog-ai-left'; // { day, left }（設定に出すだけ。本当の回数はサーバーが数えてる）
function gakuLeft() {
  try { const x = JSON.parse(localStorage.getItem(GAKU_LEFT)); return x?.day === ymd(new Date()) && Number.isFinite(x.left) ? x.left : null; } catch { return null; }
}
function gakuSetLeft(left) {
  try { localStorage.setItem(GAKU_LEFT, JSON.stringify({ day: ymd(new Date()), left })); } catch {}
  window.gakuLeftShow?.(false);
}
function gakuErr(err) {
  const c = String(err?.code || '').replace(/^functions\//, '');
  if (c === 'resource-exhausted') {
    gakuSetLeft(0);
    return '今日の分を使い切ったよ。明日（0時）また使えるよ。急ぎなら、' +
      (gakuCanMore() ? '設定 → AI で動画を見ると今日あと5回使えるよ（自分のキーのAIに切り替えてもいいよ）' : '設定 → AI で自分のキーのAIに切り替えてね');
  }
  if (c === 'unavailable') return '今はがくログのAIが混んでて使えないみたい。少しあとで試すか、設定 → AI で自分のキーのAIに切り替えてね';
  if (c === 'unauthenticated' || c === 'permission-denied' || /app.?check|attest|integrity/i.test(String(err?.message)))
    return 'このアプリが本物か確かめられなかった。アプリを最新にして、もう一度試してね';
  if (c === 'invalid-argument') return '画像か文字が大きすぎるみたい。範囲をしぼって試してね';
  if (c === 'deadline-exceeded') return '時間がかかりすぎて止まった。範囲をしぼるか、少しあとで試してね';
  if (err instanceof TypeError || /network|offline|failed to fetch|internet/i.test(String(err?.message))) return '通信できなかった。ネットにつながってるか確認してね';
  return 'うまく読み取れなかった。もう一回試してね';
}
// 動画の広告を見たら、今日あと5回（1日1回まで。アプリ版で広告が出せるときだけ）
const GAKU_BONUS = 'gakulog-ai-bonus'; // 動画で増やした日
const gakuBonusToday = () => { try { return localStorage.getItem(GAKU_BONUS) === ymd(new Date()); } catch { return false; } };
const gakuCanMore = () => !!window.ads?.video && !gakuBonusToday();
async function gakuMore(call) {
  if (!await window.ads.video()) return false;
  call ??= await gakuInit();
  try {
    const r = await call({ bonus: true });
    try { localStorage.setItem(GAKU_BONUS, ymd(new Date())); } catch {}
    if (Number.isFinite(r.data?.left)) gakuSetLeft(r.data.left);
    toast(`今日あと${r.data?.left ?? 5}回使えるよ。見てくれてありがとう！`);
    return true;
  } catch (err) {
    // もう今日は増やしてた（ほかの端末で見た…）
    if (String(err?.code || '').endsWith('already-exists')) {
      try { localStorage.setItem(GAKU_BONUS, ymd(new Date())); } catch {}
      const left = err.details?.left;
      if (Number.isFinite(left)) gakuSetLeft(left);
      return left > 0;
    }
    toast(gakuErr(err));
    return false;
  }
}
// 「本物か確かめられなかった」ときは、原因をさがす手がかりも出す（サーバーの返事・端末の証明が取れたか）
async function gakuWhy(err) {
  const c = String(err?.code || '').replace(/^functions\//, '');
  if (!(c === 'unauthenticated' || c === 'permission-denied' || /app.?check|attest|integrity/i.test(String(err?.message)))) return '';
  const N = window.Capacitor?.Plugins?.FirebaseAppCheck;
  const dev = !N ? 'なし' : await N.getToken().then(r => r?.token ? 'OK' : '空', e => String(e?.message || e).slice(0, 160));
  return `（くわしく：${c || '-'} ${String(err?.message || '').slice(0, 80)} / 端末の証明：${dev}）`;
}
async function gakuAsk(prompt, b64 = null) {
  const call = await gakuInit().catch(async err => { throw new Error(gakuErr(err) + await gakuWhy(err)); });
  aiCheck();
  let r;
  const ask = () => call({ prompt, ...(b64 && { image: b64 }) });
  try { r = await ask(); }
  catch (err) {
    // 使い切った → 動画を見るならあと5回にして、そのまま続ける
    const out = String(err?.code || '').endsWith('resource-exhausted');
    if (!out || !gakuCanMore()) throw new Error(gakuErr(err) + await gakuWhy(err));
    gakuSetLeft(0);
    if (!confirm('今日の分を使い切ったよ。\n動画の広告（30秒くらい）を最後まで見ると、今日あと5回使えるよ。見る？') || !await gakuMore(call))
      throw new Error(gakuErr(err));
    try { r = await ask(); }
    catch (err2) { throw new Error(gakuErr(err2) + await gakuWhy(err2)); }
  }
  aiCheck();
  if (Number.isFinite(r.data?.left)) gakuSetLeft(r.data.left);
  return String(r.data?.text || '');
}
// 読み取りの画面（読み取るボタンの下）にも「がくログのAI：今日あと◯回」
const GAKU_RUNS = ['#runOcr', '#shRun', '#mmRun', '#scanRun'];
function gakuTags() {
  const on = state.provider === 'gaku' && !!PROVIDERS.gaku, n = gakuLeft();
  const txt = n == null ? 'がくログのAI：1日5回まで' : n > 0 ? `がくログのAI：今日あと${n}回`
    : 'がくログのAI：今日の分は使い切ったよ' + (gakuCanMore() ? '（動画を見るとあと5回）' : '');
  for (const id of GAKU_RUNS) {
    const b = $(id);
    if (!b) continue;
    const at = b.parentElement.matches('.row') ? b.parentElement : b;
    let t = at.nextElementSibling;
    if (!t?.matches('.gakuTag')) {
      if (!on) continue;
      t = document.createElement('p');
      t.className = 'gakuTag hint';
      at.after(t);
    }
    t.hidden = !on;
    t.textContent = txt;
  }
}
// 読み取りの画面を開いたら出す（回数がわからなければサーバーに聞く）
new MutationObserver(ms => {
  if (state.provider !== 'gaku' || !ms.some(m => m.target.open && GAKU_RUNS.some(id => m.target.querySelector(id)))) return;
  gakuTags();
  window.gakuLeftShow();
}).observe(document.body, { attributes: true, attributeFilter: ['open'], subtree: true });

// 設定 → AI に「今日はあと◯回」（ask：わからなければサーバーに聞く）
window.gakuLeftShow = async (ask = true) => {
  gakuTags();
  const el = $('#sGakuLeft');
  if (!el) return;
  const n = gakuLeft();
  el.textContent = n == null ? '1日5回まで使えるよ' : n > 0 ? `今日はあと${n}回使えるよ` : '今日の分は使い切ったよ。明日また使えるよ';
  // 使い切ったら「動画を見て、今日あと5回」
  let b = $('#sGakuMore');
  if (!b) {
    b = document.createElement('button');
    b.type = 'button';
    b.id = 'sGakuMore';
    b.textContent = '動画を見て、今日あと5回ふやす';
    b.onclick = async () => { b.disabled = true; await gakuMore().catch(err => toast(gakuErr(err))); b.disabled = false; window.gakuLeftShow(false); };
    el.after(b);
  }
  b.hidden = !(n === 0 && gakuCanMore());
  if (!ask || n != null) return;
  try {
    const r = await (await gakuInit())({ peek: true });
    if (Number.isFinite(r.data?.left)) gakuSetLeft(r.data.left);
  } catch {}
};

// 画面
const groupDlg = document.createElement('dialog');
groupDlg.id = 'groupDlg';
groupDlg.innerHTML =
  '<div class="dlg">' +
  '<div class="dlgHead"><h2>共有グループ</h2><button type="button" class="x" id="gX" aria-label="閉じる">×</button></div>' +
  '<p class="hint">共有した予定だけがネット（Googleのサーバー）に上がるよ。時間割や日記、収入は今までどおりスマホの中だけ。</p>' +
  '<label>自分の名前（グループの人に見える）<input id="gMe" maxlength="20" placeholder="例：あきと"></label>' +
  '<p id="gStatus" class="hint"></p>' +
  '<ul id="gList"></ul>' +
  '<h3>グループを作る</h3>' +
  '<div class="row"><input id="gNew" maxlength="20" placeholder="例：家族" aria-label="グループの名前"><button type="button" id="gCreate">作る</button></div>' +
  '<h3>招待コードで入る</h3>' +
  '<div class="row"><input id="gJoinCode" maxlength="6" autocapitalize="characters" autocomplete="off" placeholder="6文字" aria-label="招待コード"><button type="button" id="gJoin">入る</button></div>' +
  '</div>';
document.body.append(groupDlg);

const grBtn = document.createElement('button');
grBtn.type = 'button';
grBtn.id = 'groupBtn';
grBtn.textContent = '共有グループ';
$('#settingsBtn').before(grBtn);

const gSay = t => { $('#gStatus').textContent = t; };
let grGroups = [];

async function loadGroups() {
  const { db, uid, F } = await fbInit();
  const q = F.query(F.collection(db, 'groups'), F.where('members', 'array-contains', uid));
  const snap = await F.getDocs(q);
  grGroups = snap.docs.filter(d => okFbId(d.id)).map(d => ({ id: d.id, ...d.data() }))
    .sort((a, b) => (a.name || '').localeCompare(b.name || '', 'ja')); grListen();
}
function renderGroups() {
  const uid = fb?.uid;
  $('#gList').innerHTML = grGroups.map(g => {
    const names = (g.members || []).map(m => (g.names?.[m] || '名前なし') + (m === uid ? '（自分）' : ''));
    return `<li class="gItem"><div><b>${esc(g.name || 'グループ')}</b> <small>${names.length}人</small></div>` +
      `<div class="gMembers">${esc(names.join('、'))}</div>` +
      `<div class="row"><button type="button" data-ginv="${g.id}">招待コードを出す</button>` +
      `<button type="button" class="danger" data-gleave="${g.id}">抜ける</button></div>` +
      `<div class="gInv" id="gInv-${g.id}" hidden></div></li>`;
  }).join('') || '<li class="muted">まだグループはないよ</li>';
}
// Googleで同期してる人：Firebase のアカウントを Google アカウントとつなげる
// ・はじめての端末：今の匿名のアカウントに Google をつなげる（ID はそのままなので、グループもそのまま）
// ・新しい端末：同じ Google でつながってる前の端末のアカウントに切り替える（グループに入り直さなくていい）
//   この端末だけで入ってるグループがあるときは、聞いてから（切り替えると、そのグループは入り直しになる）
// at：Google のアクセストークン（メールアドレスを見られる許可つき）
const FB_NOLINK = 'gakulog-fb-nolink';
async function fbGoogle(at) {
  const { auth, A, F, db } = await fbInit();
  const u = auth.currentUser;
  if (!u || u.providerData.some(p => p.providerId === 'google.com')) return 'ok';
  const cred = A.GoogleAuthProvider.credential(null, at);
  try {
    await A.linkWithCredential(u, cred);
    return 'linked';
  } catch (err) {
    if (err?.code !== 'auth/credential-already-in-use') throw err;
    const c2 = A.GoogleAuthProvider.credentialFromError?.(err) || cred;
    const mine = await F.getDocs(F.query(F.collection(db, 'groups'), F.where('members', 'array-contains', u.uid)));
    if (mine.docs.length) {
      if (localStorage.getItem(FB_NOLINK) === u.uid) return 'kept';
      const names = mine.docs.map(d => `「${d.data().name || 'グループ'}」`).join('');
      if (!confirm(`ほかの端末で入ってる共有グループを、この端末でも使う？
この端末だけで入ってる${names}は、招待コードで入り直しになるよ`)) {
        localStorage.setItem(FB_NOLINK, u.uid);
        return 'kept';
      }
    }
    await window.pushDrop?.(); // 切り替える前に、今のアカウントからこの端末の通知を外す（二重に届かないように）
    await A.signInWithCredential(auth, c2);
    fb.uid = auth.currentUser.uid;
    await loadGroups();
    if (groupDlg.open) renderGroups();
    return 'switched';
  }
}
window.fbGoogle = fbGoogle;

async function refreshGroups(msg = '') {
  await loadGroups();
  renderGroups();
  gSay(msg);
}

async function openGroups() {
  $('#gMe').value = grMe();
  $('#gList').innerHTML = '';
  if (!groupDlg.open) groupDlg.showModal();
  if (!navigator.onLine) return gSay('ネットにつながってないかも');
  gSay('読み込み中…');
  try { await refreshGroups(); } catch (err) { gSay(fbErr(err)); }
}
grBtn.onclick = openGroups;
$('#gX').onclick = () => groupDlg.close();

function needMe() {
  const n = $('#gMe').value.trim();
  if (!n) { alert('先に「自分の名前」を入れてね'); $('#gMe').focus(); return ''; }
  if (ngCheck(n)) { alert('名前に使えない言葉が入ってるみたい。書き直してね'); $('#gMe').focus(); return ''; }
  setGrMe(n);
  return n;
}

// 名前を変えたら、入ってる全部のグループに反映
$('#gMe').addEventListener('change', async e => {
  const n = e.target.value.trim().slice(0, 20);
  if (n && ngCheck(n)) {
    alert('名前に使えない言葉が入ってるみたい。書き直してね');
    e.target.value = grMe();
    return;
  }
  setGrMe(n);
  if (!n || !fb || !grGroups.length) return;
  const { db, uid, F } = fb;
  try {
    await Promise.all(grGroups.map(g => F.updateDoc(F.doc(db, 'groups', g.id), { [`names.${uid}`]: n })));
    await refreshGroups('名前を変えたよ');
  } catch (err) { gSay(fbErr(err)); }
});

// グループを作る
$('#gCreate').onclick = async () => {
  const me = needMe(); if (!me) return;
  const name = $('#gNew').value.trim().slice(0, 20);
  if (!name) return alert('グループの名前を入れてね');
  if (!name) return alert('グループの名前を入れてね');
  if (ngCheck(name)) return alert('グループの名前に使えない言葉が入ってるみたい。書き直してね');
    gSay('作ってるよ…');
  gSay('作ってるよ…');
  try {
    const { db, uid, F } = await fbInit();
    await F.addDoc(F.collection(db, 'groups'), {
      name, owner: uid, members: [uid], names: { [uid]: me }, at: F.serverTimestamp()
    });
    $('#gNew').value = '';
    await refreshGroups(`「${name}」を作ったよ。「招待コードを出す」から友達に送ってね`);
  } catch (err) { gSay(fbErr(err)); }
};

// 招待コード（見間違えやすい I・O・0・1 は使わない）
const INV_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const newCode = () => Array.from(crypto.getRandomValues(new Uint8Array(6)), b => INV_CHARS[b % 32]).join('');
async function makeInvite(gid) {
  const { db, uid, F } = await fbInit();
  const exp = Date.now() + 7 * 864e5;
  for (let i = 0; i < 4; i++) {
    const code = newCode();
    try {
      await F.setDoc(F.doc(db, 'invites', code), { gid, by: uid, exp: F.Timestamp.fromMillis(exp) });
      return { code, exp };
    } catch (err) {
      // 同じコードがもうあると弾かれるので、作り直す
      if (!String(err?.code).includes('permission-denied')) throw err;
    }
  }
  throw new Error('コードが作れなかった');
}

$('#gList').addEventListener('click', async e => {
  const inv = e.target.closest('[data-ginv]');
  const sh = e.target.closest('[data-gshare]');
  const cp = e.target.closest('[data-gcopy]');
  if (cp) {
    try { await navigator.clipboard.writeText(cp.dataset.gcopy); toast('招待コードをコピーしたよ'); }
    catch { prompt('これをコピーしてね', cp.dataset.gcopy); }
    return;
  }
  const lv = e.target.closest('[data-gleave]');

  if (inv) {
    const gid = inv.dataset.ginv;
    const box = $(`#gInv-${gid}`);
    box.hidden = false;
    box.textContent = '作ってるよ…';
    try {
      const { code, exp } = await makeInvite(gid);
      const g = grGroups.find(x => x.id === gid);
      box.innerHTML = `<p class="gCode">${code}</p>` +
        `<p class="hint" data-keep>${md(new Date(exp))}まで使えるよ。相手の「共有グループ」→「招待コードで入る」に入れてもらってね</p>` +
        `<div class="row"><button type="button" data-gcopy="${code}">コードをコピー</button>` +
        `<button type="button" data-gshare="${code}" data-gname="${esc(g?.name || '')}">送る</button></div>`;
    } catch (err) { box.textContent = fbErr(err); }
    return;
  }

  if (sh) {
    const text = `がくログの共有グループ「${sh.dataset.gname}」に招待するよ。\n` +
      `「共有グループ」→「招待コードで入る」にこのコードを入れてね：${sh.dataset.gshare}\n` +
      `（7日間使えるよ）\n${APP_URL}`;
    try {
      if (navigator.share) await navigator.share({ text });
      else { await navigator.clipboard.writeText(text); toast('コピーしたよ。LINEとかに貼ってね'); }
    } catch (err) {
      if (err?.name !== 'AbortError') alert(text);
    }
    return;
  }

  if (lv) {
    const g = grGroups.find(x => x.id === lv.dataset.gleave);
    if (!g || !confirm(`「${g.name}」から抜ける？\n（もう一度入るには招待コードがいるよ）`)) return;
    try {
      const { db, uid, F } = await fbInit();
      const ref = F.doc(db, 'groups', g.id);
      if (g.owner === uid) {
        // オーナーが抜けるときは、グループごと消す（予定を先に消さないと残っちゃう）
        if ((g.members || []).length > 1 &&
            !confirm(`作った人が抜けると「${g.name}」は消えて、みんなの共有予定もなくなるよ。いい？`)) return;
        const evs = await F.getDocs(F.collection(db, 'groups', g.id, 'events'));
        for (const d of evs.docs) await grWipeComments(F, db, d.ref);
        for (let i = 0; i < evs.docs.length; i += 400) {
          const b = F.writeBatch(db);
          for (const d of evs.docs.slice(i, i + 400)) b.delete(d.ref);
          await b.commit();
        }
        // 変更の記録も消す（ルールが古くて読めなくても、グループは消す。記録は30日で消える）
        try {
          const acts = await F.getDocs(F.collection(db, 'groups', g.id, 'acts'));
          for (let i = 0; i < acts.docs.length; i += 400) {
            const b = F.writeBatch(db);
            for (const d of acts.docs.slice(i, i + 400)) b.delete(d.ref);
            await b.commit();
          }
        } catch (err) { console.warn('変更の記録', err); }
        // 空きコママッチに出してもらった時間割も消す
        try {
          const gs = await F.getDocs(F.collection(db, 'groups', g.id, 'grids'));
          for (const d of gs.docs) await F.deleteDoc(d.ref);
        } catch (err) { console.warn('空きコマの時間割', err); }
        await F.deleteDoc(ref);
      } else {
        // 空きコママッチに出した自分の時間割は、抜ける前に消す（抜けたあとは消せない）
        try { await F.deleteDoc(F.doc(db, 'groups', g.id, 'grids', uid)); } catch (err) { console.warn('空きコマの時間割', err); }
        await F.updateDoc(ref, { members: F.arrayRemove(uid), [`names.${uid}`]: F.deleteField() });
      }
      if (state.grGridOn?.[g.id]) { delete state.grGridOn[g.id]; save(); }
      await refreshGroups(`「${g.name}」から抜けたよ`);
    } catch (err) { gSay(fbErr(err)); }
  }
});

// 招待コードで入る
$('#gJoin').onclick = async () => {
  const me = needMe(); if (!me) return;
  const code = $('#gJoinCode').value.trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
  if (code.length !== 6) return alert('招待コードは6文字だよ');
  const notFound = 'コードが見つからないか、期限が切れてるよ';
  gSay('確かめてるよ…');
  try {
    const { db, uid, F } = await fbInit();
    let inv;
    try { inv = await F.getDoc(F.doc(db, 'invites', code)); }
    catch (err) {
      if (String(err?.code).includes('permission-denied')) return gSay(notFound);
      throw err;
    }
    if (!inv.exists()) return gSay(notFound);
    const gid = inv.data().gid;
    if (grGroups.some(g => g.id === gid)) return gSay('もう入ってるグループだよ');
    await F.updateDoc(F.doc(db, 'groups', gid), { members: F.arrayUnion(uid), [`names.${uid}`]: me, join: code });
    $('#gJoinCode').value = '';
    await loadGroups();
    renderGroups();
    const g = grGroups.find(x => x.id === gid);
    gSay(`「${g?.name || 'グループ'}」に入ったよ`);
  } catch (err) { gSay(fbErr(err)); }
};

/* ===== 共有した予定（v61） ===== */
const GREV_KEY = 'gakulog-grev-v1';
// ほかの人が書いたドキュメントの ID は HTML の属性にそのまま入るので、アプリが作る形（自動の ID）だけ受け取る
// （"や< の入った ID を作られると、画面に変なものを埋め込まれる）
const okFbId = v => typeof v === 'string' && /^[A-Za-z0-9_-]{1,64}$/.test(v);
// 時刻・日付も形を確かめる（ルールでも弾いてるけど、画面に入れる前にもう一回）
const cleanGrEv = e => {
  const v = cleanGrEv0(e);
  // 何日も続く予定の終わる日（始まる日より後で90日まで。ほかはなし＝1日の予定）
  if (!(isYmd(v.endDate) && isYmd(v.date) && v.endDate > v.date && evDayDiff(v.date, v.endDate) <= 90)) delete v.endDate;
  return v;
};
const cleanGrEv0 = e => ({
  ...e, id: `g_${e.gid}_${e.doc}`,
  date: isYmd(e.date) ? e.date : '',
  start: /^\d{2}:\d{2}$/.test(e.start) ? e.start : '', end: /^\d{2}:\d{2}$/.test(e.end) ? e.end : '',
  title: String(e.title || ''), byName: String(e.byName || ''), own: String(e.own || ''), by: String(e.by || '')
});
const grEv = new Map();   // id → 共有した予定
let grNames = {};         // グループID → 名前
let grMyUid = '';
let grSync = {};          // グループID → 前に受け取った予定のいちばん新しい時刻（サーバーの時刻、ms）
let grFull = {};          // グループID → 全部を確かめた日
let grActs = {};          // グループID → 変更の記録（新しい順）
try {
  const c = JSON.parse(localStorage.getItem(GREV_KEY));
  if (c) {
    grNames = c.names || {};
    grMyUid = c.uid || '';
    grSync = c.sync || {}; grFull = c.full || {}; grActs = c.acts || {};
    for (const e of c.events || []) if (okFbId(e.gid) && okFbId(e.doc)) grEv.set(e.id, cleanGrEv(e));
    for (const g in grActs) grActs[g] = okFbId(g) && Array.isArray(grActs[g]) ? grActs[g].filter(a => okFbId(a?.id)) : [];
  }
} catch {}
window.grShared = [...grEv.values()];

function grSaveCache() {
  window.grShared = [...grEv.values()];
  try {
    localStorage.setItem(GREV_KEY, JSON.stringify({
      uid: fb?.uid || grMyUid, names: grNames, events: window.grShared, sync: grSync, full: grFull, acts: grActs
    }));
  } catch {}
}
function findAnyEv(id) { return state.events.find(x => x.id === id) || grEv.get(id); }
function grIsMine(e) { return !e.gid || e.own === (fb?.uid || grMyUid); }
function grLabel(e) {
  return `${grIsNew(e) ? ' <span class="newMk">NEW</span>' : ''} <span class="from" data-ico="group">${esc(grNames[e.gid] || 'グループ')}${e.lock ? '🔒' : ''}${e.byName ? '・' + esc(e.byName) : ''}</span>`;
}
const grFail = err => alert(fbErr(err));

// サーバーの予定 → アプリの形
const tsMs = v => typeof v?.toMillis === 'function' ? v.toMillis() : 0;
function toGrEv(gid, d) {
  if (!okFbId(gid) || !okFbId(d.id)) return null;
  const x = d.data({ serverTimestamps: 'estimate' });
  return cleanGrEv({
    id: `g_${gid}_${d.id}`, doc: d.id, gid,
    date: String(x.date || ''),
    kind: ['job', 'exam', 'other'].includes(x.kind) ? x.kind : 'other',
    title: String(x.title || '').slice(0, 60),
    start: String(x.start || ''), end: String(x.end || ''),
    own: String(x.own || ''), by: String(x.by || ''), byName: String(x.byName || ''),
    lock: x.lock === true, at: tsMs(x.at)
  });
}

// グループごとに見張る（変わったらすぐ届く）
// 読む回数を増やさないように：
// ・はじめて：60日前から先の予定を全部読む
// ・2回目から：前に受け取ったあとに変わった予定だけ（at が新しいもの）。何も変わってなければ1回分しか読まない
// ・消えた予定は変更の記録（acts の del）で知る
// ・古い版（1.0）は記録を書かないので、消した予定に気づけるように1日1回だけ全部を確かめる（1.0 の人がいなくなったら false に）
const GR_RECHECK = true;
const GR_DAYS = 60, GR_SLACK = 60e3; // サーバーの時刻のずれの分、少し前から読む（同じ予定を読み直すだけ）
const ACT_KEEP = 14, ACT_MAX = 50;   // 変更の記録は14日・50件まで手元に置く
const grUnsub = new Map();
let grWatchAt = 0;
function grListen() {
  if (!fb) return;
  grMyUid = fb.uid;
  const ids = new Set(grGroups.map(g => g.id));
  grNames = Object.fromEntries(grGroups.map(g => [g.id, g.name || 'グループ']));
  for (const [gid, un] of grUnsub) if (!ids.has(gid)) { un(); grUnsub.delete(gid); }
  for (const e of [...grEv.values()]) if (!ids.has(e.gid)) grEv.delete(e.id);
  for (const m of [grSync, grFull, grActs]) for (const gid of Object.keys(m)) if (!ids.has(gid)) delete m[gid];
  for (const gid of ids) if (!grUnsub.has(gid)) grUnsub.set(gid, grWatch(gid));
  grSeenInit(ids);
  grSaveCache(); grRedraw();
}
function grWatch(gid) {
  const { db, F } = fb;
  grWatchAt = Date.now();
  const from = ymd(addDays(new Date(), -GR_DAYS)), today = ymd(new Date());
  const evCol = F.collection(db, 'groups', gid, 'events');
  const since = grSync[gid];
  if (since && GR_RECHECK && grFull[gid] !== today) grRecheck(gid, from, today).catch(err => console.warn('共有した予定', err));
  if (!since) grFull[gid] = today;
  const q = since ? F.query(evCol, F.where('at', '>', F.Timestamp.fromMillis(since - GR_SLACK)))
    : F.query(evCol, F.where('date', '>=', from));
  const u1 = F.onSnapshot(q, snap => {
    for (const ch of snap.docChanges()) {
      const id = `g_${gid}_${ch.doc.id}`;
      // どちらの問い合わせでも「外れた」＝消えた（at は書くたびに新しくなるので、ほかの理由では外れない）
      if (ch.type === 'removed') { grEv.delete(id); continue; }
      const e = toGrEv(gid, ch.doc);
      if (!e) continue;
      if (e.date >= from) grEv.set(id, e); else grEv.delete(id);
      if (!ch.doc.metadata?.hasPendingWrites) grSync[gid] = Math.max(grSync[gid] || 0, e.at);
    }
    grSaveCache(); grRedraw();
  }, err => console.warn('共有した予定', err));
  // 変更の記録：前に受け取ったあとの分だけ
  const list = grActs[gid] || [];
  const aSince = Math.max(list[0]?.at || 0, Date.now() - ACT_KEEP * 864e5) - GR_SLACK;
  const qa = F.query(F.collection(db, 'groups', gid, 'acts'),
    F.where('at', '>', F.Timestamp.fromMillis(aSince)), F.orderBy('at', 'desc'), F.limit(ACT_MAX));
  const u2 = F.onSnapshot(qa, snap => {
    const l = grActs[gid] ||= [];
    for (const ch of snap.docChanges()) {
      if (ch.type === 'removed') continue; // 50件を超えて押し出されただけ
      const a = toGrAct(gid, ch.doc);
      if (!a) continue;
      const i = l.findIndex(x => x.id === a.id);
      if (i >= 0) l[i] = a; else l.push(a);
      if (a.type === 'del') grEv.delete(`g_${gid}_${a.eid}`);
    }
    const old = Date.now() - ACT_KEEP * 864e5;
    grActs[gid] = l.filter(a => a.at > old).sort((x, y) => y.at - x.at).slice(0, ACT_MAX);
    grSaveCache(); grRedraw();
  }, err => console.warn('変更の記録', err));
  return () => { u1(); u2(); };
}
// 1日1回、全部を読んで、もうない予定を手元から消す
async function grRecheck(gid, from, today) {
  const { db, F } = fb;
  const snap = await F.getDocs(F.query(F.collection(db, 'groups', gid, 'events'), F.where('date', '>=', from)));
  const have = new Set();
  for (const d of snap.docs) {
    const e = toGrEv(gid, d);
    if (!e) continue;
    have.add(e.id); grEv.set(e.id, e);
    grSync[gid] = Math.max(grSync[gid] || 0, e.at);
  }
  for (const e of [...grEv.values()]) if (e.gid === gid && !have.has(e.id)) grEv.delete(e.id);
  grFull[gid] = today;
  grSaveCache(); grRedraw();
}
function toGrAct(gid, d) {
  if (!okFbId(d.id)) return null;
  const x = d.data({ serverTimestamps: 'estimate' });
  return {
    id: d.id, gid, type: ['add', 'edit', 'del'].includes(x.type) ? x.type : 'edit', eid: String(x.eid || ''),
    title: String(x.title || '').slice(0, 60), date: String(x.date || ''),
    by: String(x.by || ''), byName: String(x.byName || '').slice(0, 20), at: tsMs(x.at)
  };
}
// しばらく閉じてたら見張りを付け直す（30分以上切れてると、つなぎ直すときに前に読んだ分まで読み直しになるので、新しい時刻から）
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState !== 'visible' || !fb || !grUnsub.size || Date.now() - grWatchAt < 30 * 60e3) return;
  for (const un of grUnsub.values()) un();
  grUnsub.clear();
  grListen();
});

let grTimer = 0;
function grRedraw() {
  clearTimeout(grTimer);
  grTimer = setTimeout(() => {
    if (evEditId && !findAnyEv(evEditId)) endEvEdit();
    renderShareSel();
    renderAll();
    scheduleNotify();
  }, 300);
}

// 書き込み
function grData(v) {
  return {
    date: v.date, kind: v.kind, title: v.title || '', start: v.start || '', end: v.end || '',
    // 何日も続く予定だけ送る（1日の予定には付けない。ルールが古くても1日の予定は今までどおり書ける）
    ...(isYmd(v.endDate) && v.endDate > v.date && { endDate: v.endDate }),
    // lockSet：編集の保存で決めたロック（送る前に編集が終わってチェックが外れるので、先に読んで渡す）
    lock: typeof v.lockSet === 'boolean' ? v.lockSet
      : (evEditId || !v.doc) ? $('#evLock')?.checked === true : v.lock === true,
    by: fb.uid, byName: grMe(), at: fb.F.serverTimestamp()
  };
}
// 予定を書くときは、同じバッチで「変更の記録」（acts）も1件書く（誰が何をしたか・新着の数。30日で消える）
const ACT_DAYS = 30;
function grAct(F, db, b, gid, type, eid, v) {
  b.set(F.doc(F.collection(db, 'groups', gid, 'acts')), {
    type, eid, title: String(v.title || '').slice(0, 200), date: String(v.date || ''),
    by: fb.uid, byName: grMe(), at: F.serverTimestamp(), exp: F.Timestamp.fromMillis(Date.now() + ACT_DAYS * 864e5)
  });
}
// Firebase のルールがまだ古い（記録を書けない）ときは、予定だけ書き直す
let grActsOk = true;
async function grCommit(F, db, ops, act) {
  const run = withAct => {
    const b = F.writeBatch(db);
    ops(b);
    if (withAct) grAct(F, db, b, ...act);
    return b.commit();
  };
  if (!grActsOk) return run(false);
  try { return await run(true); } catch (err) {
    if (!String(err?.code).includes('permission-denied')) throw err;
    await run(false);
    grActsOk = false;
  }
}
async function grAdd(gid, v) {
  const { db, F } = await fbInit();
  const ref = F.doc(F.collection(db, 'groups', gid, 'events')), d = { ...grData(v), own: fb.uid };
  await grCommit(F, db, b => b.set(ref, d), [gid, 'add', ref.id, d]);
  return ref;
}
async function grUpdate(e, v) {
  const { db, F } = await fbInit();
  const d = grData({ ...e, ...v });
  if (!d.endDate && e.endDate) d.endDate = F.deleteField(); // 1日の予定に戻した
  return grCommit(F, db, b => b.update(F.doc(db, 'groups', e.gid, 'events', e.doc), d), [e.gid, 'edit', e.doc, d]);
}
async function grDelete(e) {
  const { db, F } = await fbInit();
  const ref = F.doc(db, 'groups', e.gid, 'events', e.doc);
  await grCommit(F, db, b => b.delete(ref), [e.gid, 'del', e.doc, e]);
  try { await grWipeComments(F, db, ref); } catch (err) { console.warn('comments', err); }
}
// 予定の下のコメントをまとめて消す
async function grWipeComments(F, db, ref) {
  const cs = await F.getDocs(F.collection(ref, 'comments'));
  for (let i = 0; i < cs.docs.length; i += 400) {
    const b = F.writeBatch(db);
    for (const d of cs.docs.slice(i, i + 400)) b.delete(d.ref);
    await b.commit();
  }
}

// 予定の入力欄に「共有」
const evShareRow = document.createElement('label');
evShareRow.id = 'evShareRow';
evShareRow.innerHTML = '共有<select id="evShare"></select>';
($('#evEnd').closest('.row') || $('#evEnd')).after(evShareRow);
function renderShareSel() {
  const sel = $('#evShare'), v = sel.value;
  sel.innerHTML = '<option value="">しない（自分だけ）</option>' +
    Object.entries(grNames).map(([id, n]) => `<option value="${id}">${esc(n)}</option>`).join('');
  sel.value = grNames[v] ? v : '';
  evShareRow.hidden = !Object.keys(grNames).length; syncLockUI();

}
const evForm = () => ({
  kind: $('#evKind').value, title: $('#evTitle').value.trim(),
  start: $('#evStart').value, end: $('#evEnd').value
});

// 追加
const evAddLocal = $('#evAdd').onclick;
$('#evAdd').onclick = () => {
  const gid = featOn('group') ? $('#evShare').value : ''; // 共有グループがオフなら送らない
  if (!gid) return evAddLocal();
  if (!grMe()) return alert('先に「共有グループ」で自分の名前を入れてね');
  const span = evSpanDays();
  if (span < 0) return alert('終わる日は、始まる日と同じか後にしてね');
  const v = evForm();
  if (ngCheck(v.title)) return alert('タイトルに使えない言葉が入ってるみたい。書き直してね');
  let dates;
  if (calMulti) {
    dates = [...calPicks].sort();
    if (!dates.length) return alert('カレンダーで日付を選んでね');
  } else {
    const n = $('#evWeekly').checked ? 4 : 1;
    dates = Array.from({ length: n }, (_, k) => ymd(addDays(parseYmd(evStartDay()), 7 * k)));
  }
  for (const date of dates) grAdd(gid, { ...v, date, ...(span > 0 && { endDate: ymd(addDays(parseYmd(date), span)) }) }).catch(grFailSpan(span > 0));
  rememberPreset(v);
  $('#evTitle').value = '';
  $('#evMemo').value = '';
  $('#evWeekly').checked = false;
  calMulti = false; calPicks.clear();
  renderEvSuggest(); renderCal(); renderDay();
  renderPicks(`「${grNames[gid]}」に${dates.length > 1 ? dates.length + '日' : ''}共有したよ`);
};

// 「変更を保存」：種類・名前・時刻・日付・メモ・共有をまとめて保存する
// 自分だけの予定は「変更する範囲」の全部に同じ変更をして、日付は同じ日数ずらす（取り込んだ予定の日付はそのまま）
function saveEvEdit() {
  const e = findAnyEv(evEditId);
  if (!e) return endEvEdit();
  if (grLocked(e)) return alert(grLockMsg(e));
  const gid = featOn('group') ? $('#evShare')?.value || '' : '';
  const v = evForm();
  if (gid && ngCheck(v.title)) return alert('タイトルに使えない言葉が入ってるみたい。書き直してね');
  const memo = $('#evMemo').value.trim().slice(0, 2000);
  const lockSet = $('#evLock')?.checked === true;
  const to = $('#evDate').value;
  const delta = isYmd(to) ? evDayDiff(e.date, to) : 0;
  const span = evSpanDays();
  if (span < 0) return alert('終わる日は、始まる日と同じか後にしてね');
  const endOf = d => span > 0 ? { endDate: ymd(addDays(parseYmd(d), span)) } : { endDate: '' }; // 何日も続くか（共有の予定・共有をやめるとき）
  const moveDate = x => delta && x.src !== 'cal' ? ymd(addDays(parseYmd(x.date), delta)) : x.date;
  let msg = '予定を変更したよ', n = 1;

  if (!e.gid) {
    const ts = evTargets($('#evScope').value);
    if (!ts.length) return endEvEdit();
    if (gid && !grMe()) return alert('先に「共有グループ」で自分の名前を入れてね');
    n = ts.length;
    const skip = delta ? ts.filter(x => x.src === 'cal').length : 0;
    const cidv = examCidOf(v.kind);
    // 「種類・名前が同じ」は時間がそれぞれ違うので、変えた所（種類・名前・時刻・メモ）だけを全部に入れる
    const byName = $('#evScope').value === 'name';
    const diff = byName ? Object.fromEntries(Object.entries(v).filter(([key, val]) => e[key] !== val)) : v;
    const memoChanged = !byName || (e.memo || '') !== memo;
    const apply = () => {
      for (const x of ts) {
        Object.assign(x, diff, { date: moveDate(x) });
        if (span > 0) x.endDate = ymd(addDays(parseYmd(x.date), span)); else delete x.endDate; // 何日か続くかは、入れた期間の長さで
        if (memoChanged) { if (memo) x.memo = memo; else delete x.memo; }
        if (cidv) { delete x.cid; Object.assign(x, cidv); }
        if (x.kind !== 'exam') delete x.cid;
      }
    };
    if (gid) {
      // 自分だけの予定 → グループに共有
      apply();
      for (const x of ts) grAdd(gid, { ...x, lockSet }).catch(grFailSpan(!!x.endDate));
      const ids = new Set(ts.map(x => x.id));
      state.events = state.events.filter(x => !ids.has(x.id));
      save();
      msg = `${n > 1 ? n + '件を' : ''}「${grNames[gid]}」に共有したよ`;
    } else {
      msg = (!delta ? (n > 1 ? `${n}件まとめて変更したよ` : msg)
        : n > 1 ? `${n}件を${Math.abs(delta)}日${delta > 0 ? '後ろ' : '前'}にずらして保存したよ`
        : `${md(parseYmd(moveDate(e)))}に移動して保存したよ`) +
        (skip ? `（取り込んだ予定${skip}件の日付はそのまま）` : '');
      // 自分だけの予定のままなら「元に戻す」できる（保存と描き直しも withUndo がやる）
      const date = moveDate(e);
      withUndo(msg, apply);
      rememberPreset(v);
      endEvEdit();
      afterSave(date);
      return;
    }
  } else if (gid === e.gid) {
    grUpdate(e, { ...v, date: moveDate(e), ...endOf(moveDate(e)), lockSet }).catch(grFailSpan(span > 0));
    if (delta) msg = `${md(parseYmd(moveDate(e)))}に移動して保存したよ`;
  } else if (!gid) {
    // 共有をやめて自分だけに
    if (!confirm('グループから外して、自分だけの予定にする？\n（グループの人の画面からは消えるよ）')) return;
    state.events.push({ id: uid(), date: moveDate(e), ...v, ...(span > 0 && endOf(moveDate(e))), ...(memo && { memo }) });
    save();
    grDelete(e).catch(grFail);
  } else {
    // 別のグループへ
    grAdd(gid, { ...e, ...v, date: moveDate(e), ...endOf(moveDate(e)), lockSet }).then(() => grDelete(e)).catch(grFailSpan(span > 0));
    msg = `「${grNames[gid]}」に移したよ`;
  }
  const date = moveDate(e);
  rememberPreset(v);
  endEvEdit();
  afterSave(date);
  toast(msg);

  // 移した日をカレンダーで選んで描き直す
  function afterSave(d) {
    if (delta) {
      calSel = d;
      const sd = parseYmd(d);
      calMonth = new Date(sd.getFullYear(), sd.getMonth(), 1);
    }
    renderEvSuggest(); renderAll(); renderCal(); renderDay();
  }
}

// 「削除」：自分だけの予定は「変更する範囲」の全部、共有した予定はその1件
const grDelAsk = e => confirm(`「${grNames[e.gid] || 'グループ'}」の予定を消す？\nグループの全員の画面から消えるよ`);
function delEvEdit() {
  const e = findAnyEv(evEditId);
  if (!e) return endEvEdit();
  if (grLocked(e)) return alert(grLockMsg(e));
  if (e.gid) {
    if (!grDelAsk(e)) return;
    grDelete(e).catch(grFail);
    return endEvEdit();
  }
  const ts = evTargets($('#evScope').value);
  if (!ts.length) return endEvEdit();
  if (!confirm(ts.length > 1 ? `${ts.length}件の予定をまとめて消す？` : 'この予定を消す？')) return;
  const ids = new Set(ts.map(x => x.id));
  state.events = state.events.filter(x => !ids.has(x.id));
  save(); renderCal();
  endEvEdit();
  if (ts.length > 1) renderPicks(`${ts.length}件消したよ`);
}
$('#evSave').onclick = saveEvEdit;
$('#evDel').onclick = delEvEdit;
$('#dayList').addEventListener('click', ev => {
  const b = ev.target.closest('[data-evdel]');
  const e = b && grEv.get(b.dataset.evdel);
  if (!e) return;
  ev.stopImmediatePropagation();
  if (!grDelAsk(e)) return;
  if (e.id === evEditId) endEvEdit();
  grDelete(e).catch(grFail);
}, true);

renderShareSel();
// グループに入ってる人は、起動したら見張りを始める（共有グループをオフにしてたらつながない）
if (grMe()) setTimeout(() => {
  if (navigator.onLine && featOn('group')) loadGroups().catch(err => console.warn('共有グループ', err));
}, 2000);

/* ===== 共有グループの新着（ほかの人の追加・変更・削除に気づく） ===== */
// state.grSeen[gid] = { at: 最近の変更を見た時刻, base: このグループを初めて見た時刻（それより前の予定には NEW を付けない） }
// state.grOpen[予定のid] = 開いたときの予定の at（そのあと誰かが変えたら、また NEW）
// どちらも state に入れてるので、Googleで同期してれば PC とスマホで見た分がそろう
function grMine() { return fb?.uid || grMyUid; }
function grSeenInit(ids) {
  let ch = false;
  for (const gid of ids) if (!state.grSeen[gid]) { state.grSeen[gid] = { at: Date.now(), base: Date.now() }; ch = true; }
  for (const gid of Object.keys(state.grSeen)) if (!ids.has(gid)) { delete state.grSeen[gid]; ch = true; }
  for (const id of Object.keys(state.grOpen)) if (!grEv.has(id)) { delete state.grOpen[id]; ch = true; }
  if (ch) save();
}
// まだ見てない、ほかの人の変更
function grUnseen(gid) {
  const s = state?.grSeen?.[gid];
  return s ? (grActs[gid] || []).filter(a => a.by !== grMine() && a.at > s.at) : [];
}
const grNewCount = () => featOn('group') ? Object.keys(grNames).reduce((n, gid) => n + grUnseen(gid).length, 0) : 0;
// ほかの人が足した・変えた予定で、まだ開いてないもの
function grIsNew(e) {
  if (!e?.gid || !e.by || e.by === grMine() || !e.at) return false;
  const s = state?.grSeen?.[e.gid];
  return !!s && e.at > s.base && e.at > (state.grOpen?.[e.id] || 0) && Date.now() - e.at < 14 * 864e5; // 14日たったら NEW は消す
}
// 開いたら NEW を消す
{
  const se = startEvEdit;
  startEvEdit = function (id) {
    const e = findAnyEv(id);
    if (grIsNew(e)) { state.grOpen[e.id] = e.at; save(); grBadge(); }
    return se.apply(this, arguments);
  };
}

// その他タブの「共有グループ」に赤丸、下のバーの「その他」に点
function grBadge() {
  const n = grNewCount(), btn = $('#groupBtn'), tab = $('#tabbar [data-tab="more"]');
  if (btn) {
    let b = btn.querySelector('.grNewN');
    if (!b) { b = document.createElement('span'); b.className = 'grNewN'; btn.append(b); }
    b.textContent = n > 99 ? '99+' : n;
    b.hidden = !n;
    btn.setAttribute('aria-label', n ? `共有グループ（新着${n}件）` : '共有グループ');
  }
  if (tab) {
    let d = tab.querySelector('.tabDot');
    if (!d) { d = document.createElement('span'); d.className = 'tabDot'; d.setAttribute('aria-hidden', 'true'); tab.append(d); }
    d.hidden = !n;
  }
}

// 共有グループの画面：「最近の変更」
const ACT_WORD = { add: '追加', edit: '変更', del: '削除' };
function ago(ms) {
  const m = Math.floor((Date.now() - ms) / 60e3);
  if (m < 1) return 'たった今';
  if (m < 60) return `${m}分前`;
  if (m < 24 * 60) return `${Math.floor(m / 60)}時間前`;
  return md(new Date(ms));
}
// 「グループ」と「最近の変更」をタブで切り替える（全部並べるとごちゃつくので）
const gTabs = document.createElement('div');
gTabs.className = 'gTabs';
gTabs.setAttribute('role', 'tablist');
gTabs.innerHTML = '<button type="button" role="tab" data-gtab="groups">グループ</button>' +
  '<button type="button" role="tab" data-gtab="acts">最近の変更<span class="grNewN" hidden></span></button>';
const gActs = document.createElement('div');
gActs.id = 'gActs';
$('#gStatus').after(gTabs, gActs);
function setGrTab(t) {
  groupDlg.dataset.tab = t;
  for (const b of gTabs.querySelectorAll('[data-gtab]')) {
    b.classList.toggle('on', b.dataset.gtab === t);
    b.setAttribute('aria-selected', b.dataset.gtab === t);
  }
  if (t === 'acts') grMarkSeen();
  drawGrTabN();
}
function drawGrTabN() {
  const n = grNewCount(), b = gTabs.querySelector('.grNewN');
  b.textContent = n > 99 ? '99+' : n;
  b.hidden = !n;
}
gTabs.addEventListener('click', e => {
  const b = e.target.closest('[data-gtab]');
  if (b) setGrTab(b.dataset.gtab);
});
let grShownSeen = {}; // 画面を開いたときの「見た時刻」（開いてる間は、新しく来た分に印を付けたままにする）
function renderGrActs() {
  const all = Object.keys(grNames).flatMap(gid => grActs[gid] || []).filter(a => a.by !== grMine())
    .sort((x, y) => y.at - x.at).slice(0, 30);
  gActs.hidden = gTabs.hidden = !Object.keys(grNames).length;
  gActs.innerHTML = (all.length ? '<ul class="gActList">' + all.map(a => {
    const isNew = a.at > (grShownSeen[a.gid] ?? Infinity);
    const when = isYmd(a.date) ? md(parseYmd(a.date)) + ' ' : '';
    return `<li><button type="button" class="gAct${isNew ? ' new' : ''}${a.type === 'del' ? ' del' : ''}" data-gact="${esc(a.id)}" data-gid="${esc(a.gid)}">` +
      `${isNew ? '<span class="newMk">NEW</span>' : ''}<b>${esc(a.byName || '名前なし')}さん</b>が<span class="actW ${a.type}">${ACT_WORD[a.type]}</span>` +
      `<span class="actT">${esc(when)}${esc(a.title || '予定')}</span>` +
      `<small data-ico="group">${esc(grNames[a.gid] || 'グループ')}・${ago(a.at)}</small></button></li>`;
  }).join('') + '</ul>' : '<p class="hint">ほかの人が予定を追加・変更・削除すると、ここに出るよ</p>');
}
// 見たことにする（画面を開いてる間に届いた分も）
function grMarkSeen() {
  let ch = false;
  for (const gid of Object.keys(grNames)) {
    const s = state.grSeen[gid];
    const last = (grActs[gid] || [])[0]?.at || 0;
    if (s && last > s.at) { s.at = last; ch = true; }
  }
  if (ch) save();
  grBadge();
}
gActs.addEventListener('click', e => {
  const b = e.target.closest('[data-gact]');
  if (!b) return;
  const a = (grActs[b.dataset.gid] || []).find(x => x.id === b.dataset.gact);
  if (!a) return;
  const ev = grEv.get(`g_${a.gid}_${a.eid}`);
  if (!ev) return toast(a.type === 'del' ? 'この予定は削除されたよ' : 'この予定はもうないみたい');
  groupDlg.close();
  showTab('cal');
  calSel = ev.date;
  const d = parseYmd(ev.date);
  calMonth = new Date(d.getFullYear(), d.getMonth(), 1);
  renderCal(); renderDay();
  startEvEdit(ev.id);
});
// 開いたら：最近の変更を出して、新着は0に。グループの一覧にはグループごとの新着の数
{
  const og = openGroups;
  openGroups = async function () {
    grShownSeen = Object.fromEntries(Object.keys(grNames).map(gid => [gid, state.grSeen[gid]?.at ?? Infinity]));
    renderGrActs();
    setGrTab(grNewCount() ? 'acts' : 'groups'); // 新着があれば「最近の変更」から
    return og.apply(this, arguments);
  };
  grBtn.onclick = () => openGroups();
  const rg = renderGroups;
  renderGroups = function () {
    rg.apply(this, arguments);
    for (const li of $('#gList').querySelectorAll('.gItem')) {
      const gid = li.querySelector('[data-ginv]')?.dataset.ginv;
      const n = (grActs[gid] || []).filter(a => a.by !== grMine() && a.at > (grShownSeen[gid] ?? Infinity)).length;
      if (n) li.querySelector('b').insertAdjacentHTML('afterend', ` <span class="grNewN">新着${n}</span>`);
    }
  };
}
// 届いたら描き直す
{
  const rd = grRedraw;
  grRedraw = function () {
    rd.apply(this, arguments);
    if (!groupDlg.open) return grBadge();
    renderGrActs();
    if (groupDlg.dataset.tab === 'acts') grMarkSeen(); else grBadge();
    drawGrTabN();
  };
}
setTimeout(grBadge, 0); // state を読み込んだあと（この section は state の読み込みより前に動く）

/* ===== 共有グループのプッシュ通知（アプリ版だけ） ===== */
// 通知を送るのは Cloud Functions（functions/index.js）。アプリは送り先と設定を users/{uid} に置くだけ：
// ・tokens.{端末ID} = { t: 通知トークン, p: ios | android, at }（トークン・アカウント・オンオフが変わったときだけ書く）
// ・mode.{グループID} = all（すべて）| near（今日・明日だけ）| off
const FM = isApp ? window.Capacitor?.Plugins?.FirebaseMessaging : null;
const PUSH_KEY = 'gakulog-push-v1'; // { dev: 端末ID, uid, t: 最後に書いたトークン, modes }
const PUSH_MODES = [['all', 'すべて'], ['near', '今日・明日だけ'], ['off', 'オフ']];
const pushLoad = () => { try { return JSON.parse(localStorage.getItem(PUSH_KEY)) || {}; } catch { return {}; } };
const pushSave = p => { try { localStorage.setItem(PUSH_KEY, JSON.stringify(p)); } catch {} };
let pushPerm = '';

// 今の状態に合わせて、送り先を置く・片づける
async function pushSync() {
  if (!FM || !fb) return;
  const p = pushLoad();
  if (!p.dev) { p.dev = uid(); pushSave(p); }
  try { pushPerm = (await FM.checkPermissions()).receive; } catch { return; }
  const { db, F } = fb;
  if (!featOn('group') || !grGroups.length || pushPerm !== 'granted') return pushDrop();
  let t = '';
  try { t = (await FM.getToken()).token; } catch (err) { console.warn('通知のトークン', err); return; }
  if (!t || (p.t === t && p.uid === fb.uid)) return;
  await F.setDoc(F.doc(db, 'users', fb.uid),
    { tokens: { [p.dev]: { t, p: window.Capacitor.getPlatform(), at: F.serverTimestamp() } } }, { merge: true });
  Object.assign(p, { t, uid: fb.uid });
  pushSave(p);
}
// この端末には送らないようにする（共有グループをオフ・グループがない・別のアカウントに切り替える前）
async function pushDrop() {
  const p = pushLoad();
  if (!p.t || !p.uid || !fb) return;
  try { await fb.F.updateDoc(fb.F.doc(fb.db, 'users', p.uid), { [`tokens.${p.dev}`]: fb.F.deleteField() }); } catch (err) { console.warn('通知', err); }
  delete p.t; delete p.uid;
  pushSave(p);
}
window.pushDrop = pushDrop;

if (FM) {
  if (window.Capacitor.getPlatform() === 'android') {
    FM.createChannel?.({ id: 'group', name: '共有グループ', description: 'グループの予定が追加・変更・削除されたとき', importance: 3 }).catch(() => {});
  }
  // 通知を押したら、共有グループの「最近の変更」を開く
  FM.addListener('notificationActionPerformed', e => {
    if (e?.notification?.data?.gid) setTimeout(() => openGroups(), 300);
  });
  FM.addListener('tokenReceived', () => pushSync().catch(err => console.warn('通知', err)));
  const lg = loadGroups;
  loadGroups = async function () {
    const r = await lg.apply(this, arguments);
    pushSync().catch(err => console.warn('通知', err));
    return r;
  };
  // 設定アプリで通知をオンにして戻ってきたとき
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && fb) pushSync().catch(() => {});
  });
}

// 共有グループの画面：グループごとの通知の設定と、許可のボタン
const gPush = document.createElement('div');
gPush.id = 'gPush';
gPush.hidden = true;
$('#gList').before(gPush);
function renderPushHead() {
  gPush.hidden = !FM || !grGroups.length;
  if (gPush.hidden) return;
  gPush.innerHTML = pushPerm === 'granted' ? ''
    : pushPerm === 'denied' ? '<p class="hint" data-keep>通知が届かない設定になってるよ。スマホの「設定」→ がくログ → 通知 でオンにしてね</p>'
    : '<button type="button" id="gPushAsk" data-ico="bell">グループの通知をオンにする</button><p class="hint">ほかの人が予定を足したり変えたりしたら、まとめて知らせるよ（夜は朝にまとめて）</p>';
}
gPush.addEventListener('click', async e => {
  if (!e.target.closest('#gPushAsk')) return;
  try { pushPerm = (await FM.requestPermissions()).receive; } catch {}
  renderPushHead();
  await pushSync().catch(err => gSay(fbErr(err)));
});
if (FM) {
  const rg = renderGroups;
  renderGroups = function () {
    rg.apply(this, arguments);
    const modes = pushLoad().modes || {};
    for (const li of $('#gList').querySelectorAll('.gItem')) {
      const gid = li.querySelector('[data-ginv]')?.dataset.ginv;
      if (!gid) continue;
      const v = modes[gid] || 'all';
      li.querySelector('.gMembers').insertAdjacentHTML('afterend',
        `<label class="gPushRow"><span data-ico="bell">通知</span><select data-gpush="${esc(gid)}">` +
        PUSH_MODES.map(([k, n]) => `<option value="${k}"${k === v ? ' selected' : ''}>${n}</option>`).join('') + '</select></label>');
    }
    renderPushHead();
  };
  $('#gList').addEventListener('change', async e => {
    const s = e.target.closest('[data-gpush]');
    if (!s) return;
    const p = pushLoad();
    p.modes = { ...p.modes, [s.dataset.gpush]: s.value };
    pushSave(p);
    try {
      const { db, F } = await fbInit();
      await F.setDoc(F.doc(db, 'users', fb.uid), { mode: { [s.dataset.gpush]: s.value } }, { merge: true });
      gSay(s.value === 'off' ? 'このグループの通知はオフにしたよ' : '通知の設定を変えたよ');
    } catch (err) { gSay(fbErr(err)); }
  });
  // 開いたとき：ほかの端末で変えた設定を読む（1回だけ）
  let modesRead = false;
  const og = openGroups;
  openGroups = async function () {
    const r = await og.apply(this, arguments);
    if (!modesRead && fb && grGroups.length) {
      try {
        const d = await fb.F.getDoc(fb.F.doc(fb.db, 'users', fb.uid));
        modesRead = true;
        const p = pushLoad();
        p.modes = d.exists() ? d.data().mode || {} : {};
        pushSave(p);
        renderGroups();
      } catch (err) { console.warn('通知の設定', err); }
    }
    pushSync().then(renderPushHead).catch(() => {});
    return r;
  };
  grBtn.onclick = () => openGroups();
}

/* ===== 共有した予定：動かす・ロック（v63） ===== */
function grLocked(e) { return !!e?.gid && e.lock === true && !grIsMine(e); }
function grLockMsg(e) {
  const n = grGroups.find(g => g.id === e.gid)?.names?.[e.own];
  return `🔒 ${n ? n + 'さん' : '作った人'}がロックしてる予定だよ。\n変えたり消したりできるのは作った人だけ`;
}

// 日付だけ変える（ほかの人の変更を上書きしない）
async function grPatch(e, patch) {
  const { db, F } = await fbInit();
  return grCommit(F, db, b => b.update(F.doc(db, 'groups', e.gid, 'events', e.doc),
    { ...patch, by: fb.uid, byName: grMe(), at: F.serverTimestamp() }), [e.gid, 'edit', e.doc, { ...e, ...patch }]);
}
function grMove(e, to) {
  const from = e.date, fromEnd = e.endDate;
  calSel = to;
  // 何日も続く予定は、期間ごと動かす
  const end = fromEnd ? { endDate: ymd(addDays(parseYmd(fromEnd), evDayDiff(from, to))) } : {};
  grPatch(e, { date: to, ...end }).catch(grFail);
  toast(`${md(parseYmd(to))}に移動したよ`, () => grPatch(e, { date: from, ...(fromEnd && { endDate: fromEnd }) }).catch(grFail));
}

// 「🔒 ロックする」の欄
const evLockRow = document.createElement('label');
evLockRow.id = 'evLockRow';
evLockRow.innerHTML = '<input type="checkbox" id="evLock"> 🔒 ロックする（ほかの人は変更・削除できない）';
evShareRow.after(evLockRow);
function syncLockUI() {
  const row = $('#evLockRow');
  if (!row) return;
  const e = evEditId ? findAnyEv(evEditId) : null;
  row.hidden = $('#evShareRow').hidden || !$('#evShare').value;
  setWhy($('#evLock'), !!e?.gid && !grIsMine(e) && 'ロックは予定を入れた人だけが変えられるよ');
}
$('#evShare').addEventListener('change', syncLockUI);
syncLockUI();

// ロックされてたら止める：一覧の「×」（保存・削除ボタンは saveEvEdit / delEvEdit で見てる）
document.addEventListener('click', ev => {
  const b = ev.target.closest?.('#dayList [data-evdel]');
  const e = b && grEv.get(b.dataset.evdel);
  if (!grLocked(e)) return;
  ev.stopPropagation(); ev.preventDefault();
  alert(grLockMsg(e));
}, true);

/* ===== 起動 ===== */
/* ===== 時間割タブの画像読み込み ===== */
const gridBar = document.createElement('div');
gridBar.id = 'gridBar';
gridBar.className = 'gridBar';
// 3つ並べても1段に収まるように、ボタンの文字は短く（読み上げ用には長い名前）
gridBar.innerHTML = '<button type="button" id="gridImport" data-ico="camera" aria-label="画像から時間割を読み込む">画像から</button>' +
  '<button type="button" id="gridTerm" data-ico="calendar" aria-label="学期・休み・振替">学期・休み</button>' +
  '<button type="button" id="gridShare" data-ico="link" aria-label="時間割を共有">共有</button>';
$('#grid').before(gridBar);
$('#gridImport').onclick = () => startPhoto('grid');
$('#gridTerm').onclick = () => openTermDlg();
// 共有コード・QR・友達の時間割・空きコマ（学期の画面の「時間割を共有」を開く）
$('#gridShare').onclick = () => openTermDlg('shareSec');
function syncGridBar() {
  const bar = document.getElementById('gridBar');
  if (bar) bar.hidden = false;
}

/* ===== ＋ボタン ===== */
const fab = document.createElement('div');
fab.id = 'fab';
fab.innerHTML =
  '<div id="fabMenu" hidden>' +
  '<button type="button" data-fab="photo" data-ico="camera" class="fabPhoto">写真から追加</button>' +
  '<button type="button" data-fab="task" data-ico="task">課題</button>' +
  '<button type="button" data-fab="other" data-ico="calendar">予定</button>' +
  '<button type="button" data-fab="job" data-ico="job">バイト</button>' +
  '<button type="button" data-fab="note" data-ico="memo">メモ</button>' +
  '<button type="button" data-fab="course" data-ico="course">授業</button>' +
  '</div>' +
  '<button type="button" id="fabBtn" class="primary" aria-label="追加">＋</button>';
document.body.append(fab);

function closeFab() {
  $('#fabMenu').hidden = true;
  $('#fabBtn').classList.remove('open');
}
$('#fabBtn').onclick = () => {
  const m = $('#fabMenu');
  m.hidden = !m.hidden;
  $('#fabBtn').classList.toggle('open', !m.hidden);
};
document.addEventListener('click', e => {
  if (!$('#fabMenu').hidden && !e.target.closest('#fab')) closeFab();
});
function goField(head, input) {
  setTimeout(() => {
    $(head)?.scrollIntoView({ block: 'center', behavior: 'smooth' });
    $(input)?.focus({ preventScroll: true });
  }, 60);
}
$('#fabMenu').addEventListener('click', e => {
  const k = e.target.closest('[data-fab]')?.dataset.fab;
  if (!k) return;
  closeFab();
  if (k === 'photo') return openPhoto('pick');
  if (k === 'task') {
    showTab('cal');
    goField('#ctHead', '#ctTitle');
  } else if (k === 'other' || k === 'job') {
    showTab('cal');
    $('#evKind').value = k;
    $('#evKind').dispatchEvent(new Event('change'));
    goField('#evHead', '#evTitle');
  } else if (k === 'note') {
    showTab('today');
    goField('#noteCard', '#noteInput');
  } else if (k === 'course') {
    showTab('grid');
    toast('空いてるマスをタップすると授業を追加できるよ');
  }
});

/* ===== 時間割を使わないモード ===== */
// 設定の時限まわりと、その他の「時間割」「学期」に印をつけておく（隠すのはCSS）
for (const el of [
  $('#importBtn')?.closest('.menu'), $('#termBtn')?.closest('.menu'),
  $('#sPeriods')?.closest('.row'), $('#sPeriods')?.closest('.row')?.previousElementSibling,
  $('#sShift')?.closest('label'), $('#sShift')?.closest('label')?.previousElementSibling, $('#sTimes'),
  $('#sSyllabus'), $('#sSyllabus')?.previousElementSibling, $('#sSyllabus')?.nextElementSibling
]) el?.classList.add('gridOnly');

$('#sUseGrid').onchange = e => { tmp.useGrid = e.target.checked; };

function applyMode() {
  const off = !state.useGrid;
  document.documentElement.classList.toggle('noGrid', off);
  // オフの機能は <html> に off-xxx を付けて、CSS で隠す（データはそのまま）
  for (const k of FEAT_KEYS) document.documentElement.classList.toggle('off-' + k, !featOn(k));
  syncJobOption();
  if (off && curTab === 'grid') showTab('today');
}

/* ===== 試験 ===== */
// 種類の並び：バイト → 試験 → その他
{
  const sel = $('#evKind');
  const ex = sel.querySelector('option[value="exam"]') || new Option('試験', 'exam');
  const other = sel.querySelector('option[value="other"]');
  other ? sel.insertBefore(ex, other) : sel.add(ex);
  const job = sel.querySelector('option[value="job"]');
  if (job) sel.insertBefore(job, sel.firstChild);
}
// カレンダーの凡例に「試験」（「その他」の見た目をまねて、その前に入れる）
{
  const lg = document.querySelector('.calLegend');
  const sw = lg?.querySelector('.other');
  if (sw && !lg.querySelector('.exam')) {
    const item = sw.textContent.trim() ? sw : sw.parentElement;
    const cp = item.cloneNode(true);
    const csw = cp.classList.contains('other') ? cp : cp.querySelector('.other');
    csw.classList.replace('other', 'exam');
    const tn = [...cp.childNodes].find(n => n.nodeType === 3 && n.textContent.trim());
    if (tn) tn.textContent = '試験'; else csw.textContent = '試験';
    item.before(cp);
  }
}

// ホームに出す「試験まであと◯日」（30日以内・最大3件）
// 試験前モード：この日数より近い試験は、その授業のノート・写真をすぐ見返せるようにする
const EXAM_PREP_DAYS = 7;

// 試験がどの授業のものか。選んであればそれ（'none' はつながない）、なければ名前に授業名・略名が入ってる授業（いちばん長く一致したもの）
function examCourse(e) {
  if (e.cid === 'none') return null;
  if (e.cid) return findCourse(e.cid) || null;
  const title = e.title || '';
  let best = null, len = 0;
  for (const c of courses()) for (const n of [c.name, c.short]) {
    const s = (n || '').trim();
    if (s.length > len && title.includes(s)) { best = c; len = s.length; }
  }
  return best;
}

// 試験の終わり：終わりの時刻、なければ始まりの90分後、時刻もなければその日の終わり
function examOver(e, now) {
  if (e.date !== ymd(now)) return e.date < ymd(now);
  const m = toMin(e.end) ?? (toMin(e.start) != null ? toMin(e.start) + 90 : null);
  return m != null && now.getHours() * 60 + now.getMinutes() >= m;
}

function examLine(now) {
  const today = ymd(now), lim = ymd(addDays(now, 30));
  const xs = state.events
    .filter(e => e.kind === 'exam' && e.date >= today && e.date <= lim && !examOver(e, now))
    .sort((a, b) => a.date.localeCompare(b.date) || (a.start || '99').localeCompare(b.start || '99'));
  if (!xs.length) return '';
  const prep = featOn('exam') && state.useGrid;
  return xs.slice(0, 3).map(e => {
    const n = evDayDiff(today, e.date);
    const when = n === 0 ? '今日' : n === 1 ? '明日' : `あと${n}日`;
    return `<div class="examLine"><p data-ico="exam"><b>${when}</b> ${esc(e.title || '試験')}` +
      ` <small>${md(parseYmd(e.date))}${e.start ? ' ' + esc(e.start) : ''}</small></p>` +
      (prep && n < EXAM_PREP_DAYS ? examActs(e) : '') + '</div>';
  }).join('') + (xs.length > 3 ? `<p class="hint" data-keep>ほかに試験${xs.length - 3}件</p>` : '');
}

// 試験前の見返しボタン（授業がわからなければ「授業とつなぐ」）
function examActs(e) {
  if (e.cid === 'none') return ''; // 「つながない」を選んだ試験は何も出さない
  const c = examCourse(e);
  if (!c) return `<div class="examActs"><button type="button" data-exlink="${esc(e.id)}" data-ico="link">授業とつなぐ</button></div>`;
  const ns = c.notes || [], pics = ns.reduce((n, x) => n + (x.pics?.length || 0), 0);
  return `<div class="examActs">` +
    `<button type="button" data-exnotes="${esc(c.id)}" data-ico="note">ノート ${ns.length}件</button>` +
    (pics ? `<button type="button" data-expics="${esc(c.id)}" data-ico="image">写真 ${pics}枚</button>` : '') + '</div>';
}

/* ===== 明日の予定（日記の下） ===== */
// 一言日記とは別のカードにして、「今日に出すもの」で別々に選べるようにする
const tmrBox = document.createElement('section');
tmrBox.id = 'tmrBox';
tmrBox.className = 'card';
$('#noteCard').after(tmrBox);

function renderTomorrow() {
  const tm = addDays(clock(), 1), k = ymd(tm), t = term();
  const rows = [];
  for (const { c, x } of tasksDue(k)) if (!x.done) rows.push({
    min: -4, time: '締切', cls: 'f-task',
    label: esc(x.title) + ` <small>${esc(nm(c))}</small>`
  });
  const at = new Set(attendOn(tm, t));
  const off = state.useGrid && inTerm(tm, t) ? offInfo(tm, t) : null;
  if (off) rows.push({ min: -3, time: '', cls: 'f-cls', label: `授業なし${off.note ? `（${esc(off.note)}）` : ''}` });
  else if (state.useGrid) for (const c of coursesOn(tm, t)) {
    const o = occurrence(c, tm);
    rows.push({
      min: o ? o.start.getHours() * 60 + o.start.getMinutes() : 2000 + c.period,
      time: o ? hm(o.start) : `${periodLabel(c)}限`, id: c.id, cls: 'f-cls',
          label: `${periodLabel(c)}限 ${esc(nm(c))}` + (at.has(c) ? '' : ' <span class="odTag">オンデマ</span>') +
            (c.room ? ` <small>${esc(c.room)}</small>` : '')
    });
  }
  for (const c of intensiveOn(k)) rows.push({ min: -2, time: '集中', id: c.id, cls: 'f-cls f-int', label: esc(nm(c)) });
  for (const e of eventsOn(k)) {
    const s = toMin(e.start), en = toMin(e.end);
    const end = e.end ? `〜${en != null && s != null && en <= s ? '翌' : ''}${e.end}` : '';
    rows.push({
      min: s ?? -1, time: e.start || '', cls: `f-${e.kind}`,
      label: esc(e.title || EV_LABEL[e.kind]) + (end ? ` <small>${esc(end)}</small>` : '')
    });
  }
  rows.sort((a, b) => a.min - b.min);
  tmrBox.innerHTML = `<h3 class="flowH">明日の予定 <small>${md(tm)}</small></h3>` +
    (rows.length
      ? '<ul class="flow">' + rows.map(r =>
          `<li class="${r.cls}"${r.id ? ` data-id="${r.id}"` : ''}>` +
          `<span class="ft">${esc(r.time)}</span><span class="fl">${r.label}</span></li>`).join('') + '</ul>'
      : '<p class="muted">明日の予定はまだないよ</p>');
}
tmrBox.addEventListener('click', e => {
  const li = e.target.closest('li[data-id]');
  if (li) openCourse(li.dataset.id);
});

// 保存データがない＝初めて開いた人。あとで「使う機能」を聞く（前から使ってる人には聞かない）
const firstRun = localStorage.getItem(KEY) == null && localStorage.getItem(OLD_KEY) == null;
state = normalize(readJSON(KEY) || fromV1(readJSON(OLD_KEY)));
if (firstRun) state.onboarded = false;
applyTheme(state.theme);
recomputeUntil();
prune();
save();
renderAll();
if (brokenSaved) alert('保存データが壊れてて読めなかった。中身は消さずに別名で残してあるよ');
navigator.storage?.persist?.().catch(() => {});

// ダイアログが開いてるときと、タップした直後は自動更新しない
let lastTouch = 0;
document.addEventListener('pointerdown', () => { lastTouch = Date.now(); }, true);
function tick() {
  if (document.querySelector('dialog[open]')) return;
  if (Date.now() - lastTouch < 3000) return;
  prune();
  renderAll();
}
setInterval(tick, 30000);
document.addEventListener('visibilitychange', () => { if (!document.hidden) tick(); });

/* ===== オフライン対応 ===== */
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  });
}

/* ===== 壁紙 ===== */
const WALLS = [
  ['none', 'なし'], ['photo', '写真'], ['dots', 'ドット'], ['gingham', 'ギンガム'], ['stripe', 'ストライプ']
];
const wallBg = document.createElement('div');
wallBg.id = 'wallBg';
document.body.prepend(wallBg);
let wallUrl = '';

function wallState() {
  const w = state.wall && typeof state.wall === 'object' ? state.wall : {};
  if (!WALLS.some(([k]) => k === w.type)) w.type = 'none';
  const d = Math.round(+w.dim);
  w.dim = Number.isFinite(d) ? Math.min(80, Math.max(0, d)) : 30;
  return state.wall = w;
}

// 保存してある写真を読む（なければ空）
async function wallLoad() {
  if (wallUrl) return wallUrl;
  try {
    const b = await imgGet(state.wall?.img || 'wall');
    if (b) wallUrl = URL.createObjectURL(b);
  } catch {}
  return wallUrl;
}

async function applyWall() {
  const w = wallState();
  wallBg.className = w.type === 'none' ? '' : 'wp-' + w.type;
  wallBg.style.setProperty('--wdim', w.dim / 100);
  wallBg.style.backgroundImage = '';
  if (w.type === 'photo') {
    const u = await wallLoad();
    if (u) wallBg.style.backgroundImage = `url("${u}")`;
  }
  document.documentElement.classList.toggle('hasWall', w.type !== 'none');
  Promise.resolve().then(() => applyCardColor()); // 読み込み中は、色の section が動いてから
}

// 大きい写真は縮めて保存（長いほうを1600pxまで）
async function wallShrink(file, max = 1600) {
  const bmp = await createImageBitmap(file);
  const r = Math.min(1, max / Math.max(bmp.width, bmp.height));
  const cv = document.createElement('canvas');
  cv.width = Math.round(bmp.width * r);
  cv.height = Math.round(bmp.height * r);
  cv.getContext('2d').drawImage(bmp, 0, 0, cv.width, cv.height);
  bmp.close?.();
  return new Promise((ok, ng) => cv.toBlob(b => b ? ok(b) : ng(new Error('blob')), 'image/jpeg', 0.85));
}

const wallDlg = document.createElement('dialog');
wallDlg.id = 'wallDlg';
wallDlg.innerHTML =
  '<div class="dlg">' +
  '<div class="dlgHead"><h2>壁紙</h2><button type="button" class="x big" data-wclose aria-label="閉じる">×</button></div>' +
  '<div class="wallTiles">' + WALLS.map(([k, n]) =>
    `<button type="button" class="wallTile" data-wall="${k}"><i class="wp-${k}"></i><span>${n}</span></button>`).join('') +
  '</div>' +
  '<label class="fileBtn" id="wallPick"><span id="wallPickT" data-ico="camera">写真を選ぶ</span>' +
  '<input type="file" accept="image/*" class="vh" id="wallFile"></label>' +
  '<label class="wallDim">背景の薄さ<input type="range" id="wallDim" min="0" max="80" step="5"><b id="wallDimV"></b></label>' +
  '<p class="hint">選ぶとすぐに変わるよ。写真はこの端末の中だけに保存されて、バックアップの書き出しには入らない</p>' +
  '</div>';
document.body.append(wallDlg);

function renderWall() {
  const w = wallState();
  for (const b of wallDlg.querySelectorAll('[data-wall]')) b.classList.toggle('on', b.dataset.wall === w.type);
  wallDlg.querySelector('i.wp-photo').style.backgroundImage = wallUrl ? `url("${wallUrl}")` : '';
  $('#wallPickT').textContent = wallUrl ? '写真を変える' : '写真を選ぶ';
  $('#wallDim').value = w.dim;
  $('#wallDimV').textContent = w.dim + '%';
}

async function openWall() {
  await wallLoad();
  renderWall();
  wallDlg.showModal();
}

wallDlg.addEventListener('click', async e => {
  if (e.target.closest('[data-wclose]')) return wallDlg.close();
  const k = e.target.closest('[data-wall]')?.dataset.wall;
  if (!k) return;
  // 写真がまだなければ、そのまま選ぶ画面へ
  if (k === 'photo' && !wallUrl) return $('#wallFile').click();
  state.wall.type = k;
  save();
  await applyWall();
  renderWall();
});

$('#wallFile').onchange = async e => {
  const f = e.target.files[0];
  e.target.value = '';
  if (!f) return;
  try {
    const b = await wallShrink(f);
    // 写真を変えるたびに別の名前で置く（同期で、ほかの端末に「変わった」と分かるように）
    const key = 'wall-' + uid();
    await imgPut(key, b);
    if (wallUrl) URL.revokeObjectURL(wallUrl);
    wallUrl = URL.createObjectURL(b);
    state.wall.type = 'photo';
    state.wall.img = key;
    save();
    await applyWall();
    renderWall();
  } catch {
    alert('写真を読み込めなかった。別の写真で試してみて');
  }
};

$('#wallDim').oninput = e => {
  state.wall.dim = +e.target.value;
  $('#wallDimV').textContent = e.target.value + '%';
  wallBg.style.setProperty('--wdim', state.wall.dim / 100);
  cardHint(applyCardColor());
};
$('#wallDim').onchange = () => save();

// その他タブのボタン（共有グループの下）
{
  const b = document.createElement('button');
  b.type = 'button';
  b.id = 'wallBtn';
  b.innerHTML = '壁紙<small>写真やかわいい柄を背景にする</small>';
  b.onclick = openWall;
  const gb = $('#groupBtn');
  if (gb) gb.after(b); else $('#termBtn')?.closest('.menu')?.append(b);
}

applyWall();

/* ===== 整理：その他タブ ===== */
{
  const put = (id, html, before) => {
    const b = $('#' + id);
    if (!b || !$(before)) return;
    b.innerHTML = html;
    $(before).before(b);
  };
  put('groupBtn', '<b>共有グループ</b><small>家族やサークルと予定を共有する</small>', '#shareBtn');
  put('wallBtn', '<b>壁紙</b><small>写真やかわいい柄を背景にする</small>', '#lookBtn');
  put('helpBtn', '<b>機能をさがす</b><small>やりたいことから、どこにあるか探す</small>', '#feedbackBtn');
}

/* ===== 整理：設定を開いたり閉じたり ===== */
// 後からJSで足した欄を、それぞれの項目の中へ
function placeSecs() {
  const mv = (sel, to) => {
    const el = $('#settingsDlg ' + sel), box = $(to);
    if (el && box && el.parentElement !== box) box.append(el);
  };
  mv('.leadBox', '#setUse');
  mv('.nBox', '#setNotify');
  mv('.wgBox', '#setNotify');
  mv('.csBox', '#setCal');
  mv('.icsBox', '#setCal');
  $('#setNotify').hidden = !$('#setNotify .nBox, #setNotify .wgBox');
  $('#setCal').hidden = !$('#setCal .csBox, #setCal .icsBox');
  // 目覚ましは、上の⏰が出てるときだけ
  const ah = $('#alHead');
  $('#setAlarm').hidden = !ah || getComputedStyle(ah).display === 'none';
  // 中身が全部隠れてるグループは、見出しごと隠す
  for (const g of document.querySelectorAll('#settingsDlg .setGrp')) {
    g.hidden = false;
    g.hidden = ![...g.querySelectorAll(':scope > details.set, :scope > .setLink')].some(x => !x.hidden && getComputedStyle(x).display !== 'none');
  }
}
$('#setAlarm').onclick = () => { closeSettings(); $('#alHead')?.click(); };

// 閉じてても今の状態がわかるように
function setSums() {
  const put = (id, t) => {
    const el = $(`#${id} > summary small`);
    if (el) el.textContent = t;
  };
  const opt = id => $(id)?.selectedOptions[0]?.textContent.trim() || '';
  const fOn = [$('#sUseGrid'), ...document.querySelectorAll('#setFeat [data-feat]')].filter(c => c.checked).length;
  put('setFeat', `${fOn}/${FEAT_KEYS.length + 1} オン`);
  const funOn = [...document.querySelectorAll('#setFun [data-fun]')].filter(c => c.checked).length;
  put('setFun', funOn ? `${funOn}個オン` : 'オフ');
  put('setUse', `週のはじまり ${opt('#sWeekStart')}` + (+$('#sDayStart').value ? `・日付は${$('#sDayStart').value}時に変わる` : ''));
  put('setGrid', `${$('#sPeriods').value}限まで・土曜${$('#sSat').checked ? 'あり' : 'なし'}`);
  put('setGrid', `${$('#sPeriods').value}限まで・土曜${$('#sSat').checked ? 'あり' : 'なし'}`);
  put('setLook', `${opt('#sColor')}・${opt('#sFont')}`);
  if ($('#nOn')) {
    const job = $('#nJob')?.value !== '0' ? `・バイト${opt('#nJob')}` : '';
    put('setNotify', $('#nOn').checked ? `前の日 ${$('#nTime').value}${job}` : 'オフ');
  }
  const n = state.calSync?.cals?.length || 0;
  put('setCal', n ? `取り込み ${n}件` : '');
  const pv = PROVIDERS[$('#sProvider').value];
  put('aiBox', $('#sProvider').value === 'gaku' ? 'がくログのAI' : `${pv ? pv.label.split('（')[0] : ''}・${$('#sKey').value.trim() ? 'キーあり' : 'キーなし'}`);
  put('setSyl', $('#sSyllabus').value.trim() ? '設定済み' : '未設定');
  const d = state.lastExport ? new Date(state.lastExport) : null;
  put('setData', d && !isNaN(d) ? `最後の書き出し ${md(d)}` : 'まだ書き出してない');
}

// 開いた直後に呼ぶ。target を渡すとその項目を開く
function setPrep(target) {
  placeSecs();
  const el = target ? $(target) : null;
  const sec = el?.closest('details.set') || null;
  for (const x of $('#settingsDlg').querySelectorAll('details.set')) x.open = x === sec;
  if (el?.tagName === 'DETAILS') el.open = true;
  setSums();
  if (el && el !== sec) requestAnimationFrame(() => el.scrollIntoView({ block: 'center', behavior: 'smooth' }));
}

// 1つ開いたら、ほかは閉じる
$('#settingsDlg').addEventListener('toggle', e => {
  const d = e.target;
  if (!d.classList?.contains('set') || !d.open) return;
  for (const x of $('#settingsDlg').querySelectorAll('details.set')) if (x !== d) x.open = false;
  requestAnimationFrame(() => d.querySelector('summary').scrollIntoView({ block: 'nearest', behavior: 'smooth' }));
}, true);
$('#settingsDlg').addEventListener('input', setSums);
$('#settingsDlg').addEventListener('change', setSums);

$('#settingsBtn').onclick = () => { openSettings(); setPrep(); };
$('#lookBtn').onclick = () => { openSettings(); setPrep('#sColor'); };
placeSecs();

// 「機能をさがす」から飛んだとき、その項目を開く
if (typeof FEATURES !== 'undefined') {
  const SET_GO = {
    taskLead: '#sLeadU', backup: '#exportBtn', ics: '#icsBtn', notify: '#nOn', calSync: '#csList',
    theme: '#sColor', icon: '#iconBox', times: '#sTimes', sat: '#sSat', useGrid: '#sUseGrid'
  };
  const WHERE = {
    taskLead: '設定 → 課題とカレンダー', backup: '設定 → バックアップ・復元', ics: '設定 → カレンダー連携',
    notify: '設定 → 通知とウィジェット', calSync: '設定 → カレンダー連携', theme: 'その他 → 見た目',
    icon: 'その他 → 見た目', times: '設定 → 時間割と時限', sat: '設定 → 時間割と時限',
    useGrid: '設定 → 使う機能', ai: '設定 → AI', income: 'その他 →「収入」', share: 'その他 →「時間割を共有」'
  };
  for (const f of FEATURES) {
    if (WHERE[f.id]) f.where = WHERE[f.id];
    const sel = SET_GO[f.id];
    if (!sel) continue;
    const go = f.go;
    f.go = () => { go(); setPrep(sel); };
  }
  if (!FEATURES.some(f => f.id === 'group')) FEATURES.push({
    id: 'group', name: '共有グループ', where: 'その他 →「共有グループ」',
    desc: '家族やサークルと予定を共有する。招待コードで入れて、ロックもかけられる',
    kw: '共有 グループ 家族 招待 コード ロック 一緒', go: () => $('#groupBtn').click()
  });
  if (!FEATURES.some(f => f.id === 'wall')) FEATURES.push({
    id: 'wall', name: '壁紙', where: 'その他 → 見た目',
    desc: '写真やドット・ギンガム・ストライプを背景にする。薄さも変えられる',
    kw: '壁紙 背景 写真 柄 かわいい', go: () => openWall()
  });
}

/* ===== 壁紙：カードの濃さ ===== */
function cardLevel() {
  const v = Math.round(+state.wall?.card);
  return Number.isFinite(v) ? Math.min(95, Math.max(20, v)) : 60;
}
function applyCard() {
  document.documentElement.style.setProperty('--cardA', cardLevel() + '%');
}
{
  const lb = document.createElement('label');
  lb.className = 'wallDim';
  lb.innerHTML = 'カードの濃さ<input type="range" id="wallCard" min="20" max="95" step="5"><b id="wallCardV"></b>';
  wallDlg.querySelector('.wallDim').after(lb);

  $('#wallCard').oninput = e => {
    wallState();
    state.wall.card = +e.target.value;
    $('#wallCardV').textContent = e.target.value + '%';
    applyCard();
    cardHint(applyCardColor());
  };
  $('#wallCard').onchange = () => save();

  // 壁紙の画面を開いたときに、スライダーも今の値にする
  const renderWall0 = renderWall;
  renderWall = function () {
    renderWall0();
    $('#wallCard').value = cardLevel();
    $('#wallCardV').textContent = cardLevel() + '%';
  };
}
applyCard();

/* ===== カードと文字の色 ===== */
const HEX6 = /^#[0-9a-f]{6}$/i;
const CARD_COLORS = [
  ['', '自動'], ['#ffffff', '白'], ['#1d1f24', '黒'], ['#ffe3ec', 'ピンク'],
  ['#e3efff', '水色'], ['#e3f7ea', 'ミント'], ['#efe7ff', 'ラベンダー'], ['#fff6db', 'クリーム']
];
const TEXT_COLORS = [
  ['', '自動'], ['#222222', '黒'], ['#ffffff', '白'], ['#5a3a2e', 'こげ茶'], ['#1f3a68', '紺']
];

function toHex6(s) {
  s = String(s || '').trim();
  if (/^#[0-9a-f]{3}$/i.test(s)) s = '#' + [...s.slice(1)].map(c => c + c).join('');
  return HEX6.test(s) ? s : '#ffffff';
}
function hexLum(h) {
  const n = parseInt(h.slice(1), 16);
  const f = v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; };
  return .2126 * f(n >> 16 & 255) + .7152 * f(n >> 8 & 255) + .0722 * f(n & 255);
}
function hexContrast(a, b) {
  const x = hexLum(a), y = hexLum(b);
  return (Math.max(x, y) + .05) / (Math.min(x, y) + .05);
}

// 色を画面に反映して、実際のカードの色と文字の色を返す
// 壁紙の明るさ（0〜1）。画像は小さく描いて平均をとる。わからないあいだは null
let wallLumSrc = '', wallLumVal = null;
function wallLum() {
  const r = document.documentElement;
  if (!r.classList.contains('hasWall')) return null;
  const bg = getComputedStyle(wallBg).backgroundImage, m = bg.match(/url\("?(.*?)"?\)/);
  const base = hexLum(toHex6(getComputedStyle(wallBg).backgroundColor.replace(/rgba?\((\d+), (\d+), (\d+).*/, (_, a, b, c) => '#' + [a, b, c].map(v => (+v).toString(16).padStart(2, '0')).join(''))));
  const dim = (wallState().dim || 0) / 100;
  if (!m) return base; // 模様だけの壁紙は、ほぼ地の色
  if (wallLumSrc !== m[1]) {
    wallLumSrc = m[1]; wallLumVal = null;
    const img = new Image();
    img.onload = () => {
      try {
        const cv = document.createElement('canvas'); cv.width = cv.height = 16;
        const x = cv.getContext('2d'); x.drawImage(img, 0, 0, 16, 16);
        const d = x.getImageData(0, 0, 16, 16).data;
        let sum = 0;
        for (let i = 0; i < d.length; i += 4) sum += hexLum('#' + [d[i], d[i + 1], d[i + 2]].map(v => v.toString(16).padStart(2, '0')).join(''));
        if (wallLumSrc === m[1]) { wallLumVal = sum / (d.length / 4); applyCardColor(); }
      } catch {}
    };
    img.src = m[1];
    return null;
  }
  return wallLumVal == null ? null : wallLumVal * (1 - dim) + base * dim;
}

function applyCardColor() {
  const w = wallState(), r = document.documentElement;
  let c = HEX6.test(w.cardColor || '') ? w.cardColor : '';
  // カードも文字も「自動」で壁紙があるとき：薄い文字（--muted）でも読める（4.5 以上）ように、カードを必要なぶんだけ濃くする。
  // 白いカードと黒いカード（ダークモードなら逆）で、少ない濃さで読めるほうを使う（暗い壁紙のライトモードなら黒いカードに白い文字）
  let lvl = cardLevel() / 100;
  if (!c && !HEX6.test(w.textColor || '')) {
    const wl = wallLum();
    if (wl != null) {
      const surf = toHex6(getComputedStyle(r).getPropertyValue('--surface')), lightUi = hexLum(surf) > .4;
      const ct = (x, y) => (Math.max(x, y) + .05) / (Math.min(x, y) + .05);
      const need = (card, muted) => {
        let a = lvl;
        while (a < .95 && ct(hexLum(card) * a + wl * (1 - a), hexLum(muted)) < 4.5) a = Math.min(.95, a + .05);
        return a;
      };
      const flip = lightUi ? '#1d1f24' : '#ffffff';
      const n1 = need(surf, lightUi ? '#666666' : '#9a9ea6'), n2 = need(flip, lightUi ? '#9a9ea6' : '#666666');
      if (n2 < n1) { c = flip; lvl = n2; } else lvl = n1;
    }
  }
  r.style.setProperty('--cardA', Math.round(lvl * 100) + '%');
  const t = HEX6.test(w.textColor || '') ? w.textColor
    : c ? (hexLum(c) > .4 ? '#222222' : '#f2f2f2') : '';
  if (c) r.style.setProperty('--cardC', c); else r.style.removeProperty('--cardC');
  if (t) r.style.setProperty('--cardT', t); else r.style.removeProperty('--cardT');
  r.classList.toggle('cardC', !!c);
  r.classList.toggle('cardT', !!t);
  if (t) r.dataset.cardScheme = hexLum(t) < .4 ? 'light' : 'dark';
  else delete r.dataset.cardScheme;
  const css = getComputedStyle(r);
  return {
    raised: Math.round(lvl * 100) > cardLevel(),
    base: c || toHex6(css.getPropertyValue('--surface')),
    text: t || toHex6(css.getPropertyValue('--text'))
  };
}

function cardHint(res) {
  const el = $('#wallCHint');
  if (el) el.textContent = hexContrast(res.base, res.text) < 3
    ? '⚠ 読みにくいかも。文字の色を「自動」にするか、ちがう色にしてみて'
    : res.raised ? '壁紙に合わせて、文字が読めるようにカードを少し濃くしてるよ' : '';
}

{
  const box = document.createElement('div');
  box.className = 'wallColors';
  box.innerHTML =
    '<h3>カードの色</h3><div class="swRow" id="wallCC"></div>' +
    '<h3>文字の色</h3><div class="swRow" id="wallTC"></div>' +
    '<p class="hint" id="wallCHint"></p>';
  $('#wallCard').closest('label').after(box);
}

function renderCardColors() {
  const w = wallState(), res = applyCardColor();
  const cc = w.cardColor || '', tc = w.textColor || '';
  const pick = (key, cur, list) => {
    const mine = cur && !list.some(([v]) => v === cur);
    return `<label class="cSw custom${mine ? ' on' : ''}" style="--c:${mine ? cur : 'transparent'}" aria-label="自分で選ぶ">🎨` +
      `<input type="color" class="vh" data-${key}pick value="${cur || res.base}"></label>`;
  };
  $('#wallCC').innerHTML = CARD_COLORS.map(([v, n]) =>
    `<button type="button" class="cSw${v === cc ? ' on' : ''}" data-cc="${v}" style="--c:${v || 'transparent'}" aria-label="${n}">${v ? '' : '自動'}</button>`
  ).join('') + pick('cc', cc, CARD_COLORS);
  $('#wallTC').innerHTML = TEXT_COLORS.map(([v, n]) =>
    `<button type="button" class="cSw txt${v === tc ? ' on' : ''}" data-tc="${v}" style="--c:${res.base};color:${v || res.text}" aria-label="${n}">${v ? 'あ' : '自動'}</button>`
  ).join('') + pick('tc', tc, TEXT_COLORS);
  cardHint(res);
}

wallDlg.addEventListener('click', e => {
  const b = e.target.closest('[data-cc], [data-tc]');
  if (!b) return;
  wallState();
  if ('cc' in b.dataset) state.wall.cardColor = b.dataset.cc;
  else state.wall.textColor = b.dataset.tc;
  save();
  renderCardColors();
});
// 🎨：動かしてる間はすぐ反映、決めたら保存
wallDlg.addEventListener('input', e => {
  const p = e.target;
  if (!p.matches('[data-ccpick], [data-tcpick]')) return;
  wallState();
  state.wall['ccpick' in p.dataset ? 'cardColor' : 'textColor'] = p.value;
  cardHint(applyCardColor());
});
wallDlg.addEventListener('change', e => {
  if (!e.target.matches('[data-ccpick], [data-tcpick]')) return;
  save();
  renderCardColors();
});

{
  const renderWall1 = renderWall;
  renderWall = function () {
    renderWall1();
    renderCardColors();
  };
}
// ダークモードが切り替わったら「自動」の色を合わせ直す
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => applyCardColor());
applyCardColor();

/* ===== 背景の色 ===== */
const PAGE_COLORS = [
  ['', '自動'], ['#f4f5f7', '白'], ['#121316', '黒'], ['#ffd6e4', 'ピンク'],
  ['#d4e6ff', '水色'], ['#d3f2dd', 'ミント'], ['#e2d6ff', 'ラベンダー'], ['#fff0c2', 'クリーム']
];

function applyPageColor() {
  const w = wallState(), r = document.documentElement;
  const p = HEX6.test(w.pageColor || '') ? w.pageColor : '';
  if (p) r.style.setProperty('--pageC', p); else r.style.removeProperty('--pageC');
  r.classList.toggle('pageC', !!p);
  // カードの外（背景の上）の文字は、背景の明るさで色を決める（ダークモードで明るい背景を選んだときなど）
  if (p) r.dataset.pageScheme = hexLum(p) > .4 ? 'light' : 'dark';
  else delete r.dataset.pageScheme;
}

$('.wallColors').insertAdjacentHTML('afterbegin', '<h3>背景の色</h3><div class="swRow" id="wallPC"></div>');

function renderPageColors() {
  const cur = wallState().pageColor || '';
  const mine = cur && !PAGE_COLORS.some(([v]) => v === cur);
  const base = cur || toHex6(getComputedStyle(document.documentElement).getPropertyValue('--bg'));
  $('#wallPC').innerHTML = PAGE_COLORS.map(([v, n]) =>
    `<button type="button" class="cSw${v === cur ? ' on' : ''}" data-pc="${v}" style="--c:${v || 'transparent'}" aria-label="${n}">${v ? '' : '自動'}</button>`
  ).join('') +
    `<label class="cSw custom${mine ? ' on' : ''}" style="--c:${mine ? cur : 'transparent'}" aria-label="自分で選ぶ">🎨` +
    `<input type="color" class="vh" data-pcpick value="${base}"></label>`;
}

wallDlg.addEventListener('click', e => {
  const b = e.target.closest('[data-pc]');
  if (!b) return;
  wallState();
  state.wall.pageColor = b.dataset.pc;
  save();
  applyPageColor();
  renderPageColors();
});
wallDlg.addEventListener('input', e => {
  if (!e.target.matches('[data-pcpick]')) return;
  wallState();
  state.wall.pageColor = e.target.value;
  applyPageColor();
});
wallDlg.addEventListener('change', e => {
  if (!e.target.matches('[data-pcpick]')) return;
  save();
  renderPageColors();
});

{
  const renderWall2 = renderWall;
  renderWall = function () {
    renderWall2();
    renderPageColors();
  };
}

// 名前を「壁紙・色」に
wallDlg.querySelector('.dlgHead h2').textContent = '壁紙・色';
if ($('#wallBtn')) $('#wallBtn').innerHTML = '<b>壁紙・色</b><small>背景の写真や柄、背景・カード・文字の色</small>';

applyPageColor();

/* ===== ポイント ===== */
const PT_DAY = 1;
const PT_BONUS = [[7, 5], [30, 30]]; // [何日連続ごと, もらえるポイント]
// 交換できるもの（あとで足す）例：{ id: 'icon-mint', name: 'ミントのアイコン', desc: '…', cost: 50 }
// 交換できるもの：ウィジェットのデザイン [id, 名前, 説明, ポイント]
// 新しく足すときは、iOS（widget.swift の wgTheme）と Android（GakuWidget.java の theme と drawable/wg_bg_*.xml）、下の WG_LOOK にも足す
var WG_THEMES = [
  ['wg-plain', 'プレーン', '飾りなし。文字だけ', 10],
  ['wg-mint', 'ミント', '🌿 さわやかな緑', 10],
  ['wg-sakura', 'さくら', '🌸 やわらかいピンク', 20],
  ['wg-peach', 'もも', '🍑 あわいピーチ', 30],
  ['wg-sky', 'そらいろ', '☁️ 晴れた日の青', 30],
  ['wg-mono', 'モノクロ', '黒に白だけ。すっきり', 40],
  ['wg-sunset', 'ゆうやけ', '🌇 オレンジから紫', 50],
  ['wg-graphite', 'グラファイト', 'こいグレーにライムの差し色', 60],
  ['wg-candy', 'キャンディ', '🍬 ピンクと水色のパステル', 70],
  ['wg-night', 'よぞら', '🌙 深い紺に黄色', 80],
  ['wg-gold', 'こがね', '👑 ちょっと特別な金', 150],
];
const SHOP = WG_THEMES.map(([id, name, desc, cost]) => ({
  id, name: `ウィジェット「${name}」`, desc, cost,
  onGet() {
    state.widget = { ...(state.widget || {}), theme: id };
    save();
    window.syncWgUI?.();
  },
}));

function ptState() {
  const p = state.points && typeof state.points === 'object' ? state.points : {};
  const n = v => Number.isFinite(+v) && +v >= 0 ? Math.floor(+v) : 0;
  p.pt = n(p.pt); p.days = n(p.days); p.streak = n(p.streak); p.best = n(p.best);
  p.last = isYmd(p.last) ? p.last : '';
  p.owned = Array.isArray(p.owned) ? p.owned.filter(x => typeof x === 'string') : [];
  p.log = Array.isArray(p.log) ? p.log.filter(x => x && isYmd(x.date)).slice(0, 30) : [];
  return state.points = p;
}
const ptOwned = id => ptState().owned.includes(id);

// その日はじめて開いたときだけポイントを足す
function ptCheckIn() {
  const p = ptState(), today = todayStr();
  if (p.last && p.last >= today) return null; // 今日はもらった（時計が戻ったときも何もしない）
  const gap = p.last ? dayDiff(parseYmd(today), parseYmd(p.last)) : 0;
  p.streak = gap === 1 ? p.streak + 1 : 1;
  p.days += 1;
  p.best = Math.max(p.best, p.streak);
  p.last = today;
  let get = PT_DAY;
  const bonus = [];
  for (const [k, v] of PT_BONUS) if (p.streak % k === 0) { get += v; bonus.push(`${k}日連続 +${v}p`); }
  p.pt += get;
  p.log.unshift({ date: today, get, streak: p.streak, bonus: bonus.join('・') });
  p.log = p.log.slice(0, 30);
  save();
  return { get, bonus, streak: p.streak };
}

// 開いたときのお知らせ
function ptPop(r) {
  const el = document.createElement('div');
  el.className = 'ptPop';
  el.innerHTML = `<b>+${r.get}p</b> 連続${r.streak}日目` +
    (r.bonus.length ? `<small>🎉 ${esc(r.bonus.join('・'))}</small>` : '');
  el.onclick = () => { el.remove(); openPoints(); };
  document.body.append(el);
  setTimeout(() => el.classList.add('out'), 3200);
  setTimeout(() => el.remove(), 3700);
}

const ptDlg = document.createElement('dialog');
ptDlg.id = 'ptDlg';
ptDlg.innerHTML =
  '<div class="dlg">' +
  '<div class="dlgHead"><h2>ポイント</h2><button type="button" class="x big" data-ptclose aria-label="閉じる">×</button></div>' +
  '<div id="ptBody"></div></div>';
document.body.append(ptDlg);

// 交換所をグループに分けてたたむ
const SHOP_GROUPS = [
  ['wg-', 'ウィジェット'],
  ['ic-', 'アプリのアイコン'],
  ['tb-', 'タブバー'],
　['bg-', '背景'],
];
const SHOP_OPEN_KEY = 'ptShopOpen';
function shopOpenList() {
  try { return JSON.parse(localStorage.getItem(SHOP_OPEN_KEY) || '[]'); } catch { return []; }
}
function shopItem(s, p, short) {
  const got = p.owned.includes(s.id);
  const nm = short ? s.name.replace(/^.+?「(.+)」$/, '$1') : s.name;
  // アイコンは見本の画像を名前の左に出す（ほかは「見る」で見本を開く）
  return `<li>${s.img ? `<img class="shopImg" src="${s.img}" alt="">` : ''}<div class="shopName"><b>${esc(nm)}</b>${s.desc ? `<small>${esc(s.desc)}</small>` : ''}</div>` +
    (s.img ? '' : `<button type="button" class="wgPrevBtn" data-wgprev="${s.id}">見る</button>`) +
    (got ? '<span class="ptGot">交換済み</span>'
      : `<button type="button" data-buy="${s.id}"${p.pt < s.cost ? ` aria-disabled="true" data-why="ポイントが足りないよ（あと${s.cost - p.pt}p）"` : ''}>${s.cost}p</button>`) + '</li>';
}
function shopHTML(p) {
  if (!SHOP.length) return '<p class="muted">交換できるものは準備中。ポイントは貯めておけるよ</p>';
  const opened = shopOpenList(), used = new Set();
  let html = SHOP_GROUPS.map(([pre, title]) => {
    const list = SHOP.filter(s => s.id.startsWith(pre));
    if (!list.length) return '';
    list.forEach(s => used.add(s.id));
    const got = list.filter(s => p.owned.includes(s.id)).length;
    const can = list.some(s => !p.owned.includes(s.id) && p.pt >= s.cost);
    return `<details class="ptGrp" data-grp="${pre}"${opened.includes(pre) ? ' open' : ''}>` +
      `<summary><span>${title}</span><small>${can ? '<em>交換できるのあり</em>' : ''}${got}/${list.length} 交換済み</small></summary>` +
      `<ul class="ptShop">${list.map(s => shopItem(s, p, true)).join('')}</ul></details>`;
  }).join('');
  const rest = SHOP.filter(s => !used.has(s.id));
  if (rest.length) html += `<ul class="ptShop">${rest.map(s => shopItem(s, p, false)).join('')}</ul>`;
  return html;
}

function renderPoints() {
  const p = ptState();
  const next = PT_BONUS.map(([k, v]) => {
    const left = k - (p.streak % k);
    return { k, v, left, rate: Math.round((k - left) / k * 100) };
  });
  $('#ptBody').innerHTML =
    `<p class="ptNow"><b>${p.pt}</b>p</p>` +
    '<div class="ptStats">' +
    `<div><b>${p.streak}</b>日<small>連続ログイン</small></div>` +
    `<div><b>${p.days}</b>日<small>総ログイン</small></div>` +
    `<div><b>${p.best}</b>日<small>最長連続</small></div></div>` +

    '<h3>次のボーナス</h3>' + next.map(n =>
      `<div class="ptNext"><div class="row split"><span>${n.k}日連続 +${n.v}p</span><small>あと${n.left}日</small></div>` +
      `<div class="bar"><i style="width:${n.rate}%"></i></div></div>`).join('') +

    '<h3>交換所</h3>' + shopHTML(p) +

    `<details class="ptLogBox"${localStorage.getItem('ptLogOpen') === '1' ? ' open' : ''}>` +
    `<summary>最近もらったポイント <small>${Math.min(p.log.length, 10)}件</small></summary>` +
    '<ul class="ptLog">' + (p.log.slice(0, 10).map(x =>
      `<li><span>${md(parseYmd(x.date))} ${x.gift ? `交換：${esc(x.gift)}` : `連続${x.streak}日目${x.bonus ? ` <small>🎉${esc(x.bonus)}</small>` : ''}`}</span><b>+${x.get}p</b></li>`
    ).join('') || '<li class="muted">まだないよ</li>') + '</ul></details>' +

    '<p class="hint">毎日1回アプリを開くと1p。7日連続ごとに+5p、30日連続ごとに+30p。1日あくと連続は1日目から数え直しになるけど、貯めたポイントは減らないよ</p>';
}

function openPoints() {
  renderPoints();
  ptDlg.showModal();
}

ptDlg.addEventListener('toggle', e => {
  if (e.target.classList?.contains('ptLogBox')) localStorage.setItem('ptLogOpen', e.target.open ? '1' : '0');
}, true);

ptDlg.addEventListener('click', e => {
  if (e.target.closest('[data-ptclose]')) return ptDlg.close();
  const id = e.target.closest('[data-buy]')?.dataset.buy;
  const s = SHOP.find(x => x.id === id);
  if (!s) return;
  const p = ptState();
  if (p.owned.includes(s.id)) return;
  if (p.pt < s.cost) return alert(`あと${s.cost - p.pt}p 足りないよ`);
  if (!confirm(`${s.cost}pで「${s.name}」と交換する？`)) return;
  p.pt -= s.cost;
  p.owned.push(s.id);
  save();
  s.onGet?.();
  renderPoints(); renderPtBtn();
});

// 交換所のグループの開け閉めを覚える
ptDlg.addEventListener('toggle', e => {
  const d = e.target;
  if (!d.matches?.('.ptGrp')) return;
  const set = new Set(shopOpenList());
  d.open ? set.add(d.dataset.grp) : set.delete(d.dataset.grp);
  localStorage.setItem(SHOP_OPEN_KEY, JSON.stringify([...set]));
}, true);


// その他タブのいちばん上
{
  const card = document.createElement('div');
  card.className = 'card menu';
  card.innerHTML = '<h2>ポイント</h2><button type="button" id="ptBtn"></button>';
  $('#view-more').prepend(card);
  $('#ptBtn').onclick = openPoints;
}
function renderPtBtn() {
  const p = ptState();
  $('#ptBtn').innerHTML = `<b>${p.pt}p</b><small>連続${p.streak}日・総ログイン${p.days}日</small>`;
  window.tileIco?.();
}

// Googleで同期してるときは、ほかの端末の分を取ってきてから数える
// （しばらく開いてなかった端末が、古いポイント・連続日数のまま数えて、ほかの端末の分を上書きしないように）
let ptRunning = false;
async function ptRun() {
  if (ptRunning) return;
  ptRunning = true;
  try {
    if (window.gdFresh && !(await window.gdFresh())) return; // まだ取り込めてない：次に開いたときに数える
  } finally { ptRunning = false; }
  const r = ptCheckIn();
  renderPtBtn();
  if (ptDlg.open) renderPoints();
  if (r) ptPop(r);
}
// 開いたまま日付をまたいだときも、戻ってきたら数える
document.addEventListener('visibilitychange', () => { if (!document.hidden) ptRun(); });

if (typeof FEATURES !== 'undefined' && !FEATURES.some(f => f.id === 'points')) FEATURES.push({
  id: 'points', name: 'ポイント', where: 'その他 → ポイント',
  desc: '毎日開くとポイントが貯まる。連続ログイン・総ログインの日数も見られる',
  kw: 'ポイント ログイン ボーナス 連続 交換 ごほうび', go: () => openPoints()
});

renderPtBtn();
setTimeout(ptRun, 0); // 同期（このファイルの最後のほう）の準備ができてから

/* ===== 日課 ===== */
const HB_KEY = 'gakulog-habit-v1';
const HB_WD = ['日', '月', '火', '水', '木', '金', '土'];
function hbLoad() {
  try { return JSON.parse(localStorage.getItem(HB_KEY)) || { list: [] }; }
  catch { return { list: [] }; }
}
let hb = hbLoad();
let hbSave = () => localStorage.setItem(HB_KEY, JSON.stringify(hb)); // 同期の section が包む
const hbOn = (h, d) => !h.days || h.days.includes(d.getDay());
function hbStreak(h) {
  const d = new Date();
  let n = 0;
  if (!h.done.includes(ymd(d))) d.setDate(d.getDate() - 1); // 今日まだなら昨日から数える
  for (let i = 0; i < 400; i++, d.setDate(d.getDate() - 1)) {
    if (!hbOn(h, d)) continue;
    if (h.done.includes(ymd(d))) n++; else break;
  }
  return n;
}

const hbCard = document.createElement('section');
hbCard.className = 'card';
hbCard.id = 'habitCard';
const hbAnchor = $('#diaryInput')?.closest('.card, section');
if (hbAnchor) hbAnchor.before(hbCard); else $('#view-today').append(hbCard);
let hbEdit = false;

function renderHabits() {
  const now = clock(), k = ymd(now);
  const today = hb.list.filter(h => hbOn(h, now));
  const left = today.filter(h => !h.done.includes(k)).length;
  let html = '<div class="hbHead"><h2>日課 <small>' +
    (today.length ? (left ? `あと${left}つ` : 'ぜんぶできた') : '') + '</small></h2>' +
    `<button type="button" class="hbEditBtn">${hbEdit ? '完了' : '編集'}</button></div>`;
  if (hbEdit) {
    html += '<ul class="hbList">' + hb.list.map(h =>
      `<li><span>${esc(h.name)} <small>${h.days ? h.days.map(i => HB_WD[i]).join('') : '毎日'}</small></span>` +
      `<button type="button" data-hbup="${h.id}" aria-label="上へ">↑</button>` +
      `<button type="button" class="x" data-hbdel="${h.id}" aria-label="削除">×</button></li>`).join('') + '</ul>' +
      '<div class="hbAdd"><input id="hbName" maxlength="30" placeholder="例：英単語10個">' +
      '<div class="hbDays">' + HB_WD.map((w, i) =>
        `<label><input type="checkbox" value="${i}" checked>${w}</label>`).join('') + '</div>' +
      '<button type="button" class="primary" id="hbAddBtn">追加</button></div>';
  } else if (!hb.list.length) {
    html += '<p class="muted">「編集」から日課を追加できるよ</p>';
  } else if (!today.length) {
    html += '<p class="muted">今日の日課はお休み</p>';
  } else {
    html += '<ul class="hbList">' + today.map(h => {
      const on = h.done.includes(k), s = hbStreak(h);
      return `<li class="${on ? 'on' : ''}" data-hb="${h.id}"><span class="hbChk">${on ? '✓' : ''}</span>` +
        `<span class="hbName">${esc(h.name)}</span>` +
        (s >= 2 ? `<small class="hbStreak">${s}日連続</small>` : '') + '</li>';
    }).join('') + '</ul>';
  }
  hbCard.innerHTML = html;
}

hbCard.addEventListener('click', e => {
  const t = e.target;
  if (t.closest('.hbEditBtn')) {
    // 名前を入れたまま「完了」を押したら、追加し忘れてないか聞く
    const name = hbEdit && $('#hbName')?.value.trim();
    if (name && confirm(`「${name}」をまだ追加してないよ。追加する？`)) {
      const n = hb.list.length;
      $('#hbAddBtn').click();
      if (hb.list.length === n) return; // 曜日が空などで追加できなかったら編集のまま
    }
    hbEdit = !hbEdit;
    return renderHabits();
  }
  const li = t.closest('[data-hb]');
  if (li) {
    const h = hb.list.find(x => x.id === li.dataset.hb);
    if (!h) return;
    const k = todayStr(), i = h.done.indexOf(k);
    if (i >= 0) h.done.splice(i, 1);
    else {
      h.done.push(k);
      if (h.done.length > 400) h.done = h.done.slice(-400);
    }
    hbSave();
    return renderHabits();
  }
  const del = t.closest('[data-hbdel]');
  if (del) {
    const h = hb.list.find(x => x.id === del.dataset.hbdel);
    if (h && confirm(`「${h.name}」を消す？記録も消えるよ`)) {
      hb.list = hb.list.filter(x => x !== h);
      hbSave();
      renderHabits();
    }
    return;
  }
  const up = t.closest('[data-hbup]');
  if (up) {
    const i = hb.list.findIndex(x => x.id === up.dataset.hbup);
    if (i > 0) {
      [hb.list[i - 1], hb.list[i]] = [hb.list[i], hb.list[i - 1]];
      hbSave();
      renderHabits();
    }
    return;
  }
  if (t.id === 'hbAddBtn') {
    const name = $('#hbName').value.trim();
    if (!name) return $('#hbName').focus();
    const days = [...hbCard.querySelectorAll('.hbDays input:checked')].map(c => +c.value);
    if (!days.length) return alert('曜日を1つ以上選んでね');
    hb.list.push({ id: Date.now().toString(36), name, days: days.length === 7 ? null : days, done: [] });
    hbSave();
    renderHabits();
    $('#hbName').focus();
  }
});
hbCard.addEventListener('keydown', e => {
  if (e.target.id === 'hbName' && e.key === 'Enter' && !e.isComposing) $('#hbAddBtn').click();
});

let hbDay = todayStr();
function hbTick() {
  if (todayStr() === hbDay) return;
  hbDay = todayStr();
  renderHabits();
}
document.addEventListener('visibilitychange', () => { if (!document.hidden) hbTick(); });
setInterval(hbTick, 60000);
renderHabits();

// 共有した予定：🔒のチェックはその場で保存する
$('#evLock')?.addEventListener('change', e => {
  const ev = evEditId ? findAnyEv(evEditId) : null;
  if (!ev?.gid || !grIsMine(ev)) return; // 新しく追加するときは「追加」で保存
  const on = e.target.checked;
  grPatch(ev, { lock: on })
    .then(() => toast(on ? 'ロックしたよ' : 'ロックを外したよ'))
    .catch(err => { e.target.checked = !on; grFail(err); });
});

/* ===== 今日の運勢（お遊び） ===== */
const ZODIAC = ['おひつじ座', 'おうし座', 'ふたご座', 'かに座', 'しし座', 'おとめ座',
  'てんびん座', 'さそり座', 'いて座', 'やぎ座', 'みずがめ座', 'うお座'];
const ZODIAC_DATE = ['3/21〜4/19', '4/20〜5/20', '5/21〜6/21', '6/22〜7/22', '7/23〜8/22', '8/23〜9/22',
  '9/23〜10/23', '10/24〜11/22', '11/23〜12/21', '12/22〜1/19', '1/20〜2/18', '2/19〜3/20'];
const FT_GOOD = [
  '気になってた課題、今日なら一気に進むかも',
  '思い切って質問すると、いい答えが返ってくる日',
  '新しいお店や道を試すと当たりを引けそう',
  '集中力が高め。むずかしい授業ほど得るものが多い',
  '人に親切にすると、あとでちゃんと返ってくる',
  'ひらめきが冴える日。メモを手元に置いておこう',
  '予定がサクサク進んで、自由な時間ができそう',
  '久しぶりの人に連絡すると、うれしい話が聞けるかも',
  'ちょっと背伸びしたことに挑戦するとうまくいく',
  '朝のうちに一つ片付けると、一日ずっと調子がいい',
  '前から気になってたサークルや講座、のぞいてみると収穫あり',
  'ノートがいつもよりきれいにまとまる日。見返すと得する',
  'グループワークで出した意見が、そのまま採用されるかも',
  'バイト先でほめられそう。いつも通りの丁寧さが光る',
  '図書館に寄ると、探してた本や静かな席が見つかりそう',
  '早めに出した課題が、あとで自分を助けてくれる',
  '友だちとの何気ない話から、いいアイデアが出てくる',
  '今日の学食は当たりの予感。いつもと違うメニューを選んでみて',
  '苦手な科目も、今日はすんなり頭に入ってきそう',
  '思い切って先生に話しかけると、いい関係が作れそう',
  '探しものがすぐ見つかる日。なくした物を探すなら今',
  '計画を立てるとその通りに進む日。週の予定を見直してみよう',
  '貯金や家計簿を見直すと、うれしい発見があるかも',
  '笑顔でいると、まわりもつられて楽しくなる日',
  '電車やバスの乗りつぎがスムーズ。ちょっと寄り道もアリ',
  '新しい文房具を使うと、勉強がはかどりそう',
  'レポートの書き出しがすっと決まる日',
  '直感で選んだほうが当たる日。迷ったら最初の気持ちで',
  'やる気がわいてくる日。ToDo を全部終わらせられるかも',
  '人前で話すことがあれば、思ったより落ち着いてできる',
  'ずっと迷ってたことに、今日ならすっと答えが出せそう',
  '授業中のひらめきが、レポートのいいネタになる',
  '声をかけてみた人と、思った以上に話が盛り上がる',
  '小テストのヤマが当たりそうな予感',
  'バイト終わりに、ちょっとうれしいおまけがありそう',
  '写真を撮ると、いい一枚が残せる日',
  '新しく始めたことが、思ったよりすぐ形になる',
  '苦手だった人とも、今日はふつうに話せそう',
  '課題の調べものが一発で見つかる日',
  '誘いには乗ってみて。あとでいい思い出になる',
  '自分の得意なことで、誰かの役に立てる日',
  'ゼミや演習での発表が、いい評価をもらえそう',
  '朝の支度がスムーズで、余裕をもって出かけられる',
  'いつもより早く起きると、時間をたっぷり使える',
  'なんとなく開いた本に、今ほしい言葉がありそう',
  '料理をするとうまくいく日。ちょっと凝ってみても',
  '欲しかったものが、お得に手に入るかも',
  '連絡を待っていた人から、いい返事が来そう',
  'グループのまとめ役を引き受けると、評価が上がる',
  '一緒に勉強する仲間ができそうな日',
  'これまでの努力が、ちゃんと数字や結果に出る',
  '寄り道したお店で、お気に入りが見つかる',
  '自分へのごほうびを用意すると、もっとがんばれる',
  'まわりからの「ありがとう」が多い一日',
  '新しい授業や先生と、相性がよさそう',
  '英語や語学の勉強がぐっと進む日',
  '部屋の模様替えをすると、運気が上がりそう',
  'ふと思いついた予定が、最高の一日になる',
  '古い友だちと、また会う約束ができそう',
  '運動すると気持ちよく体が動く日',
  '思い切って休みの予定を決めると、毎日がんばれる',
  'ちょっと難しい本や論文も、今日は読み進められる',
  '困っている人を助けると、自分にもいいことが返ってくる',
  '自分の意見を言ってみると、ちゃんと伝わる日',
  '集中できる場所が見つかる。カフェ勉もアリ',
  '話しかけられることが多い日。いい出会いがありそう',
  'やろうと思っていたことを、全部やりきれそう',
  'メモした小さなアイデアが、あとで大きく育つ',
  '昼休みのちょっとした会話で、いい情報が手に入る',
  '落とし物が戻ってくるような、ラッキーなことがありそう',
  '提出前の見直しで、大事なまちがいに気づける',
  '先輩から役に立つアドバイスがもらえそう',
  '新しいアプリや道具を試すと、毎日が便利になる',
  '天気を味方につけられる日。外に出ると気分が上がる',
  '試験勉強の計画が、今日からうまく回りだす',
  'いつもの「おはよう」が、いい一日の合図になる',
  '得意な科目で、まわりに頼りにされる日',
  '休み明けの授業も、すんなり調子が戻る',
  '欲張らずに一つずつやると、全部うまくいく',
  '思ってもみなかったところから、チャンスが来そう',
  '頭の中がすっきり整理される日。考えごとにぴったり',
  '家族に連絡すると、ほっとする話が聞けそう',
  '寝る前のストレッチで、ぐっすり眠れる',
  'はじめての場所でも、迷わずたどりつける',
  '得意な人に教わると、一気にわかるようになる',
  '自分で決めたルールを守れる、えらい一日',
  '推しや好きなものの、うれしいニュースがありそう',
  'ちょっといい文房具やノートが、運を運んでくる',
  'おいしいものに出会える日。食べたことないものを選んで',
  'いつもより丁寧に字を書くと、気持ちまで整う',
  '小さな約束をちゃんと守ると、信頼がぐっと上がる'
];
const FT_MID = [
  'いつものペースがいちばん。無理に急がなくて大丈夫',
  '持ち物をもう一回確認しておくと安心',
  '小さな「ありがとう」が、いい空気を作ってくれる',
  '迷ったら、先に手を動かしたほうが早い',
  '休み時間にちゃんと休むと、午後がラクになる',
  '机の上を少し片付けると、頭もスッキリする',
  '締め切りが近いものから順番にやるとうまく回る',
  '話を聞く側に回ると、いいヒントがもらえそう',
  '水分をこまめにとると調子が上がる',
  '今日やらなくていいことは、明日に回してOK',
  '授業の最初の5分をしっかり聞くと、あとがラクになる',
  '返してないメッセージを一つ返すと、気持ちが軽くなる',
  'お昼ごはんはしっかり食べよう。午後のねむけが減る',
  '移動中に単語を少し覚えると、意外と頭に残る',
  'いつもの道でも、空を見上げると気分が変わる',
  'カバンの中を整理すると、探しものの時間が減る',
  '提出物の名前と学籍番号、出す前にもう一度チェック',
  '先延ばしにしてる連絡は、短くてもいいから今日のうちに',
  'スマホを少し置いて、目を休める時間をとろう',
  '帰り道にコンビニの新作をチェックすると、ちょっといいことあり',
  '予定を詰めすぎないほうが、一日うまく回る',
  '人と比べず、自分のペースで進めばOK',
  '今日の小さな失敗は、明日の笑い話になる',
  '一つ前の授業のノートを見返すと、つながりが見えてくる',
  'お風呂でぼーっとすると、考えごとがまとまりそう',
  '寝る前に明日の持ち物をそろえておくと、朝あわてない',
  '気になる締切は、カレンダーに入れておくと忘れない',
  '迷ったら、いつも頼りにしてる人に一言聞いてみよう',
  '今日はふつうがいちばん。いつも通りを丁寧に',
  'ちょっと歩くと気分転換になる。一駅歩くのもアリ',
  '今日の予定を朝のうちに一回だけ確認しよう',
  '少しだけ早めに家を出ると、ばたばたしない',
  '集中が切れたら、5分だけ外の空気を吸ってみよう',
  'なんでも完璧にしようとせず、まず出すことを優先',
  '人の話は最後まで聞くと、すれちがいが減る',
  'メモをとる習慣が、今日は役に立つ',
  '同じ授業の人と、ノートを見せあうといい',
  '新しいことより、続けていることを大事に',
  '昼と夜のごはんの時間を、ちゃんと決めておこう',
  'やることが多い日は、一番小さいものから片付けて',
  '予定と予定のあいだに、すきま時間を作っておこう',
  '連絡はスタンプだけじゃなく、一言そえると伝わる',
  '「あとでやる」は今日のうちにやると、明日がラク',
  'いつものカフェより、たまには家でゆっくり',
  'バイトのシフトを見直しておくと、予定が立てやすい',
  '机に向かう前に、スマホを少し遠くに置こう',
  '今日の天気と服装を、出かける前にもう一度チェック',
  '知らないことは、知ったかぶりせずに聞いてみよう',
  'お金の使い方を、今週の分だけ見直してみよう',
  '返却期限のある本はないか、一度確認しておこう',
  '大事なファイルは、ちゃんと保存してから閉じよう',
  'ごはんを一回、ちょっといいものにしてみよう',
  '一日の終わりに、よかったことを一つ思い出そう',
  '立ち姿勢を意識すると、気分もシャキッとする',
  '人に合わせすぎず、自分のペースも大事に',
  '寝る前のスマホは、いつもより少しだけ短めに',
  '目の前の一つに集中すると、意外と早く終わる',
  'ちょっと遠回りの道で、気分転換してみよう',
  '誰かのいいところを一つ見つけて、伝えてみよう',
  '手帳やカレンダーに、週末の予定を書き出してみよう',
  '大きな課題は、今日のぶんだけ小さく切り分けよう',
  'いつもより一杯多めに水を飲もう',
  'メールの返信は、短くても早めがいい',
  '授業のあと、5分だけ今日の内容をふりかえろう',
  'カバンに軽いおやつを入れておくと安心',
  '長く座ったら、一回立って伸びをしよう',
  '今日は聞き役に回ると、いい話が集まる',
  '決められないことは、紙に書き出すと見えてくる',
  'お気に入りの音楽で、気分を整えてから始めよう',
  '小銭や電子マネーの残高を確認しておこう',
  '提出先や締切の時間、念のためもう一度見ておこう',
  'ちょっとした片付けを、すきま時間にやってみよう',
  '人とくらべて落ちこむより、昨日の自分とくらべよう',
  'いつもと違う席に座ると、新しい発見がある',
  'スケジュールは、詰めこみすぎない8割くらいがちょうどいい',
  '気になることは、早めに先生や窓口に聞いておこう',
  'できたことを数えると、自信につながる',
  '深呼吸を3回すると、気持ちがリセットできる',
  'メッセージは、送る前に一回読み返そう',
  '一人で抱えずに、半分くらい人に話してみよう',
  '今日はいつも通りがいちばん。それで十分',
  '朝ごはんを少しでも食べると、午前中がちがう',
  '画面を見る時間が長い日。たまに遠くを見よう'
];
const FT_LOW = [
  '今日はのんびりモード。早めに寝ると明日がいい日に',
  'うっかりに注意。時間割と持ち物を一度だけ見直そう',
  'うまくいかなくても気にしない。明日は運が上向き',
  'ひとりの時間をゆっくり楽しむと回復できる',
  '好きなものを食べて、気分を上げていこう',
  'あわてると空回りしがち。深呼吸してから動こう',
  '小さなことでいいから一つ終わらせると、気持ちが軽くなる',
  'いつもより10分早く家を出ると安心',
  '今日は守りの日。新しいことは週末に回してもいい',
  '誰かに頼ると、思ったよりすんなり助けてもらえる',
  '寝不足に注意。今日はできるだけ早めに布団へ',
  '充電の残りを朝のうちに確認しておくと安心',
  '雨の予報がなくても、折りたたみ傘があると心強い',
  '言いすぎに注意。返事は一呼吸おいてから',
  '出席の取り忘れに注意。授業の最初に確認しよう',
  '財布の中身を確認してから出かけると安心',
  'やる気が出なくても大丈夫。5分だけやってみよう',
  '今日は早めに帰って、好きなことをする日にしよう',
  'スマホの見すぎで時間が溶けがち。タイマーを使ってみて',
  '人の多い場所では、忘れ物とスリに気をつけて',
  '甘いものを少し食べると、気持ちが落ち着く',
  'メールや提出先のまちがいに注意。送る前に宛先を確認',
  '今日はがんばりすぎない日。60点でOK',
  '体が冷えやすい日。一枚多めに持っていこう',
  '予定の時間をまちがえやすい日。開始時刻をもう一度確認',
  'ゆっくり湯船につかると、明日はスッキリ起きられる',
  '思い通りにいかない日も、ごはんがおいしければ勝ち',
  '大事な決めごとは、明日まで待ってもいいかも',
  '音楽を聴きながら歩くと、気分が上向く',
  '今日を乗りきったら、自分にちょっとごほうびを',
  '寝坊しやすい日。アラームは2つかけておこう',
  'ICカードのチャージを忘れずに',
  '人の言葉に引っかかっても、今日は深く考えないで',
  '傘や上着の置き忘れに注意',
  '課題の提出形式を、もう一度だけ確認しよう',
  'お腹が空くとイライラしがち。おやつを持っておこう',
  '階段や段差でつまずかないように、足元に気をつけて',
  'ついつい買いすぎる日。レシートを見直してみよう',
  'やる気が出ないのは、疲れているサイン。今日は休んでOK',
  '返事を急かされても、焦らずに自分のペースで',
  '保存し忘れに注意。こまめに保存しよう',
  '予定を一つ減らすと、気持ちに余裕ができる',
  '寒暖差で体調をくずしやすい。温かい飲み物を',
  '口がすべりやすい日。秘密の話はひかえめに',
  'パスワードの入力ミスに注意。落ち着いてゆっくり',
  '電車の乗りまちがいに注意。行き先を確認して',
  '思い通りに進まなくても、それは今日だけのこと',
  'ため息が出たら、肩の力を抜いてみよう',
  'SNS を見すぎると疲れる日。少し距離をとろう',
  '細かいミスが出やすい日。見直しを一回多めに',
  '人ごみは避けて、静かな場所で過ごすと回復できる',
  '集中できないときは、場所を変えてみよう',
  'キャンセルや予定変更があっても、気にしすぎないで',
  '今日は無理に誘いに乗らなくても大丈夫',
  '目が疲れやすい日。早めに画面を閉じよう',
  'ペンや充電器を忘れがち。出かける前にカバンを確認',
  '言いたいことは、明日落ち着いてから伝えよう',
  '食べすぎに注意。腹八分目で調子が上がる',
  '小さな不安は、書き出すと思ったより小さい',
  '今日は早く寝ることが、いちばんの開運',
  '困ったら一人で悩まず、すぐ誰かに相談を',
  '時間に追われがち。出発時刻を先に決めておこう',
  '落ちこんだら、好きな動画を一本見て休憩',
  '道に迷いやすい日。地図アプリを先に開いておこう',
  'ねむけが出やすい日。午後の授業の前に少し歩こう',
  '自分を責めすぎないで。よくがんばってる',
  '飲み物をこぼしやすい日。ふたつきのボトルが安心',
  '人に頼まれごとをされても、できない時は断っていい',
  '連絡の見落としに注意。通知を一度確認しよう',
  '今日はがまんの日。明日はきっと流れが変わる',
  '新しい出費は、今日は一回待ってみよう',
  '手を洗って、こまめに休むと体が楽になる',
  '勢いで決めると後悔しやすい。一晩おいてみよう',
  'ひとりごとが増えたら、休けいのサイン',
  '今日の失敗は、明日へのメモにしておこう',
  '思い出し落ちこみに注意。楽しい予定を考えよう',
  '冷たいものの取りすぎに注意。お腹を温めよう',
  '苦手な作業は、今日は半分だけでOK',
  '長電話や夜ふかしは、今夜はほどほどに',
  '小さな「できた」を一つ作って、今日を終えよう',
  '今日はゆっくり、明日に力をためておく日'
];
const FT_ITEM = ['付箋', 'イヤホン', '青いペン', 'ハンカチ', 'あめ', '折りたたみ傘', 'モバイルバッテリー',
  'マスキングテープ', '水筒', 'メモ帳', '消しゴム', 'チョコレート', '腕時計', 'リップクリーム',
  'ルーズリーフ', '缶コーヒー', 'お気に入りの靴下', 'エコバッグ', '定期入れ', 'ヘアゴム',
  'シャーペン', '蛍光ペン', '目薬', 'ハンドクリーム', 'ICカード', 'のど飴', 'クリアファイル', '絆創膏',
  'ガム', 'ポケットティッシュ', 'イヤホンケース', '単語帳', 'ミニタオル', 'カイロ', 'グミ', 'スマホスタンド',
  '手鏡', 'ボールペン', 'ペットボトルのお茶', '小銭入れ',
  'シール', 'ブックカバー', '折りたたみの手さげ', 'ミントタブレット', 'ルームフレグランス', 'ペンケース', '定規', 'ふせん付きのしおり',
  'マグカップ', 'ヘッドホン', '帽子', 'スニーカー', '腕にまくヘアゴム', 'ノートパソコン', 'USBメモリ', 'キーホルダー',
  '手帳', 'カフェオレ', 'おにぎり', 'バナナ', 'ナッツ', 'クッキー', 'はちみつ', 'ハーブティー',
  'ホットのお茶', 'スマホケース', 'ミニ扇風機', 'ブランケット', 'メガネ', '電卓', '三色ボールペン', '修正テープ',
  'ホッチキス', 'クリップ', 'ファイル', 'トートバッグ', 'リュック'];

// 日付の文字列から、毎回同じ乱数を作る
function ftRand(seed) {
  let h = 1779033703 ^ seed.length;
  for (let i = 0; i < seed.length; i++) {
    h = Math.imul(h ^ seed.charCodeAt(i), 3432918353);
    h = h << 13 | h >>> 19;
  }
  return () => {
    h = Math.imul(h ^ h >>> 16, 2246822507);
    h = Math.imul(h ^ h >>> 13, 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}
// その日の順位（a[0] が1位の星座）
function ftRank(k) {
  const r = ftRand('rank-' + k), a = [...Array(12).keys()];
  for (let i = 11; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function ftText(sign, k) {
  const s = +sign, rank = ftRank(k).indexOf(s) + 1;
  // 言葉とアイテムは、星座ごとの出発点から日ごとに一つずつずらす（すぐ同じものが回ってこないように）
  const day = Math.round(parseYmd(k) / 864e5);
  const pick = (a, tag) => a[(Math.floor(ftRand(tag + '-' + s)() * a.length) + day) % a.length];
  const msg = rank <= 4 ? pick(FT_GOOD, 'good') : rank <= 8 ? pick(FT_MID, 'mid') : pick(FT_LOW, 'low');
  return `${ZODIAC[s]} ${rank}位：${msg}／ラッキーアイテム：${pick(FT_ITEM, 'item')}`;
}

// 設定画面
if ($('#nSign')) {
  $('#nSign').innerHTML = '<option value="">選んでね</option>' +
    ZODIAC.map((z, i) => `<option value="${i}">${z}（${ZODIAC_DATE[i]}）</option>`).join('');
  $('#nSign').value = state.notify.sign;
  $('#nSign').onchange = e => {
    state.notify.sign = e.target.value;
    save();
    if (e.target.value !== '') toast(ftText(e.target.value, todayStr()));
  };
  $('#nFortune').onchange = e => { state.notify.fortune = e.target.checked; save(); };
}

/* ===== 欠席の上限をまとめて設定 ===== */
{
  const box = document.createElement('div');
  box.className = 'absBulk';
  // 入れる欄は丸いまとまり（予定・支出などと同じ見た目）
  box.innerHTML = '<h4 class="formGrpH">欠席の上限をまとめて設定</h4>' +
    '<div class="formGrp">' +
    '<label class="formLine" id="abNBox"><span>授業の回数</span><input type="number" id="abN" min="1" max="40" value="15" inputmode="numeric"><i>回</i></label>' +
    '<label class="formLine"><span>休める割合</span><select id="abR"><option value="3">1/3</option><option value="4">1/4</option>' +
    '<option value="5">1/5</option><option value="0">回数で決める</option></select></label>' +
    '<label class="formLine" id="abCBox" hidden><span>休める回数</span><input type="number" id="abC" min="0" max="40" value="5" inputmode="numeric"><i>回まで</i></label>' +
    '<p class="hint" id="abInfo" data-fold></p>' +
    '<label class="formLine">設定済みの授業も上書きする<input type="checkbox" id="abOver"></label>' +
    '</div>' +
    '<div class="row end"><button type="button" id="abRun" class="pillBtn">今の学期の授業に反映</button></div>';
  ($('#setGrid') || $('#settingsDlg')).append(box);

  const abMax = () => {
    const r = +$('#abR').value;
    return r ? Math.floor(+$('#abN').value / r) : Math.max(0, Math.floor(+$('#abC').value) || 0);
  };
  const abSync = () => {
    const r = +$('#abR').value;
    $('#abNBox').hidden = !r;
    $('#abCBox').hidden = !!r;
    $('#abInfo').textContent = `→ ${abMax()}回まで休める設定にするよ。「以上で不可」か「超えたら不可」かはシラバスで確かめてね`;
  };
  box.addEventListener('input', abSync);
  abSync();

  $('#abRun').onclick = () => {
    const max = abMax(), over = $('#abOver').checked;
    const list = courses().filter(c => over || c.maxAbsence === '');
    if (!list.length) return alert('反映する授業がないよ（全部設定済み）');
    if (!confirm(`${list.length}個の授業を「${max}回まで」にする？`)) return;
    withUndo(`${list.length}個の授業に反映したよ`, () => { for (const c of list) c.maxAbsence = max; });
  };
}

/* ===== APIキーをかんたんに貼る ===== */
{
  const KEY_FMT = [
    ['claude', /sk-ant-[\w-]{20,}/],
    ['openrouter', /sk-or-[\w-]{20,}/],
    ['gemini', /AIza[\w-]{30,}/]
  ];
  // 中にキーが入っていれば [サービス, キー] を返す
  const findKey = s => {
    for (const [p, re] of KEY_FMT) {
      const m = s.match(re);
      if (m) return [p, m[0]];
    }
    return null;
  };
  const keyKind = s => findKey(s)?.[0] || '';
  window.keyKind = keyKind;
  $('#sKey').insertAdjacentHTML('afterend', '<button type="button" id="sKeyPaste">貼り付け</button>');

  // 余計な空白・改行は消す
  $('#sKey').addEventListener('input', e => {
    const v = e.target.value.replace(/\s+/g, '');
    if (v !== e.target.value) e.target.value = v;
  });

  $('#sKeyPaste').onclick = async () => {
    let s = '';
    try { s = await navigator.clipboard.readText(); }
    catch { return alert('クリップボードを読めなかった。キーの欄を長押しして貼り付けてね'); }
    const hit = findKey(s);
    if (!hit) {
      const t = s.trim();
      return alert('コピーしてる中身がAPIキーの形じゃないみたい。もう一回キーをコピーしてみて\n' +
        '（読めた中身：' + (t ? t.slice(0, 6) + '… 全' + t.length + '文字' : '空っぽ') + '）');
    }
    const [p, key] = hit;
    if (p !== $('#sProvider').value) {
      if (!confirm(`${PROVIDERS[p].label} のキーみたい。そっちに切り替えて入れる？`)) return;
      stashProviderFields();
      fillProviderFields(p);
    }
    $('#sKey').value = key;
    toast('キーを入れたよ。「保存」を押してね');
  };
}

/* ===== 日記を月ごとに見る ===== */
{
  const dyDlg = document.createElement('dialog');
  dyDlg.id = 'diaryDlg';
  dyDlg.innerHTML =
    '<div class="dyHead"><button type="button" data-dym="-1" aria-label="前の月">‹</button>' +
    '<b id="dyTitle"></b><button type="button" data-dym="1" aria-label="次の月">›</button></div>' +
    '<div class="dyWrap"><table class="dyTbl" id="dyTbl"></table></div>' +
    '<button type="button" id="dyClose">閉じる</button>';
  document.body.append(dyDlg);
  $('#diaryInput').insertAdjacentHTML('afterend',
    '<button type="button" class="more" id="diaryListBtn">月ごとに見る</button>');

  let dyM = 1; // 1〜12月
  const renderDiaryList = () => {
    const mm = pad(dyM), thisY = new Date().getFullYear();
    const ys = [...new Set(Object.keys(state.diary).map(k => +k.slice(0, 4)).concat(thisY))]
      .sort((a, b) => b - a).slice(0, 5);
    $('#dyTitle').textContent = `${dyM}月`;
    let h = '<tr><th></th>' + ys.map(y => `<th>${y}</th>`).join('') + '</tr>', rows = 0;
    const last = new Date(2024, dyM, 0).getDate(); // うるう年で数えて 2/29 も出す
    for (let d = 1; d <= last; d++) {
      const ks = ys.map(y => `${y}-${mm}-${pad(d)}`);
      if (!ks.some(k => state.diary[k] || moodOf(k))) continue;
      rows++;
      h += `<tr><th>${d}日</th>` + ks.map(k =>
        `<td${state.diary[k] || moodOf(k) ? ` data-dyk="${k}"` : ''}>${moodOf(k) ? `<i class="moodMark" title="${moodOf(k).label}">${moodFace(moodOf(k))}</i>` : ''}${esc(state.diary[k] || '')}</td>`).join('') + '</tr>';
    }
    $('#dyTbl').innerHTML = rows ? h : '<tr><td class="muted">この月の日記はまだないよ</td></tr>';
  };

  window.dyRefresh = () => dyDlg.open && renderDiaryList();
  $('#diaryListBtn').onclick = () => {
    dyM = new Date().getMonth() + 1;
    renderDiaryList();
    dyDlg.showModal();
  };
  dyDlg.addEventListener('click', async e => {
    if (e.target.id === 'dyClose') return dyDlg.close();
    const m = e.target.closest('[data-dym]');
    if (m) { dyM = (dyM + 11 + +m.dataset.dym) % 12 + 1; return renderDiaryList(); }
    const c = e.target.closest('[data-dyk]');
    if (!c) return;
    const k = c.dataset.dyk;
    const v = await askLine(`${k.slice(0, 4)}年${md(parseYmd(k))}の一言日記`, state.diary[k] || '', { placeholder: 'どんな日だった？' });
    if (v == null) return;
    if (v.trim()) state.diary[k] = v.trim(); else delete state.diary[k];
    save(); renderDiaryList(); renderNotes();
    if (curTab === 'cal' && calMonth) { renderCal(); renderDay(); }
  });
}

/* ===== 予定の名目を自分で作る ===== */
const KIND_COLORS = ['#f97316', '#10b981', '#8b5cf6', '#ec4899', '#06b6d4', '#84cc16', '#eab308', '#64748b'];
const kindStyle = document.createElement('style');
document.head.append(kindStyle);

// 色の上に乗せる文字：白と黒で読みやすい方
function inkOn(hex) {
  const n = parseInt(String(hex).replace('#', '').slice(0, 6), 16);
  if (!Number.isFinite(n)) return '#fff';
  const f = v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; };
  const l = .2126 * f(n >> 16 & 255) + .7152 * f(n >> 8 & 255) + .0722 * f(n & 255);
  return (1.05 / (l + .05)) >= ((l + .05) / (.016 + .05)) ? '#fff' : '#222'; // #222 の明るさ ≒ .016
}

// 名前・色・選ぶ欄を今の名目に合わせる
function applyKinds() {
  for (const k of Object.keys(EV_LABEL)) if (k.startsWith('k-')) delete EV_LABEL[k];
  for (const k of state.evKinds) EV_LABEL[k.id] = k.name;
  // ラベルの文字は、色の明るさを見て白か黒の読める方。今日の流れは文字に色を付けず、時刻の前に色の●
  kindStyle.textContent = state.evKinds.map(k =>
    `.ev.${k.id}{background:${k.color};color:${inkOn(k.color)}}` +
    `.flow li.f-${k.id} .ft::before{content:'●';font-size:9px;margin-right:3px;vertical-align:1px;color:${k.color}}`).join('');
  const sel = $('#evKind'), v = sel.value;
  sel.querySelectorAll('option[value^="k-"], option[value^="__"]').forEach(o => o.remove());
  for (const k of state.evKinds) sel.add(new Option(k.name, k.id));
  sel.add(new Option('＋ 新しい名目を作る', '__newkind'));
  if (state.evKinds.length) sel.add(new Option('名目の整理…', '__editkind'));
  sel.value = [...sel.options].some(o => o.value === v) ? v : 'job';
  syncJobOption();
}

// 「バイト」をオフにしたら、種類の選択肢からも外す（iPhone は <option> を CSS で隠せないので出し入れする）
function syncJobOption() {
  const sel = $('#evKind');
  syncJobOption.opt ||= sel.querySelector('option[value="job"]');
  const opt = syncJobOption.opt;
  if (!opt) return;
  if (featOn('job')) { if (!opt.parentNode) sel.insertBefore(opt, sel.firstChild); }
  else opt.remove();
  if (![...sel.options].some(o => o.value === sel.value) || !sel.value) sel.value = featOn('job') ? 'job' : 'other';
}

let kindPrev = 'job';
$('#evKind').addEventListener('focus', e => { kindPrev = e.target.value; });
$('#evKind').addEventListener('change', e => {
  const v = e.target.value;
  if (!v.startsWith('__')) { kindPrev = v; return; }
  e.target.value = kindPrev;
  if (v === '__editkind') return openKindDlg();
  const name = prompt('新しい名目の名前（例：サークル、通院）', '')?.trim();
  if (!name) return;
  if (Object.values(EV_LABEL).includes(name)) return alert('同じ名前の名目がもうあるよ');
  const k = { id: 'k-' + uid(), name: name.slice(0, 10), color: KIND_COLORS[state.evKinds.length % KIND_COLORS.length] };
  state.evKinds.push(k);
  save(); applyKinds();
  e.target.value = kindPrev = k.id;
  toast(`「${k.name}」を作ったよ`);
});

// 名目の整理（名前・色を変える、消す）
const kindDlg = document.createElement('dialog');
kindDlg.id = 'kindDlg';
kindDlg.innerHTML = '<h3>名目の整理</h3><ul class="kindList" id="kindList"></ul>' +
  '<p class="hint">名目を消すと、その予定は「その他」になるよ</p>' +
  '<button type="button" id="kindClose">閉じる</button>';
document.body.append(kindDlg);

function renderKindList() {
  $('#kindList').innerHTML = state.evKinds.map(k =>
    `<li><input type="color" value="${k.color}" data-kcolor="${k.id}" aria-label="色">` +
    `<input value="${esc(k.name)}" maxlength="10" data-kname="${k.id}" aria-label="名前">` +
    `<button type="button" class="x" data-kdel="${k.id}" aria-label="削除">×</button></li>`).join('')
    || '<li class="muted">まだないよ</li>';
}
function openKindDlg() { renderKindList(); kindDlg.showModal(); }

kindDlg.addEventListener('change', e => {
  const t = e.target, k = state.evKinds.find(x => x.id === (t.dataset.kcolor || t.dataset.kname));
  if (!k) return;
  if (t.dataset.kcolor) k.color = t.value;
  else {
    const v = t.value.trim().slice(0, 10);
    if (!v) { t.value = k.name; return; }
    k.name = v;
  }
  save(); applyKinds(); renderAll();
});
kindDlg.addEventListener('click', e => {
  if (e.target.id === 'kindClose') return kindDlg.close();
  const id = e.target.closest('[data-kdel]')?.dataset.kdel;
  const k = state.evKinds.find(x => x.id === id);
  if (!k) return;
  const n = state.events.filter(x => x.kind === id).length;
  if (!confirm(`「${k.name}」を消す？` + (n ? `\n入ってる予定${n}件は「その他」になるよ` : ''))) return;
  state.evKinds = state.evKinds.filter(x => x !== k);
  for (const x of state.events) if (x.kind === id) x.kind = 'other';
  for (const p of state.evPresets) if (p.kind === id) p.kind = 'other';
  save(); applyKinds(); renderKindList(); renderAll();
});

applyKinds();
renderAll();

/* ===== シラバスの画像から課題・試験を読む ===== */
{
  const SY_PROMPT = c => `これは大学の授業「${c.name || '（名前なし）'}」のシラバス（授業計画）の画像です。課題・レポートの締切と、試験（小テスト・中間・期末）の予定だけを探して、JSON配列だけを出力してください。説明文やコードブロック記号は書かないでください。
形式: [{"kind":"exam","title":"中間試験","month":11,"day":20,"lesson":7}]
ルール:
- kind は試験なら "exam"、課題・レポート・提出物なら "task"。
- title は20文字以内で、何の試験・課題かわかる名前にする。
- 日付が書いてあれば month と day を数字で。書いてなければ 0。年は書かない。
- 「第7回」のように授業の回数で書いてあれば lesson にその数字を入れる。なければ 0。
- 「毎回」「随時」のように日付も回数も決まらないものは、month・day・lesson を 0 にする。
- 成績評価の欄にだけ書いてある試験やレポートも出力してよい。ただし日付は推測しない。
- 授業の内容・テーマ・教科書の説明は出力しない。
- 見つからなければ [] だけを出力する。読めない部分を推測で埋めない。`;

  // 「第n回」の日付（学期の初めから数える。休みと休講は飛ばす）
  const syLessonDate = (c, n, t = term()) => {
    if (c.day === -1) {
      const s = parseYmd(c.from);
      if (!s) return '';
      const d = ymd(addDays(s, n - 1));
      return !c.to || d <= c.to ? d : '';
    }
    const s = parseYmd(t.start);
    if (!s) return '';
    let k = 0;
    for (let i = 0; i < 200; i++) {
      const d = addDays(s, i);
      if (pastEnd(d, t)) break;
      if (hasClass(c, d, t) && ++k === n) return ymd(d);
    }
    return '';
  };

  // 月日だけの日付に、学期にいちばん近い年を付ける
  const syMdDate = (m, d, t = term()) => {
    if (!(m >= 1 && m <= 12 && d >= 1 && d <= 31)) return '';
    const s = parseYmd(t.start), e = parseYmd(t.end);
    const mid = s && e ? new Date((+s + +e) / 2) : s || new Date();
    let best = null;
    for (const y of [mid.getFullYear() - 1, mid.getFullYear(), mid.getFullYear() + 1]) {
      const x = new Date(y, m - 1, d);
      if (x.getMonth() !== m - 1) continue; // 2/30 などはなし
      if (!best || Math.abs(x - mid) < Math.abs(best - mid)) best = x;
    }
    return best ? ymd(best) : '';
  };

  const syExamTitle = (c, title) => title.includes(nm(c)) ? title : `${nm(c)} ${title}`;
  const syDup = (c, r) => r.kind === 'task'
    ? c.tasks.some(k => k.title === r.title && k.due === r.date)
    : state.events.some(e => e.kind === 'exam' && e.date === r.date && e.title === syExamTitle(c, r.title));

  const syDlg = document.createElement('dialog');
  syDlg.id = 'syDlg';
  syDlg.innerHTML = '<h3>シラバスから読み取り</h3>' +
    '<p class="hint" id="syStatus"></p><div id="syRows"></div>' +
    '<div class="row syBtns"><button type="button" class="primary" id="syAdd" aria-disabled="true" data-why="追加する行にチェックを入れてね">チェックした分を追加</button>' +
    '<button type="button" id="syClose">閉じる</button></div>';
  document.body.append(syDlg);
  $('#cSyllabusHint').insertAdjacentHTML('afterend',
    '<button type="button" id="syBtn" data-ico="camera">シラバスの画像から課題・試験を読む</button>' +
    '<input type="file" id="syFile" accept="image/*" multiple hidden>');

  let syList = [], syOmitted = 0;
  const syRender = () => {
    $('#syRows').innerHTML = syList.map((r, i) =>
      `<div class="syRow" data-i="${i}">` +
      `<input type="checkbox" data-f="on"${r.on ? ' checked' : ''} aria-label="追加する">` +
      `<select data-f="kind"><option value="task"${r.kind === 'task' ? ' selected' : ''}>課題</option>` +
      `<option value="exam"${r.kind === 'exam' ? ' selected' : ''}>試験</option></select>` +
      `<input data-f="title" value="${esc(r.title)}" maxlength="40" aria-label="名前">` +
      `<input type="date" data-f="date" value="${r.date}" aria-label="日付">` +
      (r.dup ? '<small class="muted">登録済み</small>' : '') + '</div>').join('');
    setWhy($('#syAdd'), !syList.some(r => r.on) && '追加する行にチェックを入れてね');
    aiReviewShow($('#syStatus'), syList.map((r, i) => {
      const row = $('#syRows').children[i];
      return { data: r, extra: !r.date ? { date: '日付が読み取れなかったよ' } : {},
        fields: { title: row.querySelector('[data-f="title"]'), date: row.querySelector('[data-f="date"]') } };
    }), syOmitted ? `名前が読めず、一覧に出せなかった課題・試験が${syOmitted}件あるよ。元画像も確認してね` : '');
  };
  const syEdit = e => {
    const row = e.target.closest('.syRow'), f = e.target.dataset.f;
    if (!row || !f) return;
    syList[+row.dataset.i][f] = f === 'on' ? e.target.checked : e.target.value;
    setWhy($('#syAdd'), !syList.some(r => r.on) && '追加する行にチェックを入れてね');
  };
  $('#syRows').addEventListener('input', syEdit);
  $('#syRows').addEventListener('change', syEdit);

  $('#syBtn').onclick = () => $('#syFile').click();
  $('#syFile').onchange = async e => {
    const files = [...e.target.files];
    e.target.value = '';
    const c = cur();
    if (!files.length || !c) return;
    syList = []; syOmitted = 0; syRender();
    const st = $('#syStatus');
    aiReviewReset(st);
    syDlg.showModal();
    try {
      for (const [i, f] of files.entries()) {
        st.textContent = `${i + 1}/${files.length}枚目を読み取り中…`;
        st.dataset.aiPage = String(i + 1);
        const txt = await callVision(await fileToJpegBase64(f), SY_PROMPT(c), st);
        const s = txt.indexOf('['), en = txt.lastIndexOf(']');
        if (s < 0 || en < s) throw new Error(`${i + 1}枚目の結果がうまく読めなかった`);
        for (const x of JSON.parse(txt.slice(s, en + 1))) {
          if (!x || typeof x.title !== 'string' || !x.title.trim()) { syOmitted++; continue; }
          const kind = x.kind === 'exam' ? 'exam' : 'task';
          const date = syMdDate(+x.month, +x.day) || (+x.lesson > 0 ? syLessonDate(c, +x.lesson) : '');
          const r = { kind, title: x.title.trim().slice(0, 40), date, _review: aiReviewNotes(x, !syMdDate(+x.month, +x.day) && +x.lesson > 0 ? { date: '第何回の授業かをもとに日付を計算したよ' } : {}), _page: i + 1 };
          if (syList.some(y => y.kind === r.kind && y.title === r.title && y.date === r.date)) continue;
          r.dup = syDup(c, r);
          r.on = !r.dup && (kind === 'task' || !!date);
          syList.push(r);
        }
        syRender();
      }
      st.textContent = syList.length
        ? '中身を確かめて、追加するものにチェックしてね。日付が空の試験は、日付を入れてから追加してね'
        : '課題や試験の予定は見つからなかった';
    } catch (err) {
      st.textContent = 'うまくいかなかった：' + (err?.message || err);
    }
  };

  $('#syAdd').onclick = () => {
    const c = cur();
    const list = syList.filter(r => r.on && r.title.trim());
    if (!c || !list.length) return;
    if (list.some(r => r.kind === 'exam' && !isYmd(r.date)))
      return alert('日付が空の試験があるよ。日付を入れるか、チェックを外してね');
    withUndo(`シラバスから${list.length}件追加したよ`, () => {
      for (const r of list) {
        const title = r.title.trim();
        if (r.kind === 'task') {
          c.tasks.push({ id: uid(), title, due: isYmd(r.date) ? r.date : '', done: false, lead: '' });
          continue;
        }
        // 授業のある日なら、その時限の時刻を入れる
        const tm = c.day >= 0 && hasClass(c, parseYmd(r.date), term()) ? state.times[c.period - 1] : null;
        state.events.push({ id: uid(), date: r.date, kind: 'exam', title: syExamTitle(c, title),
          start: tm?.start || '', end: tm?.end || '', cid: c.id });
      }
    });
    courseBackup = courseSnap(c); // 閉じるときの「変更を捨てる」で消えないように
    renderDetail();
    syDlg.close();
  };
  $('#syClose').onclick = () => syDlg.close();
}

/* ===== ウィジェット用（設定とデータ） ===== */
const WG_DAYS = [3, 7, 14, 30];

// 設定を読む（入ってなければ初期値）
function wgCfg() {
  const w = state.widget || {};
  const own = state.points?.owned || [];
  return {
    after: w.after === 'end' ? 'end' : 'next',
    days: WG_DAYS.includes(w.days) ? w.days : 7,
    theme: own.includes(w.theme) ? w.theme : ''
  };
}

// ウィジェットに渡すデータ（今日から7日後まで）
function wgData() {
  const cfg = wgCfg(), t = term(), now = clock();
  const today = addDays(now, 0);
  const days = [];
  for (let i = 0; i <= 7; i++) {
    const d = addDays(today, i), k = ymd(d);
    const at = new Set(attendOn(d, t));
    const classes = (state.useGrid ? coursesOn(d, t) : []).map(c => {
      const o = occurrence(c, d);
      const tm = state.times[c.period - 1] || {};
      const od = !at.has(c);
      return {
        period: c.period, periodEnd: endPeriod(c),
        name: nm(c) + (od ? '（オンデマ）' : ''),
        room: od ? '' : (c.room || ''),
        start: o ? tm.start : '',
        end: o ? state.times[endPeriod(c) - 1].end : '',
        items: od ? [] : itemsFor(c, o ? o.start : d).map(x => x.text.trim()).filter(Boolean)
      };
    });
    const events = eventsOn(k).map(e => ({
      kind: (typeof EV_LABEL !== 'undefined' && EV_LABEL[e.kind]) || 'その他',
      title: e.title || '',
      start: e.start || '',
      end: e.end || ''
    })).sort((a, b) => (a.start || '99').localeCompare(b.start || '99'));
    days.push({ date: k, label: md(d), classes, events });
  }
  // 締め切りが近い課題（過ぎたものも入れる）
  const lim = ymd(addDays(today, cfg.days));
  const tasks = [];
  for (const c of [...courses(), ...taskGroups()]) for (const x of c.tasks)
    if (!x.done && x.due && dueOf(x) <= lim)
      tasks.push({ title: x.title || '', due: dueOf(x), from: c.short || c.name || '' });
  tasks.sort((a, b) => a.due.localeCompare(b.due));
  return { v: 1, made: now.toISOString(), after: cfg.after, taskDays: cfg.days, theme: cfg.theme, days, tasks: tasks.slice(0, 20),
    alarms: window.alNext?.() || [], dayStart: dayStartH() };
}
window.wgData = wgData;

// 設定画面の「ウィジェット」欄（「通知とウィジェット」の中に入る）
{
  const wBox = document.createElement('div');
  wBox.className = 'wgBox';
  wBox.innerHTML =
    '<h4 class="formGrpH wgHead">ウィジェット</h4>' +
    '<div class="formGrp">' +
    '<label class="formLine"><span>授業が全部終わったら</span><select id="wAfter" aria-label="授業が全部終わったら">' +
    '<option value="next">明日の1限を出す</option>' +
    '<option value="end">「今日はおしまい」</option></select></label>' +
    '<label class="formLine"><span>課題の締め切り</span><select id="wDays" aria-label="ウィジェットに出す課題の締め切り">' +
    WG_DAYS.map(n => `<option value="${n}">${n}日以内</option>`).join('') +
    '</select></label>' +
    '<p class="hint">締め切りを過ぎた課題も出すよ</p>' +
    '<label class="formLine"><span>デザイン</span><select id="wTheme" aria-label="ウィジェットのデザイン"></select></label>' +
    '<p class="hint">ポイントの交換所でデザインが増えるよ</p>' +
    '</div>';
  // いったん置いておけば、設定を開いたときに placeSecs が通知の項目へ移す
  $('#aiBox').before(wBox);

  // 項目の名前を「通知とウィジェット」に
  const ns = $('#setNotify > summary');
  if (ns) {
    const sml = ns.querySelector('small');
    const lab = [...ns.childNodes].find(n => n !== sml && !n.contains?.(sml) && n.textContent.trim());
    if (lab) lab.textContent = '通知とウィジェット ';
  }

  const syncWgUI = () => {
    if (!$('#wAfter')) return;
    const c = wgCfg();
    const own = state.points?.owned || [];
    $('#wAfter').value = c.after;
    $('#wDays').value = String(c.days);
    $('#wTheme').innerHTML = '<option value="">シンプル</option>' +
      WG_THEMES.filter(t => own.includes(t[0]))
        .map(t => `<option value="${t[0]}">${t[2].split(' ')[0]} ${t[1]}</option>`).join('');
    $('#wTheme').value = c.theme;
  };
  window.syncWgUI = syncWgUI;
  $('#wAfter').onchange = e => { state.widget = { ...wgCfg(), after: e.target.value }; save(); };
  $('#wDays').onchange = e => { state.widget = { ...wgCfg(), days: Number(e.target.value) }; save(); };
  $('#wTheme').onchange = e => { state.widget = { ...wgCfg(), theme: e.target.value }; save(); };
  setTimeout(syncWgUI, 0);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) syncWgUI(); });
}

/* ===== ウィジェットへデータを渡す ===== */
const WG_GROUP = 'group.io.github.akkeymorimori.gakulog';
async function wgPush() {
  const WB = window.Capacitor?.Plugins?.WidgetBridgePlugin;
  if (!WB) return; // Web版では何もしない
  try {
    await WB.setItem({ key: 'gakulog', group: WG_GROUP, value: JSON.stringify(wgData()) });
    await WB.reloadAllTimelines();
  } catch (e) { console.warn('widget', e); }
}
setTimeout(wgPush, 0);
document.addEventListener('visibilitychange', () => { if (document.hidden) wgPush(); });

/* ===== 収入：バイト先ごとの円グラフ ===== */
function jobPie(jobs, total, opt = {}) {
  const num = v => +String(v ?? '').replace(/[^\d.]/g, '') || 0;
  const goal = num(opt.goal ?? state.incomeGoal);
  const limit = num(opt.limit ?? state.incomeLimit ?? $('#inLimit')?.value);
  if (!goal && !limit && jobs.size < 2) return '';
  const COLORS = ['#3b82f6', '#f59e0b', '#10b981', '#ef4444', '#8b5cf6', '#ec4899', '#14b8a6', '#84cc16'];
  const top = limit || goal;                       // 100%にする額
  const base = top ? Math.max(top, total) : total;
  if (!base) return '';
  const rows = [...jobs].sort((a, b) => b[1] - a[1]);
  const per = top || total;
  let deg = 0;
  const seg = [];
  const leg = rows.map(([j, v], i) => {
    const c = COLORS[i % COLORS.length], d = v / base * 360;
    seg.push(`${c} ${deg}deg ${deg + d}deg`);
    deg += d;
    return `<li><i style="background:${c}"></i>${esc(j)}<span>${yen(v)} <small>${Math.round(v / per * 100)}%</small></span></li>`;
  });
  if (deg < 359.9) {
    seg.push(`var(--line, #d1d5db) ${deg}deg 360deg`);
    leg.push(`<li class="rest"><i></i>${limit ? '上限まで' : 'まだ'}<span>${yen(top - total)}</span></li>`);
  }
  // 目標の位置に線を引く（上限があって、目標が上限より下のときだけ）
  let mark = '';
  if (limit && goal && goal < limit) {
    const a = goal / base * 360;
    mark = `conic-gradient(from ${a - 1}deg, #111 0 2deg, transparent 0),`;
    leg.push(`<li class="goal"><i></i>目標<span>${yen(goal)}</span></li>`);
  }
  const pct = top ? Math.floor(total / top * 100) : 100;
  const center = top
    ? `<small>${limit ? '上限の' : '目標の'}</small><b>${pct}%</b>`
    : `<small>合計</small><b>${yen(total)}</b>`;
  let msg = '';
  if (goal) msg += total < goal
    ? `<p class="gpMsg">目標まであと <b>${yen(goal - total)}</b></p>`
    : `<p class="gpMsg done">目標達成！ ${yen(total - goal)} こえてる</p>`;
  if (limit) msg += total <= limit
    ? `<p class="gpMsg">上限まであと <b>${yen(limit - total)}</b></p>`
    : `<p class="gpMsg over">上限を ${yen(total - limit)} こえてる</p>`;
  return `<div class="gPie"><div class="gpChart" style="background:${mark}conic-gradient(${seg.join(',')})">` +
    `<div class="gpIn">${center}</div></div><ul class="gpLeg">${leg.join('')}</ul></div>` + msg;
}

/* ===== 収入：年の切り替えを年間の合計のすぐ上へ ===== */
{
  const yr = $('#inYear')?.parentElement;
  const sum = $('#inSummary');
  if (yr && sum && yr !== sum.parentElement) sum.before(yr);
}

/* ===== 遅刻 ===== */
{
  // 授業詳細：欠席の「追加」の横に「遅刻」ボタン、欠席一覧の下に遅刻一覧
  const btn = document.createElement('button');
  btn.type = 'button'; btn.id = 'lateAdd'; btn.textContent = '遅刻';
  $('#absAdd').after(btn);
  const sum = document.createElement('p');
  sum.id = 'lateSummary'; sum.className = 'hint';
  const ul = document.createElement('ul');
  ul.id = 'lateList';
  $('#absList').after(sum, ul);

  btn.onclick = () => {
    const d = $('#absDate').value;
    if (!d) return alert('遅刻した日を選んでね');
    const c = cur();
    c.lates ??= [];
    if (c.lates.includes(d)) return alert('その日の遅刻はもう記録してあるよ');
    if (c.absences.includes(d)) return alert('その日は欠席で記録してあるよ');
    c.lates.push(d);
    save(); renderDetail(); renderGrid();
  };
  ul.addEventListener('click', e => {
    const d = e.target.dataset.ldel;
    if (!d) return;
    cur().lates = cur().lates.filter(x => x !== d);
    save(); renderDetail(); renderGrid();
  });

  // 授業詳細を描くたびに遅刻の欄も描く
  const baseDetail = renderDetail;
  renderDetail = function () {
    baseDetail();
    const c = cur();
    if (!c) return;
    const a = absInfo(c), r = state.lateRule;
    $('#lateSummary').textContent = `遅刻 ${a.late}回` +
      (r ? `（${r}回で欠席1回。今は欠席${Math.floor(a.late / r)}回ぶん）` : '（欠席には数えない設定）');
    $('#lateList').innerHTML = (c.lates || []).slice().sort().map(d =>
      `<li><span>${md(parseYmd(d))} 遅刻</span><button class="x" data-ldel="${d}" aria-label="削除">×</button></li>`).join('');
    if (a.late) $('#cMoreSum').textContent += `・遅刻${a.late}回`;
  };

  // 設定：「欠席の上限をまとめて設定」の下に換算ルール
  const box = $('.absBulk');
  if (box) {
    const row = document.createElement('div');
    row.className = 'formLine lateRule';
    row.innerHTML = '<span>遅刻の数え方</span><select id="lateRule">' +
      '<option value="0">欠席に数えない</option>' +
      '<option value="2">2回で欠席1回</option>' +
      '<option value="3">3回で欠席1回</option>' +
      '<option value="4">4回で欠席1回</option></select>';
    (box.querySelector('.formGrp') || box).append(row); // まとまりの中（上書きするの下）
    $('#lateRule').onchange = e => {
      state.lateRule = +e.target.value;
      save(); renderAll();
    };
    // state を読み込んだあとに今の設定を入れる
    setTimeout(() => { $('#lateRule').value = String(state.lateRule); }, 0);
  }
}

/* ===== 共有グループ：自分で作った名目も送る ===== */
const grKinds = new Map(); // 相手の名目 id → { name, color }
const okKindId = v => typeof v === 'string' && /^k-[\w-]{1,40}$/.test(v);
const okKindColor = v => typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v);
const grKindStyle = document.createElement('style');
document.head.append(grKindStyle);

function kindMeta(id) {
  const k = state.evKinds.find(x => x.id === id);
  if (k) return { name: k.name, color: k.color };
  return grKinds.get(id) || null;
}

// 共有された予定の中にある、相手の名目を使えるようにする
function grKindsSync() {
  grKinds.clear();
  for (const e of window.grShared || []) {
    if (!okKindId(e.kind) || !e.kName) continue;
    if (state.evKinds.some(k => k.id === e.kind)) continue;
    grKinds.set(e.kind, { name: e.kName, color: okKindColor(e.kColor) ? e.kColor : '#8b5cf6' });
  }
  for (const [id, m] of grKinds) EV_LABEL[id] = m.name;
  // 自分の名目と同じ見せ方（文字は白か黒の読める方、今日の流れは時刻の前に色の●）
  grKindStyle.textContent = [...grKinds].map(([id, m]) =>
    `.ev.${id}{background:${m.color};color:${inkOn(m.color)}}` +
    `.flow li.f-${id} .ft::before{content:'●';font-size:9px;margin-right:3px;vertical-align:1px;color:${m.color}}`).join('');
  // 予定を変えるときに選べるように
  const sel = $('#evKind');
  if (!sel) return;
  const v = sel.value;
  sel.querySelectorAll('option[data-gr]').forEach(o => o.remove());
  const before = sel.querySelector('option[value="__newkind"]');
  for (const [id, m] of grKinds) {
    const o = new Option(`${m.name}（共有）`, id);
    o.dataset.gr = '1';
    sel.add(o, before);
  }
  if ([...sel.options].some(o => o.value === v)) sel.value = v;
}

// 送るとき：名目の名前と色もつける
{
  const base = grData;
  grData = function (v) {
    const o = base(v);
    const m = okKindId(o.kind) ? kindMeta(o.kind) : null;
    if (m) { o.kName = m.name; o.kColor = m.color; }
    return o;
  };
}

// 受け取るとき：自分の名目と同じなら自分の名目で、ちがえば相手の名目で出す
{
  const base = toGrEv;
  toGrEv = function (gid, d) {
    const e = base(gid, d), x = d.data();
    if (!okKindId(x.kind)) return e;
    const name = String(x.kName || '').trim().slice(0, 10);
    const mine = state.evKinds.find(k => k.id === x.kind) ||
      (name && state.evKinds.find(k => k.name === name));
    if (mine) e.kind = mine.id;
    else if (name) {
      e.kind = x.kind;
      e.kName = name;
      e.kColor = okKindColor(x.kColor) ? x.kColor : '#8b5cf6';
    }
    return e;
  };
}

// 共有の予定が届いたとき・名目を作り直したときに入れ直す
{
  const baseCache = grSaveCache;
  grSaveCache = function () { baseCache(); grKindsSync(); };
  const baseKinds = applyKinds;
  applyKinds = function () { baseKinds(); grKindsSync(); };
}
setTimeout(() => { grKindsSync(); renderAll(); }, 0);

/* ===== 時間割の共有：QRコード ===== */
{
  // 送る側：「送る」の下に「QRコードを出す」
  const qBtn = document.createElement('button');
  qBtn.type = 'button'; qBtn.id = 'shareQrBtn'; qBtn.textContent = 'QRコードを出す';
  const qBox = document.createElement('div');
  qBox.id = 'shareQr'; qBox.hidden = true;
  $('#shareSend').after(qBtn, qBox);

  const closeQr = () => { qBox.hidden = true; qBtn.textContent = 'QRコードを出す'; };
  qBtn.onclick = () => {
    if (!qBox.hidden) return closeQr();
    if (!shareCode) return alert('共有コードを作ってる途中だよ。少し待ってもう一回押してね');
    if (typeof qrcode !== 'function') return alert('QRコードの部品が読み込めてないみたい');
    // 短いコードはリンクにする（スマホのカメラで読むと、そのままブラウザで開ける。がくログの「QRコードを読む」でも読める）
    const text = shareShort ? shareLink(shareShort.code) : `${SHARE_TAG}.${shareCode}`;
    try {
      const qr = qrcode(0, shareShort ? 'M' : 'L');
      qr.addData(text);
      qr.make();
      qBox.innerHTML = qr.createSvgTag(4, 4) +
        `<p class="hint">${shareShort ? 'スマホのカメラで撮ると、アプリがなくても見られるよ。がくログの「QRコードを読む」でも読めるよ'
          : '相手のがくログで「QRコードを読む」を押して、これを撮ってもらってね'}</p>`;
    } catch {
      return alert('授業が多すぎてQRコードに入りきらなかった。「送る」のほうを使ってね');
    }
    qBox.hidden = false;
    qBtn.textContent = 'QRコードを閉じる';
  };
  // 持ち物・休みを入れるかを変えたら、古いQRは閉じる
  for (const id of ['#shareItems', '#shareOff', '#shareRoom']) $(id)?.addEventListener('change', closeQr);
  $('#shareSec').addEventListener('toggle', e => { if (!e.target.open) closeQr(); });

  // 読む側：「読み込む」の横に「QRコードを読む」
  const rBtn = document.createElement('label');
  rBtn.className = 'fileBtn';
  rBtn.dataset.ico = 'camera'; rBtn.innerHTML = 'QRコードを読む<input type="file" accept="image/*" class="vh" id="shareQrIn">';
  $('#shareRead').after(rBtn);

  $('#shareQrIn').onchange = async e => {
    const f = e.target.files[0];
    e.target.value = '';
    if (!f) return;
    if (typeof jsQR !== 'function') return alert('QRコードの部品が読み込めてないみたい');
    const url = URL.createObjectURL(f);
    try {
      const img = await new Promise((ok, ng) => {
        const i = new Image();
        i.onload = () => ok(i); i.onerror = ng; i.src = url;
      });
      // 大きすぎる写真は縮める（細かいQRがつぶれない程度に）
      const sc = Math.min(1, 1600 / Math.max(img.naturalWidth, img.naturalHeight));
      const cv = document.createElement('canvas');
      cv.width = Math.round(img.naturalWidth * sc);
      cv.height = Math.round(img.naturalHeight * sc);
      const cx = cv.getContext('2d', { willReadFrequently: true });
      cx.drawImage(img, 0, 0, cv.width, cv.height);
      const r = jsQR(cx.getImageData(0, 0, cv.width, cv.height).data, cv.width, cv.height);
      if (!r || !isShareText(r.data))
        return alert('共有のQRコードが見つからなかった。QRを大きめに、ピントを合わせて撮り直してね');
      $('#shareIn').value = r.data;
      $('#shareRead').click();
    } catch {
      alert('画像を開けなかった。別の画像で試してみて');
    } finally {
      URL.revokeObjectURL(url);
    }
  };
}

/* ===== 空きコママッチ ===== */
// 上に「空き／授業」の切り替えと、人のチップ（全員・自分・友達…。押した人だけで比べる）。
// 表は左に時限と始まる時刻。「空き」はマスに「授業がある人数／対象の人数」（だれも授業がなければ「空き」）、授業がある人が多いほど濃く。
// 「授業」はマスに授業がある人の名前。右上の「＋」で、グループ（自分だけのまとまり・共有グループ）と保存してある友達を選ぶ。
// 共有グループは、メンバーが「自分の時間割を出す」をオンにすると、授業があるコマだけ（授業名・教室は出さない）を
// groups/{gid}/grids/{uid} に置く。新しく入った人も、出せばみんなの空きコママッチに入る
if (!Array.isArray(state.fmGroups)) state.fmGroups = [];
state.fmGroups = state.fmGroups.filter(g => g && typeof g.id === 'string' && typeof g.name === 'string' && Array.isArray(g.members))
  .map(g => ({ id: g.id, name: g.name.slice(0, 20), members: g.members.filter(m => typeof m === 'string').slice(0, 50) }));
if (!state.grGridOn || typeof state.grGridOn !== 'object' || Array.isArray(state.grGridOn)) state.grGridOn = {};
const fmBusyOf = cs => new Set(cs.filter(c => c.day >= 0).flatMap(c => Array.from({ length: endPeriod(c) - c.period + 1 }, (_, i) => c.day + '-' + (c.period + i))));
{
  const fmDlg = document.createElement('dialog');
  fmDlg.id = 'freeDlg';
  fmDlg.innerHTML = '<div class="dlg">' +
    '<div class="dlgHead"><h2 id="fmTitle"></h2>' +
    '<button type="button" id="fmPlus" class="fmPlus" aria-label="グループ・人を選ぶ" aria-expanded="false">' +
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM3 21c0-3.9 3.1-7 7-7s7 3.1 7 7M19 8v6M16 11h6"/></svg></button>' +
    '<button type="button" class="x big" id="fmClose" aria-label="閉じる">×</button></div>' +
    '<div class="fmAddList" id="fmAddList" hidden></div>' +
    '<label class="inline fmMine" id="fmMine" hidden><input type="checkbox" id="fmMineOn"> このグループに自分の時間割を出す（授業があるコマだけ）</label>' +
    '<div class="fmSeg" role="group" aria-label="表示"><button type="button" data-fmview="free" aria-pressed="true">空き</button>' +
    '<button type="button" data-fmview="busy" aria-pressed="false">授業</button></div>' +
    '<div class="fmPeople" id="fmPeople" role="group" aria-label="比べる人"></div>' +
    '<p class="hint" id="fmNote"></p>' +
    '<button type="button" id="fmImport" hidden>この時間割を自分のがくログに取り込む</button>' +
    '<div class="fmWrap"><table class="fmTbl" id="fmTbl"></table></div></div>';
  document.body.append(fmDlg);
  $('#shareRead').insertAdjacentHTML('afterend',
    '<button type="button" id="fmAdd">空きコマを比べる</button>');

  // src：今見ているグループ（null＝その場で集めた人、{ type: 'local' | 'shared', id }）
  let fmList = [], view = 'free', pick = new Set(), src = null, waiting = [], fmLink = ''; // fmLink：共有リンクから来た友だちのコード // pick が空なら全員。waiting＝共有グループでまだ出してない人
  const people = () => [{ key: 'me', name: '自分', busy: fmBusyOf(courses()) }, ...fmList];
  const frEntry = g => ({ key: 'fr-' + g.id, name: g.name, busy: fmBusyOf(g.courses) });

  const renderFree = () => {
    const all = people();
    for (const k of pick) if (!all.some(p => p.key === k)) pick.delete(k);
    if (pick.size >= all.length) pick.clear();
    const sel = pick.size ? all.filter(p => pick.has(p.key)) : all, m = sel.length;
    const sat = state.showSat || all.some(p => [...p.busy].some(k => k.startsWith('5-')));
    const days = sat ? 6 : 5;
    const maxP = Math.max(state.periods, ...all.flatMap(p => [...p.busy].map(k => +k.split('-')[1])));
    const g = src?.type === 'local' ? (state.fmGroups ||= []).find(x => x.id === src.id) : src?.type === 'shared' ? grGroups.find(x => x.id === src.id) : null;
    $('#fmTitle').innerHTML = g ? `${esc(g.name || 'グループ')}<small>${src.type === 'shared' ? '共有グループの空きコマ' : '空きコママッチ'}</small>` : '空きコママッチ<small>時間割の共有</small>';
    $('#fmMine').hidden = src?.type !== 'shared';
    $('#fmImport').hidden = !fmLink;
    if (src?.type === 'shared') $('#fmMineOn').checked = !!(state.grGridOn ||= {})[src.id];
    fmDlg.querySelectorAll('[data-fmview]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.fmview === view)));
    $('#fmPeople').innerHTML = `<button type="button" class="fmChip" data-fmp="" aria-pressed="${!pick.size}">${pick.size ? '' : '✓ '}全員</button>` +
      all.map(p => `<button type="button" class="fmChip" data-fmp="${esc(p.key)}" aria-pressed="${pick.has(p.key)}">${pick.has(p.key) ? '✓ ' : ''}${esc(p.name)}</button>`).join('');
    $('#fmNote').textContent = (all.length < 2 ? '右上のボタンでグループや友達を選ぶか、共有の画面で友達の共有コードを読んで「空きコマを比べる」を押すと、人が増えるよ'
      : view === 'free' ? '数字は授業がある人数／比べる人数。マスを押すと名前が出るよ' : 'マスには授業がある人の名前が出るよ') +
      (waiting.length ? `（まだ時間割を出してない人：${waiting.join('、')}）` : '');
    let h = '<tr><th></th>' + DAYS.slice(0, days).map(d => `<th>${d}</th>`).join('') + '</tr>';
    for (let p = 1; p <= maxP; p++) {
      const t = state.times[p - 1]?.start;
      h += `<tr><th class="fmP">${p}${t ? `<small>${esc(t)}</small>` : ''}</th>`;
      for (let d = 0; d < days; d++) {
        const busy = sel.filter(x => x.busy.has(d + '-' + p)), n = busy.length;
        const tip = `${DAYS[d]}${p}限：` + (n ? `授業 ${busy.map(x => x.name).join('、')}` : '') +
          (n < m ? `${n ? '／' : ''}空き ${sel.filter(x => !busy.includes(x)).map(x => x.name).join('、')}` : '');
        const body = view === 'free' ? (n ? `${n}/${m}` : '空き')
          : busy.slice(0, 3).map(x => `<span>${esc(x.name)}</span>`).join('') + (n > 3 ? `<span>+${n - 3}</span>` : '');
        h += `<td class="${n ? 'busy' : 'free'}${view === 'busy' ? ' names' : ''}" style="--fm:${n ? Math.round(12 + 26 * n / m) : 0}%" data-fm="${esc(tip)}">${body}</td>`;
      }
      h += '</tr>';
    }
    $('#fmTbl').innerHTML = h;
  };
  // 右上：グループ（自分だけ・共有グループ）と、保存してある友達の時間割を選ぶ
  const renderAdd = () => {
    const saved = state.friendGrids || [], shared = featOn('group') ? grGroups : [];
    $('#fmAddList').innerHTML =
      '<p class="fmAddHead">グループ</p><div class="fmAddRow">' +
      (state.fmGroups ||= []).map(g => `<span class="fmGChip"><button type="button" class="fmChip" data-fmg="${esc(g.id)}" aria-pressed="${src?.id === g.id}">${esc(g.name)}</button>` +
        `<button type="button" class="fmGDel" data-fmgdel="${esc(g.id)}" aria-label="グループ「${esc(g.name)}」を消す">×</button></span>`).join('') +
      shared.map(g => `<button type="button" class="fmChip" data-fmsg="${esc(g.id)}" aria-pressed="${src?.id === g.id}">${esc(g.name || 'グループ')}<small>共有</small></button>`).join('') +
      '<button type="button" class="fmChip fmNew" data-fmgnew>＋ 今の人でグループを作る</button></div>' +
      '<p class="fmAddHead">友達の時間割</p><div class="fmAddRow">' +
      saved.map(f => {
        const on = fmList.some(x => x.key === 'fr-' + f.id);
        return `<button type="button" class="fmChip" data-fmfr="${esc(f.id)}" aria-pressed="${on}">${on ? '✓ ' : '＋ '}${esc(f.name)}</button>`;
      }).join('') +
      fmList.filter(x => x.key.startsWith('c')).map(x => `<button type="button" class="fmChip" data-fmdel="${esc(x.key)}">− ${esc(x.name)}</button>`).join('') +
      '</div><p class="hint fmAddHint" data-keep>' + (saved.length ? '友達は押すと足す・外すができるよ。' : '') +
      'ほかの人は、共有の画面で共有コードを読んで「空きコマを比べる」を押してね。共有グループは、メンバーが時間割を出すとここで見られるよ</p>';
  };
  const openFm = withFriends => {
    if (withFriends === true) for (const g of state.friendGrids || [])
      if (!fmList.some(x => x.key === 'fr-' + g.id)) fmList.push(frEntry(g));
    renderFree(); if (!fmDlg.open) fmDlg.showModal();
  };
  window.openFreeMatch = openFm;
  // 共有リンク（gakulog://share?c=… ・Web 版の ?c=…）から：その友だちと自分をすぐ比べる。取り込みたければ下のボタンから
  window.fmAddFriend = (d, code, name = '友だち') => {
    fmList = fmList.filter(x => x.key !== 'clink');
    fmList.push({ key: 'clink', name, busy: fmBusyOf(d.courses) });
    src = null; pick.clear(); fmLink = code;
    renderAdd(); openFm();
  };

  // 共有グループのみんなの時間割を読む
  async function loadShared(gid) {
    const g = grGroups.find(x => x.id === gid);
    if (!g) return;
    try {
      const { db, uid, F } = await fbInit();
      const snap = await F.getDocs(F.collection(db, 'groups', gid, 'grids'));
      const has = new Set();
      fmList = snap.docs.filter(d => okFbId(d.id) && d.id !== uid).map(d => {
        has.add(d.id);
        const busy = new Set((Array.isArray(d.data().busy) ? d.data().busy : []).filter(k => /^[0-5]-\d{1,2}$/.test(k)));
        return { key: 's-' + d.id, name: String(g.names?.[d.id] || 'メンバー').slice(0, 20), busy };
      });
      has.add(uid);
      waiting = (g.members || []).filter(m => !has.has(m)).map(m => String(g.names?.[m] || 'メンバー').slice(0, 20));
      src = { type: 'shared', id: gid }; pick.clear();
      renderAdd(); renderFree();
    } catch (err) { alert('グループの時間割を読めなかった：' + fbErr(err)); }
  }

  $('#fmAdd').onclick = async () => {
    if (!$('#shareIn').value.trim()) return alert('先に友だちの共有コードを貼るか、QRコードを読んでね');
    let d;
    try { d = await shareFrom($('#shareIn').value); }
    catch (e) { return alert(shareErr(e)); }
    const name = (prompt('誰の時間割？', `友だち${fmList.length + 1}`) || '').trim().slice(0, 10);
    if (!name) return;
    fmList.push({ key: 'c' + uid(), name, busy: fmBusyOf(d.courses) });
    $('#shareIn').value = '';
    openFm();
  };

  fmDlg.addEventListener('click', e => {
    const v = e.target.closest('[data-fmview]');
    if (v) { view = v.dataset.fmview; return renderFree(); }
    const c = e.target.closest('[data-fmp]');
    if (c) {
      const k = c.dataset.fmp;
      if (!k) pick.clear(); else if (pick.has(k)) pick.delete(k); else pick.add(k);
      return renderFree();
    }
    if (e.target.closest('#fmPlus')) {
      const box = $('#fmAddList'), open = box.hidden;
      box.hidden = !open; $('#fmPlus').setAttribute('aria-expanded', String(open));
      if (open) renderAdd();
      return;
    }
    // 自分だけのグループ：開く・消す・作る
    const lg = e.target.closest('[data-fmg]');
    if (lg) {
      const g = (state.fmGroups ||= []).find(x => x.id === lg.dataset.fmg);
      if (!g) return;
      fmList = g.members.map(id => (state.friendGrids || []).find(f => f.id === id)).filter(Boolean).map(frEntry);
      src = { type: 'local', id: g.id }; waiting = []; pick.clear();
      renderAdd(); return renderFree();
    }
    const gd = e.target.closest('[data-fmgdel]');
    if (gd) {
      const g = (state.fmGroups ||= []).find(x => x.id === gd.dataset.fmgdel);
      if (!g || !confirm(`グループ「${g.name}」を消す？（友達の時間割は消えないよ）`)) return;
      withUndo(`グループ「${g.name}」を消したよ`, () => { state.fmGroups = (state.fmGroups ||= []).filter(x => x.id !== g.id); });
      if (src?.id === g.id) src = null;
      renderAdd(); return renderFree();
    }
    if (e.target.closest('[data-fmgnew]')) {
      const members = fmList.filter(x => x.key.startsWith('fr-')).map(x => x.key.slice(3));
      if (!members.length) return alert('先に下の「友達の時間割」から、グループに入れる人を選んでね（共有コードで足した人は、友達の時間割として保存してから）');
      const name = (prompt('グループの名前（例：軽音 バンドA）') || '').trim().slice(0, 20);
      if (!name) return;
      const g = { id: uid(), name, members };
      (state.fmGroups ||= []).push(g); save();
      src = { type: 'local', id: g.id };
      toast(`グループ「${name}」を作ったよ`);
      renderAdd(); return renderFree();
    }
    const sg = e.target.closest('[data-fmsg]');
    if (sg) return loadShared(sg.dataset.fmsg);
    const fr = e.target.closest('[data-fmfr]');
    if (fr) {
      const key = 'fr-' + fr.dataset.fmfr, i = fmList.findIndex(x => x.key === key);
      const g = (state.friendGrids || []).find(f => f.id === fr.dataset.fmfr);
      if (i >= 0) fmList.splice(i, 1); else if (g) fmList.push(frEntry(g));
      if (src?.type === 'shared') { src = null; waiting = []; }
      renderAdd(); return renderFree();
    }
    const del = e.target.closest('[data-fmdel]');
    if (del) { fmList = fmList.filter(x => x.key !== del.dataset.fmdel); renderAdd(); return renderFree(); }
    const td = e.target.closest('td[data-fm]');
    if (td) alert(td.dataset.fm);
  });
  // 共有グループに自分の時間割を出す・やめる
  $('#fmMineOn').addEventListener('change', async e => {
    if (src?.type !== 'shared') return;
    const gid = src.id, on = e.target.checked;
    if (on) (state.grGridOn ||= {})[gid] = true; else delete (state.grGridOn ||= {})[gid];
    save();
    try {
      if (on) await grGridPush(true); else await grGridDrop(gid);
      toast(on ? 'このグループに時間割を出したよ（授業があるコマだけ）' : 'このグループに出した時間割を消したよ');
    } catch (err) { alert('できなかった：' + fbErr(err)); }
  });
  $('#fmClose').onclick = () => fmDlg.close();
  $('#fmImport').onclick = () => {
    const code = fmLink;
    fmDlg.close();
    openTermDlg('shareSec');
    $('#shareIn').value = 'GK-' + code;
    $('#shareRead').click();
  };
  fmDlg.addEventListener('close', () => {
    fmList = []; pick.clear(); view = 'free'; src = null; waiting = []; fmLink = '';
    $('#fmAddList').hidden = true; $('#fmPlus').setAttribute('aria-expanded', 'false');
  });
}

// 共有グループに出す自分の時間割（授業があるコマだけ）。中身が変わったときだけ書く
const GR_GRID_KEY = 'gakulog-grgrid-v1';
async function grGridPush(force) {
  const on = Object.keys(state.grGridOn || {}).filter(g => (state.grGridOn ||= {})[g] && grGroups.some(x => x.id === g));
  if (!on.length || !featOn('group')) return;
  const busy = [...fmBusyOf(courses())].sort(), h = strHash(JSON.stringify(busy) + term().name);
  let memo = {};
  try { memo = JSON.parse(localStorage.getItem(GR_GRID_KEY)) || {}; } catch {}
  const { db, uid, F } = await fbInit();
  for (const gid of on) {
    if (!force && memo[gid] === h) continue;
    await F.setDoc(F.doc(db, 'groups', gid, 'grids', uid), { busy, term: term().name.slice(0, 40), at: F.serverTimestamp() });
    memo[gid] = h;
  }
  try { localStorage.setItem(GR_GRID_KEY, JSON.stringify(memo)); } catch {}
}
async function grGridDrop(gid) {
  let memo = {};
  try { memo = JSON.parse(localStorage.getItem(GR_GRID_KEY)) || {}; } catch {}
  delete memo[gid];
  try { localStorage.setItem(GR_GRID_KEY, JSON.stringify(memo)); } catch {}
  const { db, uid, F } = await fbInit();
  await F.deleteDoc(F.doc(db, 'groups', gid, 'grids', uid));
}
window.grGridDrop = grGridDrop;
// 時間割を変えたら、出しているグループにも（少し待ってまとめて）
{
  let t = 0;
  const sv = window.save;
  window.save = function () {
    const r = sv.apply(this, arguments);
    if (Object.values(state.grGridOn || {}).some(Boolean)) { clearTimeout(t); t = setTimeout(() => grGridPush().catch(err => console.warn('時間割を出す', err)), 3000); }
    return r;
  };
}

/* ===== QRを読まれた側にも届ける（返事） ===== */
// 共有コード（GK-）を読んだ人が「相手にも送る」を押すと、自分の共有コードと名前を shares/{相手のコード}/replies に置く。
// コードを作った人（QRを出している人）だけがそれを読める（ルール）。共有の画面を開いている間は見張っていて、届いたら出す
{
  const SEEN = 'gakulog-share-back-v1';
  const seen = () => { try { return new Set(JSON.parse(localStorage.getItem(SEEN)) || []); } catch { return new Set(); } };
  const markSeen = id => { const s = [...seen(), id].slice(-200); try { localStorage.setItem(SEEN, JSON.stringify(s)); } catch {} };
  let fromCode = '', unsub = null, listenCode = '';

  // 読む側：「相手にも送る」
  $('#sharePreview').insertAdjacentHTML('beforeend',
    '<div class="shareBack" id="shareBack" hidden><b>相手にも自分の時間割を送る</b>' +
    '<p class="hint" data-keep>コードをくれた人の画面に、あなたの時間割（「時間割を共有」と同じ中身）が届くよ</p>' +
    '<div class="row"><input id="shareBackName" maxlength="20" placeholder="自分の名前（相手に見える）" aria-label="自分の名前" autocomplete="off">' +
    '<button type="button" id="shareBackBtn" class="primary">送る</button></div></div>');
  $('#shareRead').addEventListener('click', () => {
    const raw = $('#shareIn').value.replace(/\s+/g, '');
    fromCode = (raw.match(SHORT_RE) || raw.match(/^()([A-HJ-NP-Z2-9]{8})$/i)?.slice(1) || [])[1]?.toUpperCase() || '';
  }, true);
  const rsp = window.renderSharePreview;
  window.renderSharePreview = function () {
    const r = rsp.apply(this, arguments);
    const show = !!shareData && !!fromCode && fromCode !== shareShort?.code;
    $('#shareBack').hidden = !show;
    if (show) {
      if (!$('#shareBackName').value) $('#shareBackName').value = grMe() || '';
      $('#shareBackBtn').disabled = false; $('#shareBackBtn').textContent = '送る';
    }
    return r;
  };
  $('#shareBackBtn').onclick = async () => {
    const b = $('#shareBackBtn'), name = $('#shareBackName').value.trim().slice(0, 20), to = fromCode;
    if (!name) return alert('名前を入れてね（相手の画面に出るよ）');
    if (!to) return;
    b.disabled = true; b.textContent = '送ってるよ…';
    try {
      if (!shareShort) await renderShareCode();
      if (!shareShort) throw new Error('nocode');
      const { db, uid: me, F } = await fbInit();
      await F.setDoc(F.doc(db, 'shares', to, 'replies', uid()), {
        share: shareShort.code, name, by: me, exp: F.Timestamp.fromMillis(Date.now() + SHARE_DAYS * 864e5)
      });
      b.textContent = '送ったよ';
      toast(`相手に「${name}」の時間割を送ったよ`);
    } catch (err) {
      b.disabled = false; b.textContent = '送る';
      alert(err.message === 'nocode' ? '自分の共有コードが作れなかった。授業が入ってるか、ネットにつながってるか確かめてね' : '送れなかった：' + fbErr(err));
    }
  };

  // 出した側：届いたものを出す
  const got = document.createElement('div');
  got.id = 'shareGot'; got.className = 'shareGot'; got.setAttribute('role', 'status');
  $('#shareSend').parentElement.append(got); // 送るの段のいちばん下（「QRコードを読み取る」はあとで QR の下に入る）
  const add = (id, d) => {
    if (!okFbId(id) || seen().has(id) || got.querySelector(`[data-sgid="${id}"]`)) return;
    if (typeof d.share !== 'string' || !/^[A-HJ-NP-Z2-9]{8}$/.test(d.share) || typeof d.name !== 'string') return;
    const name = d.name.slice(0, 20);
    got.insertAdjacentHTML('beforeend', `<div class="shareGotItem" data-sgid="${esc(id)}"><span>「${esc(name)}」の時間割が届いたよ</span>` +
      `<button type="button" class="primary" data-sgopen="${esc(d.share)}" data-sgname="${esc(name)}">見る</button>` +
      `<button type="button" class="x" data-sgx aria-label="閉じる">×</button></div>`);
    navigator.vibrate?.(30);
    toast(`「${name}」の時間割が届いたよ`);
  };
  got.addEventListener('click', e => {
    const item = e.target.closest('[data-sgid]');
    if (!item) return;
    const o = e.target.closest('[data-sgopen]');
    if (!o && !e.target.closest('[data-sgx]')) return;
    markSeen(item.dataset.sgid); item.remove();
    if (!o) return;
    $('#shareIn').value = 'GK-' + o.dataset.sgopen;
    if ($('#frName')) $('#frName').value = o.dataset.sgname;
    $('#shareRead').click();
    setTimeout(() => $('#sharePreview').scrollIntoView({ block: 'start', behavior: 'smooth' }), 300);
  });
  const stop = () => { unsub?.(); unsub = null; listenCode = ''; };
  const listen = async () => {
    const code = shareShort?.code;
    if (!code || code === listenCode || !$('#termDlg').open || !$('#shareSec').open) return;
    stop(); listenCode = code;
    try {
      const { db, F } = await fbInit();
      if (listenCode !== code) return;
      unsub = F.onSnapshot(F.collection(db, 'shares', code, 'replies'),
        snap => snap.docs.forEach(d => add(d.id, d.data())),
        err => console.warn('共有の返事', err));
    } catch (err) { console.warn('共有の返事', err); listenCode = ''; }
  };
  const rsc = window.renderShareCode;
  window.renderShareCode = async function () { const r = await rsc.apply(this, arguments); listen(); return r; };
  $('#termDlg').addEventListener('close', stop);
  $('#shareSec').addEventListener('toggle', e => { if (!e.target.open) stop(); });
}

/* ===== 他のアプリから共有された画像・PDFを受け取る（アプリ版だけ） ===== */
{
  const ST = window.Capacitor?.Plugins?.CapacitorShareTarget;
  // [種類, ボタンの文字, 説明, 入れる欄, PDFが読めるか, 複数枚いけるか]
  const ROUTES = [
    ['shift', 'シフト表', '自分の勤務をカレンダーに追加', '#shFile', true, true],
    ['grid', '時間割', '授業をまとめて登録', '#imgFile', false, true],
    ['pay', '給与明細', '支給日と金額を収入に記録', '#scanFile', false, true],
  ];
  const inDlg = document.createElement('dialog');
  inDlg.id = 'inShareDlg';
  inDlg.innerHTML =
    '<div class="dlg">' +
    '<div class="dlgHead"><h2>届いたファイル</h2>' +
    '<button type="button" class="x" id="inShareX" aria-label="閉じる">×</button></div>' +
    '<p class="hint" id="inShareInfo"></p>' +
    ROUTES.map(([k, l, d]) =>
      `<button type="button" class="phOpt" data-inshare="${k}"><b data-ico="${{ shift: 'job', grid: 'course', pay: 'wallet' }[k]}">${l}</b><small>${d}</small></button>`).join('') +
    '</div>';
  document.body.append(inDlg);

  let inFiles = [];
  const isPdf = f => f.type === 'application/pdf' || /\.pdf$/i.test(f.name);
  const toFile = async f => {
    const res = await fetch(window.Capacitor.convertFileSrc(f.uri));
    const b = await res.blob();
    return new File([b], f.name || 'shared', { type: f.mimeType || b.type });
  };
  const putFiles = (sel, files) => {
    const inp = $(sel);
    if (!inp) return alert('読み込み先が見つからなかった');
    const dt = new DataTransfer();
    files.forEach(f => dt.items.add(f));
    inp.files = dt.files;
    inp.dispatchEvent(new Event('change', { bubbles: true }));
  };

  if (ST) ST.addListener('shareReceived', async ev => {
    // バックアップ（JSON）が届いたら復元へ
    const js = (ev.files || []).find(f =>
      /json/.test(f.mimeType || '') || /\.json$/i.test(f.name || ''));
    if (js) {
      try { putFiles('#restoreFile', [await toFile(js)]); }
      catch { alert('ファイルを開けなかった。もう一回送ってみてね'); }
      return;
    }
    const fs = (ev.files || []).filter(f =>
      /^image\/|pdf$/.test(f.mimeType || '') || /\.pdf$/i.test(f.name || ''));
    if (!fs.length) return;
    try { inFiles = await Promise.all(fs.map(toFile)); }
    catch { return alert('ファイルを開けなかった。もう一回送ってみてね'); }
    const pdf = inFiles.some(isPdf);
    inDlg.querySelectorAll('[data-inshare]').forEach(b => {
      b.hidden = pdf && !ROUTES.find(r => r[0] === b.dataset.inshare)[4];
    });
    $('#inShareInfo').textContent = `${inFiles.length}件届いたよ。何として読む？` +
      (pdf ? '（PDFはシフト表だけ読めるよ）' : '');
    if (!inDlg.open) inDlg.showModal();
  });

  inDlg.onclick = e => {
    const b = e.target.closest('[data-inshare]');
    if (!b) return;
    const [kind, , , sel, , multi] = ROUTES.find(r => r[0] === b.dataset.inshare);
    const files = multi ? inFiles : inFiles.slice(0, 1);
    inDlg.close();
    inFiles = [];
    if (!hasKey()) return openPhoto('guide');
    goPhoto(kind);
    setTimeout(() => putFiles(sel, files), 50);
  };
  $('#inShareX').onclick = () => { inDlg.close(); inFiles = []; };
}

/* ===== ウィジェットのプレビュー ===== */
var WG_LOOK = {
  '':          { bg: ['#ffffff', '#f2f2f7'], fg: '#111827', ac: '#2563eb', icon: '📘' },
  'wg-mint':   { bg: ['#D9F7EC', '#A7E8D0'], fg: '#134E3A', ac: '#059669', icon: '🌿' },
  'wg-sakura': { bg: ['#FFE4EC', '#FBCFE8'], fg: '#831843', ac: '#DB2777', icon: '🌸' },
  'wg-sky':    { bg: ['#E0F2FE', '#BAE6FD'], fg: '#0C4A6E', ac: '#0284C7', icon: '☁️' },
  'wg-sunset': { bg: ['#FDBA74', '#C084FC'], fg: '#3B0764', ac: '#C2410C', icon: '🌇' },
  'wg-night':  { bg: ['#312E81', '#0F172A'], fg: '#F1F5F9', ac: '#FACC15', icon: '🌙' },
  'wg-gold':   { bg: ['#FEF3C7', '#FCD34D'], fg: '#78350F', ac: '#B45309', icon: '👑' },
  'wg-plain':  { bg: ['#FFFFFF', '#FFFFFF'], fg: '#111111', ac: '#111111', icon: '', on: '#FFFFFF' },
  'wg-peach':  { bg: ['#FFE5D9', '#FFC8B4'], fg: '#7C2D12', ac: '#C2410C', icon: '🍑' },
  'wg-mono':   { bg: ['#18181B', '#27272A'], fg: '#FAFAFA', ac: '#FFFFFF', icon: '', on: '#18181B' },
  'wg-graphite': { bg: ['#334155', '#1E293B'], fg: '#E2E8F0', ac: '#A3E635', icon: '', on: '#1E293B' },
  'wg-candy':  { bg: ['#FBCFE8', '#BAE6FD'], fg: '#581C87', ac: '#BE185D', icon: '🍬' }
};
{
  const dlg = document.createElement('dialog');
  dlg.id = 'wgPrevDlg';
  document.body.append(dlg);
  const toM = s => { const m = /^(\d\d?):(\d\d)$/.exec(s || ''); return m ? +m[1] * 60 + +m[2] : null; };

  // widget.swift の makeContent と同じ決め方
  function prevContent() {
    const d = wgData(), now = new Date(), nowM = now.getHours() * 60 + now.getMinutes();
    const [dT, dM] = d.days;
    let title = '次の授業', msg = '';
    let next = dT.classes.find(c => (toM(c.start) ?? 1e9) > nowM);
    if (!next) {
      if (d.after === 'next' && dM?.classes[0]) { next = dM.classes[0]; title = '明日'; }
      else msg = d.after === 'next' ? '明日は授業なし' : '今日はおしまい';
    }
    const today = dT.events.filter(e => { const x = toM(e.end || e.start); return x == null || x > nowM; })
      .map(e => (e.start ? e.start + ' ' : '') + (e.title || e.kind));
    return { title, next, msg, today };
  }

  function prevHTML(id, size) {
    const L = WG_LOOK[id] || WG_LOOK[''], c = prevContent(), max = size === 's' ? 2 : 3;
    const head = `<div class="wpH" style="color:${L.ac}">${esc(c.title)}</div>`;
    const nx = c.next
      ? `<div class="wpN"><span class="wpP" style="background:${L.ac};color:${L.on || '#fff'}">${c.next.period}限</span><b>${esc(c.next.name)}</b></div>` +
        `<small>${esc([c.next.start, c.next.room].filter(Boolean).join('・'))}</small>`
      : `<div>${esc(c.msg)}</div>`;
    const list = `<div class="wpH" style="color:${L.ac}">今日の予定</div>` +
      (c.today.length ? c.today.slice(0, max).map(t =>
        `<div class="wpL"><i style="background:${L.ac}"></i>${esc(t)}</div>`).join('') : '<small>なし</small>') +
      (c.today.length > max ? `<small>ほか${c.today.length - max}件</small>` : '');
    return `<div class="wp wp-${size}" style="background:linear-gradient(135deg,${L.bg[0]},${L.bg[1]});color:${L.fg}">` +
      (size === 's' ? head + nx + list : `<div class="wpCol">${head + nx}</div><div class="wpCol">${list}</div>`) +
      `<span class="wpI">${L.icon}</span></div>`;
  }

  document.addEventListener('click', e => {
    const b = e.target.closest('[data-wgprev]');
    if (!b) return;
    const s = WG_THEMES.find(t => t[0] === b.dataset.wgprev);
    if (!s) return;
    dlg.innerHTML =
      `<div class="dlgHead"><h2>${esc(s[1])}</h2><button type="button" class="x big" data-wpclose aria-label="閉じる">×</button></div>` +
      '<div class="wpWrap">' + prevHTML(s[0], 's') + prevHTML(s[0], 'm') + '</div>' +
      `<p class="hint" data-keep>今日の中身で表示してるよ。${s[3]}pで交換できる</p>`;
    dlg.showModal();
  });
  dlg.addEventListener('click', e => {
    if (e.target.closest('[data-wpclose]') || e.target === dlg) dlg.close();
  });
}

/* ===== 予定が書いてある画像から読み取る（手帳・プリント・LINEやメールのスクショなど） ===== */
{
  const memoPrompt = () => {
    const now = new Date();
    return `これは予定が書いてある画像です（手帳や手書きのメモ、ホワイトボード、プリント、LINEなどのトーク画面やメールのスクリーンショットなど）。書いてある予定を読み取って、JSON配列だけを出力してください。説明文やコードブロック記号は書かないでください。
今日は${now.getFullYear()}年${md(now)}です。
形式: [{"month":10,"day":17,"start":"18:00","end":"22:00","title":"バイト","kind":"job","place":"駅前店"}]
ルール:
- monthとdayは数字で。年は書かない。
- 「明日」「あさって」「来週の金曜」のような日付は、画像の中のメッセージやメールの日付を基準に、なければ今日を基準に、月と日に直す。「そのうち」「今度」など日が決まらないものは出力しない。
- トークやメールでは、決まった予定だけを出す。誘っているだけで決まっていないもの、「やっぱり中止」などで取り消されたものは出力しない。同じ予定が何回も出てきたら1つにまとめる。
- 1つの日に予定が2つ以上あれば、それぞれ別の要素にする。
- startとendは24時間表記のHH:MM。終わりが書いてなければ end は ""。時刻がない予定は start も end も ""。
- 「午後3時」は "15:00"、「18-22」は start "18:00"・end "22:00" のように直す。
- titleは20文字以内。手帳やメモは書いてある言葉をそのまま、トークやメールは要点だけにする（例：「駅前集合」「ゼミ飲み」）。読めない字は推測で埋めず、読めた部分だけにする。
- kindは、バイト・シフト・勤務なら "job"、試験・テスト・小テストなら "exam"、それ以外は "other"。
- placeは場所（店名・教室・駅・集合場所など）が書いてあれば20文字以内で、なければ ""。
- 線で消してある予定は出力しない。
- 予定が見つからなければ [] だけを出力する。`;
  };

  // 年は書いてないので、今日にいちばん近い年にする
  const memoYmd = (m, d) => {
    m = +m; d = +d;
    if (!(m >= 1 && m <= 12 && d >= 1 && d <= 31)) return '';
    const now = new Date(), y0 = now.getFullYear();
    let best = null;
    for (const y of [y0 - 1, y0, y0 + 1]) {
      const dt = new Date(y, m - 1, d);
      if (dt.getMonth() !== m - 1) continue;
      if (!best || Math.abs(dt - now) < Math.abs(best - now)) best = dt;
    }
    return best ? ymd(best) : '';
  };
  const memoTime = v => {
    const m = String(v || '').match(/^(\d{1,2}):(\d{2})$/);
    if (!m || +m[1] > 23 || +m[2] > 59) return '';
    return `${pad(+m[1])}:${m[2]}`;
  };
  const kindIds = () => ['job', 'exam', 'other', ...(state.evKinds || []).map(k => k.id)];
  const kindName = id => EV_LABEL[id] || (state.evKinds || []).find(k => k.id === id)?.name || id;
  const kindOpts = v => kindIds().map(id =>
    `<option value="${id}"${id === v ? ' selected' : ''}>${esc(kindName(id))}</option>`).join('');

  const mmDlg = document.createElement('dialog');
  mmDlg.id = 'memoDlg';
  mmDlg.innerHTML =
    '<div class="dlg">' +
    '<div class="dlgHead"><h2>画像から予定を追加</h2>' +
    '<button type="button" class="x big" id="mmX" aria-label="閉じる">×</button></div>' +
    '<label class="fileBtn">写真を選ぶ<input type="file" id="mmFile" accept="image/*" multiple class="vh"></label>' +
    '<p class="hint" id="mmPicked">手帳・プリント・LINEやメールのスクショなど。文字が読めるように写してね</p>' +
    '<button type="button" class="primary" id="mmRun" aria-disabled="true" data-why="先に写真を選んでね">読み取る</button>' +
    '<p id="mmStatus" class="hint" aria-live="polite"></p>' +
    '<div id="mmResult"></div>' +
    '</div>';
  document.body.append(mmDlg);

  // 「写真から追加」の選択肢に足す
  $('#phPick').insertAdjacentHTML('beforeend',
    '<button type="button" class="phOpt" data-ph="memo"><b data-ico="memo">予定が書いてある画像</b><small>手帳・プリント・LINEやメールのスクショなどから予定をカレンダーに追加</small></button>');

  let mmRows = [], mmOmitted = 0;
  window.openMemo = () => {
    $('#mmFile').value = '';
    setWhy($('#mmRun'), '先に写真を選んでね');
    $('#mmPicked').textContent = '手帳・プリント・LINEやメールのスクショなど。文字が読めるように写してね';
    $('#mmStatus').textContent = '';
    $('#mmResult').innerHTML = '';
    mmRows = [];
    mmOmitted = 0;
    if (!mmDlg.open) mmDlg.showModal();
    mmDlg.scrollTop = 0;
  };
  $('#mmX').onclick = () => mmDlg.close();

  $('#mmFile').onchange = e => {
    const n = e.target.files.length;
    setWhy($('#mmRun'), !n && '先に写真を選んでね');
    $('#mmPicked').textContent = n ? `${n}枚選んだよ` : '手帳・プリント・LINEやメールのスクショなど。文字が読めるように写してね';
  };

  $('#mmRun').onclick = async () => {
    const files = [...$('#mmFile').files], st = $('#mmStatus');
    if (!files.length) return;
    aiReviewReset(st);
    $('#mmRun').disabled = true;
    $('#mmResult').innerHTML = '';
    mmRows = [];
    mmOmitted = 0;
    try {
      for (let i = 0; i < files.length; i++) {
        st.textContent = `読み取り中…（${i + 1}/${files.length}枚目）`;
        st.dataset.aiPage = String(i + 1);
        const txt = await callVision(await fileToJpegBase64(files[i], 2000), memoPrompt(), st);
        const s = txt.indexOf('['), e = txt.lastIndexOf(']');
        if (s < 0 || e < s) throw new Error('結果がうまく読めなかった。明るい所で撮り直すか、別のモデルで試してみて');
        for (const r of JSON.parse(txt.slice(s, e + 1))) {
          const date = memoYmd(r?.month, r?.day);
          if (!date) { mmOmitted++; continue; }
          mmRows.push({
            on: true, date,
            start: memoTime(r.start), end: memoTime(r.end),
            title: String(r.title || '').trim().slice(0, 60),
            kind: kindIds().includes(r.kind) ? r.kind : 'other',
            place: String(r.place || '').trim().slice(0, 60), _review: aiReviewNotes(r), _page: i + 1
          });
        }
      }
      mmRows.sort((a, b) => (a.date + a.start).localeCompare(b.date + b.start));
      st.textContent = mmRows.length ? '読めた予定を確認してね。違うところはここで直せるよ' : '予定が見つからなかった';
      renderMemo();
    } catch (err) {
      st.textContent = err?.message || '読み取れなかった';
    } finally {
      $('#mmRun').disabled = false;
    }
  };

  function renderMemo() {
    const n = mmRows.filter(r => r.on).length;
    $('#mmResult').innerHTML = mmRows.length
      ? '<ul class="mmList">' + mmRows.map((r, i) =>
          `<li class="${r.on ? '' : 'off'}">` +
          `<div class="mmTop"><input type="checkbox" data-i="${i}" data-f="on"${r.on ? ' checked' : ''}>` +
          `<input type="date" data-i="${i}" data-f="date" value="${r.date}">` +
          `<select data-i="${i}" data-f="kind">${kindOpts(r.kind)}</select></div>` +
          `<div class="mmTime"><input type="time" data-i="${i}" data-f="start" value="${r.start}">〜` +
          `<input type="time" data-i="${i}" data-f="end" value="${r.end}"></div>` +
          `<div class="mmTitle"><input data-i="${i}" data-f="title" value="${esc(r.title)}" placeholder="予定の名前" maxlength="60"></div>` +
          // 場所：空なら、その名前の「いつもの場所」を入れる
          `<div class="mmTitle"><input data-i="${i}" data-f="place" value="${esc(r.place)}" maxlength="60" aria-label="場所" ` +
          `placeholder="${esc(evPlaceDefault(r.title) ? `${PIN} いつもの場所：${evPlaceDefault(r.title)}` : `${PIN} 場所（なくてもOK）`)}"></div>` +
          '</li>').join('') + '</ul>' +
        `<button type="button" class="primary" id="mmAdd"${n ? '' : ' aria-disabled="true" data-why="追加する予定にチェックを入れてね"'}>${n}件をカレンダーに追加</button>`
      : '';
    aiReviewShow($('#mmStatus'), mmRows.map((r, i) => {
      const li = $('#mmResult').querySelectorAll('.mmList > li')[i];
      const extra = {};
      if (!r.title) extra.title = '予定の名前が読み取れなかったよ';
      if (r.end && r.start && toMin(r.end) <= toMin(r.start)) extra.end = '終了が開始より前か同じだよ。日付をまたぐ予定か確認してね';
      const fields = {};
      for (const key of ['date', 'start', 'end', 'title', 'place', 'kind']) fields[key] = li.querySelector(`[data-f="${key}"]`);
      return { data: r, extra, fields };
    }), mmOmitted ? `日付が読めず、一覧に出せなかった予定が${mmOmitted}件あるよ。元画像も確認してね` : '');
  }

  $('#mmResult').addEventListener('change', e => {
    const el = e.target, r = mmRows[el.dataset.i];
    if (!r || !el.dataset.f) return;
    if (el.dataset.f === 'on') { r.on = el.checked; renderMemo(); return; }
    r[el.dataset.f] = el.value;
  });
  $('#mmResult').addEventListener('input', e => {
    const el = e.target, r = mmRows[el.dataset.i];
    if (r && (el.dataset.f === 'title' || el.dataset.f === 'place')) r[el.dataset.f] = el.value;
  });

  $('#mmResult').addEventListener('click', e => {
    if (e.target.id !== 'mmAdd') return;
    const picks = mmRows.filter(r => r.on && isYmd(r.date));
    if (!picks.length) return;
    const dup = r => state.events.some(x => x.date === r.date && x.start === r.start && x.title === r.title);
    const add = picks.filter(r => !dup(r));
    const skipped = picks.length - add.length;
    mmDlg.close();
    if (!add.length) return toast(`${skipped}件とも、もう入ってたよ`);
    withUndo(`${add.length}件の予定を追加したよ` + (skipped ? `（${skipped}件は入ってたので飛ばした）` : ''), () => {
      for (const r of add) {
        const place = r.place.trim() || evPlaceDefault(r.title);
        state.events.push({
          id: uid(), date: r.date, kind: r.kind, title: r.title.trim(), start: r.start, end: r.end,
          ...(place && { memo: memoWithPlace('', place) })
        });
      }
    });
  });
}

/* ===== 目覚ましアラーム（アプリ版：iOS 26以降は AlarmKit、Android は AlarmManager で鳴る） ===== */
{
  const AL = window.Capacitor?.Plugins?.GakuAlarm;
  const alAndroid = window.Capacitor?.getPlatform?.() === 'android';
  const okT = v => /^([01]\d|2[0-3]):[0-5]\d$/.test(v || '');
  const atOf = (k, t) => { const d = parseYmd(k); d.setHours(0, toMin(t), 0, 0); return d; };
  let alReady = false, alTimer = 0, alSent = ''; // alSent：最後にアプリへ渡した中身（同じなら渡し直さない。起動ごとに1回は渡す）
  // アラーム音（'' はスマホの標準の音。ほかは tools/alarm-sounds.mjs で作った音で、iOS側に gaku-<id>.caf、Android に res/raw/gaku_<id>.wav として入ってる）
  const AL_SOUNDS = [['', '標準'], ['pipipi', 'ピピピ'], ['bell', 'ベル'], ['chime', 'チャイム'], ['soft', 'やさしい音']];
  const okS = v => AL_SOUNDS.some(([id]) => id && id === v) ? v : '';
  const sndOpts = v => AL_SOUNDS.map(([id, name]) => `<option value="${id}"${id === v ? ' selected' : ''}>${name}</option>`).join('');
  // 音量（大＝今までの音、中・小は小さく作った音 gaku-<id>_m / _s。標準の音は変えられない）
  // いつもの音量（vol）→ アラームごとの音量（'' ならいつもの）→「今は全部」（all。同室の人がいる日など）の順に強い
  const AL_VOLS = [['l', '大'], ['m', '中'], ['s', '小']];
  const VOL_K = { l: 1, m: 0.5, s: 0.25 };
  const okV = v => VOL_K[v] ? v : '';
  const volName = v => (AL_VOLS.find(([k]) => k === v) || AL_VOLS[0])[1];
  // 授業・バイトごとの音量は「大・中・小」だけ見せる（「いつもの（大）」は長くて見にくかった）。
  // いつもの音量と同じ段は value="" にしておくので、それを選ぶと今までどおり「いつもの」（あとで変えたら一緒に変わる）
  const volOpts = (v, withDef = true) => {
    const def = okV(state.alarm?.vol) || 'l', cur = okV(v) || def;
    return AL_VOLS.map(([k, n]) => `<option value="${withDef && k === def ? '' : k}"${k === (withDef ? cur : v) ? ' selected' : ''}>${n}</option>`).join('');
  };
  const lvlOf = v => okV(state.alarm?.all) || okV(v) || okV(state.alarm?.vol) || 'l';
  const sndId = (snd, v) => !snd ? '' : lvlOf(v) === 'l' ? snd : `${snd}_${lvlOf(v)}`;
  const AL_SNOOZE = [0, 5, 9, 10, 15];
  const AL_GAP = [3, 5, 10];
  // イヤホンで鳴らせるのは iPhone のアプリ版だけ（Android はあとで）
  const earOk = () => !!AL?.earArm && window.Capacitor?.getPlatform?.() === 'ios';

  // その時刻が次に来る日（今日まだなら今日、過ぎてたら明日）
  function alNextDate(at, now = new Date()) {
    const k = ymd(now);
    return atOf(k, at) > now ? k : ymd(addDays(now, 1));
  }
  // 一覧のアラームが鳴る時刻（1回だけなら1つ、くり返しなら days 日ぶん）
  function alTimes(o, days = 14) {
    const now = new Date();
    if (!o.days.length) return o.date ? [atOf(o.date, o.at)].filter(t => t > now) : [];
    const out = [];
    for (let i = 0; i <= days; i++) {
      const d = addDays(now, i);
      if (!o.days.includes(d.getDay())) continue;
      const t = atOf(ymd(d), o.at);
      if (t > now) out.push(t);
    }
    return out;
  }

  // 設定を読む（おかしな値・過ぎたアラームは消す）
  function alCfg() {
    const a = state.alarm && typeof state.alarm === 'object' ? state.alarm : {};
    const today = todayStr(), now = new Date();
    state.alarm = {
      on: !!a.on,
      onDemand: a.onDemand === true,
      cancelled: a.cancelled === true,
      sound: okS(a.sound), // 授業・バイトの日の音
      vol: okV(a.vol) || 'l', // いつもの音量
      all: okV(a.all), // 今は全部この音量（空なら、それぞれの音量）
      snooze: AL_SNOOZE.includes(+a.snooze) ? +a.snooze : 0, // スヌーズ（分）。0 ならなし
      ear: a.ear === true, // イヤホンで鳴らす（iPhone のアプリ版だけ）
      earGap: AL_GAP.includes(+a.earGap) ? +a.earGap : 5, // 予備のアラームを何分あとに鳴らすか
      cls: Array.from({ length: 10 }, (_, i) => okT(a.cls?.[i]) ? a.cls[i] : ''),
      clsVol: Array.from({ length: 10 }, (_, i) => okV(a.clsVol?.[i])),
      jobs: (Array.isArray(a.jobs) ? a.jobs : []).filter(r => r && okT(r.until) && okT(r.at))
        .map(r => ({ job: String(r.job || '').trim().slice(0, 20), until: r.until, at: r.at, vol: okV(r.vol) })),
      // 時計アプリみたいなアラーム：時刻・名前・くり返す曜日（0=日〜6=土、空なら1回だけ）・オン/オフ
      // 1回だけのは、オンにしたときに鳴る日（date）を決める。過ぎたらオフにして一覧には残す
      list: (Array.isArray(a.list) ? a.list : []).concat(
        // 前の「1回だけのアラーム」（日付つき）は一覧へ移す
        (Array.isArray(a.once) ? a.once : []).filter(o => o && isYmd(o.date) && okT(o.at)).map(o => ({ ...o, days: [], on: true })))
        .filter(o => o && okT(o.at))
        .map(o => {
          const days = (Array.isArray(o.days) ? o.days : []).filter(d => Number.isInteger(d) && d >= 0 && d <= 6);
          const x = { id: typeof o.id === 'string' && o.id ? o.id : uid(), at: o.at, name: String(o.name || '').trim().slice(0, 20),
            days: [...new Set(days)].sort(), on: o.on !== false, sound: okS(o.sound), vol: okV(o.vol) };
          if (!x.days.length) {
            if (x.on && isYmd(o.date) && atOf(o.date, o.at) > now) x.date = o.date;
            else if (x.on && isYmd(o.date)) x.on = false; // 鳴り終わった1回だけのアラーム
            else if (x.on) x.date = alNextDate(x.at, now);
          }
          return x;
        }).slice(0, 30),
      skip: (Array.isArray(a.skip) ? a.skip : []).filter(k => isYmd(k) && k >= today),
      // この日だけ時刻を変える（授業・バイトから決まるアラーム）{ 'YYYY-MM-DD': 'HH:MM' }
      over: Object.fromEntries(Object.entries(a.over && typeof a.over === 'object' ? a.over : {})
        .filter(([k, v]) => isYmd(k) && k >= today && okT(v)))
    };
    return state.alarm;
  }

  // 授業・バイトから決まる、この先 days 日ぶんのアラーム
  function alPlan(days = 14) {
    const a = alCfg(), t = term(), now = new Date(), out = [];
    const base = new Date(); base.setHours(0, 0, 0, 0);
    for (let i = 0; i < days; i++) {
      const day = addDays(base, i), k = ymd(day), hits = [];
      if (state.useGrid) {
        const c = isClassDay(day, t) && t.courses
          .filter(c => c.day === effDay(day, t) && courseInRange(c, day) &&
            (a.cancelled || !isCancelled(c, day, t)) && (a.onDemand || !isOnDemand(c, day, t)))
          .sort((x, y) => x.period - y.period)[0];
        const at = c && a.cls[c.period - 1];
        if (at) hits.push({ min: toMin(at), why: `${periodLabel(c)}限 ${nm(c)}`, vol: a.clsVol[c.period - 1] });
      }
      for (const e of eventsOn(k)) {
        if (e.kind !== 'job' || !grIsMine(e)) continue;
        const s = toMin(e.start);
        if (s == null) continue;
        const name = (e.title || '').trim();
        const r = a.jobs.filter(r => (!r.job || r.job === name) && s <= toMin(r.until))
          .sort((x, y) => (!!y.job - !!x.job) || toMin(x.until) - toMin(y.until))[0];
        if (r) hits.push({ min: toMin(r.at), why: `${name || 'バイト'} ${e.start}から`, vol: r.vol });
      }
      if (!hits.length) continue;
      hits.sort((x, y) => x.min - y.min);
      const orig = fromMin(hits[0].min), ov = a.over[k];
      const at = new Date(day); at.setHours(0, toMin(ov || orig), 0, 0);
      if (at <= now) continue;
      out.push({ k, at, orig, moved: !!ov, title: hits.map(h => h.why).join('・').slice(0, 40), skip: a.skip.includes(k), vol: hits[0].vol });
    }
    return out;
  }

  // 実際に鳴らす分（自動＋1回だけ）
  function alItems() {
    const a = alCfg();
    if (!a.on) return [];
    return alPlan().filter(x => !x.skip).map(x => ({ at: x.at.getTime(), title: x.title, sound: sndId(a.sound, x.vol), snooze: a.snooze }))
      .concat(a.list.filter(o => o.on).flatMap(o => alTimes(o).map(t => ({ at: t.getTime(), title: o.name || 'アラーム', sound: sndId(o.sound, o.vol), snooze: a.snooze }))))
      .sort((x, y) => x.at - y.at);
  }

  // その日の朝（昼まで）に最初に鳴るアラーム。朝の通知を合わせるのに使う（鳴らせる端末で、オンのときだけ）
  window.alFirstOn = k => {
    if (!alReady || !featOn('alarm')) return null;
    const x = alItems().find(x => ymd(new Date(x.at)) === k && new Date(x.at).getHours() < 12);
    return x ? new Date(x.at) : null;
  };

  // ToDoのアラームも入れた、これから鳴る全部（ToDoのは「アラームを使う」がオフでも鳴る）
  const alAll = () => alItems().concat(window.todoAlItems?.() || []).sort((x, y) => x.at - y.at);
  // ウィジェットに出す、これから鳴るアラーム（鳴らせる端末で、オンのときだけ）
  window.alNext = () => !alReady || !featOn('alarm') ? [] :
    alAll().filter(x => x.at > Date.now()).slice(0, 12).map(x => ({ at: x.at, title: x.title }));
  // カレンダーの時間軸に出すアラーム（鳴らせる端末で、オンのときだけ。この先2週間ぶん）
  window.alTimeline = () => !alReady || !featOn('alarm') ? [] : alAll().map(x => ({ at: x.at, title: x.title }));

  // アラーム画面
  const dlg = document.createElement('dialog');
  dlg.id = 'alarmDlg';
  dlg.innerHTML =
    '<div class="dlg">' +
    '<div class="dlgHead"><h2>目覚ましアラーム</h2>' +
    '<button type="button" class="x big" id="alX" aria-label="閉じる">×</button></div>' +
    '<p class="hint" id="alNote"></p>' +
    // 入れる欄は丸いまとまり（.formGrp）に、左に項目名・右に値の行（.formLine）で並べる（予定・支出などと同じ見た目）
    '<div class="formGrp"><label class="formLine">アラームを使う<input type="checkbox" id="alOn"></label></div>' +
    '<h4 class="formGrpH">全部のアラーム</h4>' +
    '<div class="formGrp">' +
    '<label class="formLine"><span>いつもの音量</span><select id="alVol" aria-label="いつもの音量"></select></label>' +
    '<label class="formLine"><span>今は全部</span><select id="alAll" aria-label="今は全部の音量">' +
    '<option value="">それぞれの音量</option><option value="m">中にする</option><option value="s">小にする</option></select></label>' +
    '<p class="hint">同室の人がいる日などに。戻すまで全部この音量で鳴るよ（「標準」の音は変わらない）</p>' +
    '<label class="formLine"><span>スヌーズ</span><select id="alSnooze" aria-label="スヌーズ">' +
    AL_SNOOZE.map(m => `<option value="${m}">${m ? m + '分後にもう一度' : 'なし'}</option>`).join('') + '</select></label>' +
    '</div>' +
    '<h4 class="formGrpH">アラーム</h4>' +
    '<p class="hint">時刻を入れると、次のその時刻に鳴るよ（まだなら今日、過ぎてたら明日）。曜日を選ぶと毎週くり返す</p>' +
    '<div class="formGrp">' +
    '<label class="formLine"><span>時刻</span><input type="time" id="alOnceT" value="07:00" aria-label="時刻"></label>' +
    '<label class="formLine full"><input id="alOnceN" class="alName" placeholder="名前（なくてもOK）" maxlength="20" aria-label="名前"></label>' +
    '<div class="formLine"><div class="alDays" id="alNewDays" role="group" aria-label="くり返す曜日"></div></div>' +
    '<div class="formLine alSndLine"><span>音</span><select id="alNewSnd" aria-label="アラーム音">' + sndOpts('') + '</select>' +
    '<select id="alNewVol" aria-label="音量"></select>' +
    '<button type="button" id="alPlay" aria-label="試し聴き">▶</button></div>' +
    '</div>' +
    '<button type="button" class="primary" id="alOnceAdd">アラームを追加</button>' +
    '<ul id="alOnce" class="alList"></ul>' +
    '<h4 class="formGrpH">授業・バイトの日</h4>' +
    '<p class="hint">授業やバイトの時間に合わせて自動で鳴らすアラーム</p>' +
    '<div class="formGrp"><label class="formLine" id="alAutoRow"><span>音</span><select id="alAutoSnd" aria-label="授業・バイトの日のアラーム音"></select></label></div>' +
    '<h4 class="formGrpH">授業がある日</h4>' +
    '<p class="hint">その日の最初の授業の時限ごとに、鳴らす時刻と音量を決めるよ（「1限から」＝最初の授業が1限の日）。空欄の時限からの日は鳴らない</p>' +
    '<div class="formGrp"><div class="formSub" id="alCls"></div>' +
    '<label class="formLine">オンデマンドの授業でも鳴らす<input type="checkbox" id="alOnDemand"></label>' +
    '<label class="formLine">休講の授業でも鳴らす<input type="checkbox" id="alCancelled"></label>' +
    '<p class="hint">どちらも最初はオフ。オンにした授業も含めて、その日の最初の授業で時刻を決めるよ。両方に当てはまる授業は両方オンのときだけ対象。学期の休みの日は対象外だよ</p>' +
    '</div>' +
    '<h4 class="formGrpH">バイトがある日</h4>' +
    '<p class="hint">バイト先を空欄にすると全部のバイトに使うよ。どれにも当てはまらない日は鳴らない</p>' +
    '<div id="alJobs"></div>' +
    '<button type="button" id="alJobAdd">＋ ルールを足す</button>' +
    '<datalist id="alJobNames"></datalist>' +
    '<h4>この先1週間</h4>' +
    '<p class="hint">授業とバイトが両方ある日は、早いほうで1回だけ鳴らすよ。上の「アラーム」は別に鳴る</p>' +
    '<ul id="alNext" class="alNext"></ul>' +
    '<button type="button" class="alEarLink" id="alEarLink" hidden>イヤホンで鳴らす <small id="alEarState"></small></button>' +
    '</div>';
  document.body.append(dlg);

  // イヤホンで鳴らす：案内とオン/オフ（すみっこのボタンから開く）
  const earDlg = document.createElement('dialog');
  earDlg.id = 'earDlg';
  earDlg.innerHTML = '<div class="dlg"><div class="dlgHead"><h2>イヤホンで鳴らす</h2>' +
    '<button type="button" class="x big" id="earX" aria-label="閉じる">×</button></div>' +
    '<p>イヤホンをつないでると、アラームがイヤホンだけで鳴るよ（つないでなければスマホから鳴る）。同室の人がいるときに。</p>' +
    '<h4>使い方</h4>' +
    '<ol class="earSteps"><li>寝る前に、がくログを開いてからホーム画面に戻る（アプリは閉じないでね）</li>' +
    '<li>そのままイヤホンをして寝る</li>' +
    '<li>鳴ったら、がくログの画面の「止める」か、ロック画面の再生の「一時停止」で止める</li></ol>' +
    '<h4>気をつけること</h4>' +
    '<ul class="earNotes"><li>アプリを上にスワイプして閉じると鳴らないよ</li>' +
    '<li>夜のあいだアプリが動き続けるので、少し電池を使うよ（充電しながらがおすすめ）</li>' +
    '<li>念のため、ふつうのアラームも予備で少しあとに鳴るよ。イヤホンで止めたら、予備は鳴らない</li>' +
    '<li>音は「標準」だとピピピになるよ（アプリからは標準の音を鳴らせないので）</li></ul>' +
    '<label class="alSw"><input type="checkbox" id="earOn"> イヤホンで鳴らす</label>' +
    '<div class="alRow alSnd"><span>予備のアラーム</span><select id="earGap" aria-label="予備のアラーム">' +
    AL_GAP.map(m => `<option value="${m}">${m}分あとに鳴らす</option>`).join('') + '</select></div>' +
    '</div>';
  document.body.append(earDlg);

  // 鳴ってるとき（イヤホンで鳴らす）
  const ringDlg = document.createElement('dialog');
  ringDlg.id = 'earRingDlg';
  ringDlg.innerHTML = '<div class="dlg"><h2 id="earRingT">⏰</h2>' +
    '<button type="button" class="primary big" id="earStopBtn">止める</button>' +
    '<button type="button" id="earSnoozeBtn" hidden></button></div>';
  document.body.append(ringDlg);

  // 学期の横の ⏰ ボタン
  const hb = document.createElement('button');
  hb.type = 'button';
  hb.id = 'alHead';
  hb.className = 'alHead';
  hb.setAttribute('aria-label', '目覚ましアラーム');
  hb.dataset.ico = 'alarm';
  hb.innerHTML = '<small id="alHeadT"></small>';
  $('#termSelect').before(hb);
  hb.onclick = () => openAlarm();

  function updHead() {
    const n = alItems()[0];
    // 「今は全部 小さく」にしてたら 🤫（戻し忘れないように）
    $('#alHeadT').textContent = (alCfg().on && state.alarm.all ? '🤫' : '') + (n && n.at - Date.now() < 86400000 ? hm(new Date(n.at)) : '');
  }

  // 曜日の並び（カレンダーの週のはじまりに合わせる）
  const alDayOrder = () => state.weekStart === 'sun' ? [0, 1, 2, 3, 4, 5, 6] : [1, 2, 3, 4, 5, 6, 0];
  // 「毎日」「平日」「月・水」「明日 7:00」など
  function alWhen(o) {
    const d = o.days;
    if (d.length === 7) return '毎日';
    if (d.join() === '1,2,3,4,5') return '平日';
    if (d.join() === '0,6') return '土日';
    if (d.length) return '毎週 ' + alDayOrder().filter(i => d.includes(i)).map(i => WEEK[i]).join('・');
    if (!o.on || !o.date) return '1回だけ';
    const n = evDayDiff(todayStr(), o.date);
    return n === 0 ? '今日' : n === 1 ? '明日' : md(parseYmd(o.date));
  }
  // 次に鳴るまで（「あと8時間20分」）
  const alLeft = t => { const m = Math.round((t - Date.now()) / 60000); return m < 60 ? `あと${m}分` : `あと${Math.floor(m / 60)}時間${m % 60 ? m % 60 + '分' : ''}`; };
  function renderOnce() {
    const l = [...alCfg().list].sort((x, y) => x.at.localeCompare(y.at));
    $('#alNewDays').innerHTML = alDayOrder().map(i =>
      `<button type="button" data-alnd="${i}" aria-pressed="${alNewDays.has(i)}">${WEEK[i]}</button>`).join('');
    $('#alOnce').innerHTML = l.map(o =>
      `<li class="${o.on ? '' : 'off'}"><input type="time" data-alt="${o.id}" value="${o.at}" aria-label="時刻">` +
      `<span class="alInfo"><b>${esc(o.name || 'アラーム')}</b><small>${esc(alWhen(o))}` +
      `<span>♪<select data-als="${o.id}" aria-label="アラーム音">${sndOpts(o.sound)}</select></span>` +
      `<span>🔊<select data-alv="${o.id}" aria-label="音量">${volOpts(o.vol)}</select></span></small></span>` +
      `<label class="alTg"><input type="checkbox" data-alon="${o.id}"${o.on ? ' checked' : ''} aria-label="オン/オフ"></label>` +
      `<button type="button" class="alDel" data-alox="${o.id}" aria-label="消す">×</button></li>`).join('')
      || '<li class="muted">まだアラームはないよ</li>';
  }
  const alNewDays = new Set();

  function renderAlNext() {
    const list = alPlan(7);
    $('#alNext').innerHTML = list.length
      ? list.map(x => `<li class="${x.skip ? 'off' : ''}"><b>${md(x.at)}</b> ` +
          // 時刻を押すと、この日だけ変えられる
          `<input type="time" class="alOver${x.moved ? ' moved' : ''}" data-alover="${x.k}" data-orig="${x.orig}" value="${pad(x.at.getHours())}:${pad(x.at.getMinutes())}" aria-label="${md(x.at)}だけ時刻を変える"${x.skip ? ' disabled' : ''}>` +
          ` <small>${esc(x.title)}</small>` +
          (x.moved ? ` <button type="button" data-alback="${x.k}">${esc(x.orig)} に戻す</button>` : '') +
          ` <button type="button" data-alskip="${x.k}">${x.skip ? '戻す' : 'この日は止める'}</button></li>`).join('')
      : '<li class="muted">この1週間に鳴るアラームはないよ</li>';
  }

  function syncAlUI() {
    if (!state) return;
    const a = alCfg();
    $('#alNote').textContent = !AL
      ? 'アラームが鳴るのはアプリ版（iPhone は iOS 26以降、Android）だけ。ここでは設定と鳴る時刻の確認ができるよ'
      : !alReady ? 'このiPhoneはiOS 26より前なので、アラームは使えないよ'
      : alAndroid ? 'マナーモードでも、アラームの音量で鳴るよ' : 'マナーモードや集中モードでも鳴るよ';
    $('#alOn').checked = a.on;
    $('#alOnDemand').checked = a.onDemand;
    $('#alCancelled').checked = a.cancelled;
    setWhy($('#alOn'), !!AL && !alReady && 'このiPhoneはiOS 26より前なので、アラームは使えないよ');
    $('#alAutoSnd').innerHTML = sndOpts(a.sound);
    $('#alVol').innerHTML = volOpts(a.vol, false);
    $('#alAll').value = a.all;
    // 追加するところは1行に収めたいので短く（いつもの音量は上に出てる）
    $('#alNewVol').innerHTML = volOpts($('#alNewVol').value);
    $('#alCls').innerHTML = Array.from({ length: state.periods }, (_, i) =>
      `<div class="formLine alClsLine"><span>${i + 1}限から</span>` +
      `<input type="time" data-alp="${i}" value="${a.cls[i]}" aria-label="${i + 1}限からの日に鳴らす時刻">` +
      `<select data-alpv="${i}" aria-label="${i + 1}限の日の音量">${volOpts(a.clsVol[i])}</select>` +
      `<button type="button" class="alDel" data-alpx="${i}" aria-label="${i + 1}限からの日の時刻を消す">×</button></div>`).join('');
    $('#alJobs').innerHTML = a.jobs.map((r, i) =>
      `<div class="formGrp alJob"><label class="formLine"><span>バイト先</span><input list="alJobNames" data-alj="${i}" data-f="job" value="${esc(r.job)}" placeholder="全部のバイト" maxlength="20"></label>` +
      `<label class="formLine"><span>この時刻までに始まる日</span><input type="time" data-alj="${i}" data-f="until" value="${r.until}"></label>` +
      `<div class="formLine"><span>鳴らす時刻</span><input type="time" data-alj="${i}" data-f="at" value="${r.at}" aria-label="鳴らす時刻">` +
      `<select data-alj="${i}" data-f="vol" aria-label="音量">${volOpts(r.vol)}</select>` +
      `<button type="button" class="alDel" data-aljx="${i}" aria-label="このルールを消す">×</button></div></div>`).join('')
      || '<p class="muted">まだルールがないよ</p>';
    const names = new Set();
    for (const p of state.evPresets) if (p.kind === 'job' && p.title) names.add(p.title);
    for (const e of state.events) if (e.kind === 'job' && e.title) names.add(e.title);
    $('#alJobNames').innerHTML = [...names].map(v => `<option value="${esc(v)}">`).join('');
    $('#alSnooze').value = String(a.snooze);
    $('#alEarLink').hidden = !earOk();
    $('#alEarState').textContent = a.ear ? 'オン' : '';
    renderOnce();
    renderAlNext();
  }

  function openAlarm() {
    syncAlUI();
    if (!dlg.open) dlg.showModal();
    dlg.scrollTop = 0;
  }
  window.openAlarm = openAlarm;

  // アプリに予約を渡す（全部消してから入れ直す）
  window.alPush = () => {
    if (!state) return;
    updHead();
    if (dlg.open) { renderOnce(); renderAlNext(); }
    if (!AL) return;
    clearTimeout(alTimer);
    alTimer = setTimeout(async () => {
      if (!alReady) {
        try { alReady = !!(await AL.available()).value; } catch { return; }
        if (!alReady) return;
        syncAlUI();
      }
      // イヤホンで鳴らすときは、アプリが時刻に鳴らして、ふつうのアラームは予備として earGap 分あとに
      const items = alItems(), a = alCfg(), ear = a.on && a.ear && earOk();
      const gap = a.earGap * 60000;
      try {
        // ToDoのアラームは、イヤホンのときもずらさずにふつうに鳴らす（イヤホンは夜の目覚まし用）
        const todo = window.todoAlItems?.() || [];
        const list = (ear ? items.map(x => ({ ...x, at: x.at + gap, title: '（予備）' + x.title })) : items).concat(todo);
        const earList = earOk() ? (ear ? items.map(x => ({ ...x, backup: x.at + gap })) : []) : null;
        // 鳴らす分が前に渡したのと同じなら、渡し直さない。iPhone の AlarmKit は、消して入れ直すのをくり返すと
        // たまに夜中の0時に鳴ることがある（Apple のフォーラムでも同じ報告）。アプリの側でも同じ中身のものは残す
        const sig = JSON.stringify([list, earList]);
        if (sig === alSent) return;
        alSent = sig;
        await AL.sync({ items: list });
        if (earList) await AL.earArm({ items: earList });
      } catch (err) { alSent = ''; toast('アラームを入れられなかった：' + (err.message || err)); }
    }, 300);
  };

  // イヤホンで鳴ってるときの画面
  function showRing(r) {
    $('#earRingT').textContent = '⏰ ' + (r.title || 'アラーム');
    const sz = alCfg().snooze;
    $('#earSnoozeBtn').hidden = !sz;
    $('#earSnoozeBtn').textContent = `スヌーズ（${sz}分）`;
    if (!ringDlg.open) ringDlg.showModal();
  }
  if (earOk()) {
    AL.addListener?.('earRing', showRing);
    AL.addListener?.('earStop', () => { if (ringDlg.open) ringDlg.close(); window.alPush(); });
  }
  ringDlg.addEventListener('cancel', e => e.preventDefault()); // Esc では閉じない（止めるボタンで）
  ringDlg.addEventListener('click', e => {
    if (e.target.id === 'earStopBtn') AL.earStop({ snooze: 0 });
    if (e.target.id === 'earSnoozeBtn') AL.earStop({ snooze: alCfg().snooze });
    if (e.target.id === 'earStopBtn' || e.target.id === 'earSnoozeBtn') ringDlg.close();
  });

  const alSave = () => { save(); syncAlUI(); };

  // 鳴らす許可だけ聞く（「アラームを使う」はオンにしない。ToDoのアラームはこれだけで鳴らせる）
  async function alAsk() {
    if (AL) {
      let r = {};
      try { r = await AL.requestPermission() || {}; } catch {}
      if (!r.granted) {
        // Android：正確な時刻に鳴らすには「アラームとリマインダー」の許可がいる（Android 12以降）
        alert(r.reason === 'exact'
          ? '時間ぴったりに鳴らすには「アラームとリマインダー」の許可がいるよ。スマホの設定 → アプリ → がくログ → アラームとリマインダー をONにして、もう一回オンにしてね'
          : r.reason === 'notifications'
          ? 'アラームは通知で鳴らすので、通知の許可がいるよ。スマホの設定 → アプリ → がくログ → 通知 からONにしてね'
          : 'アラームが許可されてないよ。スマホの設定 → アプリ → がくログ からONにしてね');
        return false;
      }
    }
    return true;
  }
  async function alEnable() {
    if (!(await alAsk())) return false;
    alCfg().on = true;
    return true;
  }
  window.alAsk = () => AL ? alAsk() : Promise.resolve(false);
  // ToDoのアラームを、アラームとして鳴らせるか（アプリ版で、鳴らせる端末で、目覚ましの機能がオン）。だめなら通知にする
  window.alCanRing = () => !!AL && alReady && featOn('alarm');
  window.alSnd = () => sndId(alCfg().sound, '');

  async function addOnce() {
    const t = $('#alOnceT').value;
    if (!okT(t)) return alert('時刻を入れてね');
    const a = alCfg();
    const o = { id: uid(), at: t, name: $('#alOnceN').value.trim().slice(0, 20), days: [...alNewDays].sort(), on: true, sound: okS($('#alNewSnd').value), vol: okV($('#alNewVol').value) };
    if (!o.days.length) o.date = alNextDate(t);
    a.list.push(o);
    $('#alOnceN').value = '';
    alNewDays.clear();
    if (!a.on) await alEnable();
    alSave();
    const next = alTimes(o)[0];
    if (state.alarm.on && next) toast(`${alWhen(o)} ${t} に鳴るよ（${alLeft(next)}）`);
  }

  async function alChange(el) {
    if (el.id === 'alOn') {
      if (el.checked) {
        if (!(await alEnable())) { el.checked = false; return; }
      } else alCfg().on = false;
      return alSave();
    }
    const a = alCfg();
    if (el.id === 'alNewSnd' || el.id === 'alNewVol') return alPlay($('#alNewSnd').value, $('#alNewVol').value);
    if (el.id === 'alOnDemand') { a.onDemand = el.checked; return alSave(); }
    if (el.id === 'alCancelled') { a.cancelled = el.checked; return alSave(); }
    if (el.id === 'alAutoSnd') { a.sound = okS(el.value); alPlay(a.sound); return alSave(); }
    if (el.id === 'alVol') { a.vol = okV(el.value) || 'l'; alPlay(a.sound || 'pipipi'); return alSave(); }
    if (el.id === 'alSnooze') { a.snooze = +el.value || 0; return alSave(); }
    if (el.id === 'alAll') {
      a.all = okV(el.value);
      if (a.all) toast(`戻すまで、全部のアラームを「${volName(a.all)}」で鳴らすよ`);
      return alSave();
    }
    if (el.dataset.als) {
      const o = a.list.find(x => x.id === el.dataset.als);
      if (o) { o.sound = okS(el.value); alPlay(o.sound, o.vol); }
      return alSave();
    }
    if (el.dataset.alv) {
      const o = a.list.find(x => x.id === el.dataset.alv);
      if (o) { o.vol = okV(el.value); alPlay(o.sound, o.vol); }
      return alSave();
    }
    if (el.dataset.alpv != null) { a.clsVol[+el.dataset.alpv] = okV(el.value); alPlay(a.sound, a.clsVol[+el.dataset.alpv]); return alSave(); }
    if (el.dataset.alon) {
      const o = a.list.find(x => x.id === el.dataset.alon);
      if (!o) return;
      o.on = el.checked;
      // 1回だけのは、オンにしたときに次のその時刻を決め直す
      if (!o.days.length) { if (o.on) o.date = alNextDate(o.at); else delete o.date; }
      if (o.on && !a.on && !(await alEnable())) { o.on = false; el.checked = false; }
      alSave();
      const next = o.on && alTimes(o)[0];
      if (next) toast(`${alWhen(o)} ${o.at} に鳴るよ（${alLeft(next)}）`);
      return;
    }
    if (el.dataset.alt) {
      const o = a.list.find(x => x.id === el.dataset.alt);
      if (!o || !okT(el.value)) return alSave(); // 空にしたときは元に戻る
      o.at = el.value;
      if (!o.days.length && o.on) o.date = alNextDate(o.at);
      return alSave();
    }
    if (el.dataset.alp != null) { a.cls[+el.dataset.alp] = okT(el.value) ? el.value : ''; return alSave(); }
    if (el.dataset.alover) {
      const k = el.dataset.alover, v = el.value;
      if (!okT(v) || v === el.dataset.orig) delete a.over[k]; // 空にした・元と同じなら、いつもの時刻
      else if (a.over[k] !== v) { a.over[k] = v; toast(`${md(parseYmd(k))}だけ ${v} に鳴らすよ`); }
      return alSave();
    }
    if (el.dataset.alj != null) {
      const r = a.jobs[+el.dataset.alj];
      if (!r) return;
      if (el.dataset.f === 'job') r.job = el.value.trim().slice(0, 20);
      else if (el.dataset.f === 'vol') { r.vol = okV(el.value); alPlay(a.sound, r.vol); }
      else if (okT(el.value)) r[el.dataset.f] = el.value;
      return alSave(); // 時刻を空にしたときは元に戻る
    }
  }
  // 時刻はホイールを回してる間は保存しない。閉じたときにまとめて保存
  dlg.addEventListener('change', e => {
    if (e.target.type === 'time' && document.activeElement === e.target) return;
    alChange(e.target);
  });
  dlg.addEventListener('focusout', e => {
    if (e.target.type === 'time') alChange(e.target);
  });

  // 試し聴き（5秒の短い版。標準の音はiPhoneのものなのでここでは鳴らせない）
  let alAudio = null;
  // 音のファイルを作り直したら上げる（ブラウザが前の音を覚えてることがあるので）
  const SND_V = 2;
  let alCtx = null;
  function alPlay(id, vol) {
    alAudio?.pause?.();
    alAudio?.stop?.();
    alAudio = null;
    if (!id) return toast('標準はスマホのアラームの音だよ（ここでは試せない。音量も変えられない）');
    const url = `sounds/${id}.wav?v=${SND_V}`, k = VOL_K[lvlOf(vol)];
    // 試し聴きは、大の音を小さくして鳴らす。iPhone の Safari は audio.volume が効かないので Web Audio で
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) {
      alAudio = new Audio(url);
      alAudio.volume = k;
      alAudio.play().catch(() => {});
      return;
    }
    alCtx ||= new AC();
    alCtx.resume?.();
    const me = alAudio = { stop() { this.dead = true; this.src?.stop(); } };
    fetch(url).then(r => r.arrayBuffer()).then(b => alCtx.decodeAudioData(b)).then(buf => {
      if (me.dead || alAudio !== me) return;
      const src = alCtx.createBufferSource(), g = alCtx.createGain();
      src.buffer = buf;
      g.gain.value = k;
      src.connect(g).connect(alCtx.destination);
      src.start();
      me.src = src;
    }).catch(() => {});
  }
  dlg.addEventListener('close', () => { alAudio?.pause?.(); alAudio?.stop?.(); alAudio = null; });

  dlg.addEventListener('click', e => {
    if (e.target.id === 'alX' || e.target === dlg) return dlg.close();
    if (e.target.id === 'alPlay') return alPlay($('#alNewSnd').value, $('#alNewVol').value);
    if (e.target.closest('#alEarLink')) { $('#earOn').checked = alCfg().ear; $('#earGap').value = String(alCfg().earGap); return earDlg.showModal(); }
    if (e.target.id === 'alOnceAdd') return addOnce();
    const d = e.target.dataset, a = alCfg();
    if (e.target.id === 'alJobAdd') { a.jobs.push({ job: '', until: '10:00', at: '07:00' }); return alSave(); }
    if (d.alox) { a.list = a.list.filter(o => o.id !== d.alox); return alSave(); }
    if (d.alnd != null) {
      const i = +d.alnd;
      if (alNewDays.has(i)) alNewDays.delete(i); else alNewDays.add(i);
      return renderOnce();
    }
    if (d.alpx != null) { a.cls[+d.alpx] = ''; return alSave(); }
    if (d.aljx != null) { a.jobs.splice(+d.aljx, 1); return alSave(); }
    if (d.alback) { delete a.over[d.alback]; return alSave(); }
    if (d.alskip) {
      a.skip = a.skip.includes(d.alskip) ? a.skip.filter(k => k !== d.alskip) : a.skip.concat(d.alskip);
      return alSave();
    }
  });

    earDlg.addEventListener('click', e => { if (e.target.id === 'earX' || e.target === earDlg) earDlg.close(); });
  earDlg.addEventListener('change', async e => {
    const a = alCfg();
    if (e.target.id === 'earOn') {
      if (e.target.checked && !a.on && !(await alEnable())) { e.target.checked = false; return; }
      a.ear = e.target.checked;
      if (a.ear) toast('寝る前にがくログを開いてから、ホーム画面に戻ってね（アプリは閉じないで）');
    }
    if (e.target.id === 'earGap') a.earGap = +e.target.value || 5;
    alSave();
  });

  async function alInit() {
    if (AL) {
      try { alReady = !!(await AL.available()).value; } catch { alReady = false; }
    }
    window.alPush();
    if (alReady) wgPush();
    // 朝の通知をアラームに合わせてるとき・ToDoを通知かアラームのどちらで知らせるか決まったときに、組み直す
    scheduleNotify(); window.renderTodo?.();
    // ウィジェットのアラームを押したら（gakulog://alarm）、アラームの画面を開く
    const APP = window.Capacitor?.Plugins?.App;
    const fromUrl = u => { if (/^gakulog:\/\/alarm/.test(u || '')) openAlarm(); };
    APP?.addListener?.('appUrlOpen', e => fromUrl(e?.url));
    APP?.getLaunchUrl?.().then(r => fromUrl(r?.url)).catch(() => {});
    // アプリを開いたときに、イヤホンで鳴ってたら「止める」画面を出す
    if (earOk()) AL.earState?.().then(r => { if (r?.ringing) showRing(r.ringing); }).catch(() => {});
  }
  setTimeout(alInit, 0); // state を読み込んでから
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState !== 'visible') return;
    if (dlg.open) syncAlUI();
    window.alPush();
    if (earOk()) AL.earState?.().then(r => { if (r?.ringing) showRing(r.ringing); else if (ringDlg.open) ringDlg.close(); }).catch(() => {});
  });
}

/* ===== 終わりの日を開いたら、始まりの日を先に入れておく ===== */
for (const [a, b] of [['offFrom', 'offTo'], ['newTermStart', 'newTermEnd']]) {
  const A = $('#' + a), B = $('#' + b);
  if (!A || !B) continue;
  B.addEventListener('focus', () => {
    if (!B.value && A.value) B.value = A.value;
    B.min = A.value || '';
  });
}
$('#termList')?.addEventListener('focusin', e => {
  const id = e.target.dataset.tend;
  if (!id) return;
  const s = $('#termList').querySelector(`[data-tstart="${id}"]`);
  if (s?.value && !e.target.value) e.target.value = s.value;
  e.target.min = s?.value || '';
});

/* ===== オンデマンドの回 ===== */
{
  const odList = () => (term().ondemands ||= []);

  // 休講の説明（.hint）のあとに置く（間に入れると、休講の説明の「？」がオンデマンドの見出しに付いてた）
  const cRow = $('#cancelAdd').parentElement, cHint = cRow.nextElementSibling?.matches('p.hint') ? cRow.nextElementSibling : cRow;
  cHint.insertAdjacentHTML('afterend',
    '<div id="odBox">' +
    '<b>オンデマンド</b>' +
    '<label><input type="checkbox" id="odAll"> 毎回オンデマンド</label>' +
    '<div class="odPick"><select id="odDate"></select>' +
    '<button type="button" id="odAdd">この回だけ</button></div>' +
    '<ul id="odList"></ul>' +
    '</div>');

  window.renderOd = () => {
    const c = cur();
    if (!c) return;
    $('#odAll').checked = !!c.onDemand;
    // 毎回オンデマンドなら、日付ごとの欄はしまう
    $('#odBox .odPick').hidden = $('#odList').hidden = !!c.onDemand;
    const mine = (term().ondemands || []).filter(x => x.courseId === c.id)
      .sort((a, b) => a.date.localeCompare(b.date));
    $('#odList').innerHTML = mine.map(x =>
      `<li><span>${md(parseYmd(x.date))} オンデマンド</span>` +
      `<button class="x" data-oddel="${x.id}" aria-label="削除">×</button></li>`).join('')
      || '<li class="muted">なし</li>';
    const done = new Set(mine.map(x => x.date));
    const ahead = occurrencesAhead(c, 8).filter(d => !done.has(ymd(d)));
    $('#odDate').innerHTML = ahead.length
      ? ahead.map(d => `<option value="${ymd(d)}">${md(d)}</option>`).join('')
      : '<option value="">この先の授業が見つからない</option>';
    setWhy($('#odAdd'), !ahead.length && 'この先の授業が見つからないので、日を選べないよ');
  };

  $('#odAll').onchange = e => {
    cur().onDemand = e.target.checked;
    scheduleChanged(); renderDetail();
  };
  $('#odAdd').onclick = () => {
    const date = $('#odDate').value;
    if (!date) return;
    odList().push({ id: uid(), courseId: cur().id, date });
    scheduleChanged(); renderDetail();
  };
  $('#odList').addEventListener('click', e => {
    const id = e.target.dataset.oddel;
    if (!id) return;
    term().ondemands = odList().filter(x => x.id !== id);
    scheduleChanged(); renderDetail();
  });
}

/* ===== オンデマンドの回（第○回から選ぶ） ===== */
{
  const box = $('#odBox');
  box.innerHTML =
    '<h4>オンデマンドの回</h4>' +
    '<label class="odN">全 <input type="number" id="odTotal" min="1" max="30" inputmode="numeric" placeholder="15"> 回</label>' +
    '<label class="odSw"><input type="checkbox" id="odAll"> 毎回オンデマンド（あとで外せる）</label>' +
    '<p class="hint" id="odNote"></p>' +
    '<ul class="odSess" id="odSess"></ul>';

  // 学期の中でこの授業がある日（休みと休講は除く）、全○回で切る
  const sessDates = (c, t) => {
    const out = [], s = parseYmd(t.start);
    if (!s) return out;
    for (let k = 0; k < 200; k++) {
      const d = addDays(s, k);
      if (pastEnd(d, t)) break;
      if (hasClass(c, d, t)) out.push(d);
    }
    return { found: out.length, list: out.slice(0, +c.sessions || out.length) };
  };
  const odSet = (c, t) => new Set((t.ondemands || []).filter(x => x.courseId === c.id).map(x => x.date));
  const setAll = (c, t, on) => {
    t.ondemands = (t.ondemands || []).filter(x => x.courseId !== c.id);
    if (on) for (const d of sessDates(c, t).list) t.ondemands.push({ id: uid(), courseId: c.id, date: ymd(d) });
  };

  // 詳細の「オンデマ ○/○回」用
  window.odCount = c => {
    try {
      const t = term();
      if (!c || !t?.start) return { n: 0, all: 0 };
      const list = sessDates(c, t).list.map(ymd), on = odSet(c, t);
      return { n: list.filter(k => on.has(k)).length, all: list.length };
    } catch (e) {
      console.warn('odCount', e);
      return { n: 0, all: 0 };
    }
  };

  window.renderOd = () => {
    const c = cur(), t = term();
    if (!c) return;
    // 前の「毎回オンデマンド」を日付のチェックに切り替える
    if (c.onDemand) { c.onDemand = false; setAll(c, t, true); save(); }
    const r = (t.start && sessDates(c, t)) || {};
    const found = r.found || 0, list = r.list || [], on = odSet(c, t);
    const n = list.filter(d => on.has(ymd(d))).length;
    const all = $('#odAll');
    all.checked = list.length > 0 && n === list.length;
    all.indeterminate = n > 0 && n < list.length;
    setWhy(all, !list.length && 'この学期の授業の日が見つからないよ。学期の始まりと終わりを入れると選べる');
    $('#odTotal').value = c.sessions || '';
    const today = ymd(new Date());
    $('#odNote').textContent = !t.start ? '学期の始まりの日を入れると回が出るよ'
      : !list.length ? 'この学期にこの授業の日が見つからなかった'
      : c.sessions && found < c.sessions ? `学期の中に${found}回分しか見つからなかった（休みと休講は除く）`
      : 'チェックした回がオンデマンドになるよ';
    $('#odSess').innerHTML = list.map((d, i) => {
      const k = ymd(d);
      return `<li class="${k < today ? 'past' : ''}"><label>` +
        `<input type="checkbox" data-od="${k}"${on.has(k) ? ' checked' : ''}>` +
        ` 第${i + 1}回 <small>${md(d)}</small></label></li>`;
    }).join('');
  };

  const redraw = () => { save(); renderDetail(); window.renderOd(); };

  $('#odAll').onchange = e => {
    const c = cur();
    if (!c) return;
    setAll(c, term(), e.target.checked);
    redraw();
  };

  $('#odTotal').onchange = e => {
    const c = cur();
    if (!c) return;
    const v = Math.round(+e.target.value);
    c.sessions = v >= 1 && v <= 30 ? v : '';
    redraw();
  };

  $('#odSess').onchange = e => {
    const k = e.target.dataset.od, c = cur(), t = term();
    if (!k || !c) return;
    t.ondemands = (t.ondemands || []).filter(x => !(x.courseId === c.id && x.date === k));
    if (e.target.checked) t.ondemands.push({ id: uid(), courseId: c.id, date: k });
    redraw();
  };

  window.renderOd();
}

/* ===== 今日の流れからオンデマを切り替える ===== */
document.addEventListener('click', e => {
  const b = e.target.closest('[data-odt]');
  if (!b) return;
  // 授業の画面が開かないように止める
  e.preventDefault();
  e.stopPropagation();
  const t = term(), c = t.courses.find(x => x.id === b.dataset.odt);
  if (!c) return;
  if (c.onDemand) return alert('この授業は前の「毎回オンデマンド」のまま。授業の画面を1回開くと、ここで切り替えられるよ');
  const k = todayStr();
  const had = (t.ondemands || []).some(x => x.courseId === c.id && x.date === k);
  t.ondemands = (t.ondemands || []).filter(x => !(x.courseId === c.id && x.date === k));
  if (!had) t.ondemands.push({ id: uid(), courseId: c.id, date: k });
  save();
  renderNow();
  if (typeof renderGrid === 'function') renderGrid();
  window.alPush?.();
}, true);

/* ===== 学期の設定から「授業と時限」へ ===== */
{
  const b = document.createElement('button');
  b.type = 'button';
  b.id = 'toPeriods';
  b.textContent = '授業と時限の設定へ';
  $('#termList').after(b);
  b.onclick = () => {
    $('#termDlg').close();
    openSettings();
    setTimeout(() => {
      const el = $('#sPeriods'), d = el?.closest('details');
      if (!el) return;
      if (d) d.open = true;
      el.scrollIntoView({ block: 'center', behavior: 'smooth' });
    }, 80);
  };
}

/* ===== 授業数（全○回）をまとめて設定 ===== */
{
  const box = document.createElement('div');
  box.id = 'defSessBox';
  box.innerHTML =
    '<h4 class="formGrpH">授業の回数をまとめて設定</h4>' +
    '<p class="hint">オンデマンドの回を選ぶときの回数になるよ。集中講義は入れない</p>' +
    '<div class="formGrp">' +
    '<label class="formLine"><span>授業の回数</span><input type="number" id="dsN" min="1" max="30" inputmode="numeric" placeholder="15"><i>回</i></label>' +
    '<label class="formLine"><span>入れる授業</span><select id="dsMode"><option value="empty">未設定の授業だけ</option>' +
    '<option value="all">全部（上書き）</option></select></label>' +
    '</div>' +
    '<div class="row end"><button type="button" id="dsGo" class="pillBtn">今の学期に入れる</button></div>';
  $('#sTimes').closest('table').after(box);

  $('#dsGo').onclick = () => {
    const n = Math.round(+$('#dsN').value);
    if (!(n >= 1 && n <= 30)) return alert('1〜30の数字を入れてね');
    const all = $('#dsMode').value === 'all';
    const list = term().courses.filter(c => !c.from && (all || !c.sessions));
    if (!list.length) return alert('入れる授業がなかったよ');
    if (all && !confirm(`${list.length}件の授業を全${n}回にするよ。決めてあった回数も変わるけどいい？`)) return;
    for (const c of list) c.sessions = n;
    save();
    const msg = `${list.length}件の授業を全${n}回にしたよ`;
    typeof toast === 'function' ? toast(msg) : alert(msg);
  };
}

/* ===== アプリのアイコンを選ぶ（アプリ版だけ） ===== */
{
  const AI = window.Capacitor?.Plugins?.AppIcon;
  // [Xcodeで付けた名前, 画面に出す名前, 見本の画像]
  const ICONS = [
    ['', 'いつもの', 'apple-touch-icon.png'],
    ['gray', 'グレー', 'icon-gray.png'],
    ['green', 'みどり', 'icon-green.png'],
    ['pink', 'ピンク', 'icon-pink.png'],
    ['purple', 'むらさき', 'icon-purple.png'],
    ['red', 'あか', 'icon-red.png'],
    ['yellow', 'きいろ', 'icon-yellow.png']
  ];
  // ポイントで交換するアイコン [Xcodeで付けた名前, 名前, ポイント, 説明]（画像は tools/app-icons.py で作る）
  const IC_SHOP = [
    ['orange', 'オレンジ', 20, '黒にオレンジの光'],
    ['mint', 'ミント', 20, '黒に水色の光'],
    ['cherry', 'チェリー', 30, '赤からピンクの光'],
    ['ocean', 'オーシャン', 30, '青から緑の光'],
    ['white', 'しろ', 30, '白に青むらさきの線'],
    ['mono', 'モノクロ', 30, '白に黒だけ。飾らない'],
    ['sunset', 'ゆうやけ', 40, 'オレンジからむらさき'],
    ['cream', 'クリーム', 40, '生成り色に茶色の線'],
    ['silver', 'シルバー', 50, '黒に白銀の光'],
    ['pastel', 'パステル', 50, 'うすいピンクと水色'],
    ['mintmilk', 'ミントミルク', 50, 'うすい緑に深い緑'],
    ['night', 'よぞら', 60, '紺に黄色の光'],
    ['rainbow', 'にじ', 80, '虹色のグラデーション'],
    ['gold', 'こがね', 120, '黒に金色の光'],
  ];
  if (AI) {
    // 最初から「見た目 → アイコン」の枠（#iconBox）の中に作る（あとから文字で探して移すと、確認が遅いと空になってた）
    const box = document.createElement('div');
    box.id = 'appIconBox'; // HTML の #iconBox（Web版のアイコンの色）と id がかぶらないように
    box.className = 'appIconIn';
    box.innerHTML = '<div class="icList" id="icList"></div>' +
      '<p class="hint" id="icHint">変えるとiPhoneから確認が出るよ</p>';
    $('#iconBox').append(box);
    // 一覧はすぐ出す（今のアイコンを聞く返事を待たない。まれに返事が来なくて、一覧が空のままになってた）。
    // 中身が変わらないときは作り直さない（開くたびに画像を作り直すと、まれに画像が出ないことがある）
    let now = null, html = '';
    const mark = () => $('#icList').querySelectorAll('[data-icon]').forEach(b => b.classList.toggle('on', (now || '') === b.dataset.icon));
    const render = async () => {
      let owned = () => false;
      try { ptOwned('ic-x'); owned = ptOwned; } catch {}
      // 交換したアイコンも並べる。まだのものは 🔒 とポイント（押すとポイントの画面へ）
      const h = ICONS.map(([id, name, img]) =>
        `<button type="button" data-icon="${id}"><img src="${img}" alt="">${name}</button>`).join('') +
        IC_SHOP.map(([id, name, cost]) => owned('ic-' + id)
          ? `<button type="button" data-icon="${id}"><img src="icon-${id}.png" alt="">${name}</button>`
          : `<button type="button" class="icLock" data-iclock="${id}"><img src="icon-${id}.png" alt=""><small>🔒 ${cost}p</small></button>`).join('');
      if (h !== html || !$('#icList').children.length) { $('#icList').innerHTML = h; html = h; }
      mark();
      try {
        const r = await Promise.race([AI.getCurrentIcon(), new Promise((_, ng) => setTimeout(ng, 3000))]);
        now = r?.icon || null;
      } catch {}
      mark();
    };
    // 開くたびに描き直す（ほかの画面で交換したアイコンも出るように）
    new MutationObserver(() => { if (wallDlg.open) render(); }).observe(wallDlg, { attributes: true, attributeFilter: ['open'] });
    // 交換所に並べる（交換したらすぐそのアイコンにする）
    for (const [id, name, cost, desc] of IC_SHOP) SHOP.push({
      id: 'ic-' + id, name: `アイコン「${name}」`, desc, cost, img: `icon-${id}.png`,
      onGet: () => AI.setIcon({ icon: id }).then(() => render()).catch(() => {}),
    });
    $('#icList').onclick = async e => {
      if (e.target.closest('[data-iclock]')) { wallDlg.close?.(); return openPoints(); }
      const b = e.target.closest('[data-icon]');
      if (!b) return;
      try {
        b.dataset.icon ? await AI.setIcon({ icon: b.dataset.icon }) : await AI.resetIcon();
        state.lookChanged = true;
        save();
      } catch (err) {
        alert('アイコンを変えられなかった：' + (err.message || err));
      }
      render();
    };
    // 変えられないときも空にしないで、理由を出す
    const no = msg => { $('#icList').innerHTML = ''; html = ''; $('#icHint').textContent = msg; };
    // 確認に失敗したときも一覧は出す（押して変えられなければ、そのときに理由が出る）
    AI.isAvailable().then(r => r.available === false ? no('このiPhoneではアイコンを変えられないみたい') : render())
      .catch(() => render());
  }
}

/* ===== アイコン欄をアプリ版用にまとめる ===== */
if (window.Capacitor?.isNativePlatform?.()) {
  const box = document.querySelector('#iconBox');
  if (box) {
    // Web版の説明とリンクは隠す（アプリ版の選ぶ欄 #appIconBox は残す）
    [...box.children].forEach(el => {
      if (el.tagName !== 'SUMMARY' && el.id !== 'appIconBox') el.style.display = 'none';
    });
    box.querySelector('summary').textContent = 'アプリのアイコン';
    box.removeAttribute('open');
  }
}

/* ===== テーマとアイコンを「見た目」へ移す ===== */
{
  let tries = 0;
  const move = () => {
    const dlg = document.querySelector('#wallDlg');
    const color = document.querySelector('#sColor');
    const box = document.querySelector('#iconBox');
    if (!dlg || !color || !box) { if (++tries < 25) setTimeout(move, 200); return; }

    // テーマの欄をまるごと移す
    const sec = color.closest('details');
    const hint = [...sec.querySelectorAll('.hint')]
      .find(el => el.textContent.includes('キャンセルすれば元に戻る'));
    if (hint) hint.textContent = '選ぶとすぐ変わって、そのまま保存されるよ';
    sec.classList.add('inWall');
    dlg.append(sec);

    // アイコンはテーマの下に並べる
    box.classList.add('inWall');
    dlg.append(box);

    // 選んだらすぐ保存（ここは設定画面のキャンセルと関係ない）
    const th = () => {
      state.theme = { ...state.theme, color: $('#sColor').value, font: $('#sFont').value };
      applyTheme(state.theme);
      save();
    };
    $('#sColor').addEventListener('change', th);
    $('#sFont').addEventListener('change', th);

    // 開くたびに今のテーマを表示（復元したあとなどにズレないように）
    new MutationObserver(() => {
      if (!dlg.open) return;
      $('#sColor').value = state.theme.color;
      $('#sFont').value = state.theme.font;
    }).observe(dlg, { attributes: true, attributeFilter: ['open'] });
  };
  setTimeout(move, 0);
}

/* ===== 見た目をタブで分ける ===== */
{
  let wantTab = 'bg';
  window.openLook = k => { wantTab = k; openWall(); };

  let tries = 0;
  const setup = () => {
    const dlg = document.querySelector('#wallDlg');
    const theme = dlg?.querySelector('#sColor')?.closest('details');
    const icon = dlg?.querySelector('#iconBox');
    const head = dlg?.querySelector('.dlgHead');
    if (!theme || !icon || !head) { if (++tries < 30) setTimeout(setup, 200); return; }

    // 名前を変える
    if ($('#wallBtn')) $('#wallBtn').innerHTML = '<b>壁紙・文字・アイコン</b><small>背景、カード・文字の色、テーマ、フォント、アイコン</small>';
    const h = head.querySelector('h2, h3, b');
    if (h) h.textContent = '壁紙・文字・アイコン';

    [...document.querySelectorAll('button')]
      .find(b => b.textContent.includes('テーマの色・文字'))?.remove();

    // 見出しが入ってる箱を使う（包まれてても大丈夫なように）
    const box = head.parentElement;
    const bg = document.createElement('div');
    [...box.children].forEach(el => {
      if (el === head || el.contains(theme) || el.contains(icon)) return;
      if (el.matches('form[method="dialog"], menu')) return;
      bg.append(el);
    });
    const tf = document.createElement('div');
    tf.append(theme);
    const ic = document.createElement('div');
    ic.append(icon);
    [theme, icon].forEach(d => { d.open = true; d.classList.add('flat'); });

    // タブ
    const wg = document.createElement('div');
    const panes = [['bg', '背景', bg], ['font', 'テーマ・文字', tf], ['icon', 'アイコン', ic]];
    if (isApp) panes.push(['wg', 'ウィジェット', wg]);
    // Android はアイコンの色を変えられない（iOS の別アイコンだけ）ので、アイコンのタブは出さない
    const noIcon = isApp && !window.Capacitor?.Plugins?.AppIcon;
    const bar = document.createElement('div');
    bar.className = 'lookTabs';
    bar.innerHTML = panes.filter(([k]) => !(noIcon && k === 'icon')).map(([k, n]) => `<button type="button" data-lt="${k}">${n}</button>`).join('');
    panes.forEach(([k, , p]) => { p.className = 'lookPane'; p.dataset.lp = k; });
    head.after(bar, ...panes.map(x => x[2]));

    const show = k => {
      if (noIcon && k === 'icon') k = 'bg';
      bar.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.lt === k));
      panes.forEach(([kk, , p]) => p.hidden = kk !== k);
    };
    bar.onclick = e => {
      const b = e.target.closest('[data-lt]');
      if (b) show(b.dataset.lt);
    };
    show('bg');
    const moveWg = () => {
      if (!isApp) return;
      const box = document.querySelector('.wgBox');
      if (box && box.parentElement !== wg) wg.append(box);
      if (!wg.children.length) wg.innerHTML = '<p class="hint" data-keep>ウィジェットの設定が見つからなかった</p>';
    };
    moveWg();
    new MutationObserver(() => {
      if (!dlg.open) return;
      moveWg();
      show(wantTab); wantTab = 'bg';
    })
      .observe(dlg, { attributes: true, attributeFilter: ['open'] });
  };
  setTimeout(setup, 0);
}

/* ===== 一言日記をメモから切り離す ===== */
{
  const d = $('#diaryInput');
  const memo = d?.closest('section, .card');
  if (memo && !d.closest('#diaryCard')) {
    const h = [...memo.querySelectorAll('h2, h3')].find(el => el.textContent.includes('日記'));
    const card = document.createElement('section');
    card.id = 'diaryCard';
    card.className = memo.className;
    // 見出しから下を全部移す（見出しが見つからなければ入力欄から）
    let n = h || d;
    while (n && n.parentElement !== memo) n = n.parentElement;
    while (n) { const next = n.nextElementSibling; card.append(n); n = next; }
    memo.after(card);
  }
}

/* ===== ToDoリスト（日ごと） ===== */
{
  const todos = () => (state.todos = Array.isArray(state.todos) ? state.todos : []);
  const home = $('#nowCard').parentElement;
  const cardOf = el => { while (el && el.parentElement !== home) el = el.parentElement; return el; };

  // ===== ToDoのアラーム（この端末だけ） =====
  // iOS 26以降・Android は目覚ましと同じアラームで鳴らす（マナーモードでも鳴る）。鳴らせない端末・目覚ましの機能がオフなら通知。Web版は出さない
  const TA = () => (state.todoAlarm && typeof state.todoAlarm === 'object' ? state.todoAlarm : (state.todoAlarm = {}));
  const taMode = () => window.alCanRing?.() ? 'alarm' : LN ? 'notify' : '';
  const hm = ms => { const d = new Date(ms); return `${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}`; };
  const taWhen = ms => (ymd(new Date(ms)) === ymd(new Date()) ? '' : `${md(new Date(ms))} `) + hm(ms);
  const taOn = x => { const at = TA()[x.id]; return !x.done && at > Date.now() ? at : 0; };
  const taList = () => todos().filter(taOn).map(x => ({ x, at: TA()[x.id] }));
  // 目覚まし（GakuAlarm.sync）と通知（syncNotify）が予約に足す分。完了・削除したものは入らないので、そのまま解除される
  window.todoAlItems = () => taMode() !== 'alarm' ? [] : taList().map(({ x, at }) => ({ at, title: x.text, sound: window.alSnd?.() || '', snooze: 5 }));
  window.todoNotifs = () => taMode() !== 'notify' ? [] : taList().map(({ x, at }) => ({ at: new Date(at), title: x.text, body: 'ToDoの時間だよ' }));
  const taBtn = x => {
    const mode = taMode();
    if (x.done || !mode) return '';
    const at = taOn(x), what = mode === 'alarm' ? 'アラーム' : '通知';
    return `<button type="button" class="todoAl${at ? ' on' : ''}" data-todoal="${x.id}" data-ico="${mode === 'alarm' ? 'alarm' : 'bell'}" ` +
      `aria-label="${at ? `${taWhen(at)}に${what}。押すと時間を変える` : `5分後に${what}`}">${at ? taWhen(at) : '5分'}</button>`;
  };

  // 本文とチェックは label（どこを押しても完了）。アラームと削除は label の外なので、押しても完了にならない
  const row = (x, from, tag) =>
    `<li class="todoRow"><label><input type="checkbox" data-todo="${x.id}" ${x.done ? 'checked' : ''}>` +
    (tag ? '<span class="tag">ToDo</span>' : '') +
    `<span class="${x.done ? 'done' : ''}">${esc(x.text)}</span>` +
    (from ? ` <small class="muted">${md(parseYmd(x.date))}から</small>` : '') +
    `</label>${taBtn(x)}<button type="button" class="x" data-tododel="${x.id}" aria-label="削除">×</button></li>`;

  // 今日タブのカード（メモの上）
  const card = document.createElement('section');
  card.id = 'todoCard';
  card.className = $('#packCard').className;
  card.innerHTML = '<h2>ToDo</h2><ul class="todoList" id="todoList"></ul>' +
    '<div class="todoAdd"><input id="todoIn" maxlength="60" placeholder="今日やること">' +
    '<button type="button" id="todoBtn">追加</button></div>';
  const memo = cardOf($('#noteList'));
  if (memo) memo.before(card); else home.append(card);

  window.renderTodo = () => {
    const k = todayStr();
    const left = todos().filter(x => !x.done && x.date < k).sort((a, b) => a.date < b.date ? -1 : 1);
    const now = todos().filter(x => x.date === k);
    $('#todoList').innerHTML = left.map(x => row(x, true)).join('') + now.map(x => row(x)).join('')
      || '<li class="muted">なし</li>';
  };

  const add = (date, inp) => {
    const text = inp.value.trim().slice(0, 60);
    if (!text) return;
    todos().push({ id: uid(), date, text, done: false });
    inp.value = '';
    save();
    redraw();
  };
  const redraw = () => {
    renderTodo();
    try { renderDay(); } catch {}
  };

  $('#todoBtn').onclick = () => add(todayStr(), $('#todoIn'));
  $('#todoIn').onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); add(todayStr(), $('#todoIn')); } };

  // チェックと削除（今日とカレンダー共通）
  document.addEventListener('change', e => {
    const id = e.target.dataset?.todo;
    if (!id) return;
    const x = todos().find(t => t.id === id);
    if (!x) return;
    x.done = e.target.checked;
    save();
    redraw();
  });
  // 削除：アラームのボタンが隣にあるので、押し間違えても戻せるように
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-tododel]');
    if (!b) return;
    const id = b.dataset.tododel, x = todos().find(t => t.id === id);
    withUndo(`「${(x?.text || 'ToDo').slice(0, 14)}」を消したよ`, () => {
      state.todos = todos().filter(t => t.id !== id);
      delete TA()[id];
    });
    redraw();
  });

  // アラーム：1回押すと5分後。もう決まってるときは時間を選ぶ画面。長押しでも時間を選べる
  const taDlg = document.createElement('dialog');
  taDlg.id = 'todoAlDlg';
  taDlg.innerHTML = '<div class="dlg"><div class="dlgHead"><h2 tabindex="-1" autofocus id="taHead">アラーム</h2>' +
    '<button type="button" class="x big" data-taclose aria-label="閉じる">×</button></div>' +
    '<p class="taText" id="taText"></p><p class="hint" id="taNow"></p>' +
    '<div class="taQuick">' + [5, 10, 30, 60].map(m => `<button type="button" data-tamin="${m}">${m < 60 ? m + '分後' : '1時間後'}</button>`).join('') + '</div>' +
    '<div class="row taAtRow"><input type="time" id="taTime" aria-label="知らせる時刻"><button type="button" id="taAt">この時刻に</button></div>' +
    '<p class="hint" id="taWhy"></p>' +
    '<div class="row end"><button type="button" class="danger" id="taOff">取り消す</button></div></div>';
  document.body.append(taDlg);
  let taId = '';
  function taPick(id) {
    const x = todos().find(t => t.id === id);
    if (!x) return;
    taId = id;
    const mode = taMode(), at = taOn(x);
    $('#taHead').textContent = mode === 'alarm' ? 'アラーム' : '通知';
    $('#taText').textContent = x.text;
    $('#taNow').textContent = at ? `${taWhen(at)}に${mode === 'alarm' ? '鳴る' : '知らせる'}よ` : 'いつ知らせる？';
    $('#taOff').hidden = !at;
    const d = new Date(at || Date.now() + 30 * 60000);
    $('#taTime').value = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
    // アラームにできないときは、なぜ通知なのか
    $('#taWhy').textContent = mode === 'alarm' ? 'マナーモードでも鳴るよ。鳴ったら「スヌーズ」で5分後にもう一度'
      : !featOn('alarm') ? '目覚ましの機能がオフなので、通知で知らせるよ（マナーモードだと音は出ない）'
      : 'この端末ではアラームを使えないので、通知で知らせるよ（マナーモードだと音は出ない）';
    if (!taDlg.open) taDlg.showModal();
  }
  const taPerm = async () => {
    try { if ((await LN.checkPermissions()).display === 'granted') return true; } catch { }
    return askPerm();
  };
  async function taSet(id, at) {
    const x = todos().find(t => t.id === id);
    if (!x) return;
    const mode = taMode();
    if (!(mode === 'alarm' ? await window.alAsk?.() : mode === 'notify' ? await taPerm() : false)) return;
    TA()[id] = at;
    save();
    redraw();
    toast(`${taWhen(at)}に${mode === 'alarm' ? '鳴る' : '知らせる'}よ`, () => taPick(id), '時間を変える');
  }
  let taLong = false, taTimer = 0;
  document.addEventListener('pointerdown', e => {
    const b = e.target.closest('[data-todoal]');
    if (!b) return;
    taLong = false;
    clearTimeout(taTimer);
    taTimer = setTimeout(() => { taLong = true; taPick(b.dataset.todoal); }, 550);
  });
  for (const t of ['pointerup', 'pointercancel']) document.addEventListener(t, () => clearTimeout(taTimer));
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-todoal]');
    if (!b) return;
    if (taLong) { taLong = false; return; } // 長押しで画面を開いたあとの「離した」は無視
    const id = b.dataset.todoal;
    if (TA()[id] > Date.now()) return taPick(id);
    taSet(id, Date.now() + 5 * 60000);
  });
  taDlg.addEventListener('click', e => {
    if (e.target.closest('[data-taclose]') || e.target === taDlg) return taDlg.close();
    const m = e.target.closest('[data-tamin]')?.dataset.tamin;
    if (m) { taDlg.close(); return taSet(taId, Date.now() + m * 60000); }
    if (e.target.id === 'taAt') {
      const v = $('#taTime').value;
      if (!/^\d{2}:\d{2}$/.test(v)) return toast('時刻を入れてね');
      const d = new Date(); d.setHours(+v.slice(0, 2), +v.slice(3), 0, 0);
      if (d <= new Date()) d.setDate(d.getDate() + 1); // 過ぎた時刻なら明日
      taDlg.close();
      return taSet(taId, d.getTime());
    }
    if (e.target.id === 'taOff') {
      delete TA()[taId];
      save(); redraw(); taDlg.close();
      toast('取り消したよ');
    }
  });

  // 鳴ったあと：アプリを開いたら「終わった？」（アラームの画面からは完了にできないので）
  const askDlg = document.createElement('dialog');
  askDlg.id = 'todoAlAsk';
  askDlg.innerHTML = '<div class="dlg"><div class="dlgHead"><h2 tabindex="-1" autofocus>ToDoの時間だよ</h2>' +
    '<button type="button" class="x big" data-taclose aria-label="閉じる">×</button></div>' +
    '<ul id="taAskList" class="taAskList"></ul><div class="row end"><button type="button" data-taclose>あとで</button></div></div>';
  document.body.append(askDlg);
  function taCheck() {
    if (!state || document.hidden) return;
    const now = Date.now(), hits = [];
    let changed = false;
    for (const [id, at] of Object.entries(TA())) {
      if (at > now) continue;
      const x = todos().find(t => t.id === id);
      if (x && !x.done && now - at < 12 * 3600e3) hits.push({ x, at });
      delete TA()[id];
      changed = true;
    }
    if (changed) { save(); redraw(); }
    if (!hits.length) return;
    $('#taAskList').innerHTML = hits.map(({ x, at }) => `<li><span class="taAskText">${esc(x.text)} <small class="muted">${taWhen(at)}</small></span>` +
      `<span class="taAskBtns"><button type="button" class="primary" data-tadone="${x.id}">完了</button>` +
      `<button type="button" data-taagain="${x.id}">5分後にもう一度</button></span></li>`).join('');
    if (!askDlg.open) askDlg.showModal();
  }
  askDlg.addEventListener('click', e => {
    if (e.target.closest('[data-taclose]') || e.target === askDlg) return askDlg.close();
    const done = e.target.closest('[data-tadone]')?.dataset.tadone, again = e.target.closest('[data-taagain]')?.dataset.taagain;
    const id = done || again;
    if (!id) return;
    e.target.closest('li')?.remove();
    if (!$('#taAskList').children.length) askDlg.close();
    if (done) {
      const x = todos().find(t => t.id === done);
      if (x) { x.done = true; save(); redraw(); toast(`「${x.text.slice(0, 14)}」を完了にしたよ`); }
    } else taSet(again, Date.now() + 5 * 60000);
  });
  // ほかの画面（最初の質問・お知らせ）が開いてるときは待つ
  const taTick = () => { if (!document.querySelector('dialog[open]')) taCheck(); };
  document.addEventListener('visibilitychange', () => { if (!document.hidden) setTimeout(taTick, 600); });
  setInterval(taTick, 20000);
  setTimeout(taTick, 1500);

  // カレンダーの日付にも出す
  $('#dayList').insertAdjacentHTML('afterend',
    '<div id="dayTodo"><input id="dayTodoIn" maxlength="60" placeholder="この日のToDo" aria-label="この日のToDo">' +
    '<div class="ctBtns"><button type="button" id="dayTodoBtn" class="primary">ToDoを追加</button></div></div>');
  $('#dayTodoBtn').onclick = () => add(calSel, $('#dayTodoIn'));
  $('#dayTodoIn').onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); add(calSel, $('#dayTodoIn')); } };

  const rd0 = renderDay;
  renderDay = function () {
    rd0.apply(this, arguments);
    const mine = featOn('todo') ? todos().filter(x => x.date === calSel) : [];
    if (!mine.length) return;
    const list = $('#dayList');
    list.querySelector(':scope > li.muted:only-child')?.remove();
    list.insertAdjacentHTML('beforeend', mine.map(x => row(x, false, true)).join(''));
  };

  // 今日の画面を描き直すときに一緒に出す
  const rn0 = renderNotes;
  renderNotes = function () { rn0.apply(this, arguments); renderTodo(); };

  setTimeout(() => {
    // 終わってから30日たったものは片づける
    const old = ymd(addDays(new Date(), -30));
    state.todos = todos().filter(x => !(x.done && x.date < old));
    renderTodo();
  }, 0);
}

/* ===== 今日に出すものを選ぶ ===== */
{
  const home = $('#nowCard').parentElement;
  const NAMES = { nowCard: '次の授業・今日の流れ', todoCard: 'ToDo', packCard: '持ち物', taskCard: '課題', diaryCard: '一言日記', tmrBox: '明日の予定', agendaHome: 'この先の予定を見る（ボタン）',
    talkCard: '💬 締切トーク', moodCard: '☔ やる気天気予報' };
  const hide = () => (state.homeHide = Array.isArray(state.homeHide) ? state.homeHide : []);
  const keyOf = el => el.id || el.dataset.hk ||
    (el.dataset.hk = 'h-' + (el.querySelector('h2, h3, summary')?.textContent.trim().slice(0, 12) || ''));
  const nameOf = el => NAMES[el.id] || el.querySelector('h2, h3, summary')?.textContent.trim().slice(0, 20) || '';
  const cards = () => [...home.children].filter(el =>
    el.id !== 'homeEdit' && el.tagName !== 'DIALOG' && el.tagName !== 'SCRIPT' && keyOf(el) !== 'h-');

  const apply = () => cards().forEach(el => el.hidden = hide().includes(keyOf(el)));

  const dlg = document.createElement('dialog');
  dlg.id = 'homeDlg';
  dlg.innerHTML = '<div class="dlgHead"><h2>今日の画面に表示するもの</h2>' +
    '<button type="button" class="x big" id="homeX" aria-label="閉じる">×</button></div>' +
    '<ul class="homePick" id="homePick"></ul>' +
    '<p class="hint">外したものは消えないよ。ここでいつでも戻せる</p>';
  document.body.append(dlg);
  $('#homeX').onclick = () => dlg.close();

  // 設定でオフにした機能のカードは、選ぶ一覧にも出さない
  const FEAT_CARD = { diaryCard: 'diary', todoCard: 'todo', noteCard: 'memo', habitCard: 'habit', packCard: 'grid' };
  window.openHomePick = () => {
    // おせっかい機能のカードは、その機能がオンのときだけ
    const FUN_CARD = { talkCard: 'line', moodCard: 'mood' };
    $('#homePick').innerHTML = cards().filter(el => (!FEAT_CARD[el.id] || featOn(FEAT_CARD[el.id])) && (!FUN_CARD[el.id] || state.fun?.[FUN_CARD[el.id]])).map(el =>
      `<li><label><input type="checkbox" data-hp="${esc(keyOf(el))}" ${hide().includes(keyOf(el)) ? '' : 'checked'}>` +
      `${esc(nameOf(el))}</label></li>`).join('');
    dlg.showModal();
  };
  $('#homePick').addEventListener('change', e => {
    const k = e.target.dataset.hp;
    if (!k) return;
    state.homeHide = hide().filter(x => x !== k);
    if (!e.target.checked) state.homeHide.push(k);
    save();
    apply();
    renderAll(); // 締切トーク・やる気天気予報は中身があるときだけ出すので、描き直して決め直す
  });

  home.insertAdjacentHTML('beforeend', '<button type="button" id="homeEdit">✎ 表示するものを選ぶ</button>');
  $('#homeEdit').onclick = () => openHomePick();

  if (typeof FEATURES !== 'undefined' && !FEATURES.some(f => f.id === 'homePick')) FEATURES.push({
    id: 'homePick', name: '今日の画面に表示するもの', where: '今日 → 一番下の「表示するものを選ぶ」',
    desc: '今日の画面に出す項目を選ぶ。使わないものは隠せる',
    kw: '今日 表示 非表示 隠す 消す カスタマイズ ToDo', go: () => openHomePick()
  });

  setTimeout(apply, 0);
}

/* ===== 授業のミニノート ===== */
{
  // 写真の置き場（IndexedDB）
  const db = new Promise((ok, ng) => {
    const r = indexedDB.open('gakulogNotes', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('img');
    r.onsuccess = () => ok(r.result);
    r.onerror = () => ng(r.error);
  });
  const tx = async (mode, fn) => {
    const d = await db;
    return new Promise((ok, ng) => {
      const t = d.transaction('img', mode);
      const req = fn(t.objectStore('img'));
      t.oncomplete = () => ok(req.result);
      t.onerror = () => ng(t.error);
    });
  };
  const pPut = (k, b) => tx('readwrite', s => s.put(b, k));
  const pGet0 = k => tx('readonly', s => s.get(k));
  // 手元になければ、同期してるドライブから取ってきて置いておく（PC・2台目の端末）
  const pGet = async k => {
    const b = await pGet0(k);
    if (b) return b;
    const r = await window.gdPic?.(k).catch(() => null);
    if (r) await pPut(k, r).catch(() => {});
    return r || undefined;
  };
  window.mnGetPic = pGet; // 試験前の見返しでも写真を読む
  const pDel = k => tx('readwrite', s => s.delete(k));
  window.mnLocalPic = pGet0; // 同期で送るとき用（ドライブには取りに行かない）
  window.mnPutPic = pPut;
  window.mnDelPic = pDel;

  const notes = c => (c.notes = Array.isArray(c.notes) ? c.notes : []);
  // その授業の今日のノート（いちばん後ろの続き・同じなら後で書いた方）
  const todayNote = c => notes(c).filter(n => n.date === todayStr()).reduce((a, n) => !a || (n.cont || 1) >= (a.cont || 1) ? n : a, null);
  const nextDate = c => {
    if (!courses().includes(c)) return null; // ほかの学期・ほかの端末の授業
    const k = todayStr();
    const d = occurrencesAhead(c, 8).find(x => ymd(x) > k);
    return d ? ymd(d) : null;
  };

  // 授業の画面に欄を足す（「先生の一言」の下）
  const box = document.createElement('div');
  box.id = 'mnBox';
  box.innerHTML = '<h3>ミニノート</h3><ul class="mnList" id="mnList"></ul>' +
    '<button type="button" id="mnNew">＋ ノートを書く</button>';
  let a = $('#memoAdd');
  while (a.parentElement && !a.parentElement.contains($('#memoList'))) a = a.parentElement;
  a.after(box);

  const renderMn = () => {
    const c = cur();
    if (!c) return;
    const k = todayStr();
    // 新しい日が上。同じ日は1冊目→続きの順
    $('#mnList').innerHTML = notes(c).slice().sort((x, y) => y.date.localeCompare(x.date) || (x.cont || 1) - (y.cont || 1)).map(n =>
      `<li data-mn="${n.id}"><span class="memo-date">${md(parseYmd(n.date))}${n.cont ? '（続き）' : ''}</span>` +
      (n.until && n.until >= k ? '<span class="tag next">次回に表示</span>' : '') +
      (n.pics.length ? ` <small data-ico="camera">${n.pics.length}</small>` : '') +
      `<div class="mnText">${esc(n.text) || '（写真だけ）'}</div></li>`).join('')
      || '<li class="muted">なし</li>';
    $('#mnNew').textContent = todayNote(c) ? '今日のノートを開く' : '＋ ノートを書く';
  };
  const rd0 = renderDetail;
  renderDetail = function () { rd0.apply(this, arguments); renderMn(); };

  // 書く画面
  const dlg = document.createElement('dialog');
  dlg.id = 'mnDlg';
  dlg.innerHTML = '<div class="dlgHead"><h2>ミニノート</h2>' +
    '<button type="button" class="x big" id="mnX" aria-label="閉じる">×</button></div>' +
    '<p class="mnToday" id="mnToday" hidden><span>今日のノートの続きだよ</span><button type="button" class="more" id="mnFresh">別のノートにする</button></p>' +
    '<textarea id="mnText" maxlength="2000" rows="8" placeholder="次回の自分へ。範囲、先生が言ってたこと、気づいたこと…"></textarea>' +
    '<div class="mnPics" id="mnPics"></div>' +
    '<div class="mnAdds"><label class="mnAddPic" data-ico="camera">写真を足す<input type="file" id="mnFile" accept="image/*" multiple hidden></label>' +
    '<label class="mnAddPic" data-ico="doc">紙をスキャン<input type="file" id="mnScan" accept="image/*" capture="environment" hidden></label></div>' +
    '<p class="hint mnAddHint">写真は4枚まで。スキャンは、紙やプリントをまっすぐにして白くするよ</p>' +
    '<label class="mnChk"><input type="checkbox" id="mnNext"> 次の授業で見せる</label>' +
    '<div class="mnBtns"><button type="button" id="mnDel">削除</button>' +
    '<button type="button" id="mnSave" class="primary">保存</button></div>';
  document.body.append(dlg);

  let ed = null; // { note, pics: [{ key, url }], added: [], removed: [] }
  const urls = [];
  const drawPics = () => {
    $('#mnPics').innerHTML = ed.pics.map((p, i) =>
      `<div class="mnPic"><img src="${p.url}" alt="" data-mnview="${i}">` +
      `<button type="button" class="x" data-mnrm="${i}" aria-label="外す">×</button>` +
      `<button type="button" class="mnEdit" data-mned="${i}" aria-label="編集">✎</button></div>`).join('') +
      (ed.pics.length ? '<p class="hint mnPicHint">写真の ✎ で、切り取り・回転・スキャン・くっきりができるよ</p>' : '');
  };
  // c：どの授業のノートか（ミニノート一覧から開くときは、ほかの学期・ほかの端末の授業のこともある）
  // ノートなしで開いたら、今日のノートがあればそれを開く（授業中に閉じても増えない）。fresh：必ず新しく
  const open = async (note, c = cur(), fresh = false) => {
    const again = !note && !fresh && c ? todayNote(c) : null;
    if (again) note = again;
    const isNew = !note;
    note ||= { id: uid(), date: todayStr(), text: '', pics: [], until: nextDate(c) };
    ed = { note, isNew, c, pics: [], added: [], removed: [] };
    for (const key of note.pics) {
      const b = await pGet(key).catch(() => null);
      if (!b) continue;
      const url = URL.createObjectURL(b);
      urls.push(url);
      ed.pics.push({ key, url });
    }
    $('#mnText').value = note.text;
    $('#mnNext').checked = !!note.until;
    setWhy($('#mnNext'), !note.until && !nextDate(c) && 'この先の授業が見つからないので「次回も」にできないよ');
    $('#mnDel').hidden = isNew;
    $('#mnToday').hidden = !again;
    drawPics();
    dlg.showModal();
  };
  const close = async saved => {
    if (!saved) for (const k of ed.added) await pDel(k).catch(() => {});
    urls.splice(0).forEach(u => URL.revokeObjectURL(u));
    ed = null;
    dlg.close();
  };

  window.mnOpen = open;
  const done = () => {
    try { renderDetail(); } catch {}
    try { renderNow(); } catch {}
    document.dispatchEvent(new Event('mn-changed'));
  };
  $('#mnNew').onclick = () => open();
  $('#mnList').onclick = e => {
    const li = e.target.closest('[data-mn]');
    const n = li && notes(cur()).find(x => x.id === li.dataset.mn);
    if (n) open(n);
  };
  $('#mnX').onclick = () => close(false);
  $('#mnFresh').onclick = async () => {
    const c = ed.c;
    const n = ed.note, changed = $('#mnText').value.trim() !== n.text || ed.added.length || ed.removed.length;
    if (changed) await $('#mnSave').onclick(); else await close(false);
    if (!ed) open(null, c, true); // 空にして保存できなかったときは、そのまま
  };
  dlg.addEventListener('cancel', e => { e.preventDefault(); close(false); });

  // 撮った・選んだ写真を入れる（すぐ編集する設定なら1枚ずつ編集の画面。スキャンは四隅を合わせる画面）
  const addPic = async b => {
    const key = 'n-' + uid();
    await pPut(key, b);
    const url = URL.createObjectURL(b);
    urls.push(url);
    ed.pics.push({ key, url });
    ed.added.push(key);
  };
  const addFiles = async (e, scan) => {
    const all = [...e.target.files], fs = all.slice(0, Math.max(0, 4 - ed.pics.length));
    e.target.value = '';
    for (const f of fs) {
      try {
        const b = await window.snapPhoto(f, scan);
        if (!ed) return;
        await addPic(b);
      } catch (err) {
        console.warn('mini note', err);
        alert('写真を読み込めなかった');
      }
    }
    if (fs.length < all.length) toast?.('写真は4枚までだよ');
    drawPics();
  };
  $('#mnFile').onchange = e => addFiles(e, false);
  $('#mnScan').onchange = e => addFiles(e, true);

  // アプリ版の「紙をスキャン」：iPhone・Android のスキャナー（メモアプリのスキャンと同じ、カメラの画面で紙を自動で囲んで撮る）
  // 使えなかったら（Google Play 開発者サービスがない Android など）、ふつうのカメラ＋四隅を合わせる画面にする
  let nScan = window.Capacitor?.isNativePlatform?.() ? window.Capacitor?.Plugins?.GakuScan || null : null;
  $('#mnScan').closest('label').addEventListener('click', async e => {
    if (!nScan || !ed) return;
    e.preventDefault();
    const left = 4 - ed.pics.length;
    if (left <= 0) return toast?.('写真は4枚までだよ');
    let r;
    try { r = await nScan.scan({ max: left }); }
    catch (err) {
      console.warn('scanner', err);
      nScan = null;
      toast?.('スキャナーが使えなかったから、カメラで撮ってね。撮ったら四隅を合わせられるよ');
      $('#mnScan').click();
      return;
    }
    if (r?.cancelled || !ed) return;
    const imgs = (r?.images || []).slice(0, left);
    for (const b64 of imgs) {
      try {
        const bin = Uint8Array.from(atob(b64), c => c.charCodeAt(0));
        await addPic(new Blob([bin], { type: 'image/jpeg' }));
      } catch (err) { console.warn('scanner', err); }
    }
    if (r?.dropped || (r?.images || []).length > imgs.length) toast?.('写真は4枚までだから、多い分は入れなかったよ');
    else if (imgs.length) toast?.(`スキャンした${imgs.length}枚を入れたよ。✎ で切り取り・回転もできるよ`);
    drawPics();
  });
  $('#mnPics').onclick = async e => {
    // 写真を編集：新しい写真として入れて、前の写真はノートを保存したら消す（保存しなければ元のまま）
    const edt = e.target.closest('[data-mned]');
    if (edt) {
      const i = +edt.dataset.mned, p = ed.pics[i];
      const b = p && await pGet(p.key).catch(() => null);
      if (!b) return alert('写真が読めなかった');
      const out = await window.editPhoto(b).catch(() => null);
      if (!out || !ed) return;
      const key = 'n-' + uid();
      await pPut(key, out);
      const url = URL.createObjectURL(out);
      urls.push(url);
      if (ed.added.includes(p.key)) { ed.added = ed.added.filter(k => k !== p.key); pDel(p.key).catch(() => {}); }
      else ed.removed.push(p.key);
      ed.added.push(key);
      ed.pics[i] = { key, url };
      drawPics();
      return;
    }
    const rm = e.target.closest('[data-mnrm]');
    if (rm) {
      const [p] = ed.pics.splice(+rm.dataset.mnrm, 1);
      ed.removed.push(p.key);
      drawPics();
      return;
    }
    const v = e.target.closest('[data-mnview]');
    if (v) window.open(v.src, '_blank');
  };

  $('#mnSave').onclick = async () => {
    const c = ed.c;
    const text = $('#mnText').value.trim().slice(0, 2000);
    if (!text && !ed.pics.length) { alert('何か書くか、写真を入れてね'); return; }
    const n = ed.note;
    n.text = text;
    n.pics = ed.pics.map(p => p.key);
    n.until = $('#mnNext').checked ? (n.until || nextDate(c)) : null;
    if (ed.isNew) notes(c).push(n);
    for (const k of ed.removed) await pDel(k).catch(() => {});
    save();
    await close(true);
    done();
  };
  $('#mnDel').onclick = async () => {
    if (!confirm('このノートを消す？')) return;
    const c = ed.c;
    for (const k of ed.note.pics.concat(ed.added)) await pDel(k).catch(() => {});
    c.notes = notes(c).filter(x => x.id !== ed.note.id);
    save();
    await close(true);
    done();
  };

  // 次の授業の行に「📒」を出す
  const cl0 = courseLine;
  courseLine = function (x) {
    const html = cl0.apply(this, arguments);
    const k = ymd(x.start);
    const n = (x.c.notes || []).filter(n => n.until && n.date < k && k <= n.until)
      .sort((a, b) => b.date.localeCompare(a.date))[0];
    if (!n) return html;
    const line = (n.text.split('\n')[0] || '写真あり').slice(0, 40);
    return html.replace(/<\/div>$/, `<div class="nc-note" data-ico="note">${esc(line)}</div></div>`);
  };

  // 今日画面の「📷 板書を撮る」：カメラで撮って、その授業の今日のノートに入れる
  // 1冊4枚まで。いっぱいなら同じ日の「続き」のノートを作る（cont: 2, 3, …）
  const MN_MAX = 4;
  const camIn = document.createElement('input');
  camIn.type = 'file';
  camIn.id = 'camIn';
  camIn.accept = 'image/*';
  camIn.setAttribute('capture', 'environment');
  camIn.hidden = true;
  document.body.append(camIn);
  let camFor = null;
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-cam]');
    if (!b) return;
    camFor = b.dataset.cam;
    camIn.value = '';
    camIn.click();
  });
  const addSnaps = async (c, files) => {
    const k = todayStr();
    let n = null;
    for (const f of files) {
      const b = await window.snapPhoto(f);
      const key = 'n-' + uid();
      await pPut(key, b);
      const day = notes(c).filter(x => x.date === k).sort((x, y) => (x.cont || 1) - (y.cont || 1));
      n = day.find(x => x.pics.length < MN_MAX);
      if (!n) {
        // 手で書いた今日のノートがあればそこから埋めて、いっぱいなら「続き」
        n = { id: uid(), date: k, text: '', pics: [], until: nextDate(c), ...(day.length && { cont: day.length + 1 }) };
        notes(c).push(n);
      }
      n.pics.push(key);
    }
    save();
    return n;
  };
  camIn.onchange = async () => {
    const c = findCourse(camFor), files = [...camIn.files];
    camIn.value = '';
    if (!c || !files.length) return;
    try {
      const n = await addSnaps(c, files);
      try { renderNow(); } catch {}
      toast(`${nm(c)} ${md(parseYmd(n.date))}${n.cont ? '（続き）' : ''}のノートに保存したよ（${n.pics.length}/${MN_MAX}枚）`,
        () => { openCourse(c.id); open(n); }, '開く');
    } catch (err) {
      console.warn('camera note', err);
      alert('写真を保存できなかった。空き容量を確認して、もう一回ためしてね');
    }
  };

  if (typeof FEATURES !== 'undefined' && !FEATURES.some(f => f.id === 'miniNote')) FEATURES.push({
    id: 'miniNote', name: 'ミニノート', where: '授業の画面 → 先生の一言の下',
    desc: '次回の自分へのメモを写真つきで残す。次の授業の行にも出せる',
    kw: 'ノート メモ 写真 次回 引き継ぎ 板書', go: () => {}
  });
}

/* ===== 機能の紹介（チュートリアル） ===== */
{
  const native = !!window.Capacitor?.isNativePlatform?.();
  const tryGo = fn => () => { try { fn(); } catch (e) { console.warn('tour', e); } };
  const CARDS = [
    { e: 'smile', t: 'がくログへようこそ', d: 'できることをざっくり紹介するね。1分くらい。気になるものは「やってみる」で、その場所へ飛べるよ。閉じたら続きから再開するよ' },
    { e: 'calendar', t: '時間割と授業', grid: 1, d: '授業を押すと、欠席の記録、オンデマの回、先生の一言、ミニノート（写真つきメモ）が使えるよ。ミニノートでは、プリントや板書を「紙をスキャン」でまっすぐ白くして残せる' },
    { e: 'task', t: 'ひとことで追加', d: '「明日19時 飲み会」「11/10 統計 書類提出」「毎週火曜 18-22 バイト」みたいに1行書くだけで、予定・課題・ToDoに振り分けて入れるよ。今日の画面のいちばん上と＋ボタンから', go: () => window.openQa?.() },
    { e: 'camera', t: '写真で読み取る', feat: ['ai'], d: 'シフト表、時間割、給与明細、シラバス、手帳やLINE・メールのスクショの予定を、撮るだけで登録できる。' +
      (PROVIDERS.gaku ? 'キーなしの「がくログのAI」ですぐ使えるよ（1日5回）' : 'AIのキーを入れると使えるよ'), go: () => openPhoto(PROVIDERS.gaku && hasKey() ? 'pick' : 'guide') },
    { e: 'diary', t: '一言日記と今日の気分', feat: ['diary'], d: '今日の画面で、一言日記と今日の気分（顔のアイコン）を残せる。カレンダーにも顔が出て、月ごとに見返せるよ', go: () => { showTab('today'); setTimeout(() => $('#moodRow')?.scrollIntoView({ block: 'center' }), 80); } },
    { e: 'sun', t: '今日の画面', d: '次の授業、ToDo、持ち物、課題がまとまってる。いらないものは一番下のボタンで隠せるよ', go: () => openHomePick() },
    { e: 'wallet', t: 'バイトと収入', feat: ['job'], d: 'バイトの予定を入れると、月ごとの収入を円グラフで見られる。シフトはカレンダーからも取り込めるよ' },
    { e: 'alarm', t: 'アラーム', app: 1, feat: ['alarm'], d: '「1限の日は7時」「このバイトが朝からある日は6時」みたいに、予定に合わせて鳴らせるよ。上の目覚ましのボタンから', go: () => $('#alHead').click() },
    { e: 'bell', t: '通知とウィジェット', app: 1, d: `前の日に持ち物や締め切りを知らせてくれる。ホーム画面${window.Capacitor?.getPlatform?.() === 'ios' ? 'とロック画面' : ''}にはウィジェットも置けるよ`, go: () => goSet('#nOn') },
    { e: 'group', t: '友達と共有', feat: ['share', 'group'], d: '時間割はQRコードで交換できて、空きコマが合う時間もわかる。共有グループで予定も一緒に見られるよ', go: () => openTermDlg('shareSec') },
    { e: 'palette', t: '見た目', d: '壁紙、テーマの色、フォント、アイコンの色を変えられるよ', go: () => openLook('bg') },
    { e: 'link', t: 'Googleで同期', when: () => !$('#setSync')?.hidden, d: 'Googleでログインすると、スマホとPC（ブラウザ版）で同じデータを使える。データはあなたのGoogleドライブにだけ置かれるよ。設定 → Googleで同期 から', go: () => goSet('#syncBody') },
    { e: 'save', t: 'バックアップ', d: '機種変更の前は「書き出し」しておいてね。新しいほうで「復元」すれば元どおり。Googleで同期してれば、新しいほうでログインするだけでもOK', go: () => goSet('#exportBtn') },
    { e: 'search', t: '困ったら', d: '「その他」の「機能をさがす」で、やりたいことから場所を探せる。この紹介も「その他」の「機能の紹介」からまた見られるよ', go: () => $('#helpBtn').click() }
  ];
  // feat：その中のどれかがオンなら出す
  const list = () => CARDS.filter(c => (!c.app || native) && (!c.grid || state.useGrid) && (!c.feat || c.feat.some(featOn)) && (!c.when || c.when()));

  const dlg = document.createElement('dialog');
  dlg.id = 'tourDlg';
  dlg.innerHTML = '<div class="tourTop"><span id="tourNo"></span>' +
    '<button type="button" id="tourAll">全部スキップ</button></div>' +
    '<div class="tourBody"><div class="tourE" id="tourE"></div><h2 id="tourT"></h2><p id="tourD"></p></div>' +
    '<div class="tourDots" id="tourDots"></div>' +
    '<div class="tourBtns"><button type="button" id="tourPrev">‹ 前へ</button>' +
    '<button type="button" id="tourGo" class="primary">やってみる</button>' +
    '<button type="button" id="tourNext">スキップ ›</button></div>';
  document.body.append(dlg);

  let i = 0;
  let watch = 0;
  const stopWatch = () => { clearInterval(watch); $('#tourPill')?.remove(); };
  const done = () => {
    stopWatch();
    state.tourDone = true;
    delete state.tourAt;
    save();
  };
  const draw = () => {
    const cs = list();
    const c = cs[i];
    $('#tourNo').textContent = `${i + 1} / ${cs.length}`;
    $('#tourE').dataset.ico = c.e;
    $('#tourT').textContent = c.t;
    $('#tourD').textContent = c.d;
    $('#tourDots').innerHTML = cs.map((_, k) => `<i class="${k === i ? 'on' : ''}"></i>`).join('');
    $('#tourPrev').style.visibility = i ? 'visible' : 'hidden';
    $('#tourGo').hidden = !c.go;
    const last = i === cs.length - 1;
    $('#tourNext').textContent = last ? 'おわり' : c.go ? 'スキップ ›' : '次へ ›';
    $('#tourAll').style.visibility = last ? 'hidden' : 'visible';
  };
  window.openTour = (from = 0) => {
    stopWatch();
    i = Math.max(0, Math.min(from, list().length - 1));
    draw();
    dlg.showModal();
  };

  // 「やってみる」で離れたときは一時停止
  const resume = () => openTour(state.tourAt || 0);
  const pause = back => {
    if (back >= list().length) { done(); return; }
    state.tourAt = back;
    save();
    if (!$('#tourPill')) {
      const p = document.createElement('div');
      p.id = 'tourPill';
      p.innerHTML = '<button type="button" id="tourResume">紹介の続きへ</button>' +
        '<button type="button" class="x" id="tourQuit" aria-label="紹介をやめる">×</button>';
      document.body.append(p);
      $('#tourResume').onclick = resume;
      $('#tourQuit').onclick = done;
    }
    // 開いた画面を全部閉じたら、自動で続きを出す
    let seen = false, n = 0;
    clearInterval(watch);
    watch = setInterval(() => {
      const open = [...document.querySelectorAll('dialog[open]')].some(d => d !== dlg);
      if (open) seen = true;
      else if (seen) resume();
      if (++n > 1200) clearInterval(watch);
    }, 500);
  };

  $('#tourPrev').onclick = () => { if (i > 0) { i--; draw(); } };
  $('#tourNext').onclick = () => {
    if (i < list().length - 1) { i++; draw(); return; }
    done(); dlg.close();
  };
  $('#tourAll').onclick = () => { done(); dlg.close(); };
  $('#tourGo').onclick = () => {
    const c = list()[i];
    dlg.close();
    pause(i + 1);
    setTimeout(tryGo(c.go), 50);
  };
  dlg.addEventListener('cancel', () => done());

  // 「その他」に置く
  setTimeout(() => {
    const help = $('#helpBtn');
    if (!help || $('#tourBtn')) return;
    const b = document.createElement('button');
    b.type = 'button';
    b.id = 'tourBtn';
    b.className = help.className;
    b.innerHTML = '<b>機能の紹介</b><small>がくログでできることを、ざっくり見る</small>';
    b.onclick = () => openTour();
    help.before(b);
  }, 0);

  if (typeof FEATURES !== 'undefined' && !FEATURES.some(f => f.id === 'tour')) FEATURES.push({
    id: 'tour', name: '機能の紹介', where: 'その他',
    desc: 'がくログでできることを、カードでざっくり紹介する',
    kw: 'チュートリアル 使い方 紹介 説明 はじめて ヘルプ', go: () => openTour()
  });

  // 初めてのとき・途中でやめたときは自動で出す（ほかの画面が開いてたら待つ）
  let wait = 0;
  const auto = () => {
    if (state.tourDone) return;
    if (!state.onboarded) { setTimeout(auto, 1500); return; } // 初めの質問に答え終わってから
    if (document.querySelector('dialog[open]')) { if (++wait < 20) setTimeout(auto, 1500); return; }
    openTour(state.tourAt || 0);
  };
  setTimeout(auto, 800);
}

/* ===== 時間割のQRコードをボタンの列の下へ出す ===== */
{
  const q = $('#shareQr');
  const row = q?.parentElement;
  if (q && row && getComputedStyle(row).display.includes('flex')) row.after(q);
}

/* ===== 共有した予定へのコメント ===== */
{
  const say = m => (typeof toast === 'function' ? toast(m) : alert(m));
  const blocked = () => (state.grBlock = Array.isArray(state.grBlock) ? state.grBlock : []);
  const myName = () => { const m = grMe(); return String((typeof m === 'string' ? m : m?.name) || '').slice(0, 20); };
  const hhmm = t => `${t.getHours()}:${String(t.getMinutes()).padStart(2, '0')}`;
  const col = (F, db, e) => F.collection(db, 'groups', e.gid, 'events', e.doc, 'comments');

  const box = document.createElement('div');
  box.id = 'cmBox';
  box.hidden = true;
  box.innerHTML = '<h3>コメント</h3><ul class="cmList" id="cmList"></ul>' +
    '<div class="todoAdd"><input id="cmIn" maxlength="200" placeholder="コメントを書く">' +
    '<button type="button" id="cmSend">送る</button></div>' +
    '<p class="hint">グループのみんなに見えるよ。困ったコメントは「…」から通報・ブロックできる</p>' +
    '<button type="button" id="cmUnblk" class="more" hidden></button>';
  $('#evEditBox').after(box);

  let unsub = null, cur = null, items = [];
  const stop = () => { unsub?.(); unsub = null; cur = null; items = []; box.hidden = true; };
  const draw = () => {
    const bl = blocked();
    $('#cmList').innerHTML = items.filter(c => !bl.includes(c.by)).map(c =>
      `<li class="cmRow"><div><b>${esc(c.name || '名なし')}</b> <small class="muted">${c.when}</small>` +
      `<div class="cmText">${esc(c.text)}</div></div>` +
      `<button type="button" class="cmMenu" data-cm="${c.id}" aria-label="メニュー">…</button></li>`).join('')
      || '<li class="muted">まだないよ</li>';
    $('#cmUnblk').hidden = !bl.length;
    $('#cmUnblk').textContent = `ブロックを全部やめる（${bl.length}人）`;
  };
  const start = async e => {
    stop();
    if (!e?.gid || !e.doc) return;
    cur = e;
    box.hidden = false;
    $('#cmList').innerHTML = '<li class="muted">読み込み中…</li>';
    try {
      const { db, F } = await fbInit();
      if (cur !== e) return;
      unsub = F.onSnapshot(F.query(col(F, db, e), F.orderBy('at'), F.limit(100)), snap => {
        items = snap.docs.filter(d => okFbId(d.id)).map(d => {
          const x = d.data(), t = x.at?.toDate?.();
          return { id: d.id, by: String(x.by || ''), name: String(x.name || ''), text: String(x.text || ''),
            when: t ? `${md(t)} ${hhmm(t)}` : '' };
        });
        draw();
      }, err => { console.warn('comment', err); $('#cmList').innerHTML = '<li class="muted">読み込めなかった</li>'; });
    } catch (err) {
      console.warn('comment', err);
      $('#cmList').innerHTML = '<li class="muted">つながらなかった</li>';
    }
  };

  // 予定の編集を開いたとき・閉じたとき
  const se0 = startEvEdit;
  startEvEdit = function (id) { const r = se0.apply(this, arguments); start(findAnyEv(id)); return r; };
  const ee0 = endEvEdit;
  endEvEdit = function () { stop(); return ee0.apply(this, arguments); };

  // 送る
  const send = async () => {
    const e = cur, text = $('#cmIn').value.trim().slice(0, 200);
    if (!e || !text) return;
    if (!e || !text) return;
    if (ngCheck(text)) { alert('使えない言葉が入ってるみたい。書き直してね'); return; }
    $('#cmSend').disabled = true;
    $('#cmSend').disabled = true;
    try {
      const { db, F, uid } = await fbInit();
      await F.addDoc(col(F, db, e), { by: uid, name: myName(), text, at: F.serverTimestamp() });
      $('#cmIn').value = '';
    } catch (err) {
      console.warn('comment', err);
      alert('送れなかった。電波を確認して、もう一回ためしてね');
    }
    $('#cmSend').disabled = false;
  };
  $('#cmSend').onclick = send;
  $('#cmIn').onkeydown = e => {
    if (e.key === 'Enter' && !e.isComposing && e.keyCode !== 229) { e.preventDefault(); send(); }
  };

  // 「…」のメニュー
  const mdlg = document.createElement('dialog');
  mdlg.id = 'cmDlg';
  mdlg.innerHTML = '<p id="cmWho"></p><div class="cmActs">' +
    '<button type="button" id="cmDel">消す</button>' +
    '<button type="button" id="cmRep">通報する</button>' +
    '<button type="button" id="cmBlk">この人をブロック</button>' +
    '<button type="button" id="cmNo">やめる</button></div>';
  document.body.append(mdlg);

  let sel = null;
  const block = uid => {
    if (!blocked().includes(uid)) blocked().push(uid);
    save();
    draw();
    say('この人のコメントは見えなくしたよ');
  };
  $('#cmList').onclick = e => {
    const b = e.target.closest('[data-cm]');
    sel = b && items.find(c => c.id === b.dataset.cm);
    if (!sel || !cur) return;
    const me = fb?.uid, mine = sel.by === me;
    $('#cmWho').textContent = `${sel.name || '名なし'}「${sel.text.slice(0, 30)}」`;
    $('#cmDel').hidden = !(mine || cur.own === me);
    $('#cmRep').hidden = mine;
    $('#cmBlk').hidden = mine;
    mdlg.showModal();
  };
  $('#cmNo').onclick = () => mdlg.close();
  $('#cmDel').onclick = async () => {
    const c = sel, e = cur;
    mdlg.close();
    if (!c || !e || !confirm('このコメントを消す？')) return;
    try {
      const { db, F } = await fbInit();
      await F.deleteDoc(F.doc(col(F, db, e), c.id));
    } catch (err) { console.warn('comment', err); alert('消せなかった'); }
  };
  $('#cmRep').onclick = async () => {
    const c = sel, e = cur;
    mdlg.close();
    if (!c || !e) return;
    const why = prompt('通報する理由（なくてもOK）', '');
    if (why === null) return;
    try {
      const { db, F, uid } = await fbInit();
      await F.addDoc(F.collection(db, 'reports'), {
        by: uid, gid: e.gid, eid: e.doc, cid: c.id, target: c.by,
        text: c.text.slice(0, 200), why: why.trim().slice(0, 200), at: F.serverTimestamp()
      });
      say('通報したよ。確認して対応するね');
    } catch (err) { console.warn('comment', err); alert('送れなかった。もう一回ためしてね'); return; }
    if (confirm('この人のコメントを、これから見えなくする？')) block(c.by);
  };
  $('#cmBlk').onclick = () => {
    const c = sel;
    mdlg.close();
    if (c && confirm(`${c.name || 'この人'}のコメントを見えなくする？（相手には伝わらないよ）`)) block(c.by);
  };
  $('#cmUnblk').onclick = () => {
    if (!confirm('ブロックを全部やめる？')) return;
    state.grBlock = [];
    save();
    draw();
  };
}

/* ===== 友達の時間割（共有コードから名前を付けて保存） ===== */
{
  if (!Array.isArray(state.friendGrids)) state.friendGrids = [];
  const FR_MAX = 30;
  let frCur = '';

  // 共有の読み込み画面に「友達として保存」を足す（追加のボタンの段の下に。同じ段に入れたら横にはみ出していた）
  $('#shareNew').closest('.row').insertAdjacentHTML('afterend',
    '<div class="frSaveBox">' +
    '<input id="frName" maxlength="20" placeholder="友達の名前（例：たけし）">' +
    '<button type="button" id="frSave" data-ico="group">友達の時間割として保存</button>' +
    '</div>');

  $('#frSave').onclick = () => {
    const d = shareData;
    if (!d) return;
    const name = $('#frName').value.trim().slice(0, 20);
    if (!name) return alert('名前を入れてね');
    const list = state.friendGrids;
    const old = list.find(f => f.name === name);
    if (old) {
      if (!confirm(`「${name}」の時間割を、今もらったものに入れ替える？`)) return;
    } else if (list.length >= FR_MAX) {
      return alert(`友達の時間割は${FR_MAX}人までだよ。いらない人を消してね`);
    }
    const g = {
      id: old?.id || uid(), name, term: d.name, at: Date.now(),
      periods: d.periods, times: d.times,
      courses: d.courses.map(c => ({
        day: c.day, period: c.period, periodEnd: endPeriod(c), name: c.name, short: c.short,
        teacher: c.teacher, room: c.room, from: c.from, to: c.to,
        color: c.tag?.color || ''
      }))
    };
    if (old) Object.assign(old, g); else list.push(g);
    shareData = null;
    $('#shareIn').value = '';
    $('#frName').value = '';
    save();
    $('#termDlg').close();
    syncFrBtn();
    toast(`「${name}」の時間割を保存したよ`);
    openFriends(g.id);
  };

  // 時間割の上のボタン
  $('#grid').insertAdjacentHTML('beforebegin',
    '<button type="button" id="frOpen" class="frOpen" data-ico="group" hidden>友達の時間割</button>');
  $('#frOpen').onclick = () => openFriends();
  function syncFrBtn() { $('#frOpen').hidden = !state.friendGrids.length; }

  // 見る画面
  const dlg = document.createElement('dialog');
  dlg.id = 'frDlg';
  dlg.innerHTML =
    '<div class="dlgHead"><b>友達の時間割</b><button type="button" class="x big" id="frX">×</button></div>' +
    '<div class="frTabs" id="frTabs"></div>' +
    '<p class="hint" id="frInfo"></p>' +
    '<div id="frGrid" class="frGrid"></div>' +
    '<div id="frInt"></div>' +
    '<div class="frBtns">' +
    '<button type="button" id="frRename">名前を変える</button>' +
    '<button type="button" id="frDel">この人を消す</button>' +
    '<button type="button" id="frFree" class="frFree">みんなと空きコマを比べる</button>' +
    '</div>' +
    '<p class="hint">新しくしたいときは、もう一回共有コードをもらって同じ名前で保存してね</p>';
  document.body.append(dlg);
  $('#frX').onclick = () => dlg.close();
  $('#frFree').onclick = () => { dlg.close(); window.openFreeMatch?.(true); };

  const cur = () => state.friendGrids.find(f => f.id === frCur);

  window.openFriends = id => {
    if (!state.friendGrids.length) {
      return alert('まだ友達の時間割がないよ。友達に共有コードをもらって、読み込んだあと「友達の時間割として保存」を押してね');
    }
    frCur = id && state.friendGrids.some(f => f.id === id) ? id : (cur()?.id || state.friendGrids[0].id);
    renderFr();
    if (!dlg.open) dlg.showModal();
  };

  function renderFr() {
    const f = cur();
    if (!f) return;
    $('#frTabs').innerHTML = state.friendGrids.map(x =>
      `<button type="button" data-frid="${x.id}" class="${x.id === f.id ? 'on' : ''}">${esc(x.name)}</button>`).join('');
    const d = new Date(f.at);
    $('#frInfo').textContent = `「${f.term}」・${d.getMonth() + 1}/${d.getDate()}にもらった時間割`;

    const cs = f.courses.filter(c => c.day >= 0);
    const days = cs.some(c => c.day === 5) ? 6 : 5;
    const periods = Math.max(f.periods || 5, ...cs.map(endPeriod));
    const g = $('#frGrid');
    g.style.gridTemplateColumns = `30px repeat(${days},1fr)`;
    g.style.gridTemplateRows = `auto repeat(${periods}, minmax(64px,auto))`;
    let h = '<div class="frHead"></div>';
    for (let i = 0; i < days; i++) h += `<div class="frHead">${DAYS[i]}</div>`;
    for (let p = 1; p <= periods; p++) {
      const t = f.times?.[p - 1]?.start || state.times[p - 1]?.start || '';
      h += `<div class="frNum" style="grid-row:${p + 1};grid-column:1">${p}${t ? `<small>${esc(t)}</small>` : ''}</div>`;
      for (let i = 0; i < days; i++) {
        const slot = gridSlot(cs, i, p);
        if (!slot) continue;
        h += `<div class="frCell${slot.span > 1 ? ' joined' : ''}" style="grid-row:${p + 1} / span ${slot.span};grid-column:${i + 2}">` + slot.courses.map(c =>
          `<div class="frCo"${c.color ? ` style="--tag:${c.color}"` : ''}>` +
          `<b>${esc(c.short?.trim() || c.name)}</b>` +
          (c.room ? `<small>${esc(c.room)}</small>` : '') + '</div>').join('') + '</div>';
      }
    }
    g.innerHTML = h;

    const ints = f.courses.filter(c => c.day < 0);
    $('#frInt').innerHTML = ints.length
      ? '<b class="frIntT">集中講義</b><ul class="frIntL">' + ints.map(c =>
          `<li>${esc(c.name)}${c.from ? `<small>${esc(c.from.slice(5).replace('-', '/'))}〜${esc((c.to || c.from).slice(5).replace('-', '/'))}</small>` : ''}</li>`).join('') + '</ul>'
      : '';
  }

  $('#frTabs').addEventListener('click', e => {
    const b = e.target.closest('[data-frid]');
    if (!b) return;
    frCur = b.dataset.frid;
    renderFr();
  });

  $('#frRename').onclick = () => {
    const f = cur();
    if (!f) return;
    const n = (prompt('新しい名前', f.name) || '').trim().slice(0, 20);
    if (!n || n === f.name) return;
    if (state.friendGrids.some(x => x !== f && x.name === n)) return alert('その名前はもう使ってるよ');
    f.name = n;
    save();
    renderFr();
  };

  $('#frDel').onclick = () => {
    const f = cur();
    if (!f || !confirm(`「${f.name}」の時間割を消す？`)) return;
    state.friendGrids = state.friendGrids.filter(x => x !== f);
    frCur = '';
    save();
    syncFrBtn();
    if (state.friendGrids.length) renderFr(); else dlg.close();
  };

  // アプリ内検索に出す
  if (typeof FEATURES !== 'undefined') FEATURES.push({
    id: 'friendGrid', name: '友達の時間割', where: '時間割 → 友達の時間割',
    desc: '共有コードでもらった友達の時間割を、名前ごとに見る',
    kw: '友達 時間割 共有 見る 名前', go: () => openFriends()
  });

  setTimeout(syncFrBtn, 0);
}

/* ===== QRコードをカメラで自動で読む ===== */
{
  const qIn = $('#shareQrIn');
  if (qIn) {
    // 「カメラで読む」「画像から読む」は1つの「QRコードを読み取る」にまとめて、送る側の「コピー」「QRコードを出す」の下に置く。
    // 押すとカメラが開いて自動で読む。画像から読むのはカメラの画面の中（カメラが使えない端末では、すぐ画像を選ぶ）
    const lb = qIn.closest('label');
    if (lb?.firstChild?.nodeType === 3) lb.firstChild.textContent = '画像から選ぶ';

    const cBtn = document.createElement('button');
    cBtn.type = 'button';
    cBtn.id = 'qrCamBtn';
    cBtn.dataset.ico = 'camera'; cBtn.textContent = 'QRコードを読み取る';
    ($('#shareQr') || $('#shareSend')).after(cBtn);

    const dlg = document.createElement('dialog');
    dlg.id = 'qrCamDlg';
    dlg.innerHTML =
      '<div class="dlgHead"><b>QRコードを読む</b><button type="button" class="x big" id="qrCamX">×</button></div>' +
      '<div class="qrCamWrap"><video id="qrCamV" playsinline muted autoplay></video><div class="qrCamFrame"></div></div>' +
      '<p class="hint" id="qrCamMsg">QRコードを枠の中に映してね</p>';
    document.body.append(dlg);
    if (lb) { lb.id = 'qrPickBtn'; dlg.append(lb); }
    qIn.addEventListener('change', () => { if (dlg.open) dlg.close(); });

    const v = $('#qrCamV');
    const cv = document.createElement('canvas');
    const cx = cv.getContext('2d', { willReadFrequently: true });
    let stream = null, raf = 0, last = 0;

    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
      stream?.getTracks().forEach(t => t.stop());
      stream = null;
      v.srcObject = null;
    };

    const scan = now => {
      if (!stream) return;
      raf = requestAnimationFrame(scan);
      if (now - last < 150 || v.readyState < 2) return; // 1秒に6〜7回だけ読む
      last = now;
      const sc = Math.min(1, 720 / Math.max(v.videoWidth, v.videoHeight));
      cv.width = Math.round(v.videoWidth * sc);
      cv.height = Math.round(v.videoHeight * sc);
      cx.drawImage(v, 0, 0, cv.width, cv.height);
      const r = jsQR(cx.getImageData(0, 0, cv.width, cv.height).data, cv.width, cv.height,
        { inversionAttempts: 'dontInvert' });
      if (!r) return;
      if (!isShareText(r.data)) {
        $('#qrCamMsg').textContent = 'がくログの共有QRじゃないみたい';
        return;
      }
      navigator.vibrate?.(50);
      stop();
      dlg.close();
      $('#shareIn').value = r.data;
      $('#shareRead').click();
    };

    cBtn.onclick = async () => {
      if (typeof jsQR !== 'function') return alert('QRコードの部品が読み込めてないみたい');
      if (!navigator.mediaDevices?.getUserMedia) return qIn.click(); // カメラで読めない端末は、画像を選ぶ
      $('#qrCamMsg').textContent = 'QRコードを枠の中に映してね';
      dlg.showModal();
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: { ideal: 'environment' } }, audio: false
        });
        if (!dlg.open) return stop();
        v.srcObject = stream;
        await v.play();
        raf = requestAnimationFrame(scan);
      } catch (e) {
        // 開けなかったら、画面は閉じずに理由を出す（下の「画像から選ぶ」は使える）
        stop();
        $('#qrCamMsg').textContent = e.name === 'NotAllowedError'
          ? 'カメラが許可されてないよ。スマホの設定 → アプリ → がくログ → カメラ をONにするか、下の「画像から選ぶ」を使ってね'
          : 'カメラを開けなかった。下の「画像から選ぶ」を使ってね';
      }
    };

    $('#qrCamX').onclick = () => dlg.close();
    dlg.addEventListener('close', stop);
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && dlg.open) dlg.close();
    });
  }
}

/* ===== ミニノートの写真を大きく見る ===== */
{
  const SEL = '#mnDlg .mnPic img, #mnDlg img.mnPic, #exDlg .mnPic img'; // 試験前の見返しの写真も
  const v = document.createElement('dialog');
  v.id = 'picView';
  v.innerHTML =
    '<button type="button" class="x big" id="pvX">×</button>' +
    '<div class="pvStage" id="pvStage"><img id="pvImg" alt=""></div>' +
    '<div class="pvNav"><button type="button" id="pvPrev">‹</button>' +
    '<span id="pvNo"></span><button type="button" id="pvNext">›</button></div>';
  document.body.append(v);

  const img = $('#pvImg'), stage = $('#pvStage');
  let list = [], idx = 0, s = 1, x = 0, y = 0;
  const clamp = (n, a, b) => Math.min(b, Math.max(a, n));
  const apply = () => { img.style.transform = `translate(${x}px, ${y}px) scale(${s})`; };
  const reset = () => { s = 1; x = 0; y = 0; apply(); };
  const show = i => {
    idx = (i + list.length) % list.length;
    img.src = list[idx];
    reset();
    const many = list.length > 1;
    $('#pvNo').textContent = many ? `${idx + 1} / ${list.length}` : '';
    $('#pvPrev').hidden = $('#pvNext').hidden = !many;
  };

  // 写真をタップしたら開く（「外す」ボタンは今までどおり）
  document.addEventListener('click', e => {
    if (e.target.closest('button')) return;
    const im = e.target.closest(SEL);
    if (!im) return;
    e.preventDefault();
    e.stopPropagation();
    list = [...document.querySelectorAll(SEL)].map(i => i.src);
    v.showModal();
    show(Math.max(0, list.indexOf(im.src)));
  }, true);

  $('#pvX').onclick = () => v.close();
  $('#pvPrev').onclick = () => show(idx - 1);
  $('#pvNext').onclick = () => show(idx + 1);
  v.addEventListener('close', () => { img.removeAttribute('src'); reset(); });

  // スマホ：ピンチで拡大、1本指で移動・スワイプ、ダブルタップ
  let t0 = null, lastTap = 0;
  const dist = (a, b) => Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
  const one = t => ({ px: t.clientX, py: t.clientY, x, y });
  stage.addEventListener('touchstart', e => {
    const ts = e.touches;
    if (ts.length === 2) {
      t0 = { d: dist(ts[0], ts[1]), s, x, y,
        mx: (ts[0].clientX + ts[1].clientX) / 2, my: (ts[0].clientY + ts[1].clientY) / 2 };
    } else if (ts.length === 1) {
      const now = Date.now();
      if (now - lastTap < 300) {
        lastTap = 0;
        t0 = null;
        if (s > 1) reset(); else { s = 2.5; apply(); }
        e.preventDefault();
        return;
      }
      lastTap = now;
      t0 = one(ts[0]);
    }
  }, { passive: false });

  stage.addEventListener('touchmove', e => {
    if (!t0) return;
    e.preventDefault();
    const ts = e.touches;
    if (ts.length === 2 && t0.d) {
      s = clamp(t0.s * dist(ts[0], ts[1]) / t0.d, 1, 5);
      x = t0.x + (ts[0].clientX + ts[1].clientX) / 2 - t0.mx;
      y = t0.y + (ts[0].clientY + ts[1].clientY) / 2 - t0.my;
      apply();
    } else if (ts.length === 1 && t0.px != null && s > 1) {
      x = t0.x + ts[0].clientX - t0.px;
      y = t0.y + ts[0].clientY - t0.py;
      apply();
    }
  }, { passive: false });

  stage.addEventListener('touchend', e => {
    if (e.touches.length === 1) { t0 = one(e.touches[0]); return; }
    if (e.touches.length) return;
    if (s <= 1.02) {
      const dx = t0?.px != null ? e.changedTouches[0].clientX - t0.px : 0;
      if (list.length > 1 && Math.abs(dx) > 60) show(idx + (dx < 0 ? 1 : -1));
      else reset();
    }
    t0 = null;
  });

  // PC：ダブルクリックとホイール
  stage.addEventListener('dblclick', () => { if (s > 1) reset(); else { s = 2.5; apply(); } });
  stage.addEventListener('wheel', e => {
    e.preventDefault();
    s = clamp(s * (e.deltaY < 0 ? 1.15 : 1 / 1.15), 1, 5);
    if (s === 1) { x = 0; y = 0; }
    apply();
  }, { passive: false });
}

/* ===== 収入：記録をたたむ・目標額 ===== */
{
  if (state.incomeGoal == null) state.incomeGoal = '';

  // 目標額の入力欄（上限の欄の下）
  $('#inLimit').parentElement.insertAdjacentHTML('afterend',
    '<label class="inGoalRow">目標額（1年）' +
    '<input id="inGoal" inputmode="numeric" placeholder="例：500000"></label>' +
    '<p class="hint">入れると、円グラフが目標に対して何%かになるよ</p>');
  $('#inGoal').addEventListener('input', e => {
    state.incomeGoal = toYen(e.target.value) ?? '';
    save();
    renderIncome();
  });
  $('#incomeBtn').addEventListener('click', () => { $('#inGoal').value = state.incomeGoal; });

  // 記録の一覧を開け閉めできるように
  const list = $('#inList');
  const prev = list.previousElementSibling;
  if (prev && /^(H\d|B|P|STRONG)$/.test(prev.tagName) && prev.textContent.trim().startsWith('記録')) prev.hidden = true;
  const box = document.createElement('details');
  box.className = 'inRec';
  box.innerHTML = '<summary>記録 <small id="inRecN"></small></summary>';
  list.before(box);
  box.append(list);

  // 月ごとの表も同じく開け閉めできるように（12か月ぶん並ぶとごちゃつくので、最初は閉じる。開けたかは覚えておく）
  const mt = $('#inMonths');
  const mbox = document.createElement('details');
  mbox.className = 'inRec';
  mbox.id = 'inMonthsBox';
  mbox.innerHTML = '<summary>月ごと <small id="inMonthsN"></small></summary>';
  mt.before(mbox);
  mbox.append(mt);
  try { mbox.open = localStorage.getItem('inMonthsOpen') === '1'; } catch {}
  mbox.addEventListener('toggle', () => { try { localStorage.setItem('inMonthsOpen', mbox.open ? '1' : '0'); } catch {} });

  const _ri = renderIncome;
  renderIncome = function () {
    _ri.apply(this, arguments);
    const xs = incomesOf(inYear), n = xs.length;
    $('#inRecN').textContent = n ? `${n}件` : '';
    const months = new Set(xs.map(x => x.date.slice(5, 7))).size;
    $('#inMonthsN').textContent = months ? `${months}か月分` : 'まだなし';
  };
}

/* ===== 予定の候補：たたむ・まとめて消す ===== */
{
  const chips = $('#evChips');
  const box = document.createElement('details');
  box.className = 'evPre';
  box.open = localStorage.getItem('evPreOpen') === '1';
  box.innerHTML =
    '<summary>よく使う予定 <small id="evPreN"></small></summary>' +
    '<div class="evPreBar">' +
    '<button type="button" id="evPreEdit">✎ 編集</button>' +
    '<button type="button" id="evPreAll" hidden>全部選ぶ</button>' +
    '<button type="button" id="evPreDel" hidden>消す</button>' +
    '</div>';
  chips.before(box);
  box.append(chips);
  box.addEventListener('toggle', () => localStorage.setItem('evPreOpen', box.open ? '1' : '0'));

  let editing = false;
  const picked = new Set();

  const syncBar = () => {
    $('#evPreEdit').textContent = editing ? '完了' : '✎ 編集';
    $('#evPreAll').hidden = $('#evPreDel').hidden = !editing;
    $('#evPreDel').textContent = `選んだ${picked.size}件を消す`;
    setWhy($('#evPreDel'), !picked.size && '消すものを選んでね');
    $('#evPreAll').textContent = picked.size === state.evPresets.length && picked.size ? '全部外す' : '全部選ぶ';
  };

  const _rs = renderEvSuggest;
  renderEvSuggest = function () {
    _rs.apply(this, arguments);
    const n = state.evPresets.length;
    $('#evPreN').textContent = n ? `${n}件` : '';
    setWhy($('#evPreEdit'), !n && 'まだ登録されてないよ');
    if (!n) editing = false;
    if (editing) {
      chips.innerHTML = state.evPresets.map((p, i) =>
        `<button type="button" class="chip${picked.has(i) ? ' sel' : ''}" data-preset="${i}">` +
        `${picked.has(i) ? '✓ ' : ''}${esc(p.title)}` +
        (p.start ? ` <small>${esc(evTime(p))}</small>` : '') + '</button>').join('');
    }
    chips.classList.toggle('editing', editing);
    syncBar();
  };

  $('#evPreEdit').onclick = () => {
    editing = !editing;
    picked.clear();
    renderEvSuggest();
  };

  $('#evPreAll').onclick = () => {
    const all = picked.size === state.evPresets.length;
    picked.clear();
    if (!all) state.evPresets.forEach((_, i) => picked.add(i));
    renderEvSuggest();
  };

  $('#evPreDel').onclick = () => {
    if (!picked.size) return;
    if (!confirm(`候補を${picked.size}件消す？\n入ってる予定は消えないよ`)) return;
    state.evPresets = state.evPresets.filter((_, i) => !picked.has(i));
    picked.clear();
    editing = false;
    save();
    renderEvSuggest();
    renderJobChips?.();
  };

  // 編集中はタップで選ぶだけ（入力欄には入れない）
  chips.addEventListener('click', e => {
    if (!editing) return;
    const b = e.target.closest('[data-preset]');
    if (!b) return;
    e.stopImmediatePropagation();
    const i = +b.dataset.preset;
    if (picked.has(i)) picked.delete(i); else picked.add(i);
    renderEvSuggest();
  }, true);

  renderEvSuggest();
}

/* ===== 授業の行から📒＋でミニノートを足す ===== */
{
  const _cl = courseLine;
  courseLine = function (x) {
    const h = _cl.apply(this, arguments);
    const btn = ` <button type="button" class="mnQuick" data-mnq="${x.c.id}" aria-label="ミニノートを足す" data-ico="note">＋</button>`;
    const i = h.indexOf('<div', 5);
    const at = i > 0 ? i : h.lastIndexOf('</div>');
    return h.slice(0, at) + btn + h.slice(at);
  };

  let quick = false;
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-mnq]');
    if (!b) return;
    e.preventDefault();
    e.stopPropagation();
    const row = b.closest('.nc');
    (row?.querySelector('b') || row)?.click(); // 授業の画面を開く
    let n = 0;
    const wait = setInterval(() => {
      const cd = $('#courseDlg'), nb = $('#mnNew');
      if (cd?.open && nb) {
        clearInterval(wait);
        quick = true;
        nb.click();
      } else if (++n > 20) {
        clearInterval(wait);
        alert('ミニノートを開けなかった。授業の画面から足してね');
      }
    }, 50);
  }, true);

  $('#mnDlg')?.addEventListener('close', () => {
    if (!quick) return;
    quick = false;
    $('#courseDlg')?.close();
    renderNow?.();
  });

  renderNow?.();
}

/* ===== タブバーの着せかえ ===== */
{
  const TB = [
    ['tb-pastel', 'パステル', '🍬 ふんわり3色', 20],
    ['tb-dark', 'よる', '🌑 黒に黄色のアクセント', 30],
    ['tb-glass', 'ガラス', '🫧 うしろがすけて見える', 40],
    ['tb-washi', 'わし', '📜 和紙と朱色', 60],
    ['tb-neon', 'ネオン', '⚡ 光る水色', 100],
    ['tb-mint', 'ミント', '🌱 さわやかな緑', 20],
    ['tb-sakura', 'さくら', '🌸 うすいピンク。選んでるタブに花', 30],
    ['tb-sky', 'そら', '☁️ 上から下へ水色', 30],
    ['tb-sunset', 'ゆうやけ', '🌇 オレンジからむらさき', 40],
    ['tb-choco', 'チョコ', '🍫 こげ茶に板チョコのすじ', 50],
    ['tb-forest', 'もり', '🌲 深い緑に金色', 50],
  ];
  const tb = $('#tabbar');
  TB.sort((x, y) => x[3] - y[3]); // 交換所や選ぶところは、ポイントが少ない順

  TB.forEach(([id, name, desc, cost]) => SHOP.push({
    id, name: `タブバー「${name}」`, desc, cost,
    onGet() { state.tabTheme = id; save(); apply(id); },
  }));

  const apply = id => {
    const root = document.documentElement;
    TB.forEach(([k]) => root.classList.remove(k));
    if (id && ptOwned(id)) root.classList.add(id);
  };
  apply(state.tabTheme);
  document.addEventListener('look-changed', () => apply(state.tabTheme)); // 同期でほかの端末から変わったとき

  const dlg = document.createElement('dialog');
  dlg.id = 'tbDlg';
  dlg.innerHTML = '<div class="dlgHead"><b>タブバーの見た目</b><button type="button" class="x big" id="tbX">×</button></div>' +
    '<div id="tbList" class="tbList"></div><p class="hint">ポイント交換で増やせるよ</p>';
  document.body.append(dlg);

  const draw = () => {
    const cur = state.tabTheme && ptOwned(state.tabTheme) ? state.tabTheme : '';
    const rows = [['', 'いつもの', '最初のデザイン'], ...TB.filter(([id]) => ptOwned(id))];
    $('#tbList').innerHTML = rows.map(([id, name, desc]) =>
      `<button type="button" data-tb="${id}" class="${id === cur ? 'on' : ''}"><b>${esc(name)}</b><small>${esc(desc)}</small></button>`
    ).join('');
  };
  window.openTbTheme = () => { draw(); dlg.showModal(); };

  $('#tbList').onclick = e => {
    const b = e.target.closest('[data-tb]');
    if (!b) return;
    state.tabTheme = b.dataset.tb;
    save(); apply(state.tabTheme); draw();
  };
  $('#tbX').onclick = () => dlg.close();
}

/* ===== バーのプレビュー（上下セット） ===== */
{
  const dlg = document.createElement('dialog');
  dlg.id = 'tbPrevDlg';
  document.body.append(dlg);

  const copy = (sel, cls) => {
    const n = $(sel).cloneNode(true);
    n.removeAttribute('id');
    n.className = cls;
    n.setAttribute('aria-hidden', 'true');
    n.querySelectorAll('[id]').forEach(x => x.removeAttribute('id'));
    return n;
  };
  const set = id => {
    const hd = copy('body > header', 'hdPrev');
    const sel = hd.querySelector('select');
    if (sel) {
      const sp = document.createElement('span');
      sp.className = 'hdTerm';
      sp.textContent = $('#termSelect')?.selectedOptions[0]?.text || '学期';
      sel.replaceWith(sp);
    }
    const tb = copy('#tabbar', 'tbPrev');
    tb.querySelectorAll('button').forEach((b, i) => {
      b.tabIndex = -1;
      b.removeAttribute('aria-current');
      b.classList.toggle('on', i === 0);
    });
    return `<div class="tbSet ${id || 'tb-none'}">${hd.outerHTML}<div class="tbGap"></div>${tb.outerHTML}</div>`;
  };

  document.addEventListener('click', e => {
    const b = e.target.closest('[data-wgprev^="tb-"]');
    if (!b) return;
    const s = SHOP.find(x => x.id === b.dataset.wgprev);
    if (!s) return;
    const now = state.tabTheme && ptOwned(state.tabTheme) ? state.tabTheme : '';
    dlg.innerHTML =
      `<div class="dlgHead"><h2>${esc(s.name)}</h2><button type="button" class="x big" data-tpclose aria-label="閉じる">×</button></div>` +
      `<p class="tpLbl">いま</p>${set(now)}` +
      `<p class="tpLbl">交換すると</p>${set(s.id)}` +
      `<p class="hint" data-keep>${ptOwned(s.id) ? 'もう持ってるよ。その他 → 見た目 → テーマ・文字で切り替えられる' : `${s.cost}pで交換できる`}</p>`;
    dlg.showModal();
  });
  dlg.addEventListener('click', e => {
    if (e.target.closest('[data-tpclose]') || e.target === dlg) dlg.close();
  });
}
/* ===== タブバーの見た目を「テーマ・文字」に置く ===== */
{
  const tbList = () => SHOP.filter(s => s.id.startsWith('tb-'));
const apply = id => {
  const root = document.documentElement;
  SHOP.filter(s => s.id.startsWith('tb-')).forEach(s => root.classList.remove(s.id));
  if (id && ptOwned(id)) root.classList.add(id);
};

  const box = document.createElement('div');
  box.id = 'tbPick';
  box.innerHTML = '<p class="tbPickH">タブバー</p><div class="tbPickList"></div>' +
    '<p class="hint">🔒 はポイント交換で手に入るよ</p>';

  const draw = () => {
    const cur = state.tabTheme && ptOwned(state.tabTheme) ? state.tabTheme : '';
    const rows = [{ id: '', name: 'いつもの', cost: 0 }, ...tbList()];
    box.querySelector('.tbPickList').innerHTML = rows.map(s => {
      const has = !s.id || ptOwned(s.id);
      const nm = s.name.replace(/^タブバー「(.+)」$/, '$1');
      return `<button type="button" data-tbpick="${s.id}" class="${s.id === cur ? 'on' : ''}"${has ? '' : ' aria-disabled="true" data-why="ポイントの交換所で手に入れると使えるよ"'}>` +
        `${esc(nm)}${has ? '' : `<small>🔒 ${s.cost}p</small>`}</button>`;
    }).join('');
  };

  box.addEventListener('click', e => {
    const b = e.target.closest('[data-tbpick]');
    if (!b || whyOff(b)) return;
    state.tabTheme = b.dataset.tbpick;
    save(); apply(state.tabTheme); draw();
  });

  let tries = 0;
  const put = () => {
    const dlg = $('#wallDlg'), sec = $('#sColor')?.closest('details');
    if (!dlg || !sec) { if (++tries < 30) setTimeout(put, 200); return; }
    sec.append(box);
    draw();
    // 開くたびに作り直す（交換したばかりのテーマもすぐ出るように）
    new MutationObserver(() => { if (dlg.open) draw(); })
      .observe(dlg, { attributes: true, attributeFilter: ['open'] });
  };
  setTimeout(put, 0);

  // 検索でも見つかるように
  if (typeof FEATURES !== 'undefined') FEATURES.push({
    id: 'tabbar', name: 'タブバーの見た目', where: 'その他 → 見た目',
    desc: '下のタブバーのデザインを変える', kw: 'タブバー 着せかえ デザイン 見た目',
    go: () => openLook('font'),
  });
}

/* ===== バーの色に合わせて、時計の文字色とブラウザの色も変える ===== */
{
  const DARK = ['tb-dark', 'tb-neon', 'tb-choco', 'tb-forest'];
  const metas = [...document.querySelectorAll('meta[name="theme-color"]')];
  const keep = metas.map(m => m.content);
  const sync = () => {
    const cl = document.documentElement.classList;
    const tb = [...cl].some(c => c.startsWith('tb-'));
    const on = tb || cl.contains('cardC'); // カードの色を選んでるときもバーはその色
    const bg = getComputedStyle($('body > header')).backgroundColor;
    const ok = on && bg && bg !== 'rgba(0, 0, 0, 0)';
    metas.forEach((m, i) => { m.content = ok ? bg : keep[i]; });
    const dark = tb ? DARK.some(c => cl.contains(c)) : document.documentElement.dataset.cardScheme === 'dark';
    const SB = window.Capacitor?.Plugins?.SystemBars;
    SB?.setStyle({ style: !on ? 'DEFAULT' : dark ? 'DARK' : 'LIGHT' }).catch?.(() => {});
  };
  new MutationObserver(() => setTimeout(sync, 350))
    .observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  setTimeout(sync, 0);
}

/* ===== 交換所の背景 ===== */
{
  const BG = [
    ['bg-dot', 'ドット', 'bg-dot.png', 10, 'うすいドットの方眼'],
    ['bg-grid', '方眼', 'bg-grid.png', 10, '白い方眼紙'],
    ['bg-note', 'ノート', 'bg-note.png', 10, '罫線ノート'],
    ['bg-char', 'チャコール', 'bg-char.png', 15, '落ち着いた濃いグレー'],
    ['bg-pastel', 'パステル', 'bg-pastel.png', 20, 'ふんわり淡い色'],
    ['bg-sky', '青空', 'bg-sky.png', 20, '晴れた空'],
    ['bg-dusk', '夕やみ', 'bg-dusk.png', 25, '紺から紫へのグラデ'],
    ['bg-board', '黒板', 'bg-board.png', 25, '深緑の方眼'],
    ['bg-sakura', '桜', 'bg-sakura.png', 30, '舞う花びら'],
    ['bg-star', '星空', 'bg-star.png', 40, '夜空に小さな星'],
  ];
  const DIR = 'wall/';
  const find = id => BG.find(b => b[0] === id);
  const url = b => `url("${DIR}${b[2]}")`;
  if (typeof state.wallShop !== 'string') state.wallShop = '';

  const use = id => {
    state.wallShop = id;
    if (id) wallState().type = 'none';
    save();
    applyWall();
    if (wallDlg.open) renderWall();
  };

  BG.forEach(([id, name, file, cost, desc]) => SHOP.push({
    id, name: `背景「${name}」`, desc, cost,
    onGet: () => use(id),
  }));

  // 壁紙の表示に交換した背景を上乗せ
  const _apply = applyWall;
  applyWall = async function (...a) {
    await _apply.apply(this, a);
    const b = find(state.wallShop);
    if (!b || !ptOwned(b[0]) || wallState().type !== 'none') return;
    wallBg.className = 'wp-shop';
    wallBg.style.backgroundImage = url(b);
    document.documentElement.classList.add('hasWall');
    applyCardColor();
  };

  // 壁紙画面に「交換した背景」欄
  const box = document.createElement('div');
  box.className = 'wsBox';
  const draw = () => {
    const pane = wallDlg.querySelector('.lookPane[data-lp="bg"]') || wallDlg;
    if (box.parentElement !== pane) pane.append(box);
    const own = BG.filter(b => ptOwned(b[0]));
    box.innerHTML = '<h4>交換した背景</h4>' + (own.length
      ? '<div class="wsList">' + own.map(b =>
          `<button type="button" data-wshop="${b[0]}" class="${state.wallShop === b[0] ? 'on' : ''}">` +
          `<i style='background-image:${url(b)}'></i>${b[1]}</button>`).join('') + '</div>'
      : '<p class="hint" data-keep>ポイント交換所で背景を交換すると、ここに出てくるよ</p>');
  };
  const _render = renderWall;
  renderWall = function (...a) { const r = _render.apply(this, a); draw(); return r; };

  wallDlg.addEventListener('click', e => {
    const s = e.target.closest('[data-wshop]');
    if (s) return use(s.dataset.wshop);
    if (e.target.closest('[data-wall]')) state.wallShop = '';
  }, true);
  document.addEventListener('change', e => {
    if (e.target.id === 'wallFile' && e.target.files?.length) state.wallShop = '';
  }, true);

  // 「見る」のプレビュー
  const pv = document.createElement('dialog');
  pv.id = 'bgPrevDlg';
  pv.innerHTML = '<div class="dlgHead"><b id="bgPvT"></b><button type="button" class="x big" data-bpclose aria-label="閉じる">×</button></div>' +
    '<div class="bgPvImg" id="bgPvImg"></div><p class="hint" id="bgPvMsg"></p>' +
    '<button type="button" id="bgPvUse" hidden>この背景にする</button>';
  document.body.append(pv);
  let pvId = '';
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-wgprev^="bg-"]');
    const s = b && find(b.dataset.wgprev);
    if (!s) return;
    pvId = s[0];
    const own = ptOwned(s[0]), now = state.wallShop === s[0];
    $('#bgPvT').textContent = `背景「${s[1]}」`;
    $('#bgPvImg').style.backgroundImage = url(s);
    $('#bgPvMsg').textContent = now ? 'いま使ってる背景だよ' : own ? 'もう持ってるよ' : `${s[3]}pで交換できる`;
    $('#bgPvUse').hidden = !own || now;
    pv.showModal();
  });
  pv.addEventListener('click', e => {
    if (e.target === pv || e.target.closest('[data-bpclose]')) return pv.close();
    if (e.target.closest('#bgPvUse')) { use(pvId); pv.close(); }
  });

  applyWall();
}

/* ===== 直前の操作をあとからでも取り消す ===== */
{
  const KEY = 'undoSnap';
  const dlg = $('#termDlg');
  if (dlg) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'undoLast';
    dlg.append(btn);
    const read = () => { try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch { return null; } };
    const sync = () => {
      const d = read();
      btn.hidden = !d;
      if (d) {
        const t = new Date(d.t);
        btn.textContent = `↩ ${t.getMonth() + 1}/${t.getDate()} ${t.getHours()}:${String(t.getMinutes()).padStart(2, '0')}の「${d.msg}」を取り消す`;
      }
      return d;
    };
    new MutationObserver(() => { if (dlg.open) sync(); })
      .observe(dlg, { attributes: true, attributeFilter: ['open'] });
    btn.onclick = () => {
      const d = read();
      if (!d) return;
      if (!confirm(`「${d.msg}」の前の状態に戻す？\nそのあとに入れた変更も消えるよ`)) return;
      const now = snapOf();
      restoreSnap(d.snap);
      try { localStorage.setItem(KEY, JSON.stringify({ t: Date.now(), msg: '取り消し', snap: now })); } catch {}
      sync();
    };
  }
}


/* ===== 予定の📷：シフト表か、予定が書いてある画像か選ぶ ===== */
{
  const dlg = document.createElement('dialog');
  dlg.id = 'evPhDlg';
  dlg.innerHTML =
    '<div class="dlgHead"><b>画像から追加</b><button type="button" class="x big" data-epx aria-label="閉じる">×</button></div>' +
    '<button type="button" class="evPhOpt" data-ep="shift"><b data-ico="job">バイトのシフト表</b><small>シフト表の写真・PDFから自分の勤務を追加</small></button>' +
    '<button type="button" class="evPhOpt" data-ep="memo"><b data-ico="memo">予定が書いてある画像</b><small>手帳・プリント・LINEやメールのスクショなど</small></button>';
  document.body.append(dlg);
  dlg.addEventListener('click', e => {
    if (e.target === dlg || e.target.closest('[data-epx]')) return dlg.close();
    const b = e.target.closest('[data-ep]');
    if (!b) return;
    dlg.close();
    startPhoto(b.dataset.ep);
  });
  $('#evPhoto')?.addEventListener('click', () => dlg.showModal());
}

/* ===== はじめにやること（クリアでポイント） ===== */
{
  const HIDE = 'qsHide';
  const BONUS = 30;
  const tab = (w, hint) => {
    [...document.querySelectorAll('#tabbar button')].find(b => b.textContent.includes(w))?.click();
    if (hint) toast(hint);
  };
  const feat = (w, hint) => {
    const f = typeof FEATURES !== 'undefined' &&
      FEATURES.find(x => Object.values(x).some(v => typeof v === 'string' && v.includes(w)));
    if (f?.go) f.go(); else toast(hint);
  };
  const QALL = [
    ['term', '学期の開始日を入れる', 10, () => !state.useGrid || !!term()?.start, () => { goTerm('#termList'); toast('学期を選んで開始日を入れてね'); }],
    // マスをタップしただけの空の授業は数えない（保存せずに閉じると消えるので）
    ['course', '授業を1つ入れる', 10, () => !state.useGrid || courses().some(c => !courseEmpty(c)), () => { showTab('grid'); toast('空いてるマスをタップして入れてね'); }],
    ['event', '予定を1つ入れる', 5, () => state.events.length > 0, () => { showTab('cal'); toast('日付を選んで「＋ 予定」から追加してね'); }],
    ['look', '見た目を変える', 5, () => !!state.lookChanged || (state.theme?.color || 'blue') !== 'blue' || (state.theme?.font || 'system') !== 'system' || !!state.tabTheme || !!state.wallShop || wallState().type !== 'none', () => openLook('bg')],
    ['ai', 'AIの準備をする（がくログのAI・自分のキー）', 15, () => hasKey(), () => openPhoto('guide')],
    ['shop', 'ポイントで何か交換する', 5, () => ptState().owned.length > 0, () => openPoints()],
  ];
  // オフの機能のクエストは出さない（AIがオフなら「AIの準備」はなし）
  const Q = { get list() { return QALL.filter(q => q[0] !== 'ai' || featOn('ai')); } };

  const got = () => { const p = ptState(); if (!Array.isArray(p.quest)) p.quest = []; return p.quest; };
  const ok = q => { try { return !!q[3](); } catch { return false; } };
  const allDone = () => got().includes('all');
  const hidden = () => localStorage.getItem(HIDE) === '1';

  // 上のバーのボタン
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.id = 'qsBtn';
  btn.className = 'qsBtn';
  document.querySelector('body > header')?.append(btn);

  const dlg = document.createElement('dialog');
  dlg.id = 'qsDlg';
  dlg.innerHTML = '<div class="dlgHead"><b>🔰 はじめにやること</b>' +
    '<button type="button" class="x big" data-qsclose aria-label="閉じる">×</button></div><div id="qsBody"></div>';
  document.body.append(dlg);

  const draw = () => {
    const g = got();
    const n = Q.list.filter(q => g.includes(q[0])).length;
    btn.hidden = allDone() || hidden();
    btn.innerHTML = `🔰 <b>${n}/${Q.list.length}</b>`;
    btn.classList.toggle('can', Q.list.some(q => !g.includes(q[0]) && ok(q)));
    if (!dlg.open) return;
    $('#qsBody').innerHTML =
      `<div class="qsBar"><i style="width:${n / Q.list.length * 100}%"></i></div>` +
      '<ul class="qsList">' + Q.list.map(q => {
        const [id, label, pt] = q;
        const b = g.includes(id) ? '<span class="qsGot">✓</span>'
          : ok(q) ? `<button type="button" class="primary" data-qsget="${id}">+${pt}p 受け取る</button>`
          : `<button type="button" data-qsgo="${id}">やる <small>+${pt}p</small></button>`;
        return `<li class="${g.includes(id) ? 'done' : ''}"><span>${label}</span>${b}</li>`;
      }).join('') + '</ul>' +
      `<p class="hint">全部クリアでボーナス+${BONUS}p。クリアしたらこのボタンは消えるよ</p>` +
      '<button type="button" class="qsNever" data-qshide>もう表示しない</button>';
  };

  const give = (key, pt, label) => {
    const p = ptState();
    if (!Array.isArray(p.log)) p.log = [];
    got().push(key);
    p.pt += pt;
    p.log.unshift({ date: ymd(new Date()), get: pt, gift: label, streak: p.log[0]?.streak ?? 0 });
    p.log = p.log.slice(0, 30);
  };

  btn.onclick = () => { dlg.showModal(); draw(); };

  dlg.addEventListener('click', e => {
    if (e.target === dlg || e.target.closest('[data-qsclose]')) return dlg.close();
    if (e.target.closest('[data-qshide]')) {
      localStorage.setItem(HIDE, '1');
      dlg.close();
      draw();
      return toast('ポイントの画面からまた出せるよ');
    }
    const go = QALL.find(q => q[0] === e.target.closest('[data-qsgo]')?.dataset.qsgo);
    if (go) { dlg.close(); return go[4](); }
    const q = QALL.find(q => q[0] === e.target.closest('[data-qsget]')?.dataset.qsget);
    if (!q || got().includes(q[0]) || !ok(q)) return;
    give(q[0], q[2], `はじめに：${q[1]}`);
    let msg = `+${q[2]}p ゲット！`;
    if (Q.list.every(x => got().includes(x[0])) && !allDone()) {
      give('all', BONUS, 'はじめにやること全部クリア');
      msg = `全部クリア！ ボーナス込みで+${q[2] + BONUS}p`;
      setTimeout(() => dlg.close(), 1200);
    }
    save();
    navigator.vibrate?.(30);
    if (typeof renderPtBtn === 'function') renderPtBtn();
    draw();
    toast(msg);
  });

  // 「もう表示しない」にしたあとは、ポイントの画面から戻せる
  const _rp = renderPoints;
  renderPoints = function (...a) {
    const r = _rp.apply(this, a);
    if (hidden() && !allDone())
      $('#ptBody').insertAdjacentHTML('beforeend', '<button type="button" class="qsShow" data-qsshow>🔰 はじめにやることを表示</button>');
    return r;
  };
  ptDlg.addEventListener('click', e => {
    if (!e.target.closest('[data-qsshow]')) return;
    localStorage.removeItem(HIDE);
    ptDlg.close();
    dlg.showModal();
    draw();
  });

  // 何か操作したら、クリアしたか見直す
  let tm = 0;
  const later = () => { clearTimeout(tm); tm = setTimeout(draw, 300); };
  ['click', 'change', 'close'].forEach(t => document.addEventListener(t, later, true));
  draw();
}

/* ===== 通知の画面に「ウィジェットは移ったよ」 ===== */
{
  const nf = $('#setNotify');
  if (nf && isApp) {
    const a = document.createElement('button');
    a.type = 'button';
    a.className = 'wgMoved';
    a.textContent = 'ウィジェットの設定は「壁紙・文字・アイコン」に移ったよ →';
    a.onclick = () => { nf.closest('dialog')?.close(); openLook('wg'); };
    nf.append(a);
  }
}

// Android はアイコンの色を変えられないので、機能をさがすからも外す
if (isApp && !window.Capacitor?.Plugins?.AppIcon) {
  const i = FEATURES.findIndex(f => f.id === 'icon');
  if (i >= 0) FEATURES.splice(i, 1);
}
FEATURES.push({ id: 'widget', name: 'ウィジェット', where: 'その他 → 壁紙・文字・アイコン → 「ウィジェット」タブ', desc: 'ホーム画面のウィジェットの見た目やテーマを変える', kw: 'ウィジェット ホーム画面 テーマ 着せかえ', app: 1, go: () => openLook('wg') });

/* ===== AIの準備を1画面で ===== */
{
  const g = $('#phGuide');
  if (g) {
    [...g.children].forEach(el => el.hidden = true); // 前の説明は隠す（消さない）
    const w = document.createElement('div');
    w.id = 'aiWiz';
    g.prepend(w);
    const P = PROVIDERS.gemini;
    const TEST_URL = P.url.replace(/chat\/completions$/, 'models');
    let step = 0;

    // Google AI Studio の手順（www/guide/ のスクショ）
    // [画像, 説明, 番号]。4 は「キーがもうある人」と「まだない人」で分かれる（アカウントによって最初から1つできてることがある）
    const AW_SHOTS = [
      ['ai-1.jpg', '<b class="awIf">個人のGoogleアカウント（Gmail）でログイン</b>学校のアカウントだと使えないことがあるよ', '1'],
      ['ai-2.jpg', '「利用目的」を聞かれたら「スキップ」でOK', '2'],
      ['ai-3.jpg', '1つ目にチェックして「続行」（2つ目のメールはなくてOK）', '3'],
      ['ai-4.jpg', '<b class="awIf">キーが出てたら</b>キーの横のコピーのボタンを押す', '4'],
      // アプリのボタンから開くと、ふつうは最初のキーが自動でできる。別の入口から開いた人などは、先にプロジェクトがいる
      ['ai-4b.jpg', '<b class="awIf">キーが1つもなかったら</b>一度このアプリの「Googleのページを開く」から開き直してみてね。' +
        'それでもないときは、右上の「API キーを作成」を押す。押せないときや「プロジェクト」を聞かれたら、先にプロジェクトを作成（名前は何でもOK）してから「API キーを作成」。できたキーの横のコピーのボタンを押す', '4'],
    ];
    const dots = n => `<p class="awStep">ステップ ${n}/3</p>`;
    const draw = (msg = '') => {
      w.innerHTML = [
        dots(1) +
        '<p class="awLead">写真やPDFを撮るだけで、時間割・シフト・給与明細をAIが読み取って入れてくれるよ</p>' +
        (PROVIDERS.gaku
          ? '<div class="awGaku"><p class="awLead">キーなしですぐ使える「がくログのAI」</p>' +
            '<p class="hint">準備はいらないよ。1日5回まで（使い切っても、動画の広告を見るとあと5回）。画像はAIの学習には使われない</p>' +
            '<button type="button" class="primary awMain" id="awGaku">がくログのAIを使う</button></div>' +
            '<p class="awLead">回数を気にせず使いたいなら、自分のキー</p>' +
            '<p class="hint">GoogleのAI Studioで無料のキーを取って入れる。準備は数分で終わるよ</p>' +
            '<button type="button" class="awMain" data-aw="1">自分のキーを入れる</button>'
          : '<p class="hint">キーがなくても、ほかの機能は全部使える。準備は数分で終わるよ</p>' +
            '<button type="button" class="primary awMain" data-aw="1">はじめる</button>'),

        dots(2) +
        '<p class="awLead">Googleのページでキーを作ってコピーする</p>' +
        '<p class="hint">こんな画面が順に出るよ。赤い枠のところを押してね（横にめくれる）</p>' +
        // 実際の画面（スマホ）に赤い枠を付けたもの。画面が変わってても分かるように、下に文字でも書く
        '<div class="awShots">' + AW_SHOTS.map(([img, cap, no]) =>
          `<figure><img src="guide/${img}" alt=""><figcaption><b>${no}</b> ${cap}</figcaption></figure>`).join('') + '</div>' +
        `<a class="button primary awMain" href="${P.keyUrl}" target="_blank" rel="noopener">Googleのページを開く</a>` +
        '<p class="hint">AI Studio は18歳以上が条件だよ。画面が違ったら「API キー」のページで、キーの横のコピーのボタンを探してね</p>' +
        `<p class="hint">${esc(P.note)}</p>` +
        '<div class="row split"><button type="button" data-aw="0">戻る</button><button type="button" class="primary" data-aw="2">コピーできた →</button></div>',

        dots(3) +
        '<p class="awLead">コピーしたキーを貼り付けて試す</p>' +
        '<div class="row"><input id="awKey" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="ここに貼り付け" aria-label="APIキー">' +
        '<button type="button" id="awPaste">貼り付け</button></div>' +
        '<button type="button" class="primary awMain" id="awTest">つながるか試す</button>' +
        `<p class="awMsg" id="awMsg">${msg}</p>` +
        '<button type="button" data-aw="1">戻る</button>',

        '<p class="awDone">準備OK！</p>' +
        (state.provider === 'gaku'
          ? '<p class="hint">がくログのAIで読み取るよ。今日あと何回使えるかは、読み取りの画面と 設定 → AI に出るよ</p>'
          : '<p class="hint">キーはこのスマホの中にだけ保存されて、書き出しにも入らないよ</p>') +
        '<button type="button" class="primary awMain" id="awGo">写真から追加へ</button>',
      ][step] +
      (step < 3 ? '<button type="button" class="awOther" id="awOther">OpenRouterやClaudeを使う人はこちら（設定を開く）</button>' : '');
    };

    const keep = key => {
      state.keys = { ...state.keys, gemini: key };
      if (state.provider !== 'gemini' && !state.keys[state.provider]) state.provider = 'gemini';
      save();
      step = 3;
      draw();
      navigator.vibrate?.(30);
    };

    w.addEventListener('click', async e => {
      const to = e.target.closest('[data-aw]');
      if (to) { step = +to.dataset.aw; return draw(); }

      if (e.target.closest('#awPaste')) {
        try {
          $('#awKey').value = (await navigator.clipboard.readText()).trim();
        } catch {
          $('#awKey').focus();
          toast('入力欄を長押しして「ペースト」してね');
        }
        return;
      }

      if (e.target.closest('#awTest')) {
        const key = $('#awKey').value.replace(/\s/g, '');
        const msg = $('#awMsg');
        if (!key) return msg.textContent = 'まだ何も入ってないよ';
        const btn = e.target.closest('#awTest');
        btn.disabled = true;
        msg.textContent = '確かめてる…';
        try {
          const r = await fetch(TEST_URL, { headers: { Authorization: `Bearer ${key}` } });
          if (r.ok) return keep(key);
          if (r.status === 429) { toast('今は使いすぎ制限中。キーは合ってそうだから保存したよ'); return keep(key); }
          msg.textContent = [400, 401, 403].includes(r.status)
            ? 'キーが違うみたい。最後までコピーできてるか見てみて'
            : `うまく確かめられなかった（エラー${r.status}）。少し待ってもう一度試してね`;
        } catch {
          msg.textContent = '通信できなかった。ネットにつながってるか見てみて';
        }
        btn.disabled = false;
        return;
      }

      if (e.target.closest('#awGo')) return openPhoto('pick');

      if (e.target.closest('#awGaku')) {
        state.provider = 'gaku';
        save();
        step = 3;
        draw();
        window.gakuLeftShow?.();
        return;
      }

      if (e.target.closest('#awOther')) {
        photoDlg.close();
        openSettings();
        $('#aiBox').open = true;
      }
    });

    // 準備画面を開くたびに最初から（もう準備できてたら完了画面）
    const _op = openPhoto;
    openPhoto = function (view = 'pick') {
      if (view === 'guide') { step = hasKey() ? 3 : 0; draw(); }
      return _op.call(this, view);
    };
    draw();
  }
}

FEATURES.push({ id: 'photoMemo', name: '画像から予定を読み取る', where: '＋ → 「写真から追加」 → 予定が書いてある画像／カレンダーの上の「画像から予定を追加」 → 予定が書いてある画像', desc: '手帳・手書きのメモ・プリント・LINEやメールのスクショなどから、予定を読み取ってカレンダーに追加する。「明日」「来週の金曜」も日付に直すよ', kw: '予定 手書き 手帳 メモ 紙 プリント 板書 写真 画像 スクショ スクリーンショット LINE ライン メール トーク 読み取り カレンダー', go: () => openPhoto('pick') });

/* ===== Web版では「通知とウィジェット」の欄ごと隠す ===== */
document.documentElement.classList.toggle('isWeb', !isApp);

/* ===== プライバシーポリシー ===== */
const PRIVACY_URL = APP_URL + 'privacy.html';
$('#privacyBtn')?.addEventListener('click', () => openUrl(PRIVACY_URL));
FEATURES.push({ id: 'privacy', name: 'プライバシーポリシー', where: '下の「その他」 → 一番下の「プライバシーポリシー」', desc: 'データをどこに保存して、何を外に送るかの説明', kw: 'プライバシー ポリシー 個人情報 データ 規約', go: () => openUrl(PRIVACY_URL) });

/* ===== 投稿の言葉フィルター ===== */
const NG_WORDS = ['しね', 'ころす', 'きえろ', 'うざい', 'きもい'];
// ↑ ここに増やしていく。ひらがなで書けばOK
const ngNorm = s => String(s || '')
  .normalize('NFKC')
  .toLowerCase()
  .replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x60))
  .replace(/[\s　・.,、。!！?？ー〜_*-]/g, '');
window.ngCheck = text => {
  const t = ngNorm(text);
  return NG_WORDS.some(w => t.includes(ngNorm(w)));
};

/* ===== カレンダー：日付の下のフォームは「＋」を押したときだけ出す ===== */
{
  const bar = $('#dayAddBar');
  const more = $('#evMore');
  bar.after($('#dayTodo'));
  $('.evPre')?.append($('#evChipsHint'));
  more.querySelector('summary').after($('#evShareRow'), $('#evLockRow'));

  let open = '';            // '' | 'todo' | 'task' | 'ev'
  let seen = calSel, wasEd = '', wasMulti = false;
  const sync = () => {
    const ed = ctEdit ? 'task' : evEditId ? 'ev' : '';
    if (ed || calMulti) open = ed || 'ev';
    else if (wasEd || wasMulti || calSel !== seen) open = ''; // 変更・まとめて追加が終わったら、日付を変えたらたたむ
    wasEd = ed; wasMulti = calMulti; seen = calSel;
    $('#dayTodo').hidden = open !== 'todo';
    $('#taskBox').hidden = open !== 'task' || calMulti;
    $('#evBox').hidden = open !== 'ev';
    // 編集中は「＋」を押した状態に見せず、フォームを枠で囲む
    $('#taskBox').classList.toggle('editing', ed === 'task');
    $('#evBox').classList.toggle('editing', ed === 'ev');
    $('.evPre').hidden = ed === 'ev';
    $('#evDateRow').hidden = ed !== 'ev';
    for (const b of bar.querySelectorAll('[data-dayadd]')) {
      b.setAttribute('aria-expanded', String(b.dataset.dayadd === open && !ed));
      b.hidden = calMulti && b.dataset.dayadd !== 'ev';
    }
  };
  const show = (k, focus) => {
    open = k;
    sync();
    if (!k) return;
    $({ todo: '#dayTodo', task: '#taskBox', ev: '#evBox' }[k]).scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    if (focus && k !== 'ev') $(k === 'todo' ? '#dayTodoIn' : '#ctTitle').focus({ preventScroll: true });
  };

  for (const name of ['renderDay', 'renderTaskForm', 'renderPicks']) {
    const f = window[name];
    window[name] = function () { const r = f.apply(this, arguments); sync(); return r; };
  }
  const oc = openCal;
  openCal = function () { open = ''; return oc.apply(this, arguments); };
  const se = startEvEdit;
  startEvEdit = function () {
    se.apply(this, arguments);
    if ($('#evShare')?.value) more.open = true; // メモは「くわしく」の外にあるので、共有のときだけ開く
  };

  bar.addEventListener('click', e => {
    const k = e.target.closest('[data-dayadd]')?.dataset.dayadd;
    if (!k) return;
    const again = open === k && !ctEdit && !evEditId;
    if (ctEdit) endTaskEdit();
    if (evEditId) endEvEdit();
    show(again ? '' : k, true);
  });
  // ＋メニューやホームから来たときも、そのフォームを開いておく
  $('#fabMenu').addEventListener('click', e => {
    const k = { task: 'task', other: 'ev', job: 'ev' }[e.target.closest('[data-fab]')?.dataset.fab];
    if (k) show(k);
  });
  $('#nowCard').addEventListener('click', e => {
    if (e.target.closest('[data-addev]')) show('ev');
  });
  sync();
}

/* ===== ＋ボタンは「今日」だけに出す ===== */
// カレンダーは「＋ ToDo／課題／予定」、時間割はマスのタップと読み込みボタンがあるので
{
  const st0 = showTab;
  const sync = () => { $('#fab').hidden = curTab !== 'today'; closeFab(); };
  showTab = function () { const r = st0.apply(this, arguments); sync(); return r; };
  sync();
}

/* ===== 授業の詳細：開き終わった時点を「変更なし」にする ===== */
// 開いたあとに足される欄（ミニノートなど）で、何もしてないのに「保存する？」と聞かないように
{
  const oc0 = openCourse;
  openCourse = function () {
    const r = oc0.apply(this, arguments);
    const c = cur();
    if (c && $('#courseDlg').open) courseBackup = courseSnap(c);
    return r;
  };
}

/* ===== はじめての人に、使う機能を聞く ===== */
// 答えで機能をオン/オフ。あとから「設定 → 機能」で変えられる（前から使ってる人には出さない）
{
  const QS = [
    ['grid', 'course', '大学の時間割を使う？', '使う', '使わない'],
    ['job', 'job', 'バイトしてる？', 'してる', 'してない'],
    ['share', 'group', '友達や家族と予定を共有する？', 'する', 'しない'],
    ['log', 'memo', '日記やToDoで毎日の記録もする？', 'する', 'しない'],
  ];
  const dlg = document.createElement('dialog');
  dlg.id = 'obDlg';
  dlg.innerHTML = '<div class="dlg"><h2>はじめに少しだけ教えてね</h2>' +
    QS.map(([k, e, q, y, n]) =>
      `<div class="obQ"><p><span class="obIco" data-ico="${e}"></span>${q}</p><div class="obA">` +
      `<label><input type="radio" name="ob-${k}" value="1" checked><span>${y}</span></label>` +
      `<label><input type="radio" name="ob-${k}" value="0"><span>${n}</span></label></div></div>`).join('') +
    '<p class="hint">あとから「設定 → 機能」でいつでも変えられるよ</p>' +
    '<button type="button" class="primary" id="obGo">はじめる</button></div>';
  document.body.append(dlg);

  const yes = k => dlg.querySelector(`input[name="ob-${k}"]:checked`)?.value === '1';
  const done = answered => {
    if (answered) {
      const f = state.features;
      state.useGrid = yes('grid');
      f.job = yes('job');
      f.group = f.share = yes('share');
      f.diary = f.todo = f.memo = f.habit = yes('log');
    }
    state.onboarded = true;
    save(); renderAll();
    if (dlg.open) dlg.close();
    if (answered) toast('準備できたよ。使う機能はあとから「設定 → 機能」で変えられるよ');
  };
  $('#obGo').onclick = () => done(true);
  // Esc で閉じたら、全部オンのまま始める
  dlg.addEventListener('cancel', e => { e.preventDefault(); done(false); });

  if (!state.onboarded) setTimeout(() => { if (!state.onboarded && !dlg.open) dlg.showModal(); }, 300);
}

/* ===== 試験前モード：試験と授業をつなぐ・ノートと写真を見返す ===== */
// 予定の「授業」欄（種類が試験のときだけ）。null＝欄が出てない（今のつながりを触らない）、{}＝名前から自動、{ cid }＝選んだ授業か 'none'
function examCidOf(kind) {
  if (kind !== 'exam') return {};
  if ($('#evCourseRow').hidden) return null;
  const v = $('#evCourse').value;
  return v ? { cid: v } : {};
}
function syncEvCourse() {
  const row = $('#evCourseRow'), sel = $('#evCourse');
  const ed = evEditId ? findAnyEv(evEditId) : null;
  // 共有した予定はつながない（グループの人の授業とは関係ないので）
  const show = $('#evKind').value === 'exam' && featOn('exam') && state.useGrid && courses().length > 0 && !ed?.gid;
  row.hidden = !show;
  if (!show) return;
  const keep = ed && syncEvCourse.was !== ed.id ? (ed.cid || '') : sel.value;
  syncEvCourse.was = ed?.id || '';
  const auto = examCourse({ title: $('#evTitle').value });
  sel.innerHTML = `<option value="">自動（${auto ? esc(nm(auto)) : '名前から'}）</option>` +
    courses().map(c => `<option value="${c.id}">${esc(nm(c) || '名前なし')}${slotLabel(c)}</option>`).join('') +
    '<option value="none">つながない</option>';
  sel.value = [...sel.options].some(o => o.value === keep) ? keep : '';
}
{
  const se = startEvEdit;
  startEvEdit = function () { const r = se.apply(this, arguments); syncEvCourse(); return r; };
  const ee = endEvEdit;
  endEvEdit = function () { const r = ee.apply(this, arguments); $('#evCourse').value = ''; syncEvCourse.was = ''; syncEvCourse(); return r; };
  $('#evKind').addEventListener('change', syncEvCourse);
  $('#evTitle').addEventListener('input', syncEvCourse);
  syncEvCourse();

  // 見返す画面
  const dlg = document.createElement('dialog');
  dlg.id = 'exDlg';
  dlg.innerHTML = '<div class="dlg"><div class="dlgHead"><h2 id="exTitle"></h2>' +
    '<button type="button" class="x big" id="exX" aria-label="閉じる">×</button></div>' +
    '<div class="exTabs"><button type="button" data-exmode="notes" data-ico="note">ノート</button>' +
    '<button type="button" data-exmode="pics" data-ico="image">写真</button></div>' +
    '<div id="exBody"></div></div>';
  document.body.append(dlg);
  let cur = null, mode = 'notes';
  const urls = new Map(); // 写真のキー → 表示用URL
  const url = async key => {
    if (!urls.has(key)) {
      const b = await window.mnGetPic?.(key).catch(() => null);
      urls.set(key, b ? URL.createObjectURL(b) : '');
    }
    return urls.get(key);
  };
  const pic = async key => { const u = await url(key); return u ? `<div class="mnPic"><img src="${u}" alt=""></div>` : ''; };
  const draw = async () => {
    const ns = (cur.notes || []).slice().sort((a, b) => b.date.localeCompare(a.date) || (a.cont || 1) - (b.cont || 1));
    for (const b of dlg.querySelectorAll('[data-exmode]')) b.classList.toggle('on', b.dataset.exmode === mode);
    let h = '';
    if (mode === 'notes') {
      for (const n of ns) h += `<div class="exNote"><div class="memo-date">${md(parseYmd(n.date))}${n.cont ? '（続き）' : ''}</div>` +
        (n.text ? `<div class="exText">${esc(n.text)}</div>` : '') +
        `<div class="mnPics">${(await Promise.all(n.pics.map(pic))).join('')}</div></div>`;
      h ||= '<p class="muted">この授業のミニノートはまだないよ</p>';
    } else {
      const keys = ns.flatMap(n => n.pics);
      h = keys.length ? `<div class="mnPics exGrid">${(await Promise.all(keys.map(pic))).join('')}</div>`
        : '<p class="muted">この授業の写真はまだないよ</p>';
    }
    $('#exBody').innerHTML = h;
  };
  window.openExamReview = (cid, m = 'notes') => {
    cur = findCourse(cid);
    if (!cur) return;
    mode = m;
    $('#exTitle').textContent = `${nm(cur)}を見返す`;
    dlg.showModal();
    draw();
  };
  dlg.addEventListener('click', e => {
    const m = e.target.closest('[data-exmode]')?.dataset.exmode;
    if (m && m !== mode) { mode = m; draw(); }
  });
  $('#exX').onclick = () => dlg.close();
  dlg.addEventListener('close', () => { for (const u of urls.values()) if (u) URL.revokeObjectURL(u); urls.clear(); });

  // 今日画面の試験の行のボタン
  $('#nowCard').addEventListener('click', e => {
    const b = e.target.closest('[data-exnotes], [data-expics], [data-exlink]');
    if (!b) return;
    if (b.dataset.exnotes) return openExamReview(b.dataset.exnotes, 'notes');
    if (b.dataset.expics) return openExamReview(b.dataset.expics, 'pics');
    // 授業とつなぐ：カレンダーでその試験を開いて、「授業」欄へ
    const ev = state.events.find(x => x.id === b.dataset.exlink);
    if (!ev) return;
    showTab('cal');
    calSel = ev.date;
    const d = parseYmd(ev.date);
    calMonth = new Date(d.getFullYear(), d.getMonth(), 1);
    renderCal(); renderDay();
    startEvEdit(ev.id);
    setTimeout(() => { $('#evCourseRow').scrollIntoView({ block: 'center', behavior: 'smooth' }); $('#evCourse').focus({ preventScroll: true }); }, 100);
  });
}
// 追加したら「授業」は自動に戻す（次の試験が前の授業につながらないように）
$('#evAdd').addEventListener('click', () => { $('#evCourse').value = ''; syncEvCourse(); });

/* ===== カレンダー：週のはじまりをカレンダーの下でも変えられる ===== */
// 設定の「使い方」と同じ state.weekStart。選んだらすぐ描き直して保存
{
  const sel = $('#calWeekStart');
  const sync = () => { sel.value = state.weekStart === 'sun' ? 'sun' : 'mon'; };
  sel.onchange = () => {
    state.weekStart = sel.value === 'sun' ? 'sun' : 'mon';
    save();
    renderCal();
  };
  const rc = renderCal;
  renderCal = function () { sync(); return rc.apply(this, arguments); };
  sync();
}

/* ===== カレンダー：どの予定を出すか（自分の予定・共有グループごと） ===== */
// 上の「画像から予定を追加」の横に半分の幅で置く。グループに入ってないときは出さない
{
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.id = 'calShow';
  btn.dataset.ico = 'group';
  $('#evPhoto').after(btn);
  const dlg = document.createElement('dialog');
  dlg.id = 'calShowDlg';
  dlg.innerHTML = '<div class="dlg"><div class="dlgHead"><h2>カレンダーに出す予定</h2>' +
    '<button type="button" class="x big" data-close aria-label="閉じる">×</button></div>' +
    '<p class="hint" id="calShowHint"></p>' +
    '<div id="calShowList" class="calShowList"></div>' +
    '<button type="button" id="calShowGroup" data-ico="group">共有グループを作る・入る</button>' +
    '<button type="button" class="primary" data-close>OK</button></div>';
  document.body.append(dlg);

  const groups = () => Object.entries(grNames);
  const srcs = () => [['me', '自分の予定']].concat(groups().map(([id, name]) => [id, name || 'グループ']));
  function label() {
    const on = srcs().filter(([id]) => !state.calHide.includes(id));
    if (on.length === srcs().length) return 'すべて';
    if (!on.length) return 'なし';
    return on.length === 1 ? on[0][1] : `${on.length}つ`;
  }
  function sync() {
    // 共有グループの機能がオンなら、まだグループがなくても出す（ここから作れる）
    btn.hidden = !featOn('group');
    // 1段に並ぶので、グループの名前が長いときは6文字まで（全部の名前は読み上げと、押した先の一覧で分かる）
    const lb = label();
    btn.textContent = groups().length ? `表示：${lb.length > 6 ? lb.slice(0, 6) + '…' : lb}` : '共有';
    btn.setAttribute('aria-label', groups().length ? `カレンダーに出す予定（今は${label()}）` : '共有グループ');
    // 切り替えと同じ1段に並ぶので、見える名前は短く（読み上げは下の長い名前）
    $('#evPhoto').textContent = '画像';
    $('#evPhoto').setAttribute('aria-label', '画像から予定を追加');
    // 画像から（AIオフで隠れる）も、これも出ないときは段ごと隠す
    const bar = $('#calBar');
    bar.hidden = false;
    bar.hidden = ![...bar.children].some(b => getComputedStyle(b).display !== 'none');
  }
  function renderList() {
    const has = groups().length;
    $('#calShowHint').textContent = has
      ? 'チェックを外すと、カレンダーに出なくなるよ（今日の画面や通知はそのまま）。「自分の予定」を外すと、自分の課題も出なくなる。授業はいつも出る'
      : '共有グループを作ると、家族や友達と予定を一緒に見られるよ。グループの予定を出すか、ここで選べるようになる';
    $('#calShowGroup').textContent = has ? '共有グループの設定' : '共有グループを作る・入る';
    dlg.querySelector('h2').textContent = has ? 'カレンダーに出す予定' : '共有グループ';
    $('#calShowList').hidden = !has;
    $('#calShowList').innerHTML = srcs().map(([id, name]) =>
      `<label class="inline"><input type="checkbox" data-calsrc="${esc(id)}"${state.calHide.includes(id) ? '' : ' checked'}> ` +
      `<span data-ico="${id === 'me' ? 'person' : 'group'}"></span>${esc(name)}</label>`).join('');
  }
  btn.onclick = () => { renderList(); dlg.showModal(); };
  dlg.addEventListener('click', e => {
    if (e.target === dlg || e.target.closest('[data-close]')) dlg.close();
    if (e.target.id === 'calShowGroup') { dlg.close(); $('#groupBtn').click(); }
  });
  dlg.addEventListener('change', e => {
    const id = e.target.dataset.calsrc;
    if (id == null) return;
    state.calHide = e.target.checked ? state.calHide.filter(x => x !== id) : [...new Set(state.calHide.concat(id))];
    save();
    renderCal();
    if (calSel) renderDay();
  });
  const rc = renderCal;
  renderCal = function () { sync(); return rc.apply(this, arguments); };
  sync();
}

/* ===== 予定の「いつもの場所」 ===== */
// 予定の名前を入れたら、その名前のいつもの場所をメモに入れておく（自分で書いたメモは変えない）
{
  const row = document.createElement('div');
  row.id = 'evPlaceRow';
  row.className = 'evPlaceRow';
  $('#evMemo').after(row);
  let auto = ''; // 自動で入れたメモ。書きかえられてなければ、名前を変えたときに入れ直す
  const sync = () => {
    const t = $('#evTitle').value.trim(), def = evPlaceDefault(t);
    row.hidden = !t;
    row.innerHTML = !t ? '' : def
      ? `${PIN} 「${esc(t)}」のいつもの場所：<b>${esc(def)}</b> <button type="button" id="evPlaceSet">変える</button>`
      : `<button type="button" id="evPlaceSet">${PIN} 「${esc(t)}」のいつもの場所を決める</button>`;
    syncMore();
    if (evEditId) return;
    const memo = $('#evMemo');
    if (!memo.value) auto = '';
    if (memo.value === auto) memo.value = auto = def ? memoWithPlace('', def) : '';
  };
  // 「くわしく」の中身（まとめて追加・共有・ロック）が全部隠れてるとき（変更中で共有グループなしなど）は、枠ごと隠す
  const more = $('#evMore');
  const syncMore = () => { more.hidden = ![...more.children].some(el => el.tagName !== 'SUMMARY' && !el.hidden); };
  const rd = renderDay;
  renderDay = function () { const r = rd.apply(this, arguments); syncMore(); return r; };
  $('#evTitle').addEventListener('input', sync);
  $('#evChips').addEventListener('click', () => setTimeout(sync, 0));
  $('#evAdd').addEventListener('click', () => setTimeout(sync, 0));
  for (const name of ['startEvEdit', 'endEvEdit']) {
    const f = window[name];
    window[name] = function () { const r = f.apply(this, arguments); sync(); return r; };
  }
  row.addEventListener('click', async e => {
    if (e.target.id !== 'evPlaceSet') return;
    const t = $('#evTitle').value.trim();
    const v = await askLine(`「${t}」のいつもの場所`, evPlaceDefault(t), { max: 60, placeholder: '例：駅前店（空にすると消す）' });
    if (v == null) return;
    setEvPlace(t, v);
    save();
    // 今のメモの場所の行も変える
    const memo = $('#evMemo'), was = memo.value === auto;
    if (v.trim()) memo.value = memoWithPlace(memo.value, v);
    if (was) auto = memo.value;
    sync();
    toast(v.trim() ? `「${t}」の場所は「${v.trim()}」で覚えたよ` : `「${t}」のいつもの場所を消したよ`);
  });
  sync();

  // シフト表：バイト先を変えたら、そのバイト先のいつもの場所に
  const job = $('#shJob'), place = $('#shPlace');
  const syncSh = () => { place.value = evPlaceDefault(job.value); };
  job.addEventListener('input', syncSh);
  job.addEventListener('change', syncSh);
  job.closest('.dlg')?.addEventListener('click', e => { if (e.target.closest('[data-shj]')) setTimeout(syncSh, 0); });
}

/* ===== この日の予定：タップで変更できるのを知らせる ===== */
// 行の右の ✎ は CSS。初めての人には、一度変更するまでヒントも出す
{
  const rd = renderDay;
  renderDay = function () {
    const r = rd.apply(this, arguments);
    const list = $('#dayList');
    if (!state.evTapSeen && list.querySelector('[data-evedit], [data-taskedit]'))
      list.insertAdjacentHTML('beforeend', '<li class="evTapHint">予定や課題をタップすると、変更・削除できるよ</li>');
    return r;
  };
  for (const name of ['startEvEdit', 'startTaskEdit']) {
    const f = window[name];
    window[name] = function () {
      if (!state.evTapSeen) { state.evTapSeen = true; save(); }
      return f.apply(this, arguments);
    };
  }
}

/* ===== 写真の編集（切り取り・回転・スキャン・くっきり・白黒） ===== */
// window.editPhoto(blob, { fresh, scan }) → 編集した写真（JPEG）。やめたら・何も変えてなければ null
//   fresh：撮った・選んだばかりの写真（やめるボタンが「そのまま使う」になる）
//   scan：紙の四隅を合わせる画面から始める
// スキャン：四隅を合わせて「まっすぐにする」と、台形をまっすぐに直して、影をとって紙を白くする
{
  const dlg = document.createElement('dialog');
  dlg.id = 'peDlg';
  dlg.innerHTML = '<div class="dlg">' +
    '<div class="dlgHead"><h2>写真を編集</h2>' +
    '<button type="button" class="x big" data-pe="cancel" aria-label="閉じる">×</button></div>' +
    '<p class="hint" id="peHint"></p>' +
    '<div class="peWrap"><canvas id="peCv"></canvas></div>' +
    '<div class="peTools" id="peTools">' +
    '<button type="button" data-pe="rot">↻ 回転</button>' +
    '<button type="button" data-pe="scan">スキャン</button>' +
    '<button type="button" data-pe="enh" aria-pressed="false">くっきり</button>' +
    '<button type="button" data-pe="gray" aria-pressed="false">◐ 白黒</button>' +
    '<button type="button" data-pe="reset">元に戻す</button></div>' +
    '<div class="peTools peQuad" id="peQuad" hidden>' +
    '<button type="button" data-pe="qall">全体にする</button>' +
    '<button type="button" data-pe="qauto">自動で合わせる</button>' +
    '<button type="button" class="primary" data-pe="flat">まっすぐにする</button></div>' +
    '<label class="peAsk"><input type="checkbox" id="peAuto"> 写真を撮ったら・選んだら、すぐこの画面を出す</label>' +
    '<div class="peBtns"><button type="button" data-pe="cancel" id="peCancel">やめる</button>' +
    '<button type="button" class="primary" data-pe="ok">決定</button></div></div>';
  document.body.append(dlg);
  const cv = dlg.querySelector('#peCv');

  let img = null, rot = 0, crop = null, enh = false, gray = false, drag = null, done = null, fresh = false;
  let base = null; // 回したあとの写真（長い辺 2000px まで）
  let quad = null; // スキャンで合わせてる四隅 [左上, 右上, 右下, 左下]（0〜1）。null なら切り取りの画面
  let flat = null; // まっすぐにしたあとの写真（あれば base の代わり）
  const src = () => flat || base;

  function makeBase() {
    const s = Math.min(1, 2000 / Math.max(img.width, img.height));
    const w = Math.round(img.width * s), h = Math.round(img.height * s);
    base = document.createElement('canvas');
    [base.width, base.height] = rot % 2 ? [h, w] : [w, h];
    const ctx = base.getContext('2d');
    ctx.translate(base.width / 2, base.height / 2);
    ctx.rotate(rot * Math.PI / 2);
    ctx.drawImage(img, -w / 2, -h / 2, w, h);
    flat = null;
  }
  const rectOf = (a, b) => ({ x: Math.min(a.x, b.x), y: Math.min(a.y, b.y), w: Math.abs(a.x - b.x), h: Math.abs(a.y - b.y) });
  const QALL = () => [{ x: .04, y: .04 }, { x: .96, y: .04 }, { x: .96, y: .96 }, { x: .04, y: .96 }];

  // ----- 紙の四隅をさがす（小さくして、真ん中と同じ明るさのかたまりの角） -----
  function findQuad(c) {
    const s = Math.min(1, 220 / Math.max(c.width, c.height));
    const w = Math.max(8, Math.round(c.width * s)), h = Math.max(8, Math.round(c.height * s));
    const sm = document.createElement('canvas'); sm.width = w; sm.height = h;
    const x2 = sm.getContext('2d', { willReadFrequently: true });
    x2.drawImage(c, 0, 0, w, h);
    const p = x2.getImageData(0, 0, w, h).data, g = new Float32Array(w * h);
    for (let i = 0; i < w * h; i++) g[i] = 0.299 * p[i * 4] + 0.587 * p[i * 4 + 1] + 0.114 * p[i * 4 + 2];
    // 明るさの山を2つに分ける（大津の方法）
    const hist = new Array(256).fill(0);
    for (const v of g) hist[v | 0]++;
    let sum = 0; for (let i = 0; i < 256; i++) sum += i * hist[i];
    let sB = 0, wB = 0, best = 0, th = 128;
    for (let t = 0; t < 256; t++) {
      wB += hist[t]; if (!wB) continue;
      const wF = w * h - wB; if (!wF) break;
      sB += t * hist[t];
      const d = sB / wB - (sum - sB) / wF, v = wB * wF * d * d;
      if (v > best) { best = v; th = t; }
    }
    // 真ん中あたりが明るい側か暗い側か（白い紙・黒板どっちでも）
    let cb = 0, cn = 0;
    for (let y = Math.round(h * .4); y < h * .6; y++) for (let x = Math.round(w * .4); x < w * .6; x++) { cb += g[y * w + x] > th; cn++; }
    const want = cb * 2 >= cn;
    const on = i => (g[i] > th) === want;
    // 真ん中から、つながってる同じ側の画素を集める
    const seen = new Uint8Array(w * h), st = [];
    const c0 = Math.round(h / 2) * w + Math.round(w / 2);
    let start = -1;
    for (let r = 0; r < Math.min(w, h) / 4 && start < 0; r++)
      for (const i of [c0 + r, c0 - r, c0 + r * w, c0 - r * w]) if (i >= 0 && i < w * h && on(i)) { start = i; break; }
    if (start < 0) return null;
    st.push(start); seen[start] = 1;
    let n = 0, tl = null, tr = null, br = null, bl = null, edge = 0;
    while (st.length) {
      const i = st.pop(), x = i % w, y = (i / w) | 0;
      n++;
      if (x === 0 || y === 0 || x === w - 1 || y === h - 1) edge++;
      if (!tl || x + y < tl.x + tl.y) tl = { x, y };
      if (!br || x + y > br.x + br.y) br = { x, y };
      if (!tr || x - y > tr.x - tr.y) tr = { x, y };
      if (!bl || x - y < bl.x - bl.y) bl = { x, y };
      for (const j of [x > 0 && i - 1, x < w - 1 && i + 1, y > 0 && i - w, y < h - 1 && i + w])
        if (j !== false && !seen[j] && on(j)) { seen[j] = 1; st.push(j); }
    }
    // 小さすぎる・画面いっぱい（ふちにべったり）なら見つからなかったことにする
    if (n < w * h * 0.12 || edge > (w + h) * 1.2) return null;
    return [tl, tr, br, bl].map(q => ({ x: (q.x + .5) / w, y: (q.y + .5) / h }));
  }

  // ----- 台形をまっすぐに（射影変換）＋影をとって紙を白く -----
  // 四角 (0,0)-(1,1) から四隅 q への変換の係数
  function homo(q) {
    const [p0, p1, p2, p3] = q;
    const dx1 = p1.x - p2.x, dx2 = p3.x - p2.x, dy1 = p1.y - p2.y, dy2 = p3.y - p2.y;
    const sx = p0.x - p1.x + p2.x - p3.x, sy = p0.y - p1.y + p2.y - p3.y;
    const den = dx1 * dy2 - dx2 * dy1 || 1e-9;
    const g = (sx * dy2 - dx2 * sy) / den, hh = (dx1 * sy - sx * dy1) / den;
    return [p1.x - p0.x + g * p1.x, p3.x - p0.x + hh * p3.x, p0.x, p1.y - p0.y + g * p1.y, p3.y - p0.y + hh * p3.y, p0.y, g, hh];
  }
  function flatten(c, q) {
    const W0 = c.width, H0 = c.height;
    const P = q.map(p => ({ x: p.x * W0, y: p.y * H0 }));
    const len = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
    let W = (len(P[0], P[1]) + len(P[3], P[2])) / 2, H = (len(P[0], P[3]) + len(P[1], P[2])) / 2;
    const s = Math.min(1, 1800 / Math.max(W, H));
    W = Math.max(8, Math.round(W * s)); H = Math.max(8, Math.round(H * s));
    const [a, b, cc, d, e, f, g, h] = homo(P);
    const sp = c.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, W0, H0).data;
    const out = document.createElement('canvas'); out.width = W; out.height = H;
    const ox = out.getContext('2d', { willReadFrequently: true }), od = ox.createImageData(W, H), op = od.data;
    for (let y = 0; y < H; y++) {
      const v = (y + .5) / H;
      for (let x = 0; x < W; x++) {
        const u = (x + .5) / W, z = g * u + h * v + 1;
        let X = (a * u + b * v + cc) / z - .5, Y = (d * u + e * v + f) / z - .5;
        X = Math.max(0, Math.min(W0 - 1.001, X)); Y = Math.max(0, Math.min(H0 - 1.001, Y));
        const x0 = X | 0, y0 = Y | 0, fx = X - x0, fy = Y - y0, i0 = (y0 * W0 + x0) * 4, i1 = i0 + W0 * 4, o = (y * W + x) * 4;
        for (let k = 0; k < 3; k++)
          op[o + k] = (sp[i0 + k] * (1 - fx) + sp[i0 + 4 + k] * fx) * (1 - fy) + (sp[i1 + k] * (1 - fx) + sp[i1 + 4 + k] * fx) * fy;
        op[o + 3] = 255;
      }
    }
    paper(op, W, H, out);
    ox.putImageData(od, 0, 0);
    return out;
  }
  // 影・明るさのむらをとる：ぼかした「紙の色」で割って、紙を白に。黒板（暗い紙）なら明るさを広げるだけ
  function paper(p, W, H) {
    const bw = Math.max(4, Math.round(W / 24)), bh = Math.max(4, Math.round(H / 24));
    const sm = document.createElement('canvas'); sm.width = bw; sm.height = bh;
    const full = document.createElement('canvas'); full.width = W; full.height = H;
    full.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(p), W, H), 0, 0);
    // 少しずつ小さくして、字を消した「紙の色」を作る（明るい方を拾うように、小さくしたあと膨らませる）
    let cur = full;
    while (cur.width / 2 > bw * 2) {
      const n = document.createElement('canvas'); n.width = Math.round(cur.width / 2); n.height = Math.round(cur.height / 2);
      n.getContext('2d').drawImage(cur, 0, 0, n.width, n.height); cur = n;
    }
    const sx = sm.getContext('2d', { willReadFrequently: true });
    sx.drawImage(cur, 0, 0, bw, bh);
    const sd = sx.getImageData(0, 0, bw, bh), s = sd.data, m = new Uint8ClampedArray(s);
    let lum = 0;
    for (let y = 0; y < bh; y++) for (let x = 0; x < bw; x++) {
      const o = (y * bw + x) * 4;
      for (let k = 0; k < 3; k++) {
        let v = 0;
        for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
          const yy = Math.max(0, Math.min(bh - 1, y + dy)), xx = Math.max(0, Math.min(bw - 1, x + dx));
          v = Math.max(v, s[(yy * bw + xx) * 4 + k]);
        }
        m[o + k] = v;
      }
      lum += 0.299 * m[o] + 0.587 * m[o + 1] + 0.114 * m[o + 2];
    }
    lum /= bw * bh;
    const dark = lum < 110; // 黒板・暗い紙
    if (!dark) {
      sd.data.set(m); sx.putImageData(sd, 0, 0);
      const bg = document.createElement('canvas'); bg.width = W; bg.height = H;
      const bx = bg.getContext('2d', { willReadFrequently: true });
      bx.imageSmoothingQuality = 'high';
      bx.drawImage(sm, 0, 0, W, H);
      const b = bx.getImageData(0, 0, W, H).data;
      for (let i = 0; i < p.length; i += 4) for (let k = 0; k < 3; k++) {
        const v = p[i + k] / Math.max(40, b[i + k]); // 1 = 紙の色
        p[i + k] = v >= .9 ? 255 : 255 * Math.pow(Math.max(0, v / .9), 1.6); // 紙は真っ白、字は濃く
      }
    } else {
      // 黒板：明るさを広げる（下と上の 2% を捨てて伸ばす）
      const h = new Array(256).fill(0);
      for (let i = 0; i < p.length; i += 4) h[(0.299 * p[i] + 0.587 * p[i + 1] + 0.114 * p[i + 2]) | 0]++;
      const nPx = p.length / 4; let lo = 0, hi = 255, acc = 0;
      for (let i = 0; i < 256; i++) { acc += h[i]; if (acc > nPx * .02) { lo = i; break; } }
      acc = 0;
      for (let i = 255; i >= 0; i--) { acc += h[i]; if (acc > nPx * .02) { hi = i; break; } }
      const k2 = 255 / Math.max(20, hi - lo);
      for (let i = 0; i < p.length; i += 4) for (let k = 0; k < 3; k++) p[i + k] = (p[i + k] - lo) * k2;
    }
  }

  // 画面に出す（くっきり・白黒は CSS の filter で見せる。保存するときは画素を直接いじる）
  let view = 1; // 画面の大きさ ÷ 写真の大きさ
  function draw() {
    if (!base) return; // すぐ閉じたあとに、開いたときの描き直しが来ることがある
    const S = src();
    const box = dlg.querySelector('.peWrap');
    const maxW = Math.max(200, box.clientWidth || 320), maxH = Math.max(200, Math.round(window.innerHeight * 0.55));
    const s = Math.min(maxW / S.width, maxH / S.height, 1);
    view = s;
    cv.width = Math.round(S.width * s);
    cv.height = Math.round(S.height * s);
    const ctx = cv.getContext('2d');
    ctx.drawImage(S, 0, 0, cv.width, cv.height);
    cv.style.filter = quad ? 'none' : [enh ? 'contrast(1.35) brightness(1.08)' : '', gray ? 'grayscale(1)' : ''].join(' ').trim() || 'none';
    const W = cv.width, H = cv.height;
    if (quad) {
      // 四隅の外を暗く、枠と丸い持ち手
      ctx.save();
      ctx.beginPath(); ctx.rect(0, 0, W, H);
      ctx.moveTo(quad[0].x * W, quad[0].y * H);
      for (const q of [quad[3], quad[2], quad[1]]) ctx.lineTo(q.x * W, q.y * H);
      ctx.closePath();
      ctx.fillStyle = 'rgba(0,0,0,.5)'; ctx.fill('evenodd');
      ctx.beginPath(); quad.forEach((q, i) => ctx[i ? 'lineTo' : 'moveTo'](q.x * W, q.y * H)); ctx.closePath();
      ctx.strokeStyle = '#ffd43b'; ctx.lineWidth = 2; ctx.stroke();
      for (const [i, q] of quad.entries()) {
        ctx.beginPath(); ctx.arc(q.x * W, q.y * H, drag?.i === i ? 13 : 10, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255,212,59,.35)'; ctx.fill(); ctx.lineWidth = 2.5; ctx.stroke();
      }
      ctx.restore();
    } else {
      const r = drag ? rectOf(drag.a, drag.b) : crop;
      if (r) {
        const x = r.x * W, y = r.y * H, w = r.w * W, h = r.h * H;
        ctx.fillStyle = 'rgba(0,0,0,.5)'; // 切り取る外側を暗く
        ctx.fillRect(0, 0, W, y);
        ctx.fillRect(0, y + h, W, H - y - h);
        ctx.fillRect(0, y, x, h);
        ctx.fillRect(x + w, y, W - x - w, h);
        ctx.strokeStyle = '#ffd43b';
        ctx.lineWidth = 2;
        ctx.strokeRect(x, y, w, h);
      }
    }
    dlg.querySelector('#peTools').hidden = !!quad;
    dlg.querySelector('#peQuad').hidden = !quad;
    dlg.querySelector('#peHint').textContent = quad
      ? '黄色の丸を紙の四隅に合わせて「まっすぐにする」を押してね'
      : flat ? 'まっすぐにしたよ。さらに指でなぞると切り取れるよ' : '残したいところを指でなぞると切り取れるよ。紙やプリントは「スキャン」';
    dlg.querySelector('[data-pe="enh"]').setAttribute('aria-pressed', String(enh));
    dlg.querySelector('[data-pe="gray"]').setAttribute('aria-pressed', String(gray));
    dlg.querySelector('[data-pe="scan"]').setAttribute('aria-pressed', String(!!flat));
  }
  const pt = e => {
    const r = cv.getBoundingClientRect();
    return { x: Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)), y: Math.max(0, Math.min(1, (e.clientY - r.top) / r.height)) };
  };
  cv.addEventListener('pointerdown', e => {
    e.preventDefault(); cv.setPointerCapture(e.pointerId);
    const p = pt(e);
    if (quad) {
      // いちばん近い角をつかむ（指の分だけずらして動かす）
      const r = cv.getBoundingClientRect();
      const dist = q => Math.hypot((q.x - p.x) * r.width, (q.y - p.y) * r.height);
      const i = quad.reduce((bi, q, k) => dist(q) < dist(quad[bi]) ? k : bi, 0);
      drag = { i, off: { x: quad[i].x - p.x, y: quad[i].y - p.y } };
      return draw();
    }
    drag = { a: p, b: p };
  });
  cv.addEventListener('pointermove', e => {
    if (!drag) return;
    const p = pt(e);
    if (quad) quad[drag.i] = { x: Math.max(0, Math.min(1, p.x + drag.off.x)), y: Math.max(0, Math.min(1, p.y + drag.off.y)) };
    else drag.b = p;
    draw();
  });
  cv.addEventListener('pointerup', () => {
    if (!drag) return;
    if (!quad) {
      const r = rectOf(drag.a, drag.b);
      if (r.w > 0.04 && r.h > 0.04) crop = r; // 小さすぎるのはタップの誤爆
    }
    drag = null;
    draw();
  });
  cv.addEventListener('pointercancel', () => { drag = null; draw(); });

  // 保存する写真を作る（長い辺 1280px、スキャンした紙は字が読めるように 1600px。くっきり・白黒は画素を直接）
  function output() {
    const S = src();
    const r = crop || { x: 0, y: 0, w: 1, h: 1 };
    const sx = r.x * S.width, sy = r.y * S.height, sw = r.w * S.width, sh = r.h * S.height;
    const s = Math.min(1, (flat ? 1600 : 1280) / Math.max(sw, sh));
    const out = document.createElement('canvas');
    out.width = Math.max(1, Math.round(sw * s));
    out.height = Math.max(1, Math.round(sh * s));
    const ctx = out.getContext('2d');
    ctx.drawImage(S, sx, sy, sw, sh, 0, 0, out.width, out.height);
    if (enh || gray) {
      const d = ctx.getImageData(0, 0, out.width, out.height), p = d.data;
      for (let i = 0; i < p.length; i += 4) {
        let r = p[i], g = p[i + 1], b = p[i + 2];
        if (enh) { r = (r - 128) * 1.35 + 138; g = (g - 128) * 1.35 + 138; b = (b - 128) * 1.35 + 138; }
        if (gray) r = g = b = 0.299 * r + 0.587 * g + 0.114 * b;
        p[i] = r; p[i + 1] = g; p[i + 2] = b; // Uint8ClampedArray なので 0〜255 に収まる
      }
      ctx.putImageData(d, 0, 0);
    }
    return new Promise(ok => out.toBlob(ok, 'image/jpeg', 0.85));
  }

  function finish(b) {
    if (dlg.open) dlg.close();
    if (img?.src) URL.revokeObjectURL(img.src);
    img = base = flat = quad = null;
    const f = done;
    done = null;
    f?.(b);
  }
  const startQuad = () => { crop = null; flat = null; quad = findQuad(base) || QALL(); };
  dlg.addEventListener('click', async e => {
    const k = e.target.closest('[data-pe]')?.dataset.pe;
    if (!k) return;
    if (k === 'cancel') return finish(null);
    if (k === 'ok') {
      if (quad) { flat = flatten(base, quad); quad = null; } // 四隅を合わせたまま決定したら、まっすぐにしてから
      return finish(rot || crop || flat || enh || gray ? await output() : null);
    }
    if (k === 'rot') { rot = (rot + 1) % 4; crop = null; makeBase(); }
    if (k === 'scan') startQuad();
    if (k === 'qall') quad = QALL();
    if (k === 'qauto') quad = findQuad(base) || (toast?.('紙のふちが見つからなかった。丸を動かして合わせてね'), quad);
    if (k === 'flat') {
      dlg.querySelector('[data-pe="flat"]').disabled = true;
      await new Promise(r => setTimeout(r, 30)); // 「まっすぐにする」が押された見た目を先に出す
      try { flat = flatten(base, quad); } finally { dlg.querySelector('[data-pe="flat"]').disabled = false; }
      quad = null; crop = null; enh = false;
    }
    if (k === 'enh') enh = !enh;
    if (k === 'gray') gray = !gray;
    if (k === 'reset') { rot = 0; crop = null; quad = null; enh = gray = false; makeBase(); }
    draw();
  });
  dlg.addEventListener('cancel', e => { e.preventDefault(); finish(null); });
  dlg.querySelector('#peAuto').onchange = e => { state.snapEdit = e.target.checked; save(); };

  window.editPhoto = (blob, opt = {}) => new Promise((ok, ng) => {
    const im = new Image();
    im.onload = () => {
      img = im; rot = 0; crop = null; quad = null; enh = gray = false; drag = null; done = ok;
      fresh = !!opt.fresh;
      makeBase();
      if (opt.scan) startQuad();
      dlg.querySelector('#peCancel').textContent = fresh ? 'そのまま使う' : 'やめる';
      dlg.querySelector('#peAuto').checked = state.snapEdit !== false;
      dlg.querySelector('.peAsk').hidden = !fresh;
      dlg.showModal();
      requestAnimationFrame(draw); // 開いてから大きさを測る
    };
    im.onerror = () => ng(new Error('写真が読めなかった'));
    im.src = URL.createObjectURL(blob);
  });
  // 撮った・選んだ写真を、ミニノートに入れる形にする（すぐ編集する設定なら編集の画面を出す）
  // scan：スキャンとして撮ったときは、設定に関係なく四隅を合わせる画面
  window.snapPhoto = async (file, scan = false) => {
    if (scan || state.snapEdit !== false) {
      const out = await window.editPhoto(file, { fresh: true, scan }).catch(() => null);
      if (out) return out;
    }
    return wallShrink(file, 1280);
  };
}

/* ===== おせっかい機能（締切サバ読み・自己申告補正・やる気天気予報・睡眠の先取り・1限生存率） ===== */
// どれも設定の「機能」の下で1つずつオン/オフ（最初は全部オフ）。state.fun
{
  const F = () => state.fun || {};
  const hmOf = m => `${Math.floor(m / 60) % 24}:${pad(m % 60)}`;
  const hours = m => { const h = m / 60; return (Math.round(h * 10) / 10) + '時間'; };

  // ----- 自己申告補正：「1時間で終わる」「30分」などを読む（分で返す） -----
  function parseEst(s) {
    s = String(s || '').replace(/[０-９．]/g, c => String.fromCharCode(c.charCodeAt(0) - 0xFEE0));
    let m = s.match(/(\d+(?:\.\d+)?)\s*(?:時間|h\b|ｈ)(半)?(?:\s*(\d+)\s*分)?/i);
    if (m) return Math.round(+m[1] * 60 + (m[2] ? 30 : 0) + (m[3] ? +m[3] : 0));
    m = s.match(/(\d+)\s*分/);
    return m ? +m[1] : 0;
  }
  window.parseEst = parseEst;
  // あなたの「1時間」は何時間か（実際 ÷ 自己申告。3回以上たまったら使う）
  function estRatio() {
    const l = (state.estLog || []).slice(-20);
    if (l.length < 3) return 0;
    const r = l.reduce((a, b) => a + b, 0) / l.length;
    return Math.min(5, Math.max(0.5, r));
  }
  window.estRatio = estRatio;
  const estMsg = (est, r) => `あなたの『${hours(est)}』は平均${hours(Math.round(est * r))}です`;

  // ----- やる気天気予報：行動の記録（課題・ToDoを終えた、メモ・ノートを書いた時刻）から -----
  // その曜日・その時間に、何週のうち何週なにもしてないか
  function moodAt(dow, hour) {
    const log = state.actLog || [];
    if (!log.length) return null;
    const first = new Date(Math.min(...log)); first.setHours(0, 0, 0, 0);
    const now = new Date(), today = new Date(now); today.setHours(0, 0, 0, 0);
    const hit = new Set();
    for (const t of log) {
      const d = new Date(t);
      if (d.getDay() === dow && d.getHours() === hour) hit.add(ymd(d));
    }
    // 今日は、その時間がもう過ぎたか、もう何かしてたときだけ数える（まだ来てない時間を「何もしなかった」にしない）
    let n = 0;
    for (let d = new Date(first); d < today; d = addDays(d, 1)) if (d.getDay() === dow) n++;
    if (now.getDay() === dow && (now.getHours() > hour || hit.has(ymd(now)))) n++;
    if (n < 3) return null; // 3週たまるまでは予報しない
    return { p: Math.round((1 - hit.size / n) * 100), n };
  }
  window.moodAt = moodAt;
  const sky = p => p >= 70 ? '☔' : p >= 40 ? '☁️' : '☀️';

  // ----- 睡眠の先取り -----
  const sleepRange = () => [toMin(F().sleepFrom || '00:00') ?? 0, toMin(F().sleepTo || '07:00') ?? 420];
  const inSleep = m => {
    const [a, b] = sleepRange();
    m = ((m % 1440) + 1440) % 1440;
    return a <= b ? m >= a && m < b : m >= a || m < b;
  };
  // 予定（start〜end）が睡眠にかかるか。end がなければ1時間
  function hitsSleep(start, end) {
    const s = toMin(start);
    if (s == null) return false;
    let e = toMin(end);
    if (e == null) e = s + 60;
    if (e <= s) e += 1440;
    for (let m = s; m < e; m += 5) if (inSleep(m)) return true;
    return false;
  }
  window.hitsSleep = hitsSleep;

  // ----- 1限生存率：起きた時刻（その日に最初にアプリを開いた時刻）から -----
  function wakeP(limit) {
    const w = Object.values(state.wakeLog || {});
    if (w.length < 5) return { p: 0.8, n: w.length }; // まだ少ないうちは、ふつうの大学生くらい
    return { p: w.filter(m => m <= limit).length / w.length, n: w.length };
  }
  // n回のうち休みが k 回以下で済む確率
  function passP(n, q, k) {
    let s = 0;
    for (let i = 0; i <= Math.min(k, n); i++) {
      let c = 1;
      for (let j = 0; j < i; j++) c = c * (n - j) / (j + 1);
      s += c * q ** i * (1 - q) ** (n - i);
    }
    return s;
  }
  function survive() {
    const cs = courses().filter(c => c.day >= 0);
    if (!cs.length) return null;
    const t1 = toMin(state.times?.[0]?.start || '09:10') ?? 550;
    const w = wakeP(t1 - 40); // 1限の40分前に起きてれば間に合う
    const ones = new Set(cs.filter(c => c.period === 1).map(c => c.id));
    const ps = cs.map(c => {
      const max = c.maxAbsence !== '' && c.maxAbsence != null && !isNaN(+c.maxAbsence) ? +c.maxAbsence : 5; // 15回のうち3分の1まで
      const left = Math.max(-1, max - (c.absences || []).length);
      if (left < 0) return 0;
      const q = ones.has(c.id) ? 1 - w.p : 0.03; // 1限じゃない授業はほぼ行ける
      return passP(15, q, left);
    });
    return { rate: Math.round(ps.reduce((a, b) => a + b, 0) / ps.length * 100), ones: ones.size, wake: Math.round(w.p * 100), days: w.n, t1 };
  }
  window.funSurvive = survive;

  // ===== 保存のたびに：新しく足した物・終えた物を見る =====
  let seen = null, guard = false;
  const items = () => {
    const out = [];
    for (const c of [...courses(), ...taskGroups()]) for (const x of c.tasks) out.push({ x, name: x.title });
    for (const x of state.todos || []) out.push({ x, name: x.text });
    return out;
  };
  const askQ = [];
  async function askActual() {
    if (askActual.busy) return;
    askActual.busy = true;
    while (askQ.length) {
      const { x, name } = askQ.shift();
      if (x.act) continue;
      const v = await askLine(`「${name}」、実際は何時間かかった？（${hours(x.est)}のつもりだった）`, '', { max: 20, placeholder: '例: 2.5 / 90分' });
      if (v == null || !v.trim()) { x.act = -1; continue; } // 答えなかったものは聞かない
      const m = /分/.test(v) ? parseEst(v) : Math.round(parseFloat(v.replace(/[^\d.]/g, '')) * 60);
      if (!(m > 0)) continue;
      x.act = m;
      state.estLog = (state.estLog || []).concat(+(m / x.est).toFixed(2)).slice(-50);
    }
    askActual.busy = false;
    save();
  }
  function afterSave() {
    if (guard || !state) return;
    const list = items();
    const ids = new Map(list.map(o => [o.x.id, o]));
    if (!seen) { seen = new Map(list.map(o => [o.x.id, !!o.x.done])); return; }
    let acted = false, changed = false;
    for (const o of list) {
      const was = seen.get(o.x.id);
      if (was === undefined && F().est && !o.x.est) {
        // 新しく足した課題・ToDo：「1時間で終わる」が入ってたら覚えて、言い返す
        const est = parseEst(o.name);
        if (est) {
          o.x.est = est; changed = true;
          const r = estRatio();
          toast(r ? `${estMsg(est, r)}。${hours(Math.round(est * r))}で見ておくね` : `${hours(est)}で覚えたよ。終わったら実際の時間を聞くね`);
        }
      }
      if (was === false && o.x.done) {
        acted = true;
        if (F().est && o.x.est && !o.x.act) askQ.push(o);
      }
    }
    if (state.notes?.length > (afterSave.notes ?? state.notes.length)) acted = true;
    afterSave.notes = state.notes?.length || 0;
    seen = new Map([...ids].map(([k, o]) => [k, !!o.x.done]));
    if (acted && F().mood) { state.actLog = (state.actLog || []).concat(Date.now()).slice(-4000); changed = true; }
    if (changed) { guard = true; try { save(); } finally { guard = false; } }
    if (askQ.length) setTimeout(askActual, 300);
  }
  const save0 = save;
  save = function () { const r = save0.apply(this, arguments); afterSave(); return r; };
  setTimeout(afterSave, 0);

  // 起きた時刻（4〜14時に初めて開いた時刻）を覚える：1限生存率のため
  const markWake = () => {
    if (!state || !F().survive) return;
    const now = new Date(), k = ymd(now), m = now.getHours() * 60 + now.getMinutes();
    state.wakeLog ||= {};
    if (state.wakeLog[k] != null || m < 240 || m > 840) return;
    state.wakeLog[k] = m;
    const old = ymd(addDays(now, -90));
    for (const d of Object.keys(state.wakeLog)) if (d < old) delete state.wakeLog[d];
    save();
  };
  setTimeout(markWake, 0);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) markWake(); });

  // ===== 予定を入れるとき：言い返す・止める・聞く =====
  // [見る日, 予定の種類]
  const evCtx = () => ({ date: evEditId ? ($('#evDate').value || calSel) : calSel, kind: $('#evKind').value });
  let bypass = false;
  async function checkEv(e) {
    if (bypass) return;
    const btn = e.currentTarget;
    const title = $('#evTitle').value, start = $('#evStart').value;
    const { date, kind } = evCtx();
    // 自己申告補正：「レポート 1時間」は、あなたの1時間ぶんに延ばす
    const est = F().est && parseEst(title), r = est && estRatio();
    if (est && start && !evEditId) {
      const s = toMin(start), want = s + Math.round(est * (r || 1));
      if (!$('#evEnd').value || toMin($('#evEnd').value) === s + est) {
        $('#evEnd').value = hmOf(want).padStart(5, '0');
        if (r) toast(`${estMsg(est, r)}。終わりを${hmOf(want)}にしておいたよ`);
      }
    }
    // やる気天気予報：その時間のあなたが、たいてい何もしない時間なら止める
    let mo = null, d = null;
    if (F().mood && start && kind !== 'job' && isYmd(date)) {
      d = parseYmd(date);
      mo = moodAt(d.getDay(), Math.floor(toMin(start) / 60));
      if (mo && mo.p < 70) mo = null;
    }
    // 睡眠の先取り：睡眠にかかる予定は、理由がないと入れない
    const sleepHit = F().sleep && start && hitsSleep(start, $('#evEnd').value);
    if (!mo && !sleepHit) return;
    e.stopImmediatePropagation(); e.preventDefault();
    if (mo && !confirm(`${WEEK[d.getDay()]}曜${Math.floor(toMin(start) / 60)}時のあなたは、${mo.p}%の確率で何もしません。大事な予定なら、ほかの時間にした方がいいかも。それでも入れる？`)) return;
    if (sleepHit) {
      const why = await askLine('その予定、睡眠より大事ですか？理由を30字で', '', { max: 30, placeholder: '例: 一生に一度のライブ' });
      if (!why || !why.trim()) return toast('睡眠を守ったよ 😴');
      const memo = $('#evMemo');
      memo.value = (memo.value ? memo.value + '\n' : '') + `💤 睡眠より大事な理由：${why.trim()}`;
    }
    // 確認が済んだら、もう一度押したことにする
    bypass = true;
    try { btn.click(); } finally { bypass = false; }
  }
  $('#evAdd').addEventListener('click', checkEv, true);
  $('#evSave').addEventListener('click', checkEv, true);

  // ===== 表示 =====
  // カレンダーのその日：睡眠を先に確保して見せる
  const rd = renderDay;
  renderDay = function () {
    const r = rd.apply(this, arguments);
    if (F().sleep) {
      const [a, b] = sleepRange();
      $('#dayList').querySelector(':scope > li.muted:only-child')?.remove();
      $('#dayList').insertAdjacentHTML('afterbegin', `<li class="funSleep"><span>😴 睡眠 ${hmOf(a)}〜${hmOf(b)} <small class="muted">先に確保済み</small></span></li>`);
    }
    return r;
  };
  // 今日の流れの最後に睡眠
  const tf = todayFlow;
  todayFlow = function () {
    const h = tf.apply(this, arguments);
    if (!F().sleep || !h) return h;
    const [a] = sleepRange();
    return h.replace(/<\/ul>$/, `<li class="f-sleep"><span class="ft">${hmOf(a)}</span><span class="fl">😴 睡眠（先に確保済み）</span></li></ul>`);
  };

  // 課題に「実際は〇時間くらい」
  const rt = renderTasks;
  renderTasks = function () {
    const r = rt.apply(this, arguments);
    const ratio = F().est && estRatio();
    if (ratio) for (const cb of document.querySelectorAll('#taskCard [data-task]')) {
      const x = findCourse(cb.dataset.cid)?.tasks.find(k => k.id === cb.dataset.task);
      if (x?.est) cb.nextElementSibling?.insertAdjacentHTML('beforeend', ` <small class="funEst">⏱ 実際は${hours(Math.round(x.est * ratio))}くらい</small>`);
    }
    return r;
  };

  // やる気天気予報のカード（今日の画面）と、1限生存率（時間割の下）
  const mood = document.createElement('section');
  mood.id = 'moodCard';
  mood.className = $('#packCard').className;
  $('#nowCard').after(mood);
  const surv = document.createElement('div');
  surv.id = 'survCard';
  surv.className = 'card survCard';
  $('#tagLegend').after(surv);

  function renderFun() {
    mood.hidden = !F().mood || (state.homeHide || []).includes('moodCard');
    if (F().mood) {
      const now = new Date(), rows = [];
      for (let i = 0; i < 6; i++) {
        const h = now.getHours() + i;
        if (h > 23) break;
        const mo = moodAt(now.getDay(), h);
        if (mo) rows.push(`<li><b>${h}時</b><span class="sky">${sky(mo.p)}</span><small>何もしない確率 ${mo.p}%</small></li>`);
      }
      const worst = rows.length ? Math.max(...Array.from({ length: 6 }, (_, i) => moodAt(now.getDay(), now.getHours() + i)?.p ?? 0)) : 0;
      const wh = Array.from({ length: 6 }, (_, i) => now.getHours() + i).find(h => (moodAt(now.getDay(), h)?.p ?? -1) === worst);
      mood.innerHTML = '<h2>やる気天気予報</h2>' + (rows.length
        ? (worst >= 70 ? `<p class="funLead">☔ ${wh}時のあなたは、${worst}%の確率で何もしません</p>` : '') + `<ul class="moodList">${rows.join('')}</ul>`
        : '<p class="muted">まだ予報できないよ。課題やToDoを終えたりメモを書いたりした時間を3週間ぶん覚えたら、予報が出るよ</p>');
    }
    surv.hidden = !F().survive || !state.useGrid;
    if (F().survive && state.useGrid) {
      const s = survive();
      surv.innerHTML = '<h3>🎓 1限生存率シミュレーター</h3>' + (!s ? '<p class="muted">授業を入れると計算するよ</p>'
        : `<p class="funLead">この時間割だと、${esc(term().name)}の単位取得見込みは <b>${s.rate}%</b></p>` +
          `<p class="hint" data-keep>1限が週${s.ones}コマ。あなたが1限（${hmOf(s.t1)}）に間に合う確率は${s.wake}%` +
          (s.days < 5 ? '（起きた時刻のデータがまだ少ないから、ふつうの大学生くらいで計算してる）' : `（${s.days}日ぶんの起きた時刻から）`) +
          '。休めるのは15回のうち授業ごとの欠席の上限まで（決めてなければ5回）</p>');
    }
  }
  window.renderFun = renderFun;
  const ra = renderAll;
  renderAll = function () { const r = ra.apply(this, arguments); renderFun(); return r; };
  setTimeout(renderFun, 0);
}

/* ===== 締切トーク：締切が擬人化してLINEしてくる（おせっかい機能） ===== */
// 課題ごとに x.talk = [{ who: 'd'（締切）| 'me', t: 文, s: 締切まで何日の時のか }]、x.talkRead = 読んだ締切のメッセージ数
// 14日前は「よろしくね〜」、3日前から既読スルーにキレ始めて、前日は「もういい」。「やってるよ！」と返すと機嫌が直る
{
  const on = () => !!state.fun?.line;
  const STAGES = [14, 10, 7, 5, 3, 2, 1, 0];
  const REPLIES = [['doing', 'やってるよ！'], ['notyet', 'まだ…ごめん'], ['done', '終わった！']];
  const talk = x => (x.talk = Array.isArray(x.talk) ? x.talk : []);
  const dCount = x => talk(x).filter(m => m.who === 'd').length;
  const unread = x => Math.max(0, dCount(x) - (x.talkRead || 0));
  const allTasks = () => [...courses(), ...taskGroups()].flatMap(c => c.tasks.map(x => ({ c, x })));
  const left = x => { const d = dueOf(x); return d ? Math.round((parseYmd(d) - parseYmd(todayStr())) / 86400000) : null; };

  // いまの気分：最後の返事と、読んだのに返してないか
  function mood(x) {
    const l = talk(x), me = [...l].reverse().find(m => m.who === 'me');
    const type = me ? (REPLIES.find(([, t]) => t === me.t)?.[0] || '') : '';
    const noReply = !l.length || l.at(-1).who === 'd';
    return { type: noReply ? '' : type, last: type, read: (x.talkRead || 0) >= dCount(x) && dCount(x) > 0, noReply };
  }
  // 締切まで n 日のときに送る文
  function say(n, x, m) {
    const t = x.title, due = md(parseYmd(dueOf(x)));
    const doing = m.last === 'doing' && !(m.noReply && m.read && n <= 2);
    if (!dCount(x)) return `はじめまして！「${t}」の締切です。${due}によろしくね〜😊`;
    switch (n) {
      case 14: case 10: return doing ? 'お、もう始めてるんだ！その調子〜✨' : `そういえば「${t}」、どんな感じ〜？`;
      case 7: return doing ? 'あと1週間！順調そうでうれしい☺️' : 'あと1週間だよ〜。そろそろ始めよっか📚';
      case 5: return doing ? 'いい感じ？無理しないでね' : 'ねえねえ、どこまでいった？';
      case 3: return doing ? 'あと3日。やってるの信じてるからね'
        : m.last === 'notyet' && !m.noReply ? 'まだって…あと3日だよ？'
        : m.read ? '既読ついてるの見えてるからね？あと3日なんだけど' : '…見てないの？あと3日なんだけど';
      case 2: return doing ? 'あと2日！ラストスパート🔥' : m.read ? '既読スルー2回目。' : 'ねえ';
      case 1: return doing ? '明日だよ。信じてるから' : 'もういい';
      default: return doing ? '今日だよ！がんばれ〜📣' : '……今日だからね';
    }
  }

  // 日が進んだら、その日のぶんを送る（開いてなかった日のぶんはまとめず、今の段階だけ）
  function sync() {
    if (!on()) return false;
    let changed = false;
    for (const { x } of allTasks()) {
      const l = talk(x);
      if (x.done) {
        if (l.length && !l.some(m => m.end)) { l.push({ who: 'd', t: 'おつかれさま！！えらい🥹 ありがとう', end: true }); changed = true; }
        continue;
      }
      const n = left(x);
      if (n == null || n < 0 || n > 14) continue;
      const s = STAGES.filter(v => v >= n).at(-1);
      if (l.some(m => m.who === 'd' && m.s === s)) continue;
      l.push({ who: 'd', t: say(s, x, mood(x)), s });
      changed = true;
    }
    return changed;
  }
  window.talkSync = sync;

  // 今日の画面：トーク一覧（未読の数つき）
  const card = document.createElement('section');
  card.id = 'talkCard';
  card.className = $('#packCard').className;
  $('#nowCard').after(card);
  function renderCard() {
    const ts = on() ? allTasks().filter(({ x }) => talk(x).length && !(x.done && x.talkRead >= dCount(x))) : [];
    card.hidden = !ts.length || (state.homeHide || []).includes('talkCard');
    if (card.hidden) return;
    ts.sort((a, b) => unread(b.x) - unread(a.x) || (dueOf(a.x) || '9').localeCompare(dueOf(b.x) || '9'));
    const n = ts.reduce((a, { x }) => a + unread(x), 0);
    card.innerHTML = `<h2>💬 締切トーク${n ? ` <small class="talkN">${n}</small>` : ''}</h2><ul class="talkList">` +
      ts.map(({ c, x }) => `<li><button type="button" class="talkRow" data-talk="${x.id}" data-cid="${c.id}">` +
        `<span class="talkAv">📄</span><span class="talkMain"><b>「${esc(x.title)}」の締切</b>` +
        `<small>${esc(talk(x).at(-1).t)}</small></span>${unread(x) ? `<span class="talkBadge">${unread(x)}</span>` : ''}</button></li>`).join('') + '</ul>';
  }

  // トークの画面
  const dlg = document.createElement('dialog');
  dlg.id = 'talkDlg';
  dlg.innerHTML = '<div class="dlg"><div class="dlgHead"><h2 id="talkTitle"></h2>' +
    '<button type="button" class="x big" data-tx aria-label="閉じる">×</button></div>' +
    '<div class="talkBody" id="talkBody"></div><div class="talkReplies" id="talkReplies"></div></div>';
  document.body.append(dlg);
  let cur = null; // { c, x }
  function renderTalk() {
    const { x } = cur;
    $('#talkTitle').textContent = `「${x.title}」の締切`;
    $('#talkBody').innerHTML = talk(x).map(m => m.who === 'd'
      ? `<div class="tb tbD"><span class="talkAv">📄</span><p>${esc(m.t)}</p></div>`
      : `<div class="tb tbMe"><small>既読</small><p>${esc(m.t)}</p></div>`).join('');
    const closed = x.done;
    $('#talkReplies').innerHTML = closed ? '<p class="hint" data-keep>この課題は終わったよ</p>'
      : REPLIES.map(([k, t]) => `<button type="button" data-rep="${k}">${t}</button>`).join('');
    const b = $('#talkBody');
    b.scrollTop = b.scrollHeight;
  }
  function open(cid, id) {
    const c = findCourse(cid), x = c?.tasks.find(k => k.id === id);
    if (!x) return;
    cur = { c, x };
    x.talkRead = dCount(x); // 開いたら既読
    save();
    renderTalk();
    if (!dlg.open) dlg.showModal();
    renderCard();
  }
  window.openTalk = open;
  card.addEventListener('click', e => {
    const b = e.target.closest('[data-talk]');
    if (b) open(b.dataset.cid, b.dataset.talk);
  });
  dlg.addEventListener('click', e => {
    if (e.target === dlg || e.target.closest('[data-tx]')) { dlg.close(); cur = null; renderAll(); return; }
    const k = e.target.closest('[data-rep]')?.dataset.rep;
    if (!k || !cur) return;
    const { x } = cur;
    talk(x).push({ who: 'me', t: REPLIES.find(r => r[0] === k)[1] });
    if (k === 'done') { x.done = true; sync(); }
    else talk(x).push({ who: 'd', t: k === 'doing' ? (left(x) <= 2 ? 'ほんと？信じるからね…！' : 'えらい！その調子〜😊') : (left(x) <= 2 ? '……。' : 'え〜、早めにね？'), s: -1 });
    x.talkRead = dCount(x);
    save();
    renderTalk();
  });

  // 通知（アプリ版）：これから送る日の20時に、締切から
  const np = notifyPlan;
  notifyPlan = function () {
    const out = np.apply(this, arguments);
    if (!on()) return out;
    const now = new Date();
    for (const { x } of allTasks()) {
      if (x.done || !dueOf(x)) continue;
      const due = parseYmd(dueOf(x)), m = mood(x);
      for (const s of STAGES) {
        const at = addDays(due, -s); at.setHours(20, 0, 0, 0);
        if (at <= now || talk(x).some(v => v.who === 'd' && v.s === s)) continue;
        out.push({ at, title: `「${x.title}」の締切`, body: say(s, x, { ...m, read: true, noReply: true, last: m.last }) });
      }
    }
    out.sort((a, b) => a.at - b.at);
    return out.slice(0, NOTIFY_MAX);
  };

  const ra = renderAll;
  renderAll = function () {
    const r = ra.apply(this, arguments);
    if (sync()) save();
    renderCard();
    return r;
  };
  setTimeout(() => { if (sync()) save(); renderCard(); }, 0);
}


/* ===== Googleで同期（Googleドライブ） ===== */
// Googleでログインすると、データ（時間割・予定・課題・ノート・日課・収入・設定…）と写真を、
// 自分のGoogleドライブのアプリ専用の場所（appDataFolder）に置いて、ほかの端末とそろえる。運営のサーバーは通らない。
// ・ローカルが本体。保存のたびに、前回の写しと比べて変わったところに「いつ変えたか」を付ける
// ・データは1件ずつ（予定1つ、授業1つ…）、その中の項目ごとに「新しい方が勝つ」。スマホでタイトル、PCで時間を直したら両方残る
// ・ドライブには端末ごとに自分のファイル（st-<端末>-<0〜7>.json）だけを書く。読むときは全部の端末のぶんをまとめる
//   （同じファイルを2台が同時に書いて片方が消える、ということが起きない）
// ・写真は pic-<キー>。手元になければ開いたときに取ってきて、あとは裏で全部そろえておく
{
  // Google Cloud の OAuth クライアント ID（Web のは Android でも使う）
  const GD_WEB = '543768102440-g28n4p0mcfk2rbsrd7lv951du8596von.apps.googleusercontent.com';
  const GD_IOS = '543768102440-g05h40rk97vh6gpnrcpoh1uiumpg998p.apps.googleusercontent.com';
  // ドライブのアプリ専用の場所＋メールアドレス（共有グループの Firebase のアカウントを Google とつなげるのに使う）
  const DRIVE = 'https://www.googleapis.com/auth/drive.appdata', EMAIL = 'https://www.googleapis.com/auth/userinfo.email';
  const SCOPE = DRIVE + ' ' + EMAIL;
  const DRV = 'https://www.googleapis.com/drive/v3', UPL = 'https://www.googleapis.com/upload/drive/v3';
  const SY_KEY = 'gakulog-sync-v2', OLD_KEY = 'gakulog-sync-v1', TOK_KEY = 'gakulog-sync-tok', RET_KEY = 'gakulog-sync-ret', RT_KEY = 'gakulog-sync-rt';
  // Web でずっとログインしたままにするための、トークンを取り替えるだけのサーバー（server/token-worker.mjs）。空なら1時間ごとにログインし直す
  let TOKEN_URL = 'https://gakulog-token.gakulog-1016.workers.dev';
  const SHARDS = 8;
  const DEL = '\u0000del'; // 消した項目のしるし
  const native = () => !!window.Capacitor?.isNativePlatform?.();
  const SL = () => window.Capacitor?.Plugins?.SocialLogin;
  const ios = () => window.Capacitor?.getPlatform?.() === 'ios';

  // この端末だけのもの（同期しない）
  const LOCAL = new Set(['notify', 'widget', 'alarm', 'calSync', 'wakeLog', 'lastExport', 'onboarded', 'tourDone', 'tourAt',
    'evTapSeen', 'geminiDefault35', 'shiftDefaultOn', 'mnRemote', 'mnCourses', 'todoAlarm']);
  // 見た目（「この端末だけ」にもできる）
  const LOOK = new Set(['theme', 'tabTheme', 'wall', 'homeHide']);
  // 中身を1つずつまとめる文字列の並び（2台で別々の日にチェックしても両方残る）
  const SETF = new Set(['done', 'absences', 'lates']);

  const fresh = () => ({ on: false, email: '', dev: uid(), page: '', files: {}, last: 0, clk: 0, dirty: [], lookLocal: false, init: false });
  let sy;
  try { sy = { ...fresh(), ...JSON.parse(localStorage.getItem(SY_KEY)) }; } catch { sy = fresh(); }
  const sySave = () => { try { localStorage.setItem(SY_KEY, JSON.stringify(sy)); } catch {} };
  let status = '', busy = null, picsLeft = 0;
  const tick = () => (sy.clk = Math.max(Date.now(), (sy.clk || 0) + 1));

  // ----- 同期の記録（IndexedDB）：key → { f: { 項目: [値, いつ] }, d: 消した時刻 } -----
  const db = new Promise((ok, ng) => {
    const r = indexedDB.open('gakulog-sync', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('kv');
    r.onsuccess = () => ok(r.result);
    r.onerror = () => ng(r.error);
  });
  const kv = async (mode, fn) => {
    const d = await db;
    return new Promise((ok, ng) => {
      const t = d.transaction('kv', mode), q = fn(t.objectStore('kv'));
      t.oncomplete = () => ok(q.result);
      t.onerror = () => ng(t.error);
    });
  };
  // crdt：まとめた記録、base：前に見たときのこの端末のデータ（これと比べて、この端末で変えたところを見つける）
  let crdt = null, base = null;
  const loadC = async () => {
    if (crdt) return;
    const [c, b] = await Promise.all(['crdt', 'base'].map(k => kv('readonly', s => s.get(k)).catch(() => null)));
    crdt ||= new Map(Object.entries(c || {}));
    base ||= new Map(Object.entries(b || {}));
  };
  let cTm = 0;
  const saveC = () => {
    clearTimeout(cTm);
    cTm = setTimeout(() => kv('readwrite', s => { s.put(Object.fromEntries(base), 'base'); return s.put(Object.fromEntries(crdt), 'crdt'); })
      .catch(e => console.warn('sync db', e)), 300);
  };

  // ----- 文字列にする（キーの順番が違っても同じになるように） -----
  const sj = v => JSON.stringify(v, (k, x) => x && typeof x === 'object' && !Array.isArray(x)
    ? Object.fromEntries(Object.keys(x).sort().map(k => [k, x[k]])) : x);
  const isObj = v => v && typeof v === 'object' && !Array.isArray(v);
  // id の付いたものの並び（予定、授業、課題…）
  const isEnt = v => Array.isArray(v) && v.length > 0 && v.every(x => isObj(x) && typeof x.id === 'string' && x.id && !x.id.includes('/'));
  const skip = (top, el) => top === 'events' && (el.src === 'cal' || el.gid); // スマホのカレンダーから取り込んだ予定・共有グループの予定
  // APIキーの同期がオフか（まとめた記録があればそっちで見る。ほかの端末でオン・オフしたのも反映）
  const keyOff = () => { const p = crdt?.get('$')?.f?.keySync; return (p ? p[0] : state.keySync) === false; };
  const outside = k => LOCAL.has(k) || (sy.lookLocal && LOOK.has(k)) || (k === 'keys' && keyOff()); // 同期しないもの
  const syncKeys = () => Object.keys(state).filter(k => !outside(k));
  const topOf = key => key[0] === '@' ? key.slice(1) : key.split('/')[0];

  // 今のデータを1件ずつに分ける：key → 項目
  //   '$' = そのほかの設定、'@diary' = 中身ごと（日記・APIキー…）、'events/<id>' = 予定1つ、'terms/<id>/courses/<id>' = 授業1つ…
  function flat() {
    const out = new Map();
    const ent = (prefix, arr, top) => arr.forEach((el, i) => {
      if (skip(top, el)) return;
      const key = prefix + '/' + el.id, f = { _: 1, _i: i };
      for (const [k, v] of Object.entries(el)) {
        if (k === 'id' || v === undefined) continue;
        if (isEnt(v)) ent(key + '/' + k, v);
        else if (SETF.has(k) && Array.isArray(v) && v.every(x => typeof x === 'string')) {
          f[k + '[]'] = 1;
          for (const x of v) f[k + '\u0001' + x] = 1;
        } else f[k] = v;
      }
      out.set(key, f);
    });
    const root = { _: 1 };
    for (const k of syncKeys()) {
      const v = state[k];
      if (v === undefined) continue;
      if (isEnt(v)) ent(k, v, k);
      else if (isObj(v)) out.set('@' + k, { _: 1, ...Object.fromEntries(Object.entries(v).filter(([, x]) => x !== undefined)) });
      else root[k] = v;
    }
    if (typeof hb === 'object' && isEnt(hb.list)) ent('~hb', hb.list, '~hb'); // 日課（別のところに保存してる）
    out.set('$', root);
    return out;
  }

  // まとめた記録から、データを組み立て直す
  function build(c = crdt) {
    const alive = new Map();
    for (const [key, r] of c) {
      let mx = 0;
      const f = {};
      for (const [k, [v, t]] of Object.entries(r.f)) { if (t > mx) mx = t; if (v !== DEL) f[k] = v; }
      if ((r.d || 0) >= mx || !f._) continue;
      alive.set(key, f);
    }
    const s = {}, objs = new Map(), lists = new Set();
    let hbList = [];
    const strip = f => { const o = {}; for (const [k, v] of Object.entries(f)) if (k !== '_' && k !== '_i') o[k] = v; return o; };
    for (const [k, v] of Object.entries(alive.get('$') || {})) if (k !== '_') s[k] = v;
    for (const [key, f] of alive) if (key[0] === '@') s[key.slice(1)] = strip(f);
    const keys = [...alive.keys()].filter(k => k !== '$' && k[0] !== '@').sort((a, b) => a.split('/').length - b.split('/').length);
    for (const key of keys) {
      const sg = key.split('/'), f = alive.get(key);
      let list;
      if (sg.length === 2) {
        if (sg[0] === '~hb') list = hbList;
        else list = Array.isArray(s[sg[0]]) ? s[sg[0]] : (s[sg[0]] = []);
      } else {
        const p = objs.get(sg.slice(0, -2).join('/'));
        if (!p) continue; // 親が消えてる
        const fd = sg[sg.length - 2];
        list = Array.isArray(p[fd]) ? p[fd] : (p[fd] = []);
      }
      const o = { id: sg[sg.length - 1] };
      for (const [k, v] of Object.entries(f)) {
        if (k === '_' || k === '_i') continue;
        if (k.endsWith('[]')) { o[k.slice(0, -2)] ||= []; continue; }
        const j = k.indexOf('\u0001');
        if (j > 0) (o[k.slice(0, j)] ||= []).push(k.slice(j + 1));
        else o[k] = v;
      }
      for (const k of SETF) if (Array.isArray(o[k])) o[k].sort();
      o.__i = f._i ?? 0;
      list.push(o);
      lists.add(list);
      objs.set(key, o);
    }
    for (const l of lists) { l.sort((a, b) => a.__i - b.__i || (a.id < b.id ? -1 : 1)); for (const o of l) delete o.__i; }
    return { s, hbList };
  }

  // 変わったところに印を付ける（ts：付ける時刻。はじめて取り込むときは 1＝いちばん古い扱い）
  // 戻り値：変わったシャード
  const shardOf = key => { let h = 0; for (let i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) | 0; return Math.abs(h) % SHARDS; };
  function mark(cur, ts) {
    const ch = new Set();
    const stamp = () => ts || tick();
    for (const [key, f] of cur) {
      const b = base.get(key);
      let r = crdt.get(key);
      if (!r) { r = { f: {} }; crdt.set(key, r); }
      // キーの同期がまたオンになった：ドライブにあるキー（オンにした端末のもの）はそのまま、ないものだけ足す
      const join = key === '@keys' && !b;
      for (const [k, v] of Object.entries(f)) {
        if (b && k in b && sj(b[k]) === sj(v)) continue; // この端末では変えてない
        if (ts && r.f[k]) continue; // 取り込みのときは、ドライブにもうあるものは変えない
        if (join && r.f[k] && r.f[k][0] !== DEL && r.f[k][1] > (r.d || 0)) continue;
        r.f[k] = [v, stamp()];
        ch.add(shardOf(key));
      }
      // 消した項目（「この端末だけ」にしたものは、消したことにしない）
      if (b) for (const k of Object.keys(b)) if (!(k in f) && !(key === '$' && outside(k))) { r.f[k] = [DEL, stamp()]; ch.add(shardOf(key)); }
    }
    if (!ts) for (const key of base.keys()) {
      if (cur.has(key) || (key !== '$' && outside(topOf(key)))) continue;
      const r = crdt.get(key);
      if (r) { r.d = stamp(); ch.add(shardOf(key)); }
    }
    base = cur;
    return ch;
  }
  const addDirty = ch => { if (!ch.size) return; sy.dirty = [...new Set([...sy.dirty, ...ch])]; sySave(); saveC(); };
  // キーの同期がオフ：ドライブのキーを消す（中身を「消した」に置きかえる。ほかの端末も受け取ると自分のファイルを書き直す）
  const killKeys = () => {
    const ch = new Set(), r = crdt.get('@keys');
    if (!r || !keyOff()) return ch;
    base.delete('@keys'); // またオンにしたら、手元のキーを送り直すように
    let mx = 0;
    for (const [, t] of Object.values(r.f)) if (t > mx) mx = t;
    const live = Object.entries(r.f).some(([k, [v]]) => k !== '_' && v !== DEL);
    if (!live && (r.d || 0) >= mx) return ch;
    const t = tick();
    for (const k of Object.keys(r.f)) if (k !== '_') r.f[k] = [DEL, t];
    r.d = t;
    ch.add(shardOf('@keys'));
    return ch;
  };

  // ほかの端末の記録をまとめる（新しい方が勝つ）。変わったシャードを返す
  function merge(recs) {
    const ch = new Set();
    for (const [key, x] of Object.entries(recs || {})) {
      if (!x || !isObj(x.f)) continue;
      let r = crdt.get(key);
      if (!r) { r = { f: {} }; crdt.set(key, r); }
      for (const [k, p] of Object.entries(x.f)) {
        if (!Array.isArray(p) || typeof p[1] !== 'number') continue;
        const o = r.f[k];
        if (!o || p[1] > o[1] || (p[1] === o[1] && sj(p[0]) > sj(o[0]))) { r.f[k] = p; ch.add(shardOf(key)); }
        if (p[1] > sy.clk) sy.clk = p[1];
      }
      if (typeof x.d === 'number' && x.d > (r.d || 0)) { r.d = x.d; ch.add(shardOf(key)); }
    }
    return ch;
  }

  // ----- 組み立て直したデータを、アプリに入れる -----
  let pending = false;
  const editing = () => !!document.querySelector('dialog[open]') || Date.now() - lastTouch < 3000;
  function applyNow() {
    pending = false;
    addDirty(mark(flat())); // まだ印を付けてない、この端末の変更を先に入れる
    const { s, hbList } = build();
    const keep = {};
    for (const k of Object.keys(state)) if (outside(k)) keep[k] = state[k];
    const ext = (state.events || []).filter(e => skip('events', e));
    const oldWall = state.wall?.img;
    const next = { ...s, ...keep };
    next.events = [...(Array.isArray(next.events) ? next.events : []), ...ext];
    state = normalize(JSON.parse(JSON.stringify(next)));
    if (typeof hb === 'object') { hb.list = hbList; hbSave(); }
    applyTheme(state.theme);
    if (state.wall?.img !== oldWall && wallUrl) { URL.revokeObjectURL(wallUrl); wallUrl = ''; }
    // 見た目を全部塗り直す（テーマ・壁紙・カードの色・文字の色・背景の色・タブのテーマ）
    try { applyMode(); } catch {}
    try { applyWall(); } catch {}
    for (const f of [applyCard, applyCardColor, applyPageColor]) try { f(); } catch {}
    document.dispatchEvent(new Event('look-changed'));
    base = flat(); // 組み立て直したものを「前に見たもの」にする
    saveC();
    s0();
    try { scheduleChanged(); } catch {}
    try { renderHabits(); } catch {}
    try { renderPtBtn(); if (ptDlg.open) renderPoints(); } catch {} // その他タブの「🎁 ○p」も
    document.dispatchEvent(new Event('mn-changed'));
  }
  // 入力の途中なら、終わってから入れる
  const applySoon = (force = false) => { if (force || !editing()) applyNow(); else { pending = true; drawStatus(); } };
  setInterval(() => { if (pending && !editing()) { applyNow(); drawStatus(); } }, 1500);

  // ----- ログイン（アクセストークンだけ。1時間で切れるので取り直す） -----
  let tok = null;
  try { tok = JSON.parse(localStorage.getItem(TOK_KEY)); } catch {}
  const setTok = (v, sec = 3000) => {
    tok = v ? { v, exp: Date.now() + sec * 1000 } : null;
    try { tok ? localStorage.setItem(TOK_KEY, JSON.stringify(tok)) : localStorage.removeItem(TOK_KEY); } catch {}
  };
  let slInit = null;
  const slReady = () => slInit ||= SL().initialize({ google: { webClientId: GD_WEB, iOSClientId: GD_IOS || undefined, mode: 'online' } });
  // Web：Google のログイン画面にページごと移って、ログインしたら #access_token=… を付けて戻ってくる
  // （ポップアップはブラウザやホーム画面のアプリで開けないことがあるので使わない）
  // then：戻ってきたら何をするか（'on' = 同期を始める、'sync' = 同期する）
  const back = () => location.origin + location.pathname.replace(/[^/]*$/, ''); // 戻り先（Google Cloud に登録してある URL）
  const b64u = a => btoa(String.fromCharCode(...new Uint8Array(a))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const webAsk = async (prompt, then) => {
    const st = uid() + uid();
    const q = new URLSearchParams({ client_id: GD_WEB, redirect_uri: back(), scope: SCOPE, state: st, include_granted_scopes: 'true' });
    let cv = '';
    if (TOKEN_URL) {
      // サーバーあり：コードをもらって、サーバーでリフレッシュトークンに取り替える（PKCE つき）
      cv = b64u(crypto.getRandomValues(new Uint8Array(48)));
      q.set('response_type', 'code');
      q.set('access_type', 'offline');
      q.set('code_challenge', b64u(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(cv))));
      q.set('code_challenge_method', 'S256');
      prompt = 'consent' + (prompt ? ' ' + prompt : ''); // リフレッシュトークンは「許可」の画面を通ったときだけもらえる
    } else q.set('response_type', 'token');
    try { sessionStorage.setItem(RET_KEY, JSON.stringify({ st, then, cv })); } catch {}
    if (prompt) q.set('prompt', prompt);
    if (sy.email) q.set('login_hint', sy.email);
    (window.top || window).location.href = 'https://accounts.google.com/o/oauth2/v2/auth?' + q; // 色違いのアイコンの枠の中からでも、ページごと移る
    return new Promise(() => {}); // 戻ってくるまで待つ（このページは閉じる）
  };
  // 戻ってきたとき：トークンを受け取って、URL の # や ?code=… を消す
  const takeBack = async () => {
    const qs = new URLSearchParams(location.search);
    const h = qs.has('state') ? qs : new URLSearchParams(location.hash.slice(1));
    if (!h.has('state')) return null;
    let ret = null;
    try { ret = JSON.parse(sessionStorage.getItem(RET_KEY)); sessionStorage.removeItem(RET_KEY); } catch {}
    history.replaceState(null, '', location.pathname);
    if (!ret || ret.st !== h.get('state')) return null;
    if (h.get('code') && ret.cv) {
      const r = await tokenApi('token', { code: h.get('code'), redirect_uri: back(), code_verifier: ret.cv }).catch(() => null);
      if (!r?.access_token) return { ...ret, err: 'token' };
      setTok(r.access_token, (+r.expires_in || 3600) - 300);
      if (r.refresh_token) try { localStorage.setItem(RT_KEY, r.refresh_token); } catch {}
      return ret;
    }
    if (!h.get('access_token')) return { ...ret, err: h.get('error') || 'token' };
    setTok(h.get('access_token'), (+h.get('expires_in') || 3600) - 300);
    return ret;
  };
  const tokenApi = async (path, body) => {
    const r = await fetch(TOKEN_URL.replace(/\/$/, '') + '/' + path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    const d = await r.json().catch(() => ({}));
    if (!r.ok) throw Object.assign(new Error(d.error || 'token'), { bad: d.error === 'invalid_grant' });
    return d;
  };
  // リフレッシュトークンで、ログインし直さずに新しいトークンをもらう（Web・サーバーありのとき）
  const refresh = async () => {
    const rt = TOKEN_URL && localStorage.getItem(RT_KEY);
    if (!rt) return null;
    try {
      const r = await tokenApi('refresh', { refresh_token: rt });
      setTok(r.access_token, (+r.expires_in || 3600) - 300);
      return r.access_token;
    } catch (e) {
      if (e.bad) localStorage.removeItem(RT_KEY); // 取り消された・期限切れ → ログインし直し
      return null;
    }
  };
  const auth = {
    // 使えるトークン。ask = ボタンを押した流れなら、切れてても取り直してよい
    async token(ask = false) {
      if (tok && tok.exp > Date.now()) return tok.v;
      if (native()) {
        await slReady();
        const r = await SL().getAuthorizationCode({ provider: 'google' }).catch(() => null);
        if (r?.accessToken) { setTok(r.accessToken); return r.accessToken; }
        if (!ask) return null;
        await auth.login();
        return tok?.v || null;
      }
      const t = await refresh();
      if (t) return t;
      return ask ? webAsk('', 'sync') : null;
    },
    // then：Web で戻ってきたら何をするか
    async login(then = 'on') {
      if (native()) {
        await slReady();
        const r = await SL().login({ provider: 'google', options: { scopes: [DRIVE, EMAIL] } });
        const t = r?.result?.accessToken?.token;
        if (!t) throw new Error('token');
        setTok(t);
        return r.result.profile?.email || '';
      }
      return webAsk('select_account', then);
    },
    async logout() {
      setTok(null);
      try { localStorage.removeItem(RT_KEY); } catch {}
      if (native()) await SL()?.logout({ provider: 'google' }).catch(() => {});
    }
  };

  // ----- ドライブ -----
  const api = async (url, opt = {}, again = true) => {
    const t = await auth.token();
    if (!t) throw Object.assign(new Error('login'), { login: true });
    const r = await fetch(url, { ...opt, headers: { ...opt.headers, Authorization: 'Bearer ' + t } });
    if (r.status === 401 && again) { setTok(null); return api(url, opt, false); }
    if (!r.ok) throw new Error('drive ' + r.status);
    return r;
  };
  const FF = 'id,name,appProperties,createdTime,modifiedTime';
  const keepF = f => { sy.files[f.name] = { id: f.id, upd: +(f.appProperties?.upd || 0), t: Date.parse(f.createdTime) || Date.now(), m: Date.parse(f.modifiedTime) || Date.now() }; };
  const nameOfId = id => Object.keys(sy.files).find(n => sy.files[n].id === id);
  // 新しく作る（id なし）か、中身を差し替える
  const put = async (name, data, type, props, id) => {
    const b = 'gk' + uid() + uid();
    const meta = id ? { appProperties: props } : { name, parents: ['appDataFolder'], appProperties: props };
    const body = new Blob([`--${b}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n`, JSON.stringify(meta),
      `\r\n--${b}\r\nContent-Type: ${type}\r\n\r\n`, data, `\r\n--${b}--`]);
    const r = await api(`${UPL}/files${id ? '/' + id : ''}?uploadType=multipart&fields=${FF}`,
      { method: id ? 'PATCH' : 'POST', headers: { 'Content-Type': 'multipart/related; boundary=' + b }, body });
    const f = await r.json();
    keepF(f);
    return f;
  };
  const del = async name => {
    const f = sy.files[name];
    if (!f) return;
    await api(`${DRV}/files/${f.id}`, { method: 'DELETE' }).catch(e => { if (!/404/.test(e.message)) throw e; });
    delete sy.files[name];
  };

  // ----- 写真（ノートの写真は n-…、シフト表は sh-…、壁紙は wall-…） -----
  const picLocal = k => k.startsWith('n-') ? window.mnLocalPic?.(k) : imgGet0(k);
  const picPut = (k, b) => k.startsWith('n-') ? window.mnPutPic?.(k, b) : imgPut(k, b);
  window.gdPic = async k => {
    const f = sy.on && sy.files['pic-' + k];
    if (!f) return null;
    return (await api(`${DRV}/files/${f.id}?alt=media`)).blob();
  };
  const picRefs = () => {
    const s = new Set();
    for (const t of state.terms) for (const c of t.courses) for (const n of c.notes || []) for (const k of n.pics || []) s.add(k);
    for (const e of state.events) if (e.img && !skip('events', e)) s.add(e.img);
    if (state.wall?.img && !sy.lookLocal) s.add(state.wall.img);
    for (const x of state.spends || []) if (x.pic) s.add(x.pic);
    return s;
  };

  // ----- 受け取る：はじめは全部、次からは変わった分だけ -----
  const pull = async () => {
    const got = [];
    const see = f => {
      if (f.removed || f.trashed) { const n = nameOfId(f.id); if (n) delete sy.files[n]; return; }
      const old = sy.files[f.name];
      keepF(f);
      if (f.name.startsWith('st-') && !f.name.startsWith(`st-${sy.dev}-`) && (!old || old.upd !== sy.files[f.name].upd || !sy.init)) got.push(f);
    };
    if (!sy.page) {
      const st = await (await api(`${DRV}/changes/startPageToken`)).json();
      let pt = '';
      do {
        const r = await (await api(`${DRV}/files?spaces=appDataFolder&pageSize=1000&fields=nextPageToken,files(${FF})${pt ? '&pageToken=' + pt : ''}`)).json();
        r.files.forEach(see);
        pt = r.nextPageToken;
      } while (pt);
      sy.page = st.startPageToken;
    } else {
      let pt = sy.page;
      while (pt) {
        const r = await (await api(`${DRV}/changes?spaces=appDataFolder&pageSize=1000&pageToken=${pt}&fields=nextPageToken,newStartPageToken,changes(removed,fileId,file(${FF},trashed))`)).json();
        for (const c of r.changes) see(c.removed ? { removed: true, id: c.fileId } : c.file);
        if (r.newStartPageToken) sy.page = r.newStartPageToken;
        pt = r.nextPageToken;
      }
    }
    const ch = new Set();
    for (const f of got) {
      const d = await (await api(`${DRV}/files/${f.id}?alt=media`)).json().catch(() => null);
      if (d) for (const n of merge(d.recs)) ch.add(n);
    }
    sySave();
    return ch;
  };

  // ----- 送る：変わったシャードだけ、まるごと -----
  const push = async () => {
    for (const n of [...sy.dirty]) {
      const recs = {};
      for (const [key, r] of crdt) if (shardOf(key) === n) recs[key] = r;
      const name = `st-${sy.dev}-${n}.json`;
      await put(name, JSON.stringify({ v: 2, dev: sy.dev, recs }), 'application/json', { upd: String(tick()) }, sy.files[name]?.id);
      sy.dirty = sy.dirty.filter(x => x !== n);
      sySave();
    }
    // 写真
    const refs = picRefs(), up = [];
    for (const k of refs) if (!sy.files['pic-' + k]) up.push(k);
    picsLeft = up.length;
    for (const k of up) {
      const b = await picLocal(k)?.catch?.(() => null);
      picsLeft--;
      if (!b) continue; // 手元にない（ほかの端末で撮った）写真はドライブにあるはず
      await put('pic-' + k, b, b.type || 'image/jpeg', {});
      sySave();
      drawStatus();
    }
    picsLeft = 0;
  };

  // 片づけ：使われなくなった写真（ほかの端末が送ってる途中かもしれないので1日たったもの）、
  // 半年さわってない端末のファイル（中身はほかの端末のファイルにもう入ってる）、前のミニノートだけの同期のファイル
  const gc = async () => {
    const refs = picRefs(), now = Date.now();
    for (const [name, f] of Object.entries(sy.files)) {
      if (name.startsWith('pic-') ? !refs.has(name.slice(4)) && now - f.t > 86400000
        : name.startsWith('st-') ? !name.startsWith(`st-${sy.dev}-`) && now - f.m > 180 * 86400000
          : /^(note|courses)-/.test(name)) { await del(name); sySave(); }
    }
  };
  // 手元にない写真を裏で取ってきておく（オフラインでも見られるように）
  let fetching = false;
  const prefetch = async () => {
    if (fetching) return;
    fetching = true;
    try {
      for (const k of picRefs()) {
        if (!sy.files['pic-' + k] || await picLocal(k)?.catch?.(() => null)) continue;
        const b = await window.gdPic(k).catch(() => null);
        if (b) await picPut(k, b)?.catch?.(() => {});
      }
    } finally { fetching = false; }
  };

  // 保存のたびに、変わったところに印を付ける（重いので少しまとめて）
  let dTm = 0;
  const detectSoon = () => { clearTimeout(dTm); dTm = setTimeout(detect, 400); };
  async function detect() {
    if (!sy.on || !sy.init) return false;
    await loadC();
    const ch = mark(flat());
    addDirty(ch);
    if (ch.size) syncSoon();
    return ch.size > 0;
  }
  let sTm = 0;
  const syncSoon = () => { clearTimeout(sTm); sTm = setTimeout(() => sync(), 2000); };

  const sync = (ask = false) => {
    if (!sy.on) return Promise.resolve();
    if (busy) return busy.then(() => sync(ask));
    if (!navigator.onLine) { status = 'offline'; drawStatus(); return Promise.resolve(); }
    status = 'busy';
    drawStatus();
    busy = (async () => {
      try {
        if (ask) await auth.token(true);
        await loadC();
        if (!sy.init) await first();
        else {
          addDirty(mark(flat()));
          const ch = await pull();
          if (ch.size) {
            addDirty(ch); // まとめた結果も出しておく（古い端末のファイルを片づけても困らないように）
            applySoon();
          }
        }
        addDirty(killKeys());
        await push();
        await gc();
        sy.last = Date.now();
        status = '';
        prefetch();
        linkFb();
      } catch (e) {
        console.warn('sync', e);
        status = e.login ? 'login' : 'err';
      } finally {
        busy = null;
        sySave();
        drawStatus();
      }
    })();
    return busy;
  };

  // ----- はじめての同期：ドライブのデータと、この端末のデータを合わせる -----
  // ・この端末にまだ何もなければ、ドライブのデータをそのまま使う（新しいスマホ・PC）
  // ・両方にあれば合わせる。同じ学期（名前）・同じ授業（曜日・時限・名前）・同じ予定…は1つにまとめる
  //   この端末のデータは「いちばん古い」扱い（同じものならドライブの方が勝つ）
  const hasData = () => state.terms.some(t => t.courses.length) || state.events.some(e => !skip('events', e)) ||
    state.notes.length || Object.keys(state.diary).length || state.myTasks.length || (state.todos || []).length ||
    state.incomes.length || state.gradeRecords.length || (typeof hb === 'object' && hb.list.length);
  // 同じものかどうか見る項目（ないものは中身が全部同じなら同じ）
  const SAME = {
    gradeRecords: ['termId', 'keys'],
    terms: ['name'], courses: ['day', 'period', 'name'], tags: ['name'], evKinds: ['name'], cats: ['name'], '~hb': ['name'],
    events: ['date', 'kind', 'title', 'start', 'end'], tasks: ['title', 'due'], myTasks: ['title', 'due'],
    incomes: ['date', 'job', 'net'], annivs: ['name', 'md'], todos: ['text', 'date'], notes: ['date', 'text'], items: ['name']
  };
  function dedupe(remote) {
    // ドライブ側の id を、並び（親の key ＋ 項目名）ごとに「見る項目の値」で引けるようにする
    const sig = (f, list) => {
      const ks = SAME[list];
      const o = {};
      if (ks) for (const k of ks) o[k] = f[k] ?? '';
      else for (const [k, v] of Object.entries(f)) if (k !== '_' && k !== '_i') o[k] = v;
      return sj(o);
    };
    const idx = new Map();
    for (const [key, f] of remote) {
      const sg = key.split('/');
      if (sg.length < 2) continue;
      const g = sg.slice(0, -1).join('/') + '|' + sig(f, sg[sg.length - 2]);
      if (!idx.has(g)) idx.set(g, sg[sg.length - 1]);
    }
    // こっちの id → ドライブの id（親から順に。親が置きかわったら、子は置きかわった親の下で探す）
    const map = new Map();
    const local = flat();
    // 成績は学期・授業の参照IDをそろえてから照合する。手入力の独立科目は自動でまとめない。
    const keys = [...local.keys()].filter(k => k.includes('/')).sort((a, b) =>
      (a.startsWith('gradeRecords/') ? 100 : a.split('/').length) - (b.startsWith('gradeRecords/') ? 100 : b.split('/').length));
    for (const key of keys) {
      const sg = key.split('/').map((p, i) => i % 2 === 1 ? map.get(p) || p : p);
      const id = key.split('/').pop();
      if (map.has(id)) continue;
      let fields = local.get(key);
      if (sg[sg.length - 2] === 'gradeRecords') {
        if (!fields.keys?.length) continue;
        fields = { ...fields, termId: map.get(fields.termId) || fields.termId, keys: fields.keys.map(k => map.get(k) || k) };
      }
      const hit = idx.get(sg.slice(0, -1).join('/') + '|' + sig(fields, sg[sg.length - 2]));
      if (hit && hit !== id) map.set(id, hit);
    }
    if (!map.size) return;
    // データの中の id を全部置きかえる（授業のタグ、試験の授業、今の学期…も）
    const swap = v => typeof v === 'string' ? (map.get(v) ?? v)
      : Array.isArray(v) ? v.map(swap) : isObj(v) ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, swap(x)])) : v;
    const ns = swap(JSON.parse(JSON.stringify(state)));
    // 同じ id がこっちに2つになったら（1つにまとめた）、あとの方を消す
    const uniq = v => {
      if (Array.isArray(v)) {
        const seen = new Set();
        return v.filter(x => !(isObj(x) && typeof x.id === 'string' && (seen.has(x.id) || !seen.add(x.id)))).map(uniq);
      }
      return isObj(v) ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, uniq(x)])) : v;
    };
    state = normalize(uniq(ns));
    if (typeof hb === 'object') { hb.list = uniq(swap(hb.list)); hbSave(); }
  }
  async function first() {
    crdt = new Map();
    base = new Map();
    await pull();
    const remote = new Map();
    for (const [key, r] of crdt) {
      const f = {};
      for (const [k, [v]] of Object.entries(r.f)) if (v !== DEL) f[k] = v;
      remote.set(key, f);
    }
    const restore = crdt.size > 0;
    if (!restore || hasData()) {
      if (restore) dedupe(remote);
      // この端末のデータを足す（ドライブにまだないものだけ。ドライブが空なら全部）
      mark(flat(), 1);
    } else base = flat(); // まっさらな端末：この端末の最初のデータは送らない
    sy.init = true;
    addDirty(new Set(Array.from({ length: SHARDS }, (_, i) => i)));
    saveC();
    if (restore) applySoon(true);
  }

  // 共有グループを使ってる人：Firebase のアカウントを Google とつなげる（新しい端末なら、前のグループを引き継ぐ）
  // 失敗したら5分あけてやり直す。理由は設定の欄に出す（fbErr）
  let fbTried = false, fbNext = 0, fbErrMsg = '';
  async function linkFb() {
    if (fbTried || Date.now() < fbNext || !sy.on || !featOn('group') || !grMe() || !navigator.onLine || !window.fbGoogle) return;
    fbTried = true;
    try {
      if (!localStorage.getItem(GR_KEY)) setGrMe(grMe()); // 新しい端末：次に開いたときもグループを読み込むように
      const at = await auth.token();
      if (!at) { fbTried = false; return; }
      const r = await window.fbGoogle(at);
      fbErrMsg = '';
      if (r === 'switched') toast?.('共有グループも引き継いだよ');
      else if (r === 'linked' && !grGroups.length) loadGroups().catch(() => {});
    } catch (e) {
      console.warn('共有グループとGoogle', e);
      const c = String(e?.code || e?.message || '');
      fbErrMsg = /invalid-credential|invalid-idp|insufficient|scope/.test(c)
        ? '共有グループを引き継ぐには、「ログアウト」してもう一度ログインしてね（許可するものが1つ増えたよ）'
        : /operation-not-allowed/.test(c) ? '共有グループの引き継ぎは、まだ準備中みたい（FirebaseのGoogleログインがオフ）'
          : `共有グループを引き継げなかった（${c || 'エラー'}）。あとでもう一度やってみるね`;
      fbTried = false;
      fbNext = Date.now() + 5 * 60000;
    }
    drawStatus();
  }

  // ほかの端末の変更を取り込みおわるまで待つ（開いたときに自動で変えるもの用：ポイントなど）
  // true：取り込んだ・同期してない・オフライン。false：時間切れや入力中で、まだ入れられてない
  window.gdFresh = async (ms = 12000) => {
    if (!sy.on || !navigator.onLine) return true;
    const end = Date.now() + ms;
    if (!sy.init || Date.now() - sy.last > 20000) {
      const done = await Promise.race([sync().then(() => true), new Promise(r => setTimeout(() => r(false), ms))]);
      if (!done) return false;
    }
    if (status === 'login' || status === 'err') return true; // つながらない：この端末だけで使ってるのと同じ
    while (pending && Date.now() < end) await new Promise(r => setTimeout(r, 300));
    return !pending;
  };

  // 保存のたびに見る
  const s0 = save;
  save = function () {
    const r = s0.apply(this, arguments);
    if (sy.on && sy.init) detectSoon();
    return r;
  };
  if (typeof hbSave === 'function') {
    // 日課は別のところに保存してるので、そっちも見る
    const h0 = hbSave;
    hbSave = function () { const r = h0.apply(this, arguments); if (sy.on && sy.init) detectSoon(); return r; };
  }
  addEventListener('online', () => sync());
  document.addEventListener('visibilitychange', () => { if (!document.hidden && Date.now() - sy.last > 15000) sync(); });
  // 開いてるあいだは30秒ごとに見る（ほかの端末で足した予定が、すぐ出るように）
  setInterval(() => { if (!document.hidden && sy.on && !busy) sync(); }, 30000);
  setTimeout(() => sync(), 1500);

  // ----- オン・オフ -----
  const turnOn = async () => startOn(await auth.login('on'));
  const startOn = async email => {
    // はじめての同期の前に、今のデータを取っておく（何かあったら戻せるように）
    try {
      for (const k of Object.keys(localStorage)) if (k.startsWith('gakulog-sync-backup-')) localStorage.removeItem(k);
      localStorage.setItem('gakulog-sync-backup-' + Date.now(), localStorage.getItem(KEY) || '');
    } catch {}
    sy = { ...fresh(), dev: sy.dev, on: true, email, lookLocal: sy.lookLocal };
    crdt = new Map(); base = new Map();
    await kv('readwrite', s => { s.delete('base'); return s.delete('crdt'); }).catch(() => {});
    if (!email) sy.email = await api(`${DRV}/about?fields=user(emailAddress)`).then(r => r.json()).then(r => r.user?.emailAddress || '').catch(() => '');
    sySave();
    drawUI();
    await sync();
  };
  const turnOff = async () => {
    fbTried = false;
    await auth.logout();
    sy = { ...fresh(), dev: sy.dev, lookLocal: sy.lookLocal };
    crdt = new Map(); base = new Map();
    await kv('readwrite', s => { s.delete('base'); return s.delete('crdt'); }).catch(() => {});
    sySave();
    status = '';
    drawUI();
  };
  // ドライブに置いたものを全部消す（この端末のデータは消さない）
  const wipe = async () => {
    await sync();
    const r = await (await api(`${DRV}/files?spaces=appDataFolder&pageSize=1000&fields=files(id,name)`)).json();
    for (const f of r.files) await api(`${DRV}/files/${f.id}`, { method: 'DELETE' }).catch(() => {});
    await turnOff();
  };

  // 前のミニノートだけの同期を使ってた人：ログインはそのままで、全部の同期に切り替える
  try {
    const old = JSON.parse(localStorage.getItem(OLD_KEY) || 'null');
    if (old?.on && !sy.on) { sy = { ...fresh(), dev: old.dev || sy.dev, on: true, email: old.email || '' }; sySave(); }
    localStorage.removeItem(OLD_KEY);
  } catch {}

  // ----- 画面：設定の欄 -----
  const avail = () => window.gd?.force || (!!GD_WEB && (native() ? !!SL() && (!ios() || !!GD_IOS) : true));
  const hm = t => { const d = new Date(t); return `${d.getMonth() + 1}/${d.getDate()} ${pad(d.getHours())}:${pad(d.getMinutes())}`; };
  const statusText = () => {
    if (!sy.on) return '';
    if (status === 'busy') return picsLeft ? `同期中…（写真 あと${picsLeft}枚）` : '同期中…';
    if (status === 'offline') return 'オフライン。つながったら送るよ';
    if (status === 'login') return 'ログインし直すと同期するよ';
    if (status === 'err') return '同期できなかった。あとでもう一度やってみるね';
    if (!sy.last) return 'まだ同期してない';
    const m = Math.floor((Date.now() - sy.last) / 60000);
    return `${m < 1 ? 'たった今' : m < 60 ? m + '分前に' : hm(sy.last) + ' に'}同期した` +
      (pending ? '（ほかの端末の変更は、この画面を閉じると反映するよ）' : sy.dirty.length ? '（送り待ちあり）' : '');
  };
  setInterval(() => { if (sy.on && !document.hidden) drawStatus(); }, 20000);
  const sec = document.createElement('details');
  sec.className = 'sec set';
  sec.id = 'setSync';
  sec.innerHTML = '<summary>Googleで同期 <small></small></summary><div id="syncBody"></div>';
  $('#setData')?.before(sec);
  function drawUI() {
    sec.hidden = !avail();
    sec.querySelector('summary small').textContent = sy.on ? 'オン' : '';
    $('#syncBody').innerHTML = sy.on
      ? `<p><b>${esc(sy.email || 'Google')}</b> のドライブと同期してるよ</p>` +
        '<p class="hint" id="syncStatus"></p>' +
        '<div class="row"><button type="button" id="syncNow">今すぐ同期</button>' +
        '<button type="button" id="syncOff">ログアウト</button></div>' +
        `<label class="chk"><input type="checkbox" id="syncLook"${sy.lookLocal ? ' checked' : ''}> 見た目（テーマ・壁紙・表示するもの）はこの端末だけにする</label>` +
        '<p class="hint">PCでは <b>akkeymorimori-sketch.github.io/jikanwari</b> を開いて、同じGoogleアカウントでログインしてね</p>' +
        '<button type="button" id="syncWipe" class="danger">ドライブに同期したデータを全部消す</button>'
      : '<p class="hint">Googleでログインすると、時間割・予定・課題・ノート（写真も）・日課・収入・設定を自分のGoogleドライブに保存して、' +
        'スマホとPCでいつも同じにできるよ。機種変更のときも、ログインするだけで元どおり。' +
        '保存先はドライブの中のアプリ専用の場所（ドライブの一覧には出ない）で、運営には届かないよ</p>' +
        '<button type="button" class="primary" id="syncOn">Googleでログインして同期する</button>';
    drawStatus();
  }
  function drawStatus() {
    const t = statusText();
    const s = $('#syncStatus');
    if (s) s.textContent = t + (fbErrMsg ? '　' + fbErrMsg : '');
    const a = $('#mnAllSync');
    if (a) a.innerHTML = !avail() ? '' : !sy.on
      ? '設定の「Googleで同期」でログインすると、PCからも見たり書いたりできるよ'
      : esc(t) + (status === 'login' || status === 'err' ? ' <button type="button" class="mnaSync">同期する</button>' : '');
  }
  sec.addEventListener('click', async e => {
    const id = e.target.id;
    if (id === 'syncOn') {
      try { await turnOn(); $('#settingsDlg')?.close(); toast?.('同期したよ'); }
      catch (err) { console.warn('sync login', err); alert('ログインできなかった。もう一度やってみてね'); turnOff(); }
    }
    if (id === 'syncNow') {
      fbNext = 0;
      e.target.disabled = true;
      await sync(true);
      e.target.disabled = false;
      if (!status) toast?.(pending ? '同期したよ。設定を閉じると反映するよ' : '同期したよ');
    }
    if (id === 'syncOff' && confirm('ログアウトする？この端末のデータは消えないよ（ドライブのデータもそのまま）')) turnOff();
    if (id === 'syncWipe' && confirm('ドライブに同期したデータを全部消す？この端末のデータは消えないよ。ほかの端末とはそろわなくなるよ')) {
      try { await wipe(); toast?.('ドライブのデータを消したよ'); } catch { alert('消せなかった。もう一度やってみてね'); }
    }
  });
  sec.addEventListener('change', e => {
    if (e.target.id !== 'syncLook') return;
    sy.lookLocal = e.target.checked;
    sySave();
    detect();
  });

  // Google のログインから戻ってきた
  const resume = async () => {
    const r = await takeBack();
    if (!r) return;
    if (r.err) { if (r.err !== 'access_denied') alert('ログインできなかった。もう一度やってみてね'); return; }
    if (r.then === 'restore') { state.onboarded = true; s0(); } // はじめの質問は出さない
    if (r.then === 'on' || r.then === 'restore') {
      startOn('').then(() => { if (r.then === 'restore') restored(); else toast?.('同期したよ'); })
        .catch(err => { console.warn('sync login', err); alert('同期を始められなかった。もう一度やってみてね'); turnOff(); });
    } else sync();
  };

  // ----- はじめて開いたとき：Googleで前のデータを戻す -----
  const restored = () => {
    state.onboarded = true;
    state.tourDone = true;
    s0();
    document.querySelectorAll('#obDlg[open], #tourDlg[open]').forEach(d => d.close());
    renderAll();
    toast?.('前のデータを戻したよ');
  };
  const ob = $('#obDlg .dlg');
  if (ob) {
    const box = document.createElement('div');
    box.className = 'obRestore';
    box.innerHTML = '<button type="button" id="obRestore">前に使ってたデータをGoogleから戻す</button>' +
      '<p class="hint">ほかのスマホやPCで「Googleで同期」をオンにしてた人は、ログインするだけで元どおりになるよ</p>';
    ob.querySelector('h2')?.after(box);
    box.hidden = !avail();
    $('#obRestore').onclick = async () => {
      try {
        await startOn(await auth.login('restore'));
        restored();
      } catch (err) { console.warn('restore', err); alert('戻せなかった。もう一度やってみてね'); }
    };
  }

  // ----- 画面：ミニノート一覧（どの学期のノートもまとめて。PCで書くときにも） -----
  const dlg = document.createElement('dialog');
  dlg.id = 'mnAllDlg';
  dlg.innerHTML = '<div class="dlg"><div class="dlgHead"><h2>ミニノート</h2>' +
    '<button type="button" class="x big" id="mnAllX" aria-label="閉じる">×</button></div>' +
    '<p class="hint" id="mnAllSync"></p><div id="mnAllBody"></div></div>';
  document.body.append(dlg);
  const noteLi = n =>
    `<li data-mna="${esc(n.id)}"><span class="memo-date">${md(parseYmd(n.date))}${n.cont ? '（続き）' : ''}</span>` +
    (n.pics.length ? ` <small data-ico="camera">${n.pics.length}</small>` : '') +
    `<div class="mnText">${esc(n.text) || '（写真だけ）'}</div></li>`;
  const sorted = ns => ns.slice().sort((x, y) => y.date.localeCompare(x.date) || (x.cont || 1) - (y.cont || 1));
  const findNote = id => {
    for (const t of state.terms) for (const c of t.courses) { const n = (c.notes || []).find(x => x.id === id); if (n) return { n, c }; }
    return null;
  };
  function drawAll() {
    const ts = state.terms.map(t => ({ t, cs: t.courses.filter(c => (c.name || c.short).trim() || (c.notes || []).length) })).filter(x => x.cs.length);
    $('#mnAllBody').innerHTML = ts.map(({ t, cs }) =>
      `<details class="mnaTerm"${t.id === state.currentTermId || ts.length === 1 ? ' open' : ''}><summary>${esc(t.name)} ` +
      `<small>${cs.reduce((a, c) => a + (c.notes || []).length, 0)}冊</small></summary>` +
      cs.map(c => { const tg = tagOf(c); return `<section class="mnaCo"${tg ? ` style="--tag:${tg.color}"` : ''}>` +
        `<div class="mnaHead"><h3>${esc(nm(c) || '（名前なし）')}</h3><button type="button" data-mnaadd="${esc(c.id)}">＋ 書く</button></div>` +
        ((c.notes || []).length ? `<ul class="mnList">${sorted(c.notes).map(noteLi).join('')}</ul>` : '') + '</section>'; }).join('') +
      '</details>').join('') || '<p class="muted">まだ授業がないよ。時間割に授業を足すと、ここでノートを書けるよ</p>';
    drawStatus();
  }
  document.addEventListener('mn-changed', () => { if (dlg.open) drawAll(); });
  const openAll = () => {
    drawAll();
    dlg.showModal();
    if (sy.on && Date.now() - sy.last > 15000) sync();
  };
  dlg.addEventListener('click', e => {
    if (e.target.id === 'mnAllX') return dlg.close();
    if (e.target.closest('.mnaSync')) return sync(true);
    const a = e.target.closest('[data-mnaadd]');
    const c = a && state.terms.flatMap(t => t.courses).find(x => x.id === a.dataset.mnaadd);
    if (c) return window.mnOpen?.(null, c);
    const li = e.target.closest('[data-mna]');
    const x = li && findNote(li.dataset.mna);
    if (x) window.mnOpen?.(x.n, x.c);
  });

  // その他タブの入口
  const card = document.createElement('div');
  card.className = 'card menu gridOnly';
  card.id = 'mnAllCard';
  card.innerHTML = '<h2>ノート</h2><button type="button" id="mnAllBtn"><b>ミニノート</b><small>授業ごとのノートを、学期をまたいでまとめて見る</small></button>';
  const anchor = $('#lookBtn')?.closest('.card');
  if (anchor) anchor.before(card); else $('#view-more').append(card);
  $('#mnAllBtn').onclick = openAll;

  // テストから使う
  // 前の版で入れた共有グループの名前は端末の中にしかないので、同期するところにも写す（ほかの端末で引き継げるように）
  if (!state.grMe) try {
    const n = JSON.parse(localStorage.getItem(GR_KEY) || 'null')?.name;
    if (n) { state.grMe = n; save(); }
  } catch {}

  window.gd = {
    force: false, auth, sync, detect, turnOn, turnOff, startOn, wipe, openAll, drawUI, resume, flat, build,
    get sy() { return sy; }, get crdt() { return crdt; }, apply: applyNow, set tokenUrl(v) { TOKEN_URL = v; }, expire: () => { if (tok) tok.exp = 0; }
  };
  drawUI();
  resume();
}

/* ===== 広告（アプリ版だけ。タブの上に小さいバナー、動画を見るとその日は出ない） ===== */
{
  const AD = window.Capacitor?.Plugins?.AdMob;
  const plat = window.Capacitor?.getPlatform?.();
  // AdMob の広告ユニット
  const IDS = {
    ios: { banner: 'ca-app-pub-9369660298902208/4694393553', reward: 'ca-app-pub-9369660298902208/2337316818' },
    android: { banner: 'ca-app-pub-9369660298902208/6721286514', reward: 'ca-app-pub-9369660298902208/1816444191' }
  };
  // 開発中・テスト中は Google のテスト用の広告を出す（自分で本物の広告を押すと AdMob の規約違反になる）。本番に出すときにその OS を false
  // Android はクローズドテストのあいだ true
  const AD_TEST = { ios: false, android: true }[plat] ?? true;
  // Google のテスト用の広告ユニット（OS ごとにちがう）
  const TEST_IDS = {
    ios: { banner: 'ca-app-pub-3940256099942544/2435281174', reward: 'ca-app-pub-3940256099942544/1712485313' },
    android: { banner: 'ca-app-pub-3940256099942544/9214589741', reward: 'ca-app-pub-3940256099942544/5224354917' }
  };
  const ids = window.Capacitor?.isNativePlatform?.() && AD ? IDS[plat] : null;
  const OFF_KEY = 'gakulog-adoff'; // 動画を見た日（この端末だけ）
  const offToday = () => { try { return localStorage.getItem(OFF_KEY) === ymd(new Date()); } catch { return false; } };
  let started = false, starting = false, made = false, shown = false, npa = true, timer = 0;

  // 広告の高さぶん、画面の下を空ける（CSS の --ad-h）
  const setH = h => {
    document.documentElement.style.setProperty('--ad-h', (h > 0 ? h : 0) + 'px');
    document.documentElement.classList.toggle('hasAd', h > 0);
    chip.hidden = !(h > 0);
  };
  // タブの上に出す：タブの高さ（下の安全な余白をのぞく）
  const margin = () => {
    const tb = $('#tabbar');
    return tb ? Math.round(tb.getBoundingClientRect().height - parseFloat(getComputedStyle(tb).paddingBottom || 0)) : 0;
  };
  // ダイアログを開いてるとき・文字を入れてるとき・鳴ってるときは出さない
  const busy = () => document.hidden || !!document.querySelector('dialog[open]') ||
    !!document.activeElement?.matches?.('input:not([type=checkbox], [type=radio], [type=button]), textarea, [contenteditable="true"]');

  async function start(force) {
    if (started || starting || (!force && (state.onboarded === false || busy()))) return;
    starting = true;
    try {
      // 「トラッキングを許可」してくれた人にだけ、その人に合わせた広告（Android は聞かない。広告 ID は端末の設定で止められる）
      let st = (await AD.trackingAuthorizationStatus())?.status;
      if (st === 'notDetermined') {
        await AD.requestTrackingAuthorization();
        st = (await AD.trackingAuthorizationStatus())?.status;
      }
      npa = st !== 'authorized';
      await AD.initialize({ maxAdContentRating: 'Teen' });
      started = true;
    } catch {
      // 次のきっかけでもう一度
    }
    starting = false;
    update();
  }

  // 出す・隠すは1つずつ。広告の読み込み（showBanner）の途中でダイアログを開くと、先に hideBanner が走って、
  // 読み込みが終わったあとに広告が出たままになっていた（授業の詳細の下にかぶって、休講・保存が押せなかった）。
  // 1回終わるたびに「今は出すか」を見直して、ずれていたら合わせ直す
  let applying = false;
  async function apply() {
    if (!started) return start();
    if (applying) return;
    applying = true;
    try {
      for (let i = 0; i < 6; i++) {
        const want = !offToday() && !busy();
        if (want === shown) break;
        shown = want;
        try {
          if (want && !made) {
            made = true;
            await AD.showBanner({ adId: (AD_TEST ? TEST_IDS[plat] || TEST_IDS.ios : ids).banner,
              adSize: 'ADAPTIVE_BANNER', position: 'BOTTOM_CENTER', margin: margin(), npa, isTesting: AD_TEST });
          } else if (want) await AD.resumeBanner();
          else { await AD.hideBanner(); setH(0); }
        } catch {
          shown = false; made = false; setH(0);
          break;
        }
      }
    } finally { applying = false; }
  }
  const update = () => { clearTimeout(timer); timer = setTimeout(apply, 120); };

  // 動画を見ると、今日はもう出ない
  const dlg = document.createElement('dialog');
  dlg.id = 'adOffDlg';
  dlg.innerHTML = '<div class="dlg"><h2>広告を消す</h2>' +
    '<p>動画の広告（30秒くらい）を最後まで見ると、今日はもう広告が出なくなるよ。</p>' +
    '<div class="row"><button type="button" id="adOffNo">やめる</button>' +
    '<button type="button" class="primary" id="adOffGo">動画を見る</button></div></div>';
  const chip = document.createElement('button');
  chip.type = 'button';
  chip.id = 'adOff';
  chip.hidden = true;
  chip.textContent = '広告を消す';

  // 動画の広告を出す → 最後まで見たら true
  async function video() {
    let got = false;
    const hs = [];
    try {
      // まだ広告の準備をしてなければ（AIの回数で先に見るとき）ここで
      if (!started) await start(true);
      if (!started) throw new Error('not started');
      hs.push(await AD.addListener('onRewardedVideoAdReward', () => { got = true; }));
      await AD.prepareRewardVideoAd({ adId: (AD_TEST ? TEST_IDS[plat] || TEST_IDS.ios : ids).reward, npa, isTesting: AD_TEST });
      await AD.showRewardVideoAd();
    } catch {
      toast('今は動画を用意できなかった。少しあとでもう一度やってみてね');
    }
    hs.forEach(h => h?.remove?.());
    update();
    return got;
  }
  async function watch() {
    if (await video()) {
      try { localStorage.setItem(OFF_KEY, ymd(new Date())); } catch {}
      toast('今日はもう広告が出ないよ。見てくれてありがとう！');
    }
    drawSet();
    update();
  }

  // 設定 → 広告
  const sec = document.createElement('details');
  sec.className = 'sec set';
  sec.id = 'setAd';
  sec.innerHTML = '<summary>広告</summary><div id="adBody"></div>';
  function drawSet() {
    $('#adBody').innerHTML = (offToday() ? '<p>今日は広告が出ないよ</p>'
      : '<p class="hint">動画の広告を見ると、その日はもう広告が出なくなるよ</p>' +
        '<button type="button" id="adWatch">動画を見て、今日は広告を消す</button>') +
      (plat === 'android'
        ? '<p class="hint">あなたに合わせた広告にするかどうかは、スマホの「設定」→「プライバシー」→「広告」（機種によっては「Google」→「広告」）で変えられるよ</p>'
        : '<p class="hint">あなたに合わせた広告にするかどうかは、iPhone の「設定」→「プライバシーとセキュリティ」→「トラッキング」で変えられるよ</p>');
  }

  if (ids) {
    document.body.append(dlg, chip);
    $('#setData')?.before(sec);
    drawSet();
    chip.addEventListener('click', () => dlg.showModal());
    dlg.addEventListener('click', e => {
      if (e.target.id === 'adOffNo' || e.target === dlg) dlg.close();
      if (e.target.id === 'adOffGo') { dlg.close(); watch(); }
    });
    sec.addEventListener('click', e => { if (e.target.id === 'adWatch') watch(); });
    // 広告の高さ。隠してるはずのときに出てきたら（読み込みが遅れて終わった）、もう一度隠す
    AD.addListener('bannerAdSizeChanged', s => { setH(shown ? s?.height || 0 : 0); if (!shown && s?.height > 0) AD.hideBanner().catch(() => {}); });
    new MutationObserver(update).observe(document.body, { attributes: true, attributeFilter: ['open'], subtree: true });
    document.addEventListener('focusin', update);
    document.addEventListener('focusout', update);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) drawSet(); update(); });
    update();
  }
  window.ads = { get shown() { return shown; }, offToday, update, ...(ids && { video }) };
}

/* ===== 整理：その他タブ（よく使うものはタイル）・まとめて変えるは学期の画面へ ===== */
{
  // 授業の回数・欠席の上限・遅刻の数え方は、時間割タブの「学期・休み」の中へ
  const bulk = document.createElement('details');
  bulk.className = 'sec gridOnly';
  bulk.id = 'bulkSec';
  bulk.innerHTML = '<summary>授業をまとめて変える</summary><p class="hint">今の学期の授業に、回数や欠席の上限をまとめて入れるよ</p>';
  bulk.append(...['#defSessBox', '.absBulk'].map(s => $(s)).filter(Boolean));
  $('#newTermSec')?.before(bulk);
  if (typeof FEATURES !== 'undefined') FEATURES.push({
    id: 'bulk', name: '授業の回数・欠席の上限をまとめて入れる', where: '時間割 →「学期・休み」→ 授業をまとめて変える',
    desc: '今の学期の授業に「全15回」「5回まで休める」をまとめて入れる。遅刻を何回で欠席1回と数えるかも',
    kw: '回数 全15回 欠席 上限 まとめて 遅刻 一括', grid: 1, go: () => openTermDlg('bulkSec')
  });

  const view = $('#view-more');
  const card = (cls, ...kids) => {
    const c = document.createElement('div');
    c.className = 'card menu ' + cls;
    c.append(...kids.filter(Boolean));
    return c;
  };
  const h2 = t => { const h = document.createElement('h2'); h.textContent = t; return h; };

  // 目覚まし（上の⏰と同じ画面）
  const al = document.createElement('button');
  al.type = 'button';
  al.id = 'moreAlarm';
  al.innerHTML = '<b>目覚まし</b><small>授業やバイトに合わせて鳴らす</small>';
  al.onclick = () => $('#alHead')?.click();

  // サポート（よくある質問・問い合わせ）
  const sup = document.createElement('button');
  sup.type = 'button';
  sup.id = 'supportBtn';
  sup.innerHTML = '<b>よくある質問・問い合わせ</b><small>サポートのページを開く</small>';
  sup.onclick = () => openUrl(APP_URL + 'support.html');

  const arrange = () => {
    const pick = sel => typeof sel === 'string' ? $(sel) : sel;
    const tiles = card('moreTiles', ...[$('#moneyTile') ? '#moneyTile' : '#incomeBtn', '#mnAllBtn', '#groupBtn', '#shareBtn', al, '#ptBtn'].map(pick));
    tiles.id = 'moreTiles';
    $('#mnAllBtn')?.classList.add('gridOnly');
    const main = card('moreMain', ...['#wallBtn', '#settingsBtn'].map(pick));
    const pv = $('#privacyBtn');
    if (pv) { pv.className = ''; pv.innerHTML = '<b>プライバシーポリシー</b><small>集めるデータと使い方</small>'; }
    const help = card('moreHelp', h2('困ったとき'), ...['#tourBtn', '#helpBtn', '#feedbackBtn', sup, pv].map(pick));
    // 空になった古いカードを片づける（JS から使うボタンが入った隠しカードは残す）
    for (const c of [...view.querySelectorAll(':scope > .card')]) if (!c.querySelector('button:not(.hintQ)')) c.remove();
    view.prepend(tiles, main, help);
    tileIco();
  };
  // iPhone（WebKit）は CSS のマスクのアイコンをごくまれに描き忘れるので、ここは同じ絵を本物の SVG にして入れる（ポイントのボタンは書き直されるたびに呼ぶ）
  const tileIco = window.tileIco = () => {
    for (const b of view.querySelectorAll('#moreTiles > button > b, #moneyTile > button > b, .moreMain > button > b, .moreHelp > button > b, .moreNews > button > b')) {
      const m = getComputedStyle(b.parentNode).getPropertyValue('--ico').match(/<svg[\s\S]*<\/svg>/);
      if (!m || b.querySelector('.tIco')) continue;
      const s = document.createElement('span');
      s.className = 'tIco';
      s.innerHTML = decodeURIComponent(m[0].replace(/%(?![0-9a-f]{2})/gi, '%25')).replace(/'black'/g, "'currentColor'");
      b.prepend(s);
      b.classList.add('hasIco');
    }
  };
  setTimeout(arrange, 0); // ほかの section が足すボタン（機能の紹介など）を待ってから
}

/* ===== ひとことで追加（「明日19時 飲み会 @渋谷」みたいに1行で書いて入れる） ===== */
// 読み取りは qaParse（画面なしで動く。tests/quick-add で確かめる）。今日タブのいちばん上の欄と、＋ボタンの画面で使う。
// ウィジェット・アイコンの長押しからは gakulog://add などで開く（下の「アプリの外から開く」）
{
  const WDS = '日月火水木金土'; // getDay() の順
  const JP = '[日月火水木金土]';
  const CUT = '\u0001'; // 読み取って抜いたところの印（あとで助詞ごと消す）
  const KN = { '〇': 0, '零': 0, '一': 1, '二': 2, '三': 3, '四': 4, '五': 5, '六': 6, '七': 7, '八': 8, '九': 9 };
  const kanjiNum = s => {
    if (!s.includes('十')) return String(+[...s].map(c => KN[c]).join(''));
    const [a, b] = s.split('十');
    return String((a ? KN[a] : 1) * 10 + (b ? KN[b] : 0));
  };
  // 全角・漢数字・いろんな「〜」をそろえる
  const norm = s => String(s || '').normalize('NFKC')
    .replace(/[〜～]/g, '~').replace(/[‐‑–—―]/g, '-').replace(/(\d)\s*ー\s*(\d)/g, '$1-$2')
    .replace(/[〇零一二三四五六七八九十]+(?=[時日月分限])/g, (m, i, all) => m === '一' && all[i + 1] === '日' && all[i - 1] !== '月' ? m : kanjiNum(m)) // 「一日」（いちにち）はそのまま
    .replace(/\s+/g, ' ').trim();
  const pad = n => String(n).padStart(2, '0');
  const escRe = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  // 月があふれたら次の年へ（13月→1月）。日があふれたら（2/30）なし
  const mk = (y, m, d) => {
    const x = new Date(y, m - 1, d), want = new Date(y, m - 1, 1);
    return x.getMonth() === want.getMonth() && d >= 1 ? x : null;
  };
  const KW = {
    cancel: /休講/,
    od: /オンデマ(?:ンド)?/,
    item: /持って(?:い)?く|持参|持ち物|もって(?:い)?く|忘れずに/,
    task: /提出|締め?切り?|〆切?|しめきり|レポート|課題|宿題/,
    exam: /(?:小テスト|テスト|試験|中間|期末|追試|再試)(?!勉強|対策|範囲|前)/,
    job: /バイト|シフト|勤務|出勤/,
    todo: /^(?:todo|やること)(?:\s|$)/i,
    // 「帰りに牛乳」「レポート印刷しなきゃ」：時刻がなければToDo（日付があればその日のToDo）
    todoish: /帰りに|帰りがけ|行きに|あとで|後で|買う|買って|買い物|しなきゃ|しないと|しておく|しとく|やっとく|やらなきゃ|返す|返却|予約する|申し込む|振り?込む|払う/,
    // 「日記：〜」「今日は〜があった」「〜楽しかった」：過去のことは一言日記
    diary: /^(?:日記|にっき)\s*[:：]?\s*/,
    past: /(?:った|た|だった|かった|でした|ました|ちゃった|じゃった)(?:[!！?？。…〜~ｗw笑]|な|なぁ|なー|よ|ね|わ)*$/,
  };
  const VAGUE = { 朝: '08:00', 昼: '12:00', 夕方: '17:00', 夜: '19:00' };
  const AMT = /(?:[¥￥]\s*([\d,]+)|(\d[\d,]*(?:\.\d+)?)\s*(万)?\s*(?:円|えん))/;
  const NOT_SPEND = /給料|給与|入金|もらった|貰った|返して|バイト代|仕送り|お小遣い|お年玉/;

  // 1行に「日付 なにか 日付 なにか」が並んでいたら、日付ごとに分ける（「11/19 大学 11/20 カフェ」→ 11/19 大学、11/20 カフェ）。
  // 行が日付で始まって、日付のあいだに名前などがあるときだけ。範囲・いくつも（11/19-21、11/19と20、11/19から11/21）や「毎週」は1件のまま
  const DT = new RegExp(String.raw`(?:\d{4}\s*[/.年]\s*)?\d{1,2}\s*[/.月]\s*\d{1,2}日?(?:\s*\(${JP}(?:曜日?)?\))?` +
    String.raw`(?:\s*(?:[~\-]|から)\s*(?:\d{1,2}\s*[/.月]\s*)?\d{1,2}日?(?:\s*\(${JP}(?:曜日?)?\))?)?` +
    String.raw`(?:\s*[,、・と]\s*(?:\d{1,2}\s*[/.月]\s*)?\d{1,2}日?)*` +
    String.raw`|(?:再来週|来週|今週)?の?${JP}曜日?|明々後日|しあさって|明後日|あさって|明日|あした|今日|きょう|昨日|きのう`, 'g');
  // 時刻・時限・つなぎのことばを抜いて、何か残るか（＝名前などの中身があるか）
  const hasBody = t => !!t.replace(/(?:午前|午後|朝|夜|夕方|昼)?\s*\d{1,4}(?:\s*:\s*\d{2}|\s*時(?:半|\s*\d{1,2}\s*分)?)?(?:\s*(?:[~\-]|から)\s*\d{1,2}(?:\s*:\s*\d{2}|\s*時(?:半)?)?)?(?:\s*まで)?|\d{1,2}\s*限目?|[\s~\-,、・]|から|まで|と$/g, '');
  window.qaSplit = line => {
    const s = norm(line);
    if (/毎週|毎月|毎日|隔週|平日/.test(s)) return [line];
    const ms = [...s.matchAll(DT)];
    if (ms.length < 2 || ms[0].index !== 0) return [line];
    const end = m => m.index + m[0].length;
    for (let i = 0; i < ms.length; i++) if (!hasBody(s.slice(end(ms[i]), i + 1 < ms.length ? ms[i + 1].index : undefined))) return [line];
    return ms.map((m, i) => s.slice(m.index, i + 1 < ms.length ? ms[i + 1].index : undefined).trim());
  };

  window.qaParse = (line, now = clock()) => {
    const r = { src: line, kind: '', evKind: 'other', title: '', dates: [], start: '', end: '', place: '', remind: 0, gid: '', cid: '', rep: '', next: false, amount: 0, cat: '', warn: [] };
    let s = ' ' + norm(line) + ' ';
    // re に合うところを抜く。fn が false を返したら抜かない
    const take = (re, fn = () => {}) => { s = s.replace(re, (...m) => fn(...m) === false ? m[0] : CUT); };
    const afterOf = m => m[m.length - 1].slice(m[m.length - 2] + m[0].length);
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const nowMin = now.getHours() * 60 + now.getMinutes();
    const t = term();
    const dates = [], wdList = [];
    let isRange = false; // 「11/20〜11/23」のような範囲で書いた（予定なら、1つの何日も続く予定にする）

    // #グループ・@場所・○分前
    take(/#(\S+)/, (_, n) => {
      const e = Object.entries(typeof grNames === 'object' && featOn('group') ? grNames : {});
      const hit = e.find(([, v]) => v === n) || e.find(([, v]) => v.includes(n) || n.includes(v));
      if (hit) r.gid = hit[0]; else r.warn.push(`グループ「${n}」が見つからない`);
    });
    take(/@(\S+)/, (_, p) => { r.place = p.slice(0, 60); });
    take(/場所\s*[:は]\s*(\S+)/, (_, p) => { r.place = p.slice(0, 60); });
    take(/(\d+)\s*(分|時間)前(?:に)?(?:通知|お知らせ|知らせて|教えて|リマインド)?/, (_, n, u) => { r.remind = Math.min(1440, +n * (u === '分' ? 1 : 60)) || 0; });
    // 金額（「800円」「1,200円」「¥500」「3万円」）。支出になったときだけタイトルから抜く
    const amtM = s.match(AMT);
    const amt = amtM ? Math.round(parseFloat((amtM[1] || amtM[2]).replace(/,/g, '')) * (amtM[3] ? 10000 : 1)) : 0;
    // 支出になりそう（金額があって、時刻・時限・先のことば・くり返しがない）なら、日付は過ぎた日として読む
    // （「1日」は今月か先月の1日、「月曜」はこの前の月曜、「12/1」は去年の12/1）
    const past = amt > 0 && featOn('spend') && !NOT_SPEND.test(s)
      && !/明日|あした|明後日|あさって|明々後日|しあさって|来週|再来週|来月|再来月|日後|週間後|[かヶカケ]月後|毎週|毎月|毎日|平日|隔週|\d\s*(?:時|:\d{2}|限)/.test(s);

    // くり返し
    let rep = null;
    const wdRe = `${JP}(?:曜日|曜)?(?:[・,、と]?${JP}(?:曜日|曜)?)*`;
    take(new RegExp(`毎週\\s*(${wdRe})`), (_, w) => { rep = { type: 'w', days: [...new Set(w.match(new RegExp(JP, 'g')).map(c => WDS.indexOf(c)))] }; });
    if (!rep) take(new RegExp(`隔週\\s*(${JP})(?:曜日|曜)?`), (_, w) => { rep = { type: 'w', days: [WDS.indexOf(w)], step: 14 }; });
    if (!rep) take(/毎月\s*(\d{1,2})日/, (_, d) => { rep = { type: 'm', day: +d }; });
    if (!rep) take(/(?:毎週)?平日(?:毎日)?/, () => { rep = { type: 'w', days: [1, 2, 3, 4, 5], lim: 27 }; });
    if (!rep) take(/毎日/, () => { rep = { type: 'w', days: [0, 1, 2, 3, 4, 5, 6], lim: 13 }; });

    // 日付
    const fixY = (y, m, d) => {
      if (y) return mk(+y, m, d);
      let x = mk(today.getFullYear(), m, d);
      if (past) { if (x && x > today) x = mk(today.getFullYear() - 1, m, d); }
      else if (x && x < addDays(today, -60)) x = mk(today.getFullYear() + 1, m, d); // 2か月より前なら来年（1/5 を11月に書いたとき）
      return x;
    };
    const D = String.raw`(?<![\d/.])(?:(\d{4})\s*[/.年]\s*)?(\d{1,2})\s*[/.月]\s*(\d{1,2})日?(?:\s*\(${JP}(?:曜日?)?\))?(?![\d/.])`;
    const notDur = m => !/^\s*(?:時間|分|%|h\b)/.test(afterOf(m)); // 「1.5時間」は日付じゃない
    // 範囲：11/3~11/5、11/3~5
    take(new RegExp(`${D}\\s*[~\\-]\\s*(?:(\\d{1,2})\\s*[/.月]\\s*)?(\\d{1,2})日?(?:\\s*\\(${JP}(?:曜日?)?\\))?(?![\\d/.:時限])`), (...m) => {
      const [, y, mo, d, mo2, d2] = m;
      const a = fixY(y, +mo, +d);
      let b = a && mk(a.getFullYear(), +(mo2 || mo), +d2);
      if (!a || !b) return false;
      if (b < a) b = mk(b.getFullYear() + 1, b.getMonth() + 1, b.getDate());
      const n = Math.round((b - a) / 864e5);
      if (n > 31) return false;
      for (let i = 0; i <= n; i++) dates.push(addDays(a, i));
      isRange = true;
    });
    // いくつも：11/3,10,17
    take(new RegExp(`${D}((?:\\s*[,、・と]\\s*\\d{1,2}日?(?![\\d/.月時:限分]))+)`), (...m) => {
      const [, y, mo, d, rest] = m;
      const a = fixY(y, +mo, +d);
      if (!a) return false;
      dates.push(a);
      for (const k of rest.match(/\d{1,2}/g)) {
        let x = mk(a.getFullYear(), a.getMonth() + 1, +k);
        if (x && x < a) x = mk(a.getFullYear(), a.getMonth() + 2, +k);
        if (x) dates.push(x);
      }
    });
    take(/(?<!\d)(\d{4})-(\d{1,2})-(\d{1,2})(?!\d)/g, (_, y, mo, d) => { const x = mk(+y, +mo, +d); if (!x) return false; dates.push(x); });
    take(new RegExp(D, 'g'), (...m) => {
      const x = notDur(m) && fixY(m[1], +m[2], +m[3]);
      if (!x) return false;
      dates.push(x);
    });
    // 「3日」「来月10日」「3日と10日」
    take(/(来月|再来月|今月)?の?(?<![\d/.])(\d{1,2})日(?!後|前|間|目|分|中|以内)((?:\s*[,、・と]\s*\d{1,2}日)*)/g, (_, mo, d, rest) => {
      const add = mo === '来月' ? 1 : mo === '再来月' ? 2 : 0;
      let ok = false;
      for (const k of [d, ...(rest.match(/\d{1,2}/g) || [])]) {
        let x = mk(today.getFullYear(), today.getMonth() + 1 + add, +k);
        if (x && !mo && !past && x < today) x = mk(today.getFullYear(), today.getMonth() + 2, +k); // 今月もう過ぎてたら来月
        if (x && !mo && past && x > today) x = mk(today.getFullYear(), today.getMonth(), +k); // 支出：まだ来てない日なら先月
        if (x) { dates.push(x); ok = true; }
      }
      if (!ok) return false;
    });
    for (const [re, n] of [[/明々後日|明明後日|しあさって/g, 3], [/明後日|あさって/g, 2], [/明日|あした|あす/g, 1], [/今日|本日|きょう/g, 0], [/一昨日|おととい/g, -2], [/昨日|きのう/g, -1]])
      take(re, () => { dates.push(addDays(today, n)); });
    take(/(\d+)\s*日後/g, (_, n) => { dates.push(addDays(today, +n)); });
    take(/(\d+)\s*日前/g, (_, n) => { dates.push(addDays(today, -n)); });
    take(/(\d+)\s*週間前/g, (_, n) => { dates.push(addDays(today, -7 * n)); });
    take(/(\d+)\s*週間後/g, (_, n) => { dates.push(addDays(today, 7 * n)); });
    take(/(\d+)\s*[かヶカケ]月後/g, (_, n) => { dates.push(new Date(today.getFullYear(), today.getMonth() + +n, Math.min(today.getDate(), 28))); });
    take(/(再来|来|今)?週末/, (_, w) => {
      const sat = today.getDay() === 0 ? today : addDays(today, 6 - today.getDay());
      dates.push(addDays(sat, w === '来' ? 7 : w === '再来' ? 14 : 0));
    });
    take(/(来月|今月)?月末/, (_, w) => { dates.push(new Date(today.getFullYear(), today.getMonth() + (w === '来月' ? 2 : 1), 0)); });
    // 曜日：「来週の火曜」は来週の、「火曜」は次の火曜（今日が火曜なら、時刻がまだ来ていれば今日）
    const addWd = (w, d) => {
      const g = WDS.indexOf(d);
      if (!w) return wdList.push(g);
      const mon = addDays(today, -dayIndex(today) + ({ 来週: 7, 再来週: 14, 先週: -7, 先々週: -14 }[w] || 0));
      dates.push(addDays(mon, (g + 6) % 7));
    };
    // 「木3」「木曜3」「来週の月2」：曜日＋時限（時刻は設定の時限から）。「金3万円」などは前後で見分ける
    take(new RegExp(`(?<=[\\s${CUT}])(?:(再来週|来週|今週|先々週|先週)の?)?(${JP})(?:曜日|曜)?\\s*(\\d{1,2})\\s*(?:限目?)?(?=[\\s${CUT}]|に|は|の|で)`), (_, w, d, p) => {
      if (+p < 1 || +p > Math.max(7, state.times.length)) return false;
      addWd(w, d);
      r.period = +p;
      const tp = state.times[p - 1];
      if (tp?.start) r.start = tp.start;
      if (tp?.end) r.end = tp.end;
    });
    take(new RegExp(`(再来週|来週|今週|先々週|先週)?の?(${JP})(?:曜日|曜)`, 'g'), (_, w, d) => { addWd(w, d); });
    take(new RegExp(`(?<=[\\s${CUT}])(再来週|来週|今週|先々週|先週)の?(${JP})(?=[\\s${CUT}]|に|は|の)`, 'g'), (_, w, d) => { addWd(w, d); });
    take(new RegExp(`(?<=[\\s${CUT}])(${JP})(?=[\\s${CUT}])`, 'g'), (_, d) => { addWd('', d); });
    take(/(再来週|来週|先々週|先週)/, (_, w) => { dates.push(addDays(today, { 来週: 7, 再来週: 14, 先週: -7, 先々週: -14 }[w])); });

    // 時限：「3限」「3-4限」（時刻は設定の時限から）
    const setPeriod = (a, b) => {
      r.period = a;
      const ta = state.times[a - 1], tb = state.times[b - 1];
      if (ta?.start) r.start = ta.start;
      if (tb?.end) r.end = tb.end;
    };
    take(/(\d{1,2})\s*(?:[~\-]|から)\s*(\d{1,2})\s*限(?:目)?/, (_, a, b) => { setPeriod(+a, +b); });
    take(/(\d{1,2})\s*限(?:目)?/, (_, a) => { setPeriod(+a, +a); });

    // 時刻：19、19時、19:00、1900、19時半、午後7時、7pm、19-22、19時から22時まで
    const toks = [];
    for (const m of s.matchAll(/(?:(午前|午後|朝|夜|夕方|昼|深夜)\s*)?(\d{1,4})(?:\s*:\s*(\d{2})|\s*時(?:\s*(半)|\s*(\d{1,2})\s*分)?)?(?:\s*(am|pm))?/gi)) {
      const [all, pre, num, mm, half, mm2, ap] = m;
      const before = s[m.index - 1] ?? ' ', after = s.slice(m.index + all.length);
      const hasJi = /時/.test(all);
      if (hasJi && /^間/.test(after)) continue; // 「1時間」
      const explicit = mm != null || hasJi || pre || ap;
      let h, mi;
      if (num.length >= 3) {
        if (mm != null || hasJi) continue;
        h = +num.slice(0, -2); mi = +num.slice(-2);
      } else {
        h = +num; mi = mm != null ? +mm : half ? 30 : mm2 != null ? +mm2 : 0;
      }
      // 数字だけ（「19」「1900」）は、前後が区切りのときだけ時刻と見る
      if ((!explicit || num.length >= 3) && (!/[\s~\-\u0001]/.test(before) || !/^(?:\s|~|-|から|まで|に|\u0001|$)/.test(after))) continue;
      const p = (pre || ap || '').toLowerCase();
      if ((p === '午後' || p === 'pm' || p === '夜' || p === '夕方') && h < 12) h += 12;
      if (p === '昼' && h < 6) h += 12;
      if ((p === '午前' || p === 'am') && h === 12) h = 0;
      if (h > 29 || mi > 59) continue;
      if (h >= 24) h -= 24;
      toks.push({ i: m.index, len: all.length, v: `${pad(h)}:${pad(mi)}` });
    }
    if (toks.length) {
      const a = toks[0], b = toks[1];
      let endAt = a.i + a.len;
      r.start = a.v; r.end = '';
      if (b && /^\s*(?:~|-|から)\s*$/.test(s.slice(endAt, b.i))) { r.end = b.v; endAt = b.i + b.len; }
      const tail = s.slice(endAt).match(/^\s*(?:~|から|まで|頃|ごろ)?/)[0];
      s = s.slice(0, a.i) + CUT + s.slice(endAt + tail.length);
    }
    if (!r.start) take(new RegExp(`(?<=[\\s${CUT}])(朝|昼|夕方|夜)(?=[\\s${CUT}]|に)`), (_, w) => { r.start = VAGUE[w]; });
    take(/終日/);

    // 抜いたところのすぐ後ろの助詞（「火曜に」の「に」）も消す
    s = s.replace(/\u0001(?:までに|から|まで|ごろ|頃|に|は|の|で)?/g, ' ').replace(/\s+/g, ' ').trim();
    let title = s;

    // 曜日だけのとき・くり返しの日付
    for (const g of wdList) {
      let k = (g - today.getDay() + 7) % 7;
      if (past) k = -((today.getDay() - g + 7) % 7); // 支出：この前のその曜日（今日がその曜日なら今日）
      else if (k === 0 && !(r.start && toMin(r.start) > nowMin)) k = 7;
      dates.push(addDays(today, k));
    }
    if (rep) {
      const first = dates.length ? dates.reduce((a, b) => a < b ? a : b) : today;
      const tEnd = parseYmd(t?.end || '');
      const far = addDays(today, 183);
      let lim = rep.lim != null ? addDays(first, rep.lim) : tEnd && tEnd > first ? tEnd : addDays(first, rep.type === 'm' ? 183 : 83);
      if (lim > far) lim = far;
      dates.length = 0;
      if (rep.type === 'm') {
        for (let i = 0; i < 12; i++) {
          const x = mk(first.getFullYear(), first.getMonth() + 1 + i, rep.day);
          if (!x || x < today) continue;
          if (x > lim) break;
          dates.push(x);
        }
        r.rep = `毎月${rep.day}日`;
      } else {
        for (let d = first; d <= lim && dates.length < 60; d = addDays(d, 1)) {
          if (!rep.days.includes(d.getDay())) continue;
          if (+d === +today && r.start && toMin(r.start) <= nowMin) continue;
          if (rep.step && dates.length && Math.round((d - dates[0]) / 864e5) % rep.step) continue;
          dates.push(d);
        }
        r.rep = rep.lim === 13 ? '毎日' : rep.lim === 27 ? '平日' : (rep.step ? '隔週' : '毎週') + rep.days.map(g => WDS[g]).join('・');
      }
    }
    let ds = [...new Set(dates.filter(Boolean).map(ymd))].sort();

    // 授業：名前（略称）がいちばん長く合うもの。なければ「金曜 3限」から
    let best = null, bestName = '';
    for (const c of (t?.courses || [])) for (const n of [c.name, c.short]) {
      const v = (n || '').trim();
      if (!v || v.length <= bestName.length) continue;
      if (v.length < 2 && !title.split(' ').includes(v)) continue;
      if (title.toLowerCase().includes(v.toLowerCase())) { best = c; bestName = v; }
    }
    if (!best && r.period && ds.length === 1) {
      const d = parseYmd(ds[0]);
      best = (t?.courses || []).find(c => c.day === effDay(d, t) && inPeriod(c, r.period)) || null;
      // 「木3 レポート 次回」：時限で授業が決まったら「次回」はその授業の次の回
      if (best && /(?:^|\s)次回?の?(?=\s|$)/.test(title)) {
        r.next = true;
        title = title.replace(/(?:^|\s)次回?の?(?=\s|$)/g, ' ').replace(/\s+/g, ' ').trim();
      }
    }
    const nameRe = bestName ? new RegExp(`(?:次回?の?\\s*)?${escRe(bestName)}(?:の)?`, 'i') : null;
    if (nameRe && new RegExp(`次回?の?\\s*${escRe(bestName)}`, 'i').test(title)) r.next = true;
    const noName = () => (nameRe ? title.replace(nameRe, ' ') : title).replace(/\s+/g, ' ').trim();
    if (best) r.cid = best.id;

    // 種類
    const preset = (state.evPresets || []).find(p => p.title === title);
    const custom = (state.evKinds || []).find(k => title.includes(k.name));
    if (KW.cancel.test(title) && best) r.kind = 'cancel';
    else if (KW.od.test(title) && best) r.kind = 'od'; // 「次回の統計 オンデマ」：その回をオンデマンドに
    else if (amt > 0 && amt <= 1e7 && featOn('spend') && !r.start && !rep && !r.gid && !KW.job.test(title) && !NOT_SPEND.test(title)
      && !(KW.todoish.test(title) && !KW.past.test(title)) && !(ds[0] > ymd(today))) {
      // 「ランチ 800円」「昨日 本 1,200円」：支出（先の日付・時刻つき・「買う」みたいなこれからのことは今までどおり）
      r.kind = 'spend'; r.amount = amt;
      r.title = title.replace(AMT, ' ').replace(/\s+/g, ' ').trim().slice(0, 60);
      r.cat = spCatOf(r.title);
    } else if (KW.item.test(title) || (r.next && best && !KW.task.test(title) && !KW.exam.test(title))) {
      const thing = noName().replace(KW.item, ' ').replace(/(?:^|\s)次回?の?(?=\s|$)/g, ' ').replace(/を(?=\s|$)/g, ' ').replace(/\s+/g, ' ').trim();
      if (best) { r.kind = 'item'; r.title = thing; }
      else { r.kind = 'todo'; r.title = thing ? `${thing}を持っていく` : title; }
    } else if (KW.task.test(title)) {
      r.kind = 'task';
      r.title = noName().replace(/(?:の)?(?:締め?切り?|〆切?|しめきり)|までに|まで/g, ' ').replace(/\s+/g, ' ').trim() || '課題';
    } else if (KW.exam.test(title)) {
      r.kind = 'ev'; r.evKind = 'exam'; r.title = title;
    } else if (KW.todo.test(title)) {
      r.kind = 'todo'; r.title = title.replace(KW.todo, '').trim();
    } else if (featOn('diary') && (KW.diary.test(title) || (KW.past.test(title) && !r.start && !rep && !r.place && !r.gid))
      && !(ds[0] > ymd(today))) {
      // 日記は今日か前の日だけ（先の日付なら予定として読む）
      r.kind = 'diary'; r.title = title.replace(KW.diary, '').trim();
    } else if (featOn('todo') && KW.todoish.test(title) && !r.start && !rep && !r.gid) {
      r.kind = 'todo'; r.title = title;
    } else {
      r.kind = 'ev'; r.title = title;
      if (KW.job.test(title)) r.evKind = 'job';
      else if (custom) r.evKind = custom.id;
      else if (preset) r.evKind = preset.kind;
      if (preset && !r.start) { r.start = preset.start; r.end = preset.end; }
      // 日付も時刻もくり返しもない、ただの一言は「今日のToDo」
      if (!ds.length && !r.start && !r.place && !r.gid && !preset && !KW.job.test(title) && !custom) r.kind = 'todo';
    }
    if (r.kind === 'ev' && r.evKind === 'job' && !featOn('job')) r.evKind = 'other';
    if (r.kind === 'todo' && !featOn('todo')) { r.kind = 'ev'; r.evKind = 'other'; }

    // 日付がないとき
    const nextClass = c => { const x = occurrencesAhead(c, 1, t, now)[0]; return x ? ymd(x) : ''; };
    if (!ds.length) {
      if (r.kind === 'cancel' || r.kind === 'od' || (r.kind === 'task' && best)) { const n = nextClass(best); if (n) ds = [n]; }
      else if (r.kind === 'todo' || r.kind === 'diary' || r.kind === 'spend') ds = [ymd(today)];
      else if (r.kind === 'ev') ds = [ymd(r.start && toMin(r.start) <= nowMin ? addDays(today, 1) : today)]; // 時刻が過ぎてたら明日
    }
    if (r.kind === 'cancel' || r.kind === 'od') {
      r.title = '';
      for (const k of ds) if (!hasClass(best, parseYmd(k), t)) r.warn.push(`${md(parseYmd(k))}は「${nm(best)}」の授業がないみたい`);
    }
    if (r.kind === 'ev' && r.evKind === 'exam' && !r.title) r.title = best ? `${nm(best)} 試験` : '試験';
    if (r.kind === 'item' && !r.title) r.warn.push('持っていくものを書いてね');
    if (r.kind === 'task' || r.kind === 'item' || r.kind === 'todo' || r.kind === 'diary' || r.kind === 'spend' || r.kind === 'cancel' || r.kind === 'od') ds = ds.slice(0, r.kind === 'cancel' || r.kind === 'od' ? 31 : 1);
    if (r.kind === 'diary' && !r.title) r.warn.push('日記に書くことを入れてね');
    if (r.kind !== 'ev') { r.gid = ''; r.remind = 0; r.place = ''; }
    if (r.remind && !window.Capacitor?.isNativePlatform?.()) r.warn.push('「○分前」の通知はアプリ版だけ');
    else if (r.remind && !state.notify?.on) r.warn.push('通知がオフだから「○分前」は届かないよ（設定 → 通知）');
    if (r.kind === 'ev' && !r.place && r.title) r.place = evPlaceDefault(r.title);
    // 範囲で書いた予定（くり返しでなく、日付が続いてる）は、最初の日＋終わる日の1件に
    if (r.kind === 'ev' && isRange && !r.rep && ds.length > 1 && evDayDiff(ds[0], ds.at(-1)) === ds.length - 1) {
      r.endDate = ds.at(-1);
      ds = [ds[0]];
    }
    r.dates = ds;
    return r;
  };

  // 読み取った（直した）ものを入れる
  const LABEL = { task: '課題', item: '持ち物', cancel: '休講', od: 'オンデマ', todo: 'ToDo', diary: '日記', spend: '支出' };
  const labelOf = x => x.kind === 'ev' ? (EV_LABEL[x.evKind] || (state.evKinds || []).find(k => k.id === x.evKind)?.name || '予定') : LABEL[x.kind];
  window.qaApply = list => {
    const t = term(), now = Date.now();
    const grList = list.filter(x => x.kind === 'ev' && x.gid);
    if (grList.length && !grMe()) { alert('先に「共有グループ」で自分の名前を入れてね'); return false; }
    if (grList.some(x => typeof ngCheck === 'function' && ngCheck(x.title))) { alert('タイトルに使えない言葉が入ってるみたい。書き直してね'); return false; }
    const n = list.reduce((a, x) => a + (x.kind === 'ev' || x.kind === 'cancel' || x.kind === 'od' ? x.dates.length : 1), 0);
    const x0 = list[0];
    const when = x0.endDate && x0.dates[0] ? `${md(parseYmd(x0.dates[0]))}〜${md(parseYmd(x0.endDate))}に` : x0.dates[0] ? md(parseYmd(x0.dates[0])) + 'に' : '';
    const msg = list.length === 1 && n === 1
      ? `${labelOf(x0)}${x0.title ? `「${x0.title}」` : ''}を${when}入れたよ`
      : `${n}件入れたよ`;
    for (const x of grList) for (const date of x.dates)
      grAdd(x.gid, { kind: x.evKind, title: x.title, start: x.start, end: x.end, date, ...(x.endDate && { endDate: x.endDate }), lockSet: false }).catch(grFailSpan(!!x.endDate));
    withUndo(msg, () => {
      for (const x of list) {
        const c = x.cid ? findCourse(x.cid) : null;
        if (x.kind === 'ev' && !x.gid) {
          const memo = x.place ? memoWithPlace('', x.place) : '';
          for (const date of x.dates) {
            const dup = state.events.some(e => e.date === date && e.kind === x.evKind && e.title === x.title && e.start === x.start && e.end === x.end);
            if (dup) continue;
            state.events.push({ id: uid(), date, kind: x.evKind, title: x.title, start: x.start, end: x.end,
              ...(x.endDate && x.endDate > date && { endDate: x.endDate }), ...(memo && { memo }), ...(x.remind && { remind: x.remind }), ...(x.evKind === 'exam' && x.cid && { cid: x.cid }) });
          }
          rememberPreset({ title: x.title, kind: x.evKind, start: x.start, end: x.end });
          if (x.place && x.title) setEvPlace(x.title, x.place);
        } else if (x.kind === 'task') {
          const k = { id: uid(), title: x.title || '課題', due: x.dates[0] || '', done: false };
          if (c) c.tasks.push(k); else state.myTasks.push(k);
        } else if (x.kind === 'item' && c) {
          const added = x.dates[0] ? parseYmd(x.dates[0]).getTime() : now;
          c.items.push({ id: uid(), text: x.title, type: 'next', added, until: untilFor(c, t, new Date(added)), ...(x.dates[0] && { from: x.dates[0] }) });
          state.itemHistory = [x.title, ...state.itemHistory.filter(v => v !== x.title)].slice(0, HISTORY_MAX);
        } else if (x.kind === 'cancel' && c) {
          for (const date of x.dates) if (!t.cancels.some(v => v.courseId === c.id && v.date === date)) t.cancels.push({ id: uid(), courseId: c.id, date });
        } else if (x.kind === 'od' && c) {
          // その回をオンデマンドに（休講にしてあったら外す。毎回オンデマンドの授業はそのまま）
          t.ondemands ||= [];
          for (const date of x.dates) {
            t.cancels = t.cancels.filter(v => !(v.courseId === c.id && v.date === date));
            if (!c.onDemand && !t.ondemands.some(v => v.courseId === c.id && v.date === date)) t.ondemands.push({ id: uid(), courseId: c.id, date });
          }
        } else if (x.kind === 'diary' && x.title) {
          // その日の一言日記に足す（もう書いてあれば後ろにつなげる）
          const k = x.dates[0] || todayStr(), old = state.diary[k] || '';
          state.diary[k] = (old && !old.includes(x.title) ? old + ' ' + x.title : old || x.title).slice(0, 200);
        } else if (x.kind === 'spend' && toYen(x.amount) > 0) {
          state.spends.push({ id: uid(), date: x.dates[0] || todayStr(), amount: toYen(x.amount), cat: spCat(x.cat || spCatOf(x.title)).id, memo: (x.title || '').slice(0, 60) });
        } else if (x.kind === 'todo') {
          if (!Array.isArray(state.todos)) state.todos = [];
          state.todos.push({ id: uid(), date: x.dates[0] || todayStr(), text: x.title.slice(0, 60), done: false });
        }
      }
    });
    for (const f of [renderCal, renderDay, window.renderTodo, renderEvSuggest, window.spRender]) try { f?.(); } catch {}
    return true;
  };

  // ===== 画面：今日タブのいちばん上の欄（＋ボタンの画面にも同じものを移して使う） =====
  const EXAMPLES = ['明日19時 飲み会 @渋谷', '11/10 統計 レポート提出', '次の英語 辞書', '金曜 3限 統計 小テスト',
    '毎週火曜 18-22 バイト', '11/12 統計 休講', '土曜 13時 ゼミ 30分前', '印鑑を持ってく 明日', '11/3~11/5 合宿',
    '帰りに牛乳', '今日はゼミの発表うまくいった', 'ランチ 800円'];
  const box = document.createElement('div');
  box.id = 'qaBox';
  box.innerHTML =
    '<div class="qaRow"><textarea id="qaIn" rows="1" placeholder="例：明日19時 飲み会 @渋谷" aria-label="ひとことで追加" autocomplete="off" enterkeyhint="done"></textarea>' +
    '<button type="button" class="primary" id="qaGo" aria-disabled="true" data-why="上の欄に予定ややることを書いてね">追加</button></div>' +
    '<ul class="qaPrev" id="qaPrev"></ul>' +
    '<p class="qaTools"><button type="button" class="linkBtn" id="qaHow">書き方の例</button>' +
    '<button type="button" class="linkBtn" id="qaAi" hidden>AIで読み直す</button><span class="hint" id="qaSt"></span></p>' +
    `<div class="qaEx" id="qaEx" hidden><p class="hint" data-keep>押すと入るよ。何行もまとめて貼り付けてもいい（1行1件）</p>${EXAMPLES.map(e => `<button type="button" class="qaChip" data-qex="${esc(e)}">${esc(e)}</button>`).join('')}` +
    '<p class="hint" data-keep>日付：11/3・3日・明日・火曜・来週の金曜・3日後・月末／時刻：19・19時半・19-22・3限・夜<br>' +
    '「提出」「締切」→課題、「持ってく」「次の○○」→持ち物、「休講」→休講、「テスト」→試験、「バイト」→バイト<br>' +
    '「帰りに」「買う」「〜しなきゃ」→ToDo、「〜だった」「〜した」「日記：」→一言日記、「800円」→支出<br>' +
    '毎週火曜・毎月25日・平日 → くり返し、@場所、30分前 → 通知、#グループ名 → 共有</p></div>';
  const card = document.createElement('section');
  card.id = 'qaCard';
  card.className = 'card';
  card.innerHTML = '<h2 class="qaH">ひとことで追加</h2>';
  card.append(box);
  $('#view-today').prepend(card);

  const dlg = document.createElement('dialog');
  dlg.id = 'qaDlg';
  dlg.innerHTML = '<div class="dlg"><div class="dlgHead"><h2>ひとことで追加</h2><button type="button" class="x big" id="qaX" aria-label="閉じる">×</button></div>' +
    '<div id="qaSlot"></div><h3 class="qaMoreH">ほかの入れ方</h3><div class="qaMore" id="qaMore"></div></div>';
  document.body.append(dlg);
  $('#qaX').onclick = () => dlg.close();
  dlg.addEventListener('close', () => card.append(box));

  const inp = $('#qaIn');
  let ovr = {}; // 行の文 → 手で直したところ
  const daysOpen = new Set(); // 「ほか○日」を開いている行の文
  // 1行に日付ごとの予定が並んでいたら分ける（qaSplit）。直したところ（ovr）は分けたあとの文ごとに覚える
  const lines = () => inp.value.split('\n').map(l => l.trim()).filter(Boolean).flatMap(l => qaSplit(l)).slice(0, 30);
  const fix = x => {
    if (['item', 'cancel'].includes(x.kind) && !x.cid) x.cid = courses().find(c => c.name)?.id || '';
    if (!x.dates.length) {
      if ((x.kind === 'cancel' || x.kind === 'od') && x.cid) { const c = findCourse(x.cid), d = c && occurrencesAhead(c, 1)[0]; if (d) x.dates = [ymd(d)]; }
      else if (x.kind === 'ev' || x.kind === 'todo' || x.kind === 'diary' || x.kind === 'spend') x.dates = [todayStr()];
    }
    return x;
  };
  const plan = () => lines().map(l => fix({ ...qaParse(l), ...(ovr[l] || {}) }));
  const KINDS = () => [['ev:other', '予定'], ...(featOn('job') ? [['ev:job', 'バイト']] : []), ['ev:exam', '試験'],
    ...(state.evKinds || []).map(k => ['ev:' + k.id, k.name]), ['task', '課題'],
    ...(state.useGrid ? [['item', '持ち物'], ['cancel', '休講']] : []), ...(featOn('todo') ? [['todo', 'ToDo']] : []), ...(featOn('diary') ? [['diary', '日記']] : []), ...(featOn('spend') ? [['spend', '支出']] : [])];
  const bad = x => (x.kind === 'spend' && !(toYen(x.amount) > 0)) || (['item', 'cancel', 'od'].includes(x.kind) && !x.cid) || ((x.kind === 'item' || x.kind === 'diary') && !x.title) || ((x.kind === 'cancel' || x.kind === 'od') && !x.dates.length);
  const row = (x, i) => {
    const k = x.kind === 'ev' ? 'ev:' + x.evKind : x.kind;
    const d0 = x.dates[0] || '';
    const cs = courses().filter(c => c.name);
    return `<li class="qaItem${bad(x) ? ' qaBad' : ''}" data-qi="${i}">` +
      `<select data-qf="kind" aria-label="種類">${KINDS().map(([v, n]) => `<option value="${v}"${v === k ? ' selected' : ''}>${esc(n)}</option>`).join('')}</select>` +
      (['task', 'item', 'cancel'].includes(x.kind)
        ? `<select data-qf="cid" aria-label="授業">${x.kind === 'task' ? '<option value="">じぶん</option>' : ''}` +
          cs.map(c => `<option value="${c.id}"${c.id === x.cid ? ' selected' : ''}>${esc(nm(c))}</option>`).join('') + '</select>' : '') +
      (x.kind === 'item' && !d0 ? '<span class="qaChip">次の授業</span>'
        : `<span class="qaDate"><input type="date" data-qf="date" value="${d0}" aria-label="${x.kind === 'task' ? '締切' : x.endDate ? '始まる日' : '日付'}">` +
          `<small>${d0 ? WEEK[parseYmd(d0).getDay()] : '締切なし'}</small></span>`) +
      (x.kind === 'ev' && x.endDate ? `<span class="qaDate"><span class="qaTil">〜</span><input type="date" data-qf="endDate" value="${x.endDate}" aria-label="終わる日">` +
        `<small>${WEEK[parseYmd(x.endDate).getDay()]}</small></span>` : '') +
      (x.dates.length > 1 ? `<button type="button" class="qaChip qaMoreDays" data-qmore="${i}" aria-expanded="${daysOpen.has(x.src)}">ほか${x.dates.length - 1}日${x.rep ? `（${esc(x.rep)}）` : ''} ${daysOpen.has(x.src) ? '▴' : '▾'}</button>` +
        (daysOpen.has(x.src) ? `<span class="qaDays">${x.dates.map(d => md(parseYmd(d))).join('・')}</span>` : '') : '') +
      (x.kind === 'spend' ? `<span class="qaAmt"><input type="number" min="0" inputmode="numeric" data-qf="amount" value="${toYen(x.amount) || ''}" aria-label="金額">円</span>` +
        `<select data-qf="cat" aria-label="カテゴリ">${spAllCats().map(c => `<option value="${c.id}"${c.id === spCat(x.cat).id ? ' selected' : ''}>${c.label}</option>`).join('')}</select>` : '') +
      (x.kind === 'ev' ? `<span class="qaTime"><input type="time" data-qf="start" value="${x.start}" aria-label="開始"><span class="qaTil">〜</span><input type="time" data-qf="end" value="${x.end}" aria-label="終了"></span>` : '') +
      (x.kind !== 'cancel' ? `<input class="qaTitle" data-qf="title" value="${esc(x.title)}" placeholder="${x.kind === 'item' ? '持っていくもの' : x.kind === 'spend' ? 'メモ（なくてもOK）' : 'タイトル'}" aria-label="タイトル" autocomplete="off" maxlength="60">` : '') +
      (x.place ? `<span class="qaChip">📍${esc(x.place)}</span>` : '') +
      (x.remind ? `<span class="qaChip">${x.remind < 60 ? x.remind + '分' : fmtLeft(x.remind * 60000)}前に通知</span>` : '') +
      (x.gid ? `<span class="qaChip">${esc(grNames[x.gid] || 'グループ')}に共有</span>` : '') +
      (x.warn.length ? `<small class="qaWarn">⚠ ${x.warn.map(esc).join('／')}</small>` : '') + '</li>';
  };
  const draw = () => {
    const p = plan();
    $('#qaPrev').innerHTML = p.map(row).join('');
    setWhy($('#qaGo'), !p.length ? '上の欄に予定ややることを書いてね' : p.some(bad) ? '赤い点線の行に、足りないところ（授業・金額など）を入れてね' : '');
    $('#qaGo').textContent = p.length > 1 ? `${p.length}件追加` : '追加';
    $('#qaAi').hidden = !p.length || !aiOk() || !featOn('ai');
    for (const k of Object.keys(ovr)) if (!lines().includes(k)) delete ovr[k];
  };
  const grow = () => { inp.style.height = 'auto'; inp.style.height = Math.min(inp.scrollHeight, 160) + 'px'; };
  let tm = 0;
  inp.addEventListener('input', () => { grow(); clearTimeout(tm); tm = setTimeout(draw, 120); });
  inp.addEventListener('keydown', e => {
    if (e.key !== 'Enter' || e.shiftKey || e.isComposing || e.keyCode === 229) return;
    e.preventDefault();
    clearTimeout(tm); draw();
    if (!whyOff($('#qaGo'))) $('#qaGo').click();
  });
  // プレビューを直す
  const edit = (e, redraw) => {
    const f = e.target.dataset.qf, li = e.target.closest('[data-qi]');
    if (!f || !li) return;
    const x = plan()[+li.dataset.qi], o = (ovr[x.src] ||= {}), v = e.target.value;
    if (f === 'kind') {
      const [kind, evKind] = v.split(':');
      Object.assign(o, { kind, ...(evKind && { evKind }), warn: [] });
      if (kind === 'todo' || kind === 'task' || kind === 'item' || kind === 'diary' || kind === 'spend') o.dates = x.dates.slice(0, 1);
      if (kind === 'spend' && !x.cat) o.cat = spCatOf(x.title);
      if (kind !== 'ev') o.endDate = ''; // 何日も続くのは予定だけ
    } else if (f === 'date') {
      if (!v) o.dates = [];
      else if (x.dates[0]) {
        const k = Math.round((parseYmd(v) - parseYmd(x.dates[0])) / 864e5);
        o.dates = x.dates.map(d => ymd(addDays(parseYmd(d), k)));
        if (x.endDate) o.endDate = ymd(addDays(parseYmd(x.endDate), k)); // 期間の長さはそのまま
      }
      else o.dates = [v];
      o.warn = [];
    } else if (f === 'endDate') {
      o.endDate = isYmd(v) && x.dates[0] && v > x.dates[0] ? v : ''; // 始まる日と同じか前なら1日の予定
    } else o[f] = v;
    if (redraw) draw();
  };
  $('#qaPrev').addEventListener('change', e => edit(e, true));
  // 「ほか○日」を押すと、全部の日付を出す（もう一度で閉じる）
  $('#qaPrev').addEventListener('click', e => {
    const b = e.target.closest('[data-qmore]');
    if (!b) return;
    const x = plan()[+b.dataset.qmore];
    if (!x) return;
    if (daysOpen.has(x.src)) daysOpen.delete(x.src); else daysOpen.add(x.src);
    draw();
  });
  $('#qaPrev').addEventListener('input', e => { if (e.target.dataset.qf === 'title') edit(e, false); });
  $('#qaGo').onclick = () => {
    const p = plan();
    if (!p.length || p.some(bad)) return;
    if (qaApply(p) === false) return;
    inp.value = ''; ovr = {}; grow(); draw();
    if (dlg.open) dlg.close();
  };
  $('#qaHow').onclick = () => { $('#qaEx').hidden = !$('#qaEx').hidden; };
  $('#qaEx').addEventListener('click', e => {
    const b = e.target.closest('[data-qex]');
    if (!b) return;
    inp.value = (inp.value.trim() ? inp.value.trim() + '\n' : '') + b.dataset.qex;
    grow(); draw(); inp.focus();
  });
  // 長い文（LINEの文・お知らせのメール）は AI に1件1行へ書き直してもらって、同じ読み取りに通す
  $('#qaAi').onclick = async () => {
    const st = $('#qaSt'), today = clock();
    const names = courses().map(c => c.name).filter(Boolean).join('、') || 'なし';
    const prompt = `今日は${ymd(today)}(${WEEK[today.getDay()]})。次の文から、予定・締切・持ち物を全部取り出して、1件1行で書き直して。\n` +
      '形式：予定は「YYYY-MM-DD HH:MM-HH:MM タイトル @場所」（時刻・場所が分からなければ省く）、締切は「YYYY-MM-DD 授業名 タイトル 提出」、持ち物は「YYYY-MM-DD 授業名 もの 持ってく」、休講は「YYYY-MM-DD 授業名 休講」。\n' +
      `授業名はこの中から選ぶ（当てはまらなければ書かない）：${names}\n説明・番号・記号は付けず、行だけを返して。\n\n文：\n${inp.value}`;
    $('#qaAi').disabled = true;
    st.textContent = '読み直し中…';
    try {
      const txt = await callVision(null, prompt, st);
      const out = txt.replace(/```\w*/g, '').split('\n').map(l => l.replace(/^[-・*\d.)\s]+(?=\d{4}-)/, '').trim()).filter(Boolean).join('\n');
      if (out) { inp.value = out; ovr = {}; grow(); draw(); }
      st.textContent = out ? '読み直したよ。合ってるか見てから追加してね' : '読み取れなかった';
    } catch (err) {
      st.textContent = friendlyError(err);
    }
    $('#qaAi').disabled = false;
  };

  // ＋ボタン：押すと「ひとことで追加」（前のメニューは「ほかの入れ方」として下に並べる）。その他タブ以外で出す
  window.openQa = () => {
    if (!dlg.open) { $('#qaSlot').append(box); dlg.showModal(); }
    inp.focus();
    draw();
  };
  const menu = $('#fabMenu');
  $('#qaMore').append(menu);
  menu.hidden = false;
  closeFab = () => { $('#fabBtn').classList.remove('open'); };
  $('#fabBtn').onclick = () => openQa();
  menu.addEventListener('click', e => { if (e.target.closest('[data-fab]')) dlg.close(); }, true);
  const st0 = showTab;
  const fabSync = () => { $('#fab').hidden = curTab === 'more'; };
  showTab = function () { const r = st0.apply(this, arguments); fabSync(); return r; };
  fabSync();

  if (typeof FEATURES !== 'undefined') FEATURES.push({
    id: 'quickAdd', name: 'ひとことで追加', where: '今日 → いちばん上（＋ボタンからも）',
    desc: '「明日19時 飲み会」「11/10 統計 レポート提出」「木3 レポート 次回」「次の英語 辞書」「ランチ 800円」みたいに書くと、予定・課題・持ち物・休講・支出に入れる',
    kw: '追加 予定 入力 かんたん 一言 ひとこと 自然 文章 クイック 木3 曜日 時限 次回 支出 金額 円', go: () => openQa()
  });
}

/* ===== アプリの外から開く（ウィジェットのボタン・アイコンの長押し：gakulog://add など） ===== */
{
  const dlg = document.createElement('dialog');
  dlg.id = 'clsDlg';
  document.body.append(dlg);
  // 今日の授業：欠席・板書・ノートをここから
  const openClasses = focus => {
    const d = parseYmd(todayStr()), cs = coursesOn(d).filter(c => c.day >= 0);
    const k = todayStr();
    dlg.innerHTML = '<div class="dlgHead"><h2>今日の授業</h2><button type="button" class="x big" data-clsx aria-label="閉じる">×</button></div>' +
      (cs.length ? '<ul class="clsList">' + cs.map(c => {
        const on = c.absences.includes(k);
        return `<li><b>${periodLabel(c)}限 ${esc(nm(c))}</b><span>` +
          `<button type="button" class="flowAbs${on ? ' on' : ''}${focus === 'absent' ? ' qaFocus' : ''}" data-clsabs="${c.id}">${on ? '欠席済' : '欠席'}</button>` +
          `<button type="button" data-ico="camera" data-cam="${c.id}"${focus === 'photo' ? ' class="qaFocus"' : ''}>板書</button>` +
          `<button type="button" data-ico="note" data-clsnote="${c.id}"${focus === 'note' ? ' class="qaFocus"' : ''}>ノート</button>` +
          `<button type="button" class="clsNextBtn" data-clsnext="${c.id}">次回</button></span></li>`;
      }).join('') + '</ul>' : '<p class="muted">今日は授業がないよ</p>');
    if (!dlg.open) dlg.showModal();
  };
  dlg.addEventListener('click', e => {
    if (e.target.closest('[data-clsx]')) return dlg.close();
    if (e.target.closest('[data-cam]')) return dlg.close(); // カメラは document の方で開く
    const n = e.target.closest('[data-clsnote]');
    if (n) { dlg.close(); return window.mnOpen?.(null, findCourse(n.dataset.clsnote)); }
    const a = e.target.closest('[data-clsabs]');
    if (a) {
      const c = findCourse(a.dataset.clsabs), d = todayStr();
      if (!c) return;
      const on = c.absences.includes(d);
      withUndo(on ? `「${nm(c)}」の欠席を取り消したよ` : `「${nm(c)}」を欠席にしたよ`, () => {
        c.absences = on ? c.absences.filter(x => x !== d) : c.absences.concat(d);
      });
      openClasses('absent');
    }
  });
  // 今の授業（なければ今日の次の授業）
  const nowClass = () => {
    const now = new Date(), d = parseYmd(todayStr());
    const cs = coursesOn(d).filter(c => c.day >= 0).map(c => ({ c, o: occurrence(c, d) })).filter(x => x.o);
    return (cs.find(x => x.o.start - 10 * 60000 <= now && now <= x.o.end) || cs.find(x => x.o.start > now))?.c || null;
  };
  const go = (route, url = '') => {
    document.querySelectorAll('dialog[open]').forEach(x => { if (x.id !== 'qaDlg') x.close(); });
    if (route === 'add') return openQa();
    if (route === 'grid') return showTab(state.useGrid ? 'grid' : 'today');
    if (route === 'cal') return showTab('cal');
    if (route === 'today') return showTab('today');
    if (route === 'todo') { showTab('today'); return setTimeout(() => { $('#todoCard')?.scrollIntoView({ block: 'center' }); $('#todoIn')?.focus(); }, 60); }
    if (route === 'pack') { showTab('today'); return setTimeout(() => $('#packCard')?.scrollIntoView({ block: 'center' }), 60); }
    if (route === 'task') return $('#fabMenu [data-fab="task"]')?.click();
    if (route === 'absent' || route === 'photo') return openClasses(route);
    if (route === 'note') { const c = nowClass(); return c ? window.mnOpen?.(null, c) : openClasses('note'); }
    if (route === 'share') return window.openShareCode?.(url);
  };
  window.openRoute = go;
  const fromUrl = u => {
    const m = /^gakulog:\/\/(\w+)/.exec(u || '');
    if (m && m[1] !== 'alarm') setTimeout(() => go(m[1], u), 300); // 目覚ましは目覚ましの section で開く
    // 共有リンクをタップしてアプリが開いた（iOS のユニバーサルリンク・Android の App Links）
    else if (/^https:\/\/akkeymorimori-sketch\.github\.io\/jikanwari\/s\.html\?/.test(u || '')) setTimeout(() => go('share', u), 300);
  };
  window.openFromUrl = fromUrl;
  const APP = window.Capacitor?.Plugins?.App;
  APP?.addListener?.('appUrlOpen', e => fromUrl(e?.url));
  APP?.getLaunchUrl?.().then(r => fromUrl(r?.url)).catch(() => {});
}

/* ===== 機能をさがす：あとから入れた機能も探せるように ===== */
{
  const scrollTo = sel => () => { showTab('today'); setTimeout(() => $(sel)?.scrollIntoView({ block: 'center' }), 80); };
  FEATURES.push(
    { id: 'help', name: '機能をさがす', where: 'その他 → 困ったとき →「機能をさがす」', desc: 'やりたいことを書くと、どの機能でどこにあるかを探す', kw: '探す さがす 検索 どこ 使い方 わからない', go: () => { showTab('more'); $('#helpBtn')?.click(); } },
    { id: 'todoAlarm', app: true, name: 'ToDoのアラーム', where: '今日の画面の ToDo の右の「5分」（アプリ版）', desc: '「あとでやろう」を忘れないように、押すと5分後に鳴る。長押しか、もう一度押すと10分後・1時間後・時刻を選べる。マナーモードでも鳴る（iOS 26以降・Android）', kw: 'アラーム リマインダー 通知 5分後 あとで 忘れない ToDo', go: scrollTo('#todoCard') },
    { id: 'todo', name: 'ToDo', where: '今日の画面の「ToDo」', desc: '今日やることを書いて、終わったらチェック。ひとことで「帰りに牛乳買う」みたいに入れてもいい', kw: 'ToDo やること タスク リスト 買い物 やり忘れ', go: scrollTo('#todoCard') },
    { id: 'habit', name: '日課', where: '今日の画面の「日課」→「編集」', desc: '毎日やりたいこと（英単語10個、筋トレ…）を決めて、やった日にチェック', kw: '日課 習慣 毎日 継続 ルーティン 筋トレ 勉強', go: scrollTo('#habitCard') },
    { id: 'mood', name: '今日の気分', where: '今日の画面の一言日記の上', desc: '9種類の顔から今日の気分を選んで残す。カレンダーや「月ごとに見る」にも顔が出る', kw: '気分 きもち 機嫌 顔 体調 日記 記録', go: scrollTo('#moodRow') },
    { id: 'alarm', name: '目覚ましアラーム', where: '今日の画面のいちばん上の目覚ましのボタン', desc: 'ふつうのアラームのほかに、「1限の日は7時」「朝からバイトの日は6時半」みたいに予定に合わせて自動で鳴らせる。音・音量・スヌーズも選べる', kw: 'アラーム 目覚まし 起きる 朝 寝坊 スヌーズ 音 音量 1限', app: 1, go: () => $('#alHead')?.click() },
    { id: 'alarmEar', name: 'イヤホンで鳴らす', where: 'アラームの画面のいちばん下の「イヤホンで鳴らす」', desc: '同じ部屋の人を起こさないように、つないだイヤホンでアラームを鳴らす', kw: 'イヤホン ヘッドホン AirPods 同室 寮 静か アラーム', app: 1,
      when: () => window.Capacitor?.getPlatform?.() === 'ios', go: () => { $('#alHead')?.click(); setTimeout(() => $('#alEarLink')?.scrollIntoView({ block: 'center' }), 120); } },
    { id: 'exam', name: '試験前モード', where: 'カレンダーで予定を追加 → 種類を「試験」', desc: '試験の7日前から今日の画面に出て、その授業のミニノートや写真をすぐ見返せる', kw: '試験 テスト 期末 中間 復習 見返す 勉強', go: () => showTab('cal') },
    { id: 'scan', name: '紙をスキャン', where: '授業の詳細 → ミニノート →「紙をスキャン」', desc: 'プリントや板書を撮ると、紙のふちを自動で囲んで、まっすぐ白くして残す', kw: 'スキャン スキャナー プリント 紙 板書 資料 まっすぐ 白く PDF', grid: 1, go: () => showTab('grid') },
    { id: 'photoEdit', name: '写真の切り取り・回転', where: 'ミニノートで写真を撮ったあと／板書を撮ったあと', desc: '撮った写真を切り取り・回転・くっきり・白黒にできる。毎回開かないようにもできる', kw: '切り取り トリミング 回転 編集 くっきり 白黒 写真', grid: 1, go: () => showTab('grid') },
    { id: 'sync', name: 'Googleで同期', where: '設定 → Googleで同期', desc: 'Googleでログインすると、スマホとPC（ブラウザ版）で同じデータを使える。機種変更もログインするだけ。データは自分のGoogleドライブにだけ置かれる', kw: '同期 Google グーグル ログイン PC パソコン 機種変 引き継ぎ ドライブ', when: () => !$('#setSync')?.hidden, go: () => goSet('#syncBody') },
    { id: 'undo', name: '操作を取り消す', where: '消した・変えたすぐあとの「元に戻す」／時間割タブの「学期・休み」のいちばん下', desc: 'まちがえて消したり、まとめて変えたりしたのを元に戻す', kw: '取り消し 元に戻す 戻す まちがえ 間違え 消しちゃった 復活 アンドゥ', go: () => { openTermDlg(); setTimeout(() => $('#undoLast')?.scrollIntoView({ block: 'center' }), 80); } },
    { id: 'place', name: '予定のいつもの場所', where: '予定を追加するとき、名前の下の「いつもの場所を決める」', desc: '同じ名前の予定（バイト先、サークル…）に、決めた場所を自動で入れる', kw: '場所 住所 いつもの 自動 バイト先', go: () => showTab('cal') },
    { id: 'dayStart', name: '日付が変わる時刻', where: '設定 → 課題とカレンダー', desc: '夜ふかしする人向け。深夜0〜5時までは前の日として今日の画面を出す', kw: '日付 変わる 深夜 夜ふかし 0時 日をまたぐ 朝', go: () => goSet('#sDayStart') },
    { id: 'fun', name: 'おせっかい機能', where: '設定 → おせっかい機能', desc: '締切が話しかけてくる「締切トーク」、締切を少し早めに見せる「サバ読み」、やる気天気予報など。最初は全部オフ', kw: 'おせっかい 締切トーク サバ読み やる気 天気予報 睡眠 生存率 遊び', go: () => goSet('#setFun') },
    { id: 'grNews', name: '共有グループの新着・通知', where: '共有グループの画面', desc: 'ほかの人が予定を足したり変えたりすると、新着の数と「最近の変更」が出る。アプリ版はグループごとに通知も選べる', kw: '新着 通知 プッシュ 変更 お知らせ グループ', go: () => $('#groupBtn')?.click() },
    { id: 'calShow', name: 'カレンダーに出す予定を選ぶ', where: 'カレンダーの上の「共有」', desc: '自分の予定と、共有グループの予定をグループごとに出す・隠す', kw: '表示 隠す 非表示 グループ カレンダー 絞り込み', go: () => $('#calShow')?.click() },
    { id: 'aiMore', name: 'がくログのAIの回数をふやす', where: '設定 → AI →「動画を見て、今日あと5回ふやす」', desc: '1日5回を使い切ったら、動画の広告を最後まで見るとその日はあと5回使える（1日1回）', kw: '回数 ふやす 増やす 使い切った 足りない 動画 AI', app: 1, when: () => !!PROVIDERS.gaku && !!window.ads?.video, go: () => goSet('#sGakuLeft') },
    { id: 'adOff', name: '広告を消す', where: '広告の横の「広告を消す」／設定 → 広告', desc: '動画の広告を最後まで見ると、その日はもう広告が出ない', kw: '広告 消す 非表示 じゃま バナー 動画', app: 1, when: () => !!$('#setAd'), go: () => goSet('#adBody') }
  );
}

/* ===== お知らせ（運営からのお知らせ＋アップデートの新機能。アプリの中だけ） ===== */
// 運営からのお知らせは www/news.json（Web版と一緒に公開。アプリ版はネットの最新を読む）。読めなくても何も出さないだけ
// 新機能は WHATS_NEW に書く（新機能がないバージョンは書かない）。APP_VER は package.json の version と同じにする（テストで確かめる）
const APP_VER = '1.1.4';
const WHATS_NEW = [
  { ver: '1.1.4', items: [
    { feat: 'share', title: '時間割をリンクで送れる', desc: '「時間割を共有」の「リンクを送る」で送ると、相手はアプリがなくてもリンクを開くだけで時間割を見られて、自分との空きコマも比べられるよ。QRコードもスマホのカメラで読めるようになった。先生・教室・シラバスは「入れる」を選んだときだけ送るよ' },
    { feat: 'courseOverview', title: '授業一覧を曜日でしぼりこむ', desc: '「時間割 → 上の「一覧」」の「しぼりこみ」で、月曜だけ・集中講義だけのように曜日ごとに見られるよ。「要注意」と一緒にも使える' },
    { feat: 'tasks', title: '今日の画面から課題を追加', desc: '今日の画面の「課題」の右上の「追加」を押すと、その場に入れる欄が出るよ。締切も選べる' },
    { feat: 'grid', title: '休講・オンデマンドをすぐ入れる', desc: '今の授業の［次回］で、次の回を休講・オンデマンドにできるよ。カレンダーの日の授業を押す・時間割のマスを長押し・授業の詳細の「この先の回」からも入れられる' },
    { feat: 'cal', title: '何日も続く予定（旅行・合宿など）', desc: '予定を入れるときに「終了」の日付を後ろにすると、何日も続く予定になるよ。カレンダーではつながった帯で出る' },
    { feat: 'alarm', title: '目覚ましが夜中に鳴ることがあったのを直した', desc: 'iPhone で、目覚ましがたまに夜中の0時ごろに鳴ることがあったのを直したよ（入れ直しのしかたを変えた）' },
    { feat: 'cal', title: '年月は横にスワイプで切りかえ', desc: 'カレンダー・収入・支出の年や月は、左右にスワイプしても変えられるよ。入力の画面も、iPhone の設定のような見やすい形にそろえた' },
    { feat: 'job', title: '収入と支出の画面をそろえた', desc: 'どちらも上で年月を選んで、「月の合計」「年の合計」「記録」を押すと開く形に。記録はその月の分で、「月ごとに見る」で1年の表も見られる。収入の上限・目標額は「詳細設定」へ' },
    { feat: 'spend', title: '支出の画面がすっきり', desc: '項目はプルダウンで選んで、自分で項目を足せるようになった。「支出を追加」の右の「詳細設定」で、日付や項目を入れない設定・予算・レシートの写真を決められるよ。収支の「？」で収入−支出と予算の残りが見られる' },
  ] },
  { ver: '1.1.3', items: [
    { feat: 'todoAlarm', title: 'ToDoを5分後にアラームで知らせる', desc: '今日の画面の ToDo の右の「5分」を押すと、5分後にアラームが鳴るよ（マナーモードでも。iOS 26以降・Android）。長押しか、もう一度押すと時間を変えられる。完了・削除したら鳴らない。アラームを使えない端末は通知で知らせるよ' },
    { feat: 'quickAdd', title: 'ひとことで追加：日ごとにまとめて入れる', desc: '「11/19 大学 11/20 カフェ」のように1行に書くと、11/19に大学、11/20にカフェと日ごとに分けて追加するよ。「11/19-21 旅行」の「ほか2日」を押すと、全部の日付が見られる' },
    { feat: 'timeline', title: 'カレンダーを時間の流れで見る', desc: 'カレンダーの上の「時間」（時間軸）で、3・5・7日ずつ（選べる）予定と授業を時間の位置に並べて見られるよ。上下で時間が動き、左右に払うと次の日へめくれる（7日なら1週間ずつ）。右上のボタンか、スマホを横向きにすると全画面で見られる。日付と時刻はいつも見えたまま。時刻のない予定や締切は上の帯に出る。授業は薄く出て、隠すこともできる。アラームも鳴る時刻に線で出るよ' },
    { feat: 'agenda', title: '今日から先の予定を一覧で確認', desc: 'カレンダーの上の「一覧」（予定一覧）で、予定・バイト・課題・試験を日付順にまとめて見られるよ。期限切れの課題は上にまとめ、一覧から完了にもできる。授業の表示や種類の絞り込み、30日ごとの続き表示にも対応。今日の画面からも開けるよ' },
    { feat: 'grades', title: '成績・単位を入れてGPAを確認', desc: '「時間割 → 上の「一覧」 → 成績・単位」で、学期・通算GPAと修得単位を確認できるよ。愛教大の評価方式にも対応。複数コマを1科目にまとめたり、過去の成績だけ追加することもできる。不明な単位数は入力してね' },
    { feat: 'courseOverview', title: '授業一覧で欠席・遅刻をまとめて確認', desc: '「時間割 → 上の「一覧」」で今の学期の欠席・遅刻がひと目でわかるよ。既存の欠席上限と遅刻の換算設定で要注意を表示し、絞り込みや欠席が多い順の並べ替えもできる。授業をタップすると記録を開けるよ' },
    { feat: 'grid', title: '何コマか続く授業をひとつに', desc: '授業の「開始の時限」「終了の時限」を選ぶと、1〜2限や5〜9限のように時間割の枠がつながるよ。登録済みの授業も変えられる。前に1コマずつ登録した同じ授業は、聞いてから1つにまとめるよ。時間割の画像から読み取るときも、つながった授業は1つになる' },
    { title: '課題にもメモ', desc: 'カレンダーで課題を追加・変更するときに、範囲や提出のしかたなどのメモを残せるよ。メモのある課題には📝が付く' },
    { feat: 'grid', title: '時間割のコマの大きさをそろえた', desc: '中身の多い少ないや、授業がない時限でも、コマが同じ大きさで並ぶよ。授業が2つ入るコマだけ、入りきるように高くなる' },
    { feat: 'ai', title: '画像の読み取りで、確認したいところがわかる', desc: '読みにくい項目や不自然な値に「要確認」の印がつくよ。元画像と見比べられて、「理由を表示」はオフにもできる。未確認のまま登録してもOK' },
    { feat: 'alarm', title: 'オンデマンド・休講の日のアラーム設定', desc: '目覚ましアラームの「授業がある日」で、オンデマンドと休講それぞれを鳴らす対象にするか選べるよ。どちらも最初はオフだよ' },
    { feat: 'news', title: 'お知らせを見出しだけで見やすく', desc: '新機能の紹介を見出しだけの一覧に整理したよ。気になる見出しをタップすると説明が開いて、もう一度タップすると閉じられる。「この機能を開く」から使う画面にも移れるよ' },
    { feat: 'spend', title: '収入・支出の切り替え位置を修正', desc: '上の「収入」「支出」で切り替えたとき、画面の途中に飛ばず先頭から表示するようにしたよ。見ている月も引き継ぐよ' },
    { feat: 'share', title: '空きコママッチが見やすく・グループも', desc: '「空き」「授業」で切り替えて、比べる人も選べるよ。右上のボタンから、友達をまとめた自分だけのグループや、共有グループのみんな（時間割を出した人）で比べられる。QRを読んだ人が「相手にも送る」を押すと、QRを見せた人にも時間割が届くよ' },
    { feat: 'calDrag', title: '予定を長押しで変更・移動・複製', desc: 'カレンダーや時間軸で予定を長押しして離すと、「変更」「移動」「複製」を選べるよ。移動・複製は行き先の日（時間軸なら時刻も）をタップ。長押ししたまま動かすと、そのまま移動できる' },
    { feat: 'cal', title: '予定・課題の変更はその場で', desc: '下の一覧や時間軸、予定一覧で予定や締切を押すと、今の画面の上に変更の画面が開くよ。下までスクロールしなくていい' },
    { title: '細かい説明は「？」から', desc: '画面の細かい説明書きを、見出しや項目の横の小さい「？」にまとめたよ。押すと説明が出る。授業一覧の「出欠／成績」「すべて／要注意」は、上の段の右に移したよ' },
    { title: '初心者ミッションの達成判定を修正', desc: '「見た目を変える」は無料のテーマ色・フォント・アイコン変更でもクリアできるようにしたよ。「AIの準備」では、がくログのAIも使えることを案内するよ' }
  ] },
  { ver: '1.1.2', items: [
    { feat: 'spend', title: '収入・支出がすぐ入れられる', desc: '＋ボタンに「収入」「支出」、写真から追加に「レシート」が増えたよ。収入と支出の画面は、上の見出しで切りかえ' }
  ] },
  { ver: '1.1.1', items: [
    { feat: 'spend', title: '支出の記録', desc: '使ったお金をカテゴリごとに記録して、月の予算と円グラフ、収入−支出で残りがわかるよ。レシートを撮るとAIが金額を読む。ひとことで追加の「ランチ 800円」でも入る' },
    { feat: 'quickAdd', title: 'ひとことで追加が賢くなった', desc: '「木3 レポート 次回」で次の木曜3限の課題、「昨日ランチ 800円」で昨日の支出が入るよ' },
    { feat: 'calDrag', title: '予定をゴミ箱に落として消す', desc: 'カレンダーで予定を長押ししてつかむと、下にゴミ箱が出るよ。落とすと消える（元に戻せる）' },
    { feat: 'news', title: 'お知らせ', desc: 'その他のいちばん上に、運営からのお知らせとアップデートで増えた機能が並ぶよ。読んだものもあとから見返せる' },
    { feat: 'income', title: '収入に、月ごとの目標と円グラフ', desc: '1か月の目標額を入れると、その月の収入がバイト先ごとの円グラフで何%かわかるよ。カレンダーのバイトの日からも開ける' },
    { feat: 'notify', title: '朝の通知をアラームに合わせる', desc: '設定 → 通知で選ぶと、アラームが鳴る日は、止めたころ（1分後）に今日の運勢や日課が届くよ' },
    { feat: 'help', title: '機能をさがすが広くなった', desc: 'ToDo・日課・アラーム・試験前モード・紙をスキャン・取り消しなども、やりたいことから探せるように' }
  ] },
  { ver: '1.1', items: [
    { feat: 'ai', title: 'キーなしで使える「がくログのAI」', desc: '時間割・シフト表・給与明細・手帳やスクショの予定を、準備なしで写真から読み取れるよ（1日5回）' },
    { feat: 'scan', title: 'ミニノートに「紙をスキャン」', desc: 'プリントや板書を撮ると、紙を自動で囲んで、まっすぐ白くして残せる' },
    { feat: 'mood', title: '今日の気分', desc: '一言日記と一緒に、9種類の顔で今日の気分を残せる。カレンダーにも顔が出るよ' },
    { feat: 'photoEdit', title: '写真の切り取り・回転', desc: '写真を撮ったら、その場で切り取り・回転・くっきりにできる' }
  ] }
];
{
  const NEWS_CACHE = 'gakulog-news-v1', INIT = 'gakulog-news-init';
  const native = !!window.Capacitor?.isNativePlatform?.();
  const plat = native ? window.Capacitor.getPlatform() : 'web';
  const NEWS_URL = native ? APP_URL + 'news.json' : 'news.json';
  const vnum = v => String(v || '').split('.').map(n => +n || 0).concat(0, 0, 0).slice(0, 3);
  const vcmp = (a, b) => { const x = vnum(a), y = vnum(b); for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] - y[i]; return 0; };
  const okId = v => typeof v === 'string' && /^[\w.-]{1,60}$/.test(v);
  const ymdOk = v => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v) ? v : '';
  let remote = (() => { try { return JSON.parse(localStorage.getItem(NEWS_CACHE) || 'null')?.news || []; } catch { return []; } })();

  // そのまま出していいお知らせだけ（形・OS・バージョン・期間）
  const clean = list => {
    const day = ymd(new Date());
    return (Array.isArray(list) ? list : []).filter(n => n && okId(n.id) && typeof n.title === 'string' && n.title.trim()).map(n => ({
      id: n.id, title: n.title.slice(0, 80), body: typeof n.body === 'string' ? n.body.slice(0, 2000) : '',
      date: ymdOk(n.date), until: ymdOk(n.until), important: n.important === true, os: Array.isArray(n.os) ? n.os : null,
      minVer: typeof n.minVer === 'string' ? n.minVer : '', maxVer: typeof n.maxVer === 'string' ? n.maxVer : '',
      feat: typeof n.feat === 'string' ? n.feat : '', url: typeof n.url === 'string' && /^https:\/\//.test(n.url) ? n.url : '',
      urlLabel: typeof n.urlLabel === 'string' ? n.urlLabel.slice(0, 30) : ''
    })).filter(n => (!n.os || n.os.includes(plat)) && (!n.minVer || vcmp(APP_VER, n.minVer) >= 0) && (!n.maxVer || vcmp(APP_VER, n.maxVer) <= 0) &&
      (!n.until || n.until >= day) && (!n.date || n.date <= day));
  };

  // 新機能の紹介も、お知らせの一覧に「v1.1 の新機能」として並べる（オフの機能・この端末で使えない機能は外す）
  const featOk = id => helpFeatures().find(f => f.id === id) || null;
  const whatsNew = () => WHATS_NEW.filter(w => vcmp(w.ver, APP_VER) <= 0).map(w => ({
    id: 'v' + w.ver, wn: true, title: `v${w.ver} の新機能`, date: '', items: w.items.filter(it => !it.feat || featOk(it.feat))
  })).filter(w => w.items.length);
  const all = () => [...clean(remote), ...whatsNew()];
  const seenList = () => Array.isArray(state.newsSeen) ? state.newsSeen : [];
  const seen = id => seenList().includes(id);
  const unread = () => all().filter(n => !seen(n.id));
  function markSeen(id) {
    if (seen(id)) return;
    state.newsSeen = [...seenList(), id].slice(-300);
    save();
    badge();
  }

  // この端末で初めて動いたとき：入れたばかりの人は今までの新機能を読んだことに、前から使ってる人は 1.0 より後のものを出す
  try {
    if (!localStorage.getItem(INIT)) {
      const base = state.onboarded === false ? APP_VER : '1.0';
      const old = WHATS_NEW.filter(w => vcmp(w.ver, base) <= 0).map(w => 'v' + w.ver).filter(id => !seen(id));
      if (old.length) { state.newsSeen = [...seenList(), ...old]; save(); }
      localStorage.setItem(INIT, '1');
    }
  } catch {}

  // 読み込み（4秒で打ち切り。失敗したら前に読めた分のまま）
  window.newsLoad = async () => {
    try {
      const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 4000);
      const r = await fetch(NEWS_URL, { cache: 'no-store', signal: ctl.signal });
      clearTimeout(t);
      if (!r.ok) return false;
      const d = await r.json();
      if (!Array.isArray(d?.news)) return false;
      remote = d.news;
      try { localStorage.setItem(NEWS_CACHE, JSON.stringify({ news: remote })); } catch {}
      badge();
      return true;
    } catch { return false; }
  };

  // 本文（文字はそのまま、改行だけ）と、下のボタン
  const bodyHtml = n => {
    if (n.wn) return n.items.map((it, i) => `<details class="newsItem" data-newsitem="${i}"><summary>${esc(it.title)}</summary><div class="newsDetail"><p>${esc(it.desc)}</p>` +
      (it.feat ? `<button type="button" data-newsgo="${esc(it.feat)}">この機能を開く</button>` : '') + '</div></details>').join('');
    const f = n.feat && featOk(n.feat);
    return `<p class="newsText">${esc(n.body).replace(/\n/g, '<br>')}</p>` + (f || n.url ? '<div class="newsBtns">' +
      (f ? `<button type="button" class="primary" data-newsgo="${esc(f.id)}">${esc(f.name)}を開く</button>` : '') +
      (n.url ? `<button type="button" data-newsurl="${esc(n.url)}">${esc(n.urlLabel || 'ページを開く')}</button>` : '') + '</div>' : '');
  };
  const go = b => {
    if (b.dataset.newsurl) return openUrl(b.dataset.newsurl);
    const f = featOk(b.dataset.newsgo);
    if (!f) return;
    document.querySelectorAll('dialog[open]').forEach(d => d.close());
    setTimeout(f.go, 60);
  };

  // その他タブのいちばん上：お知らせ（未読があれば件数）、下のバーの「その他」に点
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.id = 'newsBtn';
  btn.innerHTML = '<b>お知らせ</b><small id="newsSub"></small><span class="grNewN" id="newsN" hidden></span>';
  const box = document.createElement('div');
  box.className = 'card menu moreNews';
  box.append(btn);
  const dot = document.createElement('span');
  dot.className = 'newsDot';
  dot.hidden = true;
  dot.setAttribute('aria-hidden', 'true');
  function badge() {
    const u = unread().length, top = all()[0];
    $('#newsN').textContent = u > 99 ? '99+' : u;
    $('#newsN').hidden = !u;
    $('#newsSub').textContent = top ? top.title : 'まだお知らせはないよ';
    btn.setAttribute('aria-label', u ? `お知らせ（未読${u}件）` : 'お知らせ');
    dot.hidden = !u;
  }
  setTimeout(() => {
    $('#view-more').prepend(box);
    $('#tabbar [data-tab="more"]')?.append(dot);
    window.tileIco?.();
    badge();
  }, 0);

  // お知らせの一覧（開いたものは読んだことに。いつでも見返せる）
  const list = document.createElement('dialog');
  list.id = 'newsDlg';
  list.innerHTML = '<div class="dlg"><div class="dlgHead"><h2>お知らせ</h2>' +
    '<button type="button" class="x big" data-close aria-label="閉じる">×</button></div><div id="newsList"></div></div>';
  document.body.append(list);
  const drawList = () => {
    // 再取得が終わっても、読んでいる説明を勝手に閉じない。
    const opened = new Map([...list.querySelectorAll('[data-news]')].map(d => [d.dataset.news, { open: d.open,
      items: new Set([...d.querySelectorAll('.newsItem[open]')].map(it => it.dataset.newsitem)) }]));
    const a = all();
    $('#newsList').innerHTML = a.length ? a.map(n => `<details class="newsRow${seen(n.id) ? '' : ' unread'}" data-news="${esc(n.id)}">` +
      `<summary>${n.important ? '<span class="newsImp">重要</span>' : ''}<b>${esc(n.title)}</b>` +
      (n.date ? `<small>${+n.date.slice(5, 7)}/${+n.date.slice(8)}</small>` : '') + '</summary>' + bodyHtml(n) + '</details>').join('')
      : '<p class="hint" data-keep>まだお知らせはないよ</p>';
    for (const d of list.querySelectorAll('[data-news]')) {
      const prev = opened.get(d.dataset.news);
      if (!prev) continue;
      d.open = prev.open;
      for (const it of d.querySelectorAll('.newsItem')) it.open = prev.items.has(it.dataset.newsitem);
    }
  };
  btn.onclick = () => {
    drawList();
    list.showModal();
    window.newsLoad().then(ok => { if (ok && list.open) drawList(); });
  };
  list.addEventListener('toggle', e => {
    const d = e.target.matches?.('details[data-news]') ? e.target : null;
    if (d?.open) { markSeen(d.dataset.news); d.classList.remove('unread'); }
  }, true);
  list.addEventListener('click', e => {
    if (e.target.closest('[data-close]') || e.target === list) return list.close();
    const b = e.target.closest('[data-newsgo], [data-newsurl]');
    if (b) go(b);
  });

  // 起動したときのカード（1回の起動で1つだけ。重要なお知らせ → 新機能の順。閉じたら読んだことに）
  const card = document.createElement('dialog');
  card.id = 'newsCard';
  document.body.append(card);
  let shown = null;
  const showCard = n => {
    shown = n;
    card.innerHTML = `<div class="dlg"><p class="newsKind">${n.wn ? '新しくなったところ' : '重要なお知らせ'}</p><h2>${esc(n.title)}</h2>` +
      bodyHtml(n) + '<div class="row newsClose"><button type="button" data-close>閉じる</button></div></div>';
    card.showModal();
  };
  card.addEventListener('close', () => { if (shown) markSeen(shown.id); shown = null; });
  card.addEventListener('click', e => {
    if (e.target.closest('[data-close]')) return card.close();
    const b = e.target.closest('[data-newsgo], [data-newsurl]');
    if (b) { card.close(); go(b); }
  });

  window.newsStart = async () => {
    // 初めての質問・機能の紹介が終わって、ほかの画面が開いてないとき
    for (let i = 0; i < 40 && (state.onboarded === false || !state.tourDone || document.querySelector('dialog[open]')); i++)
      await new Promise(r => setTimeout(r, 1500));
    if (state.onboarded === false || !state.tourDone) return;
    if (window.gdFresh) await window.gdFresh(); // ほかの端末で読んだ分を先に取り込む
    await window.newsLoad();
    if (document.querySelector('dialog[open]')) return;
    const u = unread();
    const n = u.find(x => x.important) || u.find(x => x.wn);
    if (n) showCard(n);
  };
  setTimeout(() => window.newsStart(), 1500);

  FEATURES.push({ id: 'news', name: 'お知らせ', where: 'その他のいちばん上の「お知らせ」', desc: '運営からのお知らせと、アップデートで増えた機能。読んだものもあとから見返せる',
    kw: 'お知らせ ニュース 新機能 アップデート 更新 運営', go: () => { showTab('more'); btn.click(); } });
}

/* ===== 収入：月ごとの目標額と円グラフ ===== */
// 1年の円グラフの下に「◯月」の円グラフ（バイト先ごと・月の目標に対して何%）。月は ‹ › か、月ごとの表の行で選ぶ
{
  if (state.incomeGoalMonth == null) state.incomeGoalMonth = '';
  let mon = 0, monYear = 0;
  const box = document.createElement('div');
  box.id = 'inMonthCard';
  box.className = 'inMonthCard';
  box.innerHTML = '<div class="row calNav"><button type="button" id="inMPrev" aria-label="前の月">‹</button>' +
    '<b id="inMTitle"></b><button type="button" id="inMNext" aria-label="次の月">›</button></div>' +
    '<div id="inMSum"></div>' +
    '<label class="inGoalRow">目標額（1か月）<input id="inGoalM" inputmode="numeric" placeholder="例：50000"></label>';
  // 1年の上限・目標の欄のあと、「月ごと」の表の前
  if ($('#inMonthsBox')) $('#inMonthsBox').before(box); else $('#inMonths').before(box);

  // 年を変えたら：今年なら今月、ほかの年は記録がある最後の月（なければ12月）
  const pickMonth = () => {
    if (monYear === inYear && mon) return;
    monYear = inYear;
    const now = new Date();
    const last = incomesOf(inYear).at(-1);
    mon = inYear === now.getFullYear() ? now.getMonth() + 1 : last ? +last.date.slice(5, 7) : 12;
  };
  const draw = () => {
    pickMonth();
    const xs = incomesOf(inYear).filter(x => +x.date.slice(5, 7) === mon);
    const g = sumGross(xs), jobs = new Map();
    for (const x of xs) jobs.set(x.job || '未設定', (jobs.get(x.job || '未設定') || 0) + grossOf(x));
    $('#inMTitle').textContent = `${mon}月`;
    $('#inMPrev').disabled = mon <= 1;
    $('#inMNext').disabled = mon >= 12;
    const pie = jobPie(jobs, g, { goal: state.incomeGoalMonth, limit: 0 });
    $('#inMSum').innerHTML = `<p class="inTotal">総支給<b>${yen(g)}</b><small>手取り ${yen(sumOf(xs, 'net'))}</small></p>` +
      (netOnly(xs) ? '<p class="hint" data-keep>総支給がわからない分は手取りで数えてるよ</p>' : '') +
      (xs.length ? '' : '<p class="hint" data-keep>この月の記録はまだないよ</p>') + pie + (window.spBal?.(inYear, mon) || '');
    window.onIncomeMonth?.(inYear, mon); // 見込み・月を選ぶ欄を、この月に合わせる（収入：年・月をたたむ section）
  };
  const _ri = renderIncome;
  renderIncome = function () { _ri.apply(this, arguments); draw(); };

  $('#inMPrev').onclick = () => { if (mon > 1) { mon--; draw(); } };
  $('#inMNext').onclick = () => { if (mon < 12) { mon++; draw(); } };
  $('#inMonths').addEventListener('click', e => {
    const r = e.target.closest('[data-inmonth]');
    if (!r) return;
    mon = +r.dataset.inmonth;
    draw();
    box.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  });
  $('#inGoalM').addEventListener('input', e => {
    state.incomeGoalMonth = toYen(e.target.value) ?? '';
    save();
    draw();
  });
  let monthJumpToken = 0;
  $('#incomeBtn').addEventListener('click', () => { monthJumpToken++; $('#inGoalM').value = state.incomeGoalMonth; monYear = 0; draw(); });

  // ほかの画面から「その月の収入」を開く
  window.getIncomeMonth = () => ({ year: inYear, month: mon });
  // 上の年月の切りかえ・年月を選ぶ欄から（収入・支出：同じ作り）
  window.setIncomeMonth = (y, m) => { inYear = y; monYear = y; mon = m; renderIncome(); };
  window.openIncomeMonth = (y, m, scrollToMonth = true) => {
    $('#incomeBtn').click();
    inYear = y; monYear = y; mon = m;
    renderIncome();
    const token = monthJumpToken;
    if (scrollToMonth) setTimeout(() => {
      if ($('#incomeDlg').open && token === monthJumpToken) box.scrollIntoView({ block: 'center' });
    }, 60);
  };
  // カレンダーの「この日の予定」：バイトがある日は、その月の収入へ
  const _rd = renderDay;
  renderDay = function () {
    const r = _rd.apply(this, arguments);
    if (featOn('job') && calSel && calEvents(calSel).some(e => e.kind === 'job')) {
      const li = document.createElement('li');
      li.className = 'inGoRow';
      li.innerHTML = `<button type="button" class="linkBtn" data-ico="wallet" id="inGoCal">${+calSel.slice(5, 7)}月の収入を見る ›</button>`;
      $('#dayList').append(li);
    }
    return r;
  };
  $('#dayList').addEventListener('click', e => {
    if (e.target.closest('#inGoCal')) window.openIncomeMonth(+calSel.slice(0, 4), +calSel.slice(5, 7));
  });
}

/* ===== 支出（使ったお金：カテゴリ・月の予算と円グラフ・収入−支出・レシートの読み取り） ===== */
// 記録は state.spends = [{ id, date, amount, cat, memo, pic }]（pic はレシートの写真 rc-…、gakulog-img に白黒で小さくして置く）
// 入口：その他の「収入｜支出」の右半分、収入の画面の上の切りかえ、ひとことで追加の「ランチ 800円」、カレンダーの日の「支出」
{
  const now0 = new Date();
  let spY = now0.getFullYear(), spM = now0.getMonth() + 1;
  let spEdit = null, spPend = null, spPendUrl = '', spCatSel = 'food', spRunning = false;
  const ymKey = (y, m) => `${y}-${String(m).padStart(2, '0')}`;
  const spendsOf = (y, m) => state.spends.filter(x => x.date.startsWith(ymKey(y, m) + '-'))
    .sort((a, b) => b.date.localeCompare(a.date));
  const sumAmt = xs => xs.reduce((a, x) => a + (x.amount || 0), 0);
  // 収入（手取り。なければ総支給）は支給日の月で数える
  const incomeOfMonth = (y, m) => state.incomes.filter(x => x.date.startsWith(ymKey(y, m) + '-'))
    .reduce((a, x) => a + (x.net ?? x.gross ?? 0), 0);

  // 収入−支出の1行（収入の月の円グラフの下と、支出の画面で使う）
  window.spBal = (y, m) => {
    if (!featOn('spend') || !featOn('job')) return '';
    const out = sumAmt(spendsOf(y, m)), inc = incomeOfMonth(y, m);
    if (!out && !inc) return '';
    const left = inc - out;
    // 支出の画面と同じ「収支 ○円 ？」の形（？に収入−支出の中身）
    return `<p class="spBal" data-qhost><span>収支</span><b class="${left < 0 ? 'over' : ''}">${left < 0 ? '−' + yen(-left) : yen(left)}</b></p>` +
      `<p class="hint">収入 ${yen(inc)} − 支出 ${yen(out)}（収入は手取り、なければ総支給を、支給日の月で数えてるよ）</p>`;
  };

  // カテゴリの円グラフ（予算があれば予算を100%に）
  const spPie = (cats, total, budget) => {
    const base = budget ? Math.max(budget, total) : total;
    if (!base) return '';
    const rows = [...cats].sort((a, b) => b[1] - a[1]);
    let deg = 0;
    const seg = [];
    const leg = rows.map(([id, v]) => {
      const c = spCat(id), d = v / base * 360;
      seg.push(`${c.c} ${deg}deg ${deg + d}deg`);
      deg += d;
      return `<li><i style="background:${c.c}"></i>${c.label}<span>${yen(v)} <small>${Math.round(v / (total || 1) * 100)}%</small></span></li>`;
    });
    if (deg < 359.9) {
      seg.push(`var(--line, #d1d5db) ${deg}deg 360deg`);
      leg.push(`<li class="rest"><i></i>予算の残り<span>${yen(budget - total)}</span></li>`);
    }
    const center = budget ? `<small>予算の</small><b>${Math.floor(total / budget * 100)}%</b>` : `<small>合計</small><b>${yen(total)}</b>`;
    const msg = !budget ? '' : total <= budget
      ? `<p class="gpMsg">予算まであと <b>${yen(budget - total)}</b></p>`
      : `<p class="gpMsg over">予算を ${yen(total - budget)} こえてる</p>`;
    return `<div class="gPie"><div class="gpChart" style="background:conic-gradient(${seg.join(',')})">` +
      `<div class="gpIn">${center}</div></div><ul class="gpLeg">${leg.join('')}</ul></div>` + msg;
  };

  // ----- 画面 -----
  const dlg = document.createElement('dialog');
  dlg.id = 'spendDlg';
  dlg.innerHTML = '<div class="dlg">' +
    // 見出しが「収入　支出」のタブ（両方オンのとき。片方だけなら「支出」の見出し）
    '<div class="dlgHead">' + '<div class="moneyTabs" role="tablist"><button type="button" role="tab" data-money="in" aria-selected="false">収入</button><button type="button" role="tab" data-money="out" class="on" aria-selected="true">支出</button></div>' +
    '<h2 tabindex="-1" autofocus>支出</h2><button type="button" class="x big" id="spX" aria-label="閉じる">×</button></div>' +
    '<div class="row calNav"><button type="button" id="spPrev" aria-label="前の月">‹</button><b id="spTitle"></b><button type="button" id="spNext" aria-label="次の月">›</button></div>' +
    // 支出・収支（「？」で中身：収入−支出・予算）→ 円グラフ → 記録（押すと開く）
    '<div id="spSum"></div>' +
    '<details class="inRec" id="spRec"><summary>記録 <small id="spRecN"></small></summary><ul id="spList"></ul></details>' +
    '<div class="spAddHead"><h3 id="spHead">支出を追加</h3>' +
    '<button type="button" class="linkBtn" id="spOptBtn" aria-haspopup="dialog">詳細設定</button></div>' +
    '<input type="file" id="spFile" accept="image/*" hidden>' +
    '<p class="hint" id="spSt"></p>' +
    '<div id="spPic" hidden><img id="spPicImg" alt="レシート"><button type="button" class="linkBtn" id="spPicDel">写真を外す</button></div>' +
    // iPhone の設定のような、角の丸いまとまり（左に項目名、右に値）
    '<div class="formGrp">' +
    '<label class="formLine" id="spDateRow"><span>日付</span><input type="date" id="spDate"></label>' +
    '<label class="formLine"><span>金額</span><input type="number" id="spAmt" min="0" inputmode="numeric" placeholder="0"><i>円</i></label>' +
    '<label class="formLine" id="spCatRow"><span>項目</span><select id="spCats"></select></label>' +
    '<label class="formLine"><span>メモ</span><input id="spMemo" maxlength="60" autocomplete="off" placeholder="例：ランチ"></label>' +
    '<div class="formLine"><span>レシート</span><button type="button" id="spPhoto" data-ico="camera">撮る・選ぶ</button></div>' +
    '</div>' +
    '<div class="row end"><button type="button" id="spCancel" hidden>やめる</button><button type="button" id="spSave" class="primary">追加</button></div>' +
    '</div>';
  document.body.append(dlg);
  // 詳細設定：日付・項目を使うか、予算、レシートの写真。押したら支出の画面の上に小さい画面で出す
  const opt = document.createElement('dialog');
  opt.id = 'spOptDlg';
  opt.innerHTML = '<div class="dlg">' +
    '<div class="dlgHead"><h2 tabindex="-1" autofocus>詳細設定</h2><button type="button" class="x big" id="spOptX" aria-label="閉じる">×</button></div>' +
    '<div class="formGrp">' +
    '<label class="formLine">日付を入れる<input type="checkbox" id="spUseDate"></label>' +
    '<p class="hint">オフにすると今日の日付で入るよ（レシートを読んだときは、レシートの日付）</p>' +
    '<label class="formLine">項目を選ぶ<input type="checkbox" id="spUseCat"></label>' +
    '<p class="hint">オフにすると、メモから項目を当てるよ（「ランチ」なら食費、わからないものはその他）</p>' +
    '<label class="formLine"><span>予算（1か月）</span><input id="spGoal" inputmode="numeric" placeholder="なし"><i>円</i></label>' +
    '<label class="formLine">レシートの写真を残す<input type="checkbox" id="spKeep"></label>' +
    '<p class="hint">白黒で小さくして、この端末に保存するよ</p>' +
    '</div>' +
    '<div class="row end"><button type="button" class="primary" id="spOptOk">OK</button></div></div>';
  document.body.append(opt);

  // 項目のプルダウン（いちばん下で項目を足せる）
  const fillCats = () => {
    $('#spCats').innerHTML = spAllCats().map(c => `<option value="${esc(c.id)}">${esc(c.label)}</option>`).join('') +
      '<option value="+">＋ 項目を追加…</option>';
    $('#spCats').value = spCatSel;
  };
  const setCat = id => {
    spCatSel = spCat(id).id;
    $('#spCats').value = spCatSel;
  };
  const ADD_COLORS = ['#f97316', '#0ea5e9', '#a855f7', '#e11d48', '#65a30d', '#eab308', '#6366f1', '#0891b2', '#d946ef', '#78716c'];
  const addCat = () => {
    const name = (prompt('足す項目の名前（12文字まで）') || '').trim().slice(0, 12);
    if (!name) return setCat(spCatSel);
    const same = spAllCats().find(c => c.label === name);
    if (same) return setCat(same.id);
    if (state.spCatsAdd.length >= 30) { alert('項目は30個まで足せるよ'); return setCat(spCatSel); }
    const used = new Set(spAllCats().map(c => c.c));
    const c = ADD_COLORS.find(v => !used.has(v)) || ADD_COLORS[state.spCatsAdd.length % ADD_COLORS.length];
    const id = 'u' + uid();
    state.spCatsAdd.push({ id, label: name, c });
    save();
    fillCats();
    setCat(id);
    toast(`「${name}」を項目に足したよ`);
  };
  // 詳細設定の中身を画面に写す（日付・項目の欄を出すか）
  const drawOpt = () => {
    $('#spUseDate').checked = state.spendUseDate !== false;
    $('#spUseCat').checked = state.spendUseCat !== false;
    $('#spDateRow').hidden = state.spendUseDate === false;
    $('#spCatRow').hidden = state.spendUseCat === false;
  };
  const setPic = (blob, url) => {
    if (spPendUrl) URL.revokeObjectURL(spPendUrl);
    spPend = blob;
    spPendUrl = url || (blob ? URL.createObjectURL(blob) : '');
    $('#spPic').hidden = !spPendUrl;
    if (spPendUrl) $('#spPicImg').src = spPendUrl; else $('#spPicImg').removeAttribute('src');
  };
  const resetForm = () => {
    spEdit = null;
    $('#spDate').value = todayStr();
    $('#spAmt').value = '';
    $('#spMemo').value = '';
    $('#spSt').textContent = '';
    aiReviewReset($('#spSt'));
    $('#spHead').textContent = '支出を追加';
    $('#spSave').textContent = '追加';
    $('#spCancel').hidden = true;
    setCat(state.spendUseCat === false ? 'etc' : 'food');
    setPic(null);
    spOldPic = '';
    catTouched = false;
  };
  let spOldPic = ''; // 直してる記録の写真（外したら '' のまま保存）

  window.spRender = () => {
    if (!dlg.open) return;
    $('#spTitle').textContent = `${spY}年${spM}月`;
    const xs = spendsOf(spY, spM), total = sumAmt(xs);
    const cats = new Map();
    for (const x of xs) cats.set(x.cat, (cats.get(x.cat) || 0) + x.amount);
    const budget = toYen(state.spendGoalMonth) || 0;
    // 「？」を押すと中身が出る（説明を「？」にたたむ section が、data-qhost の行の右に付ける）
    const bud = budget ? (total <= budget ? `予算 ${yen(budget)}：あと ${yen(budget - total)}` : `予算 ${yen(budget)}：${yen(total - budget)} こえてる`)
      : '予算は「詳細設定」で決められるよ';
    let bal = '';
    if (featOn('job')) {
      const inc = incomeOfMonth(spY, spM), left = inc - total;
      bal = `<p class="spBal" data-qhost><span>収支</span><b class="${left < 0 ? 'over' : ''}">${left < 0 ? '−' + yen(-left) : yen(left)}</b></p>` +
        `<p class="hint">収入 ${yen(inc)} − 支出 ${yen(total)}（収入は手取り、なければ総支給を、支給日の月で数えてるよ）<br>${bud}</p>`;
    } else if (budget) {
      bal = `<p class="spBal" data-qhost><span>予算</span><b>${yen(budget)}</b></p><p class="hint">${bud}</p>`;
    }
    $('#spSum').innerHTML = `<p class="inTotal" data-qhost><span>支出</span><b>${yen(total)}</b><small>${xs.length}件</small></p>` +
      '<p class="hint">この月に入れた支出の合計と件数だよ。下の「支出を追加」・レシート・今日タブの「ひとことで追加」（「ランチ 800円」）で入れられるよ</p>' +
      bal + (xs.length ? '' : '<p class="hint" data-keep>この月の記録はまだないよ</p>') +
      spPie(cats, total, budget);
    $('#spRecN').textContent = xs.length ? `${xs.length}件` : '';
    $('#spList').innerHTML = xs.map(x => {
      const c = spCat(x.cat);
      return `<li class="${x.id === spEdit ? 'editing' : ''}"><button type="button" class="evText spRow" data-spedit="${x.id}">` +
        `<span class="tag">${md(parseYmd(x.date))}</span><i class="spDot" style="background:${c.c}"></i>${c.label}` +
        `${x.memo ? ` <span class="spMemo">${esc(x.memo)}</span>` : ''}${x.pic ? ' <span class="spHasPic" data-ico="image" aria-label="写真あり"></span>' : ''}` +
        `<b class="spAmt">${yen(x.amount)}</b></button>` +
        `<button type="button" class="x" data-spdel="${x.id}" aria-label="削除">×</button></li>`;
    }).join('') || '<li class="muted">なし</li>';
  };

  const open = (y, m) => {
    if (y) { spY = y; spM = m; }
    $('#spGoal').value = state.spendGoalMonth;
    $('#spKeep').checked = state.spendKeepPic !== false;
    $('#spPhoto').hidden = false;
    fillCats();
    drawOpt();
    resetForm();
    if (!dlg.open) dlg.showModal();
    window.spRender();
    resetMoneyScroll(dlg);
    cleanPics();
  };
  window.openSpend = open;
  // 上の年月を選ぶ欄・月ごとの表から（収入・支出：同じ作り）。年の合計の円グラフにも spPie を使う
  window.spSetMonth = (y, m) => { spY = y; spM = m; window.spRender(); };
  window.spMonth = () => ({ year: spY, month: spM });
  window.spPieOf = spPie;

  // 使われなくなったレシートの写真を片づける（消した記録は「元に戻す」があるので、開いたときにまとめて）
  const cleanPics = async () => {
    try {
      const used = new Set(state.spends.map(x => x.pic).filter(Boolean));
      for (const k of await imgKeys()) if (String(k).startsWith('rc-') && !used.has(k)) await imgDel(k);
    } catch {}
  };

  $('#spX').onclick = () => dlg.close();
  dlg.addEventListener('close', () => setPic(null));
  $('#spPrev').onclick = () => { if (--spM < 1) { spM = 12; spY--; } window.spRender(); };
  $('#spNext').onclick = () => { if (++spM > 12) { spM = 1; spY++; } window.spRender(); };
  $('#spGoal').addEventListener('input', e => { state.spendGoalMonth = toYen(e.target.value) ?? ''; save(); window.spRender(); });
  $('#spKeep').addEventListener('change', e => { state.spendKeepPic = e.target.checked; save(); });
  $('#spCats').addEventListener('change', e => {
    if (e.target.value === '+') return addCat();
    setCat(e.target.value);
    catTouched = true;
    aiReviewEdited($('#spCats'));
  });
  // 詳細設定
  $('#spOptBtn').onclick = () => { drawOpt(); opt.showModal(); };
  $('#spOptX').onclick = $('#spOptOk').onclick = () => opt.close();
  opt.addEventListener('click', e => { if (e.target === opt) opt.close(); }); // 外側（暗いところ）を押しても閉じる
  dlg.addEventListener('close', () => { if (opt.open) opt.close(); });
  $('#spUseDate').addEventListener('change', e => {
    state.spendUseDate = e.target.checked; save(); drawOpt();
    if (!e.target.checked && !spEdit) $('#spDate').value = todayStr();
  });
  $('#spUseCat').addEventListener('change', e => {
    state.spendUseCat = e.target.checked; save(); drawOpt();
    if (!spEdit && !catTouched) setCat(e.target.checked ? 'food' : spCatOf($('#spMemo').value));
  });
  // メモを書いたらカテゴリを当てる（自分で選んだあとは変えない。項目を選ばない設定なら、いつもメモから）
  let catTouched = false;
  $('#spMemo').addEventListener('input', e => {
    if (catTouched || spEdit) return;
    const id = spCatOf(e.target.value);
    if (id !== 'etc' || state.spendUseCat === false) setCat(id);
  });
  $('#spPicDel').onclick = () => { setPic(null); spOldPic = ''; };
  $('#spPicImg').onclick = () => {
    if (spPend) return;
    if (spOldPic) openShiftImg(spOldPic, 'レシート');
  };

  // 保存
  $('#spSave').onclick = async () => {
    const amount = toYen($('#spAmt').value);
    if (!(amount > 0)) { $('#spAmt').focus(); return alert('金額を入れてね'); }
    const date = isYmd($('#spDate').value) ? $('#spDate').value : todayStr();
    let pic = spOldPic;
    if (spPend && state.spendKeepPic !== false) {
      pic = 'rc-' + uid();
      try { await imgPut(pic, spPend); } catch { pic = spOldPic; toast('写真を保存できなかった（記録は入れたよ）'); }
    }
    const v = { date, amount, cat: spCatSel, memo: $('#spMemo').value.trim().slice(0, 60), ...(pic && { pic }) };
    const old = spEdit && state.spends.find(x => x.id === spEdit);
    if (old) {
      for (const k of Object.keys(old)) if (k !== 'id') delete old[k];
      Object.assign(old, v);
      toast('直したよ');
    } else {
      state.spends.push({ id: uid(), ...v });
      toast(`${spCat(v.cat).label} ${yen(amount)}を入れたよ`);
    }
    save();
    const [y, m] = date.split('-').map(Number);
    spY = y; spM = m;
    resetForm();
    window.spRender();
    try { renderDay(); } catch {}
  };
  $('#spCancel').onclick = () => { resetForm(); window.spRender(); };

  // 記録を押すと直す・×で消す（元に戻せる）
  $('#spList').addEventListener('click', e => {
    const d = e.target.closest('[data-spdel]');
    if (d) {
      const x = state.spends.find(v => v.id === d.dataset.spdel);
      if (!x) return;
      withUndo(`${spCat(x.cat).label} ${yen(x.amount)}を消したよ`, () => { state.spends = state.spends.filter(v => v !== x); });
      if (spEdit === x.id) resetForm();
      window.spRender();
      return;
    }
    const b = e.target.closest('[data-spedit]');
    const x = b && state.spends.find(v => v.id === b.dataset.spedit);
    if (!x) return;
    resetForm();
    spEdit = x.id;
    $('#spDate').value = x.date;
    $('#spAmt').value = x.amount;
    $('#spMemo').value = x.memo || '';
    setCat(x.cat);
    spOldPic = x.pic || '';
    if (x.pic) imgGet(x.pic).then(bl => { if (bl && spEdit === x.id && !spPend) setPic(null, URL.createObjectURL(bl)); }).catch(() => {});
    $('#spHead').textContent = '支出を直す';
    $('#spSave').textContent = '保存';
    $('#spCancel').hidden = false;
    window.spRender();
    $('#spHead').scrollIntoView({ block: 'start', behavior: 'smooth' });
  });

  // ----- レシートの写真：白黒で小さくして残す・AIで金額・日付・お店を読む -----
  const shrinkGray = async (file, max = 1200) => {
    const bmp = await createImageBitmap(file);
    const r = Math.min(1, max / Math.max(bmp.width, bmp.height));
    const cv = document.createElement('canvas');
    cv.width = Math.round(bmp.width * r);
    cv.height = Math.round(bmp.height * r);
    const ctx = cv.getContext('2d');
    ctx.drawImage(bmp, 0, 0, cv.width, cv.height);
    bmp.close?.();
    const im = ctx.getImageData(0, 0, cv.width, cv.height), p = im.data;
    for (let i = 0; i < p.length; i += 4) p[i] = p[i + 1] = p[i + 2] = 0.299 * p[i] + 0.587 * p[i + 1] + 0.114 * p[i + 2];
    ctx.putImageData(im, 0, 0);
    const b = await new Promise(ok => cv.toBlob(ok, 'image/jpeg', 0.7));
    cv.width = cv.height = 0;
    return b;
  };
  const RC_PROMPT = () => `これはお店のレシート（または領収書）の写真です。次のJSONだけを返してください（説明やコードブロックは不要）。
{"date":"YYYY-MM-DD","amount":合計金額の整数,"store":"お店の名前","cat":"カテゴリ"}
- amount は税込の合計（「合計」「お支払い」「領収金額」）。お預かり・お釣り・ポイントは入れない
- 年がわからないときは ${new Date().getFullYear()} 年として、わからない項目は "" にする
- cat は次から1つ：${spAllCats().map(c => `${c.id}=${c.label}`).join('、')}`;

  $('#spPhoto').onclick = () => $('#spFile').click();
  $('#spFile').addEventListener('change', async e => {
    const f = e.target.files?.[0];
    e.target.value = '';
    if (!f || spRunning) return;
    const st = $('#spSt');
    aiReviewReset(st);
    try { setPic(await shrinkGray(f)); }
    catch { st.textContent = '写真を開けなかった'; return; }
    if (!featOn('ai') || !aiOk()) {
      st.textContent = '金額を入れて「追加」を押してね（設定 → 機能で「写真から読み取り（AI）」をオンにすると、金額を自動で読むよ）';
      return;
    }
    spRunning = true;
    $('#spPhoto').disabled = true;
    aiBegin('#spPhoto');
    st.textContent = `読み取り中…（${PROVIDERS[state.provider].label}）`;
    try {
      const txt = await callVision(await fileToJpegBase64(f), RC_PROMPT(), st);
      const a = txt.indexOf('{'), b = txt.lastIndexOf('}');
      if (a < 0 || b < a) throw new Error('結果がうまく読めなかった。もう一回撮ってみて');
      const d = JSON.parse(txt.slice(a, b + 1));
      const got = [];
      if (isYmd(d.date) && d.date <= ymd(addDays(new Date(), 1))) { $('#spDate').value = d.date; got.push('日付'); }
      const amt = toYen(d.amount);
      if (amt > 0) { $('#spAmt').value = amt; got.push('金額'); }
      const store = typeof d.store === 'string' ? d.store.trim().slice(0, 60) : '';
      if (store && !$('#spMemo').value.trim()) { $('#spMemo').value = store; got.push('お店'); }
      if (spAllCats().some(c => c.id === d.cat) && !catTouched) setCat(d.cat);
      else if (store && !catTouched) setCat(spCatOf(store));
      st.textContent = got.length ? `${got.join('・')}を読み取ったよ。確かめて「${$('#spSave').textContent}」を押してね` : '金額が見つからなかった。手で入れてね';
      const extra = {};
      if (!(amt > 0)) extra.amount = '合計金額が読み取れなかったよ';
      if (!isYmd(d.date) || d.date > ymd(addDays(new Date(), 1))) extra.date = '日付が読めないか未来の日付なので、入力欄の日付をそのままにしたよ';
      aiReviewShow(st, [{ data: d, extra, fields: { date: $('#spDate'), amount: $('#spAmt'), store: $('#spMemo'), cat: $('#spCats') } }]);
    } catch (err) {
      st.textContent = isAbort(err) ? '中止したよ' : 'エラー: ' + friendlyError(err);
    } finally {
      aiEnd('#spPhoto');
      spRunning = false;
      $('#spPhoto').disabled = false;
    }
  });

  // ----- 入口：その他の「収入｜支出」のマス -----
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.id = 'spendBtn';
  btn.innerHTML = '<b>支出</b><small>使ったお金</small>';
  btn.onclick = () => open(new Date().getFullYear(), new Date().getMonth() + 1);
  const inBtn = $('#incomeBtn');
  const tile = document.createElement('div');
  tile.id = 'moneyTile';
  tile.className = 'moneyTile';
  inBtn.before(tile);
  tile.append(inBtn, btn);

  // 収入の画面の見出しも「収入　支出」のタブに（両方オンのときだけ。押すともう片方の画面へ）
  const inTabs = document.createElement('div');
  inTabs.className = 'moneyTabs';
  inTabs.setAttribute('role', 'tablist');
  inTabs.innerHTML = '<button type="button" role="tab" data-money="in" class="on" aria-selected="true">収入</button><button type="button" role="tab" data-money="out" aria-selected="false">支出</button>';
  $('#incomeDlg .dlgHead h2').before(inTabs);
  document.addEventListener('click', e => {
    const b = e.target.closest('.moneyTabs [data-money]');
    if (!b || b.classList.contains('on')) return;
    if (b.dataset.money === 'out') {
      const { year: y, month: m } = window.getIncomeMonth();
      $('#incomeDlg').close();
      open(y, m);
    } else {
      const y = spY, m = spM;
      dlg.close();
      window.openIncomeMonth(y, m, false);
    }
  });

  // カレンダーの「この日の予定」：支出があれば合計と、その月の支出へ
  const _rd = renderDay;
  renderDay = function () {
    const r = _rd.apply(this, arguments);
    const xs = featOn('spend') && calSel ? state.spends.filter(x => x.date === calSel) : [];
    if (xs.length) {
      const li = document.createElement('li');
      li.className = 'inGoRow';
      li.innerHTML = `<button type="button" class="linkBtn" data-ico="receipt" id="spGoCal">支出 ${yen(sumAmt(xs))}（${xs.length}件）を見る ›</button>`;
      $('#dayList').append(li);
    }
    return r;
  };
  $('#dayList').addEventListener('click', e => {
    if (e.target.closest('#spGoCal')) open(+calSel.slice(0, 4), +calSel.slice(5, 7));
  });

  // 写真から追加：レシート（AIがなくても写真を付けて手で入れられる）
  $('#phPick [data-ph="pay"]').insertAdjacentHTML('afterend',
    '<button type="button" class="phOpt" data-ph="receipt"><b data-ico="receipt">レシート</b><small>金額・日付・お店を読み取って支出に記録</small></button>');
  $('#photoDlg').addEventListener('click', e => {
    if (!e.target.closest('[data-ph="receipt"]')) return;
    e.stopImmediatePropagation();
    $('#photoDlg').close();
    open(new Date().getFullYear(), new Date().getMonth() + 1);
    $('#spFile').click(); // 押したその流れで開かないと、iPhone ではファイルの選択が出ない
  }, true);

  // ＋ボタンの「ほかの入れ方」：収入・支出
  $('#fabMenu [data-fab="course"]').insertAdjacentHTML('afterend',
    '<button type="button" data-fab="income" data-ico="wallet">収入</button><button type="button" data-fab="spend" data-ico="receipt">支出</button>');
  $('#fabMenu').addEventListener('click', e => {
    const k = e.target.closest('[data-fab]')?.dataset.fab;
    if (k === 'spend') open(new Date().getFullYear(), new Date().getMonth() + 1);
    else if (k === 'income') $('#incomeBtn').click();
  });

  FEATURES.push({ id: 'spend', name: '支出', where: 'その他の「支出」（収入の右）／＋ボタン／写真から追加 → レシート', desc: '使ったお金をカテゴリごとに記録。月の予算と円グラフ、収入−支出で残りがわかる。レシートを撮るとAIが金額を読む。ひとことで追加に「ランチ 800円」でも入る',
    kw: '支出 お金 出費 家計簿 レシート 予算 節約 使った 食費 円グラフ', go: () => btn.click() });
}

/* ===== 説明書きを「？」にたたむ ===== */
// 細かい説明が多くて、何がいる情報なのかわかりにくかったので、説明の .hint は小さい「？」にたたんで、押したらそばに吹き出しで出す。
// 「？」はすぐ上の項目名・チェックの文字の右上、なければ同じカードの見出しの文字の右上に付ける（同じ見出しの説明は1つの「？」でまとめて開く）。
// 開け閉めの行（summary）の「？」は開いてる時だけ出す（閉じたままだと押しても見えない）。見出しがなければ、その場所の右に小さく置く。
// たたまないもの：id 付き（中身を書きかえる状態の表示）・エラー・読み上げで知らせる所・ボタンやリンク入り・
// data-keep（件数・「まだ〜ないよ」・送る前の注意など、いる情報）・最初の質問の画面・短いラベル代わりの span。
// id 付きでも data-fold を付けた説明はたたむ（押した時の中身を吹き出しに写すので、あとで書きかわってもいい）
{
  const SKIP = '.err, .gakuTag, [role], [aria-live], [data-keep], .calLegend, .lbl, #obDlg *';
  const HEAD = 'h2, h3, h4, legend';
  const STOP = 'details, dialog, .card, section, body';
  let n = 0;
  const live = q => (q._hints = q._hints.filter(h => h.isConnected)).length;
  // 説明の見出しを探す：すぐ上の項目名 → 前にある見出し → 1つ外側… カード・ダイアログ・開け閉めの中まで
  const hostOf = h => {
    const prev = h.previousElementSibling;
    if (prev?.matches('label, summary, [data-qhost], .formLine, ' + HEAD) && !prev.hidden) return prev; // .formLine：まとまりの行（div の行も） // data-qhost：その文の右上に付ける // summary の「？」は開いてる時だけ出す（CSS）
    for (let el = h; el && el !== document.body; el = el.parentElement) {
      if (el !== h && el.matches(STOP)) break; // カード・ダイアログ・開け閉めの外の見出しには付けない
      for (let p = el.previousElementSibling; p; p = p.previousElementSibling) {
        if (p.hidden || p.tagName === 'SUMMARY') continue;
        const hd = p.matches(HEAD) ? p : [...p.querySelectorAll(HEAD)].pop();
        if (hd && !hd.closest('[hidden]')) return hd;
      }
    }
    return null;
  };
  const sync = q => {
    q.hidden = q._hints.every(h => h.hidden);
  };
  const fold = h => {
    if (h.dataset.hq || (h.id && !/^hq\d+$/.test(h.id) && !h.hasAttribute('data-fold')) || h.tagName === 'SPAN' || h.matches(SKIP) || h.querySelector('a, button, input, select, textarea')) return;
    if (h.textContent.trim().length < 6) return;
    h.dataset.hq = '1';
    if (!h.id) h.id = 'hq' + (++n);
    h.classList.add('hintFold');
    const h0 = hostOf(h);
    const host = h0?.matches('.formLine') ? h0.querySelector(':scope > span') || h0 : h0; // まとまりの行は項目名の文字の右上
    let q = host && [...host.querySelectorAll(':scope > .hintQ')].find(live);
    if (!q) {
      q = document.createElement('button');
      q.type = 'button'; q.className = 'hintQ'; q._hints = []; // 「？」は CSS で描く（見出しの文字に混ざらないように）
      q.setAttribute('aria-label', '説明を見る'); q.setAttribute('aria-expanded', 'false');
      if (host) {
        host.querySelectorAll(':scope > .hintQ').forEach(b => b.remove());
        // 見出し・項目名の文字のすぐ右上に（注釈の印みたいに）。後ろの「13/13 オン」などより前
        const t = [...host.childNodes].find(c => c.nodeType === 3 && c.textContent.trim());
        if (t) { const i = t.textContent.trimEnd().length; if (i < t.textContent.length) t.splitText(i); t.after(q); } else host.append(q);
      } else { q.classList.add('solo'); h.before(q); }
    }
    q._hints.push(h); h._q = q;
    sync(q);
  };
  const scan = root => {
    if (root.nodeType !== 1) return;
    if (root.matches('.hint')) fold(root);
    root.querySelectorAll('.hint').forEach(fold);
  };
  // 押したら「？」のそばに吹き出しで出す（元の場所は隠したまま。開け閉めの中や隠れた欄の中の説明でも見える）
  const pop = document.createElement('div');
  pop.className = 'hintPop'; pop.id = 'hintPop'; pop.setAttribute('role', 'note'); pop.hidden = true;
  let cur = null;
  const close = () => {
    if (!cur) return;
    cur.setAttribute('aria-expanded', 'false'); cur = null; pop.hidden = true;
  };
  const place = q => {
    // ダイアログの中ならそのダイアログに入れる（ダイアログより前に出すため）
    (q.closest('dialog[open]') || document.body).append(pop);
    pop.hidden = false;
    const r = q.getBoundingClientRect(), W = innerWidth, H = innerHeight, w = pop.offsetWidth, h = pop.offsetHeight;
    const left = Math.min(Math.max(16, r.left + r.width / 2 - w / 2), W - 16 - w);
    const below = r.bottom + 8 + h <= H - 8 || r.top - 8 - h < 8;
    pop.style.left = left + 'px';
    pop.style.top = (below ? r.bottom + 8 : r.top - 8 - h) + 'px';
    pop.style.setProperty('--arrow', (r.left + r.width / 2 - left) + 'px');
    pop.classList.toggle('up', !below);
  };
  document.addEventListener('click', e => {
    const q = e.target.closest('.hintQ');
    if (!q) { if (cur && !e.target.closest('.hintPop')) close(); return; }
    e.preventDefault(); e.stopPropagation(); // ラベルのチェックや開け閉めは切りかえない
    if (!live(q)) { q.remove(); return; }
    if (cur === q) { close(); return; }
    close();
    pop.replaceChildren(...q._hints.filter(h => !h.hidden).map(h => {
      const p = document.createElement('p'); p.append(...[...h.childNodes].map(c => c.cloneNode(true))); return p;
    }));
    cur = q; q.setAttribute('aria-expanded', 'true'); q.setAttribute('aria-controls', 'hintPop');
    place(q);
  }, true);
  // スクロール・画面の大きさが変わる・ダイアログを閉じたら吹き出しも閉じる
  addEventListener('scroll', e => { if (cur && !pop.contains(e.target)) close(); }, true);
  addEventListener('resize', close);
  document.addEventListener('close', close, true);
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && cur) close(); });
  scan(document.body);
  new MutationObserver(list => {
    for (const m of list) {
      // 説明ごと隠したら「？」も隠す
      if (m.type === 'attributes') { if (m.target._q) sync(m.target._q); continue; }
      m.addedNodes.forEach(scan);
      // 見出しの文字を書きかえて「？」ごと消えたら、残った説明に付け直す
      m.removedNodes.forEach(r => {
        if (r.nodeType !== 1) return;
        for (const q of r.matches('.hintQ') ? [r] : r.querySelectorAll('.hintQ')) {
          if (q.isConnected) continue;
          for (const h of q._hints) if (h.isConnected) { delete h.dataset.hq; fold(h); }
        }
      });
    }
  }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden'] });
}

/* ===== 予定・課題の変更はダイアログで ===== */
// 変更のフォームは月のカレンダーの下にあって、どこから開いても下までスクロールさせていた（時間軸からは月の表示に戻されていた）。
// 変更を始めたら、同じフォーム（#evBox / #taskBox）をダイアログに一時的に移して、今の画面の上に重ねて出す。
// 保存・削除・やめる・×で編集が終わったら元の場所に戻して閉じる。新しく追加するときは今までどおり下の「＋」の欄
{
  const dlg = document.createElement('dialog');
  dlg.id = 'evEditDlg';
  dlg.innerHTML = '<div class="dlg"><div class="dlgHead"><h2 tabindex="-1"></h2>' +
    '<button type="button" class="x big" id="evEditX" aria-label="閉じる">×</button></div><div id="evEditBody"></div></div>';
  document.body.append(dlg);
  let box = null, mark = null;
  const done = () => {
    if (!box) return;
    const b = box; box = null;
    mark.replaceWith(b); mark = null;
    if (dlg.open) dlg.close();
    document.dispatchEvent(new Event('evEditDone')); // 時間軸などが描き直す
  };
  const wrap = (name, kind) => {
    const f = window[name];
    window[name] = function () {
      // 先にダイアログへ移してから始める（中のスクロールがダイアログの中で済むように）
      const want = $(kind === 'ev' ? '#evBox' : '#taskBox');
      if (box && box !== want) { if (evEditId) endEvEdit(); if (ctEdit) endTaskEdit(); done(); } // 予定から課題へ等、別のフォームに変わる
      if (!box) {
        box = want;
        mark = document.createComment('evEdit');
        box.before(mark);
        $('#evEditBody').append(box);
      }
      const r = f.apply(this, arguments);
      if (!(kind === 'ev' ? evEditId : ctEdit)) { done(); return r; } // 見つからなかった（消された・変わった）
      dlg.querySelector('h2').textContent = kind === 'ev' ? '予定を変更' : '課題を変更';
      if (!dlg.open) dlg.showModal();
      return r;
    };
  };
  wrap('startEvEdit', 'ev');
  wrap('startTaskEdit', 'task');
  // 保存・削除・やめるのあとは renderDay が呼ばれるので、そこで編集が終わったかを見る
  const rd = window.renderDay;
  window.renderDay = function () { const r = rd.apply(this, arguments); if (box && !evEditId && !ctEdit) done(); return r; };
  // ×・Esc で閉じたら、編集をやめる
  $('#evEditX').addEventListener('click', () => dlg.close());
  dlg.addEventListener('close', () => {
    // close は少し遅れて届くので、閉じた直後に別の変更を開き直していたら何もしない
    if (!box || dlg.open) return;
    if (evEditId) endEvEdit();
    if (ctEdit) endTaskEdit();
    done();
  });
}

/* ===== 入力中は＋ボタンを消す（下の「追加」ボタンと重ならないように） ===== */
{
  const NO_TYPE = /^(checkbox|radio|button|submit|reset|range|color|file|image)$/;
  const typing = el => !!el && !el.closest?.('#fab') && (el.isContentEditable || el.tagName === 'TEXTAREA' || el.tagName === 'SELECT'
    || (el.tagName === 'INPUT' && !NO_TYPE.test(el.type)));
  const sync = () => document.documentElement.classList.toggle('typing', typing(document.activeElement));
  document.addEventListener('focusin', sync);
  // フォーカスが次の入力欄へ移る途中で一瞬消えたり出たりしないよう、少し待ってから見る
  document.addEventListener('focusout', () => setTimeout(sync, 0));
}

/* ===== 共有リンクから開いた（Web 版の ?c=GK-… ・アプリの gakulog://share?c=GK-…） ===== */
// s.html の「Web 版で使う」「アプリで開く」から来る。自分の授業があれば、空きコママッチでその友だちとすぐ比べる
// （「取り込む」ボタンもそこに出す）。まだ授業がなければ、共有の画面でコードを読み込む（取り込むかは本人が選ぶ）。
// はじめての質問やお知らせのダイアログが開いていれば、閉じるのを待つ
{
  const codeIn = u => String(u || '').replace(/\s+/g, '').match(/[?&]c=(?:GK-?)?([A-HJ-NP-Z2-9]{8})(?![A-Za-z0-9])/i)?.[1]?.toUpperCase();
  const openShareCode = u => {
    const code = codeIn(u);
    if (!code) return false;
    let n = 0;
    const tryOpen = async () => {
      if (document.querySelector('dialog[open]') && n++ < 240) return setTimeout(tryOpen, 500);
      if (courses().some(c => c.name.trim()) && window.fmAddFriend) {
        try { return window.fmAddFriend(await shareFrom('GK-' + code), code); }
        catch {} // 読めなければ共有の画面へ（そこでわけを出す）
      }
      openTermDlg('shareSec');
      $('#shareIn').value = 'GK-' + code;
      $('#shareRead').click();
    };
    setTimeout(tryOpen, 600);
    return true;
  };
  window.openShareCode = openShareCode;
  if (!window.Capacitor?.isNativePlatform?.() && openShareCode(location.search)) {
    // 読み込み直しでまた開かないように、URL からは消しておく
    try { history.replaceState(null, '', location.pathname + location.hash); } catch {}
  }
}

/* ===== 入力欄を丸いまとまりにする（iPhone の設定のような見た目） ===== */
// 予定・課題・収入の入力欄を、支出と同じ .formGrp（角の丸い面）と .formLine（左に項目名・右に値の行）にまとめる。
// 欄（id）はそのまま動かすだけなので、前の section の処理（値の読み書き・隠す・候補・ダイアログへの移動）はそのまま動く
{
  const grp = id => { const g = document.createElement('div'); g.className = 'formGrp'; g.id = id; return g; };
  // 行：項目名があれば左に。なければ欄が行いっぱい（タイトル・メモ）
  const line = (label, ...els) => {
    const l = document.createElement('label');
    l.className = 'formLine' + (label ? '' : ' full');
    if (label) { const s = document.createElement('span'); s.textContent = label; l.append(s); }
    l.append(...els);
    return l;
  };
  // 「日付 <input>」のような、文字が先頭にある入れ物を行にする（id・hidden の切りかえはそのまま）
  const asLine = (el, label) => {
    for (const n of [...el.childNodes]) if (n.nodeType === 3) n.remove();
    const s = document.createElement('span'); s.textContent = label;
    el.prepend(s);
    s.append(...el.querySelectorAll(':scope > .hintQ')); // もう付いてる説明の「？」は、項目名の文字のすぐ右上へ
    el.className = 'formLine';
    return el;
  };
  // 「円」などの単位
  const unit = el => el.querySelectorAll(':scope > span.hint').forEach(h => { const i = document.createElement('i'); i.textContent = h.textContent; h.replaceWith(i); });

  // ----- 予定（カレンダーの「この日に予定を追加」と、変更のダイアログ） -----
  {
    const kindRow = $('#evKind').closest('.row'), timeRow = $('#evStart').closest('.row');
    const g = grp('evGrp');
    kindRow.before(g);
    // 開始・終了は、日付と時刻の2つ（何日か続く予定は終了の日付を後ろに）。前の「日付」の行（変更のときだけ）は使わない
    const endDate = document.createElement('input');
    endDate.type = 'date'; endDate.id = 'evEndDate'; endDate.setAttribute('aria-label', '終わる日');
    $('#evDate').setAttribute('aria-label', '始まる日');
    g.append(line('', $('#evTitle')), line('種類', $('#evKind')), asLine($('#evCourseRow'), '授業'),
      line('開始', $('#evDate'), $('#evStart')), line('終了', endDate, $('#evEnd')), line('', $('#evMemo')));
    $('#evDateRow').classList.add('evDateGone');
    kindRow.remove();
    timeRow.remove();
  }

  // ----- 課題（「この日が締切の課題を追加」と、変更のダイアログ） -----
  {
    const g = grp('ctGrp');
    $('#ctCourse').before(g);
    // 締切の欄（変更のときだけ出る）は「締切」と「ホームに出す」の2行。まとめて隠せるように、見えない入れ物に入れる
    const old = $('#ctDueBox'), lead = old.querySelector('.leadRow');
    const due = document.createElement('div');
    due.className = 'formSub';
    due.hidden = old.hidden;
    old.removeAttribute('id');
    due.id = 'ctDueBox';
    due.append(line('締切', $('#ctDue')), asLine(lead, 'ホームに出す'));
    old.remove();
    g.append(line('授業', $('#ctCourse')), line('', $('#ctTitle')), due, line('', $('#ctMemo')));
  }

  // ----- 授業の詳細（上の、授業名〜期間まで。持ち物・課題などの一覧はそのまま） -----
  {
    const rows = ['#cName', '#cDay', '#cTeacher'].map(q => $(q).closest('.row'));
    const g = grp('cGrp');
    rows[0].before(g);
    // .fld（上に小さい見出し・下に欄）を行に。隠す切りかえ（closest('label').hidden）はそのまま効く
    for (const r of rows) {
      for (const f of [...r.querySelectorAll(':scope > .fld')]) { f.className = 'formLine'; g.append(f); }
      r.remove();
    }
    // 授業の期間（集中講義のときなど）：始まり・終わりの2行
    const old = $('#cIntRow'), sub = document.createElement('div');
    sub.className = 'formSub';
    sub.hidden = old.hidden;
    old.removeAttribute('id');
    sub.id = 'cIntRow';
    const hint = document.createElement('p');
    hint.className = 'hint';
    hint.textContent = '空なら学期の最初から最後まで';
    sub.append(line('授業の始まり', $('#cFrom')), hint, line('授業の終わり', $('#cTo')));
    old.remove();
    g.append(sub);
    // 大学の授業候補から入れたときのお知らせ（course-catalog.js が期間の前に入れる）は、まとまりの下に
    addEventListener('DOMContentLoaded', () => { const i = $('#cCatalogInfo'); if (i && g.contains(i)) g.after(i); });
  }

  // ----- 設定：時間割と時限・課題とカレンダー・おせっかい機能の睡眠・シラバス検索 -----
  {
    // 「時限数 <input>」のようなラベル → 行。チェックのラベル → 文字が左・スイッチが右の行
    const sw = (lab, text) => {
      const cb = lab.querySelector('input[type="checkbox"]');
      for (const n of [...lab.childNodes]) if (n.nodeType === 3) n.remove();
      const q = [...lab.querySelectorAll(':scope > .hintQ')];
      lab.className = 'formLine';
      lab.prepend(text, ...q); // 「？」は文字のすぐ右上
      lab.append(cb);
      return lab;
    };
    // 説明（.hint）を別の場所へ移すとき：前に付けた「？」から外して、移した先でたたみ直してもらう（説明を「？」にたたむ section）
    const refold = h => {
      const q = h._q;
      if (q) { q._hints = q._hints.filter(x => x !== h); if (!q._hints.length) q.remove(); }
      delete h.dataset.hq;
      h.classList.remove('hintFold');
      if (/^hq\d+$/.test(h.id)) h.removeAttribute('id');
      return h;
    };
    // 時間割と時限
    {
      const row = $('#sPeriods').closest('.row'), g = grp('sGridGrp');
      row.before(g);
      g.append(asLine($('#sPeriods').closest('label'), '時限数'), sw($('#sSat').closest('label'), '土曜を表示'),
        sw($('#sShift').closest('label'), '時刻を変えたら、後ろの時限も同じだけずらす'));
      row.remove();
      // 時限の時刻の表も、まとまりの中に（行は renderTimes が作り直す）
      const tg = grp('sTimesGrp'), t = $('#sTimes');
      t.before(tg);
      tg.append(t);
    }
    // 課題とカレンダー（ホームに出すタイミングは placeSecs が移す .leadBox から）
    {
      const g = grp('sUseGrp'), ws = $('#sWeekStart').closest('label'), ds = $('#sDayStart').closest('label');
      const hint = ds.nextElementSibling;
      ws.before(g);
      g.append(asLine(ws, 'カレンダーの週のはじまり'), asLine(ds, '日付が変わる時刻'));
      if (hint?.matches('p.hint')) g.append(refold(hint));
      const lb = $('.leadBox'), lr = lb?.querySelector('.leadRow');
      if (lr) {
        g.append(asLine(lr, '課題をホームに出す'), ...[...lb.querySelectorAll(':scope > p.hint')].map(refold));
        lb.remove();
      }
    }
    // おせっかい機能：睡眠の時間
    {
      const r = $('.funSleepRow'), g = grp('sSleepGrp');
      r.before(g);
      g.append(line('睡眠', $('#sSleepFrom'), Object.assign(document.createElement('i'), { textContent: '〜' }), $('#sSleepTo')));
      g.firstChild.classList.add('funSleepLine');
      r.remove();
    }
    // シラバス検索のURL
    {
      const u = $('#sSyllabus'), g = grp('sSylGrp');
      u.before(g);
      g.append(line('', u));
    }
  }

  // ----- 収入を追加 -----
  {
    const rows = ['#inDate', '#inMonth', '#inJob', '#inGross', '#inNet'].map(q => $(q).closest('.row'));
    const g = grp('inGrp');
    rows[0].before(g);
    for (const r of rows) {
      const lb = r.querySelector(':scope > .lbl');
      const l = line(lb.textContent, ...[...r.children].filter(e => e !== lb));
      unit(l);
      g.append(l);
      r.remove();
    }
  }
}

/* ===== 収入・支出：同じ作り（上で年月・月の合計／年の合計／記録をたたむ・詳細設定は小さい画面） ===== */
// どちらも上から「‹ 2026年11月 ›」（押すと年月を選べる・横スワイプでも）→「月の合計」（最初は開いてる）→「年の合計」→
// 「記録」（「一覧｜月ごとに見る」。一覧はその月の分）→「〇〇を追加 ［詳細設定］」。たたんでも見出しの横に合計を出す。開け閉めは端末に覚える
// 収入の上限・目標額は、支出の予算と同じく「詳細設定」の小さい画面に
const moneyFold = (id, title, key, open) => {
  const d = document.createElement('details');
  d.className = 'inRec inSec';
  d.id = id;
  d.innerHTML = `<summary>${title} <small></small></summary>`;
  try { const v = localStorage.getItem(key); d.open = v ? v === '1' : open; } catch { d.open = open; }
  d.addEventListener('toggle', () => { try { localStorage.setItem(key, d.open ? '1' : '0'); } catch {} });
  return d;
};
const moneyLine = (label, ...els) => {
  const l = document.createElement('label');
  l.className = 'formLine';
  const s = document.createElement('span'); s.textContent = label;
  l.append(s, ...els);
  return l;
};
const moneyYen = () => Object.assign(document.createElement('i'), { textContent: '円' });
// 説明（.hint）を別の場所へ移すとき：前に付けた「？」から外して、移した先でたたみ直してもらう
const moneyRefold = h => {
  if (!h) return h;
  const q = h._q;
  if (q) { q._hints = q._hints.filter(x => x !== h); if (!q._hints.length) q.remove(); }
  delete h.dataset.hq; h.classList.remove('hintFold');
  if (/^hq\d+$/.test(h.id)) h.removeAttribute('id');
  return h;
};
// 年月の見出しを押すと年月を選べる（カレンダーと同じ：見えない month の欄を重ねる）
const moneyYmPick = (title, id, onPick) => {
  const inp = document.createElement('input');
  inp.type = 'month'; inp.id = id; inp.className = 'ymPick'; inp.setAttribute('aria-label', '年月を選ぶ');
  const wrap = document.createElement('span');
  wrap.className = 'calTitleWrap';
  title.before(wrap);
  wrap.append(title, inp);
  inp.addEventListener('change', () => { const m = inp.value.match(/^(\d{4})-(\d{2})$/); if (m) onPick(+m[1], +m[2]); });
  return inp;
};
// 記録の「一覧｜月ごとに見る」
const moneyRecView = (rec, list, table, key) => {
  const seg = document.createElement('div');
  seg.className = 'seg3 recView';
  seg.setAttribute('role', 'group');
  seg.setAttribute('aria-label', '記録の見かた');
  seg.innerHTML = '<button type="button" data-rv="list">一覧</button><button type="button" data-rv="months">月ごとに見る</button>';
  rec.querySelector('summary').after(seg);
  seg.after(list, table);
  let v = 'list';
  try { v = localStorage.getItem(key) === 'months' ? 'months' : 'list'; } catch {}
  const set = nv => {
    v = nv;
    list.hidden = v !== 'list';
    table.hidden = v !== 'months';
    for (const b of seg.children) b.setAttribute('aria-pressed', String(b.dataset.rv === v));
    try { localStorage.setItem(key, v); } catch {}
  };
  seg.addEventListener('click', e => { const b = e.target.closest('[data-rv]'); if (b) set(b.dataset.rv); });
  set(v);
  return set;
};
// 詳細設定の小さい画面（中身は formGrp）
const moneyOptDlg = (id, grp) => {
  const d = document.createElement('dialog');
  d.id = id;
  d.className = 'moneyOpt';
  d.innerHTML = '<div class="dlg"><div class="dlgHead"><h2 tabindex="-1" autofocus>詳細設定</h2>' +
    '<button type="button" class="x big" data-optx aria-label="閉じる">×</button></div><div class="optBody"></div>' +
    '<div class="row end"><button type="button" class="primary pillBtn" data-optx>OK</button></div></div>';
  d.querySelector('.optBody').append(grp);
  d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-optx]')) d.close(); });
  document.body.append(d);
  return d;
};

// ----- 収入 -----
{
  const dlg = $('#incomeDlg');
  const yrNav = $('#inYear').parentElement;
  // 上の ‹ › は1か月ずつ（12月の次は翌年の1月）
  const step = d => {
    const r = window.getIncomeMonth();
    let y = r.year, m = r.month + d;
    if (m < 1) { m = 12; y--; }
    if (m > 12) { m = 1; y++; }
    window.setIncomeMonth(y, m);
  };
  $('#inPrev').onclick = () => step(-1);
  $('#inNext').onclick = () => step(1);
  $('#inPrev').setAttribute('aria-label', '前の月');
  $('#inNext').setAttribute('aria-label', '次の月');
  const ipick = moneyYmPick($('#inYear'), 'inYmPick', (y, m) => window.setIncomeMonth(y, m));

  // 月の合計：その月の合計・円グラフ・収支・見込み（今までの月の欄の ‹ 〇月 › は上へ移したので隠す）
  const card = $('#inMonthCard');
  const msec = moneyFold('inMonSec', '月の合計', 'inMonOpen', true);
  yrNav.after(msec);
  msec.append(card);
  $('#inMSum').after($('#inForecast'));
  // 年の合計
  const ysec = moneyFold('inYearSec', '年の合計', 'inYearOpen', false);
  msec.after(ysec);
  ysec.append($('#inSummary'));
  // 記録：その月の分。「月ごとに見る」で12か月の表（前の「月ごと」の欄はここへ）
  const rec = $('#inList').closest('details');
  ysec.after(rec);
  $('#inMonthsBox').hidden = true;
  const setView = moneyRecView(rec, $('#inList'), $('#inMonths'), 'inRecView');
  $('#inMonths').addEventListener('click', e => { if (e.target.closest('[data-inmonth]')) setView('list'); });

  // 詳細設定：上限・目標額（1年・1か月）
  const limRow = $('#inLimit').closest('.row'), goalRow = $('#inGoal').closest('label'), goalM = $('#inGoalM').closest('label');
  const limHint = [...dlg.querySelectorAll('p.hint')].find(p => p.textContent.startsWith('扶養などのライン'));
  const goalHint = goalRow.nextElementSibling?.matches('p.hint') ? goalRow.nextElementSibling : null;
  const g = document.createElement('div');
  g.className = 'formGrp';
  g.id = 'inLimGrp';
  g.append(moneyLine('上限（1年）', $('#inLimit'), moneyYen()));
  if (limHint) g.append(moneyRefold(limHint));
  g.append(moneyLine('目標額（1年）', $('#inGoal'), moneyYen()));
  if (goalHint) g.append(moneyRefold(goalHint));
  g.append(moneyLine('目標額（1か月）', $('#inGoalM'), moneyYen()));
  limRow.remove(); goalRow.remove(); goalM.remove();
  const opt = moneyOptDlg('inOptDlg', g);
  const head = $('#inHead'), hrow = document.createElement('div');
  hrow.className = 'spAddHead';
  head.before(hrow);
  hrow.append(head);
  hrow.insertAdjacentHTML('beforeend', '<button type="button" class="linkBtn" id="inOptBtn" aria-haspopup="dialog">詳細設定</button>');
  $('#inOptBtn').onclick = () => { $('#inLimit').value = state.incomeLimit; $('#inGoal').value = state.incomeGoal; $('#inGoalM').value = state.incomeGoalMonth; opt.showModal(); };

  // 見出しの横の合計・記録の絞りこみ
  const ySmall = ysec.querySelector('summary small'), mSmall = msec.querySelector('summary small');
  const _ri = renderIncome;
  renderIncome = function () {
    const r = _ri.apply(this, arguments);
    const xs = incomesOf(inYear);
    ySmall.textContent = xs.length ? `${inYear}年 総支給 ${yen(sumGross(xs))}` : `${inYear}年 まだなし`;
    return r;
  };
  const filterRec = (y, m) => {
    const key = `${y}-${String(m).padStart(2, '0')}-`;
    let n = 0;
    for (const li of [...$('#inList').children]) {
      if (li.classList.contains('inRecEmpty')) { li.remove(); continue; }
      const id = li.querySelector('[data-inedit]')?.dataset.inedit, x = id && state.incomes.find(v => v.id === id);
      if (!x) { li.hidden = true; continue; }
      li.hidden = !x.date.startsWith(key);
      if (!li.hidden) n++;
    }
    if (!n) $('#inList').insertAdjacentHTML('beforeend', '<li class="muted inRecEmpty">この月の記録はまだないよ</li>');
    $('#inRecN').textContent = n ? `${n}件` : '';
  };
  window.onIncomeMonth = (y, m) => {
    $('#inYear').textContent = `${y}年${m}月`;
    ipick.value = `${y}-${String(m).padStart(2, '0')}`;
    const xs = incomesOf(y).filter(x => +x.date.slice(5, 7) === m);
    mSmall.textContent = xs.length ? `総支給 ${yen(sumGross(xs))}` : 'まだなし';
    filterRec(y, m);
    const now = new Date();
    const off = (y - now.getFullYear()) * 12 + (m - 1 - now.getMonth());
    if (fcOffset !== off) { fcOffset = off; renderForecast(); }
  };
  // 開いたときの「今月に戻す」のあとで、選んでる月に合わせ直す
  $('#incomeBtn').addEventListener('click', () => { const r = window.getIncomeMonth?.(); if (r) window.onIncomeMonth(r.year, r.month); });
  // カレンダーなどから「その月の収入」を開いたら、月の合計をたたんでいても開く
  const oim = window.openIncomeMonth;
  window.openIncomeMonth = function (y, m) { const r = oim.apply(this, arguments); msec.open = true; return r; };
}

// ----- 支出 -----
{
  const dlg = $('#spendDlg');
  const spick = moneyYmPick($('#spTitle'), 'spYmPick', (y, m) => window.spSetMonth(y, m));
  const msec = moneyFold('spMonSec', '月の合計', 'spMonOpen', true);
  $('#spSum').before(msec);
  msec.append($('#spSum'));
  const ysec = moneyFold('spYearSec', '年の合計', 'spYearOpen', false);
  msec.after(ysec);
  ysec.insertAdjacentHTML('beforeend', '<div id="spYSum"></div>');
  const rec = $('#spRec');
  ysec.after(rec);
  const tbl = document.createElement('table');
  tbl.id = 'spMonths';
  tbl.className = 'inTable';
  const setView = moneyRecView(rec, $('#spList'), tbl, 'spRecView');
  tbl.addEventListener('click', e => {
    const r = e.target.closest('[data-spmonth]');
    if (!r) return;
    const { year } = window.spMonth();
    window.spSetMonth(year, +r.dataset.spmonth);
    setView('list');
  });
  const mSmall = msec.querySelector('summary small'), ySmall = ysec.querySelector('summary small');
  const sr = window.spRender;
  window.spRender = function () {
    const r = sr.apply(this, arguments);
    if (!dlg.open) return r;
    const { year: y, month: m } = window.spMonth();
    spick.value = `${y}-${String(m).padStart(2, '0')}`;
    const sum = xs => xs.reduce((a, x) => a + (x.amount || 0), 0);
    const ofY = state.spends.filter(x => x.date.startsWith(`${y}-`));
    const ofM = ofY.filter(x => +x.date.slice(5, 7) === m);
    mSmall.textContent = ofM.length ? `支出 ${yen(sum(ofM))}` : 'まだなし';
    ySmall.textContent = ofY.length ? `${y}年 支出 ${yen(sum(ofY))}` : `${y}年 まだなし`;
    // 年の合計：合計・件数とカテゴリの円グラフ（予算は月ごとなので、年は合計を100%に）
    const cats = new Map();
    for (const x of ofY) cats.set(x.cat, (cats.get(x.cat) || 0) + x.amount);
    $('#spYSum').innerHTML = `<p class="inTotal"><span>支出</span><b>${yen(sum(ofY))}</b><small>${ofY.length}件</small></p>` +
      (ofY.length ? window.spPieOf(cats, sum(ofY), 0) : '<p class="hint" data-keep>この年の記録はまだないよ</p>');
    // 月ごとの表
    tbl.innerHTML = '<tr><th>月</th><th>支出</th><th>件数</th></tr>' + Array.from({ length: 12 }, (_, i) => {
      const xs = ofY.filter(x => +x.date.slice(5, 7) === i + 1);
      return `<tr class="${xs.length ? '' : 'empty'}${i + 1 === m ? ' on' : ''}" data-spmonth="${i + 1}"><td>${i + 1}月</td><td>${xs.length ? yen(sum(xs)) : '—'}</td><td>${xs.length ? xs.length + '件' : ''}</td></tr>`;
    }).join('');
    return r;
  };
}

/* ===== 年・月の切りかえ：横にスワイプでも ===== */
// カレンダー・支出・収入（年と月）の ‹ › を、その場所を左右にスワイプしても押したことにする（左へ＝次、右へ＝前）。
// 切りかわったら中身をスッと横から出す。文字の入力・選ぶ欄・予定の長押し（移動）のときはしない
{
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const slide = (el, dir) => {
    if (!el || still.matches || !el.animate) return;
    el.animate([{ transform: `translateX(${dir * 36}px)`, opacity: 0.25 }, { transform: 'none', opacity: 1 }], { duration: 200, easing: 'ease-out' });
  };
  // zone：スワイプを受けるところ、prev/next：‹ ›、show：動かして見せる中身（関数。描き直すと変わるものがあるので）
  const swipeNav = (zone, prev, next, show) => {
    if (!zone) return;
    let s = null;
    zone.addEventListener('touchstart', e => {
      s = null;
      if (e.touches.length !== 1 || e.target.closest('input, select, textarea, [contenteditable]')) return;
      const t = e.touches[0];
      s = { x: t.clientX, y: t.clientY, at: Date.now() };
    }, { passive: true });
    zone.addEventListener('touchcancel', () => { s = null; }, { passive: true });
    zone.addEventListener('touchend', e => {
      if (!s) return;
      const t = e.changedTouches[0], dx = t.clientX - s.x, dy = t.clientY - s.y, dt = Date.now() - s.at;
      s = null;
      if (dt > 700 || Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy) * 1.5) return; // ゆっくり・短い・縦向きはスクロール
      if (typeof drag !== 'undefined' && (drag?.on || drag?.armed)) return; // 予定を長押しして動かしてる
      const b = dx < 0 ? next() : prev();
      if (!b || b.disabled || b.hidden || getComputedStyle(b).display === 'none') return;
      b.click();
      slide(show(), dx < 0 ? 1 : -1);
    }, { passive: true });
  };
  window.swipeNav = swipeNav;
  swipeNav($('.calCard'), () => $('#calPrev'), () => $('#calNext'), () => $('#calGrid'));
  for (const z of [$('#spendDlg .calNav'), $('#spSum')]) swipeNav(z, () => $('#spPrev'), () => $('#spNext'), () => $('#spSum'));
  // 収入：年は年の切りかえと「年の合計」、月は「月」の中
  swipeNav($('#inYear')?.parentElement, () => $('#inPrev'), () => $('#inNext'), () => $('#inYearSec'));
  swipeNav($('#inYearSec'), () => $('#inPrev'), () => $('#inNext'), () => $('#inMonSec'));
  swipeNav($('#inMonthCard'), () => $('#inPrev'), () => $('#inNext'), () => $('#inMSum'));
}

/* ===== 今日の画面の課題：「追加」を押したら、その場に入れる欄 ===== */
// 前は＋メニューの「課題」と同じで、カレンダーの課題の欄へ飛んでいた。今日の画面のまま、課題のカードの中に入れる欄を出す。
// 締切は選べる（空なら締切なし）。授業の選び方はカレンダーの課題の欄（#ctCourse）と同じ中身
{
  const box = document.createElement('div');
  box.id = 'homeTaskBox';
  box.hidden = true;
  box.innerHTML = '<div class="formGrp">' +
    '<label class="formLine"><span>授業</span><select id="htCourse" aria-label="授業"></select></label>' +
    '<label class="formLine full"><input id="htTitle" maxlength="200" autocomplete="off" placeholder="課題（例：レポート第1回）" aria-label="課題の内容"></label>' +
    '<label class="formLine"><span>締切</span><input type="date" id="htDue" aria-label="締切"></label>' +
    '<label class="formLine full"><textarea id="htMemo" rows="2" maxlength="2000" placeholder="メモ（範囲・提出のしかた・字数など）" aria-label="課題のメモ"></textarea></label>' +
    '</div>' +
    '<div class="row end"><button type="button" id="htCancel" class="pillBtn">やめる</button><button type="button" id="htAdd" class="primary pillBtn">課題を追加</button></div>';
  const q = sel => box.querySelector(sel); // まだページに付いてないときもあるので、欄の中から探す
  // 課題のカードは描き直すたびに中身を作り直すので、開いてる間は見出しのすぐ下に付け直す
  const place = () => {
    const head = $('#taskCard .hbHead');
    if (!box.hidden && head && box.previousElementSibling !== head) head.after(box);
  };
  const rt = renderTasks;
  renderTasks = function () { const r = rt.apply(this, arguments); place(); return r; };
  const open = () => {
    // 授業・名目（その他）の並びはカレンダーの課題の欄（renderTaskForm）と同じ。前に入れた授業を選んでおく
    const list = [...(state.useGrid ? courses() : []), ...taskGroups()];
    const sel = list.some(c => c.id === ctLastCid) ? ctLastCid : list[0]?.id;
    q('#htCourse').innerHTML = list.map(c =>
      `<option value="${c.id}"${c.id === sel ? ' selected' : ''}>${esc(nm(c) || '名前なし')}${slotLabel(c)}</option>`).join('');
    q('#htTitle').value = ''; q('#htMemo').value = ''; q('#htDue').value = '';
    box.hidden = false;
    place();
    box.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    q('#htTitle').focus({ preventScroll: true });
  };
  const close = () => { box.hidden = true; box.remove(); };
  // 今日の画面の「追加」だけ（＋メニューの「課題」・ウィジェットのボタンは今までどおり）
  document.addEventListener('click', e => {
    const b = e.target.closest('#taskCard [data-taskadd]');
    if (!b) return;
    e.stopImmediatePropagation();
    if (box.hidden) open(); else close();
  }, true);
  q('#htCancel').onclick = close;
  q('#htAdd').onclick = () => {
    const title = q('#htTitle').value.trim();
    if (!title) { q('#htTitle').focus(); return alert('課題の内容を入れてね'); }
    const c = findCourse(q('#htCourse').value);
    if (!c) return;
    const memo = q('#htMemo').value.trim().slice(0, 2000), due = isYmd(q('#htDue').value) ? q('#htDue').value : '';
    c.tasks.push({ id: uid(), title, due, done: false, ...(memo ? { memo } : {}) });
    ctLastCid = c.id;
    close();
    save(); renderAll();
    try { renderCal(); renderDay(); } catch {}
    toast(`「${title}」を入れたよ`);
  };
}

/* ===== 何日か続く予定（旅行・合宿など）：入力の欄 ===== */
// 開始・終了の日付（#evDate・#evEndDate）。追加のときも出して、最初は選んだ日。開始日を変えたら、終了日も同じ日数ずらす。
// 「日付を複数選ぶ」のときは日付は選んだ日なので隠す。共有グループの予定は、ルール（firestore.rules）が endDate を通すまで1日だけ
const EV_SPAN_GR_MSG = '何日も続く予定は、まだ共有グループに入れられなかったよ（共有グループの設定の更新待ち）。1日の予定や、自分だけの予定なら入れられるよ';
// 共有グループに書けなかったとき：何日も続く予定がルール（firestore.rules の endDate）で断られたなら、そうとわかる言葉で
// span：何日も続く予定を書いたか（1日の予定で断られたのは、ほかの理由なのでいつものエラー）
const grFailSpan = span => err => {
  if (span && String(err?.code || err?.message || '').includes('permission-denied')) return alert(EV_SPAN_GR_MSG);
  return grFail(err);
};
function evStartDay() { return !calMulti && isYmd($('#evDate').value) ? $('#evDate').value : calSel; }
// 何日続くか：終了日を、終了日をそろえたときの開始日（data-was）から数える。開始日だけ書きかわっても期間の長さは同じ
function evSpanDays() {
  if (calMulti) return 0;
  const was = $('#evDate').dataset.was, a = isYmd(was) ? was : evStartDay(), b = $('#evEndDate').value;
  return isYmd(a) && isYmd(b) ? evDayDiff(a, b) : 0;
}
{
  const sd = $('#evDate'), ed = $('#evEndDate');
  let prev = '';
  // 開始日を変えたら、終了日も同じ日数ずらす（期間の長さを保つ）
  sd.addEventListener('focus', () => { prev = sd.value; });
  sd.addEventListener('change', () => {
    const was = prev || sd.dataset.was || '';
    if (isYmd(was) && isYmd(sd.value) && isYmd(ed.value)) ed.value = ymd(addDays(parseYmd(ed.value), evDayDiff(was, sd.value)));
    else if (isYmd(sd.value) && (!isYmd(ed.value) || ed.value < sd.value)) ed.value = sd.value;
    prev = sd.dataset.was = sd.value;
  });
  // 追加のときは、選んだ日に合わせる（期間の長さはそのまま）
  const follow = () => {
    for (const el of [sd, ed]) el.hidden = calMulti;
    if (evEditId || !isYmd(calSel)) return;
    if (sd.value !== calSel) {
      const len = isYmd(sd.value) && isYmd(ed.value) ? Math.max(0, evDayDiff(sd.value, ed.value)) : 0;
      sd.value = calSel;
      ed.value = ymd(addDays(parseYmd(calSel), len));
    }
    if (!isYmd(ed.value) || ed.value < sd.value) ed.value = sd.value;
    sd.dataset.was = sd.value;
  };
  const rd = renderDay;
  renderDay = function () { const r = rd.apply(this, arguments); follow(); return r; };
  const rp = renderPicks;
  renderPicks = function () { const r = rp.apply(this, arguments); follow(); return r; };
  // 変更を始めたら、その予定の期間
  const se = startEvEdit;
  startEvEdit = function (id) {
    const r = se.apply(this, arguments);
    const e = findAnyEv(id);
    if (e && evEditId === id) { sd.value = e.date; ed.value = e.endDate || e.date; sd.dataset.was = e.date; }
    return r;
  };
  // 追加したら、終了日は開始日にもどす（次の予定は1日から）
  $('#evAdd').addEventListener('click', () => setTimeout(() => { if (!evEditId) { sd.value = ''; follow(); } }, 0));
  const ee = endEvEdit;
  endEvEdit = function () { sd.value = ''; const r = ee.apply(this, arguments); follow(); return r; };
}

/* ===== 授業の回：休講・オンデマンドをすぐ入れる ===== */
// 前は「授業の詳細 → いちばん下の『詳細』を開く」の奥だけだった。同じメニュー（#clsActDlg：ふつう／休講／オンデマンド・欠席・授業の詳細）を
// カレンダーの日の一覧の授業（その日）、今日の画面の「今の授業・次の授業」と今日の授業の画面の［次回］、時間割のマスの長押し（次の回）から開く。
// 授業の詳細の上のほうには「この先の回」（5回ぶんをその場で切りかえ）
{
  // その日にある回か（休講にした回も入れる）
  const hasSlot = (c, d, t = term()) => c.day >= 0 && isClassDay(d, t) && effDay(d, t) === c.day && courseInRange(c, d);
  // 今日より後の回（休講にした回も。学期の終わりまで）
  const nextSlots = (c, n = 1, t = term()) => {
    const out = [], today = parseYmd(todayStr());
    for (let i = 1; i <= 400 && out.length < n; i++) {
      const d = addDays(today, i);
      if (pastEnd(d, t)) break;
      if (hasSlot(c, d, t)) out.push(d);
    }
    return out;
  };
  window.clsNextSlots = nextSlots;
  const stOf = (c, d, t = term()) => isCancelled(c, d, t) ? 'cancel' : isOnDemand(c, d, t) ? 'od' : 'normal';
  const ST = { normal: 'ふつう（対面）', cancel: '休講', od: 'オンデマンド' };
  // その回の状態を変える（元に戻せる）
  const setSt = (c, d, st) => {
    const t = term(), k = ymd(d), was = stOf(c, d, t);
    if (was === st) return true;
    if (st === 'normal' && was === 'od' && c.onDemand) { alert('この授業は「毎回オンデマンド」になってるよ。1回だけ対面にするなら、授業の詳細の「オンデマンドの回」で「毎回」を外してね'); return false; }
    withUndo(`${md(d)}の「${nm(c)}」を${st === 'normal' ? 'ふつうの授業' : ST[st]}にしたよ`, () => {
      t.cancels = t.cancels.filter(x => !(x.courseId === c.id && x.date === k));
      t.ondemands = (t.ondemands || []).filter(x => !(x.courseId === c.id && x.date === k));
      if (st === 'cancel') t.cancels.push({ id: uid(), courseId: c.id, date: k });
      if (st === 'od' && !c.onDemand) t.ondemands.push({ id: uid(), courseId: c.id, date: k });
      recomputeUntil(); // 「次回だけ」の持ち物を次の回へ
    });
    try { renderCal(); renderDay(); } catch {}
    return true;
  };

  const dlg = document.createElement('dialog');
  dlg.id = 'clsActDlg';
  document.body.append(dlg);
  let act = null; // 開いてる回 { c, d }
  const open = (c, d, next) => {
    if (!c || !d) return toast('この先の授業が見つからないよ（学期の終わりより後かも）');
    act = { c, d };
    const st = stOf(c, d), k = ymd(d), abs = k <= todayStr();
    dlg.innerHTML = '<div class="dlg"><div class="dlgHead">' +
      `<h2 tabindex="-1" autofocus>${next ? '次回 ' : ''}${md(d)} ${periodLabel(c)}限 ${esc(nm(c))}</h2>` +
      '<button type="button" class="x big" data-clsactx aria-label="閉じる">×</button></div>' +
      '<div class="formGrp">' + ['normal', 'cancel', 'od'].map(s =>
        `<button type="button" class="formLine clsAct" data-clsst="${s}" aria-pressed="${s === st}"><span>${ST[s]}</span>${s === st ? '<i>✓</i>' : ''}</button>`).join('') +
      '</div>' +
      (abs ? `<div class="formGrp"><button type="button" class="formLine clsAct" data-clsabs2><span>${c.absences.includes(k) ? '欠席を取り消す' : '欠席を記録'}</span></button></div>` : '') +
      '<div class="row end"><button type="button" class="pillBtn" data-clsopen>授業の詳細</button></div></div>';
    if (!dlg.open) dlg.showModal();
  };
  window.openClsAct = open;
  dlg.addEventListener('click', e => {
    if (e.target === dlg || e.target.closest('[data-clsactx]')) return dlg.close();
    if (!act) return;
    const { c, d } = act, k = ymd(d);
    const s = e.target.closest('[data-clsst]')?.dataset.clsst;
    if (s) { if (setSt(c, d, s)) dlg.close(); return; }
    if (e.target.closest('[data-clsabs2]')) {
      const on = c.absences.includes(k);
      withUndo(on ? `${md(d)}の「${nm(c)}」の欠席を取り消したよ` : `${md(d)}の「${nm(c)}」を欠席にしたよ`, () => {
        c.absences = on ? c.absences.filter(x => x !== k) : c.absences.concat(k);
      });
      try { renderDay(); } catch {}
      return dlg.close();
    }
    if (e.target.closest('[data-clsopen]')) { dlg.close(); openCourse(c.id); }
  });

  // A：カレンダーの日の一覧の授業 → その日の回
  $('#dayList').addEventListener('click', e => {
    const b = e.target.closest('[data-clsday]');
    if (!b) return;
    open(findCourse(b.dataset.clsday), parseYmd(calSel));
  });
  // B'：今日の画面の授業の行・今日の授業の画面の［次回］ → 次の回（行を押したときの「授業の画面を開く」は止める）
  const cl = courseLine;
  courseLine = function (x) {
    const h = cl.apply(this, arguments);
    const btn = ` <button type="button" class="clsNextBtn" data-clsnext="${x.c.id}" aria-label="${esc(nm(x.c))}の次回（休講・オンデマンド）">次回</button>`;
    const i = h.indexOf('<div', 5);
    const at = i > 0 ? i : h.lastIndexOf('</div>');
    return h.slice(0, at) + btn + h.slice(at);
  };
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-clsnext]');
    if (!b) return;
    e.preventDefault(); e.stopPropagation();
    const c = findCourse(b.dataset.clsnext);
    open(c, c && nextSlots(c)[0], true);
  }, true);
  // 時間割のマスを長押し → 次の回
  longPress($('#grid'), '.course[data-id]', b => {
    const c = findCourse(b.dataset.id);
    if (!c || c.day < 0) return;
    navigator.vibrate?.(15);
    open(c, nextSlots(c)[0], true);
  });

  // C：授業の詳細の「この先の回」（5回ぶん。押すとその場で切りかえ）
  const box = document.createElement('div');
  box.id = 'cNextBox';
  box.innerHTML = '<h4 class="formGrpH">この先の回</h4><p class="hint">休講・オンデマンドの回は、ここで切りかえられるよ</p><div class="formGrp" id="cNextList"></div>';
  ($('#cGrp') || $('#cName').closest('.formGrp, .row'))?.after(box);
  const drawNext = () => {
    const c = cur0();
    box.hidden = !c || c.day < 0;
    if (box.hidden) return;
    const ds = nextSlots(c, 5);
    $('#cNextList').innerHTML = ds.map(d => {
      const k = ymd(d), st = stOf(c, d);
      return `<div class="formLine cNextLine" data-cnk="${k}"><span>${md(d)}</span><span class="seg3" role="group" aria-label="${md(d)}の授業">` +
        ['normal', 'cancel', 'od'].map(s => `<button type="button" data-cnst="${s}" aria-pressed="${s === st}">${s === 'normal' ? 'ふつう' : s === 'cancel' ? '休講' : 'オンデマ'}</button>`).join('') +
        '</span></div>';
    }).join('') || '<p class="hint" data-keep>この先の授業はないよ（学期の終わりまで）</p>';
  };
  // 授業の詳細を開いてる授業（cur() は授業の詳細の section のもの）
  const cur0 = () => { try { return cur(); } catch { return null; } };
  const rdt = renderDetail;
  renderDetail = function () { const r = rdt.apply(this, arguments); drawNext(); return r; };
  box.addEventListener('click', e => {
    const b = e.target.closest('[data-cnst]'), row = b?.closest('[data-cnk]'), c = cur0();
    if (!b || !row || !c) return;
    if (setSt(c, parseYmd(row.dataset.cnk), b.dataset.cnst)) drawNext();
  });
}
