const form = document.getElementById("applyForm");

if(form){

form.addEventListener("submit",async(e)=>{

 e.preventDefault();

 const data={
 roblox:document.getElementById("roblox").value,
 discord:document.getElementById("discord").value,
 tugas:document.getElementById("tugas").value,
 teguran:document.getElementById("teguran").value,
 alasan:document.getElementById("alasan").value,
 role:document.getElementById("role").value
 }

 await fetch("https://discord.com/api/webhooks/1479544499423416320/Kgn_B-XD-ja9H9Md0KA7vhrZgZH1Xfqp1yis6VsKq6x61JoXyRPGUItSyYZS7XqGwHWR",{
 method:"POST",
 headers:{"Content-Type":"application/json"},
 body:JSON.stringify({
 content:`\nPENDAFTAR BARU MSTBRN\nRoblox: ${data.roblox}\nDiscord: ${data.discord}\nRole: ${data.role}\nYakin Tugas: ${data.tugas}\nSiap Teguran: ${data.teguran}\nAlasan: ${data.alasan}`
 })
 });

 alert("Form berhasil dikirim!");

 form.reset();

});
}