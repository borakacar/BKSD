import { createCn } from "cn/config";

/**
 * Teaches cn about the type scale in globals.css, so `text-display` is not
 * mistaken for a colour. Import cn from here, also after `shadcn add`.
 */
export const cn = createCn({
  extend: {
    classGroups: {
      "font-size": [
        {
          text: [
            "display",
            "title",
            "feature",
            "subtitle",
            "body",
            "label",
            "caption",
          ],
        },
      ],
    },
  },
});
