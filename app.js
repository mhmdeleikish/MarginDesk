
'use strict';
const $ = id => document.getElementById(id);
const num = id => Number($(id).value);
const stats = entries => '<div class="stats">' + entries.map(([k,v]) =>
  '<div><small>'+k+'</small><strong>'+v+'</strong></div>').join('')+'</div>';
const table = (heads, rows) => '<div class="scroll"><table><thead><tr>'+
  heads.map(h=>'<th>'+h+'</th>').join('')+'</tr></thead><tbody>'+
  rows.map(row=>'<tr>'+row.map(c=>'<td>'+c+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
function refresh() {
  $('error').textContent='';
  try { render(); }
  catch(e) { $('result').replaceChildren(); $('error').textContent=e.message; }
}

function calculate(q,c,p,s,f){
  const unit=p-c-s;
  return {unit,profit:q*unit-f,revenue:q*p,even:unit>0?Math.ceil(f/unit):f===0?0:null};
}
const money=v=>(v/1000).toFixed(3);
function render(){
  const ids=['qty','cost','price','ship','fixed'];
  $('csv').disabled=true;
  if(ids.some(id=>!/^\d+(\.\d{1,3})?$/.test($(id).value)||num(id)>100000)||!Number.isInteger(num('qty')))
    throw Error('Use 0–100,000, whole units and at most three decimal places for JOD.');
  const [q,c,p,s,f]=ids.map((id,i)=>Math.round(num(id)*(i?1000:1)));
  const {profit,revenue,unit,even}=calculate(q,c,p,s,f);
  const volumes=[...new Set([0,Math.floor(q/2),q,Math.ceil(q*1.5),Math.max(10,q*2)])];
  const rows=volumes.map(v=>[v,money(v*p),money(v*(c+s)+f),money(v*unit-f)]);
  const headers=['Units','Revenue','Costs','Profit'];
  const scale=Math.max(1,revenue,q*(c+s)+f);
  const bar=(label,value,color)=>'<div class="row"><small>'+label+'</small><b>'+money(value)+'</b></div><div style="background:#eff1ec;border-radius:10px;margin:4px 0 12px"><div style="border-radius:10px;height:13px;background:'+color+';width:'+100*value/scale+'%"></div></div>';
  $('result').innerHTML='<h2>Monthly outlook · JOD</h2>'+stats([['Profit',money(profit)],['Unit contribution',money(unit)],['Break-even units',even??'Unreachable']])+
    bar('Sales',revenue,'#086859')+bar('Total costs',q*(c+s)+f,'#bf6c30')+
    '<h2>Volume scenarios</h2>'+table(headers,rows)+'<small>Illustrative prices · Excludes taxes, returns and unpaid invoices.</small>';
  $('csv').disabled=false;
  $('csv').onclick=()=>{
    const a=document.createElement('a');
    a.href=URL.createObjectURL(new Blob([[headers,...rows].map(r=>r.join(',')).join('\r\n')],{type:'text/csv'}));
    a.download='volume-scenarios.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
  };
}
document.querySelector('aside').oninput=refresh;

refresh();
