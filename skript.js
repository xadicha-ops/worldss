
async function lookupWord(){
 const q=$('lookup').value.trim();
 const lang=$('language').value;
 const box=$('dictionaryResult');

 if(!q)return toast('Type a word first!');

 if($('source').value==='all'){
  const found=words.filter(w=>
   w.word.toLowerCase().includes(q.toLowerCase()) ||
   w.meaning.toLowerCase().includes(q.toLowerCase())
  );

  box.innerHTML=found.length
   ?found.map(w=>`<div class="panel">
      <h3>${escapeHTML(w.word)}</h3>
      <p>${escapeHTML(w.meaning)}</p>
     </div>`).join('')
   :'<p class="muted">Word not found in your vocabulary.</p>';
  return;
 }

 box.textContent='Searching online...';

 try{
  const url='https://api.mymemory.translated.net/get?q='+
    encodeURIComponent(q)+'&langpair=en|'+encodeURIComponent(lang);

  const response=await fetch(url);
  if(!response.ok)throw Error('Network error');

  const data=await response.json();
  const translation=data.responseData?.translatedText;

  if(!translation)throw Error('Translation unavailable');

  box.innerHTML=`
   <div class="panel">
    <span class="badge">ONLINE TRANSLATION</span>
    <h2>${escapeHTML(q)}</h2>
    <h3>${escapeHTML(translation)}</h3>
    <button class="btn" id="saveOnline">＋ Save word</button>
   </div>`;

  $('saveOnline').onclick=()=>{
   if(words.some(w=>w.word.toLowerCase()===q.toLowerCase()))
    return toast('Already saved!');

   words.push({
    word:q,
    meaning:translation,
    language:lang,
    category:'Imported'
   });

   save();
   update();
   toast('Word saved! 🎉');
  };

 }catch(error){
  box.textContent='Translation unavailable. Check your internet connection or try another word.';
 }
}
