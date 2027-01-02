import { spawn } from 'node:child_process';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import sharp from 'sharp';

const ffmpeg = 'C:/Users/ADMIN/AppData/Local/CapCut/Apps/7.1.0.2881/ffmpeg.exe';
const output = resolve('public/assets/videos/procurement-intelligence-walkthrough.mp4');
const poster = resolve('public/assets/videos/procurement-intelligence-poster.png');
const narration = resolve('public/assets/videos/procurement-narration.wav');
const music = resolve('public/assets/videos/procurement-background-music.mp3');
const width = 1280;
const height = 720;
const sceneLengths = [5.8, 10.7, 15.6, 13.2, 14, 10.7];

const esc = (value) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const text = (x, y, value, size = 22, fill = '#f5f3f0', weight = 500, extra = '') =>
  `<text x="${x}" y="${y}" fill="${fill}" font-family="Segoe UI, Arial, sans-serif" font-size="${size}" font-weight="${weight}" ${extra}>${esc(value)}</text>`;
const rect = (x, y, w, h, fill, stroke = 'none', radius = 18, opacity = 1) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${radius}" fill="${fill}" stroke="${stroke}" stroke-width="1.4" opacity="${opacity}"/>`;
const line = (x1, y1, x2, y2, color = '#5be3b4', width = 3) =>
  `<path d="M${x1} ${y1} L${x2} ${y2}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" marker-end="url(#arrow)"/>`;

