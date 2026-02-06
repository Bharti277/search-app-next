import Hello from "../../components/hello";

export default function Home() {
  console.log("what type of componenet am i?");

  return (
    <div>
      <h3 className="text-4xl underline">Hello World</h3>
      <Hello />
      <p>New Popup</p>
    </div>
  );
}
