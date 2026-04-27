const LooxRules = {
  contexts: {
    corporate: {
      title: "Quiet Authority",
      intro: "Your best upgrade path is controlled structure: clean hair sides, controlled lift, sharper frames, deep contrast colors.",
      hairDirection: "Lift + Texture",
      frameLogic: "Angular",
      paletteName: "Deep Cool Contrast",
      booking: "Your next move: book a barber for a controlled lift / textured crop haircut.",
      pack: "Corporate Presence Pack",
      packCopy: "Generate 12 polished visual directions: LinkedIn, conference, boardroom, casual authority.",
      colors: ["#061a33","#007174","#113f2a","#141414","#782443","#f2eee6","#273b82","#4b155f"]
    },
    dating: {
      title: "Refined Edge",
      intro: "Your best upgrade path is controlled edge: texture, sharper silhouette, one signature element, and warm contrast.",
      hairDirection: "Texture + Edge",
      frameLogic: "Bold",
      paletteName: "Sharp Social Contrast",
      booking: "Your next move: book a barber for a textured, memorable, face-framing cut.",
      pack: "Dating Upgrade Pack",
      packCopy: "Generate dating-app photo direction, first-date looks, haircut references, and grooming cues.",
      colors: ["#111111","#7a0030","#264653","#e9c46a","#f4f1de","#2a2a2a","#9b2226","#005f73"]
    },
    luxury: {
      title: "Controlled Intensity",
      intro: "Your best upgrade path is premium restraint: darker palette, sharper silhouette, controlled hair, and intentional accessories.",
      hairDirection: "Controlled Structure",
      frameLogic: "Architectural",
      paletteName: "Premium Dark Neutral",
      booking: "Your next move: book a premium barber for controlled structure and polished finish.",
      pack: "Luxury Aesthetic Pack",
      packCopy: "Generate 12 quiet-luxury, evening, business, and travel-ready visual directions.",
      colors: ["#0b0b0b","#1f2933","#c7a96b","#e7dfd1","#3b3a36","#111827","#7c2d12","#2f3e46"]
    },
    general: {
      title: "Structured Minimalist",
      intro: "Your best upgrade path is clean minimal structure: sharper hair, angular frames, and a compact color palette.",
      hairDirection: "Clean Structure",
      frameLogic: "Rectangular",
      paletteName: "Clean Minimal Contrast",
      booking: "Your next move: book a barber for a structured, low-maintenance upgrade cut.",
      pack: "General Upgrade Pack",
      packCopy: "Generate the complete baseline upgrade board: hair, glasses, colors, grooming, and shopping cues.",
      colors: ["#111111","#f4efe7","#334155","#64748b","#0f766e","#1e293b","#475569","#e5e7eb"]
    }
  },

  inferFaceProxy(img) {
    // MVP placeholder. Production uses MediaPipe landmarks.
    // We return a stable, non-random proxy so the UI is coherent.
    return {
      faceShape: "Soft Oval",
      parameters: [
        "Goal context selected by user",
        "Face-shape proxy: Soft Oval",
        "Recommended direction: add vertical structure",
        "Eyewear logic: angular frames add definition",
        "Color logic: deeper contrast reads more premium"
      ]
    }
  },

  getRecommendation(goal) {
    return this.contexts[goal] || this.contexts.general;
  }
};