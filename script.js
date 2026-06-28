// ==========================
// ELEMENT
// ==========================

const cover = document.getElementById("cover");
const envelope = document.getElementById("envelope");

const letterSection = document.getElementById("letterSection");
const cardSection = document.getElementById("cardSection");
const endingSection = document.getElementById("endingSection");

const typing = document.getElementById("typing");

const nextBtn = document.getElementById("nextBtn");
const finishBtn = document.getElementById("finishBtn");

// ==========================
// LETTER CONTENT
// ==========================

const message = `29 June 2026

Hi, Mas.

If you're reading this...

berarti surat kecil ini akhirnya sampai juga ke kamu.

♡

Mungkin sekarang kamu masih berpikir...

kalau besok kita cuma akan jalan seperti biasanya.

Dan...

aku memang sengaja membuatnya terlihat seperti hari biasa.

Karena...

aku ingin ada sedikit kejutan untukmu.

♡

Besok...

aku cuma ingin kita menikmati waktu bersama.

No rush.

No pressure.

Just us.

♡

Thank you...

for always making ordinary days
feel a little more special.

♡

Please...

don't ask too many questions.

Just trust me this time.

See you tomorrow. 🤍`;

let index = 0;
let typingFinished = false;

// ==========================
// TYPEWRITER
// ==========================

function typeWriter(){

    if(index < message.length){

        typing.innerHTML += message.charAt(index);

        index++;

        setTimeout(typeWriter,35);

    }else{

        typingFinished = true;

        nextBtn.style.display="inline-block";

    }

}

// ==========================
// OPEN ENVELOPE
// ==========================

envelope.addEventListener("click",()=>{

    cover.classList.add("fade-out");

    setTimeout(()=>{

        cover.style.display="none";

        letterSection.style.display="flex";

        typeWriter();

    },500);

});

// ==========================
// CONTINUE
// ==========================

nextBtn.style.display="none";

nextBtn.addEventListener("click",()=>{

    if(!typingFinished) return;

    letterSection.classList.add("fade-out");

    setTimeout(()=>{

        letterSection.style.display="none";

        cardSection.style.display="flex";

    },400);

});

// ==========================
// FINISH
// ==========================

finishBtn.addEventListener("click",()=>{

    cardSection.classList.add("fade-out");

    setTimeout(()=>{

        cardSection.style.display="none";

        endingSection.style.display="flex";

    },400);

});

// ==========================
// PREVENT DOUBLE CLICK
// ==========================

document.addEventListener("selectstart",(e)=>{

    e.preventDefault();

});

document.addEventListener("dragstart",(e)=>{

    e.preventDefault();

});