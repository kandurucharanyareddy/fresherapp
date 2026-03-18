// Pro-level BEEE questions by topic
const proBeeeQuestions = {
  "Ohm’s Law": [
    'Analyze the nonlinear I–V characteristics of a diode and explain why Ohm’s law does not apply.',
    'Derive the temperature dependence of resistivity in metals and semiconductors.',
    'Discuss how Ohm’s law is modified in superconductors.'
  ],
  "Kirchhoff’s Current Law (KCL)": [
    'Apply KCL in an AC circuit with capacitive and inductive branches, and explain phase relationships.',
    'Derive KCL using Maxwell’s equations for charge conservation.',
    'Discuss limitations of KCL in high-frequency circuits with displacement currents.'
  ],
  "Kirchhoff’s Voltage Law (KVL)": [
    'Apply KVL to a loop containing mutual inductance and derive the governing equations.',
    'Discuss how KVL is modified in circuits with time-varying magnetic fields.',
    'Analyze KVL in a circuit with dependent sources.'
  ],
  "Series and Parallel Circuits": [
    'Derive equivalent resistance for an infinite ladder network.',
    'Compare transient response in series vs. parallel RC circuits.',
    'Discuss practical applications of parallel circuits in fault-tolerant systems.'
  ],
  "Mesh Analysis": [
    'Apply mesh analysis to a circuit with dependent sources.',
    'Derive mesh equations in phasor form for AC circuits.',
    'Discuss computational efficiency of mesh analysis in large-scale networks.'
  ],
  "Nodal Analysis": [
    'Apply nodal analysis to a circuit with voltage-controlled current sources.',
    'Derive nodal equations in matrix form for computer-aided circuit analysis.',
    'Compare nodal analysis with modified nodal analysis in SPICE simulations.'
  ],
  "Superposition Theorem": [
    'Apply superposition theorem to a circuit with sinusoidal sources of different frequencies.',
    'Discuss why superposition cannot be applied to nonlinear circuits.',
    'Demonstrate superposition in analyzing distortion in audio amplifiers.'
  ],
  "Thevenin’s Theorem": [
    'Derive Thevenin equivalent for a circuit with dependent sources.',
    'Apply Thevenin’s theorem to simplify analysis of power systems.',
    'Discuss applications of Thevenin’s theorem in fault analysis.'
  ],
  "Norton’s Theorem": [
    'Derive Norton equivalent for a circuit with multiple sources.',
    'Compare Norton and Thevenin equivalents in terms of computational efficiency.',
    'Apply Norton’s theorem to analyze current distribution in parallel networks.'
  ],
  "Maximum Power Transfer Theorem": [
    'Derive maximum power transfer condition for AC circuits with complex impedances.',
    'Discuss trade-offs between efficiency and maximum power transfer in power systems.',
    'Apply the theorem to design matching networks in communication systems.'
  ],
  "Star–Delta (Y–Δ) Transformation": [
    'Derive Y–Δ transformation equations for impedances in AC circuits.',
    'Apply Y–Δ transformation in analyzing three-phase balanced and unbalanced loads.',
    'Discuss applications of Y–Δ transformation in power distribution networks.'
  ],
  "AC Fundamentals (RMS, Average Value, Form Factor)": [
    'Derive RMS value for a non-sinusoidal periodic waveform.',
    'Compare form factors of sine, square, and triangular waves.',
    'Discuss significance of RMS values in heating effect of AC.'
  ],
  "Phasor Representation": [
    'Derive impedance representation using phasors for RLC circuits.',
    'Explain addition of sinusoidal voltages using phasors with different phase angles.',
    'Discuss applications of phasors in power system analysis.'
  ],
  "RLC Series Circuit": [
    'Derive resonance condition and bandwidth for RLC series circuit.',
    'Discuss phase relationships between voltage and current at resonance.',
    'Apply RLC series circuit analysis in filter design.'
  ],
  "RLC Parallel Circuit": [
    'Derive resonance condition for parallel RLC circuit.',
    'Compare current distribution in parallel RLC circuit at resonance.',
    'Discuss applications of parallel resonance in communication systems.'
  ],
  "Resonance in RLC Circuits": [
    'Derive quality factor (Q) and its relation to bandwidth.',
    'Discuss sharpness of resonance and its applications in radio tuning.',
    'Compare series and parallel resonance circuits in terms of energy storage.'
  ],
  "Power in AC Circuits (Real, Reactive, Apparent Power)": [
    'Derive power triangle and explain its significance.',
    'Discuss role of reactive power in voltage regulation of power systems.',
    'Apply complex power analysis to a three-phase load.'
  ],
  "Power Factor and Power Factor Correction": [
    'Derive expression for power factor in terms of impedance angle.',
    'Discuss economic importance of power factor correction in industries.',
    'Compare capacitor and synchronous condenser methods of correction.'
  ],
  "Three-Phase Circuits (Star and Delta Connections)": [
    'Derive relation between line and phase quantities in star and delta connections.',
    'Discuss advantages of three-phase systems over single-phase.',
    'Analyze power measurement in three-phase systems using two-wattmeter method.'
  ],
  "Electrical Measuring Instruments (PMMC, MI)": [
    'Derive torque equation for PMMC instrument.',
    'Discuss frequency response of MI instruments.',
    'Compare accuracy and applications of PMMC vs. MI instruments.'
  ]
};
// Advance-level BEEE questions by topic
const advanceBeeeQuestions = {
  "Ohm’s Law": [
    'A conductor has resistance varying with temperature. Derive the relation between resistance and temperature using Ohm’s law.',
    'Explain limitations of Ohm’s law with examples of non-ohmic devices.',
    'A filament lamp draws 2 A at 120 V. If voltage is doubled, explain why current does not double.'
  ],
  "Kirchhoff’s Current Law (KCL)": [
    'Apply KCL to a node connected to three branches with currents I1 = 5 A, I2 = -3 A, and I3. Find the unknown current.',
    'Explain how KCL is modified in circuits with capacitors and inductors under AC.',
    'Derive KCL using continuity equation for charge.'
  ],
  "Kirchhoff’s Voltage Law (KVL)": [
    'Apply KVL to a loop containing a resistor, inductor, and capacitor in series.',
    'Derive the differential equation for an RLC series circuit using KVL.',
    'Explain how KVL is affected in circuits with time-varying magnetic fields.'
  ],
  "Series and Parallel Circuits": [
    'Derive the equivalent resistance for n resistors in parallel.',
    'Compare voltage distribution in series vs. parallel circuits.',
    'A circuit has three resistors in parallel: 2 Ω, 3 Ω, and 6 Ω. Find total resistance and current if supply voltage is 12 V.'
  ],
  "Mesh Analysis": [
    'Write mesh equations for a two-loop circuit with shared resistors.',
    'Solve for currents in a circuit with two meshes and a voltage source.',
    'Explain how mesh analysis is extended to AC circuits using impedances.'
  ],
  "Nodal Analysis": [
    'Write nodal equations for a circuit with three nodes and two voltage sources.',
    'Solve for node voltages in a circuit with resistors and a current source.',
    'Compare nodal analysis with mesh analysis in terms of efficiency.'
  ],
  "Superposition Theorem": [
    'Apply superposition theorem to a circuit with two voltage sources and resistors.',
    'Explain why superposition theorem cannot be applied to power calculations directly.',
    'Demonstrate superposition in an AC circuit with sinusoidal sources.'
  ],
  "Thevenin’s Theorem": [
    'Find Thevenin equivalent for a circuit with two resistors and a voltage source.',
    'Explain how Thevenin’s theorem simplifies analysis of complex networks.',
    'Apply Thevenin’s theorem to calculate load current in a given circuit.'
  ],
  "Norton’s Theorem": [
    'Derive Norton equivalent from Thevenin equivalent.',
    'Apply Norton’s theorem to a circuit with multiple sources.',
    'Explain practical applications of Norton’s theorem in circuit design.'
  ],
  "Maximum Power Transfer Theorem": [
    'Derive the condition for maximum power transfer in DC circuits.',
    'Apply the theorem to find load resistance for maximum power in a given circuit.',
    'Explain why maximum power transfer is not always desirable in power systems.'
  ],
  "Star–Delta (Y–Δ) Transformation": [
    'Derive the equations for converting star to delta network.',
    'Apply Y–Δ transformation to simplify a resistive network.',
    'Explain applications of Y–Δ transformation in three-phase circuits.'
  ],
  "AC Fundamentals (RMS, Average Value, Form Factor)": [
    'Derive RMS value of a sinusoidal waveform.',
    'Calculate form factor for a sine wave.',
    'Compare RMS and average values for square and triangular waveforms.'
  ],
  "Phasor Representation": [
    'Represent V(t) = 100 sin(ωt + 30°) as a phasor.',
    'Explain addition of sinusoidal voltages using phasors.',
    'Derive impedance representation using phasors.'
  ],
  "RLC Series Circuit": [
    'Derive the expression for impedance in RLC series circuit.',
    'Calculate resonance frequency for RLC series circuit with given values.',
    'Explain phase relationship between voltage and current at resonance.'
  ],
  "RLC Parallel Circuit": [
    'Derive admittance expression for parallel RLC circuit.',
    'Calculate resonance frequency for parallel RLC circuit.',
    'Compare current distribution in parallel RLC circuit at resonance.'
  ],
  "Resonance in RLC Circuits": [
    'Derive bandwidth and quality factor for RLC resonance.',
    'Explain sharpness of resonance in terms of Q-factor.',
    'Discuss applications of resonance in radio tuning circuits.'
  ],
  "Power in AC Circuits (Real, Reactive, Apparent Power)": [
    'Derive expression for real, reactive, and apparent power in AC circuits.',
    'Calculate power triangle for a circuit with given values of voltage, current, and phase angle.',
    'Explain significance of reactive power in power systems.'
  ],
  "Power Factor and Power Factor Correction": [
    'Derive expression for power factor in terms of phase angle.',
    'Explain methods of power factor correction using capacitors.',
    'Discuss economic importance of power factor correction in industries.'
  ],
  "Three-Phase Circuits (Star and Delta Connections)": [
    'Derive relation between line and phase voltages in star connection.',
    'Derive relation between line and phase currents in delta connection.',
    'Explain advantages of three-phase systems over single-phase.'
  ],
  "Electrical Measuring Instruments (PMMC, MI)": [
    'Explain construction and working of PMMC instrument.',
    'Explain construction and working of MI instrument.',
    'Compare PMMC and MI instruments in terms of applications.'
  ]
};
// Beginner-level BEEE questions by topic
const beginnerBeeeQuestions = {
  "Ohm’s Law": [
    'State Ohm’s law.',
    'A resistor has resistance 10 Ω and current 2 A flows through it. Find the voltage across it.',
    'What happens to current if resistance is doubled while voltage is constant?'
  ],
  "Kirchhoff’s Current Law (KCL)": [
    'State Kirchhoff’s Current Law.',
    'At a node, currents entering are 2 A and 3 A, and one current leaves. Find the current leaving.',
    'Why is KCL based on the principle of conservation of charge?'
  ],
  "Kirchhoff’s Voltage Law (KVL)": [
    'State Kirchhoff’s Voltage Law.',
    'In a closed loop, the sum of voltage drops is 10 V and supply voltage is 12 V. Find the missing drop.',
    'Why is KVL based on conservation of energy?'
  ],
  "Series and Parallel Circuits": [
    'Find the total resistance of three resistors in series: 2 Ω, 3 Ω, and 5 Ω.',
    'Find the total resistance of two resistors in parallel: 4 Ω and 6 Ω.',
    'State one difference between series and parallel circuits.'
  ],
  "Mesh Analysis": [
    'Define mesh in a circuit.',
    'Write KVL equation for a simple two-mesh circuit.',
    'Why is mesh analysis applicable only to planar circuits?'
  ],
  "Nodal Analysis": [
    'Define node in a circuit.',
    'Write KCL equation for a simple two-node circuit.',
    'Why is nodal analysis based on current equations?'
  ],
  "Superposition Theorem": [
    'State the superposition theorem.',
    'Why is superposition theorem applicable only to linear circuits?',
    'In a circuit with two sources, what does superposition theorem allow us to calculate?'
  ],
  "Thevenin’s Theorem": [
    'State Thevenin’s theorem.',
    'What is Thevenin equivalent resistance?',
    'Why is Thevenin’s theorem useful in simplifying circuits?'
  ],
  "Norton’s Theorem": [
    'State Norton’s theorem.',
    'What is Norton equivalent current?',
    'How is Norton’s theorem related to Thevenin’s theorem?'
  ],
  "Maximum Power Transfer Theorem": [
    'State the maximum power transfer theorem.',
    'What is the condition for maximum power transfer?',
    'Why is this theorem important in communication systems?'
  ],
  "Star–Delta (Y–Δ) Transformation": [
    'What is star–delta transformation?',
    'Why is it used in circuit simplification?',
    'Draw the basic star and delta connection.'
  ],
  "AC Fundamentals (RMS, Average Value, Form Factor)": [
    'Define RMS value of AC.',
    'What is the average value of a sine wave?',
    'Define form factor.'
  ],
  "Phasor Representation": [
    'Define phasor.',
    'Represent V = Vm sin(ωt) as a phasor.',
    'Why are phasors useful in AC analysis?'
  ],
  "RLC Series Circuit": [
    'Define resonance in RLC series circuit.',
    'Write the impedance expression for RLC series circuit.',
    'What happens to current at resonance?'
  ],
  "RLC Parallel Circuit": [
    'Write the admittance expression for RLC parallel circuit.',
    'What is resonance in parallel RLC circuit?',
    'Compare current at resonance in series vs. parallel RLC circuits.'
  ],
  "Resonance in RLC Circuits": [
    'Define resonance frequency.',
    'What happens to impedance at resonance in series RLC circuit?',
    'Why is resonance important in radio tuning?'
  ],
  "Power in AC Circuits (Real, Reactive, Apparent Power)": [
    'Define real power.',
    'Define reactive power.',
    'Define apparent power.'
  ],
  "Power Factor and Power Factor Correction": [
    'Define power factor.',
    'Why is low power factor undesirable?',
    'Name one method of power factor correction.'
  ],
  "Three-Phase Circuits (Star and Delta Connections)": [
    'Define star connection.',
    'Define delta connection.',
    'Why are three-phase systems preferred over single-phase?'
  ],
  "Electrical Measuring Instruments (PMMC, MI)": [
    'Expand PMMC and MI.',
    'Which instrument is used for DC measurement?',
    'Which instrument is used for AC measurement?'
  ]
};
// Pro-level E.Physics questions by topic
const proEPhysicsQuestions = {
  'Units and Dimensions': [
    'Use Buckingham’s π-theorem to derive a dimensionless relation for the velocity of fluid flow through a pipe.',
    'Analyze how dimensional analysis can predict scaling laws in astrophysics (e.g., stellar lifetimes).',
    'Discuss limitations of dimensional analysis in deriving complete physical laws.'
  ],
  'Errors and Error Analysis': [
    'Design an experiment to measure gravitational acceleration and perform a full error analysis including systematic and random errors.',
    'Explain how statistical methods (standard deviation, variance) improve reliability in repeated measurements.',
    'Compare precision vs. accuracy in high-energy particle detection experiments.'
  ],
  'Vectors and Vector Algebra': [
    'Derive the vector form of torque and explain its significance in rotational dynamics.',
    'Prove that the curl of a gradient field is always zero and discuss its physical meaning.',
    'Apply vector algebra to analyze forces in a non-planar truss system.'
  ],
  "Newton’s Laws of Motion": [
    'Analyze rocket propulsion using Newton’s third law and conservation of momentum.',
    'Derive the motion of a block on an accelerating wedge using non-inertial frames.',
    'Discuss the role of pseudo forces in explaining centrifugal and Coriolis effects.'
  ],
  'Work, Energy, and Power': [
    'Derive the expression for escape velocity using energy conservation principles.',
    'Analyze energy transfer in an inelastic collision using work-energy theorem.',
    'Discuss efficiency limits of energy conversion in real-world machines.'
  ],
  'Rotational Motion and Rigid Body Dynamics': [
    'Derive the equation of motion for a rolling body on an inclined plane.',
    'Compare angular momentum conservation in planetary motion vs. spinning tops.',
    'Discuss gyroscopic effects in aircraft navigation.'
  ],
  'Oscillations (Simple Harmonic Motion)': [
    'Derive the equation for damped harmonic motion and discuss resonance.',
    'Analyze forced oscillations in mechanical systems and explain resonance curves.',
    'Discuss applications of SHM in seismology and vibration analysis.'
  ],
  'Waves and Sound': [
    'Derive the equation for standing waves in a stretched string.',
    'Explain Doppler effect in sound and its applications in radar technology.',
    'Discuss dispersion of sound waves in different media.'
  ],
  'Interference of Light': [
    'Derive the condition for fringe width in Young’s double-slit experiment.',
    'Discuss applications of interference in thin-film coatings.',
    'Explain Michelson interferometer and its role in measuring small distances.'
  ],
  'Diffraction of Light': [
    'Derive the intensity distribution for single-slit diffraction.',
    'Explain resolving power of optical instruments using diffraction principles.',
    'Discuss applications of diffraction gratings in spectroscopy.'
  ],
  'Polarization of Light': [
    'Derive Brewster’s law and explain its applications.',
    'Discuss polarization by double refraction in calcite crystals.',
    'Explain applications of polarization in 3D movie technology.'
  ],
  'Lasers – Principles and Applications': [
    'Derive the condition for population inversion in a laser system.',
    'Explain the working of a He-Ne laser with energy level diagram.',
    'Discuss applications of lasers in precision surgery.'
  ],
  'Optical Fiber – Construction and Working': [
    'Derive the expression for acceptance angle and numerical aperture of an optical fiber.',
    'Explain signal loss mechanisms in optical fibers.',
    'Discuss applications of optical fibers in medical endoscopy.'
  ],
  'Ultrasonics – Production and Applications': [
    'Explain magnetostrictive method of ultrasonic production.',
    'Discuss applications of ultrasonics in SONAR technology.',
    'Explain how ultrasonics are used in cleaning delicate instruments.'
  ],
  'Electrostatics (Coulomb’s Law, Gauss Law)': [
    'Derive the expression for electric field due to a uniformly charged sphere using Gauss’s law.',
    'Discuss applications of Gauss’s law in capacitor design.',
    'Explain shielding effect in conductors using electrostatics.'
  ],
  'Magnetostatics (Biot–Savart Law, Ampere’s Law)': [
    'Derive the magnetic field inside a toroid using Ampere’s law.',
    'Discuss applications of Biot–Savart law in current-carrying wires.',
    'Explain magnetic field distribution in solenoids.'
  ],
  'Electromagnetic Induction': [
    'Derive the expression for induced emf in a rotating coil.',
    'Discuss applications of electromagnetic induction in electric generators.',
    'Explain eddy currents and their practical uses.'
  ],
  'Maxwell’s Equations (Basics)': [
    'Derive electromagnetic wave equation from Maxwell’s equations.',
    'Discuss displacement current and its role in Ampere’s law.',
    'Explain how Maxwell’s equations unify electricity and magnetism.'
  ],
  'Special Theory of Relativity': [
    'Derive time dilation formula using Lorentz transformations.',
    'Discuss relativistic mass-energy equivalence with applications in nuclear physics.',
    'Explain twin paradox and its resolution.'
  ],
  'Quantum Physics – Dual Nature of Matter': [
    'Derive de Broglie wavelength for electrons accelerated through a potential difference.',
    'Explain Davisson–Germer experiment as proof of matter waves.',
    'Discuss applications of wave-particle duality in electron microscopy.'
  ]
};
// Advance-level E.Physics questions by topic
const advanceEPhysicsQuestions = {
  'Units and Dimensions': [
    'Use dimensional analysis to derive the expression for the time period of a simple pendulum.',
    'Show that the equation v = u + at is dimensionally consistent.',
    'Explain how dimensional analysis can be used to check the validity of physical equations.'
  ],
  'Errors and Error Analysis': [
    'Derive the formula for propagation of errors in multiplication and division.',
    'A length is measured as 10.0 ± 0.1 cm and breadth as 5.0 ± 0.1 cm. Calculate the percentage error in area.',
    'Explain the difference between absolute error, relative error, and percentage error with examples.'
  ],
  'Vectors and Vector Algebra': [
    'Find the angle between two vectors A = 2i + 3j and B = i - j.',
    'Derive the vector equation of a plane passing through a point and perpendicular to a given vector.',
    'Prove that A · (B × C) is a scalar triple product.'
  ],
  "Newton’s Laws of Motion": [
    'Derive the equation of motion for a body sliding down an inclined plane with friction.',
    'Explain the concept of pseudo force in a non-inertial frame with an example.',
    'A block of mass 5 kg is pulled with a force of 20 N on a rough surface (μ = 0.2). Find its acceleration.'
  ],
  'Work, Energy, and Power': [
    'Derive the work-energy theorem.',
    'A body of mass 2 kg is dropped from a height of 10 m. Calculate its kinetic energy just before hitting the ground.',
    'Explain the concept of power and efficiency in machines with examples.'
  ],
  'Rotational Motion and Rigid Body Dynamics': [
    'Derive the expression for kinetic energy of a rotating rigid body.',
    'A solid sphere of mass 2 kg and radius 0.1 m rolls without slipping. Find its moment of inertia.',
    'Explain the parallel axis theorem with an example.'
  ],
  'Oscillations (Simple Harmonic Motion)': [
    'Derive the equation for the time period of a simple harmonic oscillator.',
    'A mass of 0.5 kg attached to a spring (k = 200 N/m) oscillates. Find its frequency.',
    'Explain the difference between free oscillations and forced oscillations.'
  ],
  'Waves and Sound': [
    'Derive the equation of a progressive wave.',
    'A tuning fork of frequency 256 Hz produces resonance in a tube closed at one end. Find the length of the tube for first resonance (speed of sound = 340 m/s).',
    'Explain the Doppler effect with one practical application.'
  ],
  'Interference of Light': [
    'Derive the condition for constructive and destructive interference in Young’s double-slit experiment.',
    'Calculate fringe width in YDSE when wavelength = 600 nm, distance between slits = 0.2 mm, and screen distance = 1 m.',
    'Explain the difference between coherent and incoherent sources.'
  ],
  'Diffraction of Light': [
    'Derive the condition for minima in single-slit diffraction.',
    'Explain the difference between Fresnel and Fraunhofer diffraction.',
    'Calculate angular width of central maximum for a slit of width 0.2 mm and wavelength 500 nm.'
  ],
  'Polarization of Light': [
    'Explain polarization by reflection and derive Brewster’s law.',
    'What is Malus’ law? Derive its mathematical expression.',
    'Discuss one practical application of polarized light.'
  ],
  'Lasers – Principles and Applications': [
    'Derive the condition for population inversion in lasers.',
    'Explain the difference between spontaneous and stimulated emission.',
    'Discuss one industrial application of lasers.'
  ],
  'Optical Fiber – Construction and Working': [
    'Explain the principle of total internal reflection in optical fibers.',
    'Derive the expression for numerical aperture of an optical fiber.',
    'Discuss one medical application of optical fibers.'
  ],
  'Ultrasonics – Production and Applications': [
    'Explain the piezoelectric method of producing ultrasonics.',
    'Discuss the use of ultrasonics in non-destructive testing.',
    'Explain how ultrasonics are used in medical imaging.'
  ],
  'Electrostatics (Coulomb’s Law, Gauss Law)': [
    'Derive the expression for electric field due to an infinite line charge using Gauss’s law.',
    'A charge of 2 μC is placed at a distance of 0.5 m from another charge of –2 μC. Find the force between them.',
    'Explain the concept of electric flux with an example.'
  ],
  'Magnetostatics (Biot–Savart Law, Ampere’s Law)': [
    'Derive the expression for magnetic field at the center of a circular current loop using Biot–Savart law.',
    'Use Ampere’s law to derive the magnetic field inside a long solenoid.',
    'Explain the difference between magnetic induction and magnetic flux density.'
  ],
  'Electromagnetic Induction': [
    'Derive the expression for induced emf in a coil rotating in a magnetic field.',
    'Explain Lenz’s law and its significance.',
    'A coil of 100 turns is rotated in a magnetic field of 0.01 T. Find the maximum induced emf if area = 0.1 m² and frequency = 50 Hz.'
  ],
  'Maxwell’s Equations (Basics)': [
    'State and explain the four Maxwell’s equations.',
    'Derive the wave equation for electromagnetic waves from Maxwell’s equations.',
    'Explain the significance of displacement current.'
  ],
  'Special Theory of Relativity': [
    'Derive the Lorentz transformation equations.',
    'Explain length contraction with an example.',
    'A spaceship moves at 0.8c. Calculate the time dilation factor.'
  ],
  'Quantum Physics – Dual Nature of Matter': [
    'Derive de Broglie wavelength expression for a particle.',
    'Explain the experimental verification of matter waves by Davisson–Germer experiment.',
    'Calculate de Broglie wavelength of an electron accelerated through 100 V.'
  ]
};
// Beginner-level E.Physics questions by topic
const beginnerEPhysicsQuestions = {
  'Units and Dimensions': [
    'Define SI units and give two examples.',
    'What is dimensional analysis?',
    'Find the dimensions of force using F = ma.'
  ],
  'Errors and Error Analysis': [
    'Define absolute error and relative error.',
    'What is the difference between systematic and random errors?',
    'If the true value is 10 cm and measured value is 9.8 cm, calculate the absolute error.'
  ],
  'Vectors and Vector Algebra': [
    'Define scalar and vector quantities with examples.',
    'Find the magnitude of vector A = 3i + 4j.',
    'State the triangle law of vector addition.'
  ],
  "Newton’s Laws of Motion": [
    'State Newton’s first law of motion.',
    'Give one example of Newton’s third law in daily life.',
    'A body of mass 2 kg is acted upon by a force of 10 N. Find its acceleration.'
  ],
  'Work, Energy, and Power': [
    'Define work in physics.',
    'What is kinetic energy?',
    'A force of 5 N moves a body 2 m in the direction of force. Calculate the work done.'
  ],
  'Rotational Motion and Rigid Body Dynamics': [
    'Define moment of inertia.',
    'State the relation between torque and angular acceleration.',
    'What is the difference between rotational and translational motion?'
  ],
  'Oscillations (Simple Harmonic Motion)': [
    'Define simple harmonic motion (SHM).',
    'Give one example of SHM in daily life.',
    'Write the equation of displacement in SHM.'
  ],
  'Waves and Sound': [
    'Define longitudinal and transverse waves.',
    'What is the speed of sound in air at room temperature?',
    'State the relation between frequency, wavelength, and velocity of a wave.'
  ],
  'Interference of Light': [
    'Define interference of light.',
    'What is the condition for constructive interference?',
    'Name one experiment that demonstrates interference.'
  ],
  'Diffraction of Light': [
    'Define diffraction.',
    'What is the difference between single-slit and double-slit diffraction?',
    'State one practical application of diffraction.'
  ],
  'Polarization of Light': [
    'Define polarization of light.',
    'What type of waves can be polarized?',
    'Name one application of polarization.'
  ],
  'Lasers – Principles and Applications': [
    'Define LASER (expand the acronym).',
    'What is stimulated emission?',
    'Name one application of lasers in medicine.'
  ],
  'Optical Fiber – Construction and Working': [
    'Define optical fiber.',
    'What principle does optical fiber work on?',
    'Name one application of optical fibers in communication.'
  ],
  'Ultrasonics – Production and Applications': [
    'Define ultrasonic waves.',
    'What is the frequency range of ultrasonic waves?',
    'Name one application of ultrasonics in industry.'
  ],
  'Electrostatics (Coulomb’s Law, Gauss Law)': [
    'State Coulomb’s law.',
    'Define electric field.',
    'What is the unit of electric flux?'
  ],
  'Magnetostatics (Biot–Savart Law, Ampere’s Law)': [
    'State Biot–Savart law.',
    'What is the unit of magnetic field (B)?',
    'State Ampere’s law in words.'
  ],
  'Electromagnetic Induction': [
    'Define electromagnetic induction.',
    'State Faraday’s law of electromagnetic induction.',
    'Give one example of electromagnetic induction in daily life.'
  ],
  'Maxwell’s Equations (Basics)': [
    'How many Maxwell’s equations are there?',
    'State Gauss’s law for electricity in words.',
    'What physical phenomenon does Faraday’s law represent?'
  ],
  'Special Theory of Relativity': [
    'State Einstein’s mass-energy relation.',
    'What is the speed of light in vacuum?',
    'Define time dilation in relativity.'
  ],
  'Quantum Physics – Dual Nature of Matter': [
    'State de Broglie’s hypothesis.',
    'What is the photoelectric effect?',
    'Write the relation between wavelength and momentum for matter waves.'
  ]
};
// Pro-level E.Chemistry questions by topic
const proEChemistryQuestions = {
  'Atomic Structure and Quantum Numbers': [
    'Using quantum mechanical principles, explain why transition metals exhibit variable oxidation states.',
    'Derive the radial probability distribution function for the 2s orbital and discuss its significance.',
    'Analyze how quantum numbers explain the magnetic properties of lanthanides.'
  ],
  'Periodic Properties': [
    'Predict and justify anomalies in periodic trends (e.g., electron affinity of noble gases).',
    'Explain the lanthanide contraction and its impact on the properties of post-transition elements.',
    'Compare periodic trends in electronegativity between main group and transition elements.'
  ],
  'Chemical Bonding (VBT, MOT)': [
    'Using MOT, explain why O₂ is paramagnetic while N₂ is diamagnetic, and extend this to predict properties of O₂⁻ and O₂²⁻.',
    'Critically evaluate the limitations of VBT in explaining the bonding in coordination complexes.',
    'Construct the MO diagram for NO and predict its bond order and magnetic behavior.'
  ],
  'Hybridization and Molecular Geometry': [
    'Predict the hybridization and geometry of SF₆ and explain deviations from ideal bond angles.',
    'Discuss the role of hybridization in explaining the geometry of transition metal complexes.',
    'Compare the geometries of NH₃ and H₂O using VSEPR and hybridization concepts.'
  ],
  'Thermodynamics – Laws and Applications': [
    'Derive the Gibbs–Helmholtz equation and explain its application in electrochemical cells.',
    'Analyze entropy changes in phase transitions (solid → liquid → gas) with examples.',
    'Calculate equilibrium constant for a reaction given ΔG° = –40 kJ/mol at 298 K.'
  ],
  'Electrochemistry – Galvanic and Electrolytic Cells': [
    'Compare the efficiency of galvanic vs. electrolytic cells in industrial applications.',
    'Derive the relation between cell potential and Gibbs free energy.',
    'Explain the working principle of a fuel cell with reactions at electrodes.'
  ],
  'Nernst Equation': [
    'Derive the Nernst equation and apply it to calculate electrode potential of a hydrogen electrode at non-standard conditions.',
    'Explain how Nernst equation accounts for concentration polarization in electrochemical cells.',
    'Calculate the potential of a Zn²⁺/Zn electrode when [Zn²⁺] = 0.001 M at 25°C.'
  ],
  'Corrosion – Types and Prevention': [
    'Explain the electrochemical mechanism of pitting corrosion in stainless steel.',
    'Compare sacrificial anode and impressed current methods of cathodic protection.',
    'Discuss the role of passivation in preventing corrosion of aluminum.'
  ],
  'Water Technology – Hardness and Treatment': [
    'Explain the principle of ion-exchange resins in water softening.',
    'Compare lime-soda and zeolite methods in terms of efficiency and cost.',
    'Discuss the environmental impact of industrial water treatment processes.'
  ],
  'Boiler Troubles and Internal Treatment': [
    'Explain the mechanism of caustic embrittlement and its prevention.',
    'Compare phosphate conditioning and carbonate conditioning for boiler water.',
    'Discuss the effect of dissolved oxygen on boiler corrosion.'
  ],
  'Fuels – Calorific Value and Combustion': [
    'Derive Dulong’s formula for calorific value and apply it to coal analysis.',
    'Compare efficiency of solid, liquid, and gaseous fuels in terms of combustion.',
    'Explain the concept of air-fuel ratio and its importance in combustion.'
  ],
  'Lubricants – Properties and Mechanism': [
    'Explain the mechanism of hydrodynamic lubrication with diagrams.',
    'Compare boundary lubrication and extreme pressure lubrication.',
    'Discuss the role of additives in improving lubricant performance.'
  ],
  'Polymers – Types and Polymerization': [
    'Explain the mechanism of free radical polymerization with examples.',
    'Compare thermoplastic and thermosetting polymers in terms of structure and properties.',
    'Discuss the role of cross-linking in determining polymer strength.'
  ],
  'Plastics and Rubber': [
    'Explain the process of vulcanization and its effect on rubber properties.',
    'Compare thermoplastics and thermosetting plastics with industrial applications.',
    'Discuss biodegradable plastics as a solution to environmental pollution.'
  ],
  'Spectroscopic Techniques (UV, IR)': [
    'Explain the principle of UV-Vis spectroscopy and its application in determining conjugation in organic molecules.',
    'Discuss the types of molecular vibrations studied in IR spectroscopy.',
    'Compare UV and IR spectroscopy in terms of structural information obtained.'
  ],
  'Phase Rule and Phase Diagrams': [
    'Derive Gibbs phase rule and apply it to a binary system.',
    'Explain the concept of eutectic point with an example.',
    'Discuss the phase diagram of water and its significance.'
  ],
  'Chemical Kinetics': [
    'Derive the rate law for a second-order reaction.',
    'Explain the effect of temperature on reaction rate using Arrhenius equation.',
    'Compare zero-order, first-order, and second-order reactions with examples.'
  ],
  'Surface Chemistry – Adsorption': [
    'Derive Langmuir adsorption isotherm and explain its assumptions.',
    'Compare physical and chemical adsorption in terms of energy and reversibility.',
    'Explain the role of adsorption in heterogeneous catalysis.'
  ],
  'Green Chemistry Principles': [
    'Discuss atom economy with examples of green chemical processes.',
    'Explain the role of green solvents in sustainable chemistry.',
    'Compare traditional vs. green synthesis routes for pharmaceuticals.'
  ],
  'Nanochemistry': [
    'Explain the unique properties of nanomaterials compared to bulk materials.',
    'Discuss the applications of carbon nanotubes in engineering.',
    'Explain the role of nanomaterials in targeted drug delivery systems.'
  ]
};
// Advance-level E.Chemistry questions by topic
const advanceEChemistryQuestions = {
  'Atomic Structure and Quantum Numbers': [
    'Derive the expression for the energy of an electron in the hydrogen atom using Bohr’s model and quantum numbers.',
    'Explain how quantum numbers determine the shape and orientation of orbitals.',
    'Calculate the degeneracy of the energy level with principal quantum number n = 4.'
  ],
  'Periodic Properties': [
    'Explain the anomalous behavior of transition elements in terms of periodic properties.',
    'Compare the trends of ionization energy and electron affinity across a period and down a group.',
    'Predict the relative reactivity of alkali metals based on periodic trends.'
  ],
  'Chemical Bonding (VBT, MOT)': [
    'Explain the bonding in benzene using Valence Bond Theory and resonance.',
    'Construct the molecular orbital diagram for CO and explain its bond order.',
    'Why does O₂ show paramagnetism while N₂ does not, according to MOT?'
  ],
  'Hybridization and Molecular Geometry': [
    'Predict the hybridization and geometry of XeF₄ using VSEPR theory.',
    'Explain why NH₃ is pyramidal while BF₃ is planar.',
    'Discuss the difference in bond angles between sp³ hybridized CH₄ and NH₃.'
  ],
  'Thermodynamics – Laws and Applications': [
    'Derive the relation between Gibbs free energy and equilibrium constant.',
    'Explain entropy change in reversible and irreversible processes.',
    'Calculate ΔG for a reaction given ΔH = –100 kJ and ΔS = –200 J/K at 298 K.'
  ],
  'Electrochemistry – Galvanic and Electrolytic Cells': [
    'Derive the expression for cell potential in terms of Gibbs free energy.',
    'Compare the working of galvanic and electrolytic cells with examples.',
    'Explain the role of salt bridge in a galvanic cell.'
  ],
  'Nernst Equation': [
    'Derive the Nernst equation from thermodynamic principles.',
    'Calculate the electrode potential of a Cu²⁺/Cu electrode when [Cu²⁺] = 0.01 M at 25°C.',
    'Explain how Nernst equation predicts the effect of concentration on cell potential.'
  ],
  'Corrosion – Types and Prevention': [
    'Explain electrochemical theory of rusting of iron.',
    'Compare galvanization and cathodic protection methods.',
    'Discuss the role of alloying in corrosion resistance.'
  ],
  'Water Technology – Hardness and Treatment': [
    'Explain the EDTA method for determination of hardness of water.',
    'Compare ion-exchange and lime-soda methods for water softening.',
    'Discuss the disadvantages of hard water in industries.'
  ],
  'Boiler Troubles and Internal Treatment': [
    'Explain the mechanism of caustic embrittlement in boilers.',
    'Compare phosphate conditioning and carbonate conditioning.',
    'Discuss the effects of boiler scale on efficiency.'
  ],
  'Fuels – Calorific Value and Combustion': [
    'Derive Dulong’s formula for calculating calorific value of a fuel.',
    'Compare solid, liquid, and gaseous fuels in terms of efficiency.',
    'Explain the concept of theoretical air requirement in combustion.'
  ],
  'Lubricants – Properties and Mechanism': [
    'Explain the mechanism of boundary lubrication.',
    'Compare flash point and fire point of lubricants.',
    'Discuss the role of viscosity index in lubricant performance.'
  ],
  'Polymers – Types and Polymerization': [
    'Compare addition and condensation polymerization with examples.',
    'Explain the mechanism of free radical polymerization.',
    'Discuss the properties and applications of thermosetting polymers.'
  ],
  'Plastics and Rubber': [
    'Compare thermoplastics and thermosetting plastics with examples.',
    'Explain the process of vulcanization of rubber.',
    'Discuss the environmental impact of plastic waste.'
  ],
  'Spectroscopic Techniques (UV, IR)': [
    'Explain the principle of UV-Vis spectroscopy and its applications.',
    'Discuss the types of molecular vibrations studied in IR spectroscopy.',
    'Compare UV and IR spectroscopy in terms of information obtained.'
  ],
  'Phase Rule and Phase Diagrams': [
    'Derive Gibbs phase rule and explain its significance.',
    'Draw and explain the phase diagram of water.',
    'Discuss the eutectic point in a binary phase diagram.'
  ],
  'Chemical Kinetics': [
    'Derive the rate law for a first-order reaction.',
    'Explain the effect of temperature on reaction rate using Arrhenius equation.',
    'Compare zero-order, first-order, and second-order reactions with examples.'
  ],
  'Surface Chemistry – Adsorption': [
    'Derive the Freundlich adsorption isotherm.',
    'Compare physical and chemical adsorption in terms of energy and reversibility.',
    'Explain the role of adsorption in heterogeneous catalysis.'
  ],
  'Green Chemistry Principles': [
    'Discuss the 12 principles of green chemistry with examples.',
    'Explain atom economy with a suitable reaction.',
    'Compare green solvents with conventional solvents.'
  ],
  'Nanochemistry': [
    'Explain the unique properties of nanomaterials compared to bulk materials.',
    'Discuss the applications of carbon nanotubes in engineering.',
    'Explain the role of nanomaterials in drug delivery systems.'
  ]
};
// Beginner-level E.Chemistry questions by topic
const beginnerEChemistryQuestions = {
  'Atomic Structure and Quantum Numbers': [
    'State the four quantum numbers and explain their significance.',
    'Write the electronic configuration of oxygen (Z = 8).',
    'What is the maximum number of electrons that can be accommodated in the 3rd shell?'
  ],
  'Periodic Properties': [
    'Define ionization energy.',
    'Why does atomic radius decrease across a period?',
    'Arrange Na, K, and Li in increasing order of electronegativity.'
  ],
  'Chemical Bonding (VBT, MOT)': [
    'Explain the concept of covalent bonding using VBT.',
    'Draw the molecular orbital diagram of O₂.',
    'Why is O₂ paramagnetic according to MOT?'
  ],
  'Hybridization and Molecular Geometry': [
    'State the hybridization of carbon in methane (CH₄).',
    'What is the geometry of BF₃?',
    'Explain the difference between sp² and sp³ hybridization.'
  ],
  'Thermodynamics – Laws and Applications': [
    'State the First Law of Thermodynamics.',
    'Define enthalpy.',
    'Give one example of an exothermic reaction.'
  ],
  'Electrochemistry – Galvanic and Electrolytic Cells': [
    'What is the difference between a galvanic cell and an electrolytic cell?',
    'Draw the cell diagram for Daniell cell.',
    'Define electrode potential.'
  ],
  'Nernst Equation': [
    'Write the Nernst equation for a cell reaction.',
    'What happens to cell potential when concentration of ions increases?',
    'Calculate the cell potential when [Zn²⁺] = 0.1 M and [Cu²⁺] = 1 M at 25°C.'
  ],
  'Corrosion – Types and Prevention': [
    'Define corrosion.',
    'What is rusting of iron?',
    'Name two methods of preventing corrosion.'
  ],
  'Water Technology – Hardness and Treatment': [
    'Define hardness of water.',
    'What are temporary and permanent hardness?',
    'Name one method used to remove hardness of water.'
  ],
  'Boiler Troubles and Internal Treatment': [
    'What is boiler scale?',
    'Define priming and foaming.',
    'Name one internal treatment method for boiler water.'
  ],
  'Fuels – Calorific Value and Combustion': [
    'Define calorific value of a fuel.',
    'What is the difference between gross and net calorific value?',
    'Name one gaseous fuel used in industries.'
  ],
  'Lubricants – Properties and Mechanism': [
    'Define lubricant.',
    'What is viscosity?',
    'Name one solid lubricant.'
  ],
  'Polymers – Types and Polymerization': [
    'Define polymer.',
    'What is the difference between addition and condensation polymerization?',
    'Give one example of a natural polymer.'
  ],
  'Plastics and Rubber': [
    'Define plastic.',
    'What is vulcanization of rubber?',
    'Give one example of a thermoplastic.'
  ],
  'Spectroscopic Techniques (UV, IR)': [
    'What is the principle of UV spectroscopy?',
    'What type of vibrations are studied in IR spectroscopy?',
    'Name one application of UV spectroscopy.'
  ],
  'Phase Rule and Phase Diagrams': [
    'State Gibbs phase rule.',
    'Define phase and component.',
    'Draw a simple phase diagram of water.'
  ],
  'Chemical Kinetics': [
    'Define rate of reaction.',
    'What is the difference between average and instantaneous rate?',
    'State the Arrhenius equation.'
  ],
  'Surface Chemistry – Adsorption': [
    'Define adsorption.',
    'What is the difference between physical and chemical adsorption?',
    'State Freundlich adsorption isotherm.'
  ],
  'Green Chemistry Principles': [
    'Define green chemistry.',
    'State any two principles of green chemistry.',
    'Give one example of a green chemistry practice.'
  ],
  'Nanochemistry': [
    'Define nanomaterials.',
    'What is the size range of nanoparticles?',
    'Name one application of nanomaterials in medicine.'
  ]
};
// Pro-level C Programming questions by topic
const proCQuestions = {
  'Structure of a C Program': [
    'Design a modular C project with multiple .c and .h files to implement a linked list library, and demonstrate its usage in main().',
    'Write a program that accepts command-line arguments to perform file encryption and decryption.',
    'Explain and implement conditional compilation using #ifdef, #ifndef, and #define for cross-platform code.'
  ],
  'Data Types and Variables': [
    'Demonstrate integer overflow and underflow with signed vs. unsigned types, and explain the results.',
    'Implement a program that uses bit-fields inside a struct to efficiently store flags.',
    'Write a program to detect endianness of the system using pointer casting.'
  ],
  'Constants and Keywords': [
    'Implement a program that uses const pointers and explain the difference between const int *p, int const *p, and int *const p.',
    'Demonstrate the use of volatile with hardware simulation (e.g., memory-mapped I/O).',
    'Write a program using enum to represent states in a finite state machine.'
  ],
  'Operators in C': [
    'Implement a program to count the number of set bits in an integer using bitwise operators.',
    'Write a program to swap two numbers without using a temporary variable (only bitwise XOR).',
    'Demonstrate operator precedence by evaluating a complex expression and explaining step by step.'
  ],
  'Input and Output Functions (printf, scanf)': [
    'Implement a program that reads formatted data from a file using fscanf.',
    'Demonstrate how buffer overflow can occur with scanf and how to prevent it using fgets.',
    'Write a program to print a floating-point number with exactly 2 decimal places using format specifiers.'
  ],
  'Type Casting': [
    'Implement a program that reinterprets a float’s binary representation as an integer using type casting.',
    'Demonstrate type casting in pointer arithmetic to traverse raw memory.',
    'Write a program to safely cast between void* and specific pointer types in a generic function.'
  ],
  'Conditional Statements (if, if-else, switch)': [
    'Implement a program using switch to simulate a finite state machine for traffic lights.',
    'Write a program that uses nested if-else to validate a strong password (length, digits, special characters).',
    'Demonstrate fall-through behavior in switch and explain when it is useful.'
  ],
  'Looping Statements (for, while, do-while)': [
    'Write a program to generate prime numbers up to 1000 using the Sieve of Eratosthenes.',
    'Implement a program to check if a number is an Armstrong number using loops.',
    'Use a do-while loop to repeatedly prompt for input until a valid integer is entered.'
  ],
  'Nested Loops': [
    'Implement matrix multiplication using nested loops.',
    'Write a program to generate Pascal’s triangle up to 10 rows.',
    'Create a program to print all possible permutations of a string using nested loops.'
  ],
  'Break and Continue Statements': [
    'Write a program to search for an element in a 2D array using break.',
    'Use continue to skip printing multiples of 3 in a loop.',
    'Demonstrate breaking out of multiple nested loops using flags or goto.'
  ],
  'Arrays (1D and 2D)': [
    'Implement a program to rotate an array to the right by k positions.',
    'Write a program to find the determinant of a 3x3 matrix.',
    'Implement a program to solve the system of linear equations using Gaussian elimination.'
  ],
  'Strings and String Functions': [
    'Write a program to implement your own version of strcmp.',
    'Implement a program to find the longest substring without repeating characters.',
    'Write a program to count the frequency of each character in a string.'
  ],
  'Functions – Declaration and Definition': [
    'Implement a function that returns multiple values using pointers.',
    'Write a program to implement a generic function using void* pointers.',
    'Demonstrate inline functions in C using static inline.'
  ],
  'Function Arguments (Call by Value)': [
    'Write a program to demonstrate why swapping fails with call by value, and fix it using pointers.',
    'Implement a function that calculates both quotient and remainder of two integers using pointers.',
    'Demonstrate how passing large structures by value affects performance compared to passing by reference.'
  ],
  'Recursion': [
    'Implement recursion to solve the Tower of Hanoi problem.',
    'Write a recursive function to generate all subsets of a given set.',
    'Implement a recursive solution for binary search.'
  ],
  'Storage Classes (auto, static, extern, register)': [
    'Write a program to demonstrate persistence of static variables across recursive calls.',
    'Use extern to share a global variable across multiple files in a project.',
    'Demonstrate the difference in performance between register and normal variables.'
  ],
  'Pointers – Basics': [
    'Implement a program to swap two numbers using pointers.',
    'Write a program to print addresses and values of variables using pointers.',
    'Demonstrate pointer arithmetic with arrays.'
  ],
  'Pointers and Arrays': [
    'Implement a function that takes an array as a pointer and calculates its sum.',
    'Write a program to reverse an array using pointers.',
    'Demonstrate how pointer arithmetic can traverse an array.'
  ],
  'Pointer to Pointer': [
    'Implement a program to dynamically allocate a 2D array using double pointers.',
    'Write a program to modify a variable using pointer to pointer.',
    'Demonstrate how pointer to pointer is used in handling command-line arguments (argv).'
  ],
  'Dynamic Memory Allocation (malloc, calloc, free)': [
    'Write a program to dynamically allocate memory for a matrix and perform addition.',
    'Implement a program to grow a dynamic array using realloc.',
    'Demonstrate memory leaks by not freeing memory, and then fix the program using free.'
  ]
};
// Advance-level C Programming questions by topic
const advanceCQuestions = {
  'Structure of a C Program': [
    'Write a modular C program with multiple source files (.c) and headers (.h) to implement a calculator.',
    'Explain how the compilation process works (preprocessing, compiling, linking) with an example.',
    'Create a program that uses command-line arguments to print the sum of numbers passed to it.'
  ],
  'Data Types and Variables': [
    'Demonstrate the difference between signed and unsigned integers with overflow examples.',
    'Write a program to check the size and range of different data types using sizeof and limits.h.',
    'Implement a union to store different data types and show memory usage differences.'
  ],
  'Constants and Keywords': [
    'Compare const, #define, and enum for defining constants in terms of scope and type safety.',
    'Write a program using volatile keyword to demonstrate its effect on optimization.',
    'Explain the role of restrict keyword in pointer usage with an example.'
  ],
  'Operators in C': [
    'Implement a program to simulate bitwise operations (AND, OR, XOR) on integers.',
    'Write a program to demonstrate short-circuit evaluation in logical operators.',
    'Use the ternary operator to find the largest of three numbers.'
  ],
  'Input and Output Functions (printf, scanf)': [
    'Write a program to safely read strings using fgets instead of scanf.',
    'Demonstrate formatted output using width and precision specifiers in printf.',
    'Implement a program that reads multiple values in a single scanf call.'
  ],
  'Type Casting': [
    'Write a program to demonstrate type casting in pointer arithmetic.',
    'Show how implicit casting can lead to data loss when converting double to int.',
    'Implement a program that uses type casting to interpret raw memory as different data types.'
  ],
  'Conditional Statements (if, if-else, switch)': [
    'Write a program using switch to implement a simple menu-driven banking system.',
    'Demonstrate nested if-else for grading system (A, B, C, etc.).',
    'Implement a program that uses switch with character inputs to simulate a calculator.'
  ],
  'Looping Statements (for, while, do-while)': [
    'Write a program to generate prime numbers up to 100 using loops.',
    'Implement a program to reverse a number using a while loop.',
    'Use a do-while loop to repeatedly ask for user input until they enter a valid password.'
  ],
  'Nested Loops': [
    'Write a program to print Pascal’s triangle using nested loops.',
    'Implement matrix multiplication using nested loops.',
    'Generate a pyramid pattern of numbers using nested loops.'
  ],
  'Break and Continue Statements': [
    'Write a program to search for an element in an array using break.',
    'Use continue to skip printing vowels in a string.',
    'Demonstrate how break can be used to exit multiple nested loops using flags.'
  ],
  'Arrays (1D and 2D)': [
    'Implement a program to find the transpose of a matrix.',
    'Write a program to sort an array using bubble sort.',
    'Use a 2D array to store marks of students and calculate their average.'
  ],
  'Strings and String Functions': [
    'Write a program to reverse a string without using strrev().',
    'Implement a program to check if a string is a palindrome.',
    'Use strtok() to split a sentence into words.'
  ],
  'Functions – Declaration and Definition': [
    'Write a program with separate functions for addition, subtraction, multiplication, and division.',
    'Demonstrate recursion vs. iteration for calculating factorial.',
    'Implement a function that returns multiple values using pointers.'
  ],
  'Function Arguments (Call by Value)': [
    'Write a program to show why call by value does not modify the original variable.',
    'Compare call by value with call by reference using pointers.',
    'Implement a swap function using call by value and explain why it fails.'
  ],
  'Recursion': [
    'Write a recursive function to generate Fibonacci series.',
    'Implement recursion to solve the Tower of Hanoi problem.',
    'Write a recursive function to calculate the sum of digits of a number.'
  ],
  'Storage Classes (auto, static, extern, register)': [
    'Write a program to demonstrate the persistence of static variables across function calls.',
    'Use extern to share a global variable across multiple files.',
    'Explain the difference between register and auto with examples.'
  ],
  'Pointers – Basics': [
    'Write a program to swap two numbers using pointers.',
    'Demonstrate pointer arithmetic with arrays.',
    'Implement a program to print addresses and values of variables using pointers.'
  ],
  'Pointers and Arrays': [
    'Write a program to access array elements using pointer notation.',
    'Implement a function that takes an array as a pointer and calculates its sum.',
    'Demonstrate how pointer arithmetic can traverse an array.'
  ],
  'Pointer to Pointer': [
    'Write a program to demonstrate pointer to pointer with dynamic memory allocation.',
    'Implement a program to modify a variable using double pointers.',
    'Explain how pointer to pointer is used in handling 2D arrays.'
  ],
  'Dynamic Memory Allocation (malloc, calloc, free)': [
    'Write a program to dynamically allocate memory for a matrix and perform addition.',
    'Demonstrate the difference between malloc and calloc with examples.',
    'Implement a program to create a dynamic array that grows in size using realloc.'
  ]
};
// Beginner-level C Programming questions by topic
const beginnerCQuestions = {
  'Structure of a C Program': [
    'Write a simple C program that prints "Hello, World!".',
    'Identify the purpose of #include <stdio.h> in a C program.',
    'What is the role of the main() function in C?'
  ],
  'Data Types and Variables': [
    'Declare variables of type int, float, and char and print them.',
    'What is the difference between int and double?',
    'Predict the output: int x = 5; float y = 2.5; printf("%d %.1f", x, y);'
  ],
  'Constants and Keywords': [
    'Define a constant PI = 3.14 using #define and print the area of a circle.',
    'What is the difference between const and #define?',
    'List any 5 keywords in C.'
  ],
  'Operators in C': [
    'Write a program to calculate the sum, difference, product, and quotient of two numbers.',
    'What is the output of: int a = 10, b = 3; printf("%d", a % b);',
    'Demonstrate the difference between ++i and i++.'
  ],
  'Input and Output Functions (printf, scanf)': [
    'Write a program to input two integers and print their sum.',
    'What is the difference between printf and scanf?',
    'Predict the output: int x; scanf("%d", &x); printf("%d", x);'
  ],
  'Type Casting': [
    'Write a program to convert a float to an int.',
    'What is the output of: float x = 5.7; int y = (int)x; printf("%d", y);',
    'Explain implicit vs. explicit type casting with examples.'
  ],
  'Conditional Statements (if, if-else, switch)': [
    'Write a program to check if a number is even or odd.',
    'Use switch to print the name of a month given its number (1–12).',
    'Predict the output: int x = 0; if (x) printf("True"); else printf("False");'
  ],
  'Looping Statements (for, while, do-while)': [
    'Write a for loop to print numbers from 1 to 10.',
    'Use a while loop to calculate the sum of numbers from 1 to 5.',
    'What is the output of: int i = 1; do { printf("%d ", i); i++; } while (i <= 3);'
  ],
  'Nested Loops': [
    'Write a program using nested loops to print a multiplication table (1–5).',
    'Use nested loops to print a square of * symbols.',
    'Predict the output: for(int i=1;i<=2;i++){ for(int j=1;j<=3;j++){ printf("%d%d ", i, j); } }'
  ],
  'Break and Continue Statements': [
    'Write a program to stop printing numbers when i = 5 using break.',
    'Use continue to skip printing even numbers from 1 to 10.',
    'Predict the output: for(int i=1;i<=5;i++){ if(i==3) continue; printf("%d ", i); }'
  ],
  'Arrays (1D and 2D)': [
    'Declare a 1D array of 5 integers and print them.',
    'Write a program to input a 2D array (2x2 matrix) and print it.',
    'Predict the output: int arr[3] = {10, 20, 30}; printf("%d", arr[1]);'
  ],
  'Strings and String Functions': [
    'Write a program to input a string and print it.',
    'Use strlen() to find the length of "Hello".',
    'Predict the output: char str[] = "C Language"; printf("%s", str);'
  ],
  'Functions – Declaration and Definition': [
    'Write a function to add two integers and return the result.',
    'What is the difference between function declaration and definition?',
    'Predict the output: int add(int a, int b){ return a+b; } int main(){ printf("%d", add(3,4)); }'
  ],
  'Function Arguments (Call by Value)': [
    'Write a program to demonstrate call by value.',
    'Explain why changes made inside a function do not affect the original variable in call by value.',
    'Predict the output: void fun(int x){ x=10; } int main(){ int a=5; fun(a); printf("%d", a); }'
  ],
  'Recursion': [
    'Write a recursive function to calculate factorial of a number.',
    'Write a recursive function to print numbers from 1 to 5.',
    'Predict the output: int fact(int n){ if(n==0) return 1; else return n*fact(n-1); } int main(){ printf("%d", fact(3)); }'
  ],
  'Storage Classes (auto, static, extern, register)': [
    'Explain the difference between auto and static variables.',
    'Write a program to show how a static variable retains its value between function calls.',
    'What is the purpose of extern keyword?'
  ],
  'Pointers – Basics': [
    'Declare a pointer to an integer and assign it the address of a variable. Print the value using the pointer.',
    'What is the difference between &x and *p if p = &x?',
    'Predict the output: int x = 10; int *p = &x; printf("%d", *p);'
  ],
  'Pointers and Arrays': [
    'Write a program to access array elements using pointers.',
    'Explain how array name acts as a pointer.',
    'Predict the output: int arr[3] = {1,2,3}; int *p = arr; printf("%d", *(p+1));'
  ],
  'Pointer to Pointer': [
    'Declare a pointer to a pointer and print the value of a variable using it.',
    'Explain the difference between *p and **q if q = &p.',
    'Predict the output: int x=5; int *p=&x; int **q=&p; printf("%d", **q);'
  ],
  'Dynamic Memory Allocation (malloc, calloc, free)': [
    'Write a program to allocate memory for 5 integers using malloc.',
    'What is the difference between malloc and calloc?',
    'Write a program to free dynamically allocated memory using free.'
  ]
};
// Pro-level Math questions by topic
const proMathQuestions = {
  'Limits and Continuity': [
    'Evaluate: lim_{x→0} (sin(5x) - sin(3x))/x.',
    'Prove that f(x) = (x^2 - 4)/(x - 2) is continuous at all points except x = 2, and determine the type of discontinuity at x = 2.',
    'Show that lim_{x→∞} (1 + 1/x)^x = e.'
  ],
  'L’Hôpital’s Rule': [
    'Evaluate: lim_{x→0} (e^x - 1 - x)/x^2.',
    'Compute: lim_{x→∞} (ln(x)/x^{1/3}).',
    'Find: lim_{x→0^+} (arctan(x)/ln(1+x)).'
  ],
  'Partial Differentiation': [
    'If z = x^2y + y^3, compute ∂²z/∂x∂y.',
    'For u = ln(x^2 + y^2), show that ∂²u/∂x² + ∂²u/∂y² = 0.',
    'Find the stationary points of f(x,y) = x^3 + y^3 - 3xy.'
  ],
  'Taylor and Maclaurin Series': [
    'Expand ln(1+x) up to x^4.',
    'Derive the Maclaurin series for cos(x) and prove convergence for all real x.',
    'Use Taylor’s theorem to approximate sqrt(1.02) up to 3 decimal places.'
  ],
  'Maxima and Minima': [
    'Find the local maxima and minima of f(x) = x^3 - 6x^2 + 9x + 15.',
    'Determine the maximum and minimum values of f(x,y) = x^2 + y^2 subject to x + y = 4.',
    'Show that f(x,y) = x^2y has a saddle point at (0,0).'
  ],
  'Double and Triple Integrals': [
    'Evaluate ∬_R (x+y) dx dy, where R is bounded by x=0, y=0, x+y=1.',
    'Compute ∭_V (x^2 + y^2 + z^2) dV, where V is the unit sphere x^2+y^2+z^2 ≤ 1.',
    'Change the order of integration for ∫₀¹ ∫₀^{√(1-x^2)} f(x,y) dy dx.'
  ],
  'Gradient, Divergence, and Curl': [
    'For F = (x^2y, yz, zx), compute div F.',
    'Show that curl(grad φ) = 0 for any scalar field φ.',
    'Find the gradient of f(x,y,z) = x^2 + y^2 + z^2.'
  ],
  'Green’s, Stokes’, and Gauss Theorems': [
    'Verify Green’s theorem for F = (y, -x) over the unit circle.',
    'Use Stokes’ theorem to evaluate ∬_S (curl F) · dS, where F = (y, z, x).',
    'Apply Gauss’ theorem to compute ∭_V div F dV, where F = (x, y, z) and V is the unit cube.'
  ],
  'First Order Differential Equations': [
    'Solve dy/dx + y = e^x.',
    'Find the solution of dy/dx = (x+y)/x.',
    'Solve the exact equation (2xy + y^2)dx + (x^2 + 2xy)dy = 0.'
  ],
  'Higher Order Linear Differential Equations': [
    'Solve d²y/dx² - 3dy/dx + 2y = 0.',
    'Find the solution of d²y/dx² + y = sin(x).',
    'Solve d³y/dx³ - y = 0.'
  ],
  'Cauchy–Euler Equation': [
    'Solve x²d²y/dx² + xdy/dx - y = 0.',
    "Find the solution of x²y'' + 3xy' + y = 0.",
    "Solve x²y'' - 4xy' + 6y = 0."
  ],
  'Laplace Transform and Inverse Laplace': [
    'Find L{t²e^{3t}}.',
    'Compute the inverse Laplace of 1/(s²+4).',
    'Solve y" + y = sin(t) using Laplace transforms.'
  ],
  'Formation and Solution of PDE': [
    'Form the PDE by eliminating arbitrary constants from z = (x+a)^2 + (y+b)^2.',
    'Solve ∂z/∂x + ∂z/∂y = 0.',
    'Solve ∂²z/∂x² = ∂²z/∂y².'
  ],
  'Matrices and Rank of Matrix': [
    'Find the rank of [[1,2,3],[2,4,6],[1,1,1]].',
    'Determine whether the system x+y+z=1, 2x+2y+2z=2, x+2y+3z=3 is consistent.',
    'Reduce [[2,4],[1,2]] to echelon form.'
  ],
  'Eigenvalues and Eigenvectors': [
    'Find the eigenvalues and eigenvectors of [[2,1],[1,2]].',
    'Show that eigenvectors corresponding to distinct eigenvalues are linearly independent.',
    'Diagonalize [[4,1],[2,3]].'
  ],
  'Cayley–Hamilton Theorem': [
    'Verify Cayley–Hamilton theorem for A = [[2,1],[1,2]].',
    'Use Cayley–Hamilton theorem to compute A^{-1} for A = [[1,2],[3,4]].',
    'Show that every square matrix satisfies its own characteristic equation.'
  ],
  'Vector Spaces and Linear Transformation': [
    'Show that the set of all polynomials of degree ≤ 3 forms a vector space.',
    'Determine whether T: R^2 → R^2, defined by T(x,y) = (x+y, x-y), is a linear transformation.',
    'Find the kernel and image of T: R^3 → R^2, given by T(x,y,z) = (x+y, y+z).'
  ],
  'Cauchy–Riemann Equations': [
    'Verify whether f(z) = z^2 satisfies the Cauchy–Riemann equations.',
    'Show that f(z) = e^z is analytic everywhere.',
    'Determine whether f(z) = |z|^2 is analytic.'
  ],
  'Residue Theorem': [
    'Evaluate ∫_{|z|=2} dz/(z^2+1).',
    'Compute ∫_{|z|=1} dz/(z^2-1).',
    'Find the residue of f(z) = 1/(z^2+z) at z=0.'
  ],
  'Conditional Probability and Bayes Theorem': [
    'Apply Bayes theorem in a medical diagnosis problem.',
    'Find probability using total probability theorem.',
    'Determine independence of two events.'
  ]
};
// Advance-level Math questions by topic
const advanceMathQuestions = {
  'Limits and Continuity': [
    'Evaluate: lim x→0 [(sin x − x)/x³].',
    'Test continuity of a piecewise function at a given point.',
    'Evaluate: lim x→∞ [x(e^(1/x) − 1)].'
  ],
  'L’Hôpital’s Rule': [
    'Evaluate: lim x→0 [(eˣ − 1 − x)/x²].',
    'Evaluate: lim x→∞ [(x^x)/(e^x)].',
    'Evaluate: lim x→0 [(ln(1+x) − x)/x²].'
  ],
  'Partial Differentiation': [
    'Verify Euler’s theorem for homogeneous function.',
    'Find total derivative if z = f(xy, x+y).',
    'Find second order partial derivatives of z = x²y³.'
  ],
  'Taylor and Maclaurin Series': [
    'Expand ln(1+x) up to x⁴.',
    'Find Taylor expansion of eˣ about x = 1.',
    'Approximate √(1+x) using series up to x³.'
  ],
  'Maxima and Minima': [
    'Find extrema of f(x,y) = x² + y² − 4x − 6y.',
    'Apply second derivative test for critical points.',
    'Find constrained extrema using Lagrange multipliers.'
  ],
  'Double and Triple Integrals': [
    'Change order of integration for given region.',
    'Evaluate double integral in polar coordinates.',
    'Evaluate triple integral in cylindrical coordinates.'
  ],
  'Gradient, Divergence, and Curl': [
    'Verify whether given field is solenoidal.',
    'Check if vector field is irrotational.',
    'Find directional derivative along a vector.'
  ],
  'Green’s, Stokes’, and Gauss Theorems': [
    'Verify Green’s theorem for a vector field.',
    'Use Gauss theorem to evaluate surface integral.',
    'Verify Stokes’ theorem for given curve.'
  ],
  'First Order Differential Equations': [
    'Solve exact differential equation.',
    'Solve Bernoulli’s equation.',
    'Solve linear DE using integrating factor.'
  ],
  'Higher Order Linear Differential Equations': [
    "Solve y'' + 4y = cos 2x.",
    'Find particular integral of non-homogeneous DE.',
    'Solve DE using method of variation of parameters.'
  ],
  'Cauchy–Euler Equation': [
    "Solve x²y'' − 3xy' + 4y = 0.",
    'Solve non-homogeneous Cauchy–Euler equation.',
    'Transform Cauchy equation into constant coefficient form.'
  ],
  'Laplace Transform and Inverse Laplace': [
    'Find Laplace of t²e^(at).',
    'Use convolution theorem to find inverse Laplace.',
    'Solve DE using Laplace transform.'
  ],
  'Formation and Solution of PDE': [
    'Form PDE by eliminating arbitrary function.',
    'Solve Lagrange’s linear PDE.',
    'Solve heat equation using separation method.'
  ],
  'Matrices and Rank of Matrix': [
    'Find rank using echelon form.',
    'Solve system using Gauss elimination.',
    'Determine consistency of linear system.'
  ],
  'Eigenvalues and Eigenvectors': [
    'Diagonalize a 3×3 matrix.',
    'Verify Cayley–Hamilton theorem for given matrix.',
    'Find eigenvalues of symmetric matrix.'
  ],
  'Cayley–Hamilton Theorem': [
    'Use theorem to find A⁻¹.',
    'Find A³ using characteristic equation.',
    'Verify theorem for 3×3 matrix.'
  ],
  'Vector Spaces and Linear Transformation': [
    'Prove given set is a subspace.',
    'Find basis and dimension of vector space.',
    'Determine kernel and range of linear transformation.'
  ],
  'Cauchy–Riemann Equations': [
    'Check analyticity of given complex function.',
    'Find harmonic conjugate of given function.',
    'Show function is analytic and find derivative.'
  ],
  'Residue Theorem': [
    'Evaluate contour integral using residues.',
    'Find residues at multiple poles.',
    'Evaluate improper integral using residue theorem.'
  ],
  'Conditional Probability and Bayes Theorem': [
    'Apply Bayes theorem in medical diagnosis problem.',
    'Find probability using total probability theorem.',
    'Determine independence of two events.'
  ]
};
// Beginner-level Math questions by topic
const beginnerMathQuestions = {
  'Limits and Continuity': [
    'Evaluate: lim x→0 (sin x / x).',
    'Find: lim x→2 (x² − 4)/(x − 2).',
    'Check continuity of f(x) = x² at x = 1.'
  ],
  'L’Hôpital’s Rule': [
    'Evaluate: lim x→0 (eˣ − 1)/x.',
    'Evaluate: lim x→∞ (ln x / x).',
    'Evaluate: lim x→0 (tan x / x).'
  ],
  'Partial Differentiation': [
    'Find ∂/∂x of z = x²y.',
    'Find ∂/∂y of z = x² + y².',
    'Find first partial derivatives of z = xy + y³.'
  ],
  'Taylor and Maclaurin Series': [
    'Expand eˣ up to x².',
    'Expand sin x up to x³.',
    'Write Maclaurin series of 1/(1 − x).'
  ],
  'Maxima and Minima': [
    'Find stationary points of f(x) = x² − 4x.',
    'Find maximum or minimum of f(x) = x² + 2x.',
    'Find critical points of f(x) = x³ − 3x.'
  ],
  'Double and Triple Integrals': [
    'Evaluate ∫∫ x dy dx over simple limits.',
    'Evaluate ∫₀¹ ∫₀¹ xy dx dy.',
    'Write the general form of a triple integral.'
  ],
  'Gradient, Divergence, and Curl': [
    'Find gradient of φ = x² + y².',
    'Find divergence of F = xi + yj.',
    'Find curl of F = yi − xj.'
  ],
  'Green’s, Stokes’, and Gauss Theorems': [
    'State Green’s theorem.',
    'State Gauss divergence theorem.',
    'State Stokes’ theorem.'
  ],
  'First Order Differential Equations': [
    'Solve dy/dx = x.',
    'Solve dy/dx = y.',
    'Solve dy/dx = x + y (separable form).'
  ],
  'Higher Order Linear Differential Equations': [
    "Solve y'' = 0.",
    "Solve y'' + y = 0.",
    "Find general solution of y'' − y = 0."
  ],
  'Cauchy–Euler Equation': [
    "Solve x²y'' + xy' = 0.",
    "Solve x²y'' − y = 0.",
    'Identify Cauchy–Euler form.'
  ],
  'Laplace Transform and Inverse Laplace': [
    'Find Laplace of 1.',
    'Find Laplace of t.',
    'Find inverse Laplace of 1/s.'
  ],
  'Formation and Solution of PDE': [
    'Form PDE by eliminating constant from z = ax + by.',
    'Define partial differential equation.',
    'Identify order of given PDE.'
  ],
  'Matrices and Rank of Matrix': [
    'Find determinant of 2×2 matrix.',
    'Find rank of simple matrix.',
    'Find inverse of 2×2 matrix.'
  ],
  'Eigenvalues and Eigenvectors': [
    'Find eigenvalues of [[2,0],[0,3]].',
    'Find eigenvector of simple matrix.',
    'Write characteristic equation of 2×2 matrix.'
  ],
  'Cayley–Hamilton Theorem': [
    'State Cayley–Hamilton theorem.',
    'Verify for 2×2 identity matrix.',
    'Use theorem to find A² for simple matrix.'
  ],
  'Vector Spaces and Linear Transformation': [
    'Define vector space.',
    'Check if given vectors are linearly independent.',
    'Define linear transformation.'
  ],
  'Cauchy–Riemann Equations': [
    'State C–R equations.',
    'Check analyticity of f(z) = z².',
    'Define harmonic function.'
  ],
  'Residue Theorem': [
    'Define residue.',
    'Find residue at simple pole.',
    'State residue theorem.'
  ],
  'Conditional Probability and Bayes Theorem': [
    'Define conditional probability.',
    'State Bayes theorem.',
    'Find P(A|B) from given values.'
  ]
};
// Pro-level English questions by topic
const proEnglishQuestions = {
  'Parts of Speech': [
    'Analyze grammatical roles in a complex sentence.',
    'Differentiate gerund vs participle with example.',
    'Identify shifts in word class within context.'
  ],
  'Tenses': [
    'Rewrite paragraph maintaining tense consistency.',
    'Correct mixed tense errors in complex sentence.',
    'Transform narrative into reported past tense.'
  ],
  'Subject–Verb Agreement': [
    'Correct agreement in complex compound subject.',
    'Resolve agreement with collective nouns.',
    'Apply agreement with indefinite pronouns.'
  ],
  'Articles and Determiners': [
    'Justify article usage in abstract nouns.',
    'Correct article misuse in technical writing.',
    'Choose determiner for formal context.'
  ],
  'Prepositions': [
    'Correct preposition in formal sentence.',
    'Identify incorrect phrasal preposition usage.',
    'Use appropriate preposition in academic context.'
  ],
  'Active and Passive Voice': [
    'Convert complex sentence into passive.',
    'Avoid passive voice in formal rewrite.',
    'Change reporting verbs to passive form.'
  ],
  'Direct and Indirect Speech': [
    'Report complex interrogative sentence.',
    'Convert exclamatory sentence to indirect speech.',
    'Maintain tense shift in reported speech.'
  ],
  'Modals (can, could, may, might, etc.)': [
    'Distinguish between must and have to.',
    'Use modal perfect for past probability.',
    'Rewrite sentence using modal of deduction.'
  ],
  'Degrees of Comparison': [
    'Correct faulty parallel comparison.',
    'Rewrite eliminating double comparison.',
    'Use comparative structure in formal writing.'
  ],
  'Sentence Structure (Simple, Compound, Complex)': [
    'Transform simple into periodic sentence.',
    'Identify subordinate clause types.',
    'Combine ideas using complex structure.'
  ],
  'Error Detection and Correction': [
    'Identify advanced grammar error.',
    'Correct redundancy in sentence.',
    'Fix misplaced modifier.'
  ],
  'Vocabulary Building': [
    'Replace informal word with formal synonym.',
    'Use high-level word in context.',
    'Distinguish between close synonyms.'
  ],
  'Synonyms and Antonyms': [
    'Provide contextual synonym of Pragmatic.',
    'Give antonym of Explicit.',
    'Differentiate subtle meaning between two synonyms.'
  ],
  'One-Word Substitutions': [
    'One word for One who renounces the world.',
    'One word for Study of human behavior.',
    'One word for Speech delivered without preparation.'
  ],
  'Idioms and Phrases': [
    'Use idiom in formal context.',
    'Interpret idiom in passage.',
    'Replace idiom with formal expression.'
  ],
  'Reading Comprehension': [
    'Critically analyze author’s viewpoint.',
    'Identify implied meaning.',
    'Evaluate argument strength.'
  ],
  'Paragraph Writing': [
    'Write analytical paragraph with evidence.',
    'Develop cause–effect paragraph.',
    'Maintain coherence with transitions.'
  ],
  'Essay Writing': [
    'Write argumentative essay with counterpoints.',
    'Develop thesis-driven essay.',
    'Write critical analysis essay.'
  ],
  'Report Writing': [
    'Write analytical technical report.',
    'Draft feasibility report.',
    'Present data-driven conclusion.'
  ],
  'Letter Writing (Formal and Informal)': [
    'Draft persuasive formal letter.',
    'Write grievance redressal letter.',
    'Compose formal recommendation letter.'
  ]
};
// Advance-level English questions by topic
const advanceEnglishQuestions = {
  'Parts of Speech': [
    'Identify parts of speech in: She quickly solved the complex problem.',
    'Classify fast in three different sentences.',
    'Identify gerund in a sentence.'
  ],
  'Tenses': [
    'Convert to past perfect continuous.',
    'Correct tense error in a sentence.',
    'Use future perfect in a sentence.'
  ],
  'Subject–Verb Agreement': [
    'Choose correct verb: Each student ___ present.',
    'Correct: The team are winning.',
    'Fill in: Neither of them ___ ready.'
  ],
  'Articles and Determiners': [
    'Fill suitable article: ___ Himalayas.',
    'Insert article: She is ___ MBA graduate.',
    'Choose correct determiner.'
  ],
  'Prepositions': [
    'Fill in: Good ___ mathematics.',
    'Correct: Discuss about the issue.',
    'Fill in: Interested ___ music.'
  ],
  'Active and Passive Voice': [
    'Change to passive: They completed the task.',
    'Change to active voice.',
    'Convert present continuous to passive.'
  ],
  'Direct and Indirect Speech': [
    'Change to indirect speech.',
    'Change to direct speech.',
    'Convert question into indirect speech.'
  ],
  'Modals (can, could, may, might, etc.)': [
    'Fill suitable modal for obligation.',
    'Choose modal for probability.',
    'Rewrite using must.'
  ],
  'Degrees of Comparison': [
    'Convert to superlative.',
    'Correct comparison error.',
    'Fill comparative form.'
  ],
  'Sentence Structure (Simple, Compound, Complex)': [
    'Identify sentence type.',
    'Convert to complex sentence.',
    'Convert to compound sentence.'
  ],
  'Error Detection and Correction': [
    'Find grammar error.',
    'Correct wrong preposition.',
    'Correct subject–verb error.'
  ],
  'Vocabulary Building': [
    'Give synonym of Resilient.',
    'Give antonym of Scarce.',
    'Use Meticulous in a sentence.'
  ],
  'Synonyms and Antonyms': [
    'Synonym of Candid.',
    'Antonym of Expand.',
    'Synonym of Diligent.'
  ],
  'One-Word Substitutions': [
    'One word for Fear of heights.',
    'One word for Love for humanity.',
    'One word for Government by people.'
  ],
  'Idioms and Phrases': [
    'Meaning of Spill the beans.',
    'Use Burn the midnight oil.',
    'Meaning of Blessing in disguise.'
  ],
  'Reading Comprehension': [
    'Identify tone of passage.',
    'Find main idea.',
    'Summarize in 3 lines.'
  ],
  'Paragraph Writing': [
    'Write paragraph on AI in education.',
    'Write argumentative paragraph.',
    'Write descriptive paragraph.'
  ],
  'Essay Writing': [
    'Essay on Sustainable Development.',
    'Essay on Social Media.',
    'Essay on Technology impact.'
  ],
  'Report Writing': [
    'Write industrial visit report.',
    'Draft accident report.',
    'Prepare event report.'
  ],
  'Letter Writing (Formal and Informal)': [
    'Write complaint letter.',
    'Write job application letter.',
    'Write letter to editor.'
  ]
};
import { useState, useEffect } from 'react';

