async function getUsers() {
  try {
    const response = await axios.get(
      "https://jsonplaceholder.typicode.com/users",
    );

    if (response.status === 404)
      throw new Error(`Fetch Falhado ${response.status}`);
    const { data } = response;
    getData(data);
  } catch (error) {
    console.error("Erro:", error.message);
  }
}

getUsers();
