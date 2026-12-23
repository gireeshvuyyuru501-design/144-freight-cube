// Freight Cube — supply a fresh state object for each independent stream.
function score(input, s={}) {
  if(input.length!==3 || input.some(x=>!Number.isFinite(x)||Math.abs(x)>1e9||x<0)) throw Error('Check numeric fields and range');
  const [a,b,c]=input;
  
  return [a/240,b*100/90,100*Math.max(a/24000,b/90,c/26)]
}
if(typeof module!=='undefined')module.exports=score
