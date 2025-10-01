import Card from "./Card";

const TopHeader = () => {
  return (
    <div className="flex flex-row">
      <section className="border-r-2 border-r-[hsl(225,30%,25%)] px-3">
        <header className="bg-[rgb(40,50,83)] px-3 py-5 border-b-2 border-b-[hsl(225,30%,25%)]">
          <p>TODO</p>
        </header>
        <Card />
        <Card />
        <Card />
        <Card />
      </section>
      <section className="border-r-2 border-r-[hsl(225,30%,25%)] px-3">
        <header className="bg-[rgb(40,50,83)] px-3 py-5 border-b-2 border-b-[hsl(225,30%,25%)]">
          <p>INPROGRESS</p>
        </header>
        <Card />
        <Card />
        <Card />
        <Card />
      </section>
      <section className="border-r-2 border-r-[hsl(225,30%,25%)] px-3">
        <header className="bg-[rgb(40,50,83)] px-3 py-5 border-b-2 border-b-[hsl(225,30%,25%)]">
          <p>DONE</p>
        </header>
        <Card />
        <Card />
        <Card />
        <Card />
      </section>
    </div>
  );
};

export default TopHeader;
