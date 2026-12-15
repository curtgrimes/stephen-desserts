import { Dessert } from "interfaces";

export default [
  {
    name: "Peppermint Oreo Truffles",
    slug: "peppermint-oreo-truffles",
    description:
      "Rich and creamy with a cool peppermint finish, these chocolate-covered truffles capture the excitement of Christmas morning, like discovering a favorite sweet tucked into a stocking. Every bite brings a little extra magic to the holiday season.",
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
    refrigerationRecommended: true,
    stephensFavorite: true,
    curtsFavorite: false,
    recipe: `
## Ingredients

**36** (405g) Peppermint Oreo cookies (not Double-Stuff)  
**8 oz** full-fat brick cream cheese, softened to room temperature  
**12 oz** (339g) semi-sweet or white chocolate, coarsely chopped  
**&frac12; tsp** vegetable oil or coconut oil  

## Directions

**Make the truffle filling:**
1. Place the Oreos, including both the cookie and filling, in a food processor or blender. Pulse until they become fine crumbs.
2. Using a handheld or stand mixer fitted with a paddle attachment, beat the Oreo crumbs and softened cream cheese together until combined. You can also continue using the food processor if it is large enough.
3. Refrigerate the mixture for 30 minutes.
4. Using a tablespoon measure, scoop portions of the mixture (about 18–22g each) and roll between your hands into balls.
5. Place the balls on parchment-lined baking sheets or plates.
6. Cover and refrigerate the balls for at least 1 hour and up to 3 days.

**Melt the chocolate:**
7. Place the chopped chocolate and oil in a glass bowl or 2-cup liquid measuring cup. The depth of the measuring cup makes dipping easier.
8. Microwave in 20-second increments, stirring after each, until completely melted and smooth.
9. Alternatively, melt the chocolate using a double boiler or a heatproof bowl placed over a pot of simmering water. Stir constantly until melted.
10. Allow the melted chocolate to sit for 5 minutes to cool slightly before dipping. Chocolate that is too warm can melt the shaped Oreo balls.

**Coat the truffles:**
11. Working with one Oreo ball at a time, submerge it in the melted chocolate and swirl to coat.
12. Carefully lift the truffle out using a fork or dipping tool. Gently tap the fork or tool against the side of the bowl or measuring cup to allow excess chocolate to drip off.
13. Use a toothpick to help slide the truffle off the fork and onto a parchment-lined plate or baking sheet. If using a candy dipping tool, turn it upside down to release the truffle.

14. Refrigerate the truffles for at least 1 hour to allow the chocolate to set before serving.
15. Once set, store in an airtight container in the refrigerator or freezer.
    `,
  },
  {
    name: "White Chocolate Cranberry Cookie",
    slug: "white-chocolate-cranberry-cookie",
    description:
      "Soft and chewy with tart little bursts of cranberry, these cookies bring to mind a peaceful Christmas morning, when the tree is glowing, the kitchen is warm, and something delicious is waiting fresh from the oven.",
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
    recipe: `
## Ingredients

**&frac34; cup** (12 Tbsp) unsalted butter, softened to room temperature  
**&frac34; cup** (150g) packed light or dark brown sugar  
**&frac14; cup** (50g) granulated sugar  
**1** large egg, at room temperature  
**2 tsp** vanilla extract  
**2 cups** (250g) all-purpose flour  
**2 tsp** cornstarch  
**1 tsp** baking soda  
**&frac12; tsp** salt  
**&frac34; cup** (135g) white chocolate chips  
**1 cup** (140g) dried cranberries  

## Directions

1. In a large bowl using a handheld mixer or stand mixer fitted with a paddle attachment, beat the butter, brown sugar, and granulated sugar together on medium speed until combined and creamy, about 3 minutes.
2. Add the egg and vanilla extract and beat until combined. Scrape down the sides and bottom of the bowl and beat again as needed.
3. In a separate bowl, whisk together the flour, cornstarch, baking soda, and salt.
4. With the mixer on low speed, slowly add the dry ingredients to the wet ingredients. Mix until combined. The cookie dough will be soft and thick.
5. Add the white chocolate chips and dried cranberries. Beat on low speed until evenly incorporated.
6. Cover the dough and refrigerate for at least 1 hour and up to 3–4 days.
7. Remove the cookie dough from the refrigerator. If it has chilled longer than 3–4 hours, let it sit at room temperature for about 30 minutes to make it easier to scoop and roll.
8. Preheat oven to 350°F. Line large baking sheets with parchment paper.
9. As the oven preheats, scoop and roll the dough into balls, about 1&frac12; Tablespoons (35g) each. The dough may be slightly crumbly, but will come together as you work it with your hands.
10. Arrange the dough balls 3 inches apart on the prepared baking sheets.
11. Bake for 11–12 minutes or until lightly browned around the edges. The centers will still look soft.
12. Allow the cookies to cool on the baking sheet for 5 minutes.
13. After 5 minutes, transfer the cookies to a wire rack to cool completely.
    `,
  },
  {
    name: "Lemon Sugar Cookie",
    slug: "lemon-sugar-cookie",
    description:
      "Soft, buttery, and bright with fresh lemon, these cookies bring a little sunshine to the winter season, like watching golden morning light spill across a snowy windowsill. Every bite offers a refreshing sweetness amid the holiday treats.",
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
    recipe: `
## Ingredients

**3 cups** (360g) all-purpose flour  
**1 tsp** baking powder  
**&frac14; tsp** baking soda  
**&frac12; tsp** salt  
**1 cup** (16 Tbsp/2 sticks) unsalted butter, softened to room temperature  
**1&frac14; cups** granulated sugar  
**2 Tbsp** lemon zest  
**2 Tbsp** lemon juice  
**1 tsp** vanilla extract  
**1** large egg, at room temperature  
**1** egg yolk, at room temperature  

## Directions

1. Preheat oven to 350°F. Line two half-sheet pans with nonstick baking mats or parchment paper. Set aside.
2. In a medium mixing bowl, whisk together the flour, baking powder, baking soda, and salt. Set aside.
3. In the bowl of a stand mixer fitted with a paddle attachment, beat the butter, sugar, and lemon zest together on medium-high speed until light and fluffy, about 3 minutes. Scrape down the sides of the bowl a couple of times as needed.
4. Add the egg and egg yolk and beat until combined.
5. Add the vanilla extract and lemon juice and beat until just combined, scraping down the sides of the bowl as needed.
6. Gradually add the flour mixture on low speed, mixing just until incorporated. Do not overmix. The dough will be sticky.
7. Using a 2-Tablespoon cookie scoop, portion the dough into 12 balls and arrange them 2 inches apart on the prepared baking sheet.
8. Place the baking sheet in the refrigerator to chill for 15–30 minutes while preparing the next cookie sheet.
9. Chill the second cookie sheet for 15 minutes while the first batch bakes.
10. Bake the chilled dough balls for 10–12 minutes, until the edges are barely golden and the centers are just set.
11. Allow the cookies to cool on the baking sheet for 2 minutes before transferring them to a wire rack to cool completely.
    `,
  },
  {
    name: "Peanut Butter Cup Cookie",
    slug: "peanut-butter-cup-cookie",
    description:
      "Soft and tender with a rich peanut butter center, these cookies pair two beloved flavors in one irresistible holiday treat. Like a little surprise waiting beneath the wrapping paper, the chocolatey center makes every bite special.",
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
    stephensFavorite: true,
    curtsFavorite: true,
    recipe: `
## Ingredients

**1&frac14; cups** (156g) all-purpose flour  
**&frac12; tsp** baking soda  
**&frac14; tsp** salt  
**&frac12; cup** (8 Tbsp/1 stick) unsalted butter, softened to room temperature  
**&frac12; cup** (100g) packed light or dark brown sugar  
**&frac14; cup** (50g) granulated sugar  
**&frac34; cup** (185g) creamy peanut butter  
**1** large egg, at room temperature  
**1 tsp** vanilla extract  
**24** Reese's Miniature Peanut Butter Cups, unwrapped  

## Directions

1. In a medium bowl, whisk together the flour, baking soda, and salt. Set aside.
2. In a large bowl using a handheld mixer or stand mixer fitted with a paddle attachment, cream the butter, brown sugar, and &frac14; cup granulated sugar together on medium speed until combined.
3. On low speed, beat in the peanut butter, egg, and vanilla extract.
4. Increase the mixer to high speed and beat until the mixture is light in color and smooth, about 1–2 minutes. Scrape down the sides and bottom of the bowl with a rubber spatula as needed.
5. On low speed, slowly add the dry ingredients and mix until combined.
6. Cover the dough tightly and refrigerate for at least 1 hour and up to 3 days.
7. Place the unwrapped miniature peanut butter cups in the freezer.
8. Preheat oven to 350°F. Line two large baking sheets with parchment paper. Set aside.
9. Remove the cookie dough from the refrigerator. If the dough is very firm, allow it to soften slightly so it is easier to scoop.
10. Measure portions of dough about 1&frac12; Tablespoons each.
11. Arrange the dough balls 3 inches apart on the prepared baking sheets.
12. Bake for 11–13 minutes. The cookies will look very soft when removed from the oven.
13. Allow the cookies to cool on the baking sheet for 5 minutes.
14. Working quickly, press one frozen miniature peanut butter cup into the center of each cookie.
    `,
  },
  {
    name: "Molasses Spice Cookie with Orange Essence",
    slug: "molasses-spice-cookie-with-orange-essence",
    description:
      "Soft, chewy, and full of warming holiday spice, these molasses cookies bring the cozy comfort of Christmas baking with a bright touch of orange. Their fragrant aroma evokes memories of holiday kitchens filled with the scents of the season.",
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
    recipe: `
## Ingredients

**1 cup** (198g) granulated sugar, divided  
**3 tsp** grated orange zest, divided  
**2&frac14; cups** (319g) unbleached all-purpose flour  
**1 tsp** baking soda  
**1&frac12; tsp** ground cinnamon  
**1&frac12; tsp** ground ginger  
**&frac12; tsp** ground cloves  
**&frac14; tsp** ground allspice  
**&frac14; tsp** ground black pepper  
**&frac14; tsp** table salt  
**12 Tbsp** (1&frac12; sticks) unsalted butter, softened but still cool  
**&frac13; cup** (71g) dark brown sugar  
**1** large egg yolk  
**1 tsp** vanilla extract  
**&frac12; cup** (170g) molasses  

## Directions

1. Preheat oven to 375°F. Line two baking sheets with parchment paper.
2. In the work bowl of a food processor, combine &frac23; cup granulated sugar and 1 teaspoons orange zest. Process until the sugar is pale orange, about 10 seconds.
3. Transfer the orange sugar to a bowl and set aside.
4. In a medium bowl, whisk together the flour, baking soda, cinnamon, ginger, cloves, allspice, black pepper, and salt until thoroughly combined. Set aside.
5. In the bowl of a stand mixer fitted with a paddle attachment, beat the butter, remaining 2 teaspoon orange zest, brown sugar, and remaining &frac13; cup granulated sugar on medium-high speed until light and fluffy, about 3 minutes.
6. Reduce the mixer speed to medium-low and add the egg yolk and vanilla extract.
7. Increase the speed to medium and beat until incorporated, about 20 seconds.
8. Reduce the speed to medium-low and add the molasses. Beat until fully incorporated, about 20 seconds, scraping the bottom and sides of the bowl once with a rubber spatula.
9. Reduce the mixer speed to its lowest setting. Add the flour mixture and beat until just incorporated, about 30 seconds, scraping down the bowl once.
10. Give the dough a final stir with a rubber spatula to ensure no pockets of flour remain at the bottom of the bowl. The dough will be soft.
11. Using a tablespoon measure, scoop a heaping tablespoon of dough and roll between your palms into a 1&frac12;-inch ball.
12. Drop the dough ball into the bowl with the orange sugar. Repeat to form about 4 balls at a time.
13. Toss the dough balls in the orange sugar until coated, then arrange them on the prepared baking sheet, spacing them about 2 inches apart.
14. Repeat with the remaining dough.
15. Bake one sheet at a time for about 11 minutes, rotating the baking sheet halfway through baking. The cookies should be browned and still puffy, with edges that have begun to set but centers that remain soft. They will look raw between the cracks and may seem underdone.
16. Allow the cookies to cool on the baking sheet for 5 minutes.
17. Transfer the cookies to a wire rack and cool to room temperature before serving.
    `,
  },
  {
    name: "Scotcheroos",
    slug: "scotcheroos",
    description:
      "Crispy, chewy, and covered in a rich chocolatey topping, these treats bring back the excitement of holiday gatherings, when the dessert table is crowded and everyone has a favorite sweet to sneak. Their irresistible crunch makes sharing impossible.",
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
    recipe: `
## Ingredients

**1 cup** (340g) honey  
**&frac12; cup** (100g) granulated sugar  
**1 cup** (250g) creamy peanut butter  
**1 tsp** vanilla extract  
**6 cups** (180g) crispy rice cereal  
**6 oz** (170g) semi-sweet chocolate, chopped*  
**1&frac12; cups** (270g) butterscotch morsels  
**1 Tbsp** coconut oil or butter  
**Optional:** Sea salt for topping  

## Directions

1. Grease and line a 9×13-inch baking pan with parchment paper. Set aside.
2. In a large pot over medium heat, combine the honey and granulated sugar. Use a large enough pot since the crispy rice cereal will be added later.
3. Stir occasionally and bring the mixture to a gentle simmer.
4. Allow the mixture to simmer for 1 minute without stirring. Do not bring it to a rapid boil, as that will be too hot.
5. After 1 minute of simmering, remove the saucepan from the heat.
6. Stir in the peanut butter and vanilla extract until combined.
7. Add the crispy rice cereal and gently stir until completely coated.
8. Transfer the mixture to the prepared baking pan.
9. Using a silicone spatula, gently spread the mixture evenly to fit the pan. Very gently press the mixture down so it is secure. Do not pack it down with force.
10. In a small saucepan over medium-low heat, combine the chopped chocolate, butterscotch morsels, and coconut oil.
11. Stir constantly until completely melted and combined.
12. Spread the chocolate and butterscotch mixture evenly over the cereal layer and sprinkle with sea salt, if desired.
13. Cover and refrigerate for 2 hours or up to 2 days.
14. Using the parchment paper, lift the entire slab out of the pan and cut into squares.
  `,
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
