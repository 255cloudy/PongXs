interface menuProps {
  gamestate: string;
}
export function Menu({ gamestate }: menuProps) {
  return (
    <>
      <h2>Menu sufff</h2>
      <h1>{gamestate}</h1>
    </>
  );
}
