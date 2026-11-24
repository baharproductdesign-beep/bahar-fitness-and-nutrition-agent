"use client";
import { useEffect, useState } from "react";
import styles from "./motion-demo.module.css";

const scenes = [
  { title: "Choose with context", text: "Carry the exercise name and planned sets and reps into the log, without re-entering them." },
  { title: "Record actual effort", text: "Keep previous performance in view. Enter the actual weight and effort, rather than assuming an increase." },
  { title: "Close the feedback loop", text: "See the recorded session arrive in history with a clear confirmation. The next decision stays with the user." },
];

export default function MotionDemo() {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      if (step === 2) setPlaying(false);
      else setStep(step + 1);
    }, 3000);
    return () => window.clearTimeout(timer);
  }, [playing, step]);
  function play() { setStep(0); setPlaying(true); }
  function choose(index: number) { setPlaying(false); setStep(index); }
  return (
    <section id="product-demo" className={styles.demo} aria-labelledby="motion-title">
      <div className={styles.intro}>
        <p className={styles.kicker}>INTERACTIVE PRODUCT DEMO · SAMPLE DATA</p>
        <h2 id="motion-title">From plan<br/>to progress.</h2>
        <p>See how a workout becomes a recorded session, with a clear handoff and no guesswork. This demonstration never changes your personal logs.</p>
        <div className={styles.controls}>
          <button type="button" onClick={playing ? () => setPlaying(false) : play}>{playing ? "Pause" : "▶ Play sequence"}</button>
          <button type="button" onClick={() => choose((step + 1) % 3)}>Next step →</button>
        </div>
        <div className={styles.steps} aria-label="Demo steps">
          {scenes.map((scene, i) => <button type="button" key={scene.title} aria-pressed={step === i} onClick={() => choose(i)}><span>0{i+1}</span><span>{scene.title}</span></button>)}
        </div>
        <p className={styles.explanation}>{scenes[step].text}</p>
        <a href="#workouts">Explore the actual workout plan ↓</a>
      </div>
      <div className={styles.stage}>
        <div className={styles.stageTop}><span>BF / TRAINING</span><span>DEMO MODE</span></div>
        <div className={styles.progress} aria-hidden="true">{scenes.map((_,i) => <span key={i} data-active={i <= step}/>)}</div>
        <div className={styles.window}>
          <div className={styles.context}><span>MONDAY · LOWER BODY</span><span>01 / 04</span></div>
          <div className={styles.exercise}><img src="/workouts/leg-press-start-finish.png" alt="Leg press start and finish positions"/><div><span>STRENGTH</span><h3>Leg press</h3><p>3 × 10–12 reps · RPE 6–7</p></div></div>
          <div className={styles.handoff} data-step={step}><span>↓</span> {step === 0 ? "Log this exercise" : "Plan details carried into log"} </div>
          <div className={styles.panel} key={step}>
            {step === 0 ? <><p className={styles.label}>UP NEXT</p><h3>Ready when you are.</h3><p>Open the exercise log to record your session.</p><button type="button" onClick={() => choose(1)}>Log this exercise →</button></> : step === 1 ? <><p className={styles.label}>SESSION LOG · SAMPLE</p><h3>Leg press</h3><p className={styles.previous}>Previous: 3 × 10 · 45 lb · RPE 7</p><div className={styles.metrics}>{[["Sets","3"],["Reps","12"],["Weight","45 lb"],["Effort","7/10"]].map(([label,value])=><div key={label}><span>{label}</span><strong>{value}</strong></div>)}</div><button type="button" onClick={() => choose(2)}>Save sample entry →</button></> : <><p className={styles.label}>EXERCISE HISTORY · SAMPLE</p><div className={styles.saved}><span aria-hidden="true">✓</span><div><h3>Session recorded</h3><p>Leg press · 3 × 12 · 45 lb · RPE 7</p></div></div><div className={styles.compare}><span>Previous session <b>30 reps</b></span><i style={{width:"83.33%"}}/><span>Recorded session <b>36 reps</b></span><i style={{width:"100%"}}/></div><p className={styles.previous}>Review form and recovery before changing load.</p><button type="button" onClick={play}>Replay sequence ↻</button></>}
          </div>
        </div>
        <div className={styles.stageBottom}><span>WORKOUT → LOG → HISTORY</span><span>0{step+1} / 03</span></div>
        <p className={styles.sr} role="status">{scenes[step].title}. {scenes[step].text}</p>
      </div>
    </section>
  );
}
