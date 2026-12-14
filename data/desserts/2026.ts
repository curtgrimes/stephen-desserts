import { Dessert } from "interfaces";

export default [
  {
    name: "Peppermint Oreo Truffles",
    slug: "peppermint-oreo-truffles",
    description: "TODO: placeholder description for Peppermint Oreo Truffles.",
    model: {
      path: "/static/models/2026/peppermint-oreo-truffles/peppermint-oreo-truffles.gltf",
      // Starting values calibrated against the 2025 models' effective on-screen
      // size (median ~7.7 world units wide); tune by eye in the viewer.
      scale: 140,
      rotation: {
        x: 0,
        y: 0,
        z: 0,
      },
      cameraYPosition: 2,
      allowedUserRotation: "horizontal-only",
    },
    refrigerationRecommended: false,
    stephensFavorite: false,
    curtsFavorite: false,
  },
  {
    name: "White Chocolate Cranberry Cookie",
    slug: "white-chocolate-cranberry-cookie",
    description: "TODO: placeholder description for White Chocolate Cranberry Cookie.",
    model: {
      path: "/static/models/2026/white-chocolate-cranberry-cookie/white-chocolate-cranberry-cookie.gltf",
      // Same calibration basis as Dessert 1: ~7.7 effective world units wide,
      // cameraYPosition at half the effective height.
      scale: 127,
      rotation: {
        x: 0,
        y: 0,
        z: 0,
      },
      cameraYPosition: 0,
      allowedUserRotation: "horizontal-only",
    },
    refrigerationRecommended: false,
    stephensFavorite: false,
    curtsFavorite: false,
  },
  {
    name: "Lemon Sugar Cookie",
    slug: "lemon-sugar-cookie",
    description: "TODO: placeholder description for Lemon Sugar Cookie.",
    model: {
      path: "/static/models/2026/lemon-sugar-cookie/lemon-sugar-cookie.gltf",
      // Same calibration basis as the others: ~7.7 effective world units wide,
      // cameraYPosition at half the effective height.
      scale: 140,
      rotation: {
        x: 0,
        y: 0,
        z: 0,
      },
      cameraYPosition: 0,
      allowedUserRotation: "horizontal-only",
    },
    refrigerationRecommended: false,
    stephensFavorite: false,
    curtsFavorite: false,
  },
  {
    name: "Peanut Butter Cup Cookie",
    slug: "peanut-butter-cup-cookie",
    description: "TODO: placeholder description for Peanut Butter Cup Cookie.",
    model: {
      path: "/static/models/2026/peanut-butter-cup-cookie/peanut-butter-cup-cookie.gltf",
      // Same calibration basis as the others: ~7.7 effective world units wide,
      // cameraYPosition at half the effective height.
      scale: 143,
      rotation: {
        x: 0,
        y: 0,
        z: 0,
      },
      cameraYPosition: 1,
      allowedUserRotation: "horizontal-only",
    },
    refrigerationRecommended: false,
    stephensFavorite: false,
    curtsFavorite: true,
  },
  {
    name: "Molasses Spice Cookie with Orange Essence",
    slug: "molasses-spice-cookie-with-orange-essence",
    description: "TODO: placeholder description for Molasses Spice Cookie with Orange Essence.",
    model: {
      path: "/static/models/2026/molasses-spice-cookie-with-orange-essence/molasses-spice-cookie-with-orange-essence.gltf",
      // Same calibration basis as the others: ~7.7 effective world units wide,
      // cameraYPosition following the flat-cookie pattern (tuned to 0).
      scale: 120,
      rotation: {
        x: 0,
        y: 0,
        z: 0,
      },
      cameraYPosition: 0,
      allowedUserRotation: "horizontal-only",
    },
    refrigerationRecommended: false,
    stephensFavorite: false,
    curtsFavorite: false,
  },
] as Dessert[];

// Example entry — uncomment, fill in, and delete this block:
// {
//   name: "Sugar Cookies",
//   slug: "sugar-cookies",
//   description: "A short, appetizing description.",
//   model: {
//     path: "/static/models/2026/sugar-cookies/sugar-cookies.gltf",
//     scale: 1,
//     rotation: { x: 0, y: 0, z: 0 },
//   },
//   refrigerationRecommended: false,
//   stephensFavorite: false,
//   curtsFavorite: false,
//   recipe: "## Ingredients\n\n...\n",
// },
