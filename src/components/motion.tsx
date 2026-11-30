'use client'
import {useEffect} from 'react'
export function Motion(){useEffect(()=>{let cleanup:()=>void=()=>{};let cancelled=false;const mq=window.matchMedia('(prefers-reduced-motion: reduce)');if(mq.matches)return
 const start=async()=>{const [{gsap},{ScrollTrigger}]=await Promise.all([import('gsap'),import('gsap/ScrollTrigger')]);if(cancelled||mq.matches)return;gsap.registerPlugin(ScrollTrigger);const mm=gsap.matchMedia()
  const ctx=gsap.context(()=>{
   if(document.querySelector('.hero-stage')){
    // hand control from the CSS failsafe animation to the timeline
    gsap.set('.hero [data-hero]',{animation:'none',autoAlpha:1})
    const tl=gsap.timeline({defaults:{ease:'expo.out'}})
    // from() tweens into the CSS inclination (--tilt differs per breakpoint)
    tl.from('.hero-title',{yPercent:42,rotation:-19,autoAlpha:0,duration:1.7,clearProps:'transform'})
     .fromTo('.hero-figure',{yPercent:9,clipPath:'inset(100% 0% 0% 0%)'},{yPercent:0,clipPath:'inset(0% 0% 0% 0%)',duration:1.5,ease:'power4.out',clearProps:'transform,clipPath'},.3)
     // transform-only motion: no layout shift
     .fromTo('.hero-intro > *',{y:16,autoAlpha:0},{y:0,autoAlpha:1,duration:.85,stagger:.09,ease:'power3.out',clearProps:'transform'},.95)
     .fromTo('.hero-actions > *',{y:16,autoAlpha:0},{y:0,autoAlpha:1,duration:.85,stagger:.08,ease:'power3.out',clearProps:'transform'},'-=.45')
    // extremely subtle scroll parallax, desktop + fine pointer only
    mm.add('(min-width: 1001px) and (pointer: fine)',()=>{gsap.to('.hero-figure-wrap',{yPercent:4,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:.6}})})
   }
   gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach(el=>{gsap.from(el,{y:18,opacity:.6,duration:.55,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 93%',once:true}})})});cleanup=()=>{mm.revert();ctx.revert()}}
 void start();const onChange=()=>{if(mq.matches)cleanup()};mq.addEventListener('change',onChange);return()=>{cancelled=true;mq.removeEventListener('change',onChange);cleanup()}},[]);return null}
