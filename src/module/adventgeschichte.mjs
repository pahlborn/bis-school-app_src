// Leitbild 3/4: a voluntary, continuing story after either answer; supplied wording stays exact.
export const ADVENT_STORY_DATA=/*BQ_ADVENT_STORY*/null;

export function adventDoorAvailable(day,date=new Date()){
  return Number.isInteger(day)&&day>=1&&day<=24&&date.getMonth()===11&&date.getDate()<=24&&day<=date.getDate();
}

export function adventStoryEpisode(data,day){
  return Number.isInteger(day)&&day>=1&&day<=24?data?.episodes?.find(e=>e.day===day)||null:null;
}

export function adventStoryMarkup(data,day,language,escape){
  const episode=adventStoryEpisode(data,day),lang=language==='de'?'de':'en';
  if(!episode || !episode.illustration.src.startsWith('data:image/webp;base64,'))return '';
  const text=episode[lang];
  // The app's text escaper leaves quotes alone; attributes need their own serialization.
  const attribute=value=>String(value).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  return `<article class="advent-story" data-advent-story-day="${day}" lang="${lang}"><h3>${escape(data.title[lang])}</h3><h4>${escape(text.title)}</h4><img src="${attribute(episode.illustration.src)}" alt="${attribute(episode.illustration.alt[lang])}"><div data-advent-story-text>${text.paragraphs.map(p=>`<p>${escape(p)}</p>`).join('')}</div><p class="advent-story-credit">${escape(data.credit[lang])}</p></article>`;
}
