export default function RemoteControl() {
  return (
    <>
      <div id="rc-panel" role="dialog" aria-label="Plane remote">
        <div className="rc-head"><span>🐶 Pup remote</span><button type="button" onClick={() => { window.toggleRC(false); }} aria-label="Close remote">✕</button></div>
        <section><p>Plane mode</p>
          <div className="rc-seg"><button type="button" data-mode="autopilot" onClick={() => { window.cycleFlightMode('autopilot'); }} aria-pressed="true"><b>✈️</b>Autopilot</button><button type="button" data-mode="roam" onClick={() => { window.cycleFlightMode('roam'); }} aria-pressed="false"><b>🎲</b>Free roam</button><button type="button" data-mode="follow" onClick={() => { window.cycleFlightMode('follow'); }} aria-pressed="false"><b>🎯</b>Follow me</button></div>
        </section><section><p>Tricks</p>
          <div className="rc-tricks"><button type="button" onClick={() => { window.triggerBarrelRoll(); }}><b>🌀</b>Roll</button><button type="button" onClick={() => { window.triggerLoopDeLoop(); }}><b>➰</b>Loop</button><button type="button" onClick={() => { window.triggerSkywrite(); }}><b>☁️</b>Write</button><button type="button" onClick={() => { window.triggerAirdrop(); }}><b>🪂</b>Drop</button></div>
        </section><section className="rc-cur"><p>Your cursor</p>
          <div className="rc-seg"><button type="button" data-dog="true" onClick={() => { window.toggleDogCursor(true); }} aria-pressed="true"><b>🐶</b>Dachshund</button><button type="button" data-dog="false" onClick={() => { window.toggleDogCursor(false); }} aria-pressed="false"><b>🖱️</b>Normal</button></div>
        </section>
      </div>
    </>
  );
}