// Beginner-level English questions by topic
const beginnerEnglishQuestions = {
  'Parts of Speech': [
    'Identify the noun in: She loves music.',
    'Identify the verb in: They are playing cricket.',
    'Identify the adjective in: It is a beautiful day.'
  ],
  'Tenses': [
    'Change to past tense: She goes to school.',
    'Change to future tense: They play football.',
    'Identify the tense: I am reading a book.'
  ],
  'Subject–Verb Agreement': [
    'Fill in the blank: She ___ (is/are) happy.',
    'Fill in the blank: They ___ (has/have) completed the work.',
    'Choose correct verb: The boys ___ (plays/play) outside.'
  ],
  'Articles and Determiners': [
    'Fill in the blank: I saw ___ elephant.',
    'Fill in the blank: She is ___ honest girl.',
    'Fill in the blank: He bought ___ book yesterday.'
  ],
  'Prepositions': [
    'Fill in: The book is ___ the table.',
    'Fill in: She went ___ the market.',
    'Fill in: He was born ___ 2005.'
  ],
  'Active and Passive Voice': [
    'Change to passive: She writes a letter.',
    'Change to active: The work was completed by him.',
    'Change to passive: They play cricket.'
  ],
  'Direct and Indirect Speech': [
    'Change to indirect: He said, “I am tired.”',
    'Change to direct: She said that she was happy.',
    'Change to indirect: “I will come tomorrow,” he said.'
  ],
  'Modals (can, could, may, might, etc.)': [
    'Fill in: You ___ (must/can) obey traffic rules.',
    'Fill in: She ___ (can/might) swim very well.',
    'Fill in: ___ I borrow your pen?'
  ],
  'Degrees of Comparison': [
    'Fill in: This is the ___ (tall) building.',
    'Change to comparative: She is smart.',
    'Fill in: This book is ___ than that one.'
  ],
  'Sentence Structure (Simple, Compound, Complex)': [
    'Identify: She went home and cooked dinner.',
    'Identify: I like tea because it is refreshing.',
    'Identify: He runs fast.'
  ],
  'Error Detection and Correction': [
    'Find error: She do not like coffee.',
    'Find error: He have completed the task.',
    'Correct: There is many students.'
  ],
  'Vocabulary Building': [
    'Give meaning of: Ambition',
    'Use Honest in a sentence.',
    'Give opposite of: Happy'
  ],
  'Synonyms and Antonyms': [
    'Synonym of Begin',
    'Antonym of Rich',
    'Synonym of Quick'
  ],
  'One-Word Substitutions': [
    'One word for: One who teaches students',
    'One word for: One who writes books',
    'One word for: A place where books are kept'
  ],
  'Idioms and Phrases': [
    'Meaning of: Break the ice',
    'Meaning of: Hit the nail on the head',
    'Use Once in a blue moon in a sentence.'
  ],
  'Reading Comprehension': [
    'Read a short paragraph and answer one question.',
    'Identify the main idea of a passage.',
    'Find a suitable title for a paragraph.'
  ],
  'Paragraph Writing': [
    'Write a paragraph on My College.',
    'Write a paragraph on Online Learning.',
    'Write a paragraph on Time Management.'
  ],
  'Essay Writing': [
    'Write an essay on Importance of Education.',
    'Write an essay on Technology in Daily Life.',
    'Write an essay on Environmental Pollution.'
  ],
  'Report Writing': [
    'Write a report on a college event.',
    'Write a report on a seminar attended.',
    'Write a report on sports day.'
  ],
  'Letter Writing (Formal and Informal)': [
    'Write a leave letter to principal.',
    'Write a complaint letter.',
    'Write a letter to a friend.'
  ]
};
import SignIn from './SignIn';
import ProgramList from './ProgramList';
import SubjectTopics from './SubjectTopics';
import BeeeTopics from './BeeeTopics';
import EPhysicsTopics from './EPhysicsTopics';
import EChemistryTopics from './EChemistryTopics';
import CProgrammingTopics from './CProgrammingTopics';
import EnglishTopics from './EnglishTopics';
import LevelSelect from './LevelSelect';
import PortfolioPage from './PortfolioPage';
import './App.css';

