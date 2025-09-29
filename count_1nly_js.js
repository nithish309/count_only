const btn=document.createElement("button");

btn.innerText="Press me for counting....🫠";
btn.style.fontSize="30px";
btn.style.padding="10px 20px";
btn.style.backgroundColor="aqua";
btn.style.borderRadius="10px";
btn.style.cursor="pointer";
btn.style.margin="15px";
btn.style.border="2px solid black";
btn.style.boxShadow="2px 2px 5px grey";
btn.style.color="black";
// btn.style.fontStyle="italic";

let c=0;

const div=document.createElement("h1");

// btn.addEventListener("click",()=>{
//     c++;
//     div.innerText=c;
// },false);
btn.addEventListener("mouseover",function(){
    btn.style.transform="scale(1.1)";
    btn.style.backgroundColor="peachpuff";
    btn.innerText="Don't play with me....🫡";
});
btn.addEventListener("mouseout",function(){
    btn.style.transform="scale(1)";
    btn.innerText="Press me for counting....🫠";

    btn.style.backgroundColor="aqua";
});
btn.addEventListener("click",function(){
    btn.style.backgroundColor="pink";
    btn.innerText="Don't touch me....🫣";
    c++;
    div.innerText=c;
});


document.body.appendChild(btn); 
document.body.appendChild(div);
