# Physics Sims

Standalone interactive physics models for classroom demonstrations and independent exploration. The original catalogue has 38 topics. The separate [v3 catalogue](https://shehlit.github.io/physics-sims/v3/index.html) has 66, all with matching teacher lessons and a [curriculum index](CURRICULUM.md). The three older 1D pages remain accessible but unlisted.

## Catalogue

The [catalogue](https://shehlit.github.io/physics-sims/) lists 38 standalone simulations. Choose a course and topic to narrow the list. IB HL includes the SL material. Tags indicate selected learning objectives only; some controls go beyond a particular course.

Each HTML file contains its own scripts and styles. Open the file directly to use it offline. No guided tasks or external libraries are required.

## Syllabus profiles

Select a course in the catalogue to see the focus of each lesson and open its matching view. Share the address of the simulation, including its `?level=` parameter. The same parameter works on the catalogue:

- [0625 Core](https://shehlit.github.io/physics-sims/?level=igcse_core) and [0625 Extended](https://shehlit.github.io/physics-sims/?level=igcse_extended)
- [9702 AS](https://shehlit.github.io/physics-sims/?level=cie_as) and [9702 A2](https://shehlit.github.io/physics-sims/?level=cie_a2) are separate teaching stages. For the complete A Level, use both.
- [IB SL](https://shehlit.github.io/physics-sims/?level=ib_sl) and [IB HL](https://shehlit.github.io/physics-sims/?level=ib_hl)

The syllabus selector restarts the model. Expand the objective for assumptions. Where objectives overlap, courses may use the same model and controls. Full exploration (no level, `full`, or an unsupported level) retains all options. The three original 1D kinematics files remain accessible by direct link only.

The mapping targets selected objectives in [Cambridge 0625, 2026–2028](https://www.cambridgeinternational.org/Images/697209-2026-2028-syllabus.pdf), [Cambridge 9702, 2025–2027](https://www.cambridgeinternational.org/Images/664565-2025-2027-syllabus.pdf) and [IB Physics, first assessment 2025](https://anatolia.edu.gr/images/highschool/IBDP/Physics%20Guide%202025.pdf). These are teaching aids, not complete syllabus coverage or exam-board endorsements.

### Maintaining profiles

Update the course entries in the simulation and the matching path in `courses` in `index.html`. Local codes are C (Core), E (Extended), S (AS), A (A2), L (SL), H (HL) and F (Full). Circular motion uses the long parameter names directly. Check each new link, mode, preset and reset, then switch back to Full exploration. Ensure omitted controls cannot change the selected model through preset loading.

## Developing new simulations

Use **one model per physical phenomenon**, not one copy per examination board. Keep physics calculations, syllabus choices and display modes separate. The original homepage remains the default. The v3 collection and teacher materials are public by URL, not linked from the student homepage and not access-controlled.

### Version and lesson structure

- Keep new v3 work in `<topic>/<slug>-v3.html`. Keep CSS, JS and model data inside the simulation. Do not overwrite an original or republish an older kinematics entry. Update only the relevant catalogue; do not add v3 links to the original homepage.
- Use the approved pilots for examples: Projectile Motion for graphs and trajectory replay, DC Circuits for instrument typography, Wave Superposition for probe measurements, Circular Motion for force vectors and Electromagnetic Induction for linked traces. The original Wave Superposition also covers slits and gratings; the v3 pilot instead focuses on signed displacement.
- For a new v3 entry, provide a real WebP preview under `v3/images/` and maintain the catalogue data in `v3/index.html`. Verify both mode links and the original destination. Set `file: null` in both the catalogue and the teacher lesson when there is no original. Do not point to an unrelated model.
- The separate teacher site lives in `teachers/`. Serve the repository locally with `python3 -m http.server 8000` and visit `/teachers/`. Each object in `teachers/lessons.js` holds shared lesson content under `v3`; `original` overrides fields only where the older version differs. Keep stable paths and append new lesson numbers. For v3-only models, add an availability check before exposing any Original action.
- Include a learning objective, supported levels, concrete settings, prediction vote with three plausible options, observation, correct answer and reasoning, exit question and expected response. Check both versions independently. Keep answers and guided activities outside the student simulation.

### Syllabus and interface standards

1. **Concept:** define a narrow learning objective, assumptions, equations, sign conventions, valid ranges and one likely misconception. Identify at least one reference calculation and one limiting case before writing the interface.
2. **Depth:** plan qualitative, quantitative and advanced treatments where useful. A profile selects relevant controls, terminology and outcomes. It is not a fixed difficulty score. Full exploration retains unrestricted controls.
3. **Display:** Explore prioritises the phenomenon and essential controls; Analyse adds measurements, relationships, graphs or comparisons. Changing display should preserve the physical state and syllabus. Support direct loading with `?level=cie_as&mode=analyse` where applicable.
4. **Usability:** provide reset, sharing, fullscreen, sensible presets and playback controls for time-dependent models. Add step, slow motion, snapshots or probes where appropriate. Restore dependent inputs in order and test the resulting link in a fresh tab.
5. **Presentation:** use British English, italic variables, upright SI symbols, true subscripts and superscripts, consistent precision and legible labels. Keep labels clear of trajectories, circuit wires and arrows. Provide keyboard access, touch targets and cues other than colour. Use readable, formatted code.

### Extending the curriculum

Keep a concept-first catalogue. All 66 v3 simulations have been reviewed for [SPM](https://shehlit.github.io/physics-sims/v3/index.html?level=spm), [STPM](https://shehlit.github.io/physics-sims/v3/index.html?level=stpm) and [Senior UEC](https://shehlit.github.io/physics-sims/v3/index.html?level=uec). Tags identify specific outcomes, not entire chapters. Record the reference, scope and any extension in the model, the catalogue, the teacher lesson’s `outcomes` object and the [curriculum index](CURRICULUM.md). Keep the same level keys in all four places. Do not add v3-only options to the original edition.

All 66 simulations support `depth=auto` (default), `b` (Foundation), `s` (Standard) and `a` (Advanced). Auto shows the syllabus objective at the recommended depth. Foundation prioritises observations and hides separate formula panels where present, not all numerical readings. Advanced foregrounds the extended objective and opens model notes. A manual depth change does not reset the experiment or switch the display mode. It may introduce extension material beyond the selected syllabus. The catalogue passes depth to both display links and simulation share links retain it. The UI is in English.

### Before publishing

- Check units, signs, boundary conditions and conservation laws where applicable. Compare numerical outputs with independent worked values. Document any deliberate approximation.
- Verify all active profiles, mode changes, reset, presets, shared setups, fullscreen and supported playback controls. Check for browser errors, clipped controls, overlapping labels and stale readings.
- Review at 1920 × 1080, 1366 × 768, 1280 × 720, 1024 × 768, 768 × 1024 and 390 × 844. Confirm the teacher key matches the actual controls and the vote.
- Test offline opening of the simulation, catalogue search and links, then inspect the Git diff. Seek approval for major conceptual changes, changes to public navigation or retirement of an existing model. After pushing, verify the published pages.

## Original collection contents

- `measurement/`: vernier, micrometer and uncertainty
- `kinematics/`: 1D constant acceleration, free fall, multi-stage motion and projectile motion
- `fields/`: electric and magnetic forces, particle motion, d.c. motor and gravitational orbits
- `space/`: Hubble’s law and the H–R diagram
- `dynamics/` — resultant force and friction (F = ma), Newton's third law pairs, terminal velocity, momentum and collisions, simple harmonic motion (spring and pendulum), and circular motion simulations
- `forces/` — principle of moments, couples and angled forces; load–extension, springs in series and parallel, elastic limit; pressure ρgh, upthrust, floating and sinking
- `waves/` — superposition: stationary waves, interference and the double slit; wave types: transverse, longitudinal and sound; standing waves: strings and pipes
- `electricity/` — DC circuits; resistor, filament lamp, diode, thermistor and LDR I–V curves; electromagnetic induction; capacitor charging and discharging
- `energy/` — kinetic, potential and thermal energy on tracks with friction
- `light/` — Snell's law, critical angle, TIR and optical fibres; thin lenses: ray diagrams
- `thermal/`: gas particles, heating, conduction, black-body radiation and greenhouse effect
- `nuclear/`: radioactive decay, alpha scattering, binding energy, fission, fusion and photoelectric effect
- Additional pages in `waves/`: Doppler effect, electromagnetic spectrum and polarisation
- Additional page in `electricity/`: a.c., rectification and smoothing
