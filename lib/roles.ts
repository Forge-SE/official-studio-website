// Set `open` to true to list a role on the careers page and take applications.
const ROLES = [
  {
    title: "Product Engineer",
    open: false,
    summary: "Build whole features for web and mobile.",
    work: "Turn a product question into working code. Work with GraphQL APIs. Help decide how the system fits together.",
    needs:
      "React and TypeScript. GraphQL, ideally Apollo. Comfort with REST and backend code. React Native or Google Cloud is a plus.",
  },
  {
    title: "Design Engineer",
    open: false,
    summary: "Make interfaces that feel as good as they look.",
    work: "Build in React and React Native. Look after motion, spacing and the design system.",
    needs: "React, Figma, and an eye that catches a two-pixel gap.",
  },
  {
    title: "Graphic Designer",
    open: false,
    summary: "Give the brand its everyday life.",
    work: "Design social posts, presentations and launch visuals.",
    needs: "Photoshop and Illustrator, and work you can walk us through.",
  },
];

export const OPEN_ROLES = ROLES.filter((role) => role.open);
