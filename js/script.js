function showMessage(){
    alert("Terima kasih telah mengunjungi profil saya!");
}

// Animasi saat scroll

window.addEventListener("scroll", () => {

    const cards =
    document.querySelectorAll(".card");

    cards.forEach(card => {

        const top =
        card.getBoundingClientRect().top;

        if(top < window.innerHeight - 100){
            card.classList.add("show");
        }

    });

});

const data = {

    hardskills: {

        title: "Hard Skills",

        items: [
            {
                name: "Programming",
                description: "Saya dalam tahap belajar dalam meningkatkan keahlian pemrograman saya, walaupun begitu saya memiliki pengalaman dalam bidang pemrograman baik dalam frontend, backend, maupun database. Ada beberapa bahasa, database dan framework yang sudah saya pelajari seperti HTML, CSS, JavaScript, TypeScript, PHP, MySQL, Laravel, dan Elysiajs. Sudah banyak project yang saya kerjakan baik itu project pribadi maupun project magang, dengan berbagai macam jenis project seperti website, dan sistem informasi."
            },
            {
                name: "Cooking",
                description: "Saya memiliki hobi dan kemampuan dalam memasak berbagai macam hidangan, baik makanan tradisional maupun internasional. Saya juga suka melakukan percobaan dalam rasa dan bahan untuk mendapatkan hasil baru yang nikmat untuk disajikan. Walapun mungkin saya hanya memiliki basic dalam memasak, saya berniat untuk terus mengembangkannya dengan belajar dari berbagai sumber, mencoba resep baru, serta berlatih secara konsisten untuk meningkatkan keterampilan memasak saya."
            },
            {
                name: "Desain Grafis",
                description: "Saya memiliki minat dalam menggambar sejak kecil, dan terus mengembangkan kemampuan saya dalam bidang desain grafis. Walaupun mungkin kurang berpengalaman menggunakan software desain, saya memiliki dasar dalam prinsip desain, komposisi, dan kreativitas visual. Saya berencana untuk terus belajar dan berlatih dalam menggunakan berbagai alat desain grafis seperti Adobe Photoshop, Illustrator, atau software desain lainnya untuk meningkatkan kemampuan saya dalam menciptakan karya visual yang menarik dan berkualitas."
            }
        ]
    },

    softskills: {

        title: "Soft Skills",

        items: [
            {
                name: "Kolaborasi dan kerja sama tim",
                description: "saya percaya bahwa sebuah pekerjaan akan lebih mudah dan maksimal ketika dikerjakan bersama. Saya belajar untuk saling membantu, bertukar ide, dan menghargai pendapat orang lain agar tujuan yang ingin dicapai dapat terlaksana dengan baik."
            },
            {
                name: "Empati dan komunikasi efektif",
                description: "komunikasi yang baik sangat penting dalam kehidupan sehari-hari maupun dunia kerja. Dengan mendengarkan dan memahami orang lain, saya dapat menjalin hubungan yang lebih baik serta mengurangi kesalahpahaman saat bekerja sama dalam tim atau berinteraksi dengan orang lain."
            },
            {
                name: "Manajemen waktu dan organisasi",
                description: "saya ingin setiap tugas dapat diselesaikan dengan teratur dan tepat waktu. Kemampuan ini membantu saya menentukan prioritas pekerjaan sehingga kegiatan maupun aktivitas lainnya dapat berjalan lebih seimbang dan terorganisir."
            },
            {
                name: "Problem solving",
                description: "saya suka mencari solusi ketika menghadapi tantangan atau kendala. Masalah adalah hal yang sering ditemui, sehingga kemampuan untuk berpikir logis dan mencari jalan keluar menjadi salah satu kemampuan yang terus saya kembangkan."
            },
            {
                name: "Fleksibilitas dan adaptasi",
                description: "saya menyadari bahwa perubahan adalah hal yang tidak bisa dihindari. Saya berusaha untuk terbuka terhadap hal-hal baru, belajar dari pengalaman, dan menyesuaikan diri dengan lingkungan maupun tantangan yang berbeda."
            },
            {
                name: "Rasa ingin tahu dan pembelajaran berkelanjutan",
                description: "saya memiliki ketertarikan untuk terus belajar dan mencoba hal-hal baru. Saya senang mengeksplorasi berbagai hal yang menarik perhatian saya. Bagi saya, belajar adalah proses yang tidak pernah berhenti dan menjadi langkah penting untuk mencapai tujuan serta impian di masa depan."
            }
        ]
    },

    hobby: {

        title: "Hobby",

        items: [
        ]
    }
};

function openModal(type){

    const modal =
        document.getElementById("overlay");

    document.getElementById("modalTitle")
        .innerHTML = data[type].title;

    let html = "";

    data[type].items.forEach(item => {
        html += `
            <button class="skill-btn" onclick="showDetail('${item.name}', \'${item.description}\')">
                ${item.name}
            </button>
        `;
    });

    document.getElementById("modalContent")
        .innerHTML = html;

    modal.classList.add("active");
}

function showDetail(title, description){

    document.getElementById("detailTitle")
        .innerHTML = title;

    document.getElementById("detailDescription")
        .innerHTML = description;

    document.getElementById("detailOverlay")
        .classList.add("active");
}

function closeDetailModal(){

    document.getElementById("detailOverlay")
        .classList.remove("active");
}

function closeModal(){

    document
        .getElementById("overlay")
        .classList.remove("active");
}