const modal = document.querySelector(".letter-modal");
const cards = document.querySelectorAll(".folder-card");

const content = document.getElementById("letter-content");

const closeBtn = document.getElementById("closeLetter");

const letters = {

miss:{

title:"When you miss me",

body:`
<p>HALOOO DUNIAKUUU. Kalau kamu lagi buka ini, berarti kamu lagi kangen, ya? CIEEEE. Sini aku temenin bentar lewat tulisan ini. 🥺</p>

<p>Aku cuma mau kamu tau… sejauh apa pun jarak kita sekarang, kamu tetap jadi salah satu hal paling nyaman yang aku punya. Makasih ya udah bertahan sejauh ini sama aku, udah sabar, udah tetap milih aku setiap hari. Aku tau ada hari-hari di mana rasanya kita cuma pingin banget pelukan secara langsung. Pingin ngobrol sambil duduk dekat, pegangan tangan, atau cuma diem bareng tanpa harus kepisah layar dan sinyal. Aku juga sering ngerasa gitu, kok. Kita sama, ya? Kalau nanti tiba-tiba kamu sedih atau kesepian, coba inget ini.</p>

<p><em>Di sini ada aku yang sayang banget sama kamu. Yang selalu senang waktu lihat notif dari kamu. Yang diam-diam senyum sendiri baca chat kamu. Yang selalu nyebutin nama kamu di doa-doa kecil sebelum tidur. Dan kalau hari ini terasa berat, pinjam dulu hatiku buat istirahat, ya?</em></p>

<p>Aku mungkin gak selalu bisa ada buat kamu, tapi aku akan selalu coba ada buat kamu, lewat pesan random, lewat “aku kangen kamu!”, atau lewat hal-hal kecil yang semoga bisa bikin kamu ngerasa ditemenin. Jadi kamu boleh kangen jangan sedih yaa, duniaku. Nanti akan ada waktunya kita ketemu, dan semua kangen yang numpuk itu bakal aku ganti jadi peluk paling lama dan hangat.</p>
<p>Aku sayang kamu. Banyak. Selalu. <em>I LOVE YOU THE MOST. 🤍</em></p>
`

},

sad:{

title:"When you're sad",

body:`
<p>HALOOO MANISKUUU. Kalau kamu buka ini, berarti harimu lagi nggak baik-baik aja ya? Sini, duduk dulu bentar sama aku. Walaupun cuma lewat tulisan, aku pengen nemenin kamu sampai perasaan itu pelan-pelan reda. 🌧️</p>

<p>Pertama… kamu boleh capek. Kamu boleh sedih. Kamu boleh merasa dunia lagi berat banget. Jangan maksa diri kamu buat selalu kuat setiap saat, ya? Bahkan orang sebaik dan sehebat kamu juga punya batas. Dan itu gak bikin kamu lemah sedikit pun.</p>

<p>Aku gak tau persis apa yang lagi bikin kamu sedih sekarang, tapi aku harap kamu inget satu hal, kamu nggak sendirian. Ada aku di sini. Yang bakal dengerin cerita kamu, bahkan kalau isinya cuma, <em>“Aku nggak tau kenapa aku sedih.”</em>, yang bakal tetap tinggal walaupun kamu lagi bad mood, ngambek, diem, atau gak seramai biasanya.</p>

<p>Aku harap kamu jangan terlalu keras sama diri sendiri. Kamu udah jalan sejauh ini, udah bertahan selama ini, dan aku bangga banget sama kamu, jauh lebih lebih lebih bangga daripada yang kamu sadar.</p>
<p>Sekarang tarik napas pelan-pelan ya. Minum air. Istirahat kalau perlu. Dan kalau dunia terasa terlalu berisik, pulang aja ke aku sebentar. Aku memang gak bisa langsung peluk kamu sekarang, tapi kalau bisa, aku pasti udah ada di samping kamu sambil bilang, <em>“Udah ya… Sini aku temenin sampai kamu bisa senyum lagi.”</em></p>
<p>Hari buruk gak akan berlangsung selamanya. Dan sampai semuanya membaik, aku akan tetap ada buat kamu. Aku sayang kamu. Bahkan di hari-hari paling beratmu. Terutama di hari-hari itu. 🤍</p>
`

},

sleep:{

title:"When you can't sleep",

body:`
<p>SELAMAAAT MALAAAM, BINTANGKUUU YANG PALING BERSINAR. Kalau kamu lagi baca ini tengah malam sambil susah tidur… sini aku temenin dulu ya. Jangan bengong sendirian terus! 🌟</p>

<p>Aku tau kadang ada malam di mana kepala jadi berisik. Pikiran ke mana-mana, hati jadi lebih sensitif, dan hal kecil tiba-tiba terasa berat. Apalagi kalau aku gak ada di samping kamu buat nemenin langsung, hehehehe.</p>

<p>Tapi sekarang coba pelan-pelan tenang yaa. Bayangin aku lagi ada di samping kamu. Puk puk kepala kamu pelan. Pejamin mata kamu pas aku bilang, <em>“Udah… istirahat ya sayang, kamu udah jadi yang terbaik hari ini.”</em></p>

<p>Aku bangga sama kamu. Sesibuk apa pun harimu, seberat apa pun yang kamu hadapin, kamu masih bertahan sampai malam ini. Dan itu hebat. Sekarang tarik napas pelan ya. Tarik… Buang… Tarik lagi… Buang pelan-pelan… KAYAK YANG PERNAH KAMU KASIH TAU AKUUU HEHEHE. Jangan pikirin semua hal sekaligus malam ini. Dunia bisa nunggu besok. Yang penting sekarang kamu istirahat dulu.</p>

<p>Kalau kamu masih belum bisa tidur, coba inget hal-hal kecil tentang kita, apa aja boleh kok, sayang. Dan juga semua hal yang masih pengen kita jalanin bareng nanti. Aku harap suatu hari nanti aku bisa beneran nemenin kamu tidur. Bukan cuma lewat tulisan kayak gini, tapi langsung meluk kamu sampai kamu ketiduran di samping aku.</p>
<p>Sampai hari itu datang, tolong jaga diri kamu baik-baik ya? Selamat tidur, bintangku. Semoga mimpi kamu hangat. Dan semoga di mimpi itu… ada aku. 🤍</p>
`

},

love:{

title:"When you want to hear me say I love you",

body:`
<p>Aku sayang kamu. Satu dunia, lebih.</p>

<p>Mungkin kamu buka ini karena hari ini kamu lagi butuh diyakinin. Jadi sini aku ulang berkali-kali kalau perlu. Aku sayang kamu. Aku beneran sayang sama kamu.</p>

<p>Aku sayang cara kamu cerita hal-hal kecil ke aku. Aku sayang cara kamu bikin hariku jadi lebih ringan. Aku sayang obrolan kamu, ketawa kamu, cara kamu manggil aku, bahkan sisi kamu yang kadang nyebelin itu (SEDIKIT BANGET KOK). 😭</p>

<p>Dan yang paling aku sayang… adalah fakta kalau di antara banyak orang di dunia ini, aku dipertemukan sama kamu. Kalau suatu hari kamu ngerasa kurang dicintai, baca ini lagi ya. Kamu dicintai sebesar itu sama aku.</p>
<p>Dan yang paling aku sayang… adalah fakta kalau di antara banyak orang di dunia ini, aku dipertemukan sama kamu. Kalau suatu hari kamu ngerasa kurang dicintai, baca ini lagi ya. Kamu dicintai sebesar itu sama aku.</p>
<p>Bukan cuma di hari kamu bahagia. Tapi juga di hari kamu capek. Hari kamu jelek. Hari kamu overthinking. Hari kamu ngerasa nggak cukup. Aku tetap sayang. Aku nggak tau masa depan bakal kayak gimana, tapi sejauh ini… kamu itu rumah paling nyaman yang pernah aku temuin dalam bentuk manusia, atau… angel? Dan lucunya, sampai sekarang aku masih bisa senyum sendiri cuma gara-gara kamu.</p>
<p>Jadi kalau malam ini kamu butuh denger itu sekali lagi… Aku sayang kamu. Aku pilih kamu. Dan aku bersyukur banget punya kamu, homie. 🤍</p>
`

},

hug:{

title:"When you need a hug",

body:`
<p>AYOOO SINI MANA YANG MAU DIPELUK? Sini, sayang.</p>

<p>Aku tau kadang ada hari di mana kamu cuma pingen dipeluk tanpa harus jelasin apa-apa. Hari di mana semuanya terasa capek, berisik, dan hati kamu cuma pengen tenang sebentar. Kalau sekarang aku ada di depan kamu, mungkin aku udah narik kamu pelan ke pelukan aku sambil bilang, <em>“Udah… Gapapa, aku di sini.” Jadi untuk sementara, anggap tulisan ini sebagai peluk dari aku ya? 🥺</em></p>

<p>Peluk yang bilang kalau kamu gak harus kuat terus. Peluk yang bilang kalau kamu boleh istirahat. Peluk yang bilang kalau kamu dicintai lebih banyak daripada yang kamu kira. Aku pengen kamu tau, kamu itu berharga banget. Dan aku harap dunia gak terlalu jahat sama hati selembut kamu.</p>

<p>Kalau hari ini berat, pulang dulu ke aku. Gak perlu buru-buru membaik. Gak perlu pura-pura senyum kalau memang capek. Aku tetap ada. Dan kalau suatu saat nanti kita ketemu, aku janji bakal kasih peluk paling hangat, paling nyaman dan paling lama buat semua rindu yang selama ini cuma bisa dipendam.</p>
<p>Sampai hari itu datang… tolong peluk diri kamu pelan-pelan untuk aku ya? Karena kalau aku bisa, aku pasti udah meluk kamu sekarang juga. Aku sayang kamu, bayi! Sini peluk lagi! 🤍</p>
`

},

smile:{

title:"When you need a smile",

body:`
<p>HEI KAMU. Kalau kamu buka ini, berarti kamu lagi butuh ketawa ya? Oke, tugas aku sekarang adalah jadi badut pribadi kamu sebentar. 🎪</p>

<p>Pertama-tama… coba bayangin aku lagi tengil nggak jelas kayak stiker Seonghyeon itu, cuma buat bikin kamu senyum. Iya, yang malu-maluin itu. Yang kalau dilihat orang mungkin langsung disuruh pulang, atau kamu udah nyeret aku pulang duluan? ATAU KAMU TINGGALIN AKU PURA-PURA GAK KENAL? 😔</p>

<p>TAPI jujur ya… kamu tuh punya bakat bikin aku jadi manusia paling nggak jelas sedunia. Aku bisa senyum cuma gara-gara notif kamu. Aku bisa bengong sambil baca chat kamu berkali-kali. Aku bahkan kadang senyum sendiri kayak orang aneh pas inget tingkah kamu.</p>

<p>OH dan satu lagi, kalau suatu hari kita tinggal bareng, fix rumah kita bakal berisik banget karena banyak ketawa hal gak jelas, ributin makanan, rewel minta peluk dan cium, terus apa lagi yaaa?</p>
<p>Pokoknya sekarang… tolong senyum dikit dong. Aku kangen senyum kamu, tau. Kalau belum ketawa juga, nih aku kasih fakta. Di antara miliaran orang di dunia, aku malah jatuh cinta sama manusia yang lagi baca ini. Lucu nggak tuh nasib aku 😔🤍 AKUUU SUKA DEH SAMA NASIBKU.</p>
<p>Kamu manis kalau ketawa. Dan kalau gak ada alasan buat ketawa hari ini, ketawain aja aku. KETAWAA YANG BANYAAAK, ledekin aja aku, isengin aja, BOLEEEH SEMUAAA. Aku tetap sayang kamu yang banyak kok, angelku. 🤍</p>
`

}

};

cards.forEach(card=>{

    card.addEventListener("click",()=>{

        const key = card.dataset.letter;

        const data = letters[key];

        document.querySelector(".letter h2").innerHTML = data.title;

        content.innerHTML = data.body;

        modal.classList.add("show");

    });

});

closeBtn.addEventListener("click",()=>{

    modal.classList.remove("show");

});

document.querySelector(".overlay")

.addEventListener("click",()=>{

    modal.classList.remove("show");

});

