import Card from "./components/card";
import Header from "./components/header";
import Footer from "./components/footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-100">

      <Header />

      <div className="flex-1 flex justify-center py-10 px-4">
        <Card />
      </div>

      <Footer />

    </div>
  );
}