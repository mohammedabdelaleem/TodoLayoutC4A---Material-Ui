import LostAtSea from "../components/LostAtSea/LostAtSea";

export default function NotFound() {
  return (
    <LostAtSea
      code="404"
      title="You're lost"
      message="Click on the island to return"
      islandLink="/"
    />
  );
}