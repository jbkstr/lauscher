/** Übungsansicht mit virtuellen Timern und mitgeschriebenem Klang, für Tests von Abläufen rund um die Wiedergabe. */
"use strict";

const { installAudioSpy } = require("./audio-spy.js");

function setupPlayback(t, ctx) {
  const { sb, getLex } = t;
  const state = ctx.resetAppState();
  const timers = ctx.useFakeTimers();
  const dom = ctx.dom();
  dom.el("welcomeOnboarding").classList.add("hidden");
  sb.ensureAudioReady = () => Promise.resolve();
  sb.prepareAudioNonBlocking = () => {};
  const engine = getLex("audioEngine");
  engine.activeTimers = [];
  const spy = installAudioSpy(engine, { now: () => ctx.clock.now() });
  state.currentView = "exercise";
  state.settings.loop = false;
  state.settings.autoAdvance = false;
  return { state, timers, dom, engine, spy };
}

/** Lässt wartende Promises abschließen, ohne die Uhr zu bewegen */
const settle = async () => { for (let i = 0; i < 20; i++) await Promise.resolve(); };

module.exports = { setupPlayback, settle };