const explanationLevels = [
  { value: 'beginner', label: 'Beginner' },
  { value: 'exam', label: 'Exam-ready' },
  { value: 'analogy', label: 'Real-life Analogy' }
];

const languages = [
  { value: 'en', label: 'English' },
  { value: 'es', label: 'Spanish' },
  { value: 'fr', label: 'French' },
  { value: 'de', label: 'German' }
];

const pistachio = '#93c572';
const cream = '#FFFDD0';

async function fetchBackendExplanation(concept, level, subject) {
  const response = await fetch('http://localhost:5000/explain', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ concept, level, subject, language: 'english' })
  });
  const data = await response.json();
  return data.explanation || 'No explanation found.';
}

function getExamples(concept) {
  if (!concept) return [];
  return [
    `Example 1 for ${concept}`,
    `Example 2 for ${concept}`,
    `Example 3 for ${concept}`
  ];
}

function getPracticeQuestions(concept) {
  if (!concept) return [];
  return [
    `Practice Question 1 for ${concept}`,
    `Practice Question 2 for ${concept}`,
    `Practice Question 3 for ${concept}`
  ];
}

function fetchOpenAIExamplesAndQuestions(concept, subject) {
  // This is a placeholder for actual OpenAI API integration
  // You would replace this with a real API call using fetch or axios
  // For demonstration, we return mock data
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({
        examples: [
          `OpenAI Example 1 for ${concept} (${subject})`,
          `OpenAI Example 2 for ${concept} (${subject})`,
          `OpenAI Example 3 for ${concept} (${subject})`
        ],
        questions: [
          `OpenAI Practice Question 1 for ${concept} (${subject})`,
          `OpenAI Practice Question 2 for ${concept} (${subject})`,
          `OpenAI Practice Question 3 for ${concept} (${subject})`
        ]
      });
    }, 1000);
  });
}

