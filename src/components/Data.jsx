export async function getSupervisors() {
  try {
    const res = await fetch("http://localhost:4040/supervisor"); //http  GET req
    return await res.json();
  } catch (err) {
    console.error("Fetch error:", err);
    return [];
  }
}

export async function getResponsibilities() {
  try {
    const res = await fetch("http://localhost:4040/responsibility");
    return await res.json();
  } catch (err) {
    console.error("Fetch error:", err);
    return [];
  }
}

export async function getPosition() {
  try {
    const res = await fetch("http://localhost:4040/position");
    return await res.json();
  } catch (err) {
    console.error("Fetch error:", err);
    return [];
  }
}

export async function getDivision() {
  try {
    const res = await fetch("http://localhost:4040/division");
    return await res.json();
  } catch (err) {
    console.error("Fetch error:", err);
    return [];
  }
}

export async function getQueues() {
  try {
    const res = await fetch("http://localhost:4040/queues");
    return await res.json();
  } catch (err) {
    console.error("Fetch error:", err);
    return [];
  }
}

export async function getUsers() {
  const res = await fetch("http://localhost:4040/user");
  return await res.json();
}

export async function createUser(userData) {
  const res = await fetch("http://localhost:4040/user", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(userData),
  });
  return await res.json();
}
