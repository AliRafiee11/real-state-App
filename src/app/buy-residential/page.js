import BuyResidenttialPage from "@/template/BuyResidenttialPage";

async function BuyResidenttial({ searchParams }) {
  const res = await fetch("http://localhost:3000/api/profile", {
    cache: "no-store",
  });
  const data = await res.json();

  if (data.errr) return <h3>moshkel</h3>;

  let finalData = data.data;
  if (searchParams.category) {
    finalData = finalData.filter((i) => i.category === searchParams.category);
  }

  return <BuyResidenttialPage data={category} />;
}

export default BuyResidenttial;
