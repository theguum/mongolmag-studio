const tj=require('topojson-client'),fs=require('fs');
const conv=f=>{const t=require('world-atlas/'+f);return tj.feature(t,t.objects.countries).features.map(x=>({type:'Feature',id:x.id,properties:{name:x.properties.name},geometry:x.geometry}))};
const r=a=>JSON.stringify(a,(k,v)=>typeof v==='number'?Math.round(v*100)/100:v);
fs.writeFileSync('geo.js',`window.C110=${r(conv('countries-110m.json'))};window.C50=${r(conv('countries-50m.json'))};`);
console.log(fs.statSync('geo.js').size);
