
let data=[];
let current=[];

async function loadRound() {
let round=document.getElementById("round").value;
let res=await fetch("data/"+round+".json");
data=await res.json();
}

function getChance(rank, close) {
if(rank<=close*0.7) return ["SAFE","safe"];
if(rank<=close) return ["MODERATE","mod"];
return ["DREAM","dream"];
}

async function predict() {
await loadRound();
let rank=parseInt(document.getElementById("rank").value);
let v=parseFloat(document.getElementById("variation").value)/100;
let low=Math.floor(rank*(1-v));

let results=data.filter(x=>x["Closing Rank"]>=low);
results.sort((a,b)=>a["Closing Rank"]-b["Closing Rank"]);

let html="";
results.forEach(x=>{
let c=getChance(rank,x["Closing Rank"]);
html+=`<tr>
<td>${x.Institute}</td>
<td>${x["Academic Program Name"]}</td>
<td>${x["Closing Rank"]}</td>
<td class="${c[1]}">${c[0]}</td>
</tr>`;
});
document.getElementById("results").innerHTML=html;
}
