import { getHomePage } from "../../lib/api";

export default async function ApiTestPage() {
  const data = await getHomePage();

  return (
    <main style={{ padding: "100px" }}>
      <h1>API Test</h1>

      <h2>Page title:</h2>
      <p>{data.title}</p>
<p>{data.mainBanner?.title}</p>
      <h2>Full backend data:</h2>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </main>
  );
}