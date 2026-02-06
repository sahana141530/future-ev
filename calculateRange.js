//const button=document.getElementById("btn");
//const info=document.getElementById("message");

//button.addEventListener("click",function(){
    //info.innerText="button was clicked";
//});

//const input=document.getElementById("nameinput");
//const output=document.getElementById("output");

//nameinput.addEventListener("input",function(){
  //  output.innerText="hello,"+nameinput.value+"!";
//});


const batterypercent=document.getElementById("batteryinput");
const estimatedRange=document.getElementById("estimatedRange");
const calculationBtn=document.getElementById("calculationBtn");




function getestimatedRange(batterypercent){
    if(batterypercent<0){
        return 0;
    }
    if(batterypercent>100){
        return 400;
    }
    return batterypercent * 4;
}

calculationBtn.addEventListener("click",function(){
    const batteryvalue=batterypercent.value;
    if(batteryvalue===""){
        estimatedRange.textContent="please enter a battery percentage value.";
        return;
    }
    const range=getestimatedRange(batteryvalue);
    estimatedRange.textContent="estimated Range: " + range + " km";
});