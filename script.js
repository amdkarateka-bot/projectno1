var cr=document.querySelector("#cursor");
var cb=document.querySelector("#cursorblur");
document.addEventListener("mousemove",function(det){
    cr.style.left = det.x+"px"
    cr.style.top = det.y+"px"
    cb.style.left = det.x-150+"px"
    cb.style.top = det.y-150+"px"
})

var tl = gsap.timeline()

tl.from("#img", {
    y: -30,
    opacity: 0,
    duration: 0.8,
    delay: 0.1
})

tl.from("h4", {
    y: -30,
    opacity: 0,
    duration: 0.8,
    stagger: 0.3
})

tl.from(".m", {
    y: 20,
    opacity: 0,
    duration: 0.3,
    stagger: 0.3,
    scale: 0.2
})

gsap.to("#nav",{
    backgroundColor:"#080808",
    scrollTrigger:{
    height:"70px",
    duration:0.7,
    trigger:"#nav",
    scroller:"body",
    // markers:true,
    scrub:2,
    start:"top 10%"
    }
})

gsap.to("#main",{
    backgroundColor:"#000",
    scrollTrigger:{
    trigger:"#main",
    scroller:"body",
    // markers:true,
    top:"top 40%",
    top:"end 80%",
    scrub:2
    }
})
