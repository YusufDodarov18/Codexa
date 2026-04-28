export async function POST(req) {
  const { code } = await req.json();
  try {
    let output = "";
    const fakeConsole = {
      log: (...args) => {
        output += args.join(" ") + "\n";
      },
    };
    const fn = new Function("console", code);
    fn(fakeConsole);
    return Response.json({ output });
  } catch (err) {
    return Response.json({ error: err.message });
  }
}
