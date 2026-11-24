import LostAtSea from "../components/LostAtSea/LostAtSea";

export default function AccessDenied() {
  return (
    <LostAtSea
      code="403"
      title="Access denied"
      message="This area is off-limits. Click the island to return home."
      islandLink="/"
    />
  );
}