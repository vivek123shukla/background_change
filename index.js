let color=["red","green","yellow","brown","pink","aqua"];
let boxs=document.querySelectorAll('.box');
 boxs.forEach((box,i)=>{
    box.addEventListener('click',()=>{
     document.body.style.backgroundColor=color[i];
    })
 })