function shell(kicker, chapter, content) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#111218"/><stop offset="1" stop-color="#19131b"/></linearGradient>
      <linearGradient id="card" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#20212b"/><stop offset="1" stop-color="#15161f"/></linearGradient>
      <radialGradient id="glow"><stop stop-color="#ef4058" stop-opacity=".24"/><stop offset="1" stop-color="#ef4058" stop-opacity="0"/></radialGradient>
      <marker id="arrow" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto"><path d="M0 0 L9 4.5 L0 9" fill="#5be3b4"/></marker>
      <pattern id="grid" width="42" height="42" patternUnits="userSpaceOnUse"><path d="M42 0H0V42" fill="none" stroke="#ffffff" stroke-opacity=".035"/></pattern>
    </defs>
    <rect width="1280" height="720" fill="url(#bg)"/><rect width="1280" height="720" fill="url(#grid)"/>
    <ellipse cx="1030" cy="210" rx="350" ry="300" fill="url(#glow)"/>
    <text x="66" y="72" fill="#ff5c73" font-family="Segoe UI,Arial,sans-serif" font-size="15" font-weight="700" letter-spacing="4">${esc(kicker.toUpperCase())}</text>
    <text x="1214" y="72" text-anchor="end" fill="#8f8b96" font-family="Segoe UI,Arial,sans-serif" font-size="11" font-weight="700" letter-spacing="2">ILLUSTRATIVE EXAMPLE</text>
    ${content}
    <text x="66" y="670" fill="#8b8b96" font-family="Segoe UI,Arial,sans-serif" font-size="13" letter-spacing="2">ABDUL QAYYUM KADRI  /  PROCUREMENT INTELLIGENCE</text>
    <text x="1214" y="670" text-anchor="end" fill="#8b8b96" font-family="Segoe UI,Arial,sans-serif" font-size="13" letter-spacing="2">${esc(chapter)}</text>
    <rect x="66" y="690" width="1148" height="3" rx="2" fill="#37343c"/><rect x="66" y="690" width="${1148 * (Number(chapter.split('/')[0]) / 6)}" height="3" rx="2" fill="#ed4059"/>
  </svg>`;
}

const flowBox = (x, y, title, subtitle, index, color = '#5be3b4') => `${rect(x,y,240,122,'url(#card)',color,18)}
  <circle cx="${x + 25}" cy="${y + 26}" r="13" fill="${color}" fill-opacity=".14" stroke="${color}"/>
  ${text(x+25,y+31,String(index).padStart(2,'0'),12,color,700,'text-anchor="middle"')}
  ${text(x+22,y+67,title,20,'#f5f3f0',700)}${text(x+22,y+96,subtitle,14,'#9c9ca7',500)}`;

const slides = [
  shell('A connected procurement workflow', '01/06', `
    ${text(66,180,'Procurement',57,'#f5f3f0',750)}${text(66,247,'Intelligence',57,'#f5f3f0',750)}
    ${text(66,306,'From purchase order signals to informed action.',22,'#b7b5be',450)}
    ${rect(66,356,268,44,'#ed4059','#ed4059',22)}${text(200,384,'MICROSOFT FABRIC',14,'#fff',750,'text-anchor="middle" letter-spacing="2"')}
    ${rect(675,152,476,390,'url(#card)','#3d3943',24)}
    ${text(716,203,'PURCHASE ORDER OVERVIEW',14,'#aaa9b2',700,'letter-spacing="2"')}
    ${text(716,269,'Supplier spend',20,'#e9e7e4',600)}${text(1108,269,'This period',13,'#8d8c97',500,'text-anchor="end"')}
    ${rect(716,292,394,74,'#272731','#393842',14)}${text(741,324,'Data scope',13,'#9d9ba6',500)}${text(741,351,'Selected records',22,'#f5f3f0',750)}
    ${rect(716,387,175,115,'#202b2a','#397965',14)}${text(737,422,'REVIEW',12,'#61e2b5',700,'letter-spacing="2"')}${text(737,454,'Signals',22,'#f5f3f0',700)}${text(737,479,'to investigate',13,'#aaa9b2',500)}
    ${rect(907,387,203,115,'#211d25','#57414a',14)}${text(929,422,'WORKFLOW',12,'#ff7486',700,'letter-spacing="2"')}${text(929,454,'One app',22,'#f5f3f0',700)}${text(929,479,'report → action',13,'#aaa9b2',500)}
    ${text(716,577,'SELECT  ·  UNDERSTAND  ·  ACT',14,'#5be3b4',700,'letter-spacing="3"')}`),
  shell('01  /  The challenge', '02/06', `
    ${text(66,162,'Spot the signal.',44,'#f5f3f0',720)}${text(66,215,'Give teams a clear next step.',44,'#f5f3f0',720)}
    ${text(66,274,'Purchase order anomalies need investigation, context,',20,'#b7b5be',450)}
    ${text(66,304,'and a coordinated follow-up.',20,'#b7b5be',450)}
    ${rect(66,368,552,213,'url(#card)','#383641',18)}
    ${text(94,408,'PURCHASE ORDER',13,'#9b99a4',700,'letter-spacing="2"')}${text(360,408,'SUPPLIER',13,'#9b99a4',700,'letter-spacing="2"')}${text(544,408,'STATUS',13,'#9b99a4',700,'letter-spacing="2" text-anchor="end"')}
    ${text(94,453,'4500182',17,'#ebe9e6',650)}${text(360,453,'Northstar',16,'#ebe9e6',500)}${text(544,453,'Review',15,'#ff7384',650,'text-anchor="end"')}
    ${text(94,500,'4500217',17,'#ebe9e6',650)}${text(360,500,'Meridian',16,'#ebe9e6',500)}${text(544,500,'Review',15,'#ff7384',650,'text-anchor="end"')}
    ${text(94,547,'4500284',17,'#ebe9e6',650)}${text(360,547,'Aster',16,'#ebe9e6',500)}${text(544,547,'Monitor',15,'#61e2b5',650,'text-anchor="end"')}
    ${rect(681,368,533,213,'#20212b','#393641',18)}
    ${text(714,412,'THE WORKFLOW',13,'#ff6478',700,'letter-spacing="3"')}
    ${text(714,465,'Investigate',25,'#f5f3f0',700)}${text(714,505,'Ask questions',25,'#f5f3f0',700)}${text(714,545,'Record follow-up',25,'#f5f3f0',700)}
    ${line(877,457,943,457)}${line(915,498,982,498)}${line(982,538,1050,538)}`),
  shell('02  /  Controlled ingestion', '03/06', `
    ${text(66,158,'Bring the right data',43,'#f5f3f0',720)}${text(66,211,'through a governed path.',43,'#f5f3f0',720)}
    ${text(66,266,'A control file selects the SAP purchase order scope.',20,'#b7b5be',450)}
    ${flowBox(66,362,'Control file','Selected tables',1)}${line(311,423,371,423)}
    ${flowBox(391,362,'Master pipeline','Orchestration',2)}${line(636,423,696,423)}
    ${flowBox(716,362,'Child pipelines','SAP ingestion',3)}${line(961,423,1021,423)}
    ${rect(1041,362,173,122,'#202b2a','#3a8b70',18)}<circle cx="1066" cy="388" r="13" fill="#5be3b4" fill-opacity=".14" stroke="#5be3b4"/>${text(1066,393,'04',12,'#5be3b4',700,'text-anchor="middle"')}${text(1063,429,'Bronze',20,'#f5f3f0',700)}${text(1063,458,'Raw landing',14,'#9c9ca7',500)}
    ${rect(66,535,1148,54,'#191a22','#34313b',14)}${text(92,569,'SELECTIVE SCOPE',13,'#5be3b4',700,'letter-spacing="2"')}${text(302,569,'→',18,'#777581',500)}${text(344,569,'REPEATABLE ORCHESTRATION',13,'#d4d1d5',650,'letter-spacing="1.6"')}${text(718,569,'→',18,'#777581',500)}${text(761,569,'TRACEABLE INGESTION',13,'#d4d1d5',650,'letter-spacing="1.6"')}`),
  shell('03  /  Transform and model', '04/06', `
    ${text(66,158,'Shape trusted',43,'#f5f3f0',720)}${text(66,211,'procurement data.',43,'#f5f3f0',720)}
    ${text(66,266,'Notebooks prepare the selected records for reporting.',20,'#b7b5be',450)}
    ${rect(66,340,340,215,'#1c2525','#3b866f',20)}${text(96,382,'BRONZE',13,'#5be3b4',700,'letter-spacing="3"')}${text(96,435,'Land',30,'#f5f3f0',720)}${text(96,473,'Selected purchase order',17,'#b7b5be',450)}${text(96,500,'records from SAP.',17,'#b7b5be',450)}
    ${line(425,447,484,447)}
    ${rect(504,340,340,215,'#20232c','#66607a',20)}${text(534,382,'SILVER',13,'#c2b5ff',700,'letter-spacing="3"')}${text(534,435,'Refine',30,'#f5f3f0',720)}${text(534,473,'Clean, shape, and align',17,'#b7b5be',450)}${text(534,500,'the procurement model.',17,'#b7b5be',450)}
    ${line(863,447,922,447)}
    ${rect(942,340,272,215,'#2a2024','#b75a6a',20)}${text(972,382,'GOLD',13,'#ff8793',700,'letter-spacing="3"')}${text(972,435,'Report',30,'#f5f3f0',720)}${text(972,473,'Curated measures',17,'#b7b5be',450)}${text(972,500,'and trusted insights.',17,'#b7b5be',450)}
    ${text(66,604,'FABRIC NOTEBOOKS  ·  BRONZE  →  SILVER  →  GOLD',14,'#aaa8b2',650,'letter-spacing="2"')}`),
  shell('04  /  Ask in context', '05/06', `
    ${text(66,158,'Make the report',43,'#f5f3f0',720)}${text(66,211,'conversational.',43,'#f5f3f0',720)}
    ${text(66,266,'A Fabric data agent and chatbot help users explore',20,'#b7b5be',450)}${text(66,296,'procurement information in context.',20,'#b7b5be',450)}
    ${rect(66,353,1148,237,'url(#card)','#393641',20)}
    ${rect(66,353,284,237,'#191a22','#33313a',20)}${text(98,395,'PROCUREMENT',13,'#aaa9b2',700,'letter-spacing="2"')}${rect(94,423,222,42,'#292832','#34323c',10)}${text(116,450,'Overview',16,'#f5f3f0',650)}${rect(94,478,222,42,'#202b2a','#357b66',10)}${text(116,505,'Ask the data agent',16,'#5be3b4',650)}${text(98,558,'Fabric data agent',13,'#888792',500)}
    ${rect(384,389,798,60,'#292832','#393641',14)}${text(413,426,'Why did this supplier move into review?',18,'#f5f3f0',550)}
    ${rect(418,474,732,86,'#1a2021','#356b5b',14)}${text(446,510,'DATA AGENT',12,'#5be3b4',700,'letter-spacing="2"')}${text(446,540,'Review the purchase order details and compare the recent',15,'#dddbe0',500)}${text(446,562,'supplier activity with the selected reporting period.',15,'#dddbe0',500)}
    ${text(66,624,'QUESTIONS GROUNDED IN THE PROCUREMENT REPORT',14,'#5be3b4',700,'letter-spacing="2"')}`),
  shell('05  /  One app, a clear next step', '06/06', `
    ${text(66,158,'From insight',43,'#f5f3f0',720)}${text(66,211,'to follow-up.',43,'#f5f3f0',720)}
    ${text(66,266,'Bring the report, chat, writeback, and alerts together.',20,'#b7b5be',450)}
    ${rect(66,324,1148,271,'#171820','#383641',20)}
    ${rect(66,324,1148,42,'#24232d','#393641',18)}${text(91,351,'FABRIC APP',13,'#f3f0ee',700,'letter-spacing="2"')}${rect(1047,334,142,24,'#1a2825','#326959',12)}${text(1118,351,'CONNECTED',10,'#5be3b4',700,'text-anchor="middle" letter-spacing="1.5"')}
    ${rect(92,387,532,179,'#20212b','#393641',15)}${text(118,422,'PURCHASE ORDER REPORT',12,'#a3a1ac',700,'letter-spacing="2"')}${text(118,467,'Anomaly investigation',20,'#f5f3f0',700)}${rect(118,493,454,8,'#383641','#383641',4)}${rect(118,493,328,8,'#ed4059','#ed4059',4)}${rect(118,521,314,8,'#383641','#383641',4)}${rect(118,521,245,8,'#5be3b4','#5be3b4',4)}
    ${rect(645,387,241,179,'#20212b','#393641',15)}${text(670,422,'ASK',12,'#5be3b4',700,'letter-spacing="2"')}${text(670,460,'AI chatbot',19,'#f5f3f0',700)}${rect(670,480,187,52,'#191a22','#32313a',10)}${text(686,503,'Question in context',12,'#c7c4cb',500)}${text(686,521,'with the data agent',12,'#c7c4cb',500)}
    ${rect(907,387,281,82,'#20212b','#393641',15)}${text(932,420,'WRITEBACK',12,'#c2b5ff',700,'letter-spacing="2"')}${text(932,448,'Record follow-up',17,'#f5f3f0',650)}
    ${rect(907,484,281,82,'#20212b','#393641',15)}${text(932,517,'ALERTS',12,'#ff8793',700,'letter-spacing="2"')}${text(932,545,'Surface what needs care',15,'#f5f3f0',600)}
    ${text(66,627,'BUILT FROM INGESTION AND MODELING THROUGH APP DELIVERY',13,'#aaa8b2',650,'letter-spacing="1.7"')}`),
];

function run(args) {
  return new Promise((resolveRun, reject) => {
    const child = spawn(ffmpeg, args, { stdio: ['ignore', 'ignore', 'pipe'] });
    let stderr = '';
    child.stderr.on('data', (chunk) => { stderr += chunk.toString(); });
    child.on('error', reject);
    child.on('close', (code) => code === 0 ? resolveRun() : reject(new Error(stderr.slice(-5000))));
  });
}

const temp = await mkdtemp(join(tmpdir(), 'procurement-video-'));
try {
  const images = [];
  for (let i = 0; i < slides.length; i++) {
    const svgPath = join(temp, `scene-${i + 1}.svg`);
    const pngPath = join(temp, `scene-${i + 1}.png`);
    await writeFile(svgPath, slides[i], 'utf8');
    await sharp(svgPath).png().toFile(pngPath);
    images.push(pngPath);
    if (i === 0) await sharp(pngPath).png().toFile(poster);
  }

  const segments = [];
  for (let i = 0; i < images.length; i++) {
    const segment = join(temp, `segment-${i + 1}.mp4`);
    segments.push(segment);
    await run([
      '-y', '-hide_banner', '-loglevel', 'error', '-loop', '1', '-framerate', '30', '-i', images[i],
      '-t', sceneLengths[i].toFixed(2), '-vf', 'fps=30,format=yuv420p', '-r', '30',
      '-c:v', 'h264_qsv', '-b:v', '5M', '-an', segment,
    ]);
  }
  const concatFile = join(temp, 'segments.txt');
  await writeFile(concatFile, segments.map((path) => `file '${path.replaceAll('\\', '/')}'`).join('\n'), 'utf8');
  const args = ['-y', '-hide_banner', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', concatFile, '-i', narration, '-i', music];
  const filters = [
    '[1:a]aresample=48000,asetpts=PTS-STARTPTS,volume=1.0[voice]',
    '[2:a]atrim=duration=70,asetpts=PTS-STARTPTS,volume=0.12,afade=t=out:st=68:d=2[music]',
  ];
  filters.push('[voice][music]amix=inputs=2:duration=first:dropout_transition=0,alimiter=limit=0.95[aout]');
  args.push('-filter_complex', filters.join(';'), '-map', '0:v', '-map', '[aout]', '-t', '70', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', output);
  await run(args);
} finally {
  await rm(temp, { recursive: true, force: true });
}
