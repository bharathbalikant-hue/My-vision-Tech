function login(){
 let us= document.getElementById("username").value 
 let ps= document.getElementById("PASSWORD").value 
 
 if(us===""||ps===""){
    alert("please enter details")
    return
 }
 const usps={
    7032127395:"5687",
    9182850456:"2811",
    6301424898:"4209",
    7093677545:"2802",
    9391430129:"1209"
}
if(us  in usps){
   if(usps[us]===ps){
    window.location.href="home.html";
   }
   else{
       document.getElementById("error").innerHTML="wrong password"
   }
     
}
else{
   document.getElementById("error").innerHTML="invalid username"
}
}