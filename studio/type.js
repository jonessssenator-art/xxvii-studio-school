function setWordmark(isSchool,play){
 const title=document.querySelector('.hero h1')
 title.setAttribute('aria-label',isSchool?'Школа кода':'atm.disign')
 let index=0
 title.replaceChildren(...(isSchool?['школа','кода.']:['atm.','disign']).map(word=>{
  const line=document.createElement('b')
  for(const char of word){
   const cell=document.createElement(char==='.'?'span':'em')
   const glyph=document.createElement('i')
   glyph.textContent=char
   cell.append(glyph);line.append(cell)
   if(play)glyph.animate([
    {transform:'translateY(112%) rotate(9deg) scaleY(.66)'},
    {transform:'translateY(-3%) rotate(-1deg)',offset:.76},
    {transform:'none'}
   ],{duration:790,delay:125+index*54,easing:'cubic-bezier(.22,.74,.19,1)',fill:'backwards'})
   index++
  }
  return line
 }))
}
