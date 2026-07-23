let inp1 = document.getElementById('inp1');
let inp2 = document.getElementById('inp2');
let inp3 = document.getElementById('inp3');
let inp4 = document.getElementById('inp4');
let inp5 = document.getElementById('inp5');
let inp6 = document.getElementById('inp6');
let inp7 = document.getElementById('inp7');
let inp8 = document.getElementById('inp8')
let btn = document.getElementById('btn');
let h3 = document.getElementById('h3');
let span1 = document.getElementById('span1');
let span2 = document.getElementById('span2');
let span3 = document.getElementById('span3');
let span4 = document.getElementById('span4');
let span5 = document.getElementById('span5');
let span6 = document.getElementById('span6');
let clear = document.getElementById('clear');
btn.onclick = function(){
    if(inp1.value === ""){h3.innerText = 'Please Enter the agreed-upon total monthly salary'; return;}
    if(inp2.value === ""){h3.innerText = 'Please Enter expected annual bonuses'; return;}
    if(inp3.value === ""){h3.innerText = 'Please Enter the companys contribution to the retirement fund'; return;}
    if(inp4.value === ""){h3.innerText = 'Please Enter the Health Insurance'; return;}
    if(inp5.value === ""){h3.innerText = 'Please Enter the development tools'; return;}
    if(inp6.value === ""){h3.innerText = 'Please Enter Number of annual leave days'; return;}
    if(inp7.value === ""){h3.innerText = 'Please Enter Public holidays'; return;}
    if(inp8.value === ""){h3.innerText = 'Please Enter Number of daily working hours';return;}
    acount();
    inp1.style.display = 'none';
    inp2.style.display = 'none';
    inp3.style.display = 'none';
    inp4.style.display = 'none';
    inp5.style.display = 'none';
    inp6.style.display = 'none';
    inp7.style.display = 'none';
    inp8.style.display = 'none';
    btn.style.display = 'none';
    clear.style.display = 'inline';

}
function acount(){
    let annualsalary = Number(inp1.value) * 12;
    console.log("الراتب السنوي:", annualsalary);
    let annualBonus = Number(inp2.value);
    let AnnualRetirement = (Number(inp3.value) / 100) * annualsalary;
    console.log("التقاعد السنوي:", AnnualRetirement);
    let Annualhealthinsurance = Number(inp4.value) * 12;
    let Annualdevelopmenttools = Number(inp5.value);
    let totalAnnualBenefits = AnnualRetirement + Annualhealthinsurance + Annualdevelopmenttools;
    console.log("إجمالي المزايا السنوية:", totalAnnualBenefits);
    let totalCTC = annualsalary + annualBonus + totalAnnualBenefits;
    console.log("التكلفة الكلية السنوية (Total CTC):", totalCTC);
    let workinghours =  365 - (Number(inp6.value) + Number(inp7.value)) ;
    console.log('working hours: ' + workinghours)
    let Costperhour = totalCTC / workinghours;
    console.log(Costperhour)
    span1.innerText = "Annual salary: " +Math.round(annualsalary);
    span2.innerText = "Annual retirement: " +Math.round(AnnualRetirement);
    span3.innerText = 'Total annual benefits: ' +Math.round(totalAnnualBenefits);
    span4.innerText = 'Total annual cost: ' + Math.round(totalCTC);
    span5.innerText = 'Number of working hours: ' + Math.round(workinghours);
    span6.innerText = 'Cost per hour: ' + Math.round(Costperhour);
}
clear.onclick = function(){
    inp1.value = '';
    inp2.value = '';
    inp3.value = '';
    inp4.value = '';
    inp5.value = '';
    inp6.value = '';
    inp7.value = '';
    inp8.value = '';
    inp1.style.display = 'inline';
    inp2.style.display = 'inline';
    inp3.style.display = 'inline';
    inp4.style.display = 'inline';
    inp5.style.display = 'inline';
    inp6.style.display = 'inline';
    inp7.style.display = 'inline';
    inp8.style.display = 'inline';
    btn.style.display = 'inline';
    clear.style.display = 'none';
    span1.innerText = "";
    span2.innerText = "";
    span3.innerText = "";
    span4.innerText = "";
    span5.innerText = "";
    span6.innerText = "";
    console.clear();
}