const scroll = new LocomotiveScroll({
    el: document.querySelector('.main'),
    smooth: true
});

let timeout;

function firstPageAnim(){
    let t1 = gsap.timeline();

    t1.from("nav", {
        y: -10,                
        opacity: 0,
        duration: 1.5,
        ease: "expo.inOut" 
    });

    t1.to(".boundingelem", {
        y: 0,                
        duration: 1,
        ease: "expo.outIn",
        stagger: .1,
        delay: -1
    });

     t1.from(".third-heading", {
        delay: -1,      
         opacity: 0,
         duration: 1.5,
         ease: "expo.inOut",
         stagger: .2
     });
}


function circleMouseFollower(xscale,yscale) {
    window.addEventListener("mousemove", function (dets) {
        document.querySelector(".minicircle").style.transform = 
            `translate(${dets.clientX}px, ${dets.clientY}px) scale(${xscale}, ${yscale})`;
    });
}

function circleScaling(){

    let xscale = 1;
    let yscale = 1;
    let xprev =0;
    let yprev = 0;

    window.addEventListener("mousemove", function(dets){
        this.clearTimeout(timeout);
        let xdiff = dets.clientX - xprev;
        let ydiff = dets.clientY - yprev;
        xprev = dets.clientX;
        yprev = dets.clientY;

        xscale= gsap.utils.clamp(.8,1.2,xdiff);
        yscale= gsap.utils.clamp(.8,1.2,ydiff);
        // console.log(xscale,yscale);

        circleMouseFollower(xscale,yscale);

        timeout = this.setTimeout(function(){
            document.querySelector(".minicircle").style.transform = 
            `translate(${dets.clientX}px, ${dets.clientY}px) scale(1,1)`;
        },100)
    })

}


// .......Or i can do that both in one step like this in the below example.....
// function circleFollower() {
//     let xscale = 1;
//     let yscale = 1;
//     let xprev = 0;
//     let yprev = 0;

//     window.addEventListener("mousemove", function (dets) {
//         // calculate difference
//         let xdiff = dets.clientX - xprev;
//         let ydiff = dets.clientY - yprev;
//         xprev = dets.clientX;
//         yprev = dets.clientY;

//         // clamp scale
//         xscale = gsap.utils.clamp(0.8, 1.2, xdiff);
//         yscale = gsap.utils.clamp(0.8, 1.2, ydiff);

//         // apply transform
//         document.querySelector(".minicircle").style.transform =
//             `translate(${dets.clientX}px, ${dets.clientY}px) scale(${xscale}, ${yscale})`;
//     });
// }

// circleFollower(); // call it

document.querySelectorAll(".elems").forEach(function (elem) {
  var rotate = 0;
  var diffrot = 0;

  elem.addEventListener("mouseleave", function (dets) {
    gsap.to(elem.querySelector("img"), {
      opacity: 0,
      ease: Power3,
      duration: 0.5,
    });
  });

  elem.addEventListener("mousemove", function (dets) {
    var diff = dets.clientY - elem.getBoundingClientRect().top;
    diffrot = dets.clientX - rotate;
    rotate = dets.clientX;
    gsap.to(elem.querySelector("img"), {
      opacity: 1,
      ease: Power3,
      top: diff,
      left: dets.clientX,
      rotate: gsap.utils.clamp(-20, 20, diffrot * 0.5),
    });
  });
});


circleScaling();
circleMouseFollower();
firstPageAnim();
