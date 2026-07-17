
function scrAndsec() {
    document.querySelectorAll("section").forEach(section => {
        if (section.getBoundingClientRect().top > -400 && section.getBoundingClientRect().bottom < innerHeight + 500) {
            section.style.opacity = "1"
            document.querySelectorAll("header ul li a").forEach(a => {
                a.classList.remove('active')
            })

            document.getElementsByClassName(section.id)[0].classList.add("active")
        }
    })
}
onscroll = scrAndsec
scrAndsec()
let slider = document.querySelector('.slider')

let imgslider = document.querySelectorAll(".imgslider")
let index = 0
let prevIndex = 0
let dirc = "ltr"
function sliderImg() {
    imgslider.forEach((img, i) => {
        img.style.left = `${(i - index) * 100}%`
    })
}
sliderImg()
setTimeout(() => {
    if (index === imgslider.length - 1) {
        dirc = 'rtl'
    }
    if (index === 0) {
        dirc = "ltr"
    }
    if (dirc === 'ltr') {
        index = (index + 1) % imgslider.length
    } else {
        index = (index - 1) % imgslider.length
    }
    sliderImg()
}, 5000);



function openwatssape() {
    let message = `مرحبًا، أريد طلب خدمة وأرغب في معرفة التفاصيل والأسعار`;
    let numero = "777338446"
    let url = `https://wa.me/${numero}?text=${encodeURIComponent(message)}`;


    window.open(url, "_blank");
}
let btnltr = document.querySelector(".ltr")
let btnrtl = document.querySelector(".rtl")
let imgsPro = document.querySelector(".imgs")

function afficherBtnScroll() {
    if (imgsPro.scrollLeft === 0) {
        btnrtl.style.display = 'none'
    } else {
        btnrtl.style.display = "block"
    }


}
afficherBtnScroll()
function next() {
    if (innerWidth > 768) {
        imgsPro.scrollLeft += 300
    } else if (innerWidth <= 480) {
        imgsPro.scrollLeft += 170
    } else if (innerWidth <= 768) {
        imgsPro.scrollLeft += 245
    }
}
function prev() {
    imgsPro.scrollLeft -= 300

}
imgsPro.addEventListener("scroll", afficherBtnScroll)

let nav = document.getElementById("nav");

function toggleMenu() {
    nav.classList.toggle("show");
}
document.querySelectorAll("#nav a").forEach(link => {
    link.onclick = () => {

        nav.classList.remove("show");

    }

});







// change langue : AR 

function changelange(id) {
    document.body.style.display = "none"

    document.querySelectorAll(".lang-switch button").forEach(btn => {
        btn.classList.remove("langeactive")
    })
    document.getElementById(id).classList.add("langeactive")
    coomitchange()
    if (id === "ara") {
        document.body.style.direction = "rtl"
    } else {
        document.body.style.direction = "ltr"
    }
    setInterval(() => {
        document.body.style.display = "block"
        scrAndsec()
    }, 500)
}

