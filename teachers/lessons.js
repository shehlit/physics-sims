// Shared lesson content is stored under v3. Entries with no original file are v3-only.
const lessons = [
  {
    title: "Measuring length",
    topic: "Measurement",
    file: "measurement/scales.html",
    path: "measurement/scales-v3.html",
    levels: [
      "igcse_core",
      "igcse_extended",
      "cie_as",
      "ib_sl",
      "ib_hl",
      "stpm",
    ],
    image: "scales.webp",
    v3: {
      goal: "Correct a signed zero error and distinguish it from scatter.",
      level:
        "For Core, assess reading the scale only. For AS and IB, distinguish resolution, scatter and systematic bias.",
      setup:
        "Select Vernier. Leave Reading step at 4 and set Zero error to +2 divisions. Ask pupils to identify the aligned division before revealing the corrected length. Then reverse the sign of the zero error and compare corrections.",
      question: "With the positive offset, what length should we report?",
      options: ["10.6 mm", "10.2 mm", "10.4 mm"],
      test: "Keep the indicated length at 10.4 mm. Compare zero errors of 0 and +2 divisions at 0.1 mm per division.",
      key: "B",
      why: "The instrument over-reads by 0.2 mm. Subtract that offset: 10.4 − 0.2 = 10.2 mm. If A wins, ask what the jaws would show when closed.",
      exit: "Would ten repeats remove this offset?",
      answer:
        "No. Averaging can reduce random scatter but leaves a fixed zero error.",
    },
    original: {
      setup:
        "Select Vernier. Leave Reading step at 4 and set Zero error to +2 divisions. Ask pupils to point to the matching line before you discuss the correction. Point to the main scale just left of the vernier zero, then find the aligned division. Cover the corrected value while pupils read.",
    },
    outcomes: {
      stpm: "1.3 · Distinguish scatter in repeated measurements from a systematic zero error.",
    },
  },
  {
    title: "Constant acceleration",
    topic: "Motion",
    file: "kinematics/1d-constant-acceleration-v2.html",
    path: "kinematics/1d-constant-acceleration-v3.html",
    levels: [
      "igcse_core",
      "igcse_extended",
      "cie_as",
      "ib_sl",
      "ib_hl",
      "spm",
      "stpm",
      "uec",
    ],
    image: "1d-constant-acceleration.webp",
    v3: {
      goal: "Identify a reversal from position and velocity graphs.",
      level:
        "For Core, use Distance and displacement and trace the two legs. Use signed gradients with older learners.",
      setup:
        "Choose Right, slowing down, then turning round. Mark the starting position and stop just before the cart reverses. Ask for a hand signal when the direction changes. Use the graphs to settle disagreements about the instant.",
      question: "At the turn, which must be zero?",
      options: ["Position", "Acceleration", "Velocity"],
      test: "Locate the turning point on the position graph and the zero crossing on the velocity graph. Check the sign of acceleration on either side.",
      key: "C",
      why: "Velocity changes sign through zero. The position graph has a horizontal tangent there, but the velocity graph still has a negative gradient.",
      exit: "If it returns to its start, how do distance and displacement compare?",
      answer:
        "Displacement is zero. Distance is the sum of both legs and is positive.",
    },
    original: {
      setup:
        "Choose Right, slowing down, then turning round. Mark the starting position and stop just before the cart reverses. Draw a vertical line through the turning instant on all three graphs. Ask which two features indicate the same event.",
    },
    outcomes: {
      spm: "F4 2.1–2.2 · Describe when the cart changes direction.",
      stpm: "2.1 · Infer displacement from signed areas on a velocity–time graph.",
      uec: "1.1.2–1.1.6 · Infer displacement from signed areas on a velocity–time graph.",
    },
  },
  {
    title: "Multi-stage motion",
    topic: "Motion",
    file: "kinematics/multi-stage-1d-v2.html",
    path: "kinematics/multi-stage-1d-v3.html",
    levels: [
      "igcse_core",
      "igcse_extended",
      "cie_as",
      "ib_sl",
      "ib_hl",
      "spm",
      "stpm",
      "uec",
    ],
    image: "multi-stage-1d.webp",
    v3: {
      goal: "Calculate a journey’s displacement from areas on a velocity–time graph.",
      level:
        "For Core, name each phase. For AS and IB, ask why position and velocity remain continuous when acceleration jumps.",
      setup:
        "Choose the car that accelerates at 2 m/s² for 6 s, cruises for 30 s and stops in 5 s. Sketch the three stages before starting. Ask for a three-part sketch from the cart motion alone, then compare it with the displayed velocity graph.",
      question: "During the cruise, what happens to position?",
      options: [
        "It increases at a constant rate",
        "It increases more slowly each second",
        "It stays fixed",
      ],
      test: "Mark both changes of stage. Split the area under the velocity graph into two triangles and a rectangle.",
      key: "A",
      why: "The car reaches 12 m/s. Its three displacements are 36 m, 360 m and 30 m, giving 426 m in 41 s. A flat velocity graph is not a flat position graph.",
      exit: "How much further would it go if cruising lasted 5 s longer?",
      answer: "60 m further because the extra area is 12 m/s × 5 s.",
    },
    original: {
      setup:
        "Choose the car that accelerates at 2 m/s² for 6 s, cruises for 30 s and stops in 5 s. Sketch the three stages before starting. Sketch the journey as a train timetable before exposing the area readout. Use the simulated clock rather than wall time.",
    },
    outcomes: {
      spm: "F4 2.2 · Identify speeding up, cruising and braking.",
      stpm: "2.1 · Check the net displacement by adding signed areas across stages.",
      uec: "1.1.6 · Check the net displacement by adding signed areas across stages.",
    },
  },
  {
    title: "Free fall",
    topic: "Motion",
    file: "kinematics/free-fall-v2.html",
    path: "kinematics/free-fall-v3.html",
    levels: [
      "igcse_core",
      "igcse_extended",
      "cie_as",
      "ib_sl",
      "ib_hl",
      "spm",
      "stpm",
      "uec",
    ],
    image: "free-fall.webp",
    v3: {
      goal: "Distinguish zero velocity from zero acceleration at the apex.",
      level:
        "For Core, switch to a drop from rest. For AS and IB, insist on a signed vertical axis.",
      setup:
        "Choose the upward throw from the ground at 24 m/s. Set gravity to 10 m/s² and take upwards as positive. Pause near maximum height. Mark an equal-height pair on the ascent and descent. Ask which quantities reverse and which do not.",
      question: "What is the acceleration at the top?",
      options: ["Zero", "−10 m/s²", "+10 m/s²"],
      test: "Find the instant at which velocity crosses zero. Compare the gradient just before and just after it.",
      key: "B",
      why: "Gravity acts throughout. The top is reached after 24 ÷ 10 = 2.4 s at a height of 28.8 m. A zero value is not a zero gradient.",
      exit: "What is the velocity on returning to launch height without drag?",
      answer: "−24 m/s. The speed is the same, but the direction is reversed.",
    },
    original: {
      setup:
        "Choose the upward throw from the ground at 24 m/s. Set gravity to 10 m/s² and take upwards as positive. Pause near maximum height. Use the replay cursor to inspect times equally spaced before and after the apex.",
    },
    outcomes: {
      spm: "F4 2.3 · Describe the motion just before and after the highest point.",
      stpm: "2.1 · Explain why velocity can vanish while acceleration stays constant.",
      uec: "1.1.5 · Explain why velocity can vanish while acceleration stays constant.",
    },
  },
  {
    title: "Projectile motion",
    topic: "Motion",
    file: "kinematics/projectile-motion.html",
    path: "kinematics/projectile-motion-v3.html",
    levels: ["cie_as", "ib_sl", "ib_hl", "stpm", "uec"],
    image: "projectile-motion.webp",
    v3: {
      goal: "Explain why horizontal speed does not affect the time of fall in the ideal model.",
      level:
        "For AS, resolve components without drag. For IB, add a qualitative drag comparison only after establishing the ideal case.",
      setup:
        "Select the Horizontal launch and a dropped ball scenario. Turn air resistance off. Point out that both start with zero vertical velocity. Hide Path preview for the vote, then use Motion graphs to compare the vertical motion.",
      question: "Which lands first?",
      options: ["Both together", "The launched ball", "The dropped ball"],
      test: "Compare their vertical positions at matching times. Repeat with a larger horizontal launch speed and unchanged height.",
      key: "A",
      why: "Their vertical motions are identical. For a 20 m drop at 10 m/s² both take 2.0 s. Horizontal speed changes the range, not the flight time.",
      exit: "If horizontal speed doubles, what happens to the range?",
      answer:
        "It doubles for the same drop height and gravity, provided drag is negligible.",
    },
    original: {
      setup:
        "Select the horizontal launch and dropped ball from the same height. Turn air resistance off. Point out that both start with zero vertical velocity. Choose the two-ball comparison rather than a single trajectory. Replay both at the same time, not at the same horizontal position.",
    },
    outcomes: {
      stpm: "2.2 · Test when complementary launch angles give the same range at equal heights.",
      uec: "1.1.7 · Test when complementary launch angles give the same range at equal heights.",
    },
  },
  {
    title: "Resultant force and friction",
    topic: "Dynamics",
    file: "dynamics/resultant-force-friction.html",
    path: "dynamics/resultant-force-friction-v3.html",
    levels: [
      "igcse_core",
      "igcse_extended",
      "cie_as",
      "ib_sl",
      "ib_hl",
      "spm",
      "stpm",
      "uec",
    ],
    image: "resultant-force-friction.webp",
    v3: {
      goal: "Predict static friction before an object starts sliding.",
      level:
        "For Core, ask whether the block starts moving. For IB, distinguish the static limit from sliding friction.",
      setup:
        "Set a 2.0 kg block at rest with friction on and coefficient 0.20. Try applied forces of 1 N and 10 N in separate starts. Collect a prediction at rest before showing the resultant. Compare only runs that both begin from rest.",
      question: "With a 1 N push, how large is friction?",
      options: ["Zero", "3.92 N", "1 N"],
      test: "Compare applied force, friction and resultant before the block moves and just after it starts sliding.",
      key: "C",
      why: "The limiting value is about 3.92 N, but static friction only needs to balance 1 N. At 10 N the model gives a resultant of about 6.08 N and acceleration of 3.04 m/s².",
      exit: "What happens if the push is removed while the block is sliding?",
      answer:
        "Friction slows it to rest. Friction alone does not then start it moving backwards.",
    },
    original: {
      setup:
        "Set a 2.0 kg block at rest with friction on and coefficient 0.20. Try applied forces of 1 N and 10 N in separate starts. Place a finger over the numerical friction readout while pupils draw the arrows for the smaller push.",
    },
    outcomes: {
      spm: "F5 1.1 · Identify whether the forces balance.",
      stpm: "3.1, 3.4 · Distinguish the friction needed to prevent sliding from its limiting value.",
      uec: "1.3.4 · Distinguish the friction needed to prevent sliding from its limiting value.",
    },
  },
  {
    title: "Newton’s third law",
    topic: "Dynamics",
    file: "dynamics/newtons-third-law.html",
    path: "dynamics/newtons-third-law-v3.html",
    levels: [
      "igcse_extended",
      "cie_as",
      "ib_sl",
      "ib_hl",
      "spm",
      "stpm",
      "uec",
    ],
    image: "newtons-third-law.webp",
    v3: {
      goal: "Identify the bodies on which a third-law pair acts.",
      level:
        "For 0625 Extended, compare changes in momentum. For AS and IB, require a correctly identified interaction pair.",
      setup:
        "Use Push apart with the 60 kg adult and 30 kg child. Show both bodies, then A only and B only during the push. Pause during the push, not after separation. Ask learners to name the agent and recipient of each arrow.",
      question: "Who experiences the larger interaction force?",
      options: ["Adult", "Child", "Neither"],
      test: "Compare the force arrows during contact, then compare the changes in velocity over that same interval.",
      key: "C",
      why: "The forces are equal in magnitude and opposite in direction. The child has twice the acceleration magnitude because the mass is half as large. Draw two separate free-body diagrams.",
      exit: "Why do the two forces not cancel on the child?",
      answer: "Only one acts on the child. The reaction acts on the adult.",
    },
    original: {
      setup:
        "Use Push apart with the 60 kg adult and 30 kg child. Show both bodies, then A only and B only during the push. Use the separate body selectors to remove the misleading impression that all arrows act on one object.",
    },
    outcomes: {
      spm: "F4 2.7 · Identify the equal and opposite forces during an interaction.",
      stpm: "3.1 · Relate equal and opposite impulses to unequal changes in velocity.",
      uec: "1.3.5 · Relate equal and opposite impulses to unequal changes in velocity.",
    },
  },
  {
    title: "Terminal velocity",
    topic: "Dynamics",
    file: "dynamics/terminal-velocity.html",
    path: "dynamics/terminal-velocity-v3.html",
    levels: [
      "igcse_extended",
      "cie_as",
      "ib_sl",
      "ib_hl",
      "spm",
      "stpm",
      "uec",
    ],
    image: "terminal-velocity.webp",
    v3: {
      goal: "Distinguish the direction of motion from the direction of acceleration.",
      level:
        "For Extended, explain the two force balances. For AS and IB, infer acceleration from the signed graph gradient.",
      setup:
        "Choose Skydiver with parachute. Run until just before opening, then pause immediately after it opens. Keep the direction of motion visible. Ask learners to sketch the motion after opening before showing the graph. Compare the two nearly flat sections.",
      question: "Just after opening, which is possible?",
      options: [
        "Upward velocity and zero acceleration",
        "Downward velocity and upward acceleration",
        "Instant rest",
      ],
      test: "Compare weight, drag and the slope of the velocity graph during the first descent, opening and final descent.",
      key: "B",
      why: "The parachute increases drag above weight while the diver is still falling. Upward acceleration reduces the downward speed until the forces balance again.",
      exit: "Is the resultant larger at the first or second terminal speed?",
      answer:
        "Neither. Both terminal speeds correspond to zero resultant force, despite different speeds.",
    },
    original: {
      setup:
        "Choose Skydiver with parachute. Run until just before opening, then pause immediately after it opens. Keep the direction of motion visible. Use the replay cursor at the opening instant. Draw a velocity arrow and an acceleration arrow separately.",
    },
    outcomes: {
      spm: "F5 1.1 · Explain terminal speed using a zero resultant force.",
      stpm: "2.2 · Explain how an object can accelerate upwards while still falling.",
      uec: "1.3.1 · Analyse weight and resistance during a fall.",
    },
  },
  {
    title: "Momentum and collisions",
    topic: "Dynamics",
    file: "dynamics/momentum-collisions.html",
    path: "dynamics/momentum-collisions-v3.html",
    levels: [
      "igcse_extended",
      "cie_as",
      "ib_sl",
      "ib_hl",
      "spm",
      "stpm",
      "uec",
    ],
    image: "momentum-collisions.webp",
    v3: {
      goal: "Decide which quantities are conserved during an impact.",
      level:
        "For Extended, stop at signed momentum. For AS and IB, quantify kinetic energy lost. This is a one-dimensional model.",
      setup:
        "Choose the equal-mass inelastic collision with restitution 0.5 and cart 2 initially at rest. Use two 2 kg carts with initial velocities +4 and 0 m/s. Use the motion alone for the first vote. Ask whether sticking together and bouncing apart can both conserve momentum.",
      question: "Which total is unchanged in both runs?",
      options: ["Momentum", "Kinetic energy", "Neither"],
      test: "Compare the signed total momentum and total kinetic energy before and after. Then repeat with an elastic collision.",
      key: "A",
      why: "The inelastic run gives +1 and +3 m/s. Total momentum stays at 8 kg m/s, while kinetic energy falls from 16 J to 10 J. Ask where the other 6 J goes.",
      exit: "What common speed results if the same carts stick together?",
      answer:
        "2 m/s to the right: divide 8 kg m/s by the combined mass of 4 kg.",
    },
    original: {
      setup:
        "Choose the equal-mass inelastic collision with restitution 0.5 and cart 2 initially at rest. Use two 2 kg carts with initial velocities +4 and 0 m/s. Cover the before-and-after totals until each pair has added both signed momenta. Then inspect the energy row.",
    },
    outcomes: {
      spm: "F4 2.5 · Compare the directions of motion before and after impact.",
      stpm: "3.2–3.3 · Compare total momentum and kinetic energy for different collisions.",
      uec: "1.3.9–10 · Compare total momentum and kinetic energy for different collisions.",
    },
  },
  {
    title: "Simple harmonic motion",
    topic: "Dynamics",
    file: "dynamics/shm.html",
    path: "dynamics/shm-v3.html",
    levels: ["cie_a2", "ib_sl", "ib_hl", "spm", "stpm", "uec"],
    image: "shm.webp",
    v3: {
      goal: "Link displacement to restoring acceleration and test amplitude independence.",
      level:
        "For SL, compare periods. For A2 and HL, relate the acceleration graph to the negative of displacement.",
      setup:
        "Choose Mass on a spring. Set mass to 0.50 kg, spring constant to 20 N/m and amplitude to 0.15 m. Slow the playback. Pause at an end point and ask for three signs: displacement, velocity and acceleration. Check in the traces.",
      question: "At maximum positive displacement, which is true?",
      options: [
        "Speed is greatest",
        "Acceleration is most negative",
        "Acceleration is zero",
      ],
      test: "Compare the extreme and equilibrium positions. Reduce amplitude without changing mass or spring constant and time a complete cycle.",
      key: "B",
      why: "At release, acceleration is −20 × 0.15 ÷ 0.50 = −6.0 m/s². Speed is zero. The ideal period is about 0.993 s, independent of amplitude.",
      exit: "If mass quadruples at fixed spring constant, what happens to the period?",
      answer:
        "It doubles because the period is proportional to the square root of the mass.",
    },
    original: {
      setup:
        "Choose Mass on a spring. Set mass to 0.50 kg, spring constant to 20 N/m and amplitude to 0.15 m. Slow the playback. On the three time graphs, align one displacement peak with its corresponding velocity and acceleration values.",
    },
    outcomes: {
      spm: "F4 5.1 · Identify amplitude, period and frequency. The SHM equations are an extension.",
      stpm: "20.1–20.3 · Relate the sign of acceleration to displacement and locate maximum speed.",
      uec: "4.1.1–4 · Relate the sign of acceleration to displacement and locate maximum speed.",
    },
  },
  {
    title: "Circular motion",
    topic: "Dynamics",
    file: "dynamics/circular-motion.html",
    path: "dynamics/circular-motion-v3.html",
    levels: [
      "igcse_extended",
      "cie_a2",
      "ib_sl",
      "ib_hl",
      "spm",
      "stpm",
      "uec",
    ],
    image: "circular-motion.webp",
    v3: {
      goal: "Predict the release direction and compare inward force at different speeds.",
      level:
        "For Extended, compare trends. For A2, check the force ratio. Avoid treating the inward resultant as an extra force.",
      setup:
        "Choose a horizontal circle. Show velocity and inward force. Pause and have the class draw the next short section of the path if the string is cut. Hide Tangent until after voting. Use Cut string, then compare Horizontal circle with Double speed in the force plot.",
      question:
        "Immediately after release, which way does the object travel in the horizontal plane?",
      options: ["Along the tangent", "Radially out", "Towards the centre"],
      test: "After the vote, release the object, then restore the horizontal circle. Double speed at the same mass and radius and compare the inward forces.",
      key: "A",
      why: "Removing the inward force leaves the instantaneous tangential velocity. Before release, doubling speed requires four times the inward force at fixed radius.",
      exit: "At the original speed, what if the radius is halved?",
      answer:
        "The required force doubles. This comparison holds linear speed, not angular speed, constant.",
    },
    original: {
      setup:
        "Choose a horizontal circle. Show velocity and inward force. Pause and have the class draw the next short section of the path if the string is cut. At a chosen point, sketch three possible paths on the board. Cut the string only after pupils commit.",
      test: "Release the object, then restore the horizontal circle. Double speed at the same mass and radius and compare the inward forces.",
    },
    outcomes: {
      spm: "F4 3.1.5 · Identify the direction of the resultant force in a turn.",
      stpm: "5.2–5.3 · Test how doubling the speed changes the inward force at fixed radius.",
      uec: "1.1.8, 1.3.6 · Test how doubling the speed changes the inward force at fixed radius.",
    },
  },
  {
    title: "Moments and equilibrium",
    topic: "Forces & energy",
    file: "forces/moments.html",
    path: "forces/moments-v3.html",
    levels: ["igcse_core", "igcse_extended", "cie_as", "ib_hl", "stpm", "uec"],
    image: "moments.webp",
    v3: {
      goal: "Balance unequal loads using perpendicular distances.",
      level:
        "For Core, use vertical forces. For AS and HL, discuss the line of action and the pivot reaction.",
      setup:
        "Start with a massless beam and two 2 kg masses 0.6 m either side of the pivot. Move one mass halfway towards the pivot before releasing. Make the class predict a clockwise or anticlockwise turn, then use Release beam to test it.",
      question: "What mass is needed at 0.3 m to balance 2 kg at 0.6 m?",
      options: ["1 kg", "2 kg", "4 kg"],
      test: "Compare clockwise and anticlockwise moments. Restore balance by changing only the nearer mass.",
      key: "C",
      why: "Both sides then give about 11.8 N m. Measure distance from the pivot, not the end of the beam. Equal masses alone do not guarantee balance.",
      exit: "Does zero resultant moment alone guarantee equilibrium?",
      answer:
        "No. The resultant force must also be zero. Include the support reaction in the force diagram.",
    },
    original: {
      setup:
        "Start with a massless beam and two 2 kg masses 0.6 m either side of the pivot. Move one mass halfway towards the pivot before releasing. Do not release the beam until pupils identify which side has the larger moment. Restore the original pivot position before recalculating.",
    },
    outcomes: {
      stpm: "8.1 · Distinguish zero net moment from complete static equilibrium.",
      uec: "1.2.3 · Distinguish zero net moment from complete static equilibrium.",
    },
  },
  {
    title: "Hooke’s law",
    topic: "Forces & energy",
    file: "forces/hookes-law.html",
    path: "forces/hookes-law-v3.html",
    levels: [
      "igcse_core",
      "igcse_extended",
      "cie_as",
      "ib_sl",
      "ib_hl",
      "spm",
      "stpm",
    ],
    image: "hookes-law.webp",
    v3: {
      goal: "Infer a spring constant from changes in force and extension.",
      level:
        "For Core, identify extension. For AS and IB, compare the area under the force–extension graph with elastic energy.",
      setup:
        "Select the single 25 N/m spring. Add 100 g at a time up to 300 g. Ask pupils to distinguish the unloaded length from the change in length. Ask learners to predict the next extension increment. Check whether the readings are evenly spaced in the linear region.",
      question: "What extension follows from adding the first 100 g?",
      options: ["About 0.039 m", "0.004 m", "4.00 m"],
      test: "Compare the extension increments. Find the gradient using force vertically and extension in metres horizontally.",
      key: "A",
      why: "A 0.100 kg load weighs 0.981 N. Dividing by 25 N/m gives 0.0392 m. If C wins, check the conversion from grams to newtons.",
      exit: "What happens to the extension if two identical springs share the same total load in parallel?",
      answer: "It halves because their combined spring constant doubles.",
    },
    original: {
      setup:
        "Select the single 25 N/m spring. Add 100 g at a time up to 300 g. Ask pupils to distinguish the unloaded length from the change in length. Use the +100 g button. Tabulate mass, weight, loaded length and extension as separate columns.",
    },
    outcomes: {
      spm: "F5 1.4 · Measure extension from the unloaded length.",
      stpm: "9.2–9.3 · Use the area under a force–extension graph to determine elastic energy.",
    },
  },
  {
    title: "Pressure and upthrust",
    topic: "Forces & energy",
    file: "forces/pressure-upthrust.html",
    path: "forces/pressure-upthrust-v3.html",
    levels: [
      "igcse_core",
      "igcse_extended",
      "cie_as",
      "ib_sl",
      "ib_hl",
      "spm",
      "uec",
    ],
    image: "pressure-upthrust.webp",
    v3: {
      goal: "Use density and depth to predict liquid pressure.",
      level:
        "For Core, compare depths. For AS and IB, use displaced liquid weight to explain flotation.",
      setup:
        "Use Pressure in a liquid and Two tanks. Select water and oil at the same non-zero depth. Exclude atmospheric pressure for the comparison. Show two tanks at one depth. Ask learners to rank the pressures before revealing the numbers.",
      question:
        "Oil pressure is what fraction of water pressure at the same depth?",
      options: ["1.25", "1.00", "0.80"],
      test: "Keep depth fixed. Compare the gauge pressures for densities of 1000 and 800 kg/m³, then double the depth if the scale permits.",
      key: "C",
      why: "Gauge pressure is proportional to density at fixed depth. The ratio is 800 ÷ 1000. Adding the same atmospheric pressure changes the ratio of absolute pressures.",
      exit: "A 600 kg/m³ block floats in water. What fraction of its volume is submerged?",
      answer: "60%. The displaced water must have the same mass as the block.",
    },
    original: {
      setup:
        "Use Pressure in a liquid and Two tanks. Select water and oil at the same non-zero depth. Exclude atmospheric pressure for the comparison. Align the two liquid surfaces and compare depths measured from each surface. Switch to upthrust only after the pressure vote.",
    },
    outcomes: {
      spm: "F5 2.1, 2.5 · Compare the pressure at two depths in the same liquid.",
      uec: "1.5.1–2 · Relate buoyancy to the weight of displaced fluid, not the depth alone.",
    },
  },
  {
    title: "Energy on a ramp",
    topic: "Forces & energy",
    file: "energy/energy-ramp.html",
    path: "energy/energy-ramp-v3.html",
    levels: [
      "igcse_core",
      "igcse_extended",
      "cie_as",
      "ib_sl",
      "ib_hl",
      "stpm",
      "uec",
    ],
    image: "energy-ramp.webp",
    v3: {
      goal: "Distinguish bottom speed from travel time on different paths.",
      level:
        "For Core, describe changes of store. For AS and IB, calculate the mechanical energy transferred by friction.",
      setup:
        "Choose a frictionless ramp. Release a cart from rest at 2.0 m above the bottom. Compare two paths with the same vertical drop. Ask whether the faster arrival must also mean a higher final speed. Compare readings at the same height.",
      question: "Which path gives the greater bottom speed without friction?",
      options: ["Steeper path", "Neither", "Longer path"],
      test: "Compare the bottom speeds rather than arrival times. Repeat with friction and identify the extra thermal energy.",
      key: "B",
      why: "A 2.0 m descent gives about 6.26 m/s at 9.81 m/s². Different paths can give different travel times. Height loss determines the speed here.",
      exit: "If mass doubles, which doubles: speed or kinetic energy at the bottom?",
      answer:
        "Kinetic energy doubles. The speed is unchanged for the same frictionless drop.",
    },
    original: {
      setup:
        "Choose a frictionless ramp. Release a cart from rest at 2.0 m above the bottom. Compare two paths with the same vertical drop. Pause at the bottom and compare energy stores. Repeat at equal height rather than equal elapsed time.",
    },
    outcomes: {
      stpm: "4.2 · Account for the change in mechanical energy when friction acts.",
      uec: "1.4.2–4 · Account for the change in mechanical energy when friction acts.",
    },
  },
  {
    title: "Gas particles",
    topic: "Thermal physics",
    file: "thermal/gas-particles.html",
    path: "thermal/gas-particles-v3.html",
    levels: [
      "igcse_core",
      "igcse_extended",
      "cie_a2",
      "ib_sl",
      "ib_hl",
      "spm",
      "stpm",
      "uec",
    ],
    image: "gas-particles.webp",
    v3: {
      goal: "Connect microscopic wall collisions to mean gas pressure.",
      level:
        "For Core, explain collisions. For A2 and IB, use kelvin. Do not infer three-dimensional molecular energy from this two-dimensional display.",
      setup:
        "Set 100 particles at 300 K. Hold volume fixed and increase temperature to 600 K. Leave particle number unchanged. Watch wall impacts first. Then collect pressure estimates at several times and compare their average with the ideal prediction.",
      question: "What should happen to mean pressure?",
      options: ["Stay unchanged", "Approximately double", "Quadruple"],
      test: "Compare the ideal pressure with a typical measured value over several collisions. Avoid selecting a single unusually high reading.",
      key: "B",
      why: "Faster particles transfer more momentum and strike walls more often. At fixed volume and particle number, ideal pressure is proportional to absolute temperature.",
      exit: "Why do successive measured pressures differ at one setting?",
      answer:
        "Only a finite number of random wall impacts occur in each interval. A longer average reduces fluctuations.",
    },
    original: {
      setup:
        "Set 100 particles at 300 K. Hold volume fixed and increase temperature to 600 K. Leave particle number unchanged. Use Hold V. Ask learners to list the control variables before changing the temperature slider.",
    },
    outcomes: {
      spm: "F4 4.4 · Describe how particles exert pressure on the walls.",
      stpm: "10.1–10.3 · Relate changes in mean pressure to collisions at fixed volume or temperature.",
      uec: "2.4.1, 2.5.1 · Relate changes in mean pressure to collisions at fixed volume or temperature.",
    },
  },
  {
    title: "Heating and conduction",
    topic: "Thermal physics",
    file: "thermal/heating.html",
    path: "thermal/heating-v3.html",
    levels: [
      "igcse_core",
      "igcse_extended",
      "cie_a2",
      "ib_sl",
      "ib_hl",
      "spm",
      "stpm",
      "uec",
    ],
    image: "heating.webp",
    v3: {
      goal: "Use the duration of a plateau to account for latent heat.",
      level:
        "For Core, describe the change of state. For A2 and IB, infer specific latent heat from power, interval and mass.",
      setup:
        "Choose Heating curve with 0.50 kg of ice and a 1 kW heater. Move Progress to the start and advance through melting. Ask pupils to describe what changes when the thermometer stops rising. Check energy and state at two points on the plateau.",
      question:
        "While ice melts at constant temperature, where does the supplied energy go?",
      options: [
        "Nowhere",
        "Entirely into faster molecular motion",
        "Into changing the state",
      ],
      test: "Read the energy at the two ends of the 0 °C plateau. Compare the plateau duration with that for a larger heater power at the same mass.",
      key: "C",
      why: "Melting 0.50 kg requires 0.50 × 334 = 167 kJ. With no losses, a 1 kW heater supplies this in 167 s. Use the interval, not time from switch-on.",
      exit: "What happens to melting time at twice the heater power?",
      answer:
        "It halves to 83.5 s. The energy needed for the same mass does not change.",
    },
    original: {
      setup:
        "Choose Heating curve with 0.50 kg of ice and a 1 kW heater. Move Progress to the start and advance through melting. Mark the beginning and end of the flat segment. Have pupils calculate the difference between the two time coordinates.",
    },
    outcomes: {
      spm: "F4 4.2–4.3 · Identify a change of state on the heating curve.",
      stpm: "12.1 · Use the conducting wall to relate heat transfer rate to thickness and temperature difference.",
      uec: "2.1.3–4, 2.2.1 · Compare energy transfer during a temperature rise and a change of state.",
    },
  },
  {
    title: "Thermal radiation",
    topic: "Thermal physics",
    file: "thermal/radiation.html",
    path: "thermal/radiation-v3.html",
    levels: [
      "igcse_core",
      "igcse_extended",
      "cie_a2",
      "ib_sl",
      "ib_hl",
      "spm",
      "stpm",
      "uec",
    ],
    image: "radiation.webp",
    v3: {
      goal: "Relate a black body’s temperature to its peak wavelength.",
      level:
        "For 0625, compare emission qualitatively. Reserve numerical peak and power laws for A2 or IB as appropriate.",
      setup:
        "Select Black body at 5800 K. Identify the wavelength coordinate of the peak, then lower the temperature to 3200 K. Predict the direction of the peak shift from the temperature change. Read the horizontal scale before comparing curves.",
      question: "As the body cools, where does the peak move?",
      options: ["Longer wavelengths", "Shorter wavelengths", "No change"],
      test: "Compare the peak wavelengths using the horizontal axis. Do not compare apparent peak heights without checking the vertical scale.",
      key: "A",
      why: "The peak moves from about 0.50 µm to 0.91 µm. The peak position and the total area under the spectrum describe different properties.",
      exit: "At half the original absolute temperature, what happens to emitted power per unit area for a black body?",
      answer:
        "It falls to one sixteenth because emission per unit area is proportional to absolute temperature to the fourth power.",
    },
    original: {
      setup:
        "Select Black body at 5800 K. Identify the wavelength coordinate of the peak, then lower the temperature to 3200 K. Write the two peak coordinates on the board using the same unit. Do not treat the coloured peak as a single emitted wavelength.",
    },
    outcomes: {
      spm: "F5 7.1.1 · Compare the emission spectra of black bodies at different temperatures.",
      stpm: "12.3–12.4 · Distinguish the peak wavelength from the total power emitted per unit area.",
      uec: "2.2.2 · Explain how temperature affects thermal radiation.",
    },
  },
  {
    title: "Travelling waves",
    topic: "Waves",
    file: "waves/wave-types.html",
    path: "waves/wave-types-v3.html",
    levels: [
      "igcse_core",
      "igcse_extended",
      "cie_as",
      "ib_sl",
      "ib_hl",
      "spm",
      "stpm",
      "uec",
    ],
    image: "wave-types.webp",
    v3: {
      goal: "Distinguish particle displacement from propagation of a wave.",
      level:
        "For Core, distinguish the two directions. For AS and IB, link the distance travelled by a crest in one period to wavelength.",
      setup:
        "Select the transverse rope at 1 Hz. Mark a particle and follow it through a full cycle. Repeat in the longitudinal view. Ask two pupils to point respectively to a particle and to a travelling feature. Compare how far each moves in one period.",
      question: "After one cycle, where is the marked particle?",
      options: [
        "One wavelength ahead",
        "Back at its initial position",
        "Half a wavelength ahead",
      ],
      test: "Compare particle motion with the direction of propagation. Return to the same rope and double frequency at fixed wave speed.",
      key: "B",
      why: "A particle oscillates locally while the pattern advances one wavelength. Longitudinal motion is parallel to propagation, not a one-way drift.",
      exit: "What happens to wavelength when frequency doubles on the same rope at fixed speed?",
      answer:
        "It halves because wave speed is the product of frequency and wavelength.",
    },
    original: {
      setup:
        "Select the transverse rope at 1 Hz. Mark a particle and follow it through a full cycle. Repeat in the longitudinal view. Click the scene to select a particle. Ask one learner to track that particle and another to track a crest.",
    },
    outcomes: {
      spm: "F4 5.1 · Compare particle motion with the direction of wave travel.",
      stpm: "21.1 · Distinguish the speed of a wave from the velocity of a particle in the medium.",
      uec: "4.2.1–2 · Relate particle displacement to position along a progressive wave.",
    },
  },
  {
    title: "Standing waves",
    topic: "Waves",
    file: "waves/standing-waves.html",
    path: "waves/standing-waves-v3.html",
    levels: ["cie_as", "ib_sl", "ib_hl", "stpm", "uec"],
    image: "standing-waves.webp",
    v3: {
      goal: "Use boundary conditions to connect harmonics, nodes and wavelength.",
      level:
        "For AS, use node spacing to obtain wavelength. For IB, compare boundary conditions. Treat pressure nodes as extension material.",
      setup:
        "Choose a 1.00 m string fixed at both ends with wave speed 100 m/s. Compare the fundamental and third harmonic. Predict node positions before enabling labels. Check the prediction after a quarter cycle.",
      question: "What is the third-harmonic frequency of this string?",
      options: ["100 Hz", "300 Hz", "150 Hz"],
      test: "Mark adjacent nodes and count the half-wavelengths across the string. Repeat using the displacement view of a closed–open pipe.",
      key: "C",
      why: "The fundamental fits half a wavelength in 1 m, so its frequency is 50 Hz. Three half-wavelengths give 150 Hz. A node is always stationary, not merely passing through zero.",
      exit: "What displacement condition applies at the closed end of an ideal pipe?",
      answer:
        "A displacement node. For an extension, contrast it with the pressure antinode at the same end.",
    },
    original: {
      setup:
        "Choose a 1.00 m string fixed at both ends with wave speed 100 m/s. Compare the fundamental and third harmonic. Freeze a moment when the string looks nearly straight. Ask whether every point has become a node, then resume.",
    },
    outcomes: {
      stpm: "21.4, 22.2 · Relate the permitted wavelengths to the boundary conditions at each end.",
      uec: "4.2.4 · Relate the permitted wavelengths to the boundary conditions at each end.",
    },
  },
  {
    title: "Wave superposition",
    topic: "Waves",
    file: "waves/superposition.html",
    path: "waves/superposition-v3.html",
    levels: ["cie_as", "ib_sl", "ib_hl", "spm", "stpm", "uec"],
    image: "superposition.webp",
    v3: {
      goal: "Add signed displacements at one point and distinguish cancellation from a stationary wave.",
      level:
        "For AS, emphasise superposition and stationary waves. For IB, distinguish a node from an instantaneous crossing.",
      setup:
        "Select Two waves · 0° offset. Use equal amplitudes of 1.50 cm and both waves travelling right. Pause, then compare the 180° offset preset. Use the probe and Step ⅛T to check the signed sum more than once. Use the original version for slits and gratings.",
      question:
        "For equal waves travelling right at the same frequency and 180° out of phase, what is the resultant?",
      options: [
        "Zero everywhere",
        "A standing wave with isolated nodes",
        "Twice the amplitude",
      ],
      test: "At probe P, read the two displacements at the same instant and add them. Compare the 0°, 90° and 180° resultant amplitudes. Finally select a standing-wave preset.",
      key: "A",
      why: "The signed displacements cancel at every position and instant. For component amplitudes of 1.50 cm, the resultant amplitudes are 3.00 cm, 2.12 cm and zero at 0°, 90° and 180° respectively. Equal waves travelling in opposite directions give stationary nodes instead.",
      exit: "At 180° offset, what if the two co-propagating amplitudes are 1.50 cm and 1.00 cm?",
      answer:
        "The resultant amplitude is 0.50 cm, the absolute difference. It still travels to the right.",
    },
    original: {
      goal: "Predict reinforcement and cancellation from path difference.",
      setup:
        "Choose Two-source interference with coherent sources in phase. Identify a point equidistant from the sources, then find a point with half a wavelength of path difference. Use the original tabs for spatial interference and grating applications. Keep frequency and phase stable while comparing positions.",
      question:
        "For equal amplitudes and in-phase sources, what occurs at a path difference of half a wavelength?",
      options: ["Cancellation", "Maximum reinforcement", "No fixed pattern"],
      test: "Compare constructive and destructive regions. Open Double slit and grating and decrease the slit separation at fixed wavelength and screen distance.",
      why: "One wave arrives half a cycle behind the other. Equal and opposite displacements cancel there. Coherence is what keeps the pattern stable.",
      exit: "What happens to double-slit fringe spacing if slit separation halves at small angles?",
      answer:
        "It doubles at fixed wavelength and screen distance. Distinguish slit separation from the width of one slit.",
    },
    outcomes: {
      spm: "F4 5.6 · Compare reinforcement and cancellation using the signed displacements of two waves.",
      stpm: "21.3–21.4 · Determine the wavelength from adjacent nodes of a standing wave.",
      uec: "4.2.3–4 · Determine the wavelength from adjacent nodes of a standing wave.",
    },
  },
  {
    title: "Doppler effect",
    topic: "Waves",
    file: "waves/doppler.html",
    path: "waves/doppler-v3.html",
    levels: ["cie_as", "ib_sl", "ib_hl", "stpm", "uec"],
    image: "doppler.webp",
    v3: {
      goal: "Explain the frequency shift using wavefront spacing.",
      level:
        "For SL, explain pitch from spacing. For AS and HL, calculate the observed frequency for a stationary observer.",
      setup:
        "Set the source frequency to 400 Hz and velocity to +100 m/s. The sound speed is 340 m/s. Identify the approaching side before starting. Pause on the compressed fronts. Ask whether spacing or wave speed changed, then compare both numerical frequencies.",
      question: "Which observer receives the higher frequency initially?",
      options: ["Right", "Both equal", "Left"],
      test: "Compare both observers, then reverse the source velocity. Keep frequency and medium fixed.",
      key: "A",
      why: "Fronts ahead are 0.60 m apart, giving about 567 Hz on the right. Behind, the frequency is about 309 Hz. The wave speed in air remains 340 m/s.",
      exit: "What does the left observer hear after the velocity changes to −100 m/s?",
      answer:
        "About 567 Hz. The approaching and receding sides exchange roles.",
    },
    original: {
      setup:
        "Set the source frequency to 400 Hz and velocity to +100 m/s. The sound speed is 340 m/s. Identify the approaching side before starting. Mark the right side of the screen as positive. Ask pupils to identify the approaching observer before reading frequencies.",
    },
    outcomes: {
      stpm: "22.5 · Explain the frequency shift without changing the speed of sound in the medium.",
      uec: "4.2.6 · Explain the frequency shift without changing the speed of sound in the medium.",
    },
  },
  {
    title: "Electromagnetic spectrum",
    topic: "Waves",
    file: "waves/spectrum.html",
    path: "waves/spectrum-v3.html",
    levels: [
      "igcse_core",
      "igcse_extended",
      "cie_as",
      "ib_sl",
      "ib_hl",
      "spm",
      "stpm",
      "uec",
    ],
    image: "spectrum.webp",
    v3: {
      goal: "Use the wave equation to compare regions of the electromagnetic spectrum.",
      level:
        "For 0625, assess the band order. For AS, switch to Polarisation and compare parallel and crossed filters.",
      setup:
        "Select Spectrum. Start at log₁₀(f / Hz) = 14.75 and move towards higher frequency. Identify the visible region before crossing into ultraviolet. Ask pupils to move towards shorter wavelengths and identify the neighbouring band. Reveal the numerical check afterwards.",
      question: "As frequency increases in vacuum, what decreases?",
      options: ["Wave speed", "Wavelength", "Photon energy"],
      test: "Read the frequency and wavelength at two positions. Multiply each pair after converting wavelengths to metres.",
      key: "B",
      why: "At 14.75 the frequency is about 5.62 × 10¹⁴ Hz and the wavelength is about 533 nm. All these waves have the same speed in vacuum.",
      exit: "What does an increase of one unit on this frequency scale mean?",
      answer:
        "Frequency increases by a factor of ten and wavelength falls to a tenth. The scale is logarithmic.",
    },
    original: {
      setup:
        "Select Spectrum. Start at log₁₀(f / Hz) = 14.75 and move towards higher frequency. Identify the visible region before crossing into ultraviolet. Locate the visible band first. Convert one displayed wavelength from metres to nanometres on the board.",
    },
    outcomes: {
      spm: "F4 5.7 · Compare frequencies and wavelengths across the electromagnetic spectrum.",
      stpm: "21.5, 24.7 · Relate the transmitted intensity to the angle between polarisation axes.",
      uec: "4.3.4–5 · Relate the transmitted intensity to the angle between polarisation axes.",
    },
  },
  {
    title: "Refraction and total internal reflection",
    topic: "Light",
    file: "light/refraction-tir.html",
    path: "light/refraction-tir-v3.html",
    levels: [
      "igcse_core",
      "igcse_extended",
      "ib_sl",
      "ib_hl",
      "spm",
      "stpm",
      "uec",
    ],
    image: "refraction-tir.webp",
    v3: {
      goal: "Predict total internal reflection using direction and incidence angle.",
      level:
        "For Core, identify the reflected ray. For Extended and IB, calculate the critical angle.",
      setup:
        "Select Boundary and use glass of index 1.50 into air of index 1.00. Compare incidence at 30°, at the critical angle and at 50°. Ask pupils to point to the normal and predict the last refracted ray. Then identify the boundary between refraction and total reflection.",
      question: "When is there total internal reflection?",
      options: [
        "Glass to air at 30°",
        "Air to glass at 50°",
        "Glass to air at 50°",
      ],
      test: "Trace the refracted ray as incidence increases. Then reverse the two media and try the same angle of 50°.",
      key: "C",
      why: "The critical angle is sin⁻¹(1.00/1.50), about 41.8°. At that angle the refracted ray grazes the boundary. Above it no propagating refracted ray emerges.",
      exit: "Why does the reverse journey not give total internal reflection?",
      answer:
        "The incident medium has the lower refractive index. A large angle alone is insufficient.",
    },
    original: {
      setup:
        "Select Boundary and use glass of index 1.50 into air of index 1.00. Compare incidence at 30°, at the critical angle and at 50°. Use the glass-to-air presets just below, at and above the critical angle. Ask for an angle measured from the normal each time.",
    },
    outcomes: {
      spm: "F4 6.1–6.2 · Compare the incident and refracted angles relative to the normal.",
      stpm: "24.8 · Explain how total internal reflection guides light in the optical fibre.",
      uec: "3.2.1–3 · Determine when a ray is confined by total internal reflection.",
    },
  },
  {
    title: "Thin lenses",
    topic: "Light",
    file: "light/thin-lens.html",
    path: "light/thin-lens-v3.html",
    levels: ["igcse_core", "igcse_extended", "spm", "stpm", "uec"],
    image: "thin-lens.webp",
    v3: {
      goal: "Distinguish real and virtual images by tracing actual rays.",
      level:
        "For Core, concentrate on real images. For Extended, use magnification and virtual images. Signed lens calculations are enrichment.",
      setup:
        "Choose Converging with focal length 10 cm. Start at object distance 30 cm and move to 15 cm, then to 5 cm. Pause on each side of the focus. Ask where to place a screen before showing the distances. Run the object through the focus slowly and compare both sides.",
      question: "At 5 cm, which image forms?",
      options: ["Real and inverted", "No image", "Virtual and upright"],
      test: "Follow two principal rays and distinguish real ray intersections from intersections of backward extensions.",
      key: "C",
      why: "Inside the focal length the rays diverge. Their backward extensions meet 10 cm from the lens on the object side. The image is twice the object height.",
      exit: "At 30 cm object distance, where would you put a screen?",
      answer:
        "15 cm beyond the lens. The real image is inverted and half the object height.",
    },
    original: {
      setup:
        "Choose Converging with focal length 10 cm. Start at object distance 30 cm and move to 15 cm, then to 5 cm. Pause on each side of the focus. Place a paper screen symbol where pupils think the image forms. Compare the actual rays with the backward extensions.",
    },
    outcomes: {
      spm: "F4 6.3–6.4 · Distinguish a real image from a virtual one.",
      stpm: "23.3 · Check the lens equation and interpret the limit as the object approaches the focus.",
      uec: "3.2.6–7 · Check the lens equation and interpret the limit as the object approaches the focus.",
    },
  },
  {
    title: "DC circuits",
    topic: "Electricity",
    file: "electricity/dc-circuits.html",
    path: "electricity/dc-circuits-v3.html",
    levels: [
      "igcse_core",
      "igcse_extended",
      "cie_as",
      "ib_sl",
      "ib_hl",
      "spm",
      "stpm",
      "uec",
    ],
    image: "dc-circuits.webp",
    v3: {
      goal: "Reconcile equal series currents with unequal potential differences.",
      level:
        "For Core, set internal resistance to zero and use equal-current reasoning: both currents are then 1.2 A. For AS and IB, restore 1 Ω and account for the internal drop.",
      setup:
        "Choose a closed series circuit with e.m.f. 6 V, internal resistance 1 Ω, R₁ = 2 Ω and R₂ = 3 Ω. Predict the two currents before inspecting the readings. Select A₁ and A₂ together, then V₁ and V₂. Compare the terminal reading with the source e.m.f. in the component table.",
      question: "Which reading is larger?",
      options: ["A₁", "Neither", "A₂"],
      test: "Compare the two ammeters, then add the two external potential differences and compare with the e.m.f. Account for the missing volt.",
      key: "B",
      why: "The total resistance is 6 Ω, so both read 1 A. The external drops are 2 V and 3 V. The remaining 1 V is across the internal resistance. Current is not used up.",
      exit: "What would the current be with an ideal 6 V cell and the same external resistors?",
      answer:
        "1.2 A. With zero internal resistance, all 6 V appears across 5 Ω.",
    },
    original: {
      setup:
        "Choose a closed series circuit with e.m.f. 6 V, internal resistance 1 Ω, R₁ = 2 Ω and R₂ = 3 Ω. Predict the two currents before inspecting the readings. Temporarily mask the component table. Ask for two ammeter readings and two voltmeter readings before revealing the table.",
    },
    outcomes: {
      spm: "F5 3.1–3.3 · Compare current and voltage in series and parallel branches.",
      stpm: "16.1–16.3 · Test conservation of current at a junction and energy around a closed loop.",
      uec: "5.2.5–7 · Test conservation of current at a junction and energy around a closed loop.",
    },
  },
  {
    title: "Current–voltage characteristics",
    topic: "Electricity",
    file: "electricity/iv-characteristics.html",
    path: "electricity/iv-characteristics-v3.html",
    levels: [
      "igcse_core",
      "igcse_extended",
      "cie_as",
      "ib_sl",
      "ib_hl",
      "spm",
      "stpm",
      "uec",
    ],
    image: "iv-characteristics.webp",
    v3: {
      goal: "Distinguish constant resistance from a changing voltage-to-current ratio.",
      level:
        "For 0625, compare current at fixed voltage. For AS and IB, distinguish the static resistance from a local gradient.",
      setup:
        "Choose Fixed resistor at 10 Ω. Record points at 2 V and 6 V. Switch to Filament lamp and repeat the positive-voltage sweep. Ask for the shape of the graph first. Compare two recorded operating points before and after changing the component.",
      question: "At 6 V, what is the current through the 10 Ω resistor?",
      options: ["0.60 A", "1.67 A", "60 A"],
      test: "Compare the ratios of voltage to current. For the lamp, distinguish the line from the origin to a point from the tangent there.",
      key: "A",
      why: "The current is 6 ÷ 10 = 0.60 A. At 2 V it is 0.20 A. The lamp need not preserve this ratio because its temperature changes.",
      exit: "On a graph with current vertically and voltage horizontally, what is the gradient for a 10 Ω resistor?",
      answer: "0.10 A/V. The gradient is conductance, not resistance.",
    },
    original: {
      setup:
        "Choose Fixed resistor at 10 Ω. Record points at 2 V and 6 V. Switch to Filament lamp and repeat the positive-voltage sweep. Use Record point at two voltages before running Sweep. Check which axis is current before discussing the gradient.",
    },
    outcomes: {
      spm: "F5 3.2 · Identify which component has a straight characteristic through the origin.",
      stpm: "15.4 · Relate the straight-line characteristic of an ohmic conductor to Ohm’s law.",
      uec: "5.2.2 · Identify the range in which Ohm’s law applies.",
    },
  },
  {
    title: "Electromagnetic induction",
    topic: "Electricity",
    file: "electricity/em-induction.html",
    path: "electricity/em-induction-v3.html",
    levels: [
      "igcse_core",
      "igcse_extended",
      "cie_a2",
      "ib_hl",
      "spm",
      "stpm",
      "uec",
    ],
    image: "em-induction.webp",
    v3: {
      goal: "Connect the sign and size of an induced e.m.f. to changing flux linkage.",
      level:
        "For 0625, compare motion and meter deflection. For A2 and HL, use the negative slope of flux linkage.",
      setup:
        "Move a magnet towards a coil, stop it near the coil, then withdraw it along the same path. Repeat with the opposite pole facing the coil. Use Slow sweep and Fast sweep. Inspect the slope of the flux linkage trace alongside the induced e.m.f. trace, checking axis scales.",
      question:
        "A strong magnet is held still beside a stationary coil. What is the induced e.m.f.?",
      options: ["Zero", "Small but steady", "Maximum"],
      test: "Match a pause in the motion to the meter reading. Compare faster and slower passes over the same part of the path.",
      key: "A",
      why: "A non-zero flux linkage can be constant. Only its rate of change induces an e.m.f. Reversing the same motion reverses the sign at a given position.",
      exit: "What happens if the number of turns doubles for the same changing flux per turn?",
      answer:
        "The magnitude of the induced e.m.f. doubles, assuming the same flux per turn and motion.",
    },
    original: {
      setup:
        "Move a magnet towards a coil, stop it near the coil, then withdraw it along the same path. Repeat with the opposite pole facing the coil. Use Hold still and Flip magnet poles between runs. Compare meter signs at the same position and direction of travel.",
    },
    outcomes: {
      spm: "F5 4.2 · Reverse the magnet motion and compare the meter deflections.",
      stpm: "18.1–18.2 · Relate the sign of the induced e.m.f. to the rate of change of flux linkage.",
      uec: "5.3.5–7 · Relate the sign of the induced e.m.f. to the rate of change of flux linkage.",
    },
  },
  {
    title: "Capacitor charge and discharge",
    topic: "Electricity",
    file: "electricity/capacitor-rc.html",
    path: "electricity/capacitor-rc-v3.html",
    levels: ["cie_a2", "stpm", "uec"],
    image: "capacitor-rc.webp",
    v3: {
      goal: "Interpret the charge and discharge fractions at one time constant.",
      level:
        "For A2, contrast the time constant with the half-time, approximately 0.693 times the time constant.",
      setup:
        "Start with an uncharged capacitor, a 6 V supply and a displayed time constant of 1.00 s. Enable Mark τ and select Charge. Pause at one time constant. Ask when the capacitor will be half charged. Compare that instant with the marked time constant.",
      question:
        "After one time constant of charging, what is the capacitor voltage?",
      options: ["3.00 V", "About 2.21 V", "About 3.79 V"],
      test: "Compare with discharging from a nearly full charge. For precision, use the measured starting voltage of the discharge rather than assuming exactly 6 V.",
      key: "C",
      why: "Charging reaches 63.2% of the supply after one time constant. The 36.8% value is the fraction remaining during discharge.",
      exit: "If resistance doubles at fixed capacitance and supply voltage, what changes?",
      answer:
        "The time constant doubles. The eventual charging voltage is unchanged and the initial charging current halves.",
    },
    original: {
      setup:
        "Start with an uncharged capacitor, a 6 V supply and a displayed time constant of 1.00 s. Enable Mark τ and select Charge. Pause at one time constant. Disable automatic switching if needed. Read time since switching, not total classroom time, and mark one time constant.",
    },
    outcomes: {
      stpm: "14.5 · Use the discharge curve to estimate the time constant and compare it with RC.",
      uec: "5.1.7 · Relate stored charge to voltage using capacitance. Exponential decay is an extension.",
    },
  },
  {
    title: "Rectification and smoothing",
    topic: "Electricity",
    file: "electricity/rectification.html",
    path: "electricity/rectification-v3.html",
    levels: ["cie_a2", "spm", "uec"],
    image: "rectification.webp",
    v3: {
      goal: "Relate rectifier type and smoothing to output frequency and ripple.",
      level:
        "For A2, connect each conducting half-cycle to the bridge output. This model uses ideal diodes.",
      setup:
        "Select Half-wave with a 50 Hz supply and zero smoothing capacitance. Switch to Full-wave bridge, then add 100 µF at a 1000 Ω load. Ask learners to count pulses before exposing the output frequency. Then inspect ripple while holding the supply fixed.",
      question: "What is the full-wave ripple frequency?",
      options: ["50 Hz", "100 Hz", "25 Hz"],
      test: "Count output peaks over the same time interval. Compare the voltage fall between peaks before and after adding capacitance.",
      key: "B",
      why: "Both half-cycles produce positive output pulses. With a capacitor, the load continues to draw charge between peaks, so the voltage still falls slightly.",
      exit: "What happens to ripple if the load resistance falls at fixed capacitance?",
      answer:
        "Ripple generally increases because the capacitor discharges faster through the smaller resistance.",
    },
    original: {
      setup:
        "Select Half-wave with a 50 Hz supply and zero smoothing capacitance. Switch to Full-wave bridge, then add 100 µF at a 1000 Ω load. Read the output period from successive maxima before adding the smoothing capacitor. Do not confuse peak with r.m.s. voltage.",
    },
    outcomes: {
      spm: "F5 5.2 · Compare half-wave and full-wave outputs.",
      uec: "5.4.4 · Relate the interval between voltage peaks to the ripple after smoothing.",
    },
  },
  {
    title: "Electric fields",
    topic: "Fields",
    file: "fields/electric.html",
    path: "fields/electric-v3.html",
    levels: [
      "igcse_extended",
      "cie_a2",
      "ib_sl",
      "ib_hl",
      "spm",
      "stpm",
      "uec",
    ],
    image: "electric.webp",
    v3: {
      goal: "Distinguish the electric field from the force on a test charge.",
      level:
        "For Extended, define direction with a positive test charge. For A2 and HL, contrast inverse-square field with inverse-distance potential.",
      setup:
        "Choose Point charge with a +2 nC source, 1 m distance and +1 nC test charge. Reverse only the test charge, then restore it and double the distance. Ask pupils which arrow describes the point in space and which describes the particle. Test by reversing the probe alone.",
      question: "What reverses when only the test charge changes sign?",
      options: ["Field only", "Both field and force", "Force only"],
      test: "Compare the field arrow and force arrow separately. Check the two field magnitudes at 1 m and 2 m.",
      key: "C",
      why: "The source determines the field. Force depends on the sign of the test charge. The field falls from about 18 N/C to 4.5 N/C when the distance doubles.",
      exit: "What happens to the force if the magnitude of the test charge doubles at the same point?",
      answer:
        "Its magnitude doubles. The source field is unchanged in this test-charge model.",
    },
    original: {
      setup:
        "Choose Point charge with a +2 nC source, 1 m distance and +1 nC test charge. Reverse only the test charge, then restore it and double the distance. Identify the blue field direction before looking at the red force arrow. Reverse the probe, not the source.",
    },
    outcomes: {
      spm: "F5 3.1 · Identify the force direction for positive and negative charges.",
      stpm: "13.2, 13.4 · Distinguish field direction from the direction of motion of a charged particle.",
      uec: "5.1.2–6 · Distinguish field direction from the direction of motion of a charged particle.",
    },
  },
  {
    title: "Magnetic forces",
    topic: "Fields",
    file: "fields/magnetic.html",
    path: "fields/magnetic-v3.html",
    levels: [
      "igcse_core",
      "igcse_extended",
      "cie_a2",
      "ib_sl",
      "ib_hl",
      "spm",
      "stpm",
      "uec",
    ],
    image: "magnetic.webp",
    v3: {
      goal: "Explain why magnetic forces bend particle paths without changing speed.",
      level:
        "For 0625 Core, use Wire and reverse the current. Ask, “What happens to the force if only the current reverses?” It reverses while its magnitude stays the same. Reserve charged-particle radius calculations for A2 or IB.",
      setup:
        "Choose Particle with a proton moving across a 5 mT field at 3 Mm/s. Trace the initial velocity and force. Change to an electron, leaving speed and field fixed. Vote on curvature before changing charge. Compare directions separately from the effect of mass on radius.",
      question:
        "In the magnetic field alone, what happens to the particle speed?",
      options: ["It stays constant", "It rises", "It falls"],
      test: "Compare the directions of curvature and the radii. For a wire-based lesson, instead choose Wire and reverse current at fixed field.",
      key: "A",
      why: "The magnetic force is perpendicular to velocity and does no work. The electron curves in the opposite direction with a much smaller radius because its mass is smaller.",
      exit: "If proton speed doubles at fixed perpendicular field, what happens to the radius?",
      answer:
        "It doubles. The magnetic force also doubles, but the centripetal requirement at fixed radius would quadruple.",
    },
    original: {
      setup:
        "Choose Particle with a proton moving across a 5 mT field at 3 Mm/s. Trace the initial velocity and force. Change to an electron, leaving speed and field fixed. Draw the initial velocity before revealing curvature. Use Wire instead if the class has not studied particle paths.",
    },
    outcomes: {
      spm: "F5 4.1 · Use the wire model to predict the force when the current or field reverses.",
      stpm: "17.2–17.3 · Explain why a magnetic force can deflect a moving charge without doing work.",
      uec: "5.3.3–4 · Explain why a magnetic force can deflect a moving charge without doing work.",
    },
  },
  {
    title: "Circular orbits",
    topic: "Fields",
    file: "fields/orbits.html",
    path: "fields/orbits-v3.html",
    levels: [
      "igcse_core",
      "igcse_extended",
      "cie_a2",
      "ib_sl",
      "ib_hl",
      "spm",
      "stpm",
      "uec",
    ],
    image: "orbits.webp",
    v3: {
      goal: "Relate orbital radius to gravitational field strength and orbital period.",
      level:
        "For Core, identify the inward interaction. For SL, focus on field strength. Use orbital calculations with A2 or HL.",
      setup:
        "Select one Earth mass. Compare circular radii of two and four Earth radii. Measure radius from the centre, not from the surface. Ask for a ranking of speed and period before checking the numbers. Keep the central mass fixed.",
      question: "At twice the radius, what is the field strength?",
      options: ["One half", "One quarter", "Twice as large"],
      test: "Record gravitational field strength, orbital speed and period for both radii. Compare ratios, not just differences.",
      key: "B",
      why: "The field follows an inverse-square law. Speed falls to about 0.707 of the original and the period rises by a factor of about 2.83.",
      exit: "Why is an orbiting astronaut apparently weightless if gravity is still present?",
      answer:
        "Both astronaut and spacecraft accelerate together under gravity. There is no supporting contact force in ideal free fall.",
    },
    original: {
      setup:
        "Select one Earth mass. Compare circular radii of two and four Earth radii. Measure radius from the centre, not from the surface. Draw a line from the centre to the satellite. Label radius and altitude separately before comparing orbits.",
    },
    outcomes: {
      spm: "F4 3.1–3.3 · Compare orbital periods at different radii.",
      stpm: "6.4 · Test the relation between the square of period and the cube of orbital radius.",
      uec: "1.1.9, 1.3.7 · Test the relation between the square of period and the cube of orbital radius.",
    },
  },
  {
    title: "Radioactive decay",
    topic: "Nuclear & quantum",
    file: "nuclear/radioactive-decay.html",
    path: "nuclear/radioactive-decay-v3.html",
    levels: [
      "igcse_core",
      "igcse_extended",
      "cie_a2",
      "ib_sl",
      "ib_hl",
      "spm",
      "stpm",
      "uec",
    ],
    image: "radioactive-decay.webp",
    v3: {
      goal: "Distinguish an expected decay curve from a single random trial.",
      level:
        "For Core, use whole half-lives. For A2 or HL, connect a logarithmic plot to the decay constant.",
      setup:
        "Choose 1000 nuclei and a half-life of 10 s. Pause at 10 s and 20 s, then repeat with a new random seed. Contrast with 10 nuclei. Predict a range rather than an exact outcome. Save or write down the number remaining at the same elapsed time in each independent run.",
      question: "How many nuclei must remain at 20 s?",
      options: ["Exactly 250", "No exact number is guaranteed", "Exactly 500"],
      test: "Compare the smooth expectation with actual survivors. Use the same seed to reproduce a run and a different seed to sample again.",
      key: "B",
      why: "The expected count is 1000 × ½ × ½ = 250. Random decay produces fluctuations. Replaying the same seed is not an independent repeat.",
      exit: "Does a nucleus that survived two half-lives have a higher chance of decaying in the next one?",
      answer:
        "No. Its probability of decaying during the next half-life remains one half.",
    },
    original: {
      setup:
        "Choose 1000 nuclei and a half-life of 10 s. Pause at 10 s and 20 s, then repeat with a new random seed. Contrast with 10 nuclei. Mark one nucleus and follow its fate. Write the sample count and the expected count in different columns.",
    },
    outcomes: {
      spm: "F5 6.1 · Identify when half the original nuclei are expected to remain.",
      stpm: "26.2 · Distinguish a statistical half-life from the lifetime of a single nucleus.",
      uec: "6.2.8 · Distinguish a statistical half-life from the lifetime of a single nucleus.",
    },
  },
  {
    title: "Photoelectric effect",
    topic: "Nuclear & quantum",
    file: "nuclear/photoelectric.html",
    path: "nuclear/photoelectric-v3.html",
    levels: ["cie_a2", "ib_hl", "spm", "stpm", "uec"],
    image: "photoelectric.webp",
    v3: {
      goal: "Separate the effects of frequency and intensity on photoemission.",
      level:
        "For A2 and HL, distinguish energy per photon from photons per second. This is a single-photon model.",
      setup:
        "Set work function to 2.3 eV. Begin at 4 × 10¹⁴ Hz and raise intensity to 100%. Then set frequency to 8 × 10¹⁴ Hz with non-zero intensity. Compare two intensities at fixed frequency before changing frequency. Reveal the stopping potential only after the vote.",
      question: "Below threshold, what makes electrons emerge in this model?",
      options: [
        "Sufficiently higher frequency",
        "More intensity alone",
        "Waiting longer",
      ],
      test: "Compare emission below and above threshold. Above threshold, change only intensity and inspect the maximum energy or stopping potential.",
      key: "A",
      why: "The threshold is about 5.56 × 10¹⁴ Hz. At 8 × 10¹⁴ Hz, photon energy is about 3.31 eV, leaving about 1.01 eV of maximum kinetic energy.",
      exit: "What stopping potential corresponds to 1.01 eV maximum kinetic energy?",
      answer:
        "A retarding potential of magnitude 1.01 V. Intensity changes the emission rate, not this maximum energy.",
    },
    original: {
      setup:
        "Set work function to 2.3 eV. Begin at 4 × 10¹⁴ Hz and raise intensity to 100%. Then set frequency to 8 × 10¹⁴ Hz with non-zero intensity. Change intensity below threshold while keeping frequency fixed. Do not adjust both controls until the class has explained the first result.",
    },
    outcomes: {
      spm: "F5 7.2–7.3 · Identify the lowest frequency that can release electrons.",
      stpm: "25.1 · Compare how frequency and intensity affect maximum kinetic energy above threshold.",
      uec: "6.1.2 · Compare how frequency and intensity affect maximum kinetic energy above threshold.",
    },
  },
  {
    title: "Alpha scattering",
    topic: "Nuclear & quantum",
    file: "nuclear/scattering.html",
    path: "nuclear/scattering-v3.html",
    levels: ["igcse_extended", "cie_as", "ib_sl", "ib_hl", "uec"],
    image: "scattering.webp",
    v3: {
      goal: "Use scattering evidence to distinguish two models of positive charge.",
      level:
        "For Extended, AS and SL, focus on evidence for concentrated charge. For HL, investigate energy and approach distance.",
      setup:
        "Choose Compact nucleus with atomic number 79 and energy 5 MeV. Reduce the impact parameter to zero. Repeat with Diffuse sphere using the same incident conditions. Ask for a branch prediction: pass through, deflect slightly or reverse. Repeat with a larger impact parameter.",
      question:
        "Which observation most strongly challenges diffuse positive charge?",
      options: [
        "Most particles going straight",
        "Many small deflections",
        "Rare large-angle deflections",
      ],
      test: "Compare near-head-on trajectories with distant passes. Distinguish a single selected trajectory from how frequently that trajectory would occur.",
      key: "C",
      why: "A concentrated positive charge can exert a very large repulsive force at close approach. A head-on alpha particle can reverse direction without touching a hard surface.",
      exit: "Why are large deflections rare in a beam?",
      answer:
        "Only a small fraction of incident paths pass sufficiently close to the compact nucleus.",
    },
    original: {
      setup:
        "Choose Compact nucleus with atomic number 79 and energy 5 MeV. Reduce the impact parameter to zero. Repeat with Diffuse sphere using the same incident conditions. Trace the initial direction and the final asymptote. Use the same impact parameter for the two charge distributions.",
    },
    outcomes: {
      uec: "6.2.1 · Relate deflections to the concentration of positive charge in the nucleus.",
    },
  },
  {
    title: "Binding energy and reactions",
    topic: "Nuclear & quantum",
    file: "nuclear/binding.html",
    path: "nuclear/binding-v3.html",
    levels: [
      "igcse_extended",
      "cie_a2",
      "ib_sl",
      "ib_hl",
      "spm",
      "stpm",
      "uec",
    ],
    image: "binding.webp",
    v3: {
      goal: "Explain fusion and fission using changes in binding energy.",
      level:
        "For 0625, identify splitting and joining. Use the binding-energy calculation with A2 and IB.",
      setup:
        "Open Binding energy and compare hydrogen-2, helium-4, iron-56 and uranium-235. Switch to Fusion and inspect one reaction. Ask learners to predict the direction of change towards more tightly bound products. Check a single fusion reaction before scaling up.",
      question: "Why can both fusion and fission release energy?",
      options: [
        "Both remove nucleons",
        "Both always make heavier nuclei",
        "Both can produce more tightly bound nuclei",
      ],
      test: "Compare binding energy per nucleon on the chart, then identify the total energy released for a single fusion event.",
      key: "C",
      why: "Light nuclei can fuse and heavy nuclei can split towards more tightly bound products. Compare total binding energies for equal total nucleon number. The displayed D–T reaction releases 17.6 MeV.",
      exit: "What energy would two identical D–T reactions release?",
      answer:
        "35.2 MeV. Multiply the release per reaction, not the binding energy per nucleon.",
    },
    original: {
      setup:
        "Open Binding energy and compare hydrogen-2, helium-4, iron-56 and uranium-235. Switch to Fusion and inspect one reaction. Ask whether the chart gives a total or a value per nucleon. Read the unit before comparing isotopes.",
    },
    outcomes: {
      spm: "F5 6.2 · Distinguish splitting a nucleus from joining light nuclei.",
      stpm: "26.1, 26.3 · Use total binding energies rather than binding energy per nucleon to explain energy release.",
      uec: "6.2.9–10 · Use total binding energies rather than binding energy per nucleon to explain energy release.",
    },
  },
  {
    title: "Stars and expansion",
    topic: "Space",
    file: "space/stars.html",
    path: "space/stars-v3.html",
    levels: ["igcse_core", "igcse_extended", "cie_a2", "ib_sl", "ib_hl"],
    image: "stars.webp",
    v3: {
      goal: "Interpret a recession-speed graph and distinguish it from an H–R diagram.",
      level:
        "For 0625, start with expansion and redshift. For IB, use the H–R diagram instead of the expansion vote. Ask, “At fixed temperature, what happens to luminosity when the radius doubles?” It quadruples because surface area is proportional to radius squared.",
      setup:
        "Select Expansion with Hubble constant 70 km/s/Mpc and distance 100 Mpc. Double the distance at fixed Hubble constant. Then open the H–R diagram for a separate stellar comparison. For expansion, predict a second point on the line. For stars, ask which direction is hotter before revealing stellar readings.",
      question:
        "At 200 Mpc, what recession speed does the linear model predict?",
      options: ["14 000 km/s", "7000 km/s", "35 km/s"],
      test: "Read the gradient of recession speed against distance. For stellar classification, compare stars at a fixed temperature while changing radius.",
      key: "A",
      why: "The gradient gives 70 km/s per Mpc, so doubling distance doubles speed. This is a large-scale model that neglects local peculiar velocities.",
      exit: "On the H–R diagram, why can a cool giant be more luminous than a hot dwarf?",
      answer:
        "Its much larger radiating area can outweigh the lower power emitted per unit area. Temperature increases towards the left.",
    },
    original: {
      setup:
        "Select Expansion with Hubble constant 70 km/s/Mpc and distance 100 Mpc. Double the distance at fixed Hubble constant. Then open the H–R diagram for a separate stellar comparison. Use the expansion plot and stellar diagram as two distinct representations. Read both horizontal axes aloud.",
    },
    outcomes: {},
  },
  {
    title: "Single-slit diffraction",
    topic: "Waves",
    path: "waves/diffraction-v3.html",
    image: "diffraction.webp",
    levels: [
      "igcse_core",
      "igcse_extended",
      "cie_as",
      "ib_sl",
      "ib_hl",
      "spm",
      "stpm",
      "uec",
    ],
    file: null,
    v3: {
      goal: "Relate the spread of a wave to the ratio of wavelength to gap width.",
      level:
        "Start: Compare the spread from wide and narrow openings at fixed wavelength. Extend: Predict the first minima and measure the width of the central maximum.",
      setup:
        "Compare gap ratios 1 and 4. Reset, then double the optical slit width from 0.20 to 0.40 mm at 500 nm and 2 m.",
      question:
        "What happens to the central bright width when slit width doubles?",
      options: ["Doubles", "Approximately halves", "Stays constant"],
      key: "B",
      why: "The first minimum satisfies a sin θ = λ. At small angles, width is approximately 2Dλ/a.",
      test: "Read the central widths near 10 mm and 5 mm. Move the probe to the first minimum.",
      exit: "Does the frequency change at the opening?",
      answer: "No. The same source drives the wave on both sides.",
    },
    original: {},
    outcomes: {
      spm: "F4 5.5 · Compare the spread from wide and narrow openings at fixed wavelength.",
      stpm: "24.5 · Predict the first minima and measure the width of the central maximum.",
      uec: "4.3.3 · Predict the first minima and measure the width of the central maximum.",
    },
  },
  {
    title: "Concave and convex mirrors",
    topic: "Light",
    path: "light/mirrors-v3.html",
    image: "mirrors.webp",
    levels: ["spm", "stpm", "uec"],
    file: null,
    v3: {
      goal: "Find a mirror image by tracing reflected rays and their virtual extensions.",
      level:
        "Start: Compare image orientation and size for concave and convex mirrors. Extend: Calculate signed image distance and test whether a screen can capture the image.",
      setup:
        "Use a concave mirror with focal length 10 cm. Move the object from 30 cm to 6 cm through the focus.",
      question: "At 6 cm where is the image?",
      options: ["On the screen", "At the focus", "Behind the mirror"],
      key: "C",
      why: "The reflected rays diverge. Their extensions intersect 15 cm behind the mirror, with magnification +2.5.",
      test: "Use Object only for the vote. Reveal both rays. At 30 cm try the screen at 15 cm.",
      exit: "Can a convex mirror form a real image of a real object here?",
      answer: "No. Reflected rays diverge throughout this model.",
    },
    original: {},
    outcomes: {
      spm: "F4 6.6.1 · Compare image position, size and orientation for spherical mirrors.",
      stpm: "23.1 · Calculate signed image distance and test whether a screen can capture the image.",
      uec: "3.1.3 · Find a mirror image by tracing reflected rays and their virtual extensions.",
    },
  },
  {
    title: "Damping and resonance",
    topic: "Dynamics",
    path: "dynamics/resonance-v3.html",
    image: "resonance.webp",
    levels: ["cie_a2", "ib_hl", "ib_sl", "spm", "stpm"],
    file: null,
    v3: {
      goal: "Compare free decay with the steady response to a periodic driving force.",
      level:
        "Start: Identify how damping changes oscillations and resonance. Extend: Compare the frequency of maximum displacement with the undamped natural frequency.",
      setup:
        "Compare free motion at damping ratios 0.1, 1 and 1.4. Select Driven response with natural frequency 1 Hz.",
      question: "How does increasing damping change the displacement peak?",
      options: ["Lower and broader", "Higher and narrower", "Unchanged"],
      key: "A",
      why: "Damping removes energy. Enough damping removes the non-zero-frequency displacement peak altogether.",
      test: "Compare 0.1 and 0.4 at several driving frequencies. Read the vertical scale each time.",
      exit: "Must maximum displacement occur at exactly the natural frequency?",
      answer:
        "No. With viscous damping the displacement peak is shifted below it.",
    },
    original: {},
    outcomes: {
      spm: "F4 5.2 · Identify how damping changes oscillations and resonance.",
      stpm: "20.4–20.5 · Compare the frequency of maximum displacement with the undamped natural frequency.",
    },
  },
  {
    title: "Transformers and transmission",
    topic: "Electricity",
    path: "electricity/transformer-v3.html",
    image: "transformer.webp",
    levels: ["igcse_core", "igcse_extended", "spm", "uec"],
    file: null,
    v3: {
      goal: "Connect turns ratio to voltage, current and transmission loss.",
      level:
        "Start: Predict whether a secondary coil steps voltage up or down. Extend: Compare cable heating at constant delivered power, including the line voltage drop.",
      setup:
        "Compare ratios 2 and 4 at 120 V nominal primary, 1200 W delivered and 2 Ω line resistance.",
      question: "If receiving voltage doubles, what happens to cable loss?",
      options: ["Doubles", "Halves", "Falls to a quarter"],
      key: "C",
      why: "The current halves, so the resistive loss falls from 50 W to 12.5 W at fixed delivered power.",
      test: "Inspect the voltage drop and source voltage. Explain why the source is adjusted between trials.",
      exit: "Does a step-up transformer create power?",
      answer:
        "No. Its higher output voltage is accompanied by lower current for the same transferred power.",
    },
    original: {},
    outcomes: {
      spm: "F5 4.3 · Connect turns ratio to voltage, current and transmission loss.",
      uec: "5.4.3 · Compare cable heating at constant delivered power, including the line voltage drop.",
    },
  },
  {
    title: "Hydrogen line spectra",
    topic: "Nuclear & quantum",
    path: "nuclear/hydrogen-v3.html",
    image: "hydrogen.webp",
    levels: ["cie_a2", "ib_hl", "ib_sl", "stpm", "uec"],
    file: null,
    v3: {
      goal: "Link discrete atomic energies to emission and absorption lines.",
      level:
        "Start: Identify the energy levels involved in a photon transition. Extend: Calculate photon wavelength and distinguish excitation from ionisation.",
      setup:
        "Set emission from level 3 to 2. Switch to absorption and compare wavelength.",
      question: "For the reverse transition, what changes?",
      options: [
        "Wavelength",
        "Direction of energy transfer",
        "Photon energy magnitude",
      ],
      key: "B",
      why: "Both directions require the same energy difference. The atom releases or absorbs a photon near 656 nm.",
      test: "Increase the upper level while keeping the lower level fixed. Compare the line positions.",
      exit: "Which photon carries more energy, red or violet?",
      answer: "Violet. Its wavelength is shorter.",
    },
    original: {},
    outcomes: {
      stpm: "25.3 · Link discrete atomic energies to emission and absorption lines.",
      uec: "6.2.4 · Calculate photon wavelength and distinguish excitation from ionisation.",
    },
  },
  {
    title: "First law and gas processes",
    topic: "Thermal physics",
    path: "thermal/gas-processes-v3.html",
    image: "gas-processes.webp",
    levels: ["cie_a2", "ib_hl", "stpm", "uec"],
    file: null,
    v3: {
      goal: "Compare work, heat and internal energy along four ideal-gas paths.",
      level:
        "Start: Identify which variable stays fixed on each path. Extend: Reconcile the signed area under a pressure–volume graph with the first law.",
      setup:
        "Choose isothermal expansion to twice the starting volume. Play to the end. Compare with an adiabatic expansion to the same volume.",
      question:
        "What happens to internal energy during isothermal expansion of an ideal gas?",
      options: ["It stays fixed", "It falls", "It rises"],
      key: "A",
      why: "Internal energy depends only on temperature. Heat supplied replaces the energy transferred as work.",
      test: "Compare the two final temperatures and explain the sign convention used on the page.",
      exit: "During adiabatic compression, what increases the gas energy?",
      answer: "Work done on the gas, with no heat input.",
    },
    original: {},
    outcomes: {
      stpm: "11.3–11.4 · Reconcile the signed area under a pressure–volume graph with the first law.",
      uec: "2.5.6 · Reconcile the signed area under a pressure–volume graph with the first law.",
    },
  },
  {
    title: "Series RLC circuits",
    topic: "Electricity",
    path: "electricity/rlc-v3.html",
    image: "rlc.webp",
    levels: ["stpm", "uec"],
    file: null,
    v3: {
      goal: "Relate current, impedance and phase to the drive frequency of a series circuit.",
      level:
        "Start: Identify whether current leads or lags the supply voltage. Extend: Find the resonance frequency and explain cancellation of the reactive voltages.",
      setup:
        "Set 100 mH, 100 µF and 30 Ω. Change frequency from 20 Hz to about 50.3 Hz, then to 100 Hz.",
      question: "At resonance, which quantity is smallest?",
      options: ["Current", "Impedance", "Resistor voltage"],
      key: "B",
      why: "Inductive and capacitive reactances cancel. Only the resistance limits the current, which reaches 0.40 A at 12 V.",
      test: "Compare the supply vector with the resistor vector. Switch to time traces to examine phase.",
      exit: "Would doubling R move the ideal current peak along the frequency axis?",
      answer: "No. Its height halves but its frequency is fixed by L and C.",
    },
    original: {},
    outcomes: {
      stpm: "19.4 · Find the resonance frequency and explain cancellation of the reactive voltages.",
      uec: "5.4.2 · Relate current, impedance and phase to the drive frequency of a series circuit.",
    },
  },
  {
    title: "X-ray diffraction",
    topic: "Nuclear & quantum",
    path: "nuclear/bragg-v3.html",
    image: "bragg.webp",
    levels: ["stpm", "uec"],
    file: null,
    v3: {
      goal: "Find the angles for constructive X-ray reflection from parallel planes.",
      level:
        "Start: Distinguish the glancing angle from the scattering angle. Extend: Determine plane spacing from a Bragg maximum and test allowed orders.",
      setup:
        "Set wavelength and plane spacing to 150 pm. Inspect the first peak near a glancing angle of 30°.",
      question: "What scattering angle corresponds to this peak?",
      options: ["15°", "30°", "60°"],
      key: "C",
      why: "The angle between the incident direction and reflected direction is twice the glancing angle.",
      test: "Increase the number of planes. Check that the peaks sharpen without shifting.",
      exit: "Can an order with nλ greater than 2d appear?",
      answer: "No. It would require a sine greater than one.",
    },
    original: {},
    outcomes: {
      stpm: "25.4 · Determine plane spacing from a Bragg maximum and test allowed orders.",
      uec: "6.2.6 · Find the angles for constructive X-ray reflection from parallel planes.",
    },
  },
  {
    title: "Hydraulic lift",
    topic: "Forces & energy",
    path: "forces/hydraulics-v3.html",
    image: "hydraulics.webp",
    levels: ["spm", "uec"],
    file: null,
    v3: {
      goal: "Explain why a hydraulic lift multiplies force but not work.",
      level:
        "Start: Compare piston travel for two different cross-sectional areas. Extend: Check the work done at each piston and the volume displaced.",
      setup:
        "Set piston areas to 10 and 100 cm², input force to 100 N and input stroke to 20 cm. Play the full stroke.",
      question: "How far does the output piston move?",
      options: ["2 cm", "20 cm", "200 cm"],
      key: "A",
      why: "The input displaces 200 cm³ of liquid, so the larger piston travels 2 cm. Both sides transfer 20 J.",
      test: "Read both forces and distances at the end. Multiply each pair using metres.",
      exit: "Why is this not a source of free energy?",
      answer: "Force increases by the same factor by which travel decreases.",
    },
    original: {},
    outcomes: {
      spm: "F5 2.4 · Explain why a hydraulic lift multiplies force but not work.",
      uec: "1.5.1 · Apply Pascal’s principle to compare forces on pistons of different areas.",
    },
  },
  {
    title: "Venturi tube",
    topic: "Forces & energy",
    path: "forces/venturi-v3.html",
    image: "venturi.webp",
    levels: ["spm", "uec"],
    file: null,
    v3: {
      goal: "Explain how a narrower horizontal pipe changes flow speed and static pressure.",
      level:
        "Start: Compare the speeds and pressure columns at two sections. Extend: Combine continuity and Bernoulli’s equation to predict the pressure difference.",
      setup:
        "Compare equal sections, then halve the throat area while holding the inlet speed at 1 m/s.",
      question: "Which pair describes the throat?",
      options: [
        "Lower speed and pressure",
        "Higher speed and pressure",
        "Higher speed, lower static pressure",
      ],
      key: "C",
      why: "The flow speed doubles. The pressure difference is 1.5 kPa for water of density 1000 kg/m³.",
      test: "Read pressure and speed in each section. Repeat at zero flow.",
      exit: "Does a narrow section always have lower pressure when the water is stationary?",
      answer: "No. Static pressure at equal elevation is then the same.",
    },
    original: {},
    outcomes: {
      spm: "F5 2.6 · Explain how a narrower horizontal pipe changes flow speed and static pressure.",
      uec: "1.5.5 · Use continuity and Bernoulli’s equation to compare speeds and pressures.",
    },
  },
  {
    title: "Transistor switch and amplifier",
    topic: "Electricity",
    path: "electricity/transistor-v3.html",
    image: "transistor.webp",
    levels: ["spm"],
    file: null,
    v3: {
      goal: "Explain how a small base current controls a larger collector current.",
      level:
        "Start: Identify when an NPN transistor acts as an open or closed switch. Extend: Read the transfer curve and distinguish current gain from saturation.",
      setup:
        "Start at zero input, then raise it past 0.7 V. Increase it further until the collector current stops rising.",
      question: "Why does the current plateau?",
      options: [
        "The load limits it",
        "The base current vanishes",
        "The supply increases",
      ],
      key: "A",
      why: "The collector circuit limits the current to about (6 − 0.2)/500 A = 11.6 mA at the default load and supply.",
      test: "Compare the 1.2 V setup with the saturated preset. Check the collector-emitter voltage.",
      exit: "Is collector current always β times base current?",
      answer:
        "No. That approximation applies in the active region but not in saturation.",
    },
    original: {},
    outcomes: {
      spm: "F5 5.3 · Explain how a small base current controls a larger collector current.",
    },
  },
  {
    title: "Rotating platform and flywheel",
    topic: "Dynamics",
    path: "dynamics/flywheel-v3.html",
    image: "flywheel.webp",
    levels: ["ib_hl", "stpm"],
    file: null,
    v3: {
      goal: "Compare angular momentum and rotational energy when mass moves radially.",
      level:
        "Start: Observe how pulling masses towards the axis changes angular speed. Extend: Relate torque to angular acceleration and separate internal work from external torque.",
      setup:
        "At fixed angular momentum, reduce the radius from 1 m to 0.5 m with two 2 kg masses.",
      question: "Which quantity increases?",
      options: ["Angular momentum", "Angular speed", "Moment of inertia"],
      key: "B",
      why: "Inertia falls from 5 to 2 kg m². At 5 kg m²/s, angular speed rises from 1 to 2.5 rad/s.",
      test: "Check the rotational energy change. Then select constant torque and compare angular momentum at 0 and 4 s.",
      exit: "Where does the extra rotational energy come from when the masses move inward?",
      answer: "Work done by the mechanism pulling the masses inward.",
    },
    original: {},
    outcomes: {
      stpm: "7.2–7.4 · Compare angular momentum and rotational energy when mass moves radially.",
    },
  },
  {
    title: "Uncertainty and graphical analysis",
    topic: "Measurement",
    path: "measurement/uncertainty-v3.html",
    image: "uncertainty.webp",
    levels: ["cie_as", "ib_sl", "ib_hl", "stpm", "spm"],
    file: null,
    v3: {
      goal: "Use error bars to bound the gradient of a straight line and estimate a derived uncertainty.",
      level:
        "Start: Distinguish random scatter from a common zero offset. Extend: Compare a least-squares gradient with the steepest and shallowest acceptable lines.",
      setup:
        "Display gradient bounds. Increase the common zero offset while leaving all other inputs fixed.",
      question: "Which fitted quantity changes?",
      options: ["Gradient only", "Intercept only", "Both"],
      key: "B",
      why: "The same vertical shift cancels in every force difference. A free-intercept fit shifts vertically without changing slope.",
      test: "Compare the best gradient and the last-point ratio before and after adding the offset.",
      exit: "Why might F/x at one point be misleading?",
      answer:
        "It assumes a zero intercept. A common offset changes the ratio even when the fitted gradient stays constant.",
    },
    original: {},
    outcomes: {
      spm: "F4 1.2.1 · Interpret the relationship between two variables using the graph. Error bounds are an extension.",
      stpm: "1.3 · Compare a least-squares gradient with the steepest and shallowest acceptable lines.",
    },
  },
  {
    title: "Two-dimensional collisions",
    topic: "Dynamics",
    path: "dynamics/planar-collisions-v3.html",
    image: "planar-collisions.webp",
    levels: ["cie_as", "ib_hl", "stpm", "uec"],
    file: null,
    v3: {
      goal: "Resolve an oblique collision into normal and tangential components and check momentum in both axes.",
      level:
        "Start: Predict which way the stationary puck will move. Extend: Test conservation of both momentum components and the effect of restitution on kinetic energy.",
      setup:
        "Use equal masses, restitution 1 and a 35° normal. Stop at contact, then continue.",
      question: "What is the angle between the outgoing velocity vectors?",
      options: ["35°", "55°", "90°"],
      key: "C",
      why: "For equal masses and elastic contact the incoming normal component transfers to B while A retains the perpendicular tangential component.",
      test: "Check opposite vertical momenta. Lower restitution and compare kinetic energies.",
      exit: "Does lost kinetic energy imply lost momentum?",
      answer:
        "No. Both momentum components remain conserved for this isolated pair.",
    },
    original: {},
    outcomes: {
      stpm: "3.3 · Resolve an oblique collision into normal and tangential components and check momentum in both axes.",
      uec: "1.3.9 · Check conservation of momentum along each axis. Oblique impact mechanics are an extension.",
    },
  },
  {
    title: "Banked roads and friction",
    topic: "Dynamics",
    path: "dynamics/banked-turn-v3.html",
    image: "banked-turn.webp",
    levels: ["cie_a2", "ib_sl", "ib_hl", "uec", "stpm"],
    file: null,
    v3: {
      goal: "Resolve the forces on a vehicle following a horizontal circular path on a banked road.",
      level:
        "Start: Identify which force components provide the inward resultant. Extend: Find the static friction needed at a chosen speed and compare with the available limit.",
      setup:
        "Choose a 20° bank with radius 60 m. Compare speeds of 5 and 25 m/s.",
      question:
        "At a speed well below the design speed, friction must act in which direction to hold the path?",
      options: ["Up the slope", "Down the slope", "Vertically down"],
      key: "A",
      why: "At low speed gravity would cause sliding down the bank. Friction must oppose that tendency.",
      test: "Compare required friction with its maximum. Set the coefficient to zero and identify the design speed.",
      exit: "Does vehicle mass change the frictionless design speed?",
      answer:
        "No. It cancels when the horizontal and vertical component equations are divided.",
    },
    original: {},
    outcomes: {
      stpm: "5.3 · Resolve the forces that provide the inward resultant on a horizontal circle.",
      uec: "1.1.8 · Resolve the forces on a vehicle following a horizontal circular path on a banked road.",
    },
  },
  {
    title: "Stress, strain and Young modulus",
    topic: "Forces & energy",
    path: "forces/stress-strain-v3.html",
    image: "stress-strain.webp",
    levels: ["cie_as", "stpm", "spm"],
    file: null,
    v3: {
      goal: "Distinguish a material’s Young modulus from the stiffness of a particular wire.",
      level:
        "Start: Compare extensions of wires with different lengths and areas. Extend: Find the initial gradient and estimate permanent strain after unloading beyond yield.",
      setup:
        "Choose 200 GPa and 0.15% peak strain. Double cross-sectional area while holding the strain fixed.",
      question: "Which quantity doubles?",
      options: ["Stress", "Force", "Young modulus"],
      key: "B",
      why: "Fixed elastic strain gives fixed stress. Force is stress times cross-sectional area.",
      test: "Compare the force and extension at two areas. Select the permanent-extension preset and follow the unloading line.",
      exit: "Does a return to zero force imply zero extension?",
      answer:
        "Only for fully recoverable deformation. Plastic strain remains after unloading.",
    },
    original: {},
    outcomes: {
      spm: "F5 1.4 · Relate load to extension in the proportional region. Young modulus is an extension.",
      stpm: "9.1–9.3 · Find the initial gradient and estimate permanent strain after unloading beyond yield.",
    },
  },
  {
    title: "Calorimetry and heat loss",
    topic: "Thermal physics",
    path: "thermal/calorimetry-v3.html",
    image: "calorimetry.webp",
    levels: ["igcse_extended", "cie_a2", "ib_sl", "ib_hl", "spm", "uec"],
    file: null,
    v3: {
      goal: "Measure the bias in a specific heat capacity estimate when heat escapes.",
      level:
        "Start: Compare temperature rises with and without heat loss. Extend: Use an energy balance to interpret heating and cooling gradients.",
      setup:
        "Run the heater for 120 s with heat loss at 4 W/K, then repeat with zero loss.",
      question:
        "Ignoring heat loss makes the calculated specific heat capacity what?",
      options: ["Too small", "Unchanged", "Too large"],
      key: "C",
      why: "Not all the electrical energy warms the sample. Dividing the full input by a smaller temperature rise overestimates the specific heat capacity.",
      test: "Compare temperatures at switch-off. Explain why the insulated trace stays flat after 120 s.",
      exit: "Why does the cooling rate decrease?",
      answer:
        "As the temperature excess falls, less energy escapes per second.",
    },
    original: {},
    outcomes: {
      spm: "F4 4.2 · Measure the bias in a specific heat capacity estimate when heat escapes.",
      uec: "2.1.3 · Measure the bias in a specific heat capacity estimate when heat escapes.",
    },
  },
  {
    title: "Heat engines and efficiency",
    topic: "Thermal physics",
    path: "thermal/heat-engine-v3.html",
    image: "heat-engine.webp",
    levels: ["ib_hl"],
    file: null,
    v3: {
      goal: "Track energy transfers and compare an engine’s efficiency with the Carnot limit.",
      level:
        "Start: Balance energy input against useful work and rejected heat. Extend: Test how reservoir temperatures constrain work and entropy generation.",
      setup:
        "Choose 600 K and 300 K with 1000 J input. Set the engine to 60% of the ideal efficiency.",
      question: "What work is delivered per cycle?",
      options: ["300 J", "500 J", "600 J"],
      key: "A",
      why: "The ideal efficiency is 0.5, so the actual efficiency is 0.6 × 0.5 = 0.3.",
      test: "Select the reversible limit. Compare rejected heat and reservoir entropy change.",
      exit: "Can a reversible engine turn all the heat into work at these temperatures?",
      answer: "No. It must reject 500 J per cycle.",
    },
    original: {},
    outcomes: {},
  },
  {
    title: "Beats and tuning forks",
    topic: "Waves",
    path: "waves/beats-v3.html",
    image: "beats.webp",
    levels: ["stpm"],
    file: null,
    v3: {
      goal: "Relate periodic changes in loudness to the difference between two frequencies.",
      level:
        "Start: Count amplitude maxima and predict what happens as pitches approach one another. Extend: Compare the beat rate with the much higher frequency of the sound oscillations.",
      setup:
        "Compare 440 and 444 Hz. Reduce the second frequency to 441 Hz, then 440 Hz.",
      question: "How many loudness maxima per second occur for the first pair?",
      options: ["2", "4", "442"],
      key: "B",
      why: "The amplitude envelope repeats four times per second, even though the carrier oscillates hundreds of times.",
      test: "Use the marked peaks or listen briefly. Lower the second amplitude to 50%.",
      exit: "Do unequal amplitudes give complete silence at the beats’ minima?",
      answer: "No. The smaller wave cannot fully cancel the larger one.",
    },
    original: {},
    outcomes: {
      stpm: "22.4 · Relate periodic changes in loudness to the difference between two frequencies.",
    },
  },
  {
    title: "Ripple tank",
    topic: "Waves",
    path: "waves/ripple-tank-v3.html",
    image: "ripple-tank.webp",
    levels: [
      "igcse_core",
      "igcse_extended",
      "spm",
      "uec",
      "ib_sl",
      "ib_hl",
      "cie_as",
      "stpm",
    ],
    file: null,
    v3: {
      goal: "Compare reflection, refraction and two-source interference in a ripple tank.",
      level:
        "Start: Track wavefront direction and spacing on either side of a boundary. Extend: Use phase continuity to relate wave speed, wavelength and direction.",
      setup:
        "Select Refraction and reduce the speed ratio from 1 to 0.6. Keep wavelength and angle fixed in the upper medium.",
      question: "Which quantity crosses the boundary unchanged?",
      options: ["Frequency", "Wave speed", "Wavelength"],
      key: "A",
      why: "The source fixes the frequency. A slower wave has a shorter wavelength and bends towards the normal at oblique incidence.",
      test: "Read the new wavelength. Compare with the reflection view and then the two coherent sources.",
      exit: "What happens on the perpendicular bisector of two in-phase sources?",
      answer: "The paths are equal, so the waves reinforce.",
    },
    original: {},
    outcomes: {
      spm: "F4 5.3, 5.4, 5.6 · Compare reflection, refraction and interference of water waves.",
      stpm: "21.3 · Identify reinforcement and cancellation in the two-source pattern.",
      uec: "4.2.3 · Compare reflection, refraction and two-source interference in a ripple tank.",
    },
  },
  {
    title: "Microscope and telescope",
    topic: "Light",
    path: "light/instruments-v3.html",
    image: "instruments.webp",
    levels: ["spm", "uec", "stpm"],
    file: null,
    v3: {
      goal: "Trace the intermediate image through two converging lenses in normal adjustment.",
      level:
        "Start: Identify which lens forms the real intermediate image. Extend: Calculate angular magnification and the lens separation for relaxed viewing.",
      setup:
        "Select the telescope at 20 cm and 5 cm. Halve the eyepiece focal length.",
      question: "What happens to angular magnification?",
      options: ["It halves", "It is unchanged", "It doubles"],
      key: "C",
      why: "The ratio of the objective focal length to the eyepiece focal length doubles.",
      test: "Check that the lens spacing changes to keep outgoing rays parallel. Switch to the microscope.",
      exit: "Where must the intermediate image be for relaxed viewing?",
      answer: "At the front focal plane of the eyepiece.",
    },
    original: {},
    outcomes: {
      spm: "F4 6.5.2 · Trace the intermediate image through two converging lenses in normal adjustment.",
      stpm: "23.3 · Trace the intermediate image in a combination of two thin lenses.",
      uec: "3.2.7 · Trace the intermediate image through two converging lenses in normal adjustment.",
    },
  },
  {
    title: "Thin-film interference",
    topic: "Light",
    path: "light/thin-film-v3.html",
    image: "thin-film.webp",
    levels: ["stpm", "uec"],
    file: null,
    v3: {
      goal: "Relate optical path and reflection phase changes to the reflected intensity.",
      level:
        "Start: Identify when reflection introduces a half-cycle change. Extend: Predict maxima and minima for one or two phase reversals.",
      setup:
        "Set a 100 nm film of index 1.5 at 600 nm wavelength with air on both sides.",
      question: "With one phase reversal, what is the reflected result?",
      options: ["Maximum", "Minimum", "Half maximum"],
      key: "A",
      why: "The round trip adds half a cycle. The relative reflection shift adds another half cycle, so they reinforce.",
      test: "Switch to higher-index backing and compare the reflected intensity.",
      exit: "What thickness increment restores the original intensity pattern?",
      answer: "λ/(2n), or 200 nm at these settings.",
    },
    original: {},
    outcomes: {
      stpm: "24.4 · Relate optical path and reflection phase changes to the reflected intensity.",
      uec: "4.3.2 · Identify constructive and destructive interference of light. Film phase changes are an extension.",
    },
  },
  {
    title: "Wheatstone bridge and potentiometer",
    topic: "Electricity",
    path: "electricity/null-methods-v3.html",
    image: "null-methods.webp",
    levels: ["cie_as", "stpm", "uec"],
    file: null,
    v3: {
      goal: "Balance a bridge or a potentiometer using a zero detector reading.",
      level:
        "Start: Locate a null without drawing current from the test source. Extend: Infer an unknown resistance or e.m.f. from a balance condition.",
      setup:
        "Select the bridge at 100, 150, 200 and 300 Ω. Double supply voltage from 4 to 8 V.",
      question: "What changes at the balanced bridge?",
      options: [
        "The required ratio",
        "The branch currents",
        "The detector reading",
      ],
      key: "B",
      why: "Each branch current doubles but both midpoint potentials scale equally. Their difference remains zero.",
      test: "Disturb one arm. Recover the null. Select the potentiometer and move its contact towards balance.",
      exit: "What if the test e.m.f. exceeds the supply across the entire wire?",
      answer: "No contact position can produce a null.",
    },
    original: {},
    outcomes: {
      stpm: "16.4 · Balance a bridge or a potentiometer using a zero detector reading.",
      uec: "5.2.7 · Apply the circuit laws at bridge balance. The potentiometer is an extension.",
    },
  },
  {
    title: "Resistivity and wire dimensions",
    topic: "Electricity",
    path: "electricity/resistivity-v3.html",
    image: "resistivity.webp",
    levels: [
      "igcse_core",
      "igcse_extended",
      "cie_as",
      "ib_hl",
      "ib_sl",
      "spm",
      "stpm",
      "uec",
    ],
    file: null,
    v3: {
      goal: "Connect the resistance of a uniform wire to its length, cross-section and material.",
      level:
        "Start: Predict the effect of changing length or diameter. Extend: Determine resistivity from the gradient of resistance against length.",
      setup:
        "Choose copper wire, length 2 m and diameter 0.5 mm. Double the diameter.",
      question: "What happens to resistance?",
      options: ["Halved", "Doubled", "Reduced to one quarter"],
      key: "C",
      why: "The area is proportional to diameter squared. At fixed length and resistivity the resistance falls to one quarter.",
      test: "Compare the length graph with the inverse-area graph. Record resistance at three lengths.",
      exit: "How can resistivity be determined from the length graph?",
      answer:
        "Multiply its gradient by the cross-sectional area in square metres.",
    },
    original: {},
    outcomes: {
      spm: "F5 3.2.3 · Connect the resistance of a uniform wire to its length, cross-section and material.",
      stpm: "15.4 · Connect the resistance of a uniform wire to its length, cross-section and material.",
      uec: "5.2.3 · Connect the resistance of a uniform wire to its length, cross-section and material.",
    },
  },
  {
    title: "Moving-coil galvanometer",
    topic: "Electricity",
    path: "electricity/galvanometer-v3.html",
    image: "galvanometer.webp",
    levels: ["cie_a2", "cie_as", "spm", "uec"],
    file: null,
    v3: {
      goal: "Link the turning effect on a current-carrying coil to a pointer reading.",
      level:
        "Start: Observe the direction of deflection and identify a null current. Extend: Balance magnetic torque against spring torque and calculate current sensitivity.",
      setup:
        "Choose +30 µA. Predict the pointer direction when the current is reversed.",
      question: "What changes when only current reverses?",
      options: ["Deflection sign", "Deflection magnitude", "Spring constant"],
      key: "A",
      why: "The magnetic torque reverses but has the same magnitude. The balancing spring twist reverses too.",
      test: "Compare the reversed preset and zero current. Double the turn count within the scale.",
      exit: "Would a stiffer spring increase sensitivity?",
      answer: "No. It requires more torque per radian of rotation.",
    },
    original: {},
    outcomes: {
      spm: "F5 4.1 · Observe the direction of deflection and identify a null current.",
      uec: "5.3.3 · Relate the magnetic forces on opposite sides of a coil to the turning effect.",
    },
  },
  {
    title: "Velocity selector and mass spectrometer",
    topic: "Fields",
    path: "fields/velocity-selector-v3.html",
    image: "velocity-selector.webp",
    levels: ["cie_a2", "ib_hl", "ib_sl", "stpm", "uec"],
    file: null,
    v3: {
      goal: "Balance electric and magnetic forces, then separate transmitted ions by mass-to-charge ratio.",
      level:
        "Start: Predict which way a positive ion deflects in crossed fields. Extend: Find the selected speed and compare radii in a separate analysing field.",
      setup:
        "Set 10 kV/m and 0.10 T. Compare 80, 100 and 120 km/s. Re-select 100 km/s before changing mass.",
      question: "Which speed passes straight through?",
      options: ["80 km/s", "100 km/s", "120 km/s"],
      key: "B",
      why: "Balance gives 10 000 ÷ 0.10 = 100 000 m/s. The charge cancels and mass is absent.",
      test: "Compare the analyser radii for masses 20 u and 22 u with equal charges. Check the axis scale.",
      exit: "What if the ion charge doubles at the same speed and mass?",
      answer:
        "The selected speed stays the same but the analysing radius halves.",
    },
    original: {},
    outcomes: {
      stpm: "17.2, 17.6 · Compare crossed-field balance with magnetic deflection. Ion separation is an application.",
      uec: "5.3.4 · Predict the magnetic force and radius of a moving ion in the analysing field.",
    },
  },
  {
    title: "Electron diffraction",
    topic: "Nuclear & quantum",
    path: "nuclear/electron-diffraction-v3.html",
    image: "electron-diffraction.webp",
    levels: ["cie_a2", "ib_hl", "stpm", "uec", "spm"],
    file: null,
    v3: {
      goal: "Predict how accelerating voltage changes an electron diffraction ring.",
      level:
        "Start: Compare the ring radius at two electron speeds. Extend: Combine the de Broglie relation with Bragg diffraction and screen geometry.",
      setup:
        "Compare 1000 V with 4000 V at fixed screen distance and crystal spacing.",
      question:
        "What happens to wavelength when accelerating voltage quadruples?",
      options: ["It doubles", "It falls to a quarter", "It halves"],
      key: "C",
      why: "Momentum is proportional to the square root of voltage. The de Broglie wavelength is inversely proportional to momentum.",
      test: "Compare wavelength and radius ratios. Explain why the radius ratio is only approximately one half.",
      exit: "What if the screen distance doubles at fixed voltage?",
      answer:
        "The physical radius doubles while the scattering angle is unchanged.",
    },
    original: {},
    outcomes: {
      spm: "F5 7.1.3 · Relate electron momentum to wavelength. The ring geometry is an extension.",
      stpm: "25.2 · Predict how accelerating voltage changes an electron diffraction ring.",
      uec: "6.1.5 · Predict how accelerating voltage changes an electron diffraction ring.",
    },
  },
  {
    title: "Absorption and detector statistics",
    topic: "Nuclear & quantum",
    path: "nuclear/detector-v3.html",
    image: "detector.webp",
    levels: ["igcse_core", "igcse_extended", "cie_a2", "stpm", "ib_hl"],
    file: null,
    v3: {
      goal: "Separate background fluctuations from attenuation in repeated photon counts.",
      level:
        "Start: Estimate a corrected count rate by subtracting the background rate. Extend: Compare Poisson uncertainty in background-subtracted counts for different counting times.",
      setup:
        "Measure counts at zero, one and two half-value layers. Change the trial number for an independent repeat.",
      question: "After one half-value layer which expected quantity halves?",
      options: [
        "Source contribution",
        "Total including background",
        "Background alone",
      ],
      key: "A",
      why: "The source rate halves, while the background rate is unchanged. Subtract the separately measured background rate before comparing trials.",
      test: "At large thickness try several trial numbers. Compare corrected counts at 5 s and 100 s.",
      exit: "Can a measured corrected rate be negative?",
      answer:
        "Yes. Two noisy readings can subtract to a negative estimate even though the physical source rate cannot be negative.",
    },
    original: {},
    outcomes: {
      stpm: "26.2 · Compare repeated counts as evidence of randomness. Absorption is an extension.",
    },
  },
];
