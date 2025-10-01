gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText);

ScrollSmoother.create({
    wrapper: '#smooth-wrapper',
    content: '#smooth-content',
    smooth: 4,
    effects: true,
})

ScrollTrigger.matchMedia({
    '(min-width: 991px)': function(){
         gsap.to('#headphone', {
      scrollTrigger: {
        trigger: '#section2',
        start: 'top bottom',
        end: 'center center',
        scrub: true,
      },
      y: '85vh',
      x: '18vw',
      width: '32vw',
      rotate: 90,
      ease: 'power1.inOut',
      immediateRender: false
    });

    gsap.to('#headphone', {
      scrollTrigger: {
        trigger: '#section3',
        start: 'top bottom',
        end: 'bottom bottom',
        scrub: true,
        
      },
      y: '218vh',
      x: '0',
      width: '35vw',
      rotate: 35,
      ease: 'power1.inOut',
      immediateRender: false
    });

    gsap.to('#headphone', {
      scrollTrigger: {
        trigger: '#section4',
        start: 'top bottom',
        end: 'center center',
        scrub: true,
      
      },
      y: '308vh',
      width: '42vw',
      rotate: 0,
      ease: 'power1.inOut',
      immediateRender: false
    });

     gsap.to('#headphone', {
      scrollTrigger: {
        trigger: '#section5',
        start: 'top bottom',
        end: 'center bottom',
        scrub: true,
      },
      y: '680%',
      width: '28vw',
      ease: 'power1.inOut',
      immediateRender: false
    });

    gsap.to('#headphone', {
      scrollTrigger: {
        trigger: '#section5',
        start: 'center bottom',
        end: 'bottom bottom',
        scrub: true,
      },
      y: '1084%',
      width: '300px',
      ease: 'power1.inOut',
      immediateRender: false
    });

    gsap.from('#section2 .content-wrapper',{
        scrollTrigger: {
            trigger: '#section2',
            start: '-50% bottom',
            end: 'center center',
            scrub: true,
      },
      y: '140%',
      ease: 'power1.inOut', 
    })

    gsap.from('#section3 .heading',{
        scrollTrigger: {
            trigger: '#section3',
            start: 'top bottom',
            end: 'center center',
            scrub: true,
      },
      y: '140%',
      ease: 'power1.inOut', 
    })
    gsap.from('#section4 img',{
        scrollTrigger: {
            trigger: '#section4',
            start: 'top bottom',
            end: 'center center',
            scrub: true,
      },
      width: 0,
      opacity: 0,
      rotate: 150,
      ease: 'power1.inOut', 
    })
// btn
    gsap.from("#section5 #price",{
      scrollTrigger:{
        trigger: '#section5',
        start: '20% 30%',
        end: '65% center',
        scrub: true,
      },
      scale: 1.2,
      duration: 2,
      ease: 'power1.in'
    })

    gsap.from('#section6 .content-wrapper',{
        scrollTrigger: {
            trigger: '#section6',
            start: '10% bottom',
            end: 'center center',
            scrub: true,   
      },
      opacity: 0,
      y: '40%',
      duration: 2,
      ease: 'power1.inOut', 
    })

    gsap.from('#section6 img',{
      scrollTrigger:{
        trigger: '#section6',
        start: '10% bottom',
        end: 'center center',
        scrub: true,
      },
      scale: 1.1,
      duration:2,
      ease: 'power.inOut',
    })

    // text animation
    let split = SplitText.create('#section1 .heading',{
        type: 'chars,words,lines',
        mask: 'lines'
    })
    gsap.from(split.chars,{
        yPercent: () => gsap.utils.random(-100, 100),
        rotation: () => gsap.utils.random(-30, 30),
        autoAlpha: 0,  //it is used bcz of its default propertiees of opacity 0 and visiblity also 0 from teh srt and end is visible and opacity 1 we use the autoAlpha bcz even we use teh opacity 0 it is clickable so it sbad for ux experience
        ease: 'back.out(1.5)',
        stagger: {
            amount: 0.5,  //all animate with in 0.5 sec
            from: 'random'//"edges" to center ,"start", "end", "center"
        },
        duration: 1.5
    })

    gsap.from('#headphone ',{
        opacity: 0,
        scale: 0,
        duration: 1,
        delay: 1,
        ease: 'power1.inOut'
    })

    }
})