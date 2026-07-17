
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
setInterval(() => {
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
    }else if(innerWidth <= 480) {
        imgsPro.scrollLeft += 170
    } else if(innerWidth <= 768){
        imgsPro.scrollLeft += 245
    } 
}
function prev() {
    imgsPro.scrollLeft -= 300

}
imgsPro.addEventListener("scroll", afficherBtnScroll)

let nav = document.getElementById("nav");

function toggleMenu(){
    nav.classList.toggle("show");
}
document.querySelectorAll("#nav a").forEach(link => {
    console.log(link)
    link.onclick = () => {

        nav.classList.remove("show");

    }

});