const subjects = [
  { value: 'math', label: 'Math' },
  { value: 'english', label: 'English' },
  { value: 'c-programming', label: 'C-Programming' },
  { value: 'e-physics', label: 'E.Physics' },
  { value: 'e-chemistry', label: 'E.Chemistry' },
  { value: 'beee', label: 'BEEE' }
];

function App() {
  const [concept, setConcept] = useState('');
  const [level, setLevel] = useState('beginner');
  const [lang, setLang] = useState('en');
  const [showCompanion, setShowCompanion] = useState(false);
  const [subject, setSubject] = useState(subjects[0].value);
  const [explanation, setExplanation] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [page, setPage] = useState('main');
  const [user, setUser] = useState(null); // user email after login
  const [showProgramList, setShowProgramList] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [showPortfolio, setShowPortfolio] = useState(false);
  // For beginner question display
  const [showBeginnerQuestions, setShowBeginnerQuestions] = useState(false);
  const [beginnerQuestions, setBeginnerQuestions] = useState([]);
  const [currentTopic, setCurrentTopic] = useState('');
  // Track opened topics/questions for progress
  const [openedTopics, setOpenedTopics] = useState([]);
  // Collect all unique topics from all question sets
  const allTopics = [
    ...Object.keys(beginnerEnglishQuestions),
    ...Object.keys(advanceEnglishQuestions),
    ...Object.keys(proEnglishQuestions),
    ...Object.keys(beginnerMathQuestions),
    ...Object.keys(advanceMathQuestions),
    ...Object.keys(proMathQuestions),
    ...Object.keys(beginnerCQuestions),
    ...Object.keys(advanceCQuestions),
    ...Object.keys(proCQuestions),
    ...Object.keys(beginnerEPhysicsQuestions),
    ...Object.keys(advanceEPhysicsQuestions),
    ...Object.keys(proEPhysicsQuestions),
    ...Object.keys(beginnerEChemistryQuestions),
    ...Object.keys(advanceEChemistryQuestions),
    ...Object.keys(proEChemistryQuestions),
    ...Object.keys(beginnerBeeeQuestions),
    ...Object.keys(advanceBeeeQuestions),
    ...Object.keys(proBeeeQuestions)
  ];
  const uniqueTopics = Array.from(new Set(allTopics));
  const completion = uniqueTopics.length === 0 ? 0 : Math.round((openedTopics.length / uniqueTopics.length) * 100);
  // Show portfolio page if requested
  if (showPortfolio) {
    console.log('DEBUG Tracker:', { user, completion });
    return <PortfolioPage userEmail={user} completion={completion} onBack={() => setShowPortfolio(false)} />;
  }

  useEffect(() => {
    if (!concept) {
      setExplanation('');
      setError('');
      return;
    }
    setLoading(true);
    setError('');
    fetchBackendExplanation(concept, level, subject)
      .then(response => {
        setExplanation(response);
        setLoading(false);
      })
      .catch(() => {
        setExplanation('');
        setError('Failed to fetch explanation from backend.');
        setLoading(false);
      });
  }, [concept, level, subject]);

  // Show sign in page if not logged in
  if (!user) {
    return <SignIn onSignIn={setUser} />;
  }

  // Show beginner, advance, or pro questions if requested
  if (showBeginnerQuestions) {
    let levelLabel = 'Beginner';
    if (Array.isArray(beginnerQuestions) && beginnerQuestions.length > 0) {
      if (advanceEnglishQuestions[currentTopic] === beginnerQuestions) levelLabel = 'Advance';
      else if (proEnglishQuestions[currentTopic] === beginnerQuestions) levelLabel = 'Pro';
      else if (beginnerMathQuestions[currentTopic] === beginnerQuestions) levelLabel = 'Beginner';
      else if (advanceMathQuestions[currentTopic] === beginnerQuestions) levelLabel = 'Advance';
      else if (proMathQuestions[currentTopic] === beginnerQuestions) levelLabel = 'Pro';
    }
    return (
      <div className="main-bg" style={{ minHeight: '100vh', width: '100vw', fontFamily: 'sans-serif', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', background: '#93c572' }}>
        <div className="container" style={{ width: '100%', maxWidth: '600px', background: '#FFFDD0', borderRadius: '12px', boxShadow: '0 2px 16px rgba(0,0,0,0.07)', padding: '32px', margin: 'auto' }}>
          <h2 style={{ color: '#000', fontWeight: 500, textAlign: 'center' }}>{currentTopic} - {levelLabel} Questions</h2>
          <ol style={{ color: '#000', fontSize: '1.1rem', marginTop: 24 }}>
            {beginnerQuestions.map((q, i) => <li key={i} style={{ marginBottom: 16 }}>{q}</li>)}
          </ol>
          <button onClick={() => { setShowBeginnerQuestions(false); setSelectedTopic(null); }} style={{ marginTop: '24px', border: '1px solid #000', background: 'transparent', color: '#000', padding: '8px 24px', borderRadius: '4px', fontWeight: 'bold', fontSize: '1rem', cursor: 'pointer' }}>Back</button>
        </div>
      </div>
    );
  }

  // Show level select if topic is chosen
  if (selectedTopic) {
    return <LevelSelect
      topic={selectedTopic}
      onSelectLevel={level => {
        // Only handle Beginner/Advance/Pro for English, Math, C Programming, and Beginner/Advance for E.Chemistry topics
        if (level === 'Beginner' && selectedSubject === 'english' && beginnerEnglishQuestions[selectedTopic]) {
          setBeginnerQuestions(beginnerEnglishQuestions[selectedTopic]);
          setCurrentTopic(selectedTopic);
          setShowBeginnerQuestions(true);
          setOpenedTopics(prev => prev.includes(selectedTopic) ? prev : [...prev, selectedTopic]);
        } else if (level === 'Advance' && selectedSubject === 'english' && advanceEnglishQuestions[selectedTopic]) {
          setBeginnerQuestions(advanceEnglishQuestions[selectedTopic]);
          setCurrentTopic(selectedTopic);
          setShowBeginnerQuestions(true);
          setOpenedTopics(prev => prev.includes(selectedTopic) ? prev : [...prev, selectedTopic]);
        } else if (level === 'Pro' && selectedSubject === 'english' && proEnglishQuestions[selectedTopic]) {
          setBeginnerQuestions(proEnglishQuestions[selectedTopic]);
          setCurrentTopic(selectedTopic);
          setShowBeginnerQuestions(true);
          setOpenedTopics(prev => prev.includes(selectedTopic) ? prev : [...prev, selectedTopic]);
        } else if (level === 'Beginner' && selectedSubject === 'math' && beginnerMathQuestions[selectedTopic]) {
          setBeginnerQuestions(beginnerMathQuestions[selectedTopic]);
          setCurrentTopic(selectedTopic);
          setShowBeginnerQuestions(true);
          setOpenedTopics(prev => prev.includes(selectedTopic) ? prev : [...prev, selectedTopic]);
        } else if (level === 'Advance' && selectedSubject === 'math' && advanceMathQuestions[selectedTopic]) {
          setBeginnerQuestions(advanceMathQuestions[selectedTopic]);
          setCurrentTopic(selectedTopic);
          setShowBeginnerQuestions(true);
          setOpenedTopics(prev => prev.includes(selectedTopic) ? prev : [...prev, selectedTopic]);
        } else if (level === 'Pro' && selectedSubject === 'math' && proMathQuestions[selectedTopic]) {
          setBeginnerQuestions(proMathQuestions[selectedTopic]);
          setCurrentTopic(selectedTopic);
          setShowBeginnerQuestions(true);
          setOpenedTopics(prev => prev.includes(selectedTopic) ? prev : [...prev, selectedTopic]);
        } else if (level === 'Beginner' && selectedSubject === 'c-programming' && beginnerCQuestions[selectedTopic]) {
          setBeginnerQuestions(beginnerCQuestions[selectedTopic]);
          setCurrentTopic(selectedTopic);
          setShowBeginnerQuestions(true);
          setOpenedTopics(prev => prev.includes(selectedTopic) ? prev : [...prev, selectedTopic]);
        } else if (level === 'Advance' && selectedSubject === 'c-programming' && advanceCQuestions[selectedTopic]) {
          setBeginnerQuestions(advanceCQuestions[selectedTopic]);
          setCurrentTopic(selectedTopic);
          setShowBeginnerQuestions(true);
          setOpenedTopics(prev => prev.includes(selectedTopic) ? prev : [...prev, selectedTopic]);
        } else if (level === 'Pro' && selectedSubject === 'c-programming' && proCQuestions[selectedTopic]) {
          setBeginnerQuestions(proCQuestions[selectedTopic]);
          setCurrentTopic(selectedTopic);
          setShowBeginnerQuestions(true);
          setOpenedTopics(prev => prev.includes(selectedTopic) ? prev : [...prev, selectedTopic]);
        } else if (level === 'Beginner' && selectedSubject === 'beee' && beginnerBeeeQuestions[selectedTopic]) {
          setBeginnerQuestions(beginnerBeeeQuestions[selectedTopic]);
          setCurrentTopic(selectedTopic);
          setShowBeginnerQuestions(true);
          setOpenedTopics(prev => prev.includes(selectedTopic) ? prev : [...prev, selectedTopic]);
        } else if (level === 'Advance' && selectedSubject === 'beee' && advanceBeeeQuestions[selectedTopic]) {
          setBeginnerQuestions(advanceBeeeQuestions[selectedTopic]);
          setCurrentTopic(selectedTopic);
          setShowBeginnerQuestions(true);
          setOpenedTopics(prev => prev.includes(selectedTopic) ? prev : [...prev, selectedTopic]);
        } else if (level === 'Pro' && selectedSubject === 'beee' && proBeeeQuestions[selectedTopic]) {
          setBeginnerQuestions(proBeeeQuestions[selectedTopic]);
          setCurrentTopic(selectedTopic);
          setShowBeginnerQuestions(true);
          setOpenedTopics(prev => prev.includes(selectedTopic) ? prev : [...prev, selectedTopic]);
        } else if (level === 'Beginner' && selectedSubject === 'e-physics' && beginnerEPhysicsQuestions[selectedTopic]) {
          setBeginnerQuestions(beginnerEPhysicsQuestions[selectedTopic]);
          setCurrentTopic(selectedTopic);
          setShowBeginnerQuestions(true);
          setOpenedTopics(prev => prev.includes(selectedTopic) ? prev : [...prev, selectedTopic]);
        } else if (level === 'Advance' && selectedSubject === 'e-physics' && advanceEPhysicsQuestions[selectedTopic]) {
          setBeginnerQuestions(advanceEPhysicsQuestions[selectedTopic]);
          setCurrentTopic(selectedTopic);
          setShowBeginnerQuestions(true);
          setOpenedTopics(prev => prev.includes(selectedTopic) ? prev : [...prev, selectedTopic]);
        } else if (level === 'Pro' && selectedSubject === 'e-physics' && proEPhysicsQuestions[selectedTopic]) {
          setBeginnerQuestions(proEPhysicsQuestions[selectedTopic]);
          setCurrentTopic(selectedTopic);
          setShowBeginnerQuestions(true);
          setOpenedTopics(prev => prev.includes(selectedTopic) ? prev : [...prev, selectedTopic]);
        } else if (level === 'Beginner' && selectedSubject === 'e-chemistry' && beginnerEChemistryQuestions[selectedTopic]) {
          setBeginnerQuestions(beginnerEChemistryQuestions[selectedTopic]);
          setCurrentTopic(selectedTopic);
          setShowBeginnerQuestions(true);
          setOpenedTopics(prev => prev.includes(selectedTopic) ? prev : [...prev, selectedTopic]);
        } else if (level === 'Advance' && selectedSubject === 'e-chemistry' && advanceEChemistryQuestions[selectedTopic]) {
          setBeginnerQuestions(advanceEChemistryQuestions[selectedTopic]);
          setCurrentTopic(selectedTopic);
          setShowBeginnerQuestions(true);
          setOpenedTopics(prev => prev.includes(selectedTopic) ? prev : [...prev, selectedTopic]);
        } else if (level === 'Pro' && selectedSubject === 'e-chemistry' && proEChemistryQuestions[selectedTopic]) {
          setBeginnerQuestions(proEChemistryQuestions[selectedTopic]);
          setCurrentTopic(selectedTopic);
          setShowBeginnerQuestions(true);
          setOpenedTopics(prev => prev.includes(selectedTopic) ? prev : [...prev, selectedTopic]);
        } else {
          // Mark topic as completed if not already
          setCompletedTopics(prev => prev.includes(selectedTopic) ? prev : [...prev, selectedTopic]);
          setSelectedTopic(null);
          // Optionally, show assignments or next steps here
        }
      }}
      onBack={() => setSelectedTopic(null)}
    />;
  }
  // Show topics for Math if selected
  if (selectedSubject === 'math') {
    return <SubjectTopics
      subject="math"
      onBack={() => {
        setSelectedSubject(null);
        setShowProgramList(true);
      }}
      onSelectTopic={setSelectedTopic}
    />;
  }
  // Show topics for BEEE if selected
  if (selectedSubject === 'beee') {
    return <BeeeTopics
      onBack={() => {
        setSelectedSubject(null);
        setShowProgramList(true);
      }}
      onSelectTopic={setSelectedTopic}
    />;
  }
  // Show topics for E-Physics if selected
  if (selectedSubject === 'e-physics') {
    return <EPhysicsTopics
      onBack={() => {
        setSelectedSubject(null);
        setShowProgramList(true);
      }}
      onSelectTopic={setSelectedTopic}
    />;
  }
  // Show topics for E-Chemistry if selected
  if (selectedSubject === 'e-chemistry') {
    return <EChemistryTopics
      onBack={() => {
        setSelectedSubject(null);
        setShowProgramList(true);
      }}
      onSelectTopic={setSelectedTopic}
    />;
  }
  // Show topics for C-Programming if selected
  if (selectedSubject === 'c-programming') {
    return <CProgrammingTopics
      onBack={() => {
        setSelectedSubject(null);
        setShowProgramList(true);
      }}
      onSelectTopic={setSelectedTopic}
    />;
  }
  // Show topics for English if selected
  if (selectedSubject === 'english') {
    return <EnglishTopics
      onBack={() => {
        setSelectedSubject(null);
        setShowProgramList(true);
      }}
      onSelectTopic={setSelectedTopic}
    />;
  }

  // Show Program List page if requested
  if (showProgramList) {
    return <ProgramList 
      onSelectSubject={subj => {
        setSelectedSubject(subj);
        setShowProgramList(false);
      }}
      onBack={() => setShowProgramList(false)}
    />;
  }

  const examples = getExamples(concept);
  const practiceQuestions = getPracticeQuestions(concept);

  if (page === 'next') {
    return (
      <div className="main-bg" style={{ minHeight: '100vh', width: '100vw', fontFamily: 'sans-serif', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', background: pistachio }}>
        <div className="container" style={{ width: '100%', maxWidth: '700px', background: pistachio, borderRadius: '12px', boxShadow: '0 2px 16px rgba(0,0,0,0.07)', padding: '32px', margin: 'auto' }}>
          <h2 style={{ color: '#000', fontWeight: 500 }}>Examples & Practice Questions</h2>
          <h4 style={{ color: '#000', fontWeight: 500 }}>Examples</h4>
          <ul style={{ color: '#000' }}>
            {examples.map((ex, i) => <li key={i}>{ex}</li>)}
          </ul>
          <h4 style={{ color: '#000', fontWeight: 500 }}>Practice Questions</h4>
          <ol style={{ color: '#000' }}>
            {practiceQuestions.map((q, i) => <li key={i}>{q}</li>)}
          </ol>
          <button onClick={() => setPage('main')} style={{ marginTop: '24px', border: '1px solid #000', background: 'transparent', color: '#000', padding: '8px 24px', borderRadius: '4px', fontWeight: 'bold', fontSize: '1rem', cursor: 'pointer' }}>Back</button>
        </div>
      </div>
    );
  }

  return (
    <div className="main-bg" style={{ minHeight: '100vh', width: '100vw', fontFamily: 'sans-serif', display: 'flex', flexDirection: 'column', background: pistachio, position: 'relative' }}>
      {/* Navigation Bar */}

      <nav style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '24px 40px 0 40px', background: 'transparent' }}>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <span style={{ fontWeight: 'bold', fontSize: '1.5rem', color: '#000', marginRight: '16px' }}>
            <span style={{ marginRight: '8px' }}>▲</span>Fresher
          </span>
          <a href="#" style={{ margin: '0 16px', color: '#000', textDecoration: 'underline' }}>Home</a>
          <a href="#" style={{ margin: '0 16px', color: '#000' }} onClick={e => { e.preventDefault(); setShowProgramList(true); }}>Program List</a>
          <a href="#" style={{ margin: '0 16px', color: '#000' }} onClick={e => { e.preventDefault(); setPage('groups'); }}>Groups</a>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <span style={{ color: '#000', marginRight: 16 }}>{user}</span>
          <button
            style={{ border: '1px solid #000', background: 'transparent', color: '#000', padding: '8px 24px', borderRadius: '4px', fontWeight: 'bold', fontSize: '1rem', cursor: 'pointer' }}
            onClick={() => setUser(null)}
          >
            Sign Out
          </button>
        </div>
      </nav>

      {/* Groups Tab Section */}
      {page === 'groups' && (
        <div style={{ width: '100%', maxWidth: 600, margin: '40px auto', background: '#FFFDD0', borderRadius: 12, boxShadow: '0 2px 16px rgba(0,0,0,0.07)', padding: 32 }}>
          <h2 style={{ color: '#000', fontWeight: 500, textAlign: 'center' }}>Groups</h2>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {[
              { name: 'AI Enthusiasts', description: 'Discuss the latest in AI and ML.' },
              { name: 'Coding Club', description: 'Weekly coding challenges and projects.' },
              { name: 'Physics Study Group', description: 'Collaborate on physics problems.' },
              { name: 'Book Readers', description: 'Share and review your favorite books.' },
              { name: 'Startup Founders', description: 'Network with aspiring entrepreneurs.' }
            ].map((group, idx) => (
              <li key={idx} style={{ marginBottom: 24, border: '1px solid #ccc', borderRadius: 8, padding: 16, background: '#fff' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '1.2rem', color: '#222' }}>{group.name}</div>
                    <div style={{ color: '#555', fontSize: '1rem', marginTop: 4 }}>{group.description}</div>
                  </div>
                  <button style={{ border: '1px solid #000', background: '#93c572', color: '#000', padding: '8px 20px', borderRadius: '4px', fontWeight: 'bold', fontSize: '1rem', cursor: 'pointer' }}>
                    Join
                  </button>
                </div>
              </li>
            ))}
          </ul>
          <div style={{ textAlign: 'center', marginTop: 24 }}>
            <button onClick={() => setPage('main')} style={{ border: '1px solid #000', background: 'transparent', color: '#000', padding: '8px 24px', borderRadius: '4px', fontWeight: 'bold', fontSize: '1rem', cursor: 'pointer' }}>Back</button>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', padding: '60px 0 0 80px' }}>
        <h1 style={{ fontSize: '3rem', fontWeight: 500, color: '#000', marginBottom: '16px', marginTop: 0, lineHeight: 1.1 }}>
          The Gentle Guide to<br />
          Mastering Your College Journey
        </h1>
        <p style={{ fontSize: '1.25rem', color: '#222', maxWidth: '700px', margin: 0 }}>
          Adopting an 'explain like I\'m new' philosophy to simplify your growth through<br />personalized support and structured clarity.
        </p>
      </div>

      {/* Tracker Bar at Bottom */}
      <div style={{
        position: 'fixed',
        left: 0,
        bottom: 0,
        width: '100vw',
        background: '#FFFDD0',
        boxShadow: '0 -2px 12px rgba(0,0,0,0.07)',
        padding: '6px 0 2px 0',
        zIndex: 100
      }}>
        <div style={{ maxWidth: 420, margin: '0 auto', padding: '0 12px' }}>
          <strong style={{ color: '#222', fontSize: '0.95rem' }}>Progress:</strong>
          <div style={{
            width: '100%',
            background: '#eee',
            borderRadius: 8,
            height: 14,
            marginTop: 4,
            overflow: 'hidden',
            boxShadow: '0 1px 4px rgba(0,0,0,0.04)'
          }}>
            <div style={{
              width: `${completion}%`,
              background: '#93c572',
              height: '100%',
              borderRadius: 8,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#222',
              fontWeight: 'bold',
              fontSize: '0.85rem',
              transition: 'width 0.5s',
              boxShadow: completion === 100 ? '0 0 8px #93c572' : undefined
            }}>{completion}%</div>
          </div>
          <div style={{ marginTop: 2, color: '#222', fontSize: '0.85rem', textAlign: 'center' }}>
            {completion === 100 ? 'All topics completed!' : `${completion}% complete`}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
