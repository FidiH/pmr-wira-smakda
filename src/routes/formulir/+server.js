import { PRIVAT_API_GAS } from "$env/static/private";

export async function POST({ request }) {
  let data = await request.json();
  let res = await fetch(PRIVAT_API_GAS, {
    method: "POST",
    body: JSON.stringify(data),
    headers: {
      "Content-Type": "application/json"
    }
  });
  let hasil = await res.json();
  return new Response(JSON.stringify(hasil), {
    headers: {
      "Content-Type": "application/json"
    }
  });
}