function lange() {
    return document.querySelector(".langeactive").id
}
let langAr = {
    header: {
        h1: "مروى أوشريف",
        link: ["رئيسية", "معرض الأطباق", "لماذا تختاريننا", "التواصل"]
    },
    Home: {
        h1: "مرحبا بكم عند مروى أوشريف",
        h2: "أقدّم لكم الحلويات بجودة عالية ولمسة احترافية، مع اهتمام <br> بأدق التفاصيل لتلبية مختلف المناسبات والاحتفالات.",
        btn: "تواصل معنا"
    },
    project: {
        h1: ": معرض الأطباق"
    },
    whyUs: {
        h1 : "لمذا تختاريننا؟"  ,
        div: [
            `<i class="fa-solid fa-user-chef"></i><span>شيف محترف</span>`,
            `<i class="fa-solid fa-award"></i><span>دبلوم في الطبخ والحلويات</span>`,
            `<i class="fa-solid fa-leaf"></i><span>مكونات طازجة</span>`,
            `<i class="fa-solid fa-star"></i><span>جودة عالية</span>`,
            `<i class="fa-solid fa-utensils"></i><span>تقديم راقٍ</span>`,
            `<i class="fa-solid fa-clock"></i><span>التزام بالمواعيد</span>`,
            `<i class="fa-solid fa-calendar-check"></i><span>لجميع المناسبات</span>`,
            `<i class="fa-solid fa-heart"></i><span>اهتمام بالتفاصيل</span>`
        ]
    },
    contact: {
        h1: "لتواصل أو الاستفسار :",
        span: ["واتساب", "انستغرام", "فاسبوك"]
    },
    footer: {
        h2: 'مروى أوشريف',
        p1: ".حلويات ومأكولات منزلية بجودة عالية ولمسة احترافية",
        p2: "© 2026 جميع الحقوق محفوظة.",
        link: ["رئيسية", "معرض الأطباق", "لماذا تختاريننا", "التواصل"],
    }
}
let langFr = {
    header: {
        h1: "Maroua Ouchrif",
        link: ["Accueil", "Galerie", "Pourquoi nous choisir", "Contact"]
    },
    Home: {
        h1: "Bienvenue chez Maroua Ouchrif",
        h2: "Je vous propose des pâtisseries de haute qualité avec une touche professionnelle, en accordant une attention particulière aux moindres détails pour toutes vos occasions et célébrations.",
        btn: "Nous contacter"
    },
    project: {
        h1: "Galerie des réalisations"
    },
    whyUs: {
        h1 : "Pourquoi nous choisir ?" ,
        div: [
            `<i class="fa-solid fa-user-chef"></i><span>Chef professionnel</span>`,
            `<i class="fa-solid fa-award"></i><span>Diplômé en cuisine et pâtisserie</span>`,
            `<i class="fa-solid fa-leaf"></i><span>Ingrédients frais</span>`,
            `<i class="fa-solid fa-star"></i><span>Haute qualité</span>`,
            `<i class="fa-solid fa-utensils"></i><span>Présentation soignée</span>`,
            `<i class="fa-solid fa-clock"></i><span>Respect des délais</span>`,
            `<i class="fa-solid fa-calendar-check"></i><span>Pour toutes les occasions</span>`,
            `<i class="fa-solid fa-heart"></i><span>Souci du détail</span>`
        ]
    },
    contact: {
        h1: "Contactez-nous :",
        span: ["WhatsApp", "Instagram", "Facebook"]
    },
    footer: {
        h2: "Maroua Ouchrif",
        p1: "Pâtisseries et spécialités faites maison avec une qualité exceptionnelle et une touche professionnelle.",
        p2: "© 2026 Tous droits réservés.",
        link: ["Accueil", "Galerie", "Pourquoi nous choisir", "Contact"]
    }
}

function coomitchange() {
    let langfun = lange() === "ara" ? langAr : langFr
    document.getElementById("header-h1").textContent = `${langfun.header.h1}`
    document.querySelectorAll("#nav li a").forEach((link, i) => {
        link.textContent = `${langfun.header.link[i]}`
    })
    document.querySelector(".text-home h1").textContent = `${langfun.Home.h1}`
    document.querySelector(".text-home h2").innerHTML = `${langfun.Home.h2}`
    document.querySelector(".text-home button").textContent = `${langfun.Home.btn}`
    document.querySelector("#projet h1").textContent = `${langfun.project.h1}`
    document.querySelectorAll(".card").forEach((div, i) => {
        div.innerHTML = `${langfun.whyUs.div[i]}`
    })
    document.querySelector("#why-us h1").textContent = `${langfun.whyUs.h1}`
    document.querySelector("#contact h1").textContent = `${langfun.contact.h1}`
    document.querySelectorAll("#contact h2 span").forEach((spn, i) => {
        spn.textContent = `${langfun.contact.span[i]}`
    })
    document.querySelector("footer h2").textContent = `${langfun.footer.h2}`
    document.querySelectorAll("footer p.p").forEach(p => {
        p.textContent = `${langfun.footer.p1}`
    })
    document.querySelector(".copyright").textContent = `${langfun.footer.p2}`
    document.querySelectorAll(".footer-links a").forEach((link, i) => {
        link.textContent = `${langfun.footer.link[i]}`
    })
}
coomitchange()