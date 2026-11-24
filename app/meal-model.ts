// Small corpus-fitted retrieval model: no generative API, no personal data.
export type Recipe = {name:string; serving:string; method:string; p:number; cal:number; image:string};
const stop = new Set(["i","a","an","the","with","want","have","some","for","to","and","me","can","make","what","is","of","my","please","something","would","like","do","eat"]);
const tokens = (s:string) => (s.toLowerCase().match(/[a-z]+/g) || []).filter(x=>!stop.has(x)).map(x=>x.length>4&&x.endsWith("s")?x.slice(0,-1):x);
const unsupported = /\b(allerg(?:y|ic|ies|en)|intoleran\w*|avoid|without|free|no|not|never|exclude|vegan|vegetarian|halal|kosher|diabet\w*|pregnan\w*|celiac|keto|low|high|under|over|less|more|quick|fast|minute\w*)\b|\d/i;
export function matchMeals(query:string, recipes:Recipe[]) {
  if(!query.trim() || unsupported.test(query)) return [];
  const docs=recipes.map(r=>tokens(r.name+" "+r.serving));
  const vocab=new Set(docs.flat());
  const idf=(t:string)=>Math.log((docs.length+1)/(1+docs.filter(d=>d.includes(t)).length))+1;
  const q=[...new Set(tokens(query))];
  if(!q.length || q.some(t=>!vocab.has(t))) return [];
  const weight=(d:string[],t:string)=>d.filter(x=>x===t).length*idf(t);
  const norm=(d:string[])=>Math.sqrt([...new Set(d)].reduce((s,t)=>s+weight(d,t)**2,0));
  return recipes.map((recipe,i)=>{
    const d=docs[i];const matched=q.filter(t=>d.includes(t));
    const score=q.reduce((s,t)=>s+weight(q,t)*weight(d,t),0)/(norm(q)*norm(d)||1);
    return {recipe,matched,score};
  }).filter(r=>r.matched.length===q.length&&r.score>0).sort((a,b)=>b.score-a.score).slice(0,3);
}
