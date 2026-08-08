import { useState } from 'react';

export default function PanicScreen({ onClose }) {
  const [playing, setPlaying] = useState(true);

  const togglePlay = () => {
    setPlaying((p) => !p);
  };

  return (
    <div className="panic-overlay">
      <div className="panic-doc">
        <h1>Advanced Quantum Mechanics — Problem Set 4</h1>
        <div className="school">
          Empire State University • Department of Physics • Dr. A. Warren
          <br />
          Due: Friday, 11:59 PM EST
        </div>

        <h2>Problem 1 — Wavefunction Normalization</h2>
        <p>
          Consider a particle in a one-dimensional infinite square well of width L. The
          initial wavefunction is given by ψ(x, 0) = A·x·(L − x) for 0 ≤ x ≤ L.
          Determine the normalization constant A and compute the expectation value of
          the Hamiltonian ⟨H⟩.
        </p>
        <div className="eq">ψ(x, 0) = A x (L − x), &nbsp; 0 ≤ x ≤ L</div>

        <h2>Problem 2 — Harmonic Oscillator Raising Operator</h2>
        <p>
          Using the ladder operators â⁺ and â, derive the energy eigenvalues of the
          quantum harmonic oscillator. Show that the ground state satisfies
          â|0⟩ = 0 and verify the commutation relation [â, â⁺] = 1.
        </p>

        <h2>Problem 3 — Time Evolution of a Superposition</h2>
        <p>
          A system is prepared in the state |ψ⟩ = (|0⟩ + |1⟩)/√2 at t = 0. Compute the
          state at time t and find the probability of measuring the system in state
          |1⟩. Comment on the periodicity of the oscillation.
        </p>

        <h2>Problem 4 — Tunneling Through a Barrier</h2>
        <p>
Estimate the transmission probability for an electron of energy E incident on
          a rectangular potential barrier of height V₀ {`>`} E and width a. Use the
          WKB approximation and discuss the dependence on barrier width.
        </p>
        <div className="eq">T ≈ exp(−2κa), &nbsp; κ = √(2m(V₀ − E))/ℏ</div>

        <h2>Problem 5 — Angular Momentum Algebra</h2>
        <p>
          Given the angular momentum operators Ĵₓ, Ĵᵧ, Ĵ_z satisfying the commutation
          relations [Ĵᵢ, Ĵⱼ] = iℏεᵢⱼₖ Ĵₖ, derive the eigenvalues of Ĵ² and Ĵ_z for a
          spin-1/2 system. Sketch the allowed quantum numbers.
        </p>
      </div>

      <div className="panic-player">
        <div className="lp">LO-FI BEATS — STUDY MODE</div>
        <div className="eq-bars">
          {playing ? (
            <>
              <span /><span /><span /><span /><span /><span /><span /><span />
            </>
          ) : (
            <div style={{ fontSize: 12, color: '#777' }}>PAUSED</div>
          )}
        </div>
        <button className="panic-close" onClick={togglePlay}>
          {playing ? '⏸ PAUSE' : '▶ PLAY'}
        </button>
        <button className="panic-close" onClick={onClose} style={{ background: '#c0392b' }}>
          ✕ RESUME OPS
        </button>
      </div>
    </div>
  );
}
