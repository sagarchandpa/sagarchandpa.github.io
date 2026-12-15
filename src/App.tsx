type IntroProps = {
  wordmark: string;
  title: string;
  summary: string;
};

function Intro({ wordmark, title, summary }: IntroProps) {
  return (
    <header>
      <p>{wordmark}</p>
      <h1>{title}</h1>
      <p>{summary}</p>
    </header>
  );
}

function App() {
  return (
    <main>
      <Intro
        wordmark="Sagar"
        title="Sagar Chandpa — Frontend Developer"
        summary="I build practical web interfaces with clear structure, reliable behavior, and maintainable code."
      />
    </main>
  );
}

export default App;
