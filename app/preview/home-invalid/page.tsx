import { HomeScreen } from "@/components/home-screen";

// TEMPORARY preview route: /preview/home-invalid
// Shows Home with the "invalid link" message so the look can be checked.
// Delete this folder once the real form shows the message (Milestone 7).

export default function HomeInvalidPreview() {
  return <HomeScreen invalid />;
}
