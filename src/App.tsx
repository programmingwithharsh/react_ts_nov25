import QuoteApp from "./QuoteApp";
function App() {
  const randomQuotes: string[] = ["Hydrogen", "Helium", "Lithium", "Beryllium", "Boron"];
  return (
    <>
      <QuoteApp quotes={randomQuotes} />
    </>
  )
}

export default App
