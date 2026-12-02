export function Home({ setSearch }) {
  useEffect(() => {
    setSearch("");
  }, []);
  return (
    <>
      <h1>Welcome to Bima foods</h1>
    </>
  );
}
