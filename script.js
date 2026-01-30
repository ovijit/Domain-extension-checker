function check() {
  const name = document.getElementById("domain").value.trim();
  const extensions = [".com", ".in", ".net", ".io", ".org"];
  const list = document.getElementById("result");

  list.innerHTML = "";

  if (!name) return;

  extensions.forEach(ext => {
    const li = document.createElement("li");
    li.textContent = name + ext;
    list.appendChild(li);
  });
}
