// Build input only: the accepted story and images become part of the existing single-file app.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
export const ADVENT_STORY_MANIFEST=JSON.parse(fs.readFileSync(new URL('../docs/lizenzen/advent-nussknacker.json',import.meta.url),'utf8'));
export const ADVENT_STORY_FILES=Object.freeze([
  'docs/lizenzen/advent-nussknacker.json',
  ADVENT_STORY_MANIFEST.sourceDirectory+'/geschichte.json',
  ...ADVENT_STORY_MANIFEST.assets.map(a=>ADVENT_STORY_MANIFEST.sourceDirectory+'/'+a.path)
]);
const sha=bytes=>createHash('sha256').update(bytes).digest('hex');

export function adventGeschichteDaten({wurzel=root}={}){
  const manifest=ADVENT_STORY_MANIFEST,base=path.join(wurzel,manifest.sourceDirectory);
  const raw=fs.readFileSync(path.join(base,'geschichte.json'));
  if(sha(raw)!==manifest.storySha256)throw new Error('Advent story: source differs from the accepted package. Nothing built.');
  const data=JSON.parse(raw.toString('utf8'));
  if(data.episodes?.length!==24 || manifest.assets.length!==24)throw new Error('Advent story: exactly 24 episodes and pictures required.');
  for(let i=0;i<24;i++){
    const episode=data.episodes[i],asset=manifest.assets[i];
    if(episode.day!==i+1 || asset.day!==i+1 || episode.illustration.src!==asset.path || asset.path!==`bilder/tuerchen-${String(i+1).padStart(2,'0')}.webp`)throw new Error('Advent story: day/picture mapping differs from the accepted package.');
    const bytes=fs.readFileSync(path.join(base,asset.path));
    if(bytes.length!==asset.bytes || sha(bytes)!==asset.sha256 || bytes.toString('ascii',0,4)!=='RIFF' || bytes.toString('ascii',8,12)!=='WEBP')throw new Error('Advent story: image hash/format mismatch for day '+episode.day+'. Nothing built.');
    episode.illustration.src='data:image/webp;base64,'+bytes.toString('base64');
  }
  return data;
}
