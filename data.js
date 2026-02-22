export const emergencyCategories = [
  {
    id: "cpr",
    title: "CPR (Cardiac Arrest)",
    icon: "heart",
    color: "#ff4757",
    steps: [
      { text: "Check the scene for safety and check responsiveness.", detail: "Tap shoulder and shout 'Are you okay?'" },
      { text: "Call for help immediately.", detail: "Dial 108 or local emergency services. Ask someone to find an AED." },
      { text: "Check for breathing.", detail: "Observe chest for no more than 10 seconds." },
      { text: "Start chest compressions.", detail: "Push hard and fast in the center of the chest (100-120 bpm). Allow full chest recoil." },
      { text: "Continue until help arrives or AED is ready.", detail: "Take turns if another person is available to avoid fatigue." }
    ]
  },
  {
    id: "choking",
    title: "Choking",
    icon: "wind",
    color: "#ffa502",
    steps: [
      { text: "Ask 'Are you choking?'", detail: "If they can cough or speak, encourage them to keep coughing." },
      { text: "Give 5 back blows.", detail: "Lean them forward and hit firmly between shoulder blades with the heel of your hand." },
      { text: "Give 5 abdominal thrusts (Heimlich).", detail: "Clasp hands above belly button and pull inward and upward." },
      { text: "Repeat 5-and-5 until object is forced out.", detail: "Continue until they can breathe/cough or become unresponsive." },
      { text: "If unresponsive, start CPR.", detail: "Call emergency services immediately if not already done." }
    ]
  },
  {
    id: "bleeding",
    title: "Severe Bleeding",
    icon: "droplet",
    color: "#eb4d4b",
    steps: [
      { text: "Apply direct pressure.", detail: "Use a clean cloth or gauze. Push firmly with both hands." },
      { text: "Maintain pressure.", detail: "Do not remove the cloth even if soaked; add more layers on top." },
      { text: "Elevate the limb.", detail: "If possible, keep the wound above heart level." },
      { text: "Apply a tourniquet if life-threatening.", detail: "Place 2-3 inches above the wound (not on a joint). Tighten until bleeding stops." },
      { text: "Keep the person warm and calm.", detail: "Monitor for signs of shock (pale skin, rapid pulse)." }
    ]
  },
  {
    id: "burns",
    title: "Burns",
    icon: "flame",
    color: "#f0932b",
    steps: [
      { text: "Remove from heat source.", detail: "Ensure the area is safe for you and the victim." },
      { text: "Cool the burn with running water.", detail: "Use cool (not cold) water for at least 20 minutes." },
      { text: "Remove jewelry or restrictive clothing.", detail: "Do this before the area starts to swell." },
      { text: "Cover loosely with plastic wrap or sterile dressing.", detail: "This protects the area and reduces pain by blocking air." },
      { text: "Do not apply ice, butter, or ointments.", detail: "These can damage the tissue further or cause infection." }
    ]
  },
  {
    id: "fractures",
    title: "Fractures / Broken Bones",
    icon: "activity",
    color: "#7ed6df",
    steps: [
      { text: "Keep the limb still.", detail: "Do not try to realign the bone or push it back in." },
      { text: "Apply a cold pack.", detail: "Wrap in a cloth to protect the skin. Apply for 20 minutes." },
      { text: "Immobilize the area.", detail: "Use a splint or sling if help is delayed. Include joints above and below the injury." },
      { text: "Check for circulation.", detail: "Ensure the bandage isn't too tight (check for warmth/color in fingers/toes)." },
      { text: "Treat for shock.", detail: "Help them lie down and stay warm until professional help arrives." }
    ]
  },
  {
    id: "seizure",
    title: "Seizures",
    icon: "Zap",
    color: "#686de0",
    steps: [
      { text: "Clear the area of sharp objects.", detail: "Protect them from self-injury. Do not move them unless they are in danger." },
      { text: "Protect the head.", detail: "Place something soft (like a folded jacket) under their head." },
      { text: "Do not restrain them.", detail: "Do not put anything in their mouth." },
      { text: "Time the seizure.", detail: "If it lasts more than 5 minutes, call for emergency help." },
      { text: "Post-seizure care.", detail: "Once finished, roll them onto their side (recovery position) and clear airway." }
    ]
  }
];
