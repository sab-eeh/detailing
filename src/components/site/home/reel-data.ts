/**
 * Radiant Rides' own Instagram reels. Files are short muted cuts; every card links to the original.
 * To add one: drop reel-<id>.mp4 in public/videos and reel-<id>.webp in public/images, add a row.
 */
export const REELS = [
  {
    id: "escalade",
    post: "https://www.instagram.com/reel/DhiQgi9TWl9/",
    title: "Black Escalade, swirls out",
    note: "Paint corrected, then sealed with a 3-year ceramic coating",
  },
  {
    id: "camry",
    post: "https://www.instagram.com/reel/DhSymUzz9_6/",
    title: "Camry stain rescue",
    note: "Deep cleaned in Irving, ready to sell",
  },
  {
    id: "truck",
    post: "https://www.instagram.com/reel/DhfmY05zgXb/",
    title: "Trail Boss after a road trip",
    note: "Washed, inspected and polished in the driveway",
  },
  {
    id: "vitos",
    post: "https://www.instagram.com/reel/DhatX60znPA/",
    title: "Vito's Pizzeria van",
    note: "A working van in Irving, floor to foam",
  },
  {
    id: "elm",
    post: "https://www.instagram.com/reel/DhQWlRgTQth/",
    title: "Family SUV in Little Elm",
    note: "Kids, pets and daily driving, cleaned up at home",
  },
  {
    id: "worktruck",
    post: "https://www.instagram.com/reel/DhItk97T7Yw/",
    title: "Work truck reset",
    note: "A landscaping crew's truck, detailed in Hurst",
  },
] as const;
export type Reel = (typeof REELS)[number];
