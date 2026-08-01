const foto = [
    "IMG-20260704-WA0017.jpg",
    "IMG-20260704-WA0018.jpg",
    "IMG-20260704-WA0019.jpg",
    "IMG-20260704-WA0020.jpg"
];

let nomor = 0;

function mulai(){

    const musik = document.getElementById("musik");
    musik.play();

  document.getElementById("welcome").classList.add("hidden");
  document.getElementById("amplop").classList.remove("hidden");

}

function bukaSurat(){

  confetti({

    particleCount:250,

    spread:170,

    startVelocity:45,

    origin:{y:0.7},

    colors:[
      "#ff69b4",
      "#ffc0cb",
      "#ffffff",
      "#ffd700"
]

});

  document.getElementById("amplop").classList.add("hidden");

  const surat=document.getElementById("surat");

  surat.classList.remove("hidden");

  surat.classList.add("zoom");

}

function mulaiSlide(){

  document.getElementById("surat").classList.add("hidden");

  document.getElementById("foto").classList.remove("hidden");

let gambar=document.getElementById("gambar");

  nomor=0;

  gambar.src=foto[nomor];

let interval=setInterval(function(){

  gambar.style.opacity="0";

setTimeout(function(){

  nomor++;

if(nomor>=foto.length){

clearInterval(interval);
  
  document.getElementById("foto").classList.add("hidden");
  
  document.getElementById("akhir").classList.remove("hidden");

ketikPesan();

return;

}

  gambar.src=foto[nomor];

  gambar.style.opacity="1";

},800);

},2500);

}

function ulang(){

    location.reload();

}

const pesan=`Enjoy Your Special Day Renita. ❤️

Happy Birthday Ya!!

Semoga di umur yang ke-18 ini,
Kamu bisa jadi lebih baik lagi,
Semoga apa yang kamu inginkan cepat tercapai,
Tetap ceria dan bahagia selalu.. AMINN🤍

Once again...

HAPPY BIRTHDAY !! 🎀🧸

🎂✨`;

function ketikPesan(){

let i=0;

let target=document.getElementById("typing");

  target.innerHTML="";

let interval=setInterval(function(){

  target.innerHTML+=pesan.charAt(i);

i++;

if(i>=pesan.length){

clearInterval(interval);

}

},45);

}