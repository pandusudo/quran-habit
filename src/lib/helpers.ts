export const hitApi = async (apiPath: string, init?: RequestInit) => {
  const f = async () =>
    await fetch(`http://localhost:3001/api${apiPath}`, {
      ...init,
      headers: {
        ...init?.headers,
      },
      credentials: "include",
    });
  const resp = await f();

  return resp;
};
