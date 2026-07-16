async function fetchProfessions() {
  try {
    const res = await fetch("http://localhost:5000/api/professions");
    const professions = await res.json();
    console.log(professions);
  } catch (error) {
    console.error("Error fetching professions:", error);
  }
}