import { StyleDefinition } from './types';

export const APP_NAME = "Muse Studio";

export const STYLES: StyleDefinition[] = [
  {
    id: 'professional',
    title: '职业肖像 (Professional)',
    description: '干练利落的职场女性形象，简洁修身西装，自信坚定。',
    prompt: `Generate a photorealistic professional portrait based on the person in the input image. 
    一位职业女性，与上传照片面部一致，身着简洁修身的白色衬衫搭配黑色西装外套，领口系着精致的淡蓝色丝巾，头发盘起，显得干练利落。背景是简洁的浅灰色墙壁，一盏柔和的暖光灯从侧上方打在脸上，突出面部立体感，眼神专注坚定，微微带笑，展现出专业自信的气质。照片风格写实，色彩明快自然。`
  },
  {
    id: 'fashion',
    title: '时尚写真 (Street Fashion)',
    description: '潮流混搭，色彩鲜艳大胆，现代都市街头风格。',
    prompt: `Generate a trendy street fashion photo based on the person in the input image.
    以照片中的女性为原型，她站在一个充满时尚感的城市街道背景前，街道上有色彩斑斓的涂鸦墙，旁边停着一辆复古摩托车。女性身着一套潮流混搭服饰，上身是露脐短款牛仔外套搭配彩色印花内搭，下身是破洞高腰牛仔裤，脚蹬一双个性马丁靴。佩戴着夸张的金属项链和潮流墨镜，摆出时尚且富有张力的姿势，整体画面色彩鲜艳大胆，充满现代时尚气息。`
  },
  {
    id: 'retro',
    title: '民国风韵 (Republic Era)',
    description: '古旧楼阁中的旗袍少女，朦胧迷离的复古氛围。',
    prompt: `Generate a vintage Republic of China era style photo based on the person in the input image.
    画面中，是照片里的女性化身民国时期的少女，身处古旧昏暗的木质楼阁中，四周摆放着古旧的屏风、青花瓷瓶。少女身着淡粉色民国改良旗袍，袖口和裙摆绣着精致的白色小花，头发梳成复古的发髻，插着一支翠玉簪子。她眼神略带迷茫与惆怅，手持一把淡蓝色的油纸伞，光线从楼阁的窗户斜射进来，营造出朦胧、迷离的氛围，整体色调偏暖黄，突出民国风的复古韵味。`
  },
  {
    id: 'bw_art',
    title: '黑白艺术 (B&W Art)',
    description: '简约纯粹的黑白摄影，强调光影与人物神韵。',
    prompt: `Generate a high-contrast black and white artistic portrait based on the person in the input image.
    根据上传照片的人物，生成一张黑白艺术照。人物以简约干净的背景为衬托，可设置为纯黑色背景。女性身着简洁的白色连衣裙，线条流畅。她微微侧身，头部微微上扬，眼神深邃望向远方。通过黑白对比，着重突出人物面部轮廓、身体线条以及光影效果，强调照片的艺术感和人物的气质神韵，光影处理细腻，呈现出经典的黑白摄影风格。`
  },
  {
    id: 'magazine',
    title: '杂志封面 (Magazine Cover)',
    description: '高端大气的现代女神风格，华丽晚礼服与专业布光。',
    prompt: `Generate a high-fashion magazine cover shot based on the person in the input image.
    以照片中的女性作为美式杂志封面主角。她置身于一个充满现代感的摄影棚场景，背景是明亮的白色幕布，四周布置着专业的摄影灯光设备。女性穿着一件华丽的金色露肩晚礼服，礼服上镶嵌着细碎的亮片，在灯光下闪耀。她摆出极具魅力的姿势，一只手轻轻搭在腰间，另一只手优雅地撩起头发，眼神魅惑自信，直视镜头。封面标题用醒目的美式风格字体写在画面上方，如 “Modern Goddess（现代女神）”，整体营造出美式时尚杂志封面那种高端、大气且充满魅力的感觉。`
  },
  {
    id: 'cinematic',
    title: '电影肖像 (Cinematic)',
    description: '故事感浓厚的电影场景，古堡与光影的交织。',
    prompt: `Generate a cinematic movie still based on the person in the input image.
    照片里的女性化身电影角色，处于一个充满故事感的场景中。背景像是古老城堡的废弃大厅，墙壁上挂着破旧的油画，地上散落着破碎的盔甲和烛台。女性身着一件黑色复古长裙，裙摆拖地，领口和袖口装饰着蕾丝花边。她站在大厅中央，背后是一扇巨大的彩色玻璃窗，阳光透过窗户洒在她身上，形成斑驳的光影。她的表情凝重，眼神中透露出复杂的情感，似有千言万语，画面整体色调偏暗，营造出电影般的浓厚故事氛围和艺术质感。`
  }
];