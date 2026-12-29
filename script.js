function searchWebsite() {
  const input = document.getElementById("searchInput").alue.toLowerCase();
  const sections = document.querySelectorAll("section");

  let found = false;

  sections.foreach(section => {
    if(section.textContent.toLowerCase().include)) {
  section.scrollIntoView({ behaivor:"smooth" });
      found = true;
    }
  });

  if (!found) {
    alert("No matching information found!");
  }
